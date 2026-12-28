import {test,expect} from '@playwright/test';

test('assessment reports recorded completion and does not promise a max run',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},date:'2011-05-16',ranks:{Magician:10,Chariot:2}})));
 await page.goto('/');await page.getByRole('button',{name:'Open run planner'}).click();
 await page.getByText('Generate a conditional seven-day draft').click();await page.getByText('Max Social Link assessment').click();
 const panel=page.locator('details').filter({has:page.locator('summary').getByText('Max Social Link assessment')}).last();
 await expect(panel).toContainText('Insufficient information');await expect(panel).toContainText('1 of 23 Arcana recorded at rank 10');await expect(panel).toContainText('not a verified max-run result');
});
