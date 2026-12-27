import {test,expect} from '@playwright/test';

test('a completed baseline rank reserves its slot in the adaptive draft',async({page})=>{
 await page.addInitScript(()=>{localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},date:'2011-04-22',ranks:{Magician:2}}));localStorage.setItem('p4g.v1.planner',JSON.stringify({date:'2011-04-22',tasks:{},notes:{}}))});
 await page.goto('/');await page.getByRole('button',{name:'Open run planner'}).click();
 await page.locator('.planner-task').filter({hasText:'Magician rank 3'}).getByRole('button',{name:'Mark done'}).click();
 await page.getByText('Generate a conditional seven-day draft').click();const card=page.locator('article.choice').filter({has:page.getByText('2011-04-22 / day',{exact:true})});
 await expect(card.getByText('Recorded complete:',{exact:false})).toBeVisible();await expect(card.getByText('Marked complete in the daily checklist.',{exact:false})).toBeVisible();await expect(card.getByText('Conditional suggestion:',{exact:false})).toHaveCount(0);
});

for(const width of [344,700])test(`adaptive checklist and calendar synchronize at ${width}px`,async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},date:'2011-05-16',ranks:{Chariot:2,Magician:2}})));
 await page.setViewportSize({width,height:900});await page.goto('/');await page.getByRole('button',{name:'Open run planner'}).click();
 await page.getByText('Generate a conditional seven-day draft').click();
 const card=page.locator('article.choice').filter({has:page.getByText('2011-05-16 / day',{exact:true})});
 const first=await card.locator('p').filter({hasText:'Conditional suggestion:'}).innerText();
 await card.getByRole('button',{name:'Skip suggested activity'}).click();
 await expect(card.getByText('Skipped:',{exact:false})).toBeVisible();
 await expect(card.locator('p').filter({hasText:'Conditional suggestion:'})).not.toHaveText(first);
 await card.getByRole('button',{name:'Complete suggested activity'}).click();
 await expect(card.getByText('Recorded complete:',{exact:false})).toBeVisible();
 await card.getByRole('button',{name:'Open date in calendar'}).click();
 await expect(page.getByLabel('Planner month')).toHaveValue('2011-05');
 await expect(page.getByRole('button',{name:/2011-05-16, partially complete/})).toBeVisible();
 await page.reload();await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Generate a conditional seven-day draft').click();
 const restored=page.locator('article.choice').filter({has:page.getByText('2011-05-16 / day',{exact:true})});await expect(restored.getByText('Recorded complete:',{exact:false})).toBeVisible();await expect(restored.getByText('Skipped:',{exact:false})).toBeVisible();
 await restored.getByRole('button',{name:'Undo completed activity'}).click();await expect(restored.locator('p').filter({hasText:'Conditional suggestion:'})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});

test('full-playthrough draft can browse a later month without changing the saved date',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},date:'2011-05-16',ranks:{Chariot:2}})));
 await page.goto('/');await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Generate a conditional seven-day draft').click();
 await page.getByLabel('Adaptive planning horizon').selectOption('365');await page.getByLabel('Adaptive month').fill('2012-02');
 await expect(page.getByText('2012-02-01 / day',{exact:true})).toBeVisible();await expect(page.getByText('Starting date:',{exact:false})).toContainText('2011-05-16');
 await page.getByText('Deadline estimates and uncertainty').click();await expect(page.getByText(/Dates are reminders, not proof/)).toBeVisible();
});
