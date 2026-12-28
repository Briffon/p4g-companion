import {activities,evaluateActivity,type Activity,type AdaptiveState,type Candidate} from './adaptiveScheduler';

export type RecordedOpportunity={date:string;activity:Activity;candidate:Candidate;rank:number|undefined;readiness:string|undefined};

/** In-game observations are not proof of affinity or of a successful recovery. */
export function recordedOpportunities(state:AdaptiveState):RecordedOpportunity[]{
 const result:RecordedOpportunity[]=[];
 for(const [key,observation] of Object.entries(state.confirmations??{})){
  if(observation!=='available')continue;
  const match=key.match(/^(\d{4}-\d{2}-\d{2}):([^:]+)$/);if(!match)continue;
  const [,date,id]=match;if(date<state.date||date>'2012-02-05'||Number.isNaN(Date.parse(`${date}T12:00:00Z`))||new Date(`${date}T12:00:00Z`).toISOString().slice(0,10)!==date)continue;
  const activity=activities.find(a=>a.id===id);if(!activity?.arcana||state.ranks[activity.arcana]===10)continue;
  if(date===state.date&&state.slot==='evening'&&activity.slot==='day')continue;
  if(state.unavailable.includes(key)||state.skipped.includes(key)||state.completed.includes(key)||state.completed.includes(`${date}:slot:${activity.slot}`))continue;
  if(activities.some(a=>a.slot===activity.slot&&state.completed.includes(`${date}:${a.id}`)))continue;
  const locked=state.locks[`${date}:${activity.slot}`];if(locked&&locked!==activity.id)continue;
  const candidate=evaluateActivity(activity,state,date);if(candidate.eligibility==='unavailable')continue;
  result.push({date,activity,candidate,rank:state.ranks[activity.arcana],readiness:state.readiness[activity.arcana]});
 }
 return result.sort((a,b)=>a.date.localeCompare(b.date)||a.activity.slot.localeCompare(b.activity.slot)||a.activity.id.localeCompare(b.activity.id));
}
