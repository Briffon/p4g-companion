import type {PlannerTask} from './plannerData';

// Unknown is distinct from false: a missing observation cannot establish availability.
export type Readiness='unknown'|'ready'|'not-ready';
export type SchedulerState={readiness:Record<string,Readiness>;personaArcana:string[];inventoryKnown:boolean};
export type ScheduleAssessment={task:PlannerTask;status:'conflict'|'check'|'already-reached';reasons:string[]};

/** Assess a dated baseline without mutating either the source or the player's progress. */
export function assessBaseline(tasks:PlannerTask[],ranks:Record<string,number>,state:SchedulerState):ScheduleAssessment[]{
 return tasks.filter(t=>!!t.arcana&&!!t.targetRank).map(task=>{
  const arcana=task.arcana!;const target=task.targetRank!;const actual=ranks[arcana];const reasons:string[]=[];
  if(actual!==undefined&&actual>=target)return {task,status:'already-reached',reasons:[`Saved ${arcana} rank ${actual} already meets this target.`]};
  let conflict=false;
  if(actual===undefined)reasons.push(`Actual ${arcana} rank is unknown.`);
  else if(target>actual+1&&!task.bulkRanks){conflict=true;reasons.push(`Saved ${arcana} rank ${actual} is behind target ${target}; intermediate ranks cannot be skipped.`)}
  const usesAffinity=!['Fool','Star','Judgement','Hermit','Empress','Death'].includes(arcana)&&!(arcana==='Jester'&&target>6);
  if(usesAffinity&&state.readiness[arcana]==='not-ready'&&target>1){conflict=true;reasons.push('You recorded this link as not ready to rank up.')}
  else if(usesAffinity&&state.readiness[arcana]!=='ready'&&target>1)reasons.push('Rank-up readiness is unknown.');
  if(state.inventoryKnown&&!state.personaArcana.includes(arcana)&&/Carry a .* Persona/i.test(task.text))reasons.push(`No ${arcana} Persona is recorded; the matching bonus may be missing.`);
  if(task.reviewWarning)reasons.push('The baseline task has an unresolved source conflict; see its warning below.');
  reasons.push('Availability, affinity, weather and prerequisites are not fully verified.');
  return {task,status:conflict?'conflict':'check',reasons};
 });
}
