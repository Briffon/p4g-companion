import {test,expect} from '@playwright/test';

test('editing a mid-game save updates the schedule and preserves completed activities',async({page})=>{
 await page.addInitScript(()=>{localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},date:'2011-05-31',ranks:{Chariot:2,Magician:3},stats:{Knowledge:2},game:{dungeons:{Kanji:'active'},slot:'day',weather:'clear'}}));localStorage.setItem('p4g.v1.planner',JSON.stringify({date:'2011-05-31',tasks:{},notes:{}}))});
 await page.setViewportSize({width:344,height:882});await page.goto('/');await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Generate a conditional seven-day draft').click();
 const start=page.locator('article.choice').filter({has:page.getByText('2011-05-31 / day',{exact:true})});await expect(start).toContainText('Explore a dungeon');await start.getByRole('button',{name:'Complete suggested activity'}).click();await expect(start).toContainText('Recorded complete');
 await page.getByRole('navigation',{name:'Mobile navigation'}).getByRole('button',{name:'Progress',exact:true}).click();await page.getByText('Edit game state').click();await page.getByLabel('Kanji dungeon status').selectOption('complete');await page.getByLabel('In-game date').fill('2011-06-01');await page.getByLabel('Chariot rank').selectOption('3');
 await page.getByRole('navigation',{name:'Mobile navigation'}).getByRole('button',{name:'Home',exact:true}).click();await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Generate a conditional seven-day draft').click();await expect(page.getByText('Starting date:',{exact:false})).toContainText('2011-06-01');await expect(page.getByText(/One slot is reserved for this active rescue/)).toHaveCount(0);
 await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.planner')||'{}').tasks['2011-05-31:adaptive-dungeon'])).toBe('done');
 await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.progress')||'{}').ranks.Chariot)).toBe(3);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
