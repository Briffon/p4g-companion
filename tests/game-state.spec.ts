import {test,expect} from '@playwright/test';
import {validGameState} from '../src/gameState';
import {validPlannerBackup} from '../src/progressBackup';

test('game and planner backup validation reject invalid data',()=>{
 expect(validGameState({level:30,money:0,quests:{'Find a cat':'active'}})).toBeTruthy();
 expect(validGameState({books:{Test:{chaptersRead:2,totalChapters:1}}})).toBeFalsy();expect(validGameState({level:100})).toBeFalsy();expect(validGameState({quests:{q:'maybe'}})).toBeFalsy();
 expect(validPlannerBackup({planner:{date:'2011-05-01',tasks:{foo:'done'},notes:{}}})).toBeTruthy();
 expect(validPlannerBackup({planner:{date:'2011-05-01',tasks:{foo:'bad'},notes:{}}})).toBeFalsy();
 const adaptive={slot:'day',weather:'unknown',unavailable:[],locks:{}};
 expect(validPlannerBackup({adaptive:{...adaptive,confirmations:{'2011-05-16:chie':'available'}}})).toBeTruthy();
 expect(validPlannerBackup({adaptive:{...adaptive,confirmations:{'2011-05-16:chie':'maybe'}}})).toBeFalsy();
});
test('migrates legacy scheduler, edits actual state and exports it with planner data',async({page})=>{
 await page.addInitScript(()=>{if(localStorage.getItem('p4g.v1.progress'))return;localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},ranks:{Chariot:2}}));localStorage.setItem('p4g.v1.scheduler',JSON.stringify({readiness:{Chariot:'ready'},personaArcana:['Chariot'],inventoryKnown:true}));localStorage.setItem('p4g.v1.adaptive',JSON.stringify({slot:'evening',weather:'clear',unavailable:[],locks:{}}));localStorage.setItem('p4g.v1.planner',JSON.stringify({date:'2011-05-01',tasks:{'2011-05-01:test':'done'},notes:{}}))});
 await page.goto('/');await page.getByRole('button',{name:'My Progress',exact:true}).first().click();await page.getByText('Edit game state').click();await expect(page.getByLabel('Game Chariot readiness')).toHaveValue('ready');await expect(page.getByLabel('Game time slot')).toHaveValue('evening');await page.getByLabel('Player level').fill('25');await page.getByLabel('Yukiko dungeon status').selectOption('complete');await page.getByLabel('Game jobs').fill('Hospital');await page.getByLabel('Game jobs').blur();
 const download=page.waitForEvent('download');await page.getByRole('button',{name:'Export JSON'}).click();const file=await download;const stream=await file.createReadStream();let content='';for await(const chunk of stream!)content+=chunk.toString();const data=JSON.parse(content);expect(data.progress.game.level).toBe(25);expect(data.progress.game.jobs).toEqual(['Hospital']);expect(data.progress.game.dungeons.Yukiko).toBe('complete');expect(data.plannerBackup.planner.tasks['2011-05-01:test']).toBe('done');
 await page.reload();await page.getByRole('button',{name:'My Progress',exact:true}).first().click();await page.getByText('Edit game state').click();await expect(page.getByLabel('Player level')).toHaveValue('25');await expect(page.getByLabel('Game Chariot readiness')).toHaveValue('ready');
});
test('imports game state and checklist atomically while rejecting malformed state',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'My Progress',exact:true}).first().click();const file=page.locator('input[type=file]');
 const data={format:'inaba-companion-progress',version:1,progress:{favorites:[],notes:{},game:{level:20,dungeons:{Yukiko:'complete'}}},plannerBackup:{planner:{date:'2011-05-01',tasks:{'2011-05-01:x':'done'},notes:{}}}};
 await file.setInputFiles({name:'progress.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))});await expect(page.getByRole('status')).toHaveText('Progress imported.');await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.planner')||'{}').tasks?.['2011-05-01:x'])).toBe('done');
 await file.setInputFiles({name:'bad.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({...data,progress:{...data.progress,game:{level:200}}}))});await expect(page.getByRole('status')).toContainText('Invalid progress file');await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.progress')||'{}').game?.level)).toBe(20);
});
test('merges legacy fields once without overwriting saved fields, and clearing lists persists',async({page})=>{
 await page.addInitScript(()=>{if(localStorage.getItem('seeded'))return;localStorage.setItem('seeded','1');localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},game:{level:12,readiness:{Chariot:'not-ready'},jobs:['Hospital']}}));localStorage.setItem('p4g.v1.scheduler',JSON.stringify({readiness:{Chariot:'ready'},personaArcana:['Magician'],inventoryKnown:true}))});
 await page.goto('/');await page.getByRole('button',{name:'My Progress',exact:true}).first().click();await page.getByText('Edit game state').click();await expect(page.getByLabel('Game Chariot readiness')).toHaveValue('not-ready');await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.progress')!).game.personaArcana)).toEqual(['Magician']);await page.getByLabel('Game jobs').fill('');await page.getByLabel('Game jobs').blur();await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.progress')!).game.jobs)).toEqual([]);await page.reload();await page.getByRole('button',{name:'My Progress',exact:true}).first().click();await page.getByText('Edit game state').click();await expect(page.getByLabel('Game jobs')).toHaveValue('');
});
test('keeps malformed stored progress intact until the player explicitly edits',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('p4g.v1.progress','{broken'));
 await page.goto('/');await page.waitForTimeout(150);expect(await page.evaluate(()=>localStorage.getItem('p4g.v1.progress'))).toBe('{broken');
});
test('invalid quest text is not saved silently',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'My Progress',exact:true}).first().click();await page.getByText('Edit game state').click();await page.getByLabel('Game quests').fill('Cat = maybe');await page.getByLabel('Game quests').blur();await expect(page.getByRole('alert')).toContainText('not saved');
});


test('book progress is validated, persisted and included in backups',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'My Progress',exact:true}).first().click();await page.getByText('Edit game state').click();
 await page.getByLabel('Book progress').fill('The Lovely Man = 2 / 3\nAnother book = 1');await page.getByLabel('Book progress').blur();
 await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.progress')!).game.books)).toEqual({'The Lovely Man':{chaptersRead:2,totalChapters:3},'Another book':{chaptersRead:1}});
 const download=page.waitForEvent('download');await page.getByRole('button',{name:'Export JSON'}).click();const file=await download;const stream=await file.createReadStream();let backup='';for await(const chunk of stream!)backup+=chunk.toString();expect(JSON.parse(backup).progress.game.books['The Lovely Man']).toEqual({chaptersRead:2,totalChapters:3});
 await page.getByLabel('Book progress').fill('Book = 5 / 2');await page.getByLabel('Book progress').blur();await expect(page.getByRole('alert')).toContainText('not saved');
 await page.reload();await page.getByRole('button',{name:'My Progress',exact:true}).first().click();await page.getByText('Edit game state').click();await expect(page.getByLabel('Book progress')).toHaveValue('Book = 5 / 2');await page.getByRole('button',{name:'Discard game-state drafts'}).click();await expect(page.getByLabel('Book progress')).toHaveValue('The Lovely Man = 2 / 3\nAnother book = 1');
});
test('new playthrough backs up and restores actual progress and planner',async({page})=>{
 await page.addInitScript(()=>{if(localStorage.getItem('seeded-new-run'))return;localStorage.setItem('seeded-new-run','1');localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{general:'remember'},date:'2011-05-16',ranks:{Chariot:4},game:{level:15}}));localStorage.setItem('p4g.v1.planner',JSON.stringify({date:'2011-05-16',tasks:{'2011-05-16:visit':'done'},notes:{}}));});
 await page.goto('/');await page.getByRole('button',{name:'My Progress',exact:true}).first().click();await page.getByText('Start a new playthrough',{exact:true}).click();await page.getByRole('button',{name:'Back up and start new playthrough'}).click();await expect(page.getByLabel('In-game date month')).toHaveValue('4');await expect(page.getByLabel('In-game date day')).toHaveValue('11');await expect(page.getByLabel('Chariot rank')).toHaveValue('0');await expect.poll(()=>page.evaluate(()=>localStorage.getItem('p4g.v1.planner'))).toBeNull();
 await page.getByRole('button',{name:'Restore previous playthrough'}).click();await expect(page.getByLabel('In-game date month')).toHaveValue('5');await expect(page.getByLabel('In-game date day')).toHaveValue('16');await expect(page.getByLabel('Chariot rank')).toHaveValue('4');expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.planner')!).tasks['2011-05-16:visit'])).toBe('done');
});

test('failed playthrough switch restores current progress and planner after storage error',async({page})=>{
 await page.addInitScript(()=>{if(localStorage.getItem('seeded-failed-switch'))return;localStorage.setItem('seeded-failed-switch','1');localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{general:'keep'},date:'2011-05-16',ranks:{Chariot:4}}));localStorage.setItem('p4g.v1.planner',JSON.stringify({date:'2011-05-16',tasks:{'2011-05-16:visit':'done'},notes:{}}))});
 await page.goto('/');await page.getByRole('button',{name:'My Progress',exact:true}).first().click();await page.getByText('Start a new playthrough',{exact:true}).click();
 await page.evaluate(()=>{const original=Storage.prototype.setItem;let failed=false;Storage.prototype.setItem=function(key,value){if(key==='p4g.v1.progress'&&!failed){failed=true;throw new DOMException('simulated storage failure','QuotaExceededError')}return original.call(this,key,value)}});
 await page.getByRole('button',{name:'Back up and start new playthrough'}).click();await expect(page.getByRole('status')).toContainText('current progress was restored');await expect(page.getByLabel('Chariot rank')).toHaveValue('4');expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.planner')!).tasks['2011-05-16:visit'])).toBe('done');
});

test('invalid editor draft survives navigation and reload without replacing saved progress',async({page})=>{
 await page.addInitScript(()=>{if(localStorage.getItem('seeded-drafts'))return;localStorage.setItem('seeded-drafts','1');localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},game:{quests:{Cat:'active'}}}))});
 await page.goto('/');await page.getByRole('button',{name:'My Progress',exact:true}).first().click();await page.getByText('Edit game state').click();await page.getByLabel('Game quests').fill('Cat = maybe');await page.getByLabel('Game quests').blur();
 await expect(page.getByRole('alert')).toContainText('not saved');expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.progress')!).game.quests)).toEqual({Cat:'active'});expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.game-state-drafts')!).quests)).toBe('Cat = maybe');
 await page.getByRole('button',{name:'Home',exact:true}).first().click();expect(await page.evaluate(()=>document.documentElement.dataset.p4gEditorDirty)).toBe('true');await page.reload();await page.getByRole('button',{name:'My Progress',exact:true}).first().click();await page.getByText('Edit game state').click();await expect(page.getByLabel('Game quests')).toHaveValue('Cat = maybe');await page.getByLabel('Game quests').fill('Cat = complete');await page.getByLabel('Game quests').blur();await expect.poll(()=>page.evaluate(()=>localStorage.getItem('p4g.v1.game-state-drafts'))).toBeNull();await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.progress')!).game.quests.Cat)).toBe('complete');
});
test('in-progress text remains a draft until committed or explicitly discarded',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'My Progress',exact:true}).first().click();await page.getByText('Edit game state').click();await page.getByLabel('Persona names').fill('Yoshitsune');expect(await page.evaluate(()=>document.documentElement.dataset.p4gEditorDirty)).toBe('true');expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.game-state-drafts')!).personas)).toBe('Yoshitsune');await page.reload();await page.getByRole('button',{name:'My Progress',exact:true}).first().click();await page.getByText('Edit game state').click();await expect(page.getByLabel('Persona names')).toHaveValue('Yoshitsune');await page.getByRole('button',{name:'Discard game-state drafts'}).click();await expect.poll(()=>page.evaluate(()=>localStorage.getItem('p4g.v1.game-state-drafts'))).toBeNull();await expect(page.getByLabel('Persona names')).toHaveValue('');
});

test('import checkpoints prior state and can restore it after replacing progress',async({page})=>{
 await page.addInitScript(()=>{if(localStorage.getItem('seed-import-checkpoint'))return;localStorage.setItem('seed-import-checkpoint','1');localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{general:'original'},ranks:{Chariot:4}}));localStorage.setItem('p4g.v1.planner',JSON.stringify({date:'2011-05-16',tasks:{'2011-05-16:visit':'done'},notes:{}}))});
 await page.goto('/');await page.getByRole('button',{name:'My Progress',exact:true}).first().click();const incoming={format:'inaba-companion-progress',version:1,progress:{favorites:[],notes:{},ranks:{Chariot:7}},plannerBackup:{planner:{date:'2011-06-01',tasks:{},notes:{}}}};
 await page.locator('input[type=file]').setInputFiles({name:'run.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(incoming))});await expect(page.getByRole('status')).toHaveText('Progress imported.');await expect(page.getByLabel('Chariot rank')).toHaveValue('7');await page.getByText('Start a new playthrough',{exact:true}).click();await page.getByRole('button',{name:'Restore previous playthrough'}).click();await expect(page.getByLabel('Chariot rank')).toHaveValue('4');expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.planner')!).tasks['2011-05-16:visit'])).toBe('done');
});
test('invalid oversized list is kept as a draft and never corrupts saved game data',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'My Progress',exact:true}).first().click();await page.getByText('Edit game state').click();await page.getByLabel('Persona names').fill('x'.repeat(201));await page.getByLabel('Persona names').blur();await expect(page.getByRole('alert')).toContainText('not saved');expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.game-state-drafts')!).personas.length)).toBe(201);expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.progress')||'{}').game?.personas)).toBeUndefined();
});
test('failed game-state write keeps its draft until storage is available and save is retried',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'My Progress',exact:true}).first().click();await page.getByText('Edit game state').click();await page.getByLabel('Persona names').fill('Izuna');
 await page.evaluate(()=>{(window as any).originalSetItem=Storage.prototype.setItem;Storage.prototype.setItem=function(key,value){if(key==='p4g.v1.progress')throw new DOMException('simulated storage failure','QuotaExceededError');return (window as any).originalSetItem.call(this,key,value)}});
 await page.getByLabel('Persona names').blur();await expect(page.getByRole('alert').filter({hasText:'Storage is unavailable'})).toBeVisible();expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.game-state-drafts')!).personas)).toBe('Izuna');expect(await page.evaluate(()=>document.documentElement.dataset.p4gEditorDirty)).toBe('true');
 await page.evaluate(()=>{Storage.prototype.setItem=(window as any).originalSetItem});await page.getByLabel('Persona names').focus();await page.getByLabel('Persona names').blur();await expect.poll(()=>page.evaluate(()=>localStorage.getItem('p4g.v1.game-state-drafts'))).toBeNull();await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem('p4g.v1.progress')!).game.personas)).toEqual(['Izuna']);
});
