import {expect,test} from '@playwright/test';
import {generateSchedule,type AdaptiveState} from '../src/adaptiveScheduler';
import {allocateVisits} from '../src/visitAllocation';

const base:AdaptiveState={date:'2011-05-16',slot:'day',ranks:{Chariot:2,Magician:2},stats:{Courage:2,Knowledge:2},readiness:{Chariot:'ready'},weather:'clear',unavailable:[],personaArcana:[],inventoryKnown:false,completed:[],skipped:[],locks:{}};

test('coordinated allocation is followed and explains the conditional choice',()=>{
 const draft=generateSchedule(base,1,{'2011-05-16:day':'chie'});
 const day=draft.find(item=>item.slot==='day')!;
 expect(day.recommendation?.activity.id).toBe('chie');
 expect(day.recommendation?.reasons.join(' ')).toContain('coordinated visit');
 const revised=generateSchedule({...base,skipped:['2011-05-16:chie']},1,{'2011-05-16:day':'chie'});
 expect(revised.find(item=>item.slot==='day')?.recommendation?.activity.id).not.toBe('chie');
});

test('conflicting user locks remain visible with a same-day warning',()=>{
 const state:AdaptiveState={...base,date:'2011-06-05',ranks:{Jester:2},readiness:{Jester:'ready'},locks:{'2011-06-05:day':'adachi-day','2011-06-05:evening':'adachi-night'}};
 const draft=generateSchedule(state,1);
 expect(draft.find(x=>x.slot==='day')?.recommendation?.activity.id).toBe('adachi-day');
 const night=draft.find(x=>x.slot==='evening')!;
 expect(night.recommendation?.activity.id).toBe('adachi-night');
 expect(night.warning).toContain('already proposed today');
 expect(state.locks['2011-06-05:evening']).toBe('adachi-night');
});

for(const state of [
 {...base,date:'2011-04-18',ranks:{Chariot:1,Magician:1},stats:{Courage:1,Knowledge:1}},
 {...base,date:'2011-08-05',ranks:{Chariot:5,Magician:7,Justice:3,Hierophant:4},stats:{Expression:2,Knowledge:3}},
 {...base,date:'2012-01-23',ranks:{Chariot:7,Magician:9,Justice:6,Hierophant:8},stats:{Expression:5,Knowledge:5}},
] satisfies AdaptiveState[])test(`synthetic remaining-calendar recovery avoids duplicate slots from ${state.date}`,()=>{
 // Hypothetical saved facts and rank readiness only; this is not gameplay validation.
 const original=JSON.stringify(state);const allocation=allocateVisits(state);
 const preferred=Object.fromEntries(allocation.assignments.map(x=>[`${x.date}:${x.slot}`,x.activityId]));
 const schedule=generateSchedule(state,365,preferred);
 expect(schedule.at(-1)?.date).toBe('2012-03-20');
 expect(new Set(allocation.assignments.map(item=>`${item.date}:${item.slot}`)).size).toBe(allocation.assignments.length);
 const suggested=schedule.filter(x=>x.recommendation?.activity.arcana&&x.recommendation.eligibility!=='unavailable');
 const linkDays=suggested.map(x=>`${x.date}:${x.recommendation!.activity.arcana}`);
 expect(new Set(linkDays).size).toBe(linkDays.length);
 for(const assigned of allocation.assignments){const item=schedule.find(x=>x.date===assigned.date&&x.slot===assigned.slot);expect(item?.recommendation?.activity.id).toBe(assigned.activityId)}
 expect(JSON.stringify(state)).toBe(original);
});
