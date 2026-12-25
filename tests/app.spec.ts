import { test, expect } from '@playwright/test';
const viewports = [{name:'narrow',width:320,height:800},{name:'folded',width:402,height:874},{name:'unfolded',width:700,height:900},{name:'tablet',width:820,height:1180},{name:'desktop',width:1440,height:900}];
for(const viewport of viewports) test(`${viewport.name}: startup, navigation, theme and layout`, async ({page})=>{
 await page.setViewportSize(viewport); const errors:string[]=[]; page.on('pageerror',e=>errors.push(e.message)); await page.goto('/');
 await expect(page.getByRole('heading',{name:'Every day matters.'})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBeTruthy();
 await page.getByRole('button',{name:'Explore social links'}).click(); await expect(page.getByRole('heading',{name:'Social Links.'})).toBeVisible();
 await page.getByRole('button',{name:/Yosuke Hanamura/}).click(); await expect(page.getByRole('heading',{name:'Yosuke Hanamura'})).toBeVisible();
 await page.getByRole('button',{name:'Save to favorites'}).click(); await expect(page.getByRole('button',{name:'Saved to favorites'})).toBeVisible();
 await page.getByRole('button',{name:'Switch to light mode'}).click(); await expect(page.locator('html')).toHaveAttribute('data-theme','light'); await page.reload(); await expect(page.locator('html')).toHaveAttribute('data-theme','light');
 expect(errors).toEqual([]);
});
test('offline shell reloads after installation',async({page,context})=>{await page.goto('/'); await page.evaluate(async()=>{await navigator.serviceWorker.ready; if (!navigator.serviceWorker.controller) await new Promise<void>(resolve=>navigator.serviceWorker.addEventListener("controllerchange",()=>resolve(),{once:true}));}); await context.setOffline(true); await page.reload(); await expect(page.getByRole('heading',{name:'Every day matters.'})).toBeVisible();});
test('capture layouts',async({page})=>{for(const v of [{name:'mobile',width:402,height:874},{name:'desktop',width:1440,height:900}]){await page.setViewportSize(v);await page.goto('/');await page.screenshot({path:`screenshots/${v.name}.png`,fullPage:true});}});

test('all sections navigate and state survives resizing',async({page})=>{await page.setViewportSize({width:402,height:874}); await page.goto('/'); await page.getByRole('button',{name:'More',exact:true}).click(); for(const label of ['School Answers','Exams','Calendar','My Progress','Settings']) {await page.getByRole('navigation',{name:'More navigation'}).getByRole('button',{name:label}).click(); await expect(page.getByRole('heading',{name:new RegExp(label)})).toBeVisible(); await page.getByRole('button',{name:'More',exact:true}).click();} await page.getByRole('navigation',{name:'More navigation'}).getByRole('button',{name:'My Progress'}).click(); await page.getByLabel('YOUR NOTES').fill('A note'); await page.setViewportSize({width:700,height:900}); await expect(page.getByLabel('YOUR NOTES')).toHaveValue('A note'); await page.reload(); await page.getByRole('navigation',{name:'Mobile navigation'}).getByRole('button',{name:'Progress'}).click(); await expect(page.getByLabel('YOUR NOTES')).toHaveValue('A note');});

