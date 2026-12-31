import {test,expect} from '@playwright/test';
for(const width of [344,700,1440]) test(`daily usability at ${width}px`,async({page})=>{
 await page.setViewportSize({width,height:900});
 await page.addInitScript(()=>localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},date:'1999-06-25',ranks:{Chariot:4},stats:{},game:{readiness:{Chariot:'ready'}}})));
 await page.goto('/');await page.getByRole('button',{name:'Open run planner'}).click();
 await expect(page.getByLabel('Daily itinerary')).toContainText('Saturday, June 25');
 await expect(page.getByLabel('Daily itinerary')).toContainText('Daytime');
 await expect(page.getByLabel('Daily itinerary')).toContainText('Evening');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await page.getByRole('button',{name:'Edit game progress'}).click();
 await expect(page.getByLabel('In-game date month')).toHaveValue('6');await expect(page.getByLabel('In-game date day')).toHaveValue('25');
 await page.getByLabel('In-game date month').selectOption('1');await page.getByLabel('In-game date day').selectOption('5');
 await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.progress')!).date)).toBe('2012-01-05');
 await page.getByRole('button',{name:'Save Progress',exact:true}).click();await expect(page.getByText(/Saved locally/).first()).toBeVisible();
 if(width<=700)await page.getByRole('navigation',{name:'Mobile navigation'}).getByRole('button',{name:'Links',exact:true}).click();else await page.getByRole('button',{name:'Social Links',exact:true}).click();await page.getByRole('button',{name:/Chie Satonaka/}).click();
 await expect(page.locator('.rank-panel h3')).toHaveText('Rank 4 to Rank 5');await expect(page.getByRole('button',{name:'Reveal rank details'})).toHaveCount(0);
 await page.getByLabel('Hide rank details until revealed').check();await expect(page.getByRole('button',{name:'Reveal rank details'})).toBeVisible();
});
test('classroom checkbox shares the saved daily checklist',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},date:'2011-04-14'})));
 await page.goto('/');await page.getByRole('button',{name:'Open run planner'}).click();const card=page.locator('.itinerary-card').filter({hasText:'Year before 1 AD'});await expect(card).toContainText('1 BC');await card.getByRole('checkbox').check();
 await expect.poll(()=>page.evaluate(()=>Object.entries(JSON.parse(localStorage.getItem('p4g.v1.planner')!).tasks).some(([k,v])=>k.startsWith('2011-04-14:answer-')&&v==='done'))).toBeTruthy();
 await page.reload();await page.getByRole('button',{name:'Open run planner'}).click();await expect(page.locator('.itinerary-card').filter({hasText:'Year before 1 AD'}).getByRole('checkbox')).toBeChecked();
});
