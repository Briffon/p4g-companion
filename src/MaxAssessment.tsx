import {formatGameDate,formatDatesInText} from './gameDate';
import {useMemo} from 'react';
import type {Progress} from './data';
import {activities,estimateOpportunities,estimateDeadlineRisks,getRescueDeadlineWarnings,type AdaptiveState} from './adaptiveScheduler';
import {projectRanks} from './rankProjections';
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
  return {items:estimateOpportunities(state),deadlines:estimateDeadlineRisks(state),rescues:getRescueDeadlineWarnings(state),projection:projectRanks(state)};
 },[progress,prefs,planner]);
 return <section className="progress-panel" aria-label="Max Social Link run assessment"><h2>Max Social Link assessment</h2>
 {!result?<p>Set your in-game date to see conditional opportunities and reminders.</p>:<>
 <p className="notice"><strong>{result.projection.links.some(i=>i.status==='attention')?'At risk':'Insufficient information'}</strong> — Counts and target dates are estimates, not a verified max-run result. Unknown affinity, story, weather and competition for time slots prevent a guarantee or a proof that no route exists.</p>
 <p>{result.items.filter(i=>i.currentRank===10).length} of {result.items.length} Arcana recorded complete; {result.items.filter(i=>i.currentRank!==null).length} ranks recorded.</p>
 <p className="muted">Three coordinated what-if scenarios use your recorded ranks, readiness and reserved slots. “Expected” is an illustrative assumption, not a measured probability. Dates and available meetings can change; none establishes that a max run is possible or impossible.</p>
 <details><summary>Scenario assumptions</summary>{Object.entries(result.projection.assumptions).map(([name,assumption])=><p key={name}><strong>{name[0].toUpperCase()+name.slice(1)}:</strong> {assumption}</p>)}</details>
 {result.projection.links.filter(item=>item.status==='attention').length>0&&<div><strong>Needs attention</strong>{result.projection.links.filter(item=>item.status==='attention').map(item=>{const next=result.projection.assignments.expected.find(visit=>visit.arcana===item.arcana);const activity=activities.find(a=>a.id===next?.activityId);return <p key={item.arcana}>{item.arcana}: {item.remainingRanks} rank{item.remainingRanks===1?'':'s'} to the modeled target, {item.opportunities??'unknown'} possible dates. {next&&activity?`Conditional next opportunity: ${formatGameDate(next.date)} ${next.slot} — ${activity.title}, ${activity.location}. Check the in-game prompt and prerequisites.`:'No modeled recovery visit assigned; check in-game availability and the planner.'}</p>})}</div>}
 {result.rescues.map(x=><p className="notice" key={x.id}>{formatDatesInText(x.message)}</p>)}
 <details><summary>View each Social Link</summary><p className="muted">Automatic and quest links have no reliable count. Scenario dates assume successful rank visits, with different illustrative affinity allowances. Check the planner for suggestions and recorded alternatives.</p>{result.items.map(item=>{const projection=result.projection.links.find(link=>link.arcana===item.arcana);return <article className="choice" key={item.arcana}><strong>{item.arcana}: {item.status==='complete'?'Complete':projection?.status==='attention'?'At risk':item.status==='unknown'?'Insufficient information':'Conditional estimate'}</strong><p>Rank {item.currentRank??'unknown'} / 10; {item.currentRank===null?'remaining ranks unknown':`${10-item.currentRank} ranks remaining`}. {item.typicalDays===null?'Opportunities unknown.':`${item.typicalDays} possible dates through ${formatGameDate(item.through)}.`}</p>{projection&&projection.targetRank!==10&&<p>Modeled target: rank {projection.targetRank}; later ranks need separate story conditions.</p>}{projection&&(['optimistic','expected','conservative'] as const).map(tier=>{const scenario=projection.scenarios[tier];return scenario?<p key={tier}>{tier[0].toUpperCase()+tier.slice(1)}: {scenario.assigned} of {scenario.needed} modeled visits allocated; {scenario.completionDate?`conditional target ${formatGameDate(scenario.completionDate)}`:'no target date in this model'}.</p>:null})}</article>})}</details>
 <details><summary>Upcoming deadlines and reminders</summary>{result.deadlines.length?result.deadlines.map(item=><p key={`${item.arcana}:${item.date}`}>{formatGameDate(item.date)} — {item.arcana}: {formatDatesInText(item.warning)}</p>):<p>No tracked upcoming reminders. Deadline coverage is incomplete.</p>}</details>
 </>}
 <button className="outline-button" onClick={openPlanner}>Open planner and alternatives</button></section>
}
