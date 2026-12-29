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
test('Ai requires Courage to begin and Naoki requires introductory conversations',()=>{
 const start={...base,ranks:{Moon:0,Strength:4,'Hanged Man':0},stats:{Courage:2,Understanding:3}};
 expect(rule('ai','day',start.date,start).unavailable.join(' ')).toContain('Courage rank 3');
 const future=rule('ai','day','2011-05-23',start);
 expect(future.unavailable.join(' ')).not.toContain('Courage');
 expect(future.uncertain.join(' ')).toContain('Courage rank 3');
 expect(rule('ai','day',start.date,{...start,stats:{...start.stats,Courage:3}}).unavailable).toEqual([]);
 expect(rule('ai','day',start.date,{...start,ranks:{...start.ranks,Moon:1}}).unavailable.join(' ')).not.toContain('Courage');
 expect(rule('naoki','day','2011-06-08',start).uncertain.join(' ')).toContain('introductory conversations');
 expect(rule('naoki','day','2011-06-08',{...start,ranks:{'Hanged Man':1}}).uncertain.join(' ')).not.toContain('introductory conversations');
});
test('recorded availability is date-specific and never overrides sourced conflicts',()=>{
 const yes={...base,confirmations:{'2011-05-20:adachi-day':'available' as const}};
 const ok=rule('adachi-day','day','2011-05-20',yes);expect(ok.playerConfirmed).toBe(true);expect(ok.uncertain.join(' ')).toContain('Rank-up readiness');
 const different=rule('adachi-day','day','2011-05-23',yes);expect(different.playerConfirmed).toBeUndefined();
 const contradiction=rule('adachi-day','day','2011-05-20',{...yes,dungeons:{Kanji:'active'}});expect(contradiction.unavailable.join(' ')).toContain('rescue');expect(contradiction.uncertain.join(' ')).toContain('conflicts');expect(contradiction.playerConfirmed).toBeUndefined();
 const no=rule('marie','day','2011-05-20',{...base,confirmations:{'2011-05-20:marie':'unavailable'}});expect(no.unavailable.join(' ')).toContain('You recorded');
});
test('rank stat requirements do not rule out non-rank visits',()=>{
 const nanako=rule('nanako','evening',base.date,{...base,ranks:{Justice:3},stats:{Expression:2}});expect(nanako.unavailable).toEqual([]);expect(nanako.uncertain.join(' ')).toContain('Expression 3');
 const late=rule('nanako','evening',base.date,{...base,ranks:{Justice:5},stats:{Expression:3}});expect(late.uncertain.join(' ')).toContain('Expression 5');
 const fox=rule('fox','day',base.date,{...base,ranks:{Hermit:9},stats:{Expression:4}});expect(fox.uncertain.join(' ')).toContain('Expression 5');expect(fox.unavailable).toEqual([]);
 const dojima=rule('dojima','evening',base.date,{...base,ranks:{Hierophant:4}});expect(dojima.uncertain.join(' ')).toContain('Sources disagree');
});
test('disputed Kanji dates are not converted into false hard exclusions',()=>{
 const special=rule('kanji','day','2012-01-24',base);expect(special.unavailable).toEqual([]);expect(special.uncertain.join(' ')).toContain('scooter');
 const rank=rule('kanji','day','2012-01-14',{...base,ranks:{Emperor:6}});expect(rank.uncertain.join(' ')).toContain('rank 7');
});
test('party-member rescue restrictions require an in-game check',()=>{
 const r=rule('chie','day','2011-05-20',{...base,dungeons:{Kanji:'active'}});expect(r.unavailable).toEqual([]);expect(r.uncertain.join(' ')).toContain('Investigation Team');
 const done=rule('chie','day','2011-05-20',{...base,dungeons:{Kanji:'complete'}});expect(done.uncertain.join(' ')).not.toContain('Investigation Team');
});
test('recorded Fox request status informs guidance without asserting completion',()=>{
 const s={...base,ranks:{Hermit:9},stats:{Expression:5}};
 const active=rule('fox','day',base.date,{...s,quests:{'Quest 15':'active'}});expect(active.uncertain.join(' ')).toContain('recorded active');expect(active.unavailable).toEqual([]);
 const done=rule('fox','day',base.date,{...s,quests:{'The Shichiri Beach Guardian':'complete'}});expect(done.uncertain.join(' ')).toContain('recorded complete');expect(done.uncertain.join(' ')).toContain('remaining steps');
 const unknown=rule('fox','day',base.date,s);expect(unknown.uncertain.join(' ')).not.toContain('recorded complete');
});
test('Golden household Social Links use dated evening schedules and preserve rescue uncertainty',()=>{
 const jan={...base,date:'2012-01-23'};
 expect(rule('nanako','evening','2012-01-23',jan).unavailable).toEqual([]);
 expect(rule('dojima','evening','2012-01-23',jan).unavailable.join(' ')).toContain('not listed');
 expect(rule('dojima','evening','2012-01-24',jan).unavailable).toEqual([]);
 expect(rule('nanako','evening','2012-01-24',jan).unavailable.join(' ')).toContain('not listed');
 expect(rule('nanako','evening','2011-12-01',base).unavailable.join(' ')).toContain('not listed');
 expect(rule('nanako','evening','2012-01-23',{...jan,dungeons:{Kanji:'active'}}).uncertain.join(' ')).toContain('rescue');
 expect(rule('nanako','evening','2011-05-18',base).unavailable).toEqual([]);
 expect(rule('dojima','evening','2011-05-26',base).unavailable).toEqual([]);
});
test('mandatory exam days reserve only the verified time slots',()=>{
 for(const date of ['2011-05-09','2011-05-10','2011-05-11','2011-07-19','2011-07-22','2011-10-14','2011-10-19','2011-11-28','2011-12-02','2012-02-09']){
  expect(rule('read','day',date).unavailable.join(' ')).toContain('exam schedule');
  expect(rule('study','evening',date).unavailable.join(' ')).toContain('exam schedule');
 }
 expect(rule('chie','day','2011-05-12').unavailable.join(' ')).not.toContain('exam schedule');
 expect(rule('chie','day','2011-10-20').unavailable.join(' ')).not.toContain('exam schedule');
 expect(rule('study','evening','2011-10-20').unavailable.join(' ')).toContain('exam schedule');
 expect(rule('read','day','2011-07-23').unavailable.join(' ')).toContain('exam schedule');
 expect(rule('read','day','2011-10-16').unavailable.join(' ')).not.toContain('exam schedule');
});
