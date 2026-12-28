import {test,expect} from '@playwright/test';
test('cloud settings are optional and preserve local progress without configuration',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{general:'keep'},ranks:{Magician:3}})));
 await page.goto('/');await page.getByRole('button',{name:'Settings',exact:true}).first().click();
 await expect(page.getByRole('heading',{name:'Cloud sync'})).toBeVisible();await expect(page.getByText('Cloud sync is not configured.')).toBeVisible();
 await page.reload();await page.getByRole('button',{name:'My Progress',exact:true}).first().click();await expect(page.getByLabel('Magician rank')).toHaveValue('3');await expect(page.locator('#notes')).toHaveValue('keep');
});
