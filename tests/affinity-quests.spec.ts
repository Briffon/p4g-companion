import {test,expect} from '@playwright/test';
import {affinityQuestAdvice,type AffinityQuestState} from '../src/affinityRules';
import {isKnownTimeActivity,reservesSlot} from '../src/checklistSlots';
import type {PlannerTask} from '../src/plannerData';
import {activities,evaluateActivity,type AdaptiveState} from '../src/adaptiveScheduler';

const base:AffinityQuestState={ranks:{Magician:3,Hermit:1},readiness:{Magician:'not-ready'},personaArcana:[],inventoryKnown:true};
test('affinity recommendations respect readiness, recorded inventory and non-affinity links',()=>{
 const messages=affinityQuestAdvice('Magician',base).map(a=>a.message).join(' ');
 expect(messages).toContain('not ready');expect(messages).toContain('Fortune slips');expect(messages).toContain('No Magician Persona');expect(messages).toContain('does not guarantee');
 expect(affinityQuestAdvice('Fool',{...base,ranks:{Fool:2,Hermit:1},readiness:{Fool:'not-ready'}})).toEqual([]);
 expect(affinityQuestAdvice('Magician',{...base,ranks:{Magician:3},readiness:{Magician:'not-ready'}}).some(a=>a.message.includes('Fortune slips'))).toBeFalsy();
});
test('missing quest entries remain unknown and recognized records surface next Fox prerequisites',()=>{
 const fox={...base,ranks:{Hermit:7},readiness:{},inventoryKnown:false};
 expect(affinityQuestAdvice('Hermit',fox).map(x=>x.message).join(' ')).toContain('not recorded');
 expect(affinityQuestAdvice('Hermit',{...fox,quests:{'Quest 20':'active'}}).map(x=>x.message).join(' ')).toContain('feed the floodplain cat');
 expect(affinityQuestAdvice('Hermit',{...fox,quests:{'Please Feed the Cat':'complete','Quest 13':'complete'}}).map(x=>x.message).join(' ')).toContain('reported to the Fox');
 expect(affinityQuestAdvice('Hermit',{...fox,quests:{'Quest 20':'active','20':'complete'}}).map(x=>x.message).join(' ')).toContain('Quest records conflict');
});
test('known time-consuming jobs and dungeon outings reserve slots, free investigation errands do not',()=>{
 const make=(text:string,period='Evening'):PlannerTask=>({id:'test',text,period});
 expect(isKnownTimeActivity(make('Baseline activity: Make Envelopes job.'))).toBeTruthy();
 expect(reservesSlot(make('Baseline: complete the fourth rescue dungeon. Consult the source for preparation and prerequisites.','Daytime'),undefined)).toBeTruthy();
 expect(isKnownTimeActivity(make('Final Fox request: show the Sea Guardian to the riverbank fisherman. Report to the Fox on the baseline’s later date.','After School'))).toBeFalsy();
 expect(isKnownTimeActivity({...make('Story milestone','After School'),arcana:'Jester',targetRank:9})).toBeFalsy();
 expect(reservesSlot(make('Baseline activity: Make Envelopes job.'),'skipped')).toBeFalsy();
});
test('Fox quest prerequisites appear in the adaptive activity guidance',()=>{
 const state:AdaptiveState={date:'2011-10-02',slot:'day',ranks:{Hermit:7},readiness:{},weather:'clear',unavailable:[],personaArcana:[],inventoryKnown:false,completed:[],skipped:[],locks:{},quests:{'Quest 20':'active'}};
 const fox=activities.find(a=>a.id==='fox')!;const result=evaluateActivity(fox,state,state.date);
 expect(result.reasons.join(' ')).toContain('feed the floodplain cat');expect(result.eligibility).toBe('uncertain');
});
