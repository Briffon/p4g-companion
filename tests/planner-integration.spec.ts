import {test,expect} from '@playwright/test';
import {isKnownTimeActivity,reservesSlot,taskSlot} from '../src/checklistSlots';
import {tasksForDate} from '../src/plannerData';

test('player availability checks regenerate the draft and persist by date',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},date:'2011-05-16',ranks:{Chariot:2},game:{weather:'clear'}})));
 await page.goto('/');await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Baseline walkthrough and checklist').click();await page.getByText('Generate a conditional seven-day draft').click();await page.getByText('Record an in-game availability check').click();
 await page.getByLabel('Availability activity').selectOption('chie');await page.getByLabel('Availability observation').selectOption('unavailable');await page.getByRole('button',{name:'Save availability check'}).click();
 await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.adaptive')||'{}').confirmations?.['2011-05-16:chie'])).toBe('unavailable');
 const card=page.locator('article.choice').filter({has:page.getByText('May 16 / day',{exact:true})});await expect(card.locator('p').filter({hasText:'Conditional suggestion:'})).not.toContainText('Spend time with Chie');
 await page.reload();await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Baseline walkthrough and checklist').click();await page.getByText('Generate a conditional seven-day draft').click();await page.getByText('Record an in-game availability check').click();await expect(page.getByText('May 16 — Spend time with Chie: unavailable')).toBeVisible();
 await page.getByRole('button',{name:'Remove availability check May 16 Spend time with Chie'}).click();await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.adaptive')||'{}').confirmations?.['2011-05-16:chie']??null)).toBeNull();
 await page.getByLabel('Availability date month').selectOption('5');await page.getByLabel('Availability date day').selectOption('17');await page.getByLabel('Availability activity').selectOption('chie');await page.getByLabel('Availability observation').selectOption('unavailable');await page.getByRole('button',{name:'Save availability check'}).click();
 await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.adaptive')||'{}').confirmations?.['2011-05-17:chie'])).toBe('unavailable');await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.adaptive')||'{}').confirmations?.['2011-05-16:chie']??null)).toBeNull();
});

test('a player availability check does not override a known rain restriction',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},date:'2011-05-16',ranks:{Chariot:2},game:{weather:'rain'}})));
 await page.goto('/');await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Baseline walkthrough and checklist').click();await page.getByText('Generate a conditional seven-day draft').click();await page.getByText('Record an in-game availability check').click();await page.getByLabel('Availability activity').selectOption('chie');await page.getByRole('button',{name:'Save availability check'}).click();
 await page.getByLabel('Preferred activity May 16 day').selectOption('chie');const card=page.locator('article.choice').filter({has:page.getByText('May 16 / day',{exact:true})});await expect(card.getByText('Locked activity conflicts with recorded state.')).toBeVisible();await expect(card.getByText(/not available in rain/)).toBeVisible();
});

test('manually assigning a completed story activity preserves that time slot',async({page})=>{
 await page.addInitScript(()=>{if(localStorage.getItem('p4g.v1.progress'))return;localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},date:'2011-04-11'}));localStorage.setItem('p4g.v1.planner',JSON.stringify({date:'2011-04-11',tasks:{},notes:{}}))});
 await page.goto('/');await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Baseline walkthrough and checklist').click();const intro=page.locator('.planner-task').filter({hasText:'Begin the new game'});await intro.getByRole('button',{name:'Mark done'}).click();await intro.getByLabel('Time used for intro').selectOption('day');
 await page.getByText('Generate a conditional seven-day draft').click();const card=page.locator('article.choice').filter({has:page.getByText('April 11 / day',{exact:true})});await expect(card.getByText('Recorded complete: daily checklist activity')).toBeVisible();
 await page.reload();await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Baseline walkthrough and checklist').click();await expect(page.locator('.planner-task').filter({hasText:'Begin the new game'}).getByLabel('Time used for intro')).toHaveValue('day');await page.getByText('Generate a conditional seven-day draft').click();await expect(card.getByText('Recorded complete: daily checklist activity')).toBeVisible();
 await intro.getByLabel('Time used for intro').selectOption('');await expect(card.getByText('Conditional suggestion:',{exact:false})).toBeVisible();
});

test('past active rescue deadline is shown as a discrepancy, not a recovery promise',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},date:'2011-06-05',game:{dungeons:{Kanji:'active'}}})));
 await page.goto('/');await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Baseline walkthrough and checklist').click();await page.getByText('Generate a conditional seven-day draft').click();await expect(page.getByText(/recorded Kanji rescue deadline.*has passed/i)).toContainText('recovery is not established');
});

test('time-slot classification distinguishes study and reading from free Fox errands',()=>{
 const reading=tasksForDate('2011-04-22').find(t=>t.text.includes('read The Lovely Man'))!;
 const fox=tasksForDate('2011-05-13').find(t=>t.text.startsWith('Fox request:'))!;
 expect(isKnownTimeActivity(reading)).toBe(true);expect(taskSlot(reading)).toBe('evening');
 expect(reservesSlot(reading,undefined)).toBe(true);expect(reservesSlot(reading,'skipped')).toBe(false);
 expect(isKnownTimeActivity(fox)).toBe(false);expect(reservesSlot(fox,undefined)).toBe(false);expect(reservesSlot(fox,'done')).toBe(true);
});

test('completed reading reserves the evening and can be marked as free',async({page})=>{
 await page.addInitScript(()=>{if(localStorage.getItem('p4g.v1.progress'))return;localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},date:'2011-04-22'}));localStorage.setItem('p4g.v1.planner',JSON.stringify({date:'2011-04-22',tasks:{},notes:{}}))});
 await page.goto('/');await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Baseline walkthrough and checklist').click();
 const reading=page.locator('.planner-task').filter({hasText:'read The Lovely Man'});await reading.getByRole('button',{name:'Mark done'}).click();
 await page.getByText('Generate a conditional seven-day draft').click();const card=page.locator('article.choice').filter({has:page.getByText('April 22 / evening',{exact:true})});
 await expect(card.getByText('Recorded complete: daily checklist activity')).toBeVisible();
 await reading.getByRole('button',{name:'Uses time slot'}).click();await expect(card.getByText('Conditional suggestion:',{exact:false})).toBeVisible();
 await page.reload();await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Baseline walkthrough and checklist').click();await expect(page.locator('.planner-task').filter({hasText:'read The Lovely Man'}).getByRole('button',{name:'Free action / unknown'})).toBeVisible();
});

test('free Fox errand does not reserve the day unless the player confirms it used time',async({page})=>{
 await page.addInitScript(()=>{localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},date:'2011-05-13'}));localStorage.setItem('p4g.v1.planner',JSON.stringify({date:'2011-05-13',tasks:{},notes:{}}))});
 await page.goto('/');await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Baseline walkthrough and checklist').click();const fox=page.locator('.planner-task').filter({hasText:'Fox request: talk to the student outside'});await fox.getByRole('button',{name:'Mark done'}).click();
 await page.getByText('Generate a conditional seven-day draft').click();const card=page.locator('article.choice').filter({has:page.getByText('May 13 / day',{exact:true})});await expect(card.getByText('Conditional suggestion:',{exact:false})).toBeVisible();
 await fox.getByRole('button',{name:'Free action / unknown'}).click();await expect(card.getByText('Recorded complete: daily checklist activity')).toBeVisible();
});

test('opportunity estimates remain conditional and cover every Arcana',async({page})=>{
 await page.addInitScript(()=>{localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},date:'2011-05-16',ranks:{Magician:3}}))});
 await page.goto('/');await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Baseline walkthrough and checklist').click();await page.getByText('Generate a conditional seven-day draft').click();
 await page.getByText('Conditional Social Link opportunities').click();await expect(page.getByText(/Typical weekday counts are not verified/)).toBeVisible();
 await expect(page.getByText('Magician / CONDITIONAL')).toBeVisible();await expect(page.getByText('Fool / UNKNOWN')).toBeVisible();await expect(page.getByText(/not a feasibility proof/).first()).toBeVisible();
});

test('a completed baseline rank reserves its slot in the adaptive draft',async({page})=>{
 await page.addInitScript(()=>{localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},date:'2011-04-22',ranks:{Magician:2}}));localStorage.setItem('p4g.v1.planner',JSON.stringify({date:'2011-04-22',tasks:{},notes:{}}))});
 await page.goto('/');await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Baseline walkthrough and checklist').click();
 await page.locator('.planner-task').filter({hasText:'Magician rank 3'}).getByRole('button',{name:'Mark done'}).click();
 await page.getByText('Generate a conditional seven-day draft').click();const card=page.locator('article.choice').filter({has:page.getByText('April 22 / day',{exact:true})});
 await expect(card.getByText('Recorded complete:',{exact:false})).toBeVisible();await expect(card.getByText('Marked complete in the daily checklist.',{exact:false})).toBeVisible();await expect(card.getByText('Conditional suggestion:',{exact:false})).toHaveCount(0);
 const task=page.locator('.planner-task').filter({hasText:'Magician rank 3'});await task.getByRole('button',{name:'Uses time slot'}).click();await expect(card.getByText('Conditional suggestion:',{exact:false})).toBeVisible();
});

for(const width of [344,700])test(`adaptive checklist and calendar synchronize at ${width}px`,async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},date:'2011-05-16',ranks:{Chariot:2,Magician:2}})));
 await page.setViewportSize({width,height:900});await page.goto('/');await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Baseline walkthrough and checklist').click();
 await page.getByText('Generate a conditional seven-day draft').click();
 const card=page.locator('article.choice').filter({has:page.getByText('May 16 / day',{exact:true})});
 const first=await card.locator('p').filter({hasText:'Conditional suggestion:'}).innerText();
 await card.getByRole('button',{name:'Skip suggested activity'}).click();
 await expect(card.getByText('Skipped:',{exact:false})).toBeVisible();
 await expect(card.locator('p').filter({hasText:'Conditional suggestion:'})).not.toHaveText(first);
 await card.getByRole('button',{name:'Complete suggested activity'}).click();
 await expect(card.getByText('Recorded complete:',{exact:false})).toBeVisible();
 await card.getByRole('button',{name:'Open date in calendar'}).click();
 await expect(page.getByLabel('Planner month')).toHaveValue('2011-05');
 await expect(page.getByRole('button',{name:/May 16, partially complete/})).toBeVisible();
 await page.reload();await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Baseline walkthrough and checklist').click();await page.getByText('Generate a conditional seven-day draft').click();
 const restored=page.locator('article.choice').filter({has:page.getByText('May 16 / day',{exact:true})});await expect(restored.getByText('Recorded complete:',{exact:false})).toBeVisible();await expect(restored.getByText('Skipped:',{exact:false})).toBeVisible();
 await restored.getByRole('button',{name:'Undo completed activity'}).click();await expect(restored.locator('p').filter({hasText:'Conditional suggestion:'})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});

test('full-playthrough draft can browse a later month without changing the saved date',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},date:'2011-05-16',ranks:{Chariot:2}})));
 await page.goto('/');await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Baseline walkthrough and checklist').click();await page.getByText('Generate a conditional seven-day draft').click();
 await page.getByLabel('Adaptive planning horizon').selectOption('365');await page.getByLabel('Adaptive month').selectOption('2012-02');
 await expect(page.getByText('February 1 / day',{exact:true})).toBeVisible();await expect(page.getByText('Starting date:',{exact:false})).toContainText('May 16');
 await page.getByText('Deadline estimates and uncertainty').click();await expect(page.getByText(/Dates are reminders, not proof/)).toBeVisible();
});

test('alternative suggestions show locations and can be selected without changing recorded ranks',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},date:'2011-05-16',ranks:{Chariot:2,Magician:2},game:{weather:'clear'}})));
 await page.setViewportSize({width:344,height:882});await page.goto('/');await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Baseline walkthrough and checklist').click();await page.getByText('Generate a conditional seven-day draft').click();
 const card=page.locator('article.choice').filter({has:page.getByText('May 16 / day',{exact:true})});await card.getByText(/Other conditional options/).click();
 const alternative=card.locator('details .choice').first();await expect(alternative.locator('p').first()).not.toBeEmpty();const title=await alternative.locator('strong').innerText();await alternative.getByRole('button',{name:'Choose this option'}).click();
 await expect(card).toContainText(title);await expect(card.getByLabel('Preferred activity May 16 day')).not.toHaveValue('');await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.progress')||'{}').ranks.Chariot)).toBe(2);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
