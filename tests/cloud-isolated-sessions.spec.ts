import {test,expect,type BrowserContext} from '@playwright/test';
import type {RemoteSave,SaveSnapshot} from '../src/cloudSync';

// All requests are intercepted: these tests never contact the user's cloud project.
const host='https://mock-project.supabase.co';
const user={id:'00000000-0000-0000-0000-000000000001',aud:'authenticated',role:'authenticated',email:'isolated@example.invalid',app_metadata:{},user_metadata:{},created_at:'2025-01-01T00:00:00Z'};
const session={access_token:'mock.access.token',refresh_token:'mock-refresh',expires_at:Math.floor(Date.now()/1000)+86400,expires_in:86400,token_type:'bearer',user};
const initial:SaveSnapshot={progress:JSON.stringify({favorites:['Magician'],notes:{general:'original notes'},ranks:{Magician:3},stats:{Knowledge:2},date:'2011-05-10'}),planner:JSON.stringify({date:'2011-05-10',tasks:{'test-task':'done'},notes:{'2011-05-10':'original day note'}}),adaptive:JSON.stringify({slot:'day',weather:'unknown',unavailable:[],locks:{}})};
class MockCloud {
 row:RemoteSave|null=null;
 async attach(context:BrowserContext){
  await context.addInitScript(({host,session})=>{localStorage.setItem('p4g.cloud.config',JSON.stringify({url:host,key:'mock-public-key'}));localStorage.setItem('sb-mock-project-auth-token',JSON.stringify(session));},{host,session});
  await context.route('https://*.supabase.co/**',async route=>{
   const req=route.request(),url=new URL(req.url());
   const headers={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'GET,POST,OPTIONS','content-type':'application/json'};
   if(req.method()==='OPTIONS'){await route.fulfill({status:204,headers});return}
   if(url.pathname==='/rest/v1/p4g_saves'&&req.method()==='GET'){await route.fulfill({status:200,headers,body:JSON.stringify(this.row?[this.row]:[])});return}
   if(url.pathname==='/rest/v1/rpc/save_p4g_progress'&&req.method()==='POST'){
    const data=req.postDataJSON() as {expected_version:number|null;new_payload:SaveSnapshot};
    if(data.expected_version!==(this.row?.version??null)){await route.fulfill({status:200,headers,body:'[]'});return}
    this.row={version:(this.row?.version??0)+1,payload:structuredClone(data.new_payload),updated_at:new Date().toISOString()};
    await route.fulfill({status:200,headers,body:JSON.stringify([this.row])});return;
   }
   await route.fulfill({status:400,headers,body:JSON.stringify({message:'Unexpected mocked request'})});
  });
 }
}
const navigate=async(page:import('@playwright/test').Page,name:string)=>{const more=page.getByRole('button',{name:'More',exact:true});if(await more.isVisible()){await more.click();await page.getByRole('navigation',{name:'More navigation'}).getByRole('button',{name,exact:true}).click()}else await page.getByRole('button',{name,exact:true}).first().click()};
const progress=async(page:import('@playwright/test').Page)=>navigate(page,'My Progress');
const settings=async(page:import('@playwright/test').Page)=>navigate(page,'Settings');

test('isolated PC and Fold sessions synchronize, retain offline edits, and require a conflict choice',async({browser})=>{
 test.setTimeout(90000);
 const cloud=new MockCloud();
 const pc=await browser.newContext({viewport:{width:1280,height:800}}),fold=await browser.newContext({viewport:{width:344,height:882}});
 try {
  await cloud.attach(pc);await cloud.attach(fold);
  await pc.addInitScript(snapshot=>{for(const [key,value] of Object.entries(snapshot))if(value!==null)localStorage.setItem(`p4g.v1.${key}`,value)},initial);
  const a=await pc.newPage(),b=await fold.newPage();a.setDefaultTimeout(5000);b.setDefaultTimeout(5000);b.setDefaultNavigationTimeout(10000);await a.goto('/');await settings(a);
  await expect(a.getByRole('status')).toContainText('Synced',{timeout:15000});
  expect(JSON.parse(cloud.row!.payload.progress!)).toMatchObject(JSON.parse(initial.progress!));
  expect(cloud.row!.payload.planner).toBe(initial.planner);expect(cloud.row!.payload.adaptive).toBe(initial.adaptive);
  await b.goto('/');await settings(b);await expect(b.getByRole('status')).toContainText('Synced',{timeout:15000});
  await progress(b);await expect(b.getByLabel('Magician rank',{exact:true})).toHaveValue('3');await expect(b.locator('#notes')).toHaveValue('original notes');
  expect(await b.evaluate(()=>localStorage.getItem('p4g.v1.planner'))).toBe(initial.planner);
  expect(await b.evaluate(()=>localStorage.getItem('p4g.v1.adaptive'))).toBe(initial.adaptive);
  await fold.setOffline(true);await b.getByLabel('Magician rank',{exact:true}).selectOption('4');await b.locator('#notes').fill('fold offline note');await b.locator('#notes').blur();
  await expect.poll(async()=>JSON.parse((await b.evaluate(()=>localStorage.getItem('p4g.v1.progress')))! ).ranks.Magician).toBe(4);
  expect(JSON.parse(cloud.row!.payload.progress!).ranks.Magician).toBe(3);
  await fold.setOffline(false);await expect.poll(()=>JSON.parse(cloud.row!.payload.progress!).ranks.Magician,{timeout:15000}).toBe(4);
  await progress(a);await expect(a.getByLabel('Magician rank',{exact:true})).toHaveValue('4',{timeout:15000});await expect(a.locator('#notes')).toHaveValue('fold offline note');
  await pc.setOffline(true);await fold.setOffline(true);await a.getByLabel('Magician rank',{exact:true}).selectOption('5');await b.getByLabel('Magician rank',{exact:true}).selectOption('6');
  await pc.setOffline(false);await expect.poll(()=>JSON.parse(cloud.row!.payload.progress!).ranks.Magician,{timeout:15000}).toBe(5);
  await fold.setOffline(false);await settings(b);await expect(b.getByText('A cloud version differs from this device.')).toBeVisible({timeout:15000});
  expect(JSON.parse(cloud.row!.payload.progress!).ranks.Magician).toBe(5);
  expect(JSON.parse((await b.evaluate(()=>localStorage.getItem('p4g.v1.progress')))! ).ranks.Magician).toBe(6);
  await b.getByRole('button',{name:'Use cloud version'}).click();await expect(b.getByRole('status')).toContainText('Synced');
  const recovery=await b.evaluate(()=>JSON.parse(localStorage.getItem('p4g.cloud.previous-local')!));
  expect(JSON.parse(recovery.data.progress).ranks.Magician).toBe(6);
  await progress(b);await expect(b.getByLabel('Magician rank',{exact:true})).toHaveValue('5');
 } finally {await pc.close();await fold.close()}
});




