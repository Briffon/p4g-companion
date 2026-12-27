import {test,expect} from '@playwright/test';
import {activities,evaluateActivity,generateSchedule,estimateDeadlineRisks,type AdaptiveState} from '../src/adaptiveScheduler';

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
test('active dungeon deadlines reserve one proposed day and completed slots are not replaced',()=>{
 const s={...base,date:'2011-05-31',dungeons:{Kanji:'active' as const},completed:['2011-05-31:chie']};
 const slots=generateSchedule(s,4);expect(slots[0].completed).toBeTruthy();expect(slots[0].recommendation).toBeUndefined();
 const reserved=slots.filter(x=>x.recommendation?.reasons.some(r=>r.includes('One slot is reserved')));expect(reserved).toHaveLength(1);expect(reserved[0].recommendation?.activity.id).toBe('dungeon');
 expect(generateSchedule({...s,dungeons:{Kanji:'complete'}},4).some(x=>x.recommendation?.reasons.some(r=>r.includes('One slot is reserved')))).toBeFalsy();
});
test('deadline estimates do not promise completion and use actual ranks',()=>{
 const s={...base,date:'2011-10-30',ranks:{Jester:5}};const risks=estimateDeadlineRisks(s);const jester=risks.find(x=>x.arcana==='Jester'&&x.target===6)!;expect(jester.daysLeft).toBe(2);expect(jester.remainingRanks).toBe(1);expect(jester.warning).toContain('not been established');
 expect(estimateDeadlineRisks({...s,ranks:{Jester:6}}).some(x=>x.arcana==='Jester'&&x.target===6)).toBeFalsy();
});
test('conditional Jester reminder explains its minimum-rank prerequisite',()=>{
 const state={...base,date:'2011-12-01',ranks:{Jester:3}};
 const reminder=estimateDeadlineRisks(state).find(x=>x.arcana==='Jester'&&x.date==='2011-12-07')!;
 expect(reminder.conditional).toBeTruthy();expect(reminder.warning).toContain('requiring');expect(reminder.warning).toContain('does not meet');expect(reminder.warning).toContain('not necessarily a hard deadline');
 const unknown=estimateDeadlineRisks({...state,ranks:{}}).find(x=>x.arcana==='Jester'&&x.date==='2011-12-07')!;expect(unknown.remainingRanks).toBeNull();expect(unknown.warning).toContain('rank is unknown');
});
test('planning spans the remaining game without changing saved ranks',()=>{
 const state={...base,date:'2011-12-01',ranks:{...base.ranks}};const snapshot=JSON.stringify(state);const slots=generateSchedule(state,365);expect(slots.at(-1)?.date).toBe('2012-03-20');expect(JSON.stringify(state)).toBe(snapshot);
});
for(let n=0;n<30;n++)test(`conditional planner scenario ${n+1} yields an alternative after an exclusion`,()=>{
 const date=`2011-05-${String(1+n).padStart(2,'0')}`;const state={...base,date,ranks:{...base.ranks,Chariot:n%3===0?10:n%10},weather:n%4===0?'rain' as const:'unknown' as const};
 const first=generateSchedule(state,1)[0].recommendation;expect(first).toBeTruthy();
 const revised=generateSchedule({...state,unavailable:[`${date}:${first!.activity.id}`]},1)[0];expect(revised.recommendation).toBeTruthy();expect(revised.recommendation!.activity.id).not.toBe(first!.activity.id);expect(revised.recommendation!.eligibility).toBe('uncertain');
});
test('draft preferences persist and can be undone',async({page})=>{
 await page.setViewportSize({width:700,height:900});await page.goto('/');await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Generate a conditional seven-day draft').click();await page.getByLabel('Adaptive time slot').selectOption('evening');await expect(page.getByText(/2011-04-11 \/ evening/)).toBeVisible();await page.reload();await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Generate a conditional seven-day draft').click();await expect(page.getByLabel('Adaptive time slot')).toHaveValue('evening');await page.getByLabel('Adaptive time slot').selectOption('day');await page.getByRole('button',{name:'Undo last schedule preference'}).click();await expect(page.getByLabel('Adaptive time slot')).toHaveValue('evening');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
