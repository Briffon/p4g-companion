import {test,expect} from '@playwright/test';
test('progress assessment uses recorded ranks and makes uncertainty explicit',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},date:'2011-05-16',ranks:{Magician:10,Chariot:2}})));
 await page.goto('/');await page.getByRole('button',{name:'My Progress',exact:true}).first().click();
 const panel=page.getByRole('region',{name:'Max Social Link run assessment'});await expect(panel).toContainText('Insufficient information');await expect(panel).toContainText('1 of 23 Arcana recorded complete');
 await panel.getByText('View each Social Link').click();await expect(panel.getByText('Magician: Complete')).toBeVisible();await expect(panel.getByText('Chariot: Conditional estimate')).toBeVisible();await expect(panel).toContainText('not a verified max-run result');
});

test('conditional scenarios recalculate when recorded rank and readiness change',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},date:'2011-05-16',ranks:{Chariot:2},game:{readiness:{Chariot:'not-ready'}}})));
 await page.goto('/');await page.getByRole('button',{name:'My Progress',exact:true}).first().click();
 const panel=page.getByRole('region',{name:'Max Social Link run assessment'});await panel.getByText('View each Social Link').click();
 const chie=panel.locator('article.choice').filter({hasText:'Chariot:'});await expect(chie).toContainText('8 ranks remaining');await expect(chie).toContainText('Expected:');
 await page.getByLabel('Chariot rank').selectOption('3');await expect(chie).toContainText('7 ranks remaining');
 await page.getByText('Edit game state').click();await page.getByLabel('Game Chariot readiness').selectOption('ready');await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.progress')!).game.readiness.Chariot)).toBe('ready');
 await panel.getByText('Scenario assumptions').click();await expect(panel).toContainText('not a measured probability');await expect(panel).toContainText('Neither extra-visit rate is measured');
});
