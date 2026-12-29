import {test,expect} from '@playwright/test';
import {evaluateStructuredRules,type RuleState} from '../src/activityRules';

const base:RuleState={date:'2011-10-01',ranks:{},readiness:{},weather:'clear'};

for(const [id,rescue] of [['yukiko','Yukiko'],['kanji','Kanji'],['rise','Rise'],['naoto','Naoto']] as const){
 test(`${rescue} rescue constrains today's own meeting without freezing future state`,()=>{
  const state:RuleState={...base,dungeons:{[rescue]:'active'}};
  const today=evaluateStructuredRules({id,slot:'day'},state,state.date);
  expect(today.unavailable.join(' ')).toContain(`${rescue}’s rescue is recorded as active`);
  const future=evaluateStructuredRules({id,slot:'day'},state,'2011-10-03');
  expect(future.unavailable.join(' ')).not.toContain(`${rescue}’s rescue is recorded as active`);
  expect(future.uncertain.join(' ')).toContain('Recheck after the rescue');
  const completed=evaluateStructuredRules({id,slot:'day'},{...state,dungeons:{[rescue]:'complete'}},state.date);
  expect(completed.unavailable.join(' ')).not.toContain(`${rescue}’s rescue is recorded as active`);
 });
}

test('job link initiation accounts for an unrecorded prior shift',()=>{
 const state={...base,ranks:{Temperance:0,Devil:0}};
 expect(evaluateStructuredRules({id:'eri',slot:'day'},state,state.date).uncertain.join(' ')).toContain('second daycare shift');
 expect(evaluateStructuredRules({id:'sayoko',slot:'evening'},state,state.date).uncertain.join(' ')).toContain('second hospital shift');
 expect(evaluateStructuredRules({id:'eri',slot:'day'},{...state,ranks:{Temperance:1}},state.date).uncertain.join(' ')).not.toContain('second daycare shift');
});
