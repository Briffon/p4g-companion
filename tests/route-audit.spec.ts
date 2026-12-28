import {test,expect} from '@playwright/test';
import {provisionalRoute} from '../src/provisionalRoute';
import {provisionalExtras} from '../src/provisionalExtras';
import {provisionalEvents} from '../src/provisionalEvents';
import {activities} from '../src/adaptiveScheduler';
import {evaluateStructuredRules} from '../src/activityRules';
test('compare baseline ranks to structured exclusions',()=>{const out:string[]=[];for(const route of [provisionalRoute,provisionalExtras,provisionalEvents])for(const [date,tasks] of Object.entries(route))for(const task of tasks){if(!task.arcana||!task.targetRank||/story-driven/i.test(task.text)||(task.arcana==='Jester'&&task.targetRank>=7))continue;const p=task.period.toLowerCase();const slot=p==='evening'?'evening':['after school','after class','daytime','afternoon'].includes(p)?'day':undefined;const possible=activities.filter(a=>a.arcana===task.arcana&&a.slot===slot);if(!possible.length)continue;const checks=possible.map(a=>evaluateStructuredRules(a,{date:'2000-01-01',ranks:{},readiness:{},weather:'unknown'},date));if(checks.every(x=>x.unavailable.length))out.push(`${date} ${task.arcana} ${task.targetRank}: ${checks.map(x=>x.unavailable.join('; ')).join(' / ')}`)}expect(out).toEqual([]);});
