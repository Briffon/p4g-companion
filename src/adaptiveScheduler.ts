/** An experimental, conservative planner. It never changes recorded game state. */
export type Slot='day'|'evening';
export type Eligibility='eligible'|'unavailable'|'uncertain';
export type AdaptiveState={date:string;slot:Slot;ranks:Record<string,number>;stats?:Record<string,number>;readiness:Record<string,string>;weather:'unknown'|'clear'|'rain';unavailable:string[];personaArcana:string[];inventoryKnown:boolean;completed:string[];skipped:string[];locks:Record<string,string>};
export type Activity={id:string;title:string;slot:Slot;arcana?:string;weekdays?:number[];noRain?:boolean;location:string;priority:number;stat?:{name:string;minimum:number}};
export type Candidate={activity:Activity;eligibility:Eligibility;reasons:string[]};
export type PlannedSlot={date:string;slot:Slot;recommendation?:Candidate;alternatives:Candidate[];locked?:boolean;warning?:string};

// Typical weekdays are only hints: story, school events, holidays and special dates can change them.
// Sources and known exceptions are documented in availability.ts and DATA_COVERAGE.md.
export const activities:Activity[]=[
 {id:'chie',title:'Spend time with Chie',slot:'day',arcana:'Chariot',weekdays:[1,2,4,6],noRain:true,location:'School rooftop or south shopping district',priority:60},
 {id:'yosuke',title:'Spend time with Yosuke',slot:'day',arcana:'Magician',weekdays:[1,4,6,0],noRain:true,location:'School 2F or Junes',priority:60},
 {id:'yukiko',title:'Spend time with Yukiko',slot:'day',arcana:'Priestess',weekdays:[1,2,3,4,0],noRain:true,location:'School 1F or south shopping district',priority:60},
 {id:'eri',title:'Visit the daycare',slot:'day',arcana:'Temperance',weekdays:[1,5,6],noRain:true,location:'Bus stop in south shopping district',priority:60},
 {id:'ai',title:'Spend time with Ai',slot:'day',arcana:'Moon',weekdays:[3,4,5],noRain:true,location:'School 1F',priority:60,stat:{name:'Courage',minimum:3}},
 {id:'read',title:'Read a book',slot:'day',location:'Home, if free time and an unread book are available',priority:10},
 {id:'dungeon',title:'Explore a dungeon',slot:'day',location:'Junes TV entrance, if dungeon access is available',priority:15},
 {id:'sayoko',title:'Work at the hospital',slot:'evening',arcana:'Devil',weekdays:[3,4,5],location:'Bus stop in south shopping district',priority:60,stat:{name:'Diligence',minimum:3}},
 {id:'shu',title:'Work as a tutor',slot:'evening',arcana:'Tower',weekdays:[2,4,6],location:'Bus stop in south shopping district',priority:60,stat:{name:'Understanding',minimum:5}},
 {id:'study',title:'Study at home',slot:'evening',location:'Desk at home',priority:20},
];
const addDate=(date:string,n:number)=>{const d=new Date(`${date}T12:00:00Z`);d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
export function evaluateActivity(activity:Activity,state:AdaptiveState,date:string):Candidate{
 const reasons:string[]=[];let unavailable=false;
 if(state.unavailable.includes(`${date}:${activity.id}`)){unavailable=true;reasons.push('You recorded this activity as unavailable on this date.')}
 if(activity.arcana&&state.ranks[activity.arcana]===10){unavailable=true;reasons.push('This Social Link is already at rank 10.')}
 if(activity.noRain&&date===state.date&&state.weather==='rain'){unavailable=true;reasons.push('The usual meeting is not available in rain.')}
 if(activity.stat){const actual=state.stats?.[activity.stat.name];if(actual===undefined)reasons.push(`${activity.stat.name} rank is not recorded; this activity needs rank ${activity.stat.minimum}.`);else if(actual<activity.stat.minimum){unavailable=true;reasons.push(`${activity.stat.name} rank ${activity.stat.minimum} is required; the saved rank is ${actual}.`)}}
 if(activity.arcana&&state.ranks[activity.arcana]===undefined)reasons.push('The current rank and unlock status are not recorded.');
 if(activity.arcana&&state.readiness[activity.arcana]==='not-ready')reasons.push('You recorded this link as not ready; a visit may build affinity rather than advance a rank.');
 if(activity.arcana&&state.inventoryKnown&&!state.personaArcana.includes(activity.arcana))reasons.push(`A matching ${activity.arcana} Persona is not recorded.`);
 if(activity.weekdays&&!activity.weekdays.includes(new Date(`${date}T12:00:00Z`).getUTCDay()))reasons.push('Outside the usual weekdays; special-date exceptions are possible.');
 if(activity.noRain&&(date!==state.date||state.weather==='unknown'))reasons.push('Weather for this date is unknown.');
 reasons.push('Story, event and other prerequisites are not fully modeled; check in game.');
 return {activity,eligibility:unavailable?'unavailable':'uncertain',reasons};
}
/** Deterministic bounded look-ahead. All candidates remain conditional until rules are verified. */
export function generateSchedule(state:AdaptiveState,days=7):PlannedSlot[]{
 const result:PlannedSlot[]=[];const lastChosen=new Map<string,number>();
 for(let offset=0;offset<Math.min(Math.max(days,1),31);offset++){
  const date=addDate(state.date,offset);
  if(date>'2012-03-20')break;
  for(const slot of ['day','evening'] as const){
   if(offset===0&&state.slot==='evening'&&slot==='day')continue;
   const key=`${date}:${slot}`;
   const evaluated=activities.filter(a=>a.slot===slot&&!state.completed.includes(`${date}:${a.id}`)&&!state.skipped.includes(`${date}:${a.id}`)).map(a=>evaluateActivity(a,state,date));
   const possible=evaluated.filter(c=>c.eligibility!=='unavailable');
   possible.sort((a,b)=>{const score=(x:Candidate)=>x.activity.priority-(x.activity.weekdays&&!x.activity.weekdays.includes(new Date(`${date}T12:00:00Z`).getUTCDay())?30:0)-(lastChosen.has(x.activity.id)?Math.max(0,20-(offset-lastChosen.get(x.activity.id)!)*5):0)+(x.activity.arcana&&state.readiness[x.activity.arcana]==='ready'?10:0);return score(b)-score(a)||a.activity.id.localeCompare(b.activity.id)});
   const locked=state.locks[key];const selected=locked?evaluated.find(c=>c.activity.id===locked):possible[0];
   const warning=locked&&!selected?'Locked activity is not available in the current candidate catalog.':selected?.eligibility==='unavailable'?'Locked activity conflicts with recorded state.':undefined;
   if(selected)lastChosen.set(selected.activity.id,offset);
   result.push({date,slot,recommendation:selected,alternatives:possible.filter(c=>c.activity.id!==selected?.activity.id).slice(0,3),locked:!!locked,warning});
  }
 }
 return result;
}
