import {test,expect} from '@playwright/test';
import {allocateVisits} from '../src/visitAllocation';
import type {AdaptiveState} from '../src/adaptiveScheduler';
const state=():AdaptiveState=>({date:'2012-02-04',slot:'day',ranks:{Chariot:9,Magician:9},readiness:{},weather:'clear',unavailable:[],personaArcana:[],inventoryKnown:false,completed:[],skipped:[],locks:{}});
test('coordinated visits do not double book dates and adapt to recorded changes',()=>{
 const actual=state();const first=allocateVisits(actual);expect(first.assignments.length).toBeGreaterThan(0);
 expect(new Set(first.assignments.map(x=>`${x.date}:${x.slot}`)).size).toBe(first.assignments.length);
 expect(new Set(first.assignments.map(x=>`${x.arcana}:${x.date}`)).size).toBe(first.assignments.length);
 const selected=first.assignments[0];const updated={...actual,ranks:{...actual.ranks,[selected.arcana]:10},completed:[`${selected.date}:slot:${selected.slot}`]};const next=allocateVisits(updated);
 expect(next.assignments.some(x=>x.arcana===selected.arcana)).toBeFalsy();expect(next.assignments.some(x=>x.date===selected.date&&x.slot===selected.slot)).toBeFalsy();
 expect(actual.completed).toEqual([]);expect(actual.ranks[selected.arcana]).toBe(9);
});
test('unknown and story-driven links are never represented as solved',()=>{
 const result=allocateVisits(state());expect(result.unmodeled).toContain('Fool');expect(result.unmodeled).toContain('Hermit');expect(result.assignments.every(x=>x.arcana==='Chariot'||x.arcana==='Magician')).toBeTruthy();
});

test('coordinated draft is visible in the planner and clearly conditional',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},date:'2012-02-04',ranks:{Chariot:9,Magician:9}})));
 await page.goto('/');await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Generate a conditional seven-day draft').click();await page.getByText('Coordinated rank visit draft').click();
 await expect(page.getByText(/cannot establish or rule out a max run/)).toBeVisible();await expect(page.getByLabel('Coordinated visit month')).toHaveValue('2012-02');
});

test('a missed visit is reassigned without using a locked slot',()=>{
 const original=state();const before=allocateVisits(original);const visit=before.assignments[0];
 const changed={...original,skipped:[`${visit.date}:${visit.activityId}`],locks:{[`${visit.date}:${visit.slot}`]:'dungeon'}};
 const after=allocateVisits(changed);expect(after.assignments.some(x=>x.date===visit.date&&x.slot===visit.slot)).toBeFalsy();expect(after.assignments.some(x=>x.date===visit.date&&x.activityId===visit.activityId)).toBeFalsy();
});

test('coordinated preferences guide the draft without overriding locks or urgent rescues',async()=>{
 const {generateSchedule}=await import('../src/adaptiveScheduler');
 const actual:AdaptiveState={...state(),date:'2011-05-16',ranks:{Chariot:2,Magician:2},locks:{}};
 const preferred={'2011-05-16:day':'yosuke'};expect(generateSchedule(actual,1,preferred).find(x=>x.slot==='day')?.recommendation?.activity.id).toBe('yosuke');
 expect(generateSchedule({...actual,locks:{'2011-05-16:day':'chie'}},1,preferred).find(x=>x.slot==='day')?.recommendation?.activity.id).toBe('chie');
 const rescue={...actual,date:'2011-04-29',dungeons:{Yukiko:'active' as const}};expect(generateSchedule(rescue,1,{'2011-04-29:day':'read'}).find(x=>x.slot==='day')?.recommendation?.activity.id).toBe('dungeon');
});

test('competing links cannot both claim the sole remaining modeled day slot',()=>{
 const result=allocateVisits({...state(),date:'2012-02-05',ranks:{Magician:9,Priestess:9}});
 expect(result.assignments.filter(x=>x.slot==='day'&&x.date==='2012-02-05')).toHaveLength(1);
 expect(result.links.filter(x=>x.assigned<x.needed)).toHaveLength(1);
});
