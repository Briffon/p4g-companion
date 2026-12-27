/** Conditional offline planning. Recommendations do not alter recorded game state. */
import {deadlineItems} from './answers';
import {tasksForDate} from './plannerData';
export type Slot='day'|'evening';
export type Eligibility='eligible'|'unavailable'|'uncertain';
export type AdaptiveState={date:string;slot:Slot;ranks:Record<string,number>;stats?:Record<string,number>;readiness:Record<string,string>;weather:'unknown'|'clear'|'rain';unavailable:string[];personaArcana:string[];inventoryKnown:boolean;completed:string[];skipped:string[];locks:Record<string,string>;dungeons?:Record<string,'unknown'|'not-started'|'active'|'complete'>};
export type Activity={id:string;title:string;slot:Slot;arcana?:string;weekdays?:number[];noRain?:boolean;location:string;priority:number;stat?:{name:string;minimum:number};earliest?:string};
export type Candidate={activity:Activity;eligibility:Eligibility;reasons:string[]};
export type PlannedSlot={date:string;slot:Slot;recommendation?:Candidate;alternatives:Candidate[];locked?:boolean;warning?:string;completed?:boolean};

// Typical weekdays are only hints: story, school events, holidays and special dates can change them.
// Sources and known exceptions are documented in availability.ts and DATA_COVERAGE.md.
export const activities:Activity[]=[
 {id:'chie',title:'Spend time with Chie',slot:'day',arcana:'Chariot',weekdays:[1,2,4,6],noRain:true,location:'School rooftop or south shopping district',priority:60},
 {id:'yosuke',title:'Spend time with Yosuke',slot:'day',arcana:'Magician',weekdays:[1,4,6,0],noRain:true,location:'School 2F or Junes',priority:60},
 {id:'yukiko',title:'Spend time with Yukiko',slot:'day',arcana:'Priestess',weekdays:[1,2,3,4,0],noRain:true,location:'School 1F or south shopping district',priority:60,earliest:'2011-05-17'},
 {id:'eri',title:'Visit the daycare',slot:'day',arcana:'Temperance',weekdays:[1,5,6],noRain:true,location:'Bus stop in south shopping district',priority:60},
 {id:'ai',title:'Spend time with Ai',slot:'day',arcana:'Moon',weekdays:[3,4,5],noRain:true,location:'School 1F',priority:60,stat:{name:'Courage',minimum:3}},
 {id:'kanji',title:'Spend time with Kanji',slot:'day',arcana:'Emperor',weekdays:[0,3,4,6],noRain:true,location:'Practice Building 1F or north shopping district',priority:60,earliest:'2011-06-09'},
 {id:'rise',title:'Spend time with Rise',slot:'day',arcana:'Lovers',weekdays:[0,5,6],noRain:true,location:'School 1F or south shopping district',priority:60,earliest:'2011-07-23'},
 {id:'naoto',title:'Spend time with Naoto',slot:'day',arcana:'Fortune',weekdays:[0,1,2,3,6],location:'School 1F or Samegawa Flood Plain',priority:60,earliest:'2011-10-21'},
 {id:'naoki',title:'Spend time with Naoki',slot:'day',arcana:'Hanged Man',weekdays:[1,2,3,4],noRain:true,location:'School 1F or north shopping district',priority:60},
 {id:'hisano',title:'Spend time with Hisano',slot:'day',arcana:'Death',weekdays:[0],noRain:true,location:'Samegawa riverbank',priority:60},
 {id:'marie',title:'Spend time with Marie',slot:'day',arcana:'Aeon',weekdays:[0,3,6],location:'Velvet Room entrance',priority:60,earliest:'2011-04-18'},
 {id:'fox',title:'Work on a Fox request',slot:'day',arcana:'Hermit',location:'Tatsuhime Shrine',priority:55,earliest:'2011-05-05'},
 {id:'strength',title:'Visit your sports club',slot:'day',arcana:'Strength',noRain:true,location:'School 2F',priority:60,earliest:'2011-04-19'},
 {id:'sun',title:'Visit your culture club',slot:'day',arcana:'Sun',weekdays:[1,2],location:'School 2F',priority:60,earliest:'2011-04-25'},
 {id:'adachi-day',title:'Look for Adachi',slot:'day',arcana:'Jester',location:'Junes',priority:60,earliest:'2011-05-13'},
 {id:'read',title:'Read a book',slot:'day',location:'Home, if free time and an unread book are available',priority:10},
 {id:'dungeon',title:'Explore a dungeon',slot:'day',location:'Junes TV entrance, if dungeon access is available',priority:15},
 {id:'sayoko',title:'Work at the hospital',slot:'evening',arcana:'Devil',weekdays:[3,4,5],location:'Bus stop in south shopping district',priority:60,stat:{name:'Diligence',minimum:3}},
 {id:'shu',title:'Work as a tutor',slot:'evening',arcana:'Tower',weekdays:[2,4,6],location:'Bus stop in south shopping district',priority:60,stat:{name:'Understanding',minimum:5}},
 {id:'dojima',title:'Spend time with Dojima',slot:'evening',arcana:'Hierophant',location:'Dojima residence',priority:60},
 {id:'nanako',title:'Spend time with Nanako',slot:'evening',arcana:'Justice',location:'Dojima residence',priority:60},
 {id:'adachi-night',title:'Look for Adachi',slot:'evening',arcana:'Jester',location:'South shopping district',priority:60,earliest:'2011-05-13'},
 {id:'study',title:'Study at home',slot:'evening',location:'Desk at home',priority:20},
];
const addDate=(date:string,n:number)=>{const d=new Date(`${date}T12:00:00Z`);d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
const dayDiff=(a:string,b:string)=>Math.round((Date.parse(`${b}T12:00:00Z`)-Date.parse(`${a}T12:00:00Z`))/86400000);
const yearlyDate=(date:string)=>`${date<'04-01'?'2012':'2011'}-${date}`;
const rescueDeadlines=[{id:'Yukiko',date:'2011-04-29'},{id:'Kanji',date:'2011-06-04'},{id:'Rise',date:'2011-07-09'},{id:'Mitsuo',date:'2011-08-12'},{id:'Naoto',date:'2011-10-05'},{id:'November',date:'2011-11-20'},{id:'December',date:'2011-12-24'}];
function urgency(arcana:string|undefined,date:string,state:AdaptiveState){
 if(!arcana)return undefined;
 return deadlineItems.map(d=>({item:d,date:yearlyDate(d.date)})).filter(d=>d.item.arcana===arcana&&(state.ranks[arcana]??0)<d.item.target&&(state.ranks[arcana]??0)>=('minimumRank' in d.item?d.item.minimumRank??0:0)&&dayDiff(date,d.date)>=0).sort((a,b)=>a.date.localeCompare(b.date))[0];
}
/** Returns only user-recorded active rescues, never infers story progress from a calendar. */
export function nextActiveRescue(state:AdaptiveState,date=state.date){return rescueDeadlines.filter(d=>state.dungeons?.[d.id]==='active'&&dayDiff(date,d.date)>=0).sort((a,b)=>a.date.localeCompare(b.date))[0]}
export type DeadlineEstimate={arcana:string;target:number;date:string;remainingRanks:number|null;daysLeft:number;warning:string;conditional:boolean};
/** Deadline distance is arithmetic only. It does not count feasible meetings or establish a max run. */
export function estimateDeadlineRisks(state:AdaptiveState):DeadlineEstimate[]{return deadlineItems.map(item=>{
 const date=yearlyDate(item.date);const rank=state.ranks[item.arcana];const minimum='minimumRank' in item?item.minimumRank:undefined;
 const prerequisite=minimum===undefined?'':` This is a conditional opportunity requiring ${item.arcana} rank ${minimum}${rank===undefined?'; your rank is unknown':rank<minimum?`; your recorded rank ${rank} does not meet that requirement`:''}, plus story conditions.`;
 return {arcana:item.arcana,target:item.target,date,remainingRanks:rank===undefined?null:Math.max(0,item.target-rank),daysLeft:dayDiff(state.date,date),conditional:minimum!==undefined,warning:`${item.description}${prerequisite} This is a reminder, not necessarily a hard deadline. Availability, affinity and feasible rank-up opportunities have not been established.`}
 }).filter(item=>item.daysLeft>=0&&(item.remainingRanks===null||item.remainingRanks>0))}
export function evaluateActivity(activity:Activity,state:AdaptiveState,date:string):Candidate{
 const reasons:string[]=[];let unavailable=false;
 if(activity.earliest&&date<activity.earliest){unavailable=true;reasons.push(`This activity cannot start before ${activity.earliest}; additional unlock conditions may apply.`)}
 if(state.unavailable.includes(`${date}:${activity.id}`)){unavailable=true;reasons.push('You recorded this activity as unavailable on this date.')}
 if(activity.arcana&&state.ranks[activity.arcana]===10){unavailable=true;reasons.push('This Social Link is already at rank 10.')}
 if(activity.noRain&&date===state.date&&state.weather==='rain'){unavailable=true;reasons.push('The usual meeting is not available in rain.')}
 if(activity.stat){const actual=state.stats?.[activity.stat.name];if(actual===undefined)reasons.push(`${activity.stat.name} rank is not recorded; this activity needs rank ${activity.stat.minimum}.`);else if(actual<activity.stat.minimum){unavailable=true;reasons.push(`${activity.stat.name} rank ${activity.stat.minimum} is required; the saved rank is ${actual}.`)}}
 if(activity.arcana&&state.ranks[activity.arcana]===undefined)reasons.push('The current rank and unlock status are not recorded.');
 if(activity.arcana&&state.readiness[activity.arcana]==='not-ready')reasons.push('You recorded this link as not ready; a visit may build affinity rather than advance a rank.');
 if(activity.arcana&&state.inventoryKnown&&!state.personaArcana.includes(activity.arcana))reasons.push(`A matching ${activity.arcana} Persona is not recorded.`);
 if(activity.weekdays&&!activity.weekdays.includes(new Date(`${date}T12:00:00Z`).getUTCDay()))reasons.push('Outside the usual weekdays; special-date exceptions are possible.');
 if(activity.noRain&&(date!==state.date||state.weather==='unknown'))reasons.push('Weather for this date is unknown.');
 const deadline=urgency(activity.arcana,date,state);if(deadline&&dayDiff(date,deadline.date)<=45)reasons.push(`Priority reminder for ${deadline.item.title} on ${deadline.date}: ${deadline.item.description}`);
 if(activity.id==='dungeon'){const rescue=nextActiveRescue(state,date);if(rescue)reasons.push(`Recorded active rescue: ${rescue.id}; deadline ${rescue.date}. Check access and preparation in game.`);else reasons.push('Dungeon access and an active objective have not been confirmed.')}
 reasons.push('Story, event and other prerequisites are not fully modeled; check in game.');
 return {activity,eligibility:unavailable?'unavailable':'uncertain',reasons};
}
/** Deterministic multi-day priority draft, not a proof of rank feasibility. */
export function generateSchedule(state:AdaptiveState,days=7):PlannedSlot[]{
 const result:PlannedSlot[]=[];const lastChosen=new Map<string,number>();let rescueReserved=false;
 for(let offset=0;offset<Math.min(Math.max(days,1),365);offset++){
  const date=addDate(state.date,offset);
  if(date>'2012-03-20')break;
  for(const slot of ['day','evening'] as const){
   if(offset===0&&state.slot==='evening'&&slot==='day')continue;
   const key=`${date}:${slot}`;
   const occupied=activities.find(a=>a.slot===slot&&state.completed.includes(`${date}:${a.id}`));
   if(occupied){result.push({date,slot,completed:true,alternatives:[],warning:`Recorded complete: ${occupied.title}. No replacement has been generated.`});continue}
   const evaluated=activities.filter(a=>a.slot===slot&&!state.completed.includes(`${date}:${a.id}`)&&!state.skipped.includes(`${date}:${a.id}`)).map(a=>evaluateActivity(a,state,date));
   const possible=evaluated.filter(c=>c.eligibility!=='unavailable');
   const baseline=tasksForDate(date);
   possible.sort((a,b)=>{const score=(x:Candidate)=>{
    const activity=x.activity;const deadline=urgency(activity.arcana,date,state);const rescue=activity.id==='dungeon'&&!rescueReserved?nextActiveRescue(state,date):undefined;
    const target=baseline.find(t=>t.arcana===activity.arcana&&!!t.targetRank&&(slot==='evening'?t.period.toLowerCase()==='evening':['after school','after class','daytime','afternoon'].includes(t.period.toLowerCase()))&&(!activity.arcana||state.ranks[activity.arcana]===undefined||t.targetRank===state.ranks[activity.arcana]+1));
    return activity.priority-(activity.weekdays&&!activity.weekdays.includes(new Date(`${date}T12:00:00Z`).getUTCDay())?30:0)-(lastChosen.has(activity.id)?Math.max(0,20-(offset-lastChosen.get(activity.id)!)*5):0)+(activity.arcana&&state.readiness[activity.arcana]==='ready'?10:0)+(deadline?Math.max(0,45-dayDiff(date,deadline.date)):0)+(rescue?Math.max(0,150-dayDiff(date,rescue.date)*10):0)+(target?12:0)
   };return score(b)-score(a)||a.activity.id.localeCompare(b.activity.id)});
   const locked=state.locks[key];const selected=locked?evaluated.find(c=>c.activity.id===locked):possible[0];
   const warning=locked&&!selected?'Locked activity is not available in the current candidate catalog.':selected?.eligibility==='unavailable'?'Locked activity conflicts with recorded state.':undefined;
   if(selected){lastChosen.set(selected.activity.id,offset);if(selected.activity.id==='dungeon'&&nextActiveRescue(state,date)){if(rescueReserved)selected.reasons.push('An earlier dungeon slot was already proposed; actual completion remains unconfirmed.');else {rescueReserved=true;selected.reasons.push('One slot is reserved for this active rescue in the draft; record completion after playing.')}}}
   result.push({date,slot,recommendation:selected,alternatives:possible.filter(c=>c.activity.id!==selected?.activity.id).slice(0,3),locked:!!locked,warning});
  }
 }
 return result;
}
