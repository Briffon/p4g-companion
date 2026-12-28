import {test,expect} from '@playwright/test';
test('progress updates propagate between tabs without a reload',async({context,page})=>{
 await page.goto('/');const second=await context.newPage();await second.goto('/');
 await page.getByRole('button',{name:'My Progress',exact:true}).first().click();await second.getByRole('button',{name:'My Progress',exact:true}).first().click();
 await page.getByLabel('Magician rank').selectOption('4');await expect(second.getByLabel('Magician rank')).toHaveValue('4');
 await second.getByLabel('Chariot rank').selectOption('3');await expect(page.getByLabel('Chariot rank')).toHaveValue('3');await expect(page.getByLabel('Magician rank')).toHaveValue('4');
});
