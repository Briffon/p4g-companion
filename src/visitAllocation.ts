/** Optimistic rank-visit allocation; the input calendar is incomplete, so this is not a feasibility proof. */
import {activities,estimateOpportunities,evaluateActivity,type AdaptiveState,type Activity,type Slot} from './adaptiveScheduler';

export type VisitAssignment={arcana:string;date:string;slot:Slot;activityId:string};
export type VisitAllocation={assignments:VisitAssignment[];links:{arcana:string;needed:number;assigned:number;through:string}[];unmodeled:string[]};
type Edge={to:number;rev:number;cap:number;original:number};
const usual=(activity:Activity,state:AdaptiveState,date:string)=>{
 if(state.confirmations?.[`${date}:${activity.id}`]==='available')return true;
 if(activity.id==='marie'&&date>='2011-12-08'&&date<='2011-12-23'&&state.dungeons?.December==='active')return true;
 return !activity.weekdays||activity.weekdays.includes(new Date(`${date}T12:00:00Z`).getUTCDay());
};
function allowed(activity:Activity,state:AdaptiveState,date:string){
 if(date===state.date&&state.slot==='evening'&&activity.slot==='day')return false;
 if(!usual(activity,state,date)||state.completed.includes(`${date}:slot:${activity.slot}`))return false;
 if(state.completed.includes(`${date}:${activity.id}`)||state.skipped.includes(`${date}:${activity.id}`))return false;
 if(activities.some(a=>a.slot===activity.slot&&state.completed.includes(`${date}:${a.id}`)))return false;
 const locked=state.locks[`${date}:${activity.slot}`];if(locked&&locked!==activity.id)return false;
 return evaluateActivity(activity,state,date).eligibility!=='unavailable';
}
/** Assigns at most one modeled visit per date/slot and at most one per link/date.
 * Readiness, hidden affinity, unlocks, future weather, special events and story may change every edge. */
export function allocateVisits(state:AdaptiveState):VisitAllocation{
 const estimates=estimateOpportunities(state);
 const modeled=estimates.filter(x=>x.currentRank!==null&&x.currentRank<x.targetRank&&x.candidateDates).sort((a,b)=>a.through.localeCompare(b.through)||a.arcana.localeCompare(b.arcana));
 const unmodeled=estimates.filter(x=>x.currentRank===null||(x.currentRank<x.targetRank&&!x.candidateDates)).map(x=>x.arcana);
 // Nodes for a link/date prevent allocating two visits to the same link on the same day.
 const options:{arcana:string;date:string;slot:Slot;activityId:string}[]=[];
 for(const item of modeled)for(const date of item.candidateDates!)for(const slot of ['day','evening'] as const){
  const activity=activities.find(a=>a.arcana===item.arcana&&a.slot===slot&&allowed(a,state,date));
  if(activity)options.push({arcana:item.arcana,date,slot,activityId:activity.id});
 }
 const byLinkDate=[...new Set(options.map(x=>`${x.arcana}|${x.date}`))];
 const bySlot=[...new Set(options.map(x=>`${x.date}|${x.slot}`))];
 const source=0,linkOffset=1,linkDateOffset=linkOffset+modeled.length,slotOffset=linkDateOffset+byLinkDate.length,sink=slotOffset+bySlot.length;
 const graph:Edge[][]=Array.from({length:sink+1},()=>[]);
 const add=(from:number,to:number,cap:number)=>{const a:Edge={to,rev:graph[to].length,cap,original:cap};const b:Edge={to:from,rev:graph[from].length,cap:0,original:0};graph[from].push(a);graph[to].push(b);return a};
 const linkNodes=new Map(modeled.map((x,i)=>[x.arcana,linkOffset+i]));
 const dateNodes=new Map(byLinkDate.map((x,i)=>[x,linkDateOffset+i]));
 const slotNodes=new Map(bySlot.map((x,i)=>[x,slotOffset+i]));
 for(const item of modeled)add(source,linkNodes.get(item.arcana)!,Math.max(0,item.targetRank-item.currentRank!));
 for(const key of byLinkDate){const [arcana]=key.split('|');add(linkNodes.get(arcana)!,dateNodes.get(key)!,1)}
 for(const key of bySlot)add(slotNodes.get(key)!,sink,1);
 const optionEdges=options.map(option=>({option,edge:add(dateNodes.get(`${option.arcana}|${option.date}`)!,slotNodes.get(`${option.date}|${option.slot}`)!,1)}));
 // Dinic's algorithm maximizes the number of modeled visits without duplicating slots.
 for(;;){const level=Array(graph.length).fill(-1);level[source]=0;const queue=[source];for(let i=0;i<queue.length;i++)for(const e of graph[queue[i]])if(e.cap>0&&level[e.to]<0){level[e.to]=level[queue[i]]+1;queue.push(e.to)}if(level[sink]<0)break;
  const next=Array(graph.length).fill(0);const flow=(v:number,amount:number):number=>{if(v===sink)return amount;for(;next[v]<graph[v].length;next[v]++){const edge=graph[v][next[v]];if(edge.cap<=0||level[edge.to]!==level[v]+1)continue;const sent=flow(edge.to,Math.min(amount,edge.cap));if(sent){edge.cap-=sent;graph[edge.to][edge.rev].cap+=sent;return sent}}return 0};while(flow(source,Number.MAX_SAFE_INTEGER)>0){}
 }
 const assignments=optionEdges.filter(x=>x.edge.original===1&&x.edge.cap===0).map(x=>x.option).sort((a,b)=>a.date.localeCompare(b.date)||a.slot.localeCompare(b.slot)||a.arcana.localeCompare(b.arcana));
 return {assignments,links:modeled.map(item=>({arcana:item.arcana,needed:item.targetRank-item.currentRank!,assigned:assignments.filter(x=>x.arcana===item.arcana).length,through:item.through})),unmodeled};
}
