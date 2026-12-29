import {expect,test} from '@playwright/test';
import {activities,estimateOpportunities,evaluateActivity,generateSchedule,type AdaptiveState} from '../src/adaptiveScheduler';
import {allocateVisits} from '../src/visitAllocation';

// These are conditional opportunities, not evidence that the player can rank up.
const base:AdaptiveState={date:'2011-10-24',slot:'day',ranks:{Justice:9,Hierophant:9},stats:{Expression:5},readiness:{Justice:'ready',Hierophant:'ready'},weather:'clear',unavailable:[],personaArcana:[],inventoryKnown:false,completed:[],skipped:[],locks:{}};

test('sourced household evenings contribute conditional opportunities and coordinated visits',()=>{
 const estimates=estimateOpportunities(base);
 const justice=estimates.find(item=>item.arcana==='Justice')!;
 const hierophant=estimates.find(item=>item.arcana==='Hierophant')!;
 expect(justice.candidateDates).toContain('2011-10-24');
 expect(justice.candidateDates).not.toContain('2011-10-25');
 expect(hierophant.candidateDates).toContain('2011-10-25');
 expect(hierophant.candidateDates).not.toContain('2011-10-24');
 expect(justice.explanation).toContain('not a feasibility proof');
 const allocation=allocateVisits(base);
 expect(allocation.assignments.find(item=>item.arcana==='Justice')).toMatchObject({date:'2011-10-24',slot:'evening',activityId:'nanako'});
 expect(allocation.assignments.find(item=>item.arcana==='Hierophant')).toMatchObject({date:'2011-10-25',slot:'evening',activityId:'dojima'});
 expect(new Set(allocation.assignments.map(item=>`${item.date}:${item.slot}`)).size).toBe(allocation.assignments.length);
});

test('a missed household visit and occupied slots revise the conditional recovery draft without modifying facts',()=>{
 const missed={...base,skipped:['2011-10-24:nanako'],completed:['2011-10-25:slot:evening']};
 const before=JSON.stringify(missed);
 const estimates=estimateOpportunities(missed);
 expect(estimates.find(item=>item.arcana==='Justice')?.candidateDates).not.toContain('2011-10-24');
 expect(estimates.find(item=>item.arcana==='Hierophant')?.candidateDates).not.toContain('2011-10-25');
 const plan=allocateVisits(missed);
 const justice=plan.assignments.find(item=>item.arcana==='Justice');
 expect(justice?.date).toBe('2011-10-26');
 expect(generateSchedule(missed,3,Object.fromEntries(plan.assignments.map(item=>[`${item.date}:${item.slot}`,item.activityId]))).find(item=>item.date==='2011-10-26'&&item.slot==='evening')?.recommendation?.activity.id).toBe('nanako');
 expect(JSON.stringify(missed)).toBe(before);
});

test('the late-story calendar does not offer ordinary Social Link meetings after their last window',()=>{
 const late={...base,date:'2012-02-11',ranks:{Chariot:2,Magician:2,Justice:2,Hierophant:2}};
 for(const id of ['chie','yosuke','nanako','dojima','fox','shu']){
  const activity=activities.find(item=>item.id===id)!;
  const result=evaluateActivity(activity,late,late.date);
  expect(result.eligibility).toBe('unavailable');
  expect(result.reasons.join(' ')).toContain('ordinary Social Link window ends by February 5');
 }
 const plan=generateSchedule(late,38);
 expect(plan.at(-1)?.date).toBe('2012-03-19');
 expect(plan.some(item=>item.recommendation?.activity.arcana)).toBe(false);
});

test('an early planned December completion reserves the conditional story skip while preserving recorded activities',()=>{
 const december:AdaptiveState={...base,date:'2011-12-08',ranks:{Chariot:9},dungeons:{December:'active'},locks:{'2011-12-10:day':'dungeon'},completed:['2011-12-11:slot:day']};
 const snapshot=JSON.stringify(december);
 const draft=generateSchedule(december,16);
 const dungeon=draft.find(item=>item.date==='2011-12-10'&&item.slot==='day')!;
 expect(dungeon.recommendation?.activity.id).toBe('dungeon');
 const skipped=draft.find(item=>item.date==='2011-12-12'&&item.slot==='day')!;
 expect(skipped.recommendation).toBeUndefined();expect(skipped.warning).toContain('If the reserved December dungeon visit completes');
 expect(draft.find(item=>item.date==='2011-12-11'&&item.slot==='day')?.completed).toBe(true);
 const later=estimateOpportunities(december).find(item=>item.arcana==='Chariot')!;
 expect(later.candidateDates).not.toContain('2011-12-12');
 expect(allocateVisits(december).assignments.some(item=>item.date>'2011-12-10'&&item.date<'2011-12-23')).toBe(false);
 expect(JSON.stringify(december)).toBe(snapshot);
});
