import {test,expect} from '@playwright/test';
import {recordedOpportunities} from '../src/recordedOpportunities';
import {estimateOpportunities,generateSchedule,type AdaptiveState} from '../src/adaptiveScheduler';

const base:AdaptiveState={date:'2011-05-16',slot:'day',ranks:{Chariot:3,Magician:2},readiness:{Chariot:'not-ready'},weather:'clear',unavailable:[],personaArcana:[],inventoryKnown:false,completed:[],skipped:[],locks:{},confirmations:{'2011-05-16:chie':'available','2011-05-17:yosuke':'available'}};
test('offers recorded visits without asserting rank-up or mutating progress',()=>{
 const snapshot=JSON.stringify(base);const options=recordedOpportunities(base);expect(options.map(x=>x.activity.id)).toEqual(['chie','yosuke']);expect(options[0].readiness).toBe('not-ready');expect(options[0].candidate.eligibility).toBe('uncertain');expect(JSON.stringify(base)).toBe(snapshot);
});
test('excludes unavailable, completed, locked and expired observations',()=>{
 expect(recordedOpportunities({...base,weather:'rain'}).map(x=>x.activity.id)).toEqual(['yosuke']);
 expect(recordedOpportunities({...base,completed:['2011-05-16:slot:day'],locks:{'2011-05-17:day':'chie'}})).toEqual([]);
 expect(recordedOpportunities({...base,date:'2011-05-18'})).toEqual([]);
 expect(recordedOpportunities({...base,ranks:{Chariot:10,Magician:10}})).toEqual([]);
});
test('exam slots are excluded even when an activity is recorded as available',()=>{
 const state={...base,date:'2011-05-09',confirmations:{'2011-05-09:chie':'available'}};
 expect(recordedOpportunities(state)).toEqual([]);expect(generateSchedule(state,3).every(slot=>!slot.recommendation)).toBeTruthy();
 expect(estimateOpportunities(state).find(x=>x.arcana==='Chariot')?.candidateDates).not.toContain('2011-05-09');
});
test('a recorded opportunity can be locked without changing actual rank',async({page})=>{
 await page.addInitScript(()=>{localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},date:'2011-05-16',ranks:{Chariot:3},game:{slot:'day',weather:'clear',readiness:{Chariot:'not-ready'}}}));localStorage.setItem('p4g.v1.adaptive',JSON.stringify({slot:'day',weather:'clear',unavailable:[],locks:{},confirmations:{'2011-05-16:chie':'available'}}))});
 await page.setViewportSize({width:344,height:882});await page.goto('/');await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Generate a conditional seven-day draft').click();await page.getByText('Schedule a recorded opportunity').click();
 const opportunity=page.locator('article.choice').filter({hasText:'2011-05-16 / day: Spend time with Chie'});await expect(opportunity).toContainText('not-ready');await opportunity.getByRole('button',{name:'Lock this activity'}).click();await expect(page.getByLabel('Preferred activity 2011-05-16:day')).toHaveValue('chie');
 await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.progress')||'{}').ranks.Chariot)).toBe(3);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
