import {test,expect} from '@playwright/test';
import {assessBaseline,type SchedulerState} from '../src/scheduleEngine';
import type {PlannerTask} from '../src/plannerData';

const task:PlannerTask={id:'test',period:'After School',text:'Carry a Magician Persona.',arcana:'Magician',targetRank:3,provisional:true};
const blank:SchedulerState={readiness:{},personaArcana:[],inventoryKnown:false};
test('state-aware review is deterministic, conservative and does not mutate inputs',()=>{
 const snapshot=JSON.stringify({task,blank});
 expect(assessBaseline([task],{},blank)[0].reasons.join(' ')).toContain('rank is unknown');
 expect(assessBaseline([task],{Magician:1},blank)[0].status).toBe('conflict');
 expect(assessBaseline([task],{Magician:3},blank)[0].status).toBe('already-reached');
 expect(assessBaseline([task],{Magician:2},{...blank,readiness:{Magician:'not-ready'}})[0].status).toBe('conflict');
 expect(assessBaseline([task],{Magician:2},{...blank,inventoryKnown:true})[0].reasons.join(' ')).toContain('No Magician Persona');
 const fox={...task,arcana:'Hermit'};
 expect(assessBaseline([fox],{Hermit:2},{...blank,readiness:{Hermit:'not-ready'}})[0].status).toBe('check');
 expect(JSON.stringify({task,blank})).toBe(snapshot);
});
test('readiness and Persona inventory persist, and recorded ranks drive review',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('p4g.v1.progress',JSON.stringify({favorites:[],notes:{},ranks:{Magician:1}})));
 await page.setViewportSize({width:344,height:882});await page.goto('/');await page.getByRole('button',{name:'Open run planner'}).click();await page.getByRole('button',{name:'2011-04-22',exact:true}).click();await page.getByText('Review schedule against actual progress').click();
 await expect(page.getByText(/Saved Magician rank 1 is behind target 3/)).toBeVisible();await page.getByLabel('Magician readiness').selectOption('not-ready');await page.getByLabel('Inventory selection is complete').check();await expect(page.locator('details').filter({has:page.getByText('Review schedule against actual progress',{exact:true})}).getByText(/No Magician Persona is recorded/)).toBeVisible();await page.reload();await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Review schedule against actual progress').click();await expect(page.getByLabel('Magician readiness')).toHaveValue('not-ready');await expect(page.getByLabel('Inventory selection is complete')).toBeChecked();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
