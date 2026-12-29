/** Advice for disputed Golden-specific route steps; never changes recorded state. */
import type {RuleActivity,RuleState} from './activityRules';

type QuestState='active'|'complete'|'conflict'|'unknown';
function questState(quests:RuleState['quests'],number:number,title:string):QuestState{
 const values=Object.entries(quests??{}).filter(([key])=>{
  const name=key.trim().toLowerCase().replace(/[‘’]/g,"'");
  return new RegExp(`^(?:quest\\s*#?\\s*|q\\s*)?0*${number}(?:\\b|\\s*:)`).test(name)||name===title;
 }).map(([,value])=>value);
 return values.includes('active')&&values.includes('complete')?'conflict':values[0]??'unknown';
}

/** Branch from actual rank/readiness/quest observations, without claiming a route is recoverable. */
export function conditionalBranchAdvice(activity:RuleActivity,state:RuleState,date:string):string[]{
 const advice:string[]=[];
 if(activity.id==='kanji'&&date==='2012-01-14'&&state.ranks.Emperor===6){
  if(state.readiness.Emperor==='not-ready')advice.push('Kanji is recorded as not ready. Check the rank prompt in game and build affinity before depending on rank 7; sources disagree about this date’s story condition.');
  else if(state.readiness.Emperor==='ready')advice.push('Kanji is recorded as ready for rank 7. Check whether the rank event appears today; if it does not, record him unavailable and seek another verified meeting.');
  else advice.push('Check whether Kanji is ready and whether the rank 7 event appears; record the observed result before relying on this date.');
 }
 if(activity.id==='kanji'&&date==='2012-01-24'){
  const observed=state.confirmations?.[`${date}:kanji`];
  if(observed==='available')advice.push('You observed Kanji as available today. Confirm the interaction is a Social Link rank event rather than a scooter ride; availability alone does not establish rank readiness.');
  else if(observed==='unavailable')advice.push('You recorded Kanji unavailable today. Check the January 25 alternative instead; it competes with the Teddie outing and still needs in-game confirmation.');
  else advice.push('If Kanji offers a normal Social Link event today, check its rank prompt. If only a scooter ride appears, record the Social Link as unavailable and check January 25 instead.');
 }
 if(activity.id==='kanji'&&date==='2012-01-25'){
  if(state.ranks.Emperor===9&&state.readiness.Emperor==='ready')advice.push('Recorded rank 9 and ready: check Kanji at school for a possible rank 10 instead of the optional Teddie outing. Confirm the meeting in game.');
  else if(state.ranks.Emperor===9&&state.readiness.Emperor==='not-ready')advice.push('Recorded rank 9 but not ready: this date is not a confirmed rank 10 opportunity. Check the prompt and seek affinity; the full recovery route is unknown.');
  else advice.push('January 25 is a conditional alternative, not proof of recovery: a rank 10 event requires Kanji to be rank 9 and ready, and competes with the Teddie outing.');
 }
 if(activity.id==='fox'&&state.ranks.Hermit===7){
  const cat=questState(state.quests,20,'please feed the cat');
  const request=questState(state.quests,13,"i wish i didn't fear cats");
  if(cat==='conflict'||request==='conflict')advice.push('Conflicting cat quest records were found. Correct the recorded statuses before using either branch.');
  else if(request==='complete')advice.push('Fox request 13 is recorded complete. Check the shrine for the reporting interaction; reporting advances time.');
  else if(cat==='active')advice.push('Quest 20 is recorded active. Feed the floodplain cat an appropriate fish and report the quest; check that it appears outside home before continuing the Fox request.');
  else if(cat==='complete')advice.push('Quest 20 is recorded complete. After interacting with the cat outside home, check the man for the “Let him see” prompt. If it appears, resolve it before trying the Red Goldfish handover on a later day.');
  else advice.push('Quest 20 status is unknown. Check Quest 18 and the cat-feeding quest first; once the cat appears outside home, check for the man’s “Let him see” interaction before offering the Red Goldfish.');
  if(request!=='complete')advice.push('Guides disagree about whether the interaction is a separate day. Check the in-game quest stage; neither branch proves the baseline dates or a successful recovery.');
 }
 return advice;
}
