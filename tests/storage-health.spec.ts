import {test,expect} from '@playwright/test';
test('failed progress writes remain visible and can be safely retried',async({page})=>{
 await page.addInitScript(()=>{const original=Storage.prototype.setItem;Storage.prototype.setItem=function(key,value){if((window as typeof window & {blockWrites?:boolean}).blockWrites&&key==='p4g.v1.progress')throw new DOMException('Quota','QuotaExceededError');return original.call(this,key,value)};});
 await page.goto('/');await page.getByRole('button',{name:'My Progress',exact:true}).first().click();await page.evaluate(()=>{(window as typeof window & {blockWrites?:boolean}).blockWrites=true});
 await page.getByLabel('Magician rank').selectOption('4');await expect(page.getByRole('alert')).toContainText('only in memory');await expect(page.getByLabel('Magician rank')).toHaveValue('4');await page.getByText('Start a new playthrough',{exact:true}).click();await page.getByRole('button',{name:'Back up and start new playthrough'}).click();await expect(page.getByText('Save pending changes before changing playthroughs.')).toBeVisible();
 await page.evaluate(()=>{(window as typeof window & {blockWrites?:boolean}).blockWrites=false});await page.getByRole('button',{name:'Retry saving'}).click();await expect(page.getByRole('alert')).toHaveCount(0);
 await page.reload();await page.getByRole('button',{name:'My Progress',exact:true}).first().click();await expect(page.getByLabel('Magician rank')).toHaveValue('4');
});

test('retry never overwrites a newer stored save after a failed edit',async({page})=>{
 await page.addInitScript(()=>{const original=Storage.prototype.setItem;Storage.prototype.setItem=function(key,value){if((window as typeof window & {blockWrites?:boolean}).blockWrites&&key==='p4g.v1.progress')throw new DOMException('Quota','QuotaExceededError');return original.call(this,key,value)};});
 await page.goto('/');await page.getByRole('button',{name:'My Progress',exact:true}).first().click();await page.evaluate(()=>{(window as typeof window & {blockWrites?:boolean}).blockWrites=true});await page.getByLabel('Magician rank').selectOption('4');
 await page.evaluate(()=>{(window as typeof window & {blockWrites?:boolean}).blockWrites=false;localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},ranks:{Magician:7}}))});await page.getByRole('button',{name:'Retry saving'}).click();
 await expect(page.getByRole('alert').filter({hasText:'only in memory'})).toBeVisible();expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.progress')!).ranks.Magician)).toBe(7);await expect(page.getByLabel('Magician rank')).toHaveValue('4');
});
