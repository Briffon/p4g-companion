import {test,expect} from '@playwright/test';
import {activities,evaluateActivity,generateSchedule,type AdaptiveState} from '../src/adaptiveScheduler';

// These exercise scheduler behavior, not full-game max-run feasibility.
const days=['2011-05-16','2011-08-15','2012-01-16'];
const find=(id:string)=>activities.find(a=>a.id===id)!;
const state=(date:string):AdaptiveState=>({date,slot:'day',ranks:{Chariot:2,Magician:3},stats:{Diligence:3,Understanding:5,Courage:3},readiness:{Chariot:'ready'},weather:'clear',unavailable:[],personaArcana:['Chariot'],inventoryKnown:true,completed:[],skipped:[],locks:{}});
for(const date of days){
 test(`${date}: rain blocks a rain-sensitive visit`,()=>expect(evaluateActivity(find('chie'),{...state(date),weather:'rain'},date).eligibility).toBe('unavailable'));
 test(`${date}: maxed link does not compete for a slot`,()=>expect(evaluateActivity(find('chie'),{...state(date),ranks:{Chariot:10}},date).eligibility).toBe('unavailable'));
 test(`${date}: an unrecorded rank stays uncertain`,()=>expect(evaluateActivity(find('chie'),{...state(date),ranks:{}},date).reasons.join(' ')).toContain('not recorded'));
 test(`${date}: insufficient tutoring stat excludes the job`,()=>expect(evaluateActivity(find('shu'),{...state(date),stats:{Understanding:2}},date).eligibility).toBe('unavailable'));
 test(`${date}: corrected tutoring stat removes that conflict`,()=>{const result=evaluateActivity(find('shu'),{...state(date),stats:{Understanding:5}},date);expect(result.reasons.join(' ')).not.toContain('Understanding rank 5 is required');if(date>='2011-05-25')expect(result.eligibility).not.toBe('unavailable')});
 test(`${date}: missing matching arcana is explained`,()=>expect(evaluateActivity(find('chie'),{...state(date),personaArcana:[]},date).reasons.join(' ')).toContain('matching'));
 test(`${date}: readiness is not treated as a rank guarantee`,()=>expect(evaluateActivity(find('chie'),{...state(date),readiness:{Chariot:'not-ready'}},date).reasons.join(' ')).toContain('not ready'));
 test(`${date}: skipped proposal results in a different option`,()=>{const s=state(date),first=generateSchedule(s,1)[0].recommendation!;const updated=generateSchedule({...s,skipped:[`${date}:${first.activity.id}`]},1)[0];expect(updated.recommendation?.activity.id).not.toBe(first.activity.id)});
 test(`${date}: manual unavailability results in a different option`,()=>{const s=state(date),first=generateSchedule(s,1)[0].recommendation!;const updated=generateSchedule({...s,unavailable:[`${date}:${first.activity.id}`]},1)[0];expect(updated.recommendation?.activity.id).not.toBe(first.activity.id)});
 test(`${date}: a completed slot is not replaced`,()=>{const s=state(date),first=generateSchedule(s,1)[0].recommendation!;const updated=generateSchedule({...s,completed:[`${date}:${first.activity.id}`]},1)[0];expect(updated.completed).toBe(true);expect(updated.recommendation).toBeUndefined()});
}
