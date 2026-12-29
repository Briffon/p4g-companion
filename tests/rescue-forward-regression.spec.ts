import {expect,test} from '@playwright/test';
import {generateSchedule,getRescueDeadlineWarnings,reserveActiveRescue,type AdaptiveState} from '../src/adaptiveScheduler';
import {allocateVisits} from '../src/visitAllocation';

const base:AdaptiveState={date:'2011-05-31',slot:'day',ranks:{Chariot:3,Magician:3},stats:{Knowledge:2},readiness:{Chariot:'ready'},weather:'clear',unavailable:[],personaArcana:[],inventoryKnown:false,completed:[],skipped:[],locks:{},dungeons:{Kanji:'active'}};

test('rescue reservation avoids completed, skipped and locked slots and updates when facts change',()=>{
 const state={...base,completed:['2011-05-31:slot:day'],skipped:['2011-06-01:dungeon'],locks:{'2011-06-02:day':'chie'}};
 const before=JSON.stringify(state);const reservation=reserveActiveRescue(state);expect(reservation).toMatchObject({date:'2011-06-03',id:'Kanji'});
 const draft=generateSchedule(state,7);expect(draft.find(x=>x.date==='2011-06-03'&&x.slot==='day')?.recommendation?.activity.id).toBe('dungeon');
 const allocation=allocateVisits(state);expect(allocation.rescueReservation).toEqual(reservation);expect(allocation.assignments.some(x=>x.date===reservation!.date&&x.slot==='day')).toBe(false);
 expect(reserveActiveRescue({...state,dungeons:{Kanji:'complete'}})).toBeUndefined();expect(JSON.stringify(state)).toBe(before);
});

test('an explicit available dungeon lock is used and December is not forced early',()=>{
 const locked={...base,locks:{'2011-06-02:day':'dungeon'}};expect(reserveActiveRescue(locked)?.date).toBe('2011-06-02');
 const december={...base,date:'2011-12-08',ranks:{Aeon:7},dungeons:{December:'active' as const},locks:{}};
 const reservation=reserveActiveRescue(december)!;expect(reservation.date>='2011-12-22').toBe(true);expect(reservation.date<='2011-12-24').toBe(true);
 expect(generateSchedule(december,16).filter(x=>x.date<reservation.date&&x.slot==='day').some(x=>x.recommendation?.activity.id==='dungeon')).toBe(false);
 expect(generateSchedule(december,16).find(x=>x.date===reservation.date&&x.slot==='day')?.recommendation?.activity.id).toBe('dungeon');
});

test('no free day before a rescue deadline is reported without overriding recorded choices',()=>{
 const state={...base,date:'2011-06-03',completed:['2011-06-03:slot:day'],locks:{'2011-06-04:day':'chie'}};
 expect(reserveActiveRescue(state)).toBeUndefined();expect(getRescueDeadlineWarnings(state)[0].message).toContain('No unoccupied modeled day');
 expect(generateSchedule(state,2).find(item=>item.date==='2011-06-04'&&item.slot==='day')?.recommendation?.activity.id).toBe('chie');
});

test('multi-month conditional replanning preserves recorded progress and never double-books a modeled slot',()=>{
 // This is an artificial sequence of player-confirmed results, not a validated playthrough.
 let state:AdaptiveState={...base,date:'2011-04-18',ranks:{Chariot:1,Magician:1},dungeons:{},completed:[]};
 const months=['2011-04-18','2011-05-16','2011-06-02','2011-07-25','2011-08-22','2011-09-19','2011-10-24','2011-11-21','2011-12-08','2012-01-23'];
 for(const date of months){
  state={...state,date,dungeons:date==='2011-06-02'?{Kanji:'active'}:date==='2011-12-08'?{December:'active'}:{},weather:'unknown'};
  const original=JSON.stringify(state);const allocation=allocateVisits(state);const schedule=generateSchedule(state,365,Object.fromEntries(allocation.assignments.map(x=>[`${x.date}:${x.slot}`,x.activityId])));
  expect(JSON.stringify(state)).toBe(original);expect(schedule.at(-1)?.date).toBe('2012-03-20');
  expect(new Set(allocation.assignments.map(x=>`${x.date}:${x.slot}`)).size).toBe(allocation.assignments.length);
  if(allocation.rescueReservation)expect(allocation.assignments.some(x=>x.date===allocation.rescueReservation!.date&&x.slot==='day')).toBe(false);
  const first=schedule.find(x=>x.recommendation?.activity.arcana&&!x.completed&&x.recommendation.eligibility!=='unavailable');
  if(first){const activity=first.recommendation!.activity;const arcana=activity.arcana!;const rank=state.ranks[arcana];
   // Record a hypothetical visit as missed. A player supplies actual outcomes and ranks.
   state={...state,skipped:[...state.skipped,`${first.date}:${activity.id}`]};
   const replanned=generateSchedule(state,7);expect(replanned.find(x=>x.date===first.date&&x.slot===first.slot)?.recommendation?.activity.id).not.toBe(activity.id);
   if(rank!==undefined&&rank<10)state={...state,ranks:{...state.ranks,[arcana]:rank+1}};
  }
 }
});
