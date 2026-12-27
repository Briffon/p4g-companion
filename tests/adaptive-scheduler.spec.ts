import {test,expect} from '@playwright/test';
import {activities,evaluateActivity,generateSchedule,type AdaptiveState} from '../src/adaptiveScheduler';

const base:AdaptiveState={date:'2011-05-16',slot:'day',ranks:{Chariot:2,Magician:2,Priestess:1},readiness:{},weather:'clear',unavailable:[],personaArcana:[],inventoryKnown:false,completed:[],skipped:[],locks:{}};
test('draft preserves state, responds to exclusions and ranks, and honors locks',()=>{
 const before=JSON.stringify(base);const original=generateSchedule(base);const first=original[0].recommendation!.activity.id;
 const next=generateSchedule({...base,unavailable:[`${base.date}:${first}`]});expect(next[0].recommendation?.activity.id).not.toBe(first);expect(next[0].alternatives.length).toBeGreaterThan(0);
 const locked=generateSchedule({...base,locks:{'2011-05-16:day':first},unavailable:[`${base.date}:${first}`]});expect(locked[0].warning).toContain('conflicts');
 const maxed=generateSchedule({...base,ranks:{...base.ranks,Chariot:10}});expect(maxed[0].recommendation?.activity.id).not.toBe('chie');
 expect(JSON.stringify(base)).toBe(before);expect(generateSchedule(base)).toEqual(original);
});
test('rain, unknown weather, readiness, Arcana and elapsed slots are distinguished',()=>{
 const chie=activities.find(a=>a.id==='chie')!;
 expect(evaluateActivity(chie,{...base,weather:'rain'},base.date).eligibility).toBe('unavailable');
 expect(evaluateActivity(chie,{...base,weather:'unknown'},base.date).eligibility).toBe('uncertain');
 expect(evaluateActivity(chie,{...base,readiness:{Chariot:'not-ready'},inventoryKnown:true},base.date).reasons.join(' ')).toContain('not ready');
 const tutor=activities.find(a=>a.id==='shu')!;
 expect(evaluateActivity(tutor,{...base,stats:{Understanding:3}},base.date).eligibility).toBe('unavailable');
 expect(evaluateActivity(tutor,{...base,stats:{Understanding:5}},base.date).eligibility).toBe('uncertain');
 expect(generateSchedule({...base,slot:'evening'})[0].slot).toBe('evening');
});
for(let n=0;n<30;n++)test(`conditional planner scenario ${n+1} yields an alternative after an exclusion`,()=>{
 const date=`2011-05-${String(1+n).padStart(2,'0')}`;const state={...base,date,ranks:{...base.ranks,Chariot:n%3===0?10:n%10},weather:n%4===0?'rain' as const:'unknown' as const};
 const first=generateSchedule(state,1)[0].recommendation;expect(first).toBeTruthy();
 const revised=generateSchedule({...state,unavailable:[`${date}:${first!.activity.id}`]},1)[0];expect(revised.recommendation).toBeTruthy();expect(revised.recommendation!.activity.id).not.toBe(first!.activity.id);expect(revised.recommendation!.eligibility).toBe('uncertain');
});
test('draft preferences persist and can be undone',async({page})=>{
 await page.setViewportSize({width:700,height:900});await page.goto('/');await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Generate a conditional seven-day draft').click();await page.getByLabel('Adaptive time slot').selectOption('evening');await expect(page.getByText(/2011-04-11 \/ evening/)).toBeVisible();await page.reload();await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Generate a conditional seven-day draft').click();await expect(page.getByLabel('Adaptive time slot')).toHaveValue('evening');await page.getByLabel('Adaptive time slot').selectOption('day');await page.getByRole('button',{name:'Undo last schedule preference'}).click();await expect(page.getByLabel('Adaptive time slot')).toHaveValue('evening');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
