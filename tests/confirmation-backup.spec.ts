import {test,expect} from '@playwright/test';

test('availability observations survive progress import and export',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'My Progress',exact:true}).first().click();
 const backup={format:'inaba-companion-progress',version:1,progress:{favorites:[],notes:{}},plannerBackup:{adaptive:{slot:'day',weather:'unknown',unavailable:[],locks:{},confirmations:{'2011-05-16:chie':'available'}}}};
 await page.locator('input[type=file]').setInputFiles({name:'backup.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(backup))});await expect(page.getByRole('status')).toHaveText('Progress imported.');
 const download=page.waitForEvent('download');await page.getByRole('button',{name:'Export JSON'}).click();const stream=await (await download).createReadStream();let text='';for await(const chunk of stream!)text+=chunk.toString();expect(JSON.parse(text).plannerBackup.adaptive.confirmations['2011-05-16:chie']).toBe('available');
});
