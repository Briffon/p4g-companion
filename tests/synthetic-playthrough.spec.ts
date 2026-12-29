import {expect,test} from '@playwright/test';
import {generateSchedule,type AdaptiveState} from '../src/adaptiveScheduler';
import {allocateVisits} from '../src/visitAllocation';

const add=(date:string,n:number)=>{const day=new Date(`${date}T12:00:00Z`);day.setUTCDate(day.getUTCDate()+n);return day.toISOString().slice(0,10)};
const initial:AdaptiveState={date:'2011-04-18',slot:'day',ranks:{Chariot:1,Magician:1,Justice:0},stats:{Courage:1,Knowledge:1,Expression:1},readiness:{},weather:'unknown',unavailable:[],personaArcana:[],inventoryKnown:false,completed:[],skipped:[],locks:{}};
for(const start of [initial,{...initial,date:'2011-08-05',ranks:{Chariot:5,Magician:7,Justice:3},stats:{Courage:3,Knowledge:3,Expression:2}},{...initial,date:'2012-01-23',ranks:{Chariot:7,Magician:9,Justice:6},stats:{Courage:5,Knowledge:5,Expression:5}}]){
 test(`synthetic weekly playthrough from ${start.date} reaches calendar end`,()=>{
  test.setTimeout(90000);
  // This toy simulator is not game verification: it assumes a not-ready visit
  // makes the link ready, and otherwise a visit adds exactly one rank. It uses
  // hypothetical player confirmations and never reads real saved progress.
  let state:AdaptiveState=structuredClone(start);const recorded:string[]=[];let weeks=0;
  while(state.date<='2012-03-20'){
   const snapshot=JSON.stringify(state);const allocation=allocateVisits(state);
   const preferred=Object.fromEntries(allocation.assignments.map(v=>[`${v.date}:${v.slot}`,v.activityId]));
   const week=generateSchedule(state,7,preferred);expect(JSON.stringify(state)).toBe(snapshot);
   expect(new Set(week.map(day=>`${day.date}:${day.slot}`)).size).toBe(week.length);
   for(const slot of week){const activity=slot.recommendation?.activity;if(!activity||slot.recommendation?.eligibility==='unavailable'||slot.warning||!activity.arcana)continue;
    const arcana=activity.arcana,rank=state.ranks[arcana];if(rank===undefined||rank>=10)continue;
    recorded.push(`${slot.date}:${activity.id}`);
    if(state.readiness[arcana]==='not-ready')state={...state,readiness:{...state.readiness,[arcana]:'ready'}};
    else {const next=rank+1;state={...state,ranks:{...state.ranks,[arcana]:next},readiness:{...state.readiness,[arcana]:next%3===0?'not-ready':'ready'}}}
   }
   const next=add(state.date,7);state={...state,date:next,completed:[...recorded]};weeks++;
  }
  expect(weeks).toBeGreaterThan(0);expect(state.date>'2012-03-20').toBe(true);
  expect(Object.values(state.ranks).every(rank=>rank>=0&&rank<=10)).toBe(true);
 });
}
