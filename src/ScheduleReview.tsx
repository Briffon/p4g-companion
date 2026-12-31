import {arcanas,type Progress} from './data';
import {useStoredState} from './storage';
import {assessBaseline,type Readiness,type SchedulerState} from './scheduleEngine';
import {tasksForDate} from './plannerData';
import {AdaptivePlanner} from './AdaptivePlanner';
type Setter=React.Dispatch<React.SetStateAction<Progress>>;
type TaskState='done'|'skipped';

const initial:SchedulerState={readiness:{},personaArcana:[],inventoryKnown:false};
export function ScheduleReview({progress,setProgress,date,openCharacter,checklist,setAdaptiveTask,setTask,openDate}:{setTask:(id:string,value:TaskState|undefined)=>void;progress:Progress;setProgress:Setter;date:string;openCharacter:(id:string,rank?:number)=>void;checklist:Record<string,TaskState>;setAdaptiveTask:(date:string,id:string,value:TaskState|undefined)=>void;openDate:(date:string)=>void}){
 const [state,setLegacy]=useStoredState<SchedulerState>('scheduler',initial);
 const actual:SchedulerState={readiness:progress.game?.readiness??state.readiness,personaArcana:progress.game?.personaArcana??state.personaArcana,inventoryKnown:progress.game?.inventoryKnown??state.inventoryKnown};
 const result=assessBaseline(tasksForDate(date),progress.ranks??{},actual);
 return <><AdaptivePlanner setTask={setTask} progress={progress} setProgress={setProgress} date={date} openCharacter={openCharacter} readiness={actual.readiness} personaArcana={actual.personaArcana} inventoryKnown={actual.inventoryKnown} checklist={checklist} setAdaptiveTask={setAdaptiveTask} openDate={openDate}/><details className="progress-panel"><summary>Review schedule against actual progress</summary>
  <p className="notice">Early state-aware review only. This does not generate a validated alternative, check all constraints, or determine max-run feasibility. Changes do not alter your saved ranks or checklist.</p>
  <p className="muted">Uses ranks from My Progress and the selected planner date. Set readiness from the game's own messages; an unset rank is treated as unknown.</p>
  <h3>Rank-up readiness</h3><div className="stats-grid">{arcanas.map(a=><label key={a}>{a}<select aria-label={`${a} readiness`} value={actual.readiness[a]??'unknown'} onChange={e=>{const value=e.target.value as Readiness;setProgress(p=>({...p,game:{...p.game,readiness:{...(p.game?.readiness??actual.readiness),[a]:value}}}));setLegacy(s=>({...s,readiness:{...s.readiness,[a]:value}}))}}><option value="unknown">Unknown</option><option value="ready">Ready</option><option value="not-ready">Not ready</option></select></label>)}</div>
  <h3>Persona Arcana held</h3><label><input type="checkbox" checked={actual.inventoryKnown} onChange={e=>{const checked=e.target.checked;setProgress(p=>({...p,game:{...p.game,inventoryKnown:checked}}));setLegacy(s=>({...s,inventoryKnown:checked}))}}/> Inventory selection is complete</label><div className="stats-grid">{arcanas.map(a=><label key={a}><input type="checkbox" checked={actual.personaArcana.includes(a)} onChange={e=>{const value=e.target.checked?[...actual.personaArcana,a]:actual.personaArcana.filter(x=>x!==a);setProgress(p=>({...p,game:{...p.game,personaArcana:value}}));setLegacy(s=>({...s,personaArcana:value}))}}/>{a}</label>)}</div>
  <h3>Selected date review</h3>{result.length?result.map(({task,status,reasons})=><article className="choice" key={task.id}><strong>{status==='conflict'?'Conflict':status==='already-reached'?'Target already reached':'Needs in-game verification'}: {task.arcana} rank {task.targetRank}</strong>{reasons.map(r=><p key={r}>{r}</p>)}</article>):<p>No baseline rank targets are listed for this date; this does not mean there is no activity available.</p>}
 </details></>
}
