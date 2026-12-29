import {expect,test} from '@playwright/test';
import {evaluateStructuredRules,type RuleState} from '../src/activityRules';

const base:RuleState={date:'2012-01-24',ranks:{Emperor:9,Hermit:7},readiness:{Emperor:'ready'},weather:'unknown'};
const advice=(id:string,date:string,state:RuleState)=>evaluateStructuredRules({id,slot:'day'},state,date).uncertain.join(' ');

test('Kanji conflict branches use observations and actual rank readiness',()=>{
 expect(advice('kanji','2012-01-24',base)).toContain('If only a scooter ride appears');
 expect(advice('kanji','2012-01-24',{...base,confirmations:{'2012-01-24:kanji':'available'}})).toContain('availability alone does not establish rank readiness');
 const no={...base,confirmations:{'2012-01-24:kanji':'unavailable' as const}};
 expect(advice('kanji','2012-01-24',no)).toContain('January 25 alternative');
 expect(advice('kanji','2012-01-25',base)).toContain('rank 9 and ready');
 expect(advice('kanji','2012-01-25',{...base,readiness:{Emperor:'not-ready'}})).toContain('not a confirmed rank 10');
 expect(advice('kanji','2012-01-14',{...base,ranks:{Emperor:6},readiness:{Emperor:'ready'}})).toContain('rank event appears');
 expect(advice('kanji','2012-01-14',{...base,ranks:{Emperor:6},readiness:{Emperor:'not-ready'}})).toContain('build affinity');
});

test('Fox branches reflect recorded quest status and keep unresolved steps conditional',()=>{
 const unknown=advice('fox','2011-10-12',base);expect(unknown).toContain('status is unknown');expect(unknown).toContain('neither branch proves');
 const active={...base,quests:{'Quest 20':'active' as const}};
 expect(advice('fox','2011-10-12',active)).toContain('recorded active');
 const completed={...base,quests:{'Quest 20':'complete' as const}};
 expect(advice('fox','2011-10-12',completed)).toContain('Let him see');
 const done={...base,quests:{'Quest 13':'complete' as const}};
 expect(advice('fox','2011-10-12',done)).toContain('reporting interaction');
 const conflict={...base,quests:{'Quest 20':'active' as const,'Please Feed the Cat':'complete' as const}};
 expect(advice('fox','2011-10-12',conflict)).toContain('Conflicting cat quest records');
});
