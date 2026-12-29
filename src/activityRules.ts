import {answers} from './answers';
import {conditionalBranchAdvice} from './conditionalBranches';

/** Confirmed exclusions are separated from facts that still need an in-game check. */
export type RuleActivity={id:string;slot:'day'|'evening'};
export type RuleState={date:string;ranks:Record<string,number>;stats?:Record<string,number>;readiness:Record<string,string>;weather:'unknown'|'clear'|'rain';dungeons?:Record<string,'unknown'|'not-started'|'active'|'complete'>;quests?:Record<string,'active'|'complete'>;confirmations?:Record<string,'available'|'unavailable'>};
export type RuleResult={unavailable:string[];uncertain:string[];playerConfirmed?:boolean};

// https://megatenwiki.com/wiki/Gameplay:Tohru_Adachi
// https://steamcommunity.com/sharedfiles/filedetails/?id=2156615735
const adachiDates=new Set(['05-13','05-20','05-23','05-25','05-27','05-30','06-05','06-10','06-11','06-15','06-26','06-28','07-02','07-04','07-05','07-12','07-14','07-24','07-25','08-23','08-25','09-01','09-19','09-20','09-21','09-23','09-24','09-27','09-30','10-06','10-12','10-21','10-24','10-26','11-01']);
const nightOnly=new Set(['06-15','08-23','09-01','10-06']);
const datedExams=new Set(answers.filter(a=>a.kind==='exam').map(a=>a.date));
const schoolActivities=new Set(['chie','yosuke','yukiko','kanji','rise','naoto','naoki','ai','strength','sun']);
// Mandatory exam days with no selectable free activity in either slot. The
// final exam day is not universally blocked: May 12 and October 20 have a free
// afternoon, while other final days have story restrictions.
// https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden
// https://www.ibunroku.com/p4g/calendar
const examsNoFree=new Set(['2011-05-09','2011-05-10','2011-05-11','2011-07-19','2011-07-20','2011-07-21','2011-07-22','2011-10-14','2011-10-15','2011-10-17','2011-10-18','2011-10-19','2011-11-28','2011-11-29','2011-11-30','2011-12-01','2011-12-02','2012-02-06','2012-02-07','2012-02-08','2012-02-09']);
const examsNoAfternoon=new Set(['2011-07-23','2011-12-03','2012-02-10']);
const examsNoEvening=new Set(['2011-10-20']);
// Fixed Golden story segments without an ordinary selectable time slot. Keep
// the text spoiler-free and leave living-room-only evenings unclassified.
// https://megatenwiki.com/wiki/Calendar_in_Persona_4_Golden
// https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/64387
// https://www.hxchector.com/persona-4-golden-walkthrough/case-reopened/
const storyNoFree=new Set(['2011-06-17','2011-06-22','2011-08-15','2011-08-16','2011-08-17','2011-08-18','2011-08-20','2011-08-21','2011-10-30']);
const storyNoAfternoon=new Set(['2011-04-13','2011-04-14','2011-04-15','2011-04-16','2011-06-15','2011-06-16','2011-06-18','2011-06-23','2011-08-19','2011-08-23','2011-10-27','2011-10-28','2011-10-29','2011-12-04','2011-12-05','2011-12-06','2011-12-07']);
const storyNoEvening=new Set(['2011-06-19','2011-08-13','2011-10-31']);
// Golden's household schedules are irregular. These are possible Social Link
// evenings, not a guarantee: story progression and an active rescue can restrict them.
// https://megatenwiki.com/wiki/Gameplay:Nanako_Dojima
// https://megatenwiki.com/wiki/Gameplay:Ryotaro_Dojima
const familyDates:Record<string,Set<string>>={
 nanako:new Set(['05-07','05-18','05-20','05-23','05-25','05-27','05-30','06-02','06-05','06-07','06-10','06-11','06-15','06-24','06-25','06-26','06-28','07-01','07-02','07-04','07-05','07-08','07-11','07-12','07-14','07-16','07-17','07-24','07-25','07-27','07-29','07-30','08-01','08-03','08-05','08-06','08-08','08-09','08-11','09-01','09-16','09-19','09-20','09-21','09-23','09-24','09-27','09-30','10-01','10-06','10-08','10-11','10-12','10-21','10-22','10-24','10-26','11-03','01-23','01-25','01-30','02-01']),
 dojima:new Set(['05-06','05-08','05-12','05-19','05-21','05-22','05-24','05-26','05-28','05-29','05-31','06-03','06-06','06-12','06-13','06-16','06-20','06-27','06-29','06-30','07-03','07-06','07-13','07-15','07-18','08-14','08-22','08-26','08-28','08-29','09-02','09-04','09-05','09-06','09-11','09-13','09-18','09-22','09-25','09-26','09-29','10-02','10-03','10-07','10-09','10-16','10-23','10-25','10-27','11-02','01-24','01-26','01-31','02-02'])
};

/** The caller must still evaluate all other requirements and must not treat uncertainty as eligibility. */
export function evaluateStructuredRules(activity:RuleActivity,state:RuleState,date:string):RuleResult{
 const result:RuleResult={unavailable:[],uncertain:[]};
 const day=date.slice(5),today=date===state.date;
 if(examsNoFree.has(date)||(activity.slot==='day'&&examsNoAfternoon.has(date))||(activity.slot==='evening'&&examsNoEvening.has(date)))result.unavailable.push('This time slot is occupied by the exam schedule; no ordinary free-time activity is listed.');
 if(storyNoFree.has(date)||(activity.slot==='day'&&storyNoAfternoon.has(date))||(activity.slot==='evening'&&storyNoEvening.has(date)))result.unavailable.push('This time slot is occupied by a fixed story event; no ordinary free-time activity is listed.');
 if(activity.id==='nanako'||activity.id==='dojima'){
  const year=date.slice(0,4),validYear=day<'04-01'?year==='2012':year==='2011';
  if(!validYear||!familyDates[activity.id].has(day))result.unavailable.push(`This evening is not listed in the Golden-specific ${activity.id==='nanako'?'Nanako':'Dojima'} Social Link schedule.`);
  if(Object.values(state.dungeons??{}).includes('active'))result.uncertain.push('A rescue is recorded as active. Household Social Link availability depends on story and rescue progress; check in game.');
 }
 // These apply to unlocking a link, not to later visits or unrecorded ranks.
 // On future dates a currently unmet condition can change, so it is not a hard exclusion.
 const startGate=(label:string,current:number|undefined,minimum:number)=>{
  if(current===undefined)result.uncertain.push(`${label} rank is not recorded; rank ${minimum} is needed to start this Social Link.`);
  else if(current<minimum){const reason=`${label} rank ${minimum} is needed to start this Social Link; recorded rank is ${current}.`;if(today)result.unavailable.push(reason);else result.uncertain.push(`${reason} The requirement may be met by this future date.`)}
 };
 // Ai first appears through Strength rank 4, but actually starting Moon also
 // requires Courage 3 to accept her invitation to skip class.
 // https://www.rpgsite.net/feature/9834-persona-4-golden-ai-ebihara-moon-social-link-choices-unlock-guide
 // https://www.siliconera.com/here-are-the-persona-4-golden-social-link-locations/
 if(activity.id==='ai'&&state.ranks.Moon===0){startGate('Strength',state.ranks.Strength,4);startGate('Courage',state.stats?.Courage,3)}
 if(activity.id==='naoki'&&state.ranks['Hanged Man']===0)startGate('Understanding',state.stats?.Understanding,3);
 if(activity.id==='hisano'&&state.ranks.Death===0)startGate('Devil',state.ranks.Devil,4);
 if(activity.id==='naoto'&&state.ranks.Fortune===0){startGate('Knowledge',state.stats?.Knowledge,5);startGate('Courage',state.stats?.Courage,5)}
 // Sources disagree whether daycare has an Understanding prerequisite.
 // https://gameriv.com/persona-4-golden-all-part-time-jobs/
 // https://www.dualshockers.com/persona-4-golden-get-part-time-job/
 if(activity.id==='eri'&&(state.stats?.Understanding===undefined||state.stats.Understanding<2))result.uncertain.push('Sources disagree whether the daycare job requires Understanding 2. Check the job board before relying on this visit.');
 // Starting these job-based links takes a prior shift, whose completion is not
 // currently recorded independently of the Social Link rank.
 // https://www.megatenwiki.com/wiki/Gameplay:Eri_Minami
 // https://www.siliconera.com/here-are-the-persona-4-golden-social-link-locations/
 if(activity.id==='eri'&&state.ranks.Temperance===0)result.uncertain.push('Temperance begins on the second daycare shift; the prior shift is not recorded.');
 if(activity.id==='sayoko'&&state.ranks.Devil===0)result.uncertain.push('Devil begins on the second hospital shift; the prior shift is not recorded.');
 // RPG Site and ArcanaFuse list Shu as unavailable in rain; other guides and
 // a recorded Golden walkthrough show tutoring on a rainy day. Keep it
 // conditional until the player confirms it rather than blocking either way.
 // https://www.rpgsite.net/feature/9836-persona-4-golden-shu-nakajima-tower-social-link-choices-unlock-guide
 // https://www.youtube.com/watch?v=gCgkfGsshqo
 if(activity.id==='shu'&&(!today||state.weather!=='clear'))result.uncertain.push('Sources disagree whether tutoring is available in rain; verify the job in game.');
 // https://megatenwiki.com/wiki/Gameplay:Nanako_Dojima
 // A stat gate can prevent the next rank, but does not establish that all interaction is impossible.
 if(activity.id==='nanako'&&(state.ranks.Justice===3||state.ranks.Justice===5)){
  const minimum=state.ranks.Justice===3?3:5;const expression=state.stats?.Expression;
  if(expression===undefined||expression<minimum)result.uncertain.push(`The next Justice rank requires Expression ${minimum}; ${expression===undefined?'your Expression rank is not recorded':`the saved rank is ${expression}`}. Check whether a non-rank interaction is available.`);
 }
 // Sources disagree on which Hierophant ranks require Expression 3 and 4.
 if(activity.id==='dojima'&&[3,4,5].includes(state.ranks.Hierophant??-1))result.uncertain.push('Sources disagree on the exact Expression gates for the next Hierophant ranks; check the character guide and in-game rank-up prompt.');
 // https://megatenwiki.com/wiki/Gameplay:Fox
 if(activity.id==='fox'&&state.ranks.Hermit===9&&(state.stats?.Expression===undefined||state.stats.Expression<5))result.uncertain.push('The final Hermit rank requires Expression 5 after the final request; working on the request may still be possible.');
 // https://www.rpgsite.net/feature/9832-persona-4-golden-fox-quests-hermit-social-link-guide
 if(activity.id==='fox'&&state.ranks.Hermit===9){
  const quest=Object.entries(state.quests??{}).find(([name])=>/^(?:quest\s*#?\s*)?15$|^the shichiri beach guardian$/i.test(name.trim()))?.[1];
  if(quest==='active')result.uncertain.push('The final Fox request is recorded active. Check its fishing and reporting steps before expecting the final rank.');
  if(quest==='complete')result.uncertain.push('The final Fox request is recorded complete. Check the Fox at the shrine; the final rank still depends on Expression and any remaining steps.');
 }
 if(activity.id==='adachi-day'||activity.id==='adachi-night'){
  if(!adachiDates.has(day)||date.slice(0,4)!=='2011')result.unavailable.push('Adachi is not listed on the Golden-specific Social Link availability calendar for this date.');
  if(activity.slot==='day'&&nightOnly.has(day))result.unavailable.push('Adachi is listed as available only in the evening on this date.');
  if(day==='08-25'||day==='09-23')result.uncertain.push('Sources differ about the time slot for this specific Adachi date; verify in game.');
  const active=Object.entries(state.dungeons??{}).filter(([,value])=>value==='active').map(([name])=>name);
  if(active.length){if(today)result.unavailable.push('A rescue is recorded as active; Adachi is unavailable while someone remains in the TV.');else result.uncertain.push('A rescue is currently recorded as active; Adachi depends on it being completed.');}
  const rank=state.ranks.Jester,readiness=state.readiness.Jester;
  if(today&&activity.slot==='evening'&&rank!==undefined&&rank<6){
   if(rank===0||rank===1||rank===5)result.unavailable.push('The next Jester rank occurs during the day; ordinary affinity visits are daytime only.');
   else if(readiness==='not-ready')result.unavailable.push('Adachi does not offer an ordinary affinity visit at night when the next rank is not ready.');
   else if(readiness!=='ready')result.uncertain.push('Nighttime ranks require enough affinity; readiness is not recorded.');
  }
  if(!today&&rank!==undefined&&rank<6)result.uncertain.push('Future Jester rank and readiness can change; recheck the required time slot on the day.');
  if(rank===undefined)result.uncertain.push('Jester rank and rank-specific time slot are unknown.');
  if(rank!==undefined&&rank>=6)result.uncertain.push('Later Jester progression is story-dependent; a normal hangout is not a verified rank-up.');
 }
 // https://arcanafuse.com/p4-golden/social-links/marie/
 if(activity.id==='marie'){
  if(date>'2011-12-23')result.unavailable.push('Marie’s Social Link window ends no later than December 23 on eligible routes; story progression can end it earlier.');
  if(today&&state.weather==='rain')result.unavailable.push('The cited Golden schedule does not list Marie on rainy days.');
  if(state.dungeons?.December==='complete')result.uncertain.push('The December dungeon is recorded complete; Marie’s earlier Social Link window may already have ended.');
  if(date>='2011-12-08'&&date<='2011-12-23'&&state.dungeons?.December==='active')result.uncertain.push('Sources list extra December Marie availability once the December dungeon is accessible. Weather and story conditions can still prevent a visit; confirm in game.');
  if((state.ranks.Aeon??0)===4&&date<'2011-07-24')result.uncertain.push('The next Aeon rank is gated until late July; confirm story prerequisites before relying on a rank-up.');
 }
 // https://clutchpoints.com/gaming/naoki-konishi-hanged-man-social-link-guide
 if(activity.id==='naoki'&&date<'2011-06-08')result.unavailable.push('Naoki’s Social Link initiation is not available before the early-June school introductions.');
 if(activity.id==='naoki'&&state.ranks['Hanged Man']===0&&date>='2011-06-08')result.uncertain.push('Starting Hanged Man also requires several introductory conversations with Naoki on separate days; their completion is not recorded.');
 // https://gamefaqs.gamespot.com/vita/641695-persona-4-golden/faqs/76145/social-links
 if(['yosuke','chie','yukiko','kanji','rise','naoto'].includes(activity.id)&&Object.values(state.dungeons??{}).includes('active'))result.uncertain.push('A rescue is recorded as active. Investigation Team availability may be restricted until it is completed; check in game.');
 // Baseline and detailed schedules disagree on these Golden-specific Kanji events.
 // https://megatenwiki.com/wiki/Gameplay:Kanji_Tatsumi
 // https://steamcommunity.com/sharedfiles/filedetails/?id=2156615735
 if(activity.id==='kanji'&&date==='2012-01-24')result.uncertain.push('Sources disagree whether this is a normal Social Link visit or a scooter outing. Confirm availability in game.');
 if(activity.id==='kanji'&&date==='2012-01-14'&&state.ranks.Emperor===6)result.uncertain.push('Sources disagree about the rank 7 story condition on this date. Verify the event in game.');
 const ownRescue:Record<string,string>={yukiko:'Yukiko',kanji:'Kanji',rise:'Rise',naoto:'Naoto'};
 const rescue=ownRescue[activity.id];
 if(rescue&&state.dungeons?.[rescue]==='active'){
  const reason=`${rescue}’s rescue is recorded as active; their Social Link cannot be relied on until the rescue is completed and the story permits meetings.`;
  if(today)result.unavailable.push(reason);else result.uncertain.push(`${reason} Recheck after the rescue.`);
 }
 if(activity.slot==='day'&&schoolActivities.has(activity.id)&&datedExams.has(day))result.uncertain.push('An exam is listed today; school, club and character availability may differ.');
 result.uncertain.push(...conditionalBranchAdvice(activity,state,date));
 const confirmation=state.confirmations?.[`${date}:${activity.id}`];
 if(confirmation==='unavailable')result.unavailable.push('You recorded this activity as unavailable on this date.');
 if(confirmation==='available'){
  if(result.unavailable.length)result.uncertain.push('Your availability confirmation conflicts with another recorded or sourced restriction. Check the activity in game.');
  else {result.playerConfirmed=true;result.uncertain.push('You confirmed availability for this date. Rank-up readiness, affinity and other prerequisites still need verification.');}
 }
 return result;
}
