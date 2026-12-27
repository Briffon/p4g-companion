import {useState} from 'react';
import {activities,estimateDeadlineRisks,estimateOpportunities,generateSchedule,getRescueDeadlineWarnings,type AdaptiveState,type Slot} from './adaptiveScheduler';
import {useStoredState} from './storage';
import type {Progress} from './data';
import {tasksForDate} from './plannerData';
import {reservesSlot,taskSlot} from './checklistSlots';
import './AdaptivePlanner.css';

type Preferences={slot:Slot;weather:'unknown'|'clear'|'rain';unavailable:string[];locks:Record<string,string>;confirmations?:Record<string,'available'|'unavailable'>};
const initial:Preferences={slot:'day',weather:'unknown',unavailable:[],locks:{}};
type TaskState='done'|'skipped';
export function AdaptivePlanner({progress,setProgress,date,readiness,personaArcana,inventoryKnown,checklist,setAdaptiveTask,openDate}:{progress:Progress;setProgress:React.Dispatch<React.SetStateAction<Progress>>;date:string;readiness:Record<string,string>;personaArcana:string[];inventoryKnown:boolean;checklist:Record<string,TaskState>;setAdaptiveTask:(date:string,id:string,value:TaskState|undefined)=>void;openDate:(date:string)=>void}){
 const [prefs,setPrefs]=useStoredState<Preferences>('adaptive',initial);
 const [previous,setPrevious]=useState<Preferences|null>(null);
 const [horizon,setHorizon]=useState(7);const [visibleMonth,setVisibleMonth]=useState('');const [showOpportunities,setShowOpportunities]=useState(false);
 const [confirmationDate,setConfirmationDate]=useState('');const [confirmationActivity,setConfirmationActivity]=useState('');const [confirmationValue,setConfirmationValue]=useState<'available'|'unavailable'>('available');
 const savedDate=progress.date&&progress.date>='2011-04-11'&&progress.date<='2012-03-20'?progress.date:undefined;
 const actualDate=savedDate||date;
 const observationDay=confirmationDate||actualDate;
 const validObservationDay=/^\d{4}-\d{2}-\d{2}$/.test(observationDay)&&observationDay>='2011-04-11'&&observationDay<='2012-03-20'&&!Number.isNaN(Date.parse(observationDay))&&new Date(observationDay).toISOString().slice(0,10)===observationDay;
 const selectedSlot=progress.game?.slot??prefs.slot; const selectedWeather=progress.game?.weather??prefs.weather;
 const adaptiveCompleted=Object.entries(checklist).filter(([key,v])=>key.includes(':adaptive-')&&v==='done').map(([key])=>key.replace(':adaptive-',':'));
 // Only explicitly completed, scheduled rank targets consume an inferred slot here.
 // Free quest steps and story events are deliberately excluded.
 const baselineCompleted=Object.entries(checklist).flatMap(([key,value])=>{
  if(value!=='done'||key.includes(':adaptive-'))return [];
  const day=key.slice(0,10), task=tasksForDate(day).find(t=>`${day}:${t.id}`===key);
  if(!task?.arcana||!task.targetRank||!reservesSlot(task,checklist[`${day}:reserve-${task.id}`]))return [];
  const period=task.period.toLowerCase();const slot=period==='evening'?'evening':['after school','after class','daytime','afternoon'].includes(period)?'day':undefined;
  const match=activities.find(a=>a.arcana===task.arcana&&a.slot===slot);
  return match?[`${day}:${match.id}`]:[];
 });
 const baselineSlots=Object.entries(checklist).flatMap(([key,value])=>{
  if(value!=='done'||key.includes(':adaptive-')||key.includes(':reserve-'))return [];
  const day=key.slice(0,10),task=tasksForDate(day).find(t=>`${day}:${t.id}`===key);
  const slot=task&&taskSlot(task);
  return task&&slot&&reservesSlot(task,checklist[`${day}:reserve-${task.id}`])?[`${day}:slot:${slot}`]:[];
 });
 const confirmedSlots=Object.entries(checklist).flatMap(([key,value])=>{
  if(value!=='done')return [];
  const match=key.match(/^(\d{4}-\d{2}-\d{2}):reserve-(day|evening)-(.+)$/);
  return match&&checklist[`${match[1]}:${match[3]}`]==='done'?[`${match[1]}:slot:${match[2]}`]:[];
 });
 const completed=[...new Set([...adaptiveCompleted,...baselineCompleted,...baselineSlots,...confirmedSlots])];
 const skipped=Object.entries(checklist).filter(([key,v])=>key.includes(':adaptive-')&&v==='skipped').map(([key])=>key.replace(':adaptive-',':'));
 const state:AdaptiveState={date:actualDate,slot:selectedSlot,ranks:progress.ranks??{},stats:progress.stats,readiness,weather:selectedWeather,unavailable:prefs.unavailable,personaArcana,inventoryKnown,completed,skipped,locks:prefs.locks,dungeons:progress.game?.dungeons,quests:progress.game?.quests,confirmations:prefs.confirmations??{}};
 const fullPlan=generateSchedule(state,horizon);const month=visibleMonth>=actualDate.slice(0,7)&&visibleMonth<='2012-03'?visibleMonth:actualDate.slice(0,7);const plan=horizon>31?fullPlan.filter(item=>item.date.startsWith(month)):fullPlan;const risks=estimateDeadlineRisks(state);
 const change=(next:Preferences)=>{setPrevious({...prefs,slot:selectedSlot,weather:selectedWeather});setPrefs(next)};
 return <details className="progress-panel adaptive-planner"><summary>Generate a conditional seven-day draft</summary>
  <p className="notice">Experimental: every option needs in-game verification. Deadline priorities and recorded active rescues inform this draft, but story, quest requirements, exams, rank-up outcomes, and max-run feasibility remain incomplete. It cannot promise recovery. Checklist actions do not change actual Social Link ranks.</p>
  <p>Starting date: <strong>{actualDate}</strong> {savedDate?'(saved in My Progress)':'(selected planner date; no usable in-game date saved)'}</p>
  {getRescueDeadlineWarnings(state).map(w=><p className="notice" key={w.id}>{w.message}</p>)}
  <label className="field-label">CURRENT TIME SLOT <select aria-label="Adaptive time slot" value={selectedSlot} onChange={e=>{const slot=e.target.value as Slot;change({...prefs,slot});setProgress(p=>({...p,game:{...p.game,slot}}))}}><option value="day">Day</option><option value="evening">Evening</option></select></label>
  <label className="field-label">TODAY’S WEATHER <select aria-label="Adaptive weather" value={selectedWeather} onChange={e=>{const weather=e.target.value as Preferences['weather'];change({...prefs,weather});setProgress(p=>({...p,game:{...p.game,weather}}))}}><option value="unknown">Unknown</option><option value="clear">Not raining</option><option value="rain">Rain</option></select></label>
  <label className="field-label">PLANNING HORIZON <select aria-label="Adaptive planning horizon" value={horizon} onChange={e=>setHorizon(Number(e.target.value))}><option value={7}>Next 7 days</option><option value={30}>Next 30 days</option><option value={365}>Remaining playthrough</option></select></label>
  {horizon>31&&<label className="field-label">VIEW MONTH <input aria-label="Adaptive month" type="month" min={actualDate.slice(0,7)} max="2012-03" value={month} onChange={e=>setVisibleMonth(e.target.value)}/></label>}
  <details><summary>Deadline estimates and uncertainty</summary><p className="muted">Dates are reminders, not proof that a max run is possible. Opportunity counts, affinity and full prerequisites are unverified.</p>{risks.length?risks.map(r=><p key={`${r.date}:${r.arcana}`}>{r.arcana}: {r.remainingRanks===null?'rank not recorded':`${r.remainingRanks} ranks remaining`} before {r.date} ({r.daysLeft} days). {r.warning}</p>):<p>No upcoming tracked reminders match your recorded ranks. Deadline coverage is incomplete.</p>}</details>
  <details onToggle={e=>setShowOpportunities(e.currentTarget.open)}><summary>Conditional Social Link opportunities</summary><p className="muted">Typical weekday counts are not verified rank-up opportunities. Player-confirmed dates may also be counted; they establish observed availability only. Hypothetical target dates assume every visit advances a rank and ignore competition between links. An attention flag indicates possible risk, not a proven failure or recovery.</p>{showOpportunities&&estimateOpportunities(state).map(item=><article className="choice" key={item.arcana}><strong>{item.arcana} / {item.status==='attention'?'POSSIBLE RISK':item.status.toUpperCase()}</strong><p>Saved rank: {item.currentRank===null?'unknown':item.currentRank}; target: {item.targetRank}. {item.typicalDays===null?'Typical or confirmed dates not estimated.':`${item.typicalDays} typical or confirmed dates through ${item.through}.`}</p>{item.conditionalTargetDate&&<p>Hypothetical target date: {item.conditionalTargetDate}, assuming every visit ranks up.</p>}<p className="muted">{item.explanation}</p></article>)}</details>
  <details><summary>Record an in-game availability check</summary><p className="muted">Record what you observed on a specific date. “Available” confirms only that the activity appeared; it does not establish rank-up readiness or override a known conflict. The draft updates immediately.</p>
   <label className="field-label">DATE <input aria-label="Availability date" type="date" min="2011-04-11" max="2012-03-20" value={confirmationDate||actualDate} onChange={e=>setConfirmationDate(e.target.value)}/></label>
   <label className="field-label">ACTIVITY <select aria-label="Availability activity" value={confirmationActivity} onChange={e=>setConfirmationActivity(e.target.value)}><option value="">Choose an activity</option>{activities.map(a=><option key={a.id} value={a.id}>{a.title} ({a.slot})</option>)}</select></label>
   <label className="field-label">OBSERVATION <select aria-label="Availability observation" value={confirmationValue} onChange={e=>setConfirmationValue(e.target.value as 'available'|'unavailable')}><option value="available">Available in game</option><option value="unavailable">Unavailable in game</option></select></label>
   <button className="outline-button" disabled={!confirmationActivity||!validObservationDay} onClick={()=>{const key=`${observationDay}:${confirmationActivity}`;change({...prefs,unavailable:prefs.unavailable.filter(x=>x!==key),confirmations:{...prefs.confirmations,[key]:confirmationValue}})}}>Save availability check</button>
   {Object.entries(prefs.confirmations??{}).sort(([a],[b])=>a.localeCompare(b)).map(([key,value])=>{const [day,id]=key.split(':');const label=activities.find(a=>a.id===id)?.title??id;return <p key={key}>{day} — {label}: {value} <button className="outline-button" aria-label={`Remove availability check ${day} ${label}`} onClick={()=>{const confirmations={...prefs.confirmations};delete confirmations[key];change({...prefs,confirmations})}}>Remove</button></p>})}
  </details>
  <label className="field-label">UNAVAILABLE TODAY <select aria-label="Record unavailable activity" value="" onChange={e=>{if(e.target.value)change({...prefs,unavailable:[...new Set([...prefs.unavailable,`${actualDate}:${e.target.value}`])]})}}><option value="">Choose an activity to exclude</option>{activities.map(a=><option key={a.id} value={a.id}>{a.title}</option>)}</select></label>
  <button className="outline-button" onClick={()=>change({...prefs,unavailable:prefs.unavailable.filter(x=>!x.startsWith(`${actualDate}:`))})}>Clear today’s exclusions</button>{previous&&<button className="outline-button" onClick={()=>{setPrefs(previous);setProgress(p=>({...p,game:{...p.game,slot:previous.slot,weather:previous.weather}}));setPrevious(null)}}>Undo last schedule preference</button>}
  {!plan.length&&<p>No draft slots fall in this month. Select a later month in the playable range.</p>}{plan.map(item=>{const key=`${item.date}:${item.slot}`;const completedActivity=activities.find(a=>a.slot===item.slot&&completed.includes(`${item.date}:${a.id}`));const skippedActivities=activities.filter(a=>a.slot===item.slot&&skipped.includes(`${item.date}:${a.id}`));return <article className="choice" key={key}><strong>{item.date} / {item.slot}</strong>{item.warning&&!item.completed&&<p className="notice">{item.warning}</p>}{completedActivity?<><p>Recorded complete: {completedActivity.title}</p>{adaptiveCompleted.includes(`${item.date}:${completedActivity.id}`)?<button className="outline-button" onClick={()=>setAdaptiveTask(item.date,completedActivity.id,undefined)}>Undo completed activity</button>:<p className="muted">Marked complete in the daily checklist. Open its date to change it.</p>}</>:item.completed?<><p>Recorded complete: daily checklist activity</p><p className="muted">Open the date to edit the completed activity or its slot reservation.</p></>:item.recommendation?<><p>Conditional suggestion: {item.recommendation.activity.title} — {item.recommendation.activity.location}</p>{item.recommendation.reasons.map(reason=><p className="muted" key={reason}>{reason}</p>)}<div className="planner-actions"><button className="outline-button" onClick={()=>setAdaptiveTask(item.date,item.recommendation!.activity.id,'done')}>Complete suggested activity</button><button className="outline-button" onClick={()=>setAdaptiveTask(item.date,item.recommendation!.activity.id,'skipped')}>Skip suggested activity</button></div></>:<p>No candidate in the limited catalog.</p>}{skippedActivities.map(activity=><p key={activity.id}>Skipped: {activity.title} <button className="outline-button" onClick={()=>setAdaptiveTask(item.date,activity.id,undefined)}>Undo skip</button></p>)}<button className="outline-button" onClick={()=>openDate(item.date)}>Open date in calendar</button>{!item.completed&&<label>Preferred activity <select aria-label={`Preferred activity ${key}`} value={prefs.locks[key]??''} onChange={e=>{const locks={...prefs.locks};if(e.target.value)locks[key]=e.target.value;else delete locks[key];change({...prefs,locks})}}><option value="">Automatic</option>{activities.filter(a=>a.slot===item.slot).map(a=><option key={a.id} value={a.id}>{a.title}</option>)}</select></label>}{!item.completed&&item.alternatives.length>0&&<p>Other conditional options: {item.alternatives.map(x=>x.activity.title).join('; ')}.</p>}</article>})}
 </details>
}
