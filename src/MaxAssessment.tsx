import {useMemo} from 'react';
import type {Progress} from './data';
import {estimateOpportunities,estimateDeadlineRisks,getRescueDeadlineWarnings,type AdaptiveState} from './adaptiveScheduler';
import {tasksForDate} from './plannerData';
import {reservesSlot,taskSlot} from './checklistSlots';
import {useStoredState} from './storage';

type Preferences={slot:'day'|'evening';weather:'unknown'|'clear'|'rain';unavailable:string[];locks:Record<string,string>;confirmations?:Record<string,'available'|'unavailable'>};
type PlannerState={date:string;tasks:Record<string,'done'|'skipped'>;notes:Record<string,string>};
/** Conditional estimates use recorded facts and known checklist reservations; they do not prove feasibility. */
export function MaxAssessment({progress,openPlanner}:{progress:Progress;openPlanner:()=>void}){
 const [prefs]=useStoredState<Preferences>('adaptive',{slot:'day',weather:'unknown',unavailable:[],locks:{}});
 const [planner]=useStoredState<PlannerState>('planner',{date:'2011-04-11',tasks:{},notes:{}});
 const result=useMemo(()=>{
  const date=progress.date;
  if(!date||date<'2011-04-11'||date>'2012-03-20'||!/^\d{4}-\d{2}-\d{2}$/.test(date)||Number.isNaN(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date)return null;
  const tasks=planner.tasks&&typeof planner.tasks==='object'?planner.tasks:{};
  const completed:string[]=[];const skipped:string[]=[];
  for(const [key,value] of Object.entries(tasks)){
   const day=key.slice(0,10);if(key.includes(':adaptive-')){(value==='done'?completed:skipped).push(key.replace(':adaptive-',':'));continue}
   if(value!=='done'||key.includes(':reserve-'))continue;
   const task=tasksForDate(day).find(t=>`${day}:${t.id}`===key);if(!task)continue;
   const slot=taskSlot(task);if(slot&&reservesSlot(task,tasks[`${day}:reserve-${task.id}`]))completed.push(`${day}:slot:${slot}`);
   for(const named of ['day','evening'] as const)if(tasks[`${day}:reserve-${named}-${task.id}`]==='done')completed.push(`${day}:slot:${named}`);
  }
  const state:AdaptiveState={date,slot:progress.game?.slot??'day',ranks:progress.ranks??{},stats:progress.stats,readiness:progress.game?.readiness??{},weather:progress.game?.weather??'unknown',unavailable:prefs.unavailable??[],personaArcana:progress.game?.personaArcana??[],inventoryKnown:progress.game?.inventoryKnown??false,completed,skipped,locks:prefs.locks??{},confirmations:prefs.confirmations??{},dungeons:progress.game?.dungeons,quests:progress.game?.quests};
  return {items:estimateOpportunities(state),deadlines:estimateDeadlineRisks(state),rescues:getRescueDeadlineWarnings(state)};
 },[progress,prefs,planner]);
 return <section className="progress-panel" aria-label="Max Social Link run assessment"><h2>Max Social Link assessment</h2>
 {!result?<p>Set your in-game date to see conditional opportunities and reminders.</p>:<>
 <p className="notice"><strong>{result.items.some(i=>i.status==='attention')?'At risk':'Insufficient information'}</strong> — Counts and target dates are estimates, not a verified max-run result. Unknown affinity, story, weather and competition for time slots prevent a guarantee or a proof that no route exists.</p>
 <p>{result.items.filter(i=>i.currentRank===10).length} of {result.items.length} Arcana recorded complete; {result.items.filter(i=>i.currentRank!==null).length} ranks recorded.</p>
 {result.rescues.map(x=><p className="notice" key={x.id}>{x.message}</p>)}
 <details><summary>View each Social Link</summary><p className="muted">A projected date assumes each rank visit succeeds and includes at least one extra affinity visit when marked not ready. Automatic and quest links have no reliable count. Check the planner for suggestions and recorded alternatives.</p>{result.items.map(item=><article className="choice" key={item.arcana}><strong>{item.arcana}: {item.status==='complete'?'Complete':item.status==='attention'?'At risk':item.status==='unknown'?'Insufficient information':'Conditional estimate'}</strong><p>Rank {item.currentRank??'unknown'} / 10; {item.currentRank===null?'remaining ranks unknown':`${10-item.currentRank} ranks remaining`}. {item.typicalDays===null?'Opportunities unknown.':`${item.typicalDays} possible dates through ${item.through}.`}</p>{item.conditionalTargetDate&&<p>Conditional target date: {item.conditionalTargetDate}.</p>}</article>)}</details>
 <details><summary>Upcoming deadlines and reminders</summary>{result.deadlines.length?result.deadlines.map(item=><p key={`${item.arcana}:${item.date}`}>{item.date} — {item.arcana}: {item.warning}</p>):<p>No tracked upcoming reminders. Deadline coverage is incomplete.</p>}</details>
 </>}
 <button className="outline-button" onClick={openPlanner}>Open planner and alternatives</button></section>
}
