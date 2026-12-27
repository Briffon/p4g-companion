import {useState} from 'react';
import {activities,generateSchedule,type AdaptiveState,type Slot} from './adaptiveScheduler';
import {useStoredState} from './storage';
import type {Progress} from './data';

type Preferences={slot:Slot;weather:'unknown'|'clear'|'rain';unavailable:string[];locks:Record<string,string>};
const initial:Preferences={slot:'day',weather:'unknown',unavailable:[],locks:{}};
export function AdaptivePlanner({progress,date,readiness,personaArcana,inventoryKnown}:{progress:Progress;date:string;readiness:Record<string,string>;personaArcana:string[];inventoryKnown:boolean}){
 const [prefs,setPrefs]=useStoredState<Preferences>('adaptive',initial);
 const [previous,setPrevious]=useState<Preferences|null>(null);
 const savedDate=progress.date&&progress.date>='2011-04-11'&&progress.date<='2012-03-20'?progress.date:undefined;
 const actualDate=savedDate||date;
 const state:AdaptiveState={date:actualDate,slot:prefs.slot,ranks:progress.ranks??{},stats:progress.stats,readiness,weather:prefs.weather,unavailable:prefs.unavailable,personaArcana,inventoryKnown,completed:[],skipped:[],locks:prefs.locks};
 const plan=generateSchedule(state,7);
 const change=(next:Preferences)=>{setPrevious(prefs);setPrefs(next)};
 return <details className="progress-panel"><summary>Generate a conditional seven-day draft</summary>
  <p className="notice">Experimental: every option needs in-game verification. This small catalog does not model deadlines, dungeon reservations, story or quest requirements, exams, rank-up outcomes, or max-run feasibility. It cannot promise recovery. It never changes actual progress.</p>
  <p>Starting date: <strong>{actualDate}</strong> {savedDate?'(saved in My Progress)':'(selected planner date; no usable in-game date saved)'}</p>
  <label className="field-label">CURRENT TIME SLOT <select aria-label="Adaptive time slot" value={prefs.slot} onChange={e=>change({...prefs,slot:e.target.value as Slot})}><option value="day">Day</option><option value="evening">Evening</option></select></label>
  <label className="field-label">TODAY’S WEATHER <select aria-label="Adaptive weather" value={prefs.weather} onChange={e=>change({...prefs,weather:e.target.value as Preferences['weather']})}><option value="unknown">Unknown</option><option value="clear">Not raining</option><option value="rain">Rain</option></select></label>
  <label className="field-label">UNAVAILABLE TODAY <select aria-label="Record unavailable activity" value="" onChange={e=>{if(e.target.value)change({...prefs,unavailable:[...new Set([...prefs.unavailable,`${actualDate}:${e.target.value}`])]})}}><option value="">Choose an activity to exclude</option>{activities.map(a=><option key={a.id} value={a.id}>{a.title}</option>)}</select></label>
  <button className="outline-button" onClick={()=>change({...prefs,unavailable:prefs.unavailable.filter(x=>!x.startsWith(`${actualDate}:`))})}>Clear today’s exclusions</button>{previous&&<button className="outline-button" onClick={()=>{setPrefs(previous);setPrevious(null)}}>Undo last schedule preference</button>}
  {plan.map(item=>{const key=`${item.date}:${item.slot}`;return <article className="choice" key={key}><strong>{item.date} / {item.slot}</strong>{item.warning&&<p className="notice">{item.warning}</p>}{item.recommendation?<><p>Conditional suggestion: {item.recommendation.activity.title} — {item.recommendation.activity.location}</p>{item.recommendation.reasons.map(reason=><p className="muted" key={reason}>{reason}</p>)}</>:<p>No candidate in the limited catalog.</p>}<label>Preferred activity <select aria-label={`Preferred activity ${key}`} value={prefs.locks[key]??''} onChange={e=>{const locks={...prefs.locks};if(e.target.value)locks[key]=e.target.value;else delete locks[key];change({...prefs,locks})}}><option value="">Automatic</option>{activities.filter(a=>a.slot===item.slot).map(a=><option key={a.id} value={a.id}>{a.title}</option>)}</select></label>{item.alternatives.length>0&&<p>Other conditional options: {item.alternatives.map(x=>x.activity.title).join('; ')}.</p>}</article>})}
 </details>
}
