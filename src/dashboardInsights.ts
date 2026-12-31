import {useMemo} from 'react';
import {activities,estimateOpportunities,estimateDeadlineRisks,generateSchedule,type AdaptiveState} from './adaptiveScheduler';
import {allocateVisits} from './visitAllocation';
import {tasksForDate} from './plannerData';
import {reservesSlot,taskSlot} from './checklistSlots';
import {useStoredState} from './storage';
import type {Progress} from './data';
type TaskState='done'|'skipped';
type Preferences={slot?:'day'|'evening';weather?:'unknown'|'clear'|'rain';unavailable?:string[];locks?:Record<string,string>;confirmations?:Record<string,'available'|'unavailable'>};
type PlannerSave={date:string;tasks:Record<string,TaskState>;notes:Record<string,string>};
export function useDashboardInsights(progress:Progress){
 const [prefs]=useStoredState<Preferences>('adaptive',{slot:'day',weather:'unknown',unavailable:[],locks:{}});const [planner]=useStoredState<PlannerSave>('planner',{date:'2011-04-11',tasks:{},notes:{}});
 return useMemo(()=>{
  if(!progress.date||progress.date<'2011-04-11'||progress.date>'2012-03-20')return null;
  const completed:string[]=[],skipped:string[]=[];
  for(const [key,value] of Object.entries(planner.tasks??{})){
   const date=key.slice(0,10);if(key.includes(':adaptive-')){(value==='done'?completed:skipped).push(key.replace(':adaptive-',':'));continue}
   if(value!=='done'||key.includes(':reserve-'))continue;
   const task=tasksForDate(date).find(t=>`${date}:${t.id}`===key);if(!task)continue;
   const slot=taskSlot(task);if(slot&&reservesSlot(task,planner.tasks[`${date}:reserve-${task.id}`]))completed.push(`${date}:slot:${slot}`);
   for(const named of ['day','evening'] as const)if(planner.tasks[`${date}:reserve-${named}-${task.id}`]==='done')completed.push(`${date}:slot:${named}`);
  }
  const state:AdaptiveState={date:progress.date,slot:progress.game?.slot??'day',ranks:progress.ranks??{},stats:progress.stats,readiness:progress.game?.readiness??{},weather:progress.game?.weather??'unknown',unavailable:prefs.unavailable??[],personaArcana:progress.game?.personaArcana??[],inventoryKnown:progress.game?.inventoryKnown??false,completed,skipped,locks:prefs.locks??{},confirmations:prefs.confirmations??{},dungeons:progress.game?.dungeons,quests:progress.game?.quests};
  const allocation=allocateVisits(state);const preferences=Object.fromEntries(allocation.assignments.map(item=>[`${item.date}:${item.slot}`,item.activityId]));
  return {state,opportunities:estimateOpportunities(state),deadlines:estimateDeadlineRisks(state),plan:generateSchedule(state,1,preferences),school:tasksForDate(state.date).filter(t=>['Class','Exam'].includes(t.period)),activities};
 },[progress,prefs,planner]);
}
