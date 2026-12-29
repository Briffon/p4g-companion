/** Illustrative, coordinated visit scenarios. None establishes max-run feasibility. */
import {activities,estimateOpportunities,evaluateActivity,reserveActiveRescue,type AdaptiveState,type Slot} from './adaptiveScheduler';

export type ProjectionScenario={needed:number;assigned:number;completionDate:string|null;dates:string[]};
export type RankProjection={arcana:string;currentRank:number|null;targetRank:number;through:string;remainingRanks:number|null;opportunities:number|null;readiness:string;status:'complete'|'unknown'|'attention'|'conditional';scenarios:{optimistic:ProjectionScenario|null;expected:ProjectionScenario|null;conservative:ProjectionScenario|null}};
export type RankProjectionResult={links:RankProjection[];assumptions:{optimistic:string;expected:string;conservative:string};assignments:Record<'optimistic'|'expected'|'conservative',ProjectionAssignment[]>};
export type ProjectionAssignment={arcana:string;date:string;slot:Slot;activityId:string};
type Edge={to:number;reverse:number;capacity:number;original:number};
type Tier='optimistic'|'expected'|'conservative';
type Model={arcana:string;rank:number;target:number;dates:string[]};
const isUsual=(id:string,weekdays:number[]|undefined,state:AdaptiveState,date:string)=>{
 if(state.confirmations?.[`${date}:${id}`]==='available')return true;
 if(id==='marie'&&date>='2011-12-08'&&date<='2011-12-23'&&state.dungeons?.December==='active')return true;
 return !weekdays||weekdays.includes(new Date(`${date}T12:00:00Z`).getUTCDay());
};
const demand=(tier:Tier,remaining:number,readiness:string)=>{
 const notReady=readiness==='not-ready'?1:0;
 // These deliberately simple what-if assumptions have no empirical probability.
 // The optimistic case assumes any necessary affinity fits outside these visits.
 const extra=tier==='optimistic'?0:tier==='expected'?Math.max(notReady,Math.ceil(remaining/3)):Math.max(notReady,Math.ceil(remaining/2));
 return remaining+extra;
};

function allocate(state:AdaptiveState,models:Model[],tier:Tier):ProjectionAssignment[]{
 const options:ProjectionAssignment[]=[];
 const rescue=reserveActiveRescue(state);
 for(const model of models)for(const date of model.dates)for(const activity of activities){
  if(activity.arcana!==model.arcana||!isUsual(activity.id,activity.weekdays,state,date))continue;
  if(rescue?.date===date&&activity.slot==='day')continue;
  if(rescue?.id==='December'&&rescue.date<='2011-12-22'&&((date===rescue.date&&activity.slot==='evening')||(date>rescue.date&&date<'2011-12-23')))continue;
  // The observed prompt is authoritative right now. The optimistic scenario
  // does not count today's visit as a rank-up when the player says not ready;
  // its outside-visit affinity assumption can only help on a later date.
  if(tier==='optimistic'&&date===state.date&&state.readiness[model.arcana]==='not-ready')continue;
  if(date===state.date&&state.slot==='evening'&&activity.slot==='day')continue;
  if(state.completed.includes(`${date}:slot:${activity.slot}`)||state.completed.includes(`${date}:${activity.id}`)||state.skipped.includes(`${date}:${activity.id}`))continue;
  if(state.unavailable.includes(`${date}:${activity.id}`)||state.confirmations?.[`${date}:${activity.id}`]==='unavailable')continue;
  if(activities.some(a=>a.slot===activity.slot&&state.completed.includes(`${date}:${a.id}`)))continue;
  const lock=state.locks[`${date}:${activity.slot}`];if(lock&&lock!==activity.id)continue;
  if(evaluateActivity(activity,state,date).eligibility==='unavailable')continue;
  options.push({arcana:model.arcana,date,slot:activity.slot,activityId:activity.id});
 }
 // Honor valid locks before matching the remaining visit requirements.
 const fixed:ProjectionAssignment[]=[];
 for(const option of options){
  const model=models.find(m=>m.arcana===option.arcana)!;
  const needed=demand(tier,model.target-model.rank,state.readiness[model.arcana]??'unknown');
  if(state.locks[`${option.date}:${option.slot}`]===option.activityId&&fixed.filter(x=>x.arcana===option.arcana).length<needed&&!fixed.some(x=>x.date===option.date&&(x.slot===option.slot||x.arcana===option.arcana)))fixed.push(option);
 }
 const possible=options.filter(x=>!fixed.some(f=>f.date===x.date&&(f.slot===x.slot||f.arcana===x.arcana)));
 const linkDates=[...new Set(possible.map(x=>`${x.arcana}|${x.date}`))];
 const slots=[...new Set(possible.map(x=>`${x.date}|${x.slot}`))];
 const source=0,linkStart=1,dateStart=linkStart+models.length,slotStart=dateStart+linkDates.length,sink=slotStart+slots.length;
 const graph:Edge[][]=Array.from({length:sink+1},()=>[]);
 const add=(from:number,to:number,capacity:number)=>{const a:Edge={to,reverse:graph[to].length,capacity,original:capacity};const b:Edge={to:from,reverse:graph[from].length,capacity:0,original:0};graph[from].push(a);graph[to].push(b);return a};
 const linkNodes=new Map(models.map((x,i)=>[x.arcana,linkStart+i]));
 const dateNodes=new Map(linkDates.map((x,i)=>[x,dateStart+i]));
 const slotNodes=new Map(slots.map((x,i)=>[x,slotStart+i]));
 for(const m of models)add(source,linkNodes.get(m.arcana)!,Math.max(0,demand(tier,m.target-m.rank,state.readiness[m.arcana]??'unknown')-fixed.filter(f=>f.arcana===m.arcana).length));
 for(const key of linkDates)add(linkNodes.get(key.split('|')[0])!,dateNodes.get(key)!,1);
 for(const key of slots)add(slotNodes.get(key)!,sink,1);
 const edges=possible.map(option=>({option,edge:add(dateNodes.get(`${option.arcana}|${option.date}`)!,slotNodes.get(`${option.date}|${option.slot}`)!,1)}));
 for(;;){const level=Array(graph.length).fill(-1);level[source]=0;const queue=[source];for(let i=0;i<queue.length;i++)for(const edge of graph[queue[i]])if(edge.capacity>0&&level[edge.to]<0){level[edge.to]=level[queue[i]]+1;queue.push(edge.to)}if(level[sink]<0)break;
  const next=Array(graph.length).fill(0);const flow=(v:number,amount:number):number=>{if(v===sink)return amount;for(;next[v]<graph[v].length;next[v]++){const edge=graph[v][next[v]];if(edge.capacity<=0||level[edge.to]!==level[v]+1)continue;const sent=flow(edge.to,Math.min(amount,edge.capacity));if(sent){edge.capacity-=sent;graph[edge.to][edge.reverse].capacity+=sent;return sent}}return 0};while(flow(source,Number.MAX_SAFE_INTEGER)>0){}
 }
 return [...fixed,...edges.filter(x=>x.edge.original===1&&x.edge.capacity===0).map(x=>x.option)].sort((a,b)=>a.date.localeCompare(b.date)||a.slot.localeCompare(b.slot)||a.arcana.localeCompare(b.arcana));
}

/**
 * Uses only recorded ranks and modelled opportunities. Separate coordinated
 * allocations are generated for each scenario and never mutate the input.
 * Completion dates are conditional and ignore unmodeled event prerequisites.
 */
export function projectRanks(state:AdaptiveState):RankProjectionResult{
 const estimates=estimateOpportunities(state);
 const models:Model[]=estimates.filter(x=>x.currentRank!==null&&x.currentRank<x.targetRank&&x.candidateDates!==undefined).map(x=>({arcana:x.arcana,rank:x.currentRank!,target:x.targetRank,dates:x.candidateDates!})).sort((a,b)=>a.dates.length-b.dates.length||a.arcana.localeCompare(b.arcana));
 const assignments={optimistic:allocate(state,models,'optimistic'),expected:allocate(state,models,'expected'),conservative:allocate(state,models,'conservative')};
 const links=estimates.map(item=>{
  const readiness=state.readiness[item.arcana]??'unknown';const remaining=item.currentRank===null?null:Math.max(0,item.targetRank-item.currentRank);
  const scenario=(tier:Tier):ProjectionScenario|null=>{
   if(remaining===null||!item.candidateDates||remaining===0)return null;
   const needed=demand(tier,remaining,readiness);const dates=assignments[tier].filter(a=>a.arcana===item.arcana).map(a=>a.date).sort();
   return {needed,assigned:dates.length,dates,completionDate:dates.length>=needed?dates[needed-1]:null};
  };
  const optimistic=scenario('optimistic'),expected=scenario('expected'),conservative=scenario('conservative');
  // A shortfall only flags time pressure; absent special opportunities and
  // unmodeled constraints prevent proof of failure or success.
  const status:RankProjection['status']=item.currentRank===10?'complete':remaining===null||!optimistic?'unknown':optimistic.assigned<optimistic.needed||expected!.assigned<expected!.needed?'attention':'conditional';
  return {arcana:item.arcana,currentRank:item.currentRank,targetRank:item.targetRank,through:item.through,remainingRanks:remaining,opportunities:item.typicalDays,readiness,status,scenarios:{optimistic,expected,conservative}};
 });
 return {links,assignments,assumptions:{optimistic:'Every modeled rank visit advances; any required affinity is gained in other non-conflicting time.',expected:'Illustrative only: add one same-link affinity visit per three remaining ranks, or at least one if recorded not ready.',conservative:'Illustrative only: add one same-link affinity visit per two remaining ranks, or at least one if recorded not ready. Neither extra-visit rate is measured or a bound.'}};
}
