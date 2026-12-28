import {test,expect} from '@playwright/test';

test('preloaded application chunks support opening the planner after an offline reload',async({page,context})=>{
 await page.goto('/');await page.evaluate(async()=>{await navigator.serviceWorker.ready;if(!navigator.serviceWorker.controller)await new Promise<void>(resolve=>navigator.serviceWorker.addEventListener('controllerchange',()=>resolve(),{once:true}))});
 await context.setOffline(true);await page.reload();await page.getByRole('button',{name:'Open run planner'}).click();await expect(page.getByRole('heading',{name:'Run planner.'})).toBeVisible();
});
