import {test,expect} from '@playwright/test';
test('playthrough reset does not erase pending editor drafts',async({page})=>{
 await page.addInitScript(()=>{localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},date:'2011-05-16',ranks:{Magician:3}}));localStorage.setItem('p4g.v1.game-state-drafts',JSON.stringify({quests:'unfinished'}));});
 await page.goto('/');await page.getByRole('button',{name:'My Progress',exact:true}).first().click();await page.getByText('Start a new playthrough',{exact:true}).click();await page.getByRole('button',{name:'Back up and start new playthrough'}).click();
 await expect(page.getByText('Finish or discard the pending game-state draft before changing playthroughs.')).toBeVisible();await expect(page.getByLabel('Magician rank')).toHaveValue('3');
});
