/** Facts used here are advice and prerequisites, not evidence of hidden points. */
export type AffinityQuestState={ranks:Record<string,number>;readiness:Record<string,string>;personaArcana:string[];inventoryKnown:boolean;quests?:Record<string,'active'|'complete'>;stats?:Record<string,number>};
export type AffinityQuestAdvice={message:string;source:string};
const pointsSource='https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-rank-up-events-base-values-and-responses';
const foxSource='https://www.rpgsite.net/feature/9832-persona-4-golden-fox-quests-hermit-social-link-guide';
const questSource='https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards';
const fortunesSource='https://megatenwiki.com/wiki/Social_Link';
const nonAffinity=new Set(['Fool','Star','Judgement','Hermit','Empress','Death']);
type QuestStatus='active'|'complete'|'conflict'|'unknown';
function questStatus(quests:AffinityQuestState['quests'],number:number,title:string):QuestStatus{
 const found=Object.entries(quests??{}).filter(([name])=>{
  const key=name.trim().toLowerCase().replace(/[‘’]/g,"'");
  return new RegExp(`^(?:quest\\s*|q\\s*)?0*${number}(?:\\b|\\s*:)`).test(key)||key===title.toLowerCase();
 }).map(([,status])=>status);
 return found.includes('active')&&found.includes('complete')?'conflict':found[0]??'unknown';
}

/** Returns conditional, actionable guidance; never infers an unrecorded quest is incomplete. */
export function affinityQuestAdvice(arcana:string,state:AffinityQuestState):AffinityQuestAdvice[]{
 const advice:AffinityQuestAdvice[]=[];const rank=state.ranks[arcana];
 const usesAffinity=!nonAffinity.has(arcana)&&!(arcana==='Jester'&&rank!==undefined&&rank>=6);
 if(usesAffinity&&rank!==undefined&&rank>0&&rank<10&&state.readiness[arcana]==='not-ready'){
  advice.push({message:'Recorded as not ready: an eligible non-rank visit can add affinity. Check availability in game and recheck the rank-up prompt afterward; the hidden total and required number of visits are unknown.',source:pointsSource});
  if((state.ranks.Hermit??0)>=1)advice.push({message:'Fortune slips at Tatsuhime Shrine are another affinity option after unlocking them. Check that the shrine interaction is available and consider its time cost; the result does not guarantee readiness.',source:fortunesSource});
 }
 if(usesAffinity&&rank!==undefined&&rank>0&&rank<10&&state.inventoryKnown&&!state.personaArcana.includes(arcana))advice.push({message:`No ${arcana} Persona is recorded. A matching Arcana can increase affinity gains where applicable; bringing one does not itself guarantee a rank-up.`,source:pointsSource});
 if(arcana==='Hermit'&&rank===7){
  const q18=questStatus(state.quests,18,'Book Exchange');const q20=questStatus(state.quests,20,'Please Feed the Cat');const q13=questStatus(state.quests,13,"I Wish I Didn't Fear Cats");
  if([q18,q20,q13].includes('conflict'))advice.push({message:'Quest records conflict: the same quest is listed as both active and complete. Correct the recorded statuses before relying on this checklist.',source:questSource});
  if(q20==='unknown')advice.push({message:'Quest 20 completion is not recorded. The cat must be brought home for the Fox request; Quest 20 follows Quest 18. Check both statuses in game.',source:questSource});
  if(q20==='active')advice.push({message:'Quest 20 is recorded active: feed the floodplain cat a fish and report back. Quest 18 must be complete to receive it; verify any conflicting records.',source:questSource});
  if(q20==='complete')advice.push({message:'Quest 20 is recorded complete. Check that the cat is outside home, then continue the Fox request; the Red Goldfish handover and a later return are separate steps.',source:foxSource});
  if(q13==='complete')advice.push({message:'Fox request 13 is recorded complete. Confirm that it has been reported to the Fox; a rank-up consumes time.',source:foxSource});
 }
 if(arcana==='Hermit'&&rank===9&&(state.stats?.Expression??0)<5)advice.push({message:'The final Hermit rank requires Expression 5. The final fishing request can have additional prerequisites; check the Fox guide.',source:'https://megatenwiki.com/wiki/Gameplay:Fox'});
 return advice;
}
