import {expect,test} from '@playwright/test';
import {projectRanks} from '../src/rankProjections';
import type {AdaptiveState} from '../src/adaptiveScheduler';

const base:AdaptiveState={date:'2011-05-16',slot:'day',ranks:{Chariot:2,Magician:2,Justice:1},stats:{Courage:2,Expression:2},readiness:{Chariot:'not-ready',Magician:'ready'},weather:'clear',unavailable:[],personaArcana:[],inventoryKnown:false,completed:[],skipped:[],locks:{}};

test('what-if scenarios honor readiness, occupancy and coordinated slots',()=>{
 const state={...base,completed:['2011-05-19:slot:day'],locks:{'2011-05-21:day':'chie'}};
 const before=JSON.stringify(state),result=projectRanks(state);
 for(const scenario of Object.values(result.assignments)){
  expect(new Set(scenario.map(item=>`${item.date}:${item.slot}`)).size).toBe(scenario.length);
  expect(new Set(scenario.map(item=>`${item.date}:${item.arcana}`)).size).toBe(scenario.length);
  expect(scenario.some(item=>item.date==='2011-05-19'&&item.slot==='day')).toBe(false);
 }
 const chie=result.links.find(item=>item.arcana==='Chariot')!;
 expect(chie.readiness).toBe('not-ready');expect(chie.remainingRanks).toBe(8);
 expect(chie.scenarios.optimistic!.dates).not.toContain('2011-05-16');
 expect(chie.scenarios.expected!.needed).toBeGreaterThan(chie.scenarios.optimistic!.needed);
 expect(result.assumptions.expected).toContain('Illustrative');
 expect(result.links.find(item=>item.arcana==='Hermit')?.status).toBe('unknown');
 expect(JSON.stringify(state)).toBe(before);
});

test('a rescue reservation cannot be double-booked when an Arcana has two daily activities',()=>{
 const state:AdaptiveState={...base,date:'2011-06-05',ranks:{Jester:2},readiness:{Jester:'ready'},dungeons:{Rise:'active'}};
 const result=projectRanks(state);
 for(const visits of Object.values(result.assignments))expect(visits.some(v=>v.date==='2011-06-05'&&v.slot==='day')).toBe(false);
});

for(const state of [
 {...base,date:'2011-04-18',ranks:{Chariot:1,Magician:1},stats:{Knowledge:1,Courage:1}},
 {...base,date:'2011-08-05',ranks:{Chariot:5,Magician:7,Justice:3},stats:{Knowledge:3,Expression:2}},
 {...base,date:'2012-01-23',ranks:{Chariot:7,Magician:9,Justice:6},stats:{Knowledge:5,Expression:5}},
] satisfies AdaptiveState[])test(`synthetic projections remain coherent from ${state.date}`,()=>{
 const result=projectRanks(state);
 for(const tier of ['optimistic','expected','conservative'] as const){
  const visits=result.assignments[tier];
  expect(new Set(visits.map(item=>`${item.date}:${item.slot}`)).size).toBe(visits.length);
  expect(visits.every(item=>item.date>=state.date&&item.date<='2012-02-05')).toBe(true);
  for(const link of result.links){const scenario=link.scenarios[tier];if(scenario?.completionDate)expect(scenario.assigned).toBeGreaterThanOrEqual(scenario.needed)}
 }
});
