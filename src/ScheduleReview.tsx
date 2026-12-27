import {arcanas,type Progress} from './data';
import {useStoredState} from './storage';
import {assessBaseline,type Readiness,type SchedulerState} from './scheduleEngine';
import {tasksForDate} from './plannerData';
import {AdaptivePlanner} from './AdaptivePlanner';

const initial:SchedulerState={readiness:{},personaArcana:[],inventoryKnown:false};
export function ScheduleReview({progress,date}:{progress:Progress;date:string}){
 const [state,setState]=useStoredState<SchedulerState>('scheduler',initial);
 const result=assessBaseline(tasksForDate(date),progress.ranks??{},state);
 return <><AdaptivePlanner progress={progress} date={date} readiness={state.readiness} personaArcana={state.personaArcana} inventoryKnown={state.inventoryKnown}/><details className="progress-panel"><summary>Review schedule against actual progress</summary>
  <p className="notice">Early state-aware review only. This does not generate a validated alternative, check all constraints, or determine max-run feasibility. Changes do not alter your saved ranks or checklist.</p>
  <p className="muted">Uses ranks from My Progress and the selected planner date. Set readiness from the game's own messages; an unset rank is treated as unknown.</p>
  <h3>Rank-up readiness</h3><div className="stats-grid">{arcanas.map(a=><label key={a}>{a}<select aria-label={`${a} readiness`} value={state.readiness[a]??'unknown'} onChange={e=>setState(s=>({...s,readiness:{...s.readiness,[a]:e.target.value as Readiness}}))}><option value="unknown">Unknown</option><option value="ready">Ready</option><option value="not-ready">Not ready</option></select></label>)}</div>
  <h3>Persona Arcana held</h3><label><input type="checkbox" checked={state.inventoryKnown} onChange={e=>setState(s=>({...s,inventoryKnown:e.target.checked}))}/> Inventory selection is complete</label><div className="stats-grid">{arcanas.map(a=><label key={a}><input type="checkbox" checked={state.personaArcana.includes(a)} onChange={e=>setState(s=>({...s,personaArcana:e.target.checked?[...s.personaArcana,a]:s.personaArcana.filter(x=>x!==a)}))}/>{a}</label>)}</div>
  <h3>Selected date review</h3>{result.length?result.map(({task,status,reasons})=><article className="choice" key={task.id}><strong>{status==='conflict'?'Conflict':status==='already-reached'?'Target already reached':'Needs in-game verification'}: {task.arcana} rank {task.targetRank}</strong>{reasons.map(r=><p key={r}>{r}</p>)}</article>):<p>No baseline rank targets are listed for this date; this does not mean there is no activity available.</p>}
 </details></>
}
