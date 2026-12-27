import {test,expect} from '@playwright/test';
import {evaluateStructuredRules,type RuleState} from '../src/activityRules';

const base:RuleState={date:'2011-05-20',ranks:{Jester:2},readiness:{Jester:'ready'},weather:'clear'};
const rule=(id:string,slot:'day'|'evening',date:string,state=base)=>evaluateStructuredRules({id,slot},state,date);
test('Adachi dates and night-only exceptions use Golden-specific data',()=>{
 expect(rule('adachi-day','day','2011-05-21').unavailable.join(' ')).toContain('not listed');
 expect(rule('adachi-day','day','2011-06-15').unavailable.join(' ')).toContain('only in the evening');
 expect(rule('adachi-night','evening','2011-07-12').unavailable).toEqual([]);
 expect(rule('adachi-night','evening','2011-08-25').uncertain.join(' ')).toContain('Sources differ');
 expect(rule('adachi-day','day','2012-05-20').unavailable.join(' ')).toContain('not listed');
});
test('Adachi uses actual readiness, rank and current rescue without assuming future completion',()=>{
 expect(rule('adachi-night','evening','2011-05-20',{...base,readiness:{Jester:'not-ready'}}).unavailable.join(' ')).toContain('does not offer');
 expect(rule('adachi-night','evening','2011-05-20',{...base,ranks:{Jester:1}}).unavailable.join(' ')).toContain('during the day');
 expect(rule('adachi-night','evening','2011-05-23',{...base,ranks:{Jester:1}}).unavailable).toEqual([]);
 expect(rule('adachi-night','evening','2011-05-23',{...base,ranks:{Jester:1}}).uncertain.join(' ')).toContain('can change');
 expect(rule('adachi-night','evening','2011-05-20',{...base,ranks:{}}).uncertain.join(' ')).toContain('unknown');
 const rescue={...base,dungeons:{Kanji:'active' as const}};
 expect(rule('adachi-day','day','2011-05-20',rescue).unavailable.join(' ')).toContain('rescue');
 expect(rule('adachi-day','day','2011-05-23',rescue).uncertain.join(' ')).toContain('rescue');
});
test('recorded weather and rescue apply only today; exams remain conditional',()=>{
 const rain={...base,weather:'rain' as const};
 expect(rule('marie','day','2011-05-20',rain).unavailable.join(' ')).toContain('rainy');
 expect(rule('marie','day','2011-05-21',rain).unavailable).toEqual([]);
 expect(rule('marie','day','2011-07-01',{...base,ranks:{Aeon:4}}).uncertain.join(' ')).toContain('late July');
 const rescue={...base,dungeons:{Naoto:'active' as const}};
 expect(rule('naoto','day','2011-05-20',rescue).unavailable.join(' ')).toContain('rescue');
 expect(rule('naoto','day','2011-05-21',rescue).unavailable).toEqual([]);
 expect(rule('chie','day','2011-05-09').uncertain.join(' ')).toContain('exam');
 expect(rule('sayoko','evening','2011-05-09').uncertain).toEqual([]);
});
test('finished December dungeon warns without inventing the actual story date',()=>{
 const r=rule('marie','day','2011-12-22',{...base,date:'2011-12-22',dungeons:{December:'complete'}});
 expect(r.uncertain.join(' ')).toContain('window may already have ended');
 expect(rule('marie','day','2011-12-24',base).unavailable.join(' ')).toContain('December 23');
 expect(rule('naoki','day','2011-06-07',base).unavailable.join(' ')).toContain('early-June');
 expect(rule('naoki','day','2011-06-08',base).unavailable).toEqual([]);
});
test('known unlock gates block today but never assume that future stats stay unchanged',()=>{
 const early={...base,ranks:{Fortune:0,Strength:2,Moon:0,'Hanged Man':0,Death:0,Devil:2},stats:{Knowledge:3,Courage:2,Understanding:2}};
 expect(rule('naoto','day',early.date,early).unavailable.join(' ')).toContain('Knowledge rank 5');
 expect(rule('ai','day',early.date,early).unavailable.join(' ')).toContain('Strength rank 4');
 expect(rule('naoki','day',early.date,early).unavailable.join(' ')).toContain('Understanding rank 3');
 expect(rule('hisano','day',early.date,early).unavailable.join(' ')).toContain('Devil rank 4');
 expect(rule('naoto','day','2011-05-23',early).unavailable).toEqual([]);
 expect(rule('naoto','day','2011-05-23',early).uncertain.join(' ')).toContain('future date');
 expect(rule('naoto','day',early.date,{...early,ranks:{Fortune:1}}).unavailable).toEqual([]);
});
