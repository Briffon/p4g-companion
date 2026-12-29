/** Conditional offline planning. Recommendations do not alter recorded game state. */
import {deadlineItems} from './answers';
import {tasksForDate} from './plannerData';
import {arcanas} from './data';
import {evaluateStructuredRules} from './activityRules';
import {affinityQuestAdvice} from './affinityRules';
export type Slot='day'|'evening';
export type Eligibility='eligible'|'unavailable'|'uncertain';
export type AdaptiveState={date:string;slot:Slot;ranks:Record<string,number>;stats?:Record<string,number>;readiness:Record<string,string>;weather:'unknown'|'clear'|'rain';unavailable:string[];personaArcana:string[];inventoryKnown:boolean;completed:string[];skipped:string[];locks:Record<string,string>;dungeons?:Record<string,'unknown'|'not-started'|'active'|'complete'>;quests?:Record<string,'active'|'complete'>;confirmations?:Record<string,'available'|'unavailable'>};
export type Activity={id:string;title:string;slot:Slot;arcana?:string;weekdays?:number[];noRain?:boolean;location:string;priority:number;stat?:{name:string;minimum:number};earliest?:string};
export type Candidate={activity:Activity;eligibility:Eligibility;reasons:string[]};
export type PlannedSlot={date:string;slot:Slot;recommendation?:Candidate;alternatives:Candidate[];locked?:boolean;warning?:string;completed?:boolean};

// Typical weekdays are only hints: story, school events, holidays and special dates can change them.
// Sources and known exceptions are documented in availability.ts and DATA_COVERAGE.md.
export const activities:Activity[]=[
 // https://www.rpgsite.net/feature/9841-persona-4-golden-chie-chariot-social-link-choices-unlock-guide
 // https://www.siliconera.com/here-are-the-persona-4-golden-social-link-locations/
 {id:'chie',title:'Spend time with Chie',slot:'day',arcana:'Chariot',weekdays:[1,2,4,6],noRain:true,location:'School rooftop or south shopping district',priority:60,earliest:'2011-04-18'},
 {id:'yosuke',title:'Spend time with Yosuke',slot:'day',arcana:'Magician',weekdays:[1,4,6,0],noRain:true,location:'School 2F or Junes',priority:60,earliest:'2011-04-16'},
 {id:'yukiko',title:'Spend time with Yukiko',slot:'day',arcana:'Priestess',weekdays:[1,2,3,4,0],noRain:true,location:'School 1F or south shopping district',priority:60,earliest:'2011-05-17'},
 // Daycare opens April 23; sources disagree about an Understanding gate.
 // https://megatenwiki.com/wiki/Part-Time_Jobs
 // https://www.dualshockers.com/persona-4-golden-get-part-time-job/
 {id:'eri',title:'Visit the daycare',slot:'day',arcana:'Temperance',weekdays:[1,5,6],noRain:true,location:'Bus stop in south shopping district',priority:60,earliest:'2011-04-23'},
 {id:'ai',title:'Spend time with Ai',slot:'day',arcana:'Moon',weekdays:[3,4,5],noRain:true,location:'School 1F',priority:60,stat:{name:'Courage',minimum:3}},
 {id:'kanji',title:'Spend time with Kanji',slot:'day',arcana:'Emperor',weekdays:[0,3,4,6],noRain:true,location:'Practice Building 1F or north shopping district',priority:60,earliest:'2011-06-09'},
 {id:'rise',title:'Spend time with Rise',slot:'day',arcana:'Lovers',weekdays:[0,5,6],noRain:true,location:'School 1F or south shopping district',priority:60,earliest:'2011-07-23'},
 // https://www.rpgsite.net/feature/9846-persona-4-golden-naoto-fortune-social-link-choices-unlock-guide
 // https://clutchpoints.com/gaming/naoto-shirogane-fortune-social-link-guide
 {id:'naoto',title:'Spend time with Naoto',slot:'day',arcana:'Fortune',weekdays:[0,1,2,3,6],noRain:true,location:'School 1F or Samegawa Flood Plain',priority:60,earliest:'2011-10-21'},
 {id:'naoki',title:'Spend time with Naoki',slot:'day',arcana:'Hanged Man',weekdays:[1,2,3,4],noRain:true,location:'School 1F or north shopping district',priority:60},
 {id:'hisano',title:'Spend time with Hisano',slot:'day',arcana:'Death',weekdays:[0],noRain:true,location:'Samegawa riverbank',priority:60},
 {id:'marie',title:'Spend time with Marie',slot:'day',arcana:'Aeon',weekdays:[0,3,6],location:'Velvet Room entrance',priority:60,earliest:'2011-04-18'},
 {id:'fox',title:'Work on a Fox request',slot:'day',arcana:'Hermit',location:'Tatsuhime Shrine',priority:55,earliest:'2011-05-05'},
 {id:'strength',title:'Visit your sports club',slot:'day',arcana:'Strength',noRain:true,location:'School 2F',priority:60,earliest:'2011-04-19'},
 {id:'sun',title:'Visit your culture club',slot:'day',arcana:'Sun',weekdays:[1,2],location:'School 2F',priority:60,earliest:'2011-04-25'},
 {id:'adachi-day',title:'Look for Adachi',slot:'day',arcana:'Jester',location:'Junes',priority:60,earliest:'2011-05-13'},
 {id:'read',title:'Read a book',slot:'day',location:'Home, if free time and an unread book are available',priority:10},
 {id:'dungeon',title:'Explore a dungeon',slot:'day',location:'Junes TV entrance, if dungeon access is available',priority:15},
 // https://megatenwiki.com/wiki/Part-Time_Jobs
 // https://www.rpgsite.net/feature/9836-persona-4-golden-shu-nakajima-tower-social-link-choices-unlock-guide
 {id:'sayoko',title:'Work at the hospital',slot:'evening',arcana:'Devil',weekdays:[3,4,5],location:'Bus stop in south shopping district',priority:60,stat:{name:'Diligence',minimum:3},earliest:'2011-05-25'},
 {id:'shu',title:'Work as a tutor',slot:'evening',arcana:'Tower',weekdays:[2,4,6],location:'Bus stop in south shopping district',priority:60,stat:{name:'Understanding',minimum:5},earliest:'2011-05-25'},
 {id:'dojima',title:'Spend time with Dojima',slot:'evening',arcana:'Hierophant',location:'Dojima residence',priority:60},
 {id:'nanako',title:'Spend time with Nanako',slot:'evening',arcana:'Justice',location:'Dojima residence',priority:60},
 {id:'adachi-night',title:'Look for Adachi',slot:'evening',arcana:'Jester',location:'South shopping district',priority:60,earliest:'2011-05-13'},
 {id:'study',title:'Study at home',slot:'evening',location:'Desk at home',priority:20},
];
const addDate=(date:string,n:number)=>{const d=new Date(`${date}T12:00:00Z`);d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
const dayDiff=(a:string,b:string)=>Math.round((Date.parse(`${b}T12:00:00Z`)-Date.parse(`${a}T12:00:00Z`))/86400000);
const remainingDates=(dates:string[],date:string)=>{let lo=0,hi=dates.length;while(lo<hi){const mid=(lo+hi)>>1;if(dates[mid]<date)lo=mid+1;else hi=mid}return dates.length-lo};
const yearlyDate=(date:string)=>`${date<'04-01'?'2012':'2011'}-${date}`;
// Marie can have extra availability during the recorded December dungeon.
// https://megatenwiki.com/wiki/Gameplay:Marie
// https://www.playstationtrophies.org/game/persona-4-golden-ps4/guide/
function matchesUsualPattern(activity:Activity,state:AdaptiveState,date:string){
 if(activity.id==='marie'&&date>='2011-12-08'&&date<='2011-12-23'&&state.dungeons?.December==='active')return true;
 return !activity.weekdays||activity.weekdays.includes(new Date(`${date}T12:00:00Z`).getUTCDay());
}
const rescueDeadlines=[{id:'Yukiko',date:'2011-04-29'},{id:'Kanji',date:'2011-06-04'},{id:'Rise',date:'2011-07-09'},{id:'Mitsuo',date:'2011-08-12'},{id:'Naoto',date:'2011-10-05'},{id:'November',date:'2011-11-20'},{id:'December',date:'2011-12-24'}];
function urgency(arcana:string|undefined,date:string,state:AdaptiveState){
 if(!arcana)return undefined;
 return deadlineItems.map(d=>({item:d,date:yearlyDate(d.date)})).filter(d=>d.item.arcana===arcana&&(state.ranks[arcana]??0)<d.item.target&&(state.ranks[arcana]??0)>=('minimumRank' in d.item?d.item.minimumRank??0:0)&&dayDiff(date,d.date)>=0).sort((a,b)=>a.date.localeCompare(b.date))[0];
}
/** Returns only user-recorded active rescues, never infers story progress from a calendar. */
export function nextActiveRescue(state:AdaptiveState,date=state.date){return rescueDeadlines.filter(d=>state.dungeons?.[d.id]==='active'&&dayDiff(date,d.date)>=0).sort((a,b)=>a.date.localeCompare(b.date))[0]}
/** A conditional single-day reservation for the earliest recorded active rescue.
 * Never overwrites a completed slot, skipped dungeon activity or another lock.
 * It assumes one visit is enough and must be checked in game. */
export function reserveActiveRescue(state:AdaptiveState):{date:string;id:string;deadline:string}|undefined {
 const rescue=nextActiveRescue(state);if(!rescue)return undefined;
 const dungeon=activities.find(activity=>activity.id==='dungeon')!;
 const dates:string[]=[];
 for(let date=state.date;date<=rescue.date;date=addDate(date,1)){
  if(date===state.date&&state.slot==='evening')continue;
  if(state.completed.includes(`${date}:slot:day`)||activities.some(activity=>activity.slot==='day'&&state.completed.includes(`${date}:${activity.id}`)))continue;
  if(state.skipped.includes(`${date}:dungeon`))continue;
  const lock=state.locks[`${date}:day`];if(lock&&lock!=='dungeon')continue;
  if(evaluateActivity(dungeon,state,date).eligibility==='unavailable')continue;
  dates.push(date);
 }
 // An explicitly locked dungeon visit takes precedence over the automatic slot.
 // Completing the December dungeon early can advance the story and curtail
 // remaining activities. Prefer a late slot while treating its consequences
 // as conditional; do not push a December completion on the first open day.
 const date=dates.find(day=>state.locks[`${day}:day`]==='dungeon')??(rescue.id==='December'?dates.find(day=>day>='2011-12-22')??dates[0]:dates[0]);
 return date?{date,id:rescue.id,deadline:rescue.date}:undefined;
}
/** Conditional on the draft's one-visit December completion assumption.
 * If the dungeon is only explored, these days may remain playable. */
function decemberCompletionSkip(rescue:{date:string;id:string}|undefined,date:string,slot:Slot){
 return rescue?.id==='December'&&rescue.date<='2011-12-22'&&((date===rescue.date&&slot==='evening')||(date>rescue.date&&date<'2011-12-23'));
}
/** A past deadline is surfaced as a state discrepancy, not a claim of recovery or failure. */
export function getRescueDeadlineWarnings(state:AdaptiveState){return rescueDeadlines.filter(d=>state.dungeons?.[d.id]==='active').map(d=>{
 const daysLeft=dayDiff(state.date,d.date);
 const noSlot=daysLeft>=0&&nextActiveRescue(state)?.id===d.id&&!reserveActiveRescue(state)?' No unoccupied modeled day is available before this deadline; review your completed slots, exclusions and locks in game.':'';
 return {...d,daysLeft,message:(daysLeft<0?`The recorded ${d.id} rescue deadline (${d.date}) has passed. Check the saved date and rescue status in game; recovery is not established.`:daysLeft===0?`The recorded ${d.id} rescue deadline is today (${d.date}). Confirm the deadline and complete the objective in game.`:`Recorded active ${d.id} rescue: ${daysLeft} day${daysLeft===1?'':'s'} until ${d.date}. Confirm the deadline and complete the objective in game.`)+noSlot}
 }).sort((a,b)=>a.date.localeCompare(b.date))}
export type DeadlineEstimate={arcana:string;target:number;date:string;remainingRanks:number|null;daysLeft:number;warning:string;conditional:boolean};
/** Deadline distance is arithmetic only. It does not count feasible meetings or establish a max run. */
export function estimateDeadlineRisks(state:AdaptiveState):DeadlineEstimate[]{return deadlineItems.map(item=>{
 const date=yearlyDate(item.date);const rank=state.ranks[item.arcana];const minimum='minimumRank' in item?item.minimumRank:undefined;
 const prerequisite=minimum===undefined?'':` This is a conditional opportunity requiring ${item.arcana} rank ${minimum}${rank===undefined?'; your rank is unknown':rank<minimum?`; your recorded rank ${rank} does not meet that requirement`:''}, plus story conditions.`;
 return {arcana:item.arcana,target:item.target,date,remainingRanks:rank===undefined?null:Math.max(0,item.target-rank),daysLeft:dayDiff(state.date,date),conditional:minimum!==undefined,warning:`${item.description}${prerequisite} This is a reminder, not necessarily a hard deadline. Availability, affinity and feasible rank-up opportunities have not been established.`}
 }).filter(item=>item.daysLeft>=0&&(item.remainingRanks===null||item.remainingRanks>0))}

export type OpportunityEstimate={arcana:string;currentRank:number|null;targetRank:number;through:string;typicalDays:number|null;conditionalTargetDate:string|null;status:'complete'|'unknown'|'conditional'|'attention';explanation:string;candidateDates?:string[]};
/**
 * Calendar-pattern estimates, not a max-run proof. Weekday patterns omit special dates,
 * unknown weather, quest/story restrictions and competition with other Social Links.
 * Conditional dates assume every counted visit advances one rank.
 */
export function estimateOpportunities(state:AdaptiveState):OpportunityEstimate[]{
 const rescue=reserveActiveRescue(state);
 return arcanas.map(arcana=>{
  const rank=state.ranks[arcana];const targetRank=arcana==='Jester'&&(rank===undefined||rank<6)?6:10;
  const through=arcana==='Aeon'?'2011-12-21':arcana==='Jester'&&targetRank===6?'2011-11-01':'2012-02-05';
  const basic={arcana,currentRank:rank??null,targetRank,through};
  if(rank===10)return {...basic,typicalDays:0,conditionalTargetDate:null,status:'complete',explanation:'Already recorded at rank 10.'};
  // The Jester link has sourced specific dates rather than a weekday pattern.
  // Later Jester progression is story-driven and remains uncounted.
  const countJester=arcana==='Jester'&&targetRank===6;
  // Household meetings use sourced date lists rather than weekly patterns.
  // Their story, rescue and rank gates are still conditional: these are
  // possible evenings, never verified rank-up opportunities.
  const candidates=activities.filter(a=>a.arcana===arcana&&(a.weekdays?.length||countJester||a.id==='nanako'||a.id==='dojima'));
  if(!candidates.length||['Fool','Star','Judgement','Hermit','Empress'].includes(arcana)||(arcana==='Jester'&&!countJester))return {...basic,typicalDays:null,conditionalTargetDate:null,status:'unknown',explanation:'This link uses story, quest, special-date, or incompletely modeled availability; no opportunity count is reliable.'};
  const options:string[]=[];
  for(let date=state.date;date<=through;date=addDate(date,1)){
   if(candidates.some(a=>{
    if((rescue?.date===date&&a.slot==='day')||decemberCompletionSkip(rescue,date,a.slot))return false;
    const confirmed=state.confirmations?.[`${date}:${a.id}`]==='available';
    if((!matchesUsualPattern(a,state,date)&&!confirmed)||(a.earliest&&date<a.earliest)||(date===state.date&&state.slot==='evening'&&a.slot==='day'))return false;
    if(state.confirmations?.[`${date}:${a.id}`]==='unavailable')return false;
    if(state.unavailable.includes(`${date}:${a.id}`)||state.skipped.includes(`${date}:${a.id}`)||state.completed.includes(`${date}:${a.id}`)||state.completed.includes(`${date}:slot:${a.slot}`))return false;
    // Match the same hard restrictions used by the planner. In particular,
    // today's known stat, rain, and unlock gates must not inflate the count.
    if(evaluateActivity(a,state,date).eligibility==='unavailable')return false;
    if(activities.some(other=>other.slot===a.slot&&state.completed.includes(`${date}:${other.id}`)))return false;
    const locked=state.locks[`${date}:${a.slot}`];if(locked&&locked!==a.id)return false;
    return !(date===state.date&&state.weather==='rain'&&a.noRain);
   }))options.push(date);
  }
  // A recorded non-ready link cannot advance on the very next visit. Allow
  // at least one additional meeting for affinity, without assuming that one
  // meeting will actually make it ready.
  const remainingRanks=rank===undefined?null:Math.max(0,targetRank-rank);
  const needed=remainingRanks===null?null:remainingRanks+(remainingRanks>0&&state.readiness[arcana]==='not-ready'?1:0);
  const conditionalTargetDate=needed&&options.length>=needed?options[needed-1]:null;
  const explanation='Typical weekdays, sourced Jester and household dates, recorded December Marie availability and player-confirmed dates only, through the displayed planning date. For a link marked not ready, this estimate assumes one extra same-link affinity visit; another activity may work, or more may be needed. One available day is tentatively reserved for an active rescue, assuming it takes one visit; an early December completion also skips subsequent days through December 22. It otherwise assumes unlock and stat gates are met, each rank visit advances a rank, and no other link competes for the same slot. Weather, affinity, story events, exams, special dates and other restrictions may change or remove visits; this is not a feasibility proof.';
  return {...basic,typicalDays:options.length,candidateDates:options,conditionalTargetDate,status:rank===undefined?'unknown':needed!==null&&options.length<needed?'attention':'conditional',explanation};
 });
}
export function evaluateActivity(activity:Activity,state:AdaptiveState,date:string):Candidate{
 const reasons:string[]=[];let unavailable=false;
 const structured=evaluateStructuredRules(activity,state,date);if(structured.unavailable.length)unavailable=true;reasons.push(...structured.unavailable,...structured.uncertain);
 // The calendar continues into March for late-story activities, but ordinary
 // Social Link hangouts end on February 5 on the eligible Golden routes.
 // Later special scenes and dungeons are not ordinary rank-up visits.
 // https://www.playstationtrophies.org/game/persona-4-golden-ps4/guide/
 // https://www.neoseeker.com/p4golden/February
 if(activity.arcana&&date>'2012-02-05'){
  unavailable=true;reasons.push('The ordinary Social Link window ends by February 5 on the eligible Golden routes; later story scenes do not provide a normal rank-up visit.');
 }
 if(activity.earliest&&date<activity.earliest){unavailable=true;reasons.push(`This activity cannot start before ${activity.earliest}; additional unlock conditions may apply.`)}
 if(state.unavailable.includes(`${date}:${activity.id}`)){unavailable=true;reasons.push('You recorded this activity as unavailable on this date.')}
 if(activity.arcana&&state.ranks[activity.arcana]===10){unavailable=true;reasons.push('This Social Link is already at rank 10.')}
 if(activity.noRain&&date===state.date&&state.weather==='rain'){unavailable=true;reasons.push('The usual meeting is not available in rain.')}
 if(activity.stat){const actual=state.stats?.[activity.stat.name];if(actual===undefined)reasons.push(`${activity.stat.name} rank is not recorded; this activity needs rank ${activity.stat.minimum}.`);else if(actual<activity.stat.minimum){if(date===state.date)unavailable=true;reasons.push(`${activity.stat.name} rank ${activity.stat.minimum} is required; the saved rank is ${actual}.${date===state.date?'':' The stat could increase before this future date.'}`)}}
 if(activity.arcana&&state.ranks[activity.arcana]===undefined)reasons.push('The current rank and unlock status are not recorded.');
 if(activity.arcana&&state.readiness[activity.arcana]==='not-ready')reasons.push('You recorded this link as not ready; a visit may build affinity rather than advance a rank.');
 // The matching-Arcana bonus does not apply to quest-driven or automatic
 // links; use the affinity rules instead of suggesting a Persona for every link.
 if(activity.arcana)for(const advice of affinityQuestAdvice(activity.arcana,state))if(!advice.message.startsWith('Recorded as not ready:'))reasons.push(advice.message);
 if(activity.weekdays&&!matchesUsualPattern(activity,state,date))reasons.push('Outside the usual weekdays; special-date exceptions are possible.');
 if(activity.noRain&&(date!==state.date||state.weather==='unknown'))reasons.push('Weather for this date is unknown.');
 const deadline=urgency(activity.arcana,date,state);if(deadline&&dayDiff(date,deadline.date)<=45)reasons.push(`Priority reminder for ${deadline.item.title} on ${deadline.date}: ${deadline.item.description}`);
 if(activity.id==='dungeon'){const rescue=nextActiveRescue(state,date);if(rescue)reasons.push(`Recorded active rescue: ${rescue.id}; deadline ${rescue.date}. Check access and preparation in game.`);else reasons.push('Dungeon access and an active objective have not been confirmed.')}
 if(unavailable&&state.confirmations?.[`${date}:${activity.id}`]==='available')reasons.push('Your availability confirmation conflicts with another recorded or sourced restriction; check this activity in game.');
 reasons.push('Story, event and other prerequisites are not fully modeled; check in game.');
 return {activity,eligibility:unavailable?'unavailable':'uncertain',reasons};
}
/** Deterministic multi-day priority draft, not a proof of rank feasibility. */
export function generateSchedule(state:AdaptiveState,days=7,preferredVisits:Readonly<Record<string,string>>={}):PlannedSlot[]{
 const result:PlannedSlot[]=[];const lastChosen=new Map<string,number>();const proposedVisits=new Map<string,number>();let rescueReserved=false;
 const rescueSlot=reserveActiveRescue(state);
 const estimates=new Map(estimateOpportunities(state).map(item=>[item.arcana,item]));
 for(let offset=0;offset<Math.min(Math.max(days,1),365);offset++){
  const date=addDate(state.date,offset);
  if(date>'2012-03-20')break;
  for(const slot of ['day','evening'] as const){
   if(offset===0&&state.slot==='evening'&&slot==='day')continue;
   const key=`${date}:${slot}`;
   if(state.completed.includes(`${date}:slot:${slot}`)){result.push({date,slot,completed:true,alternatives:[],warning:'A time-consuming daily checklist activity is recorded complete in this slot. No replacement has been generated.'});continue}
   const occupied=activities.find(a=>a.slot===slot&&state.completed.includes(`${date}:${a.id}`));
   if(occupied){result.push({date,slot,completed:true,alternatives:[],warning:`Recorded complete: ${occupied.title}. No replacement has been generated.`});continue}
   // Completing the December dungeon advances the story to December 23.
   // Treat skipped time as conditional: an exploratory visit may not finish it.
   // https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/dungeons
   // https://www.rpgsite.net/feature/9824-persona-4-golden-endings-guide-true-ending-requirements-how-to-get-the-canon-end
   if(decemberCompletionSkip(rescueSlot,date,slot)){
    result.push({date,slot,alternatives:[],locked:!!state.locks[key],warning:'If the reserved December dungeon visit completes the objective, the story skips this slot. The visit may be exploratory; confirm the actual outcome before relying on the remaining calendar.'});continue;
   }
   const evaluated=activities.filter(a=>a.slot===slot&&!state.completed.includes(`${date}:${a.id}`)&&!state.skipped.includes(`${date}:${a.id}`)).map(a=>evaluateActivity(a,state,date));
   // Do not suggest an earlier dungeon outing than the reservation. In
   // particular, early December completion can advance the calendar.
   const chosenToday=new Set(result.filter(item=>item.date===date&&!item.completed&&item.recommendation?.eligibility!=='unavailable').map(item=>item.recommendation?.activity.arcana).filter((arcana):arcana is string=>!!arcana));
   const possible=evaluated.filter(c=>c.eligibility!=='unavailable'&&!(c.activity.arcana&&chosenToday.has(c.activity.arcana))&&!(c.activity.id==='dungeon'&&rescueSlot&&date<rescueSlot.date));
   const baseline=tasksForDate(date);
   possible.sort((a,b)=>{const score=(x:Candidate)=>{
    const activity=x.activity;const deadline=urgency(activity.arcana,date,state);const rescue=activity.id==='dungeon'&&!rescueReserved?nextActiveRescue(state,date):undefined;
    const target=baseline.find(t=>t.arcana===activity.arcana&&!!t.targetRank&&(slot==='evening'?t.period.toLowerCase()==='evening':['after school','after class','daytime','afternoon'].includes(t.period.toLowerCase()))&&(!activity.arcana||state.ranks[activity.arcana]===undefined||t.targetRank===state.ranks[activity.arcana]+1));
    const estimate=activity.arcana?estimates.get(activity.arcana):undefined;const rank=activity.arcana?state.ranks[activity.arcana]:undefined;
    const required=rank===undefined||!estimate||estimate.typicalDays===null?null:Math.max(0,estimate.targetRank-rank)+(state.readiness[activity.arcana!]==='not-ready'?1:0);
    const visits=activity.arcana?(proposedVisits.get(activity.arcana)??0):0;
    const remaining=required===null?null:Math.max(0,required-visits);
    // Recompute time pressure as the plan advances, rather than reusing the
    // initial year's total after opportunities have already passed.
    const futureDates=estimate?.candidateDates?remainingDates(estimate.candidateDates,date):undefined;
    const slack=remaining===null||futureDates===undefined?null:futureDates-remaining;
    const scarce=slack===null||remaining===0?0:Math.max(0,25-Math.max(0,slack));
    const confirmed=state.confirmations?.[`${date}:${activity.id}`]==='available';
    return activity.priority+(preferredVisits[`${date}:${slot}`]===activity.id?35:0)-(activity.weekdays&&!matchesUsualPattern(activity,state,date)&&!confirmed?30:0)-(lastChosen.has(activity.id)?Math.max(0,20-(offset-lastChosen.get(activity.id)!)*5):0)+(activity.arcana&&state.readiness[activity.arcana]==='ready'&&visits===0?10:0)+(deadline?Math.max(0,45-dayDiff(date,deadline.date)):0)+(rescue?Math.max(0,150-dayDiff(date,rescue.date)*10):0)+(target?12:0)+(confirmed?35:0)+scarce-(remaining===0?80:0)
   };return score(b)-score(a)||a.activity.id.localeCompare(b.activity.id)});
   const locked=state.locks[key];const preferred=preferredVisits[key];
   const selected=locked?evaluated.find(c=>c.activity.id===locked):rescueSlot?.date===date&&slot==='day'?possible.find(c=>c.activity.id==='dungeon'):(possible.find(c=>c.activity.id===preferred)??possible[0]);
   const sameDayConflict=!!(locked&&selected?.activity.arcana&&chosenToday.has(selected.activity.arcana));
   const warning=locked&&!selected?'Locked activity is not available in the current candidate catalog.':selected?.eligibility==='unavailable'?'Locked activity conflicts with recorded state.':sameDayConflict?'Another visit to this Social Link is already proposed today. Check the locked activities in game.':undefined;
   // Keep a conflicting lock visible for correction, but do not treat it as a
   // proposed visit or a reserved dungeon slot in the remainder of the draft.
   if(selected&&selected.eligibility!=='unavailable'&&!sameDayConflict){lastChosen.set(selected.activity.id,offset);if(selected.activity.arcana){const prior=proposedVisits.get(selected.activity.arcana)??0;if(prior)selected.reasons.push(`This draft already proposes ${prior} earlier visit${prior===1?'':'s'} to this link. Their outcomes and later rank-up readiness are unverified.`);proposedVisits.set(selected.activity.arcana,prior+1);if(preferred===selected.activity.id&&!locked)selected.reasons.push('A coordinated visit was allocated here to avoid competing modeled Social Link slots. Confirm this opportunity and rank-up readiness in game.')}if(selected.activity.id==='dungeon'&&nextActiveRescue(state,date)){if(rescueReserved)selected.reasons.push('An earlier dungeon slot was already proposed; actual completion remains unconfirmed.');else {rescueReserved=true;selected.reasons.push('One slot is reserved for this active rescue in the draft; record completion after playing.')}}}
   if(selected?.activity.arcana&&!warning){
    const estimate=estimates.get(selected.activity.arcana),rank=state.ranks[selected.activity.arcana];
    if(estimate&&rank!==undefined&&estimate.typicalDays!==null){
     const remaining=Math.max(0,estimate.targetRank-rank);
     selected.reasons.push(`Planning context: ${remaining} rank${remaining===1?'':'s'} remain to the modeled ${selected.activity.arcana} target, with ${estimate.typicalDays} possible dates in the current estimate. Dates and rank-up results need in-game confirmation.`);
    }
   }
   result.push({date,slot,recommendation:selected,alternatives:possible.filter(c=>c.activity.id!==selected?.activity.id).slice(0,3),locked:!!locked,warning});
  }
 }
 return result;
}
