/** Facts used here are advice and prerequisites, not evidence of hidden points. */
export type AffinityQuestState={ranks:Record<string,number>;readiness:Record<string,string>;personaArcana:string[];inventoryKnown:boolean;quests?:Record<string,'active'|'complete'>;stats?:Record<string,number>};
export type AffinityQuestAdvice={message:string;source:string};
const pointsSource='https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-rank-up-events-base-values-and-responses';
const foxSource='https://www.rpgsite.net/feature/9832-persona-4-golden-fox-quests-hermit-social-link-guide';
const questSource='https://www.rpgsite.net/feature/9890-persona-4-golden-quests-guide-complete-quest-walkthroughs-and-rewards';
const fortunesSource='https://megatenwiki.com/wiki/Tatsuhime_Shrine';
const marieSource='https://megatenwiki.com/wiki/Gameplay:Marie';
const nonAffinity=new Set(['Fool','Star','Judgement','Hermit','Empress','Death']);

/**
 * Golden-specific reference values use hidden affinity points, not the number
 * of musical notes. This deliberately small table is not a complete model.
 * A known point threshold cannot prove that story and event gates are met.
 */
export type AffinityThreshold={arcana:string;targetRank:number;points:number;sources:readonly string[]};
export const affinityThresholds:readonly AffinityThreshold[]=[
 {arcana:'Lovers',targetRank:8,points:30,sources:[
  'https://megatenwiki.com/wiki/Gameplay:Rise_Kujikawa',
  'https://www.reddit.com/r/persona4golden/comments/1kyrr7t/persona_4_golden_100_guide/',
 ]},
 // The guide's "Rank N" threshold describes points earned at N for N+1;
 // the wiki table lists the destination rank. Keep only agreeing entries.
 ...([[7,20],[8,25],[9,30],[10,30]] as const).map(([targetRank,points])=>({arcana:'Emperor',targetRank,points,sources:['https://megatenwiki.com/wiki/Gameplay:Kanji_Tatsumi',pointsSource]})),
 ...([[8,25],[9,30]] as const).map(([targetRank,points])=>({arcana:'Chariot',targetRank,points,sources:['https://megatenwiki.com/wiki/Gameplay:Chie_Satonaka',pointsSource]})),
];
/**
 * The caller must explicitly supply a measured current total to calculate a
 * deficit. Missing totals remain unknown; note symbols are never converted.
 */
export function affinityThresholdReference(arcana:string,currentRank:number,currentPoints?:number){
 if(!Number.isInteger(currentRank)||currentRank<0||currentRank>=10)return null;
 const threshold=affinityThresholds.find(item=>item.arcana===arcana&&item.targetRank===currentRank+1);
 if(!threshold)return null;
 const known=typeof currentPoints==='number'&&Number.isInteger(currentPoints)&&currentPoints>=0;
 return {...threshold,currentPoints:known?currentPoints:null,pointsRemaining:known?Math.max(0,threshold.points-currentPoints):null};
}

/**
 * Calculate only from explicitly verified hidden-point values. On a rank-up,
 * the old balance resets before responses contribute to the next rank.
 * Unknown bonuses, responses or current balance yield null instead of guessing.
 * No other multipliers are modeled: sources differ on how bonuses stack.
 * https://megatenwiki.com/wiki/Social_Link
 * https://gamefaqs.gamespot.com/xbox-series-x/370653-persona-4-golden/faqs/81937/social-links-rank-up-events-base-values-and-responses
 */
export function affinityAfterEvent(input:{currentPoints?:number;rankUp:boolean;baseGains:readonly (number|undefined)[];matchingPersona?:boolean;otherBonuses:'none'|'unknown'}):number|null{
 if(input.otherBonuses!=='none'||input.matchingPersona===undefined||!input.baseGains.every(n=>typeof n==='number'&&Number.isSafeInteger(n)&&n>=0))return null;
 // The sources establish rounding after a multiplier, but do not establish
 // whether multiple response gains are rounded individually or as a group.
 if(input.matchingPersona&&input.baseGains.length>1)return null;
 const current=input.rankUp?0:input.currentPoints;
 if(current===undefined||!Number.isSafeInteger(current)||current<0)return null;
 // One known gain with a matching Arcana multiplier is rounded down. No
 // affinity gain is inferred from musical note icons.
 const points=(input.baseGains as number[]).reduce((total,n)=>total+(input.matchingPersona?Math.floor(n*151/100):n),current);
 return Number.isSafeInteger(points)?points:null;
}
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
 const reference=rank===undefined?null:affinityThresholdReference(arcana,rank);
 if(reference)advice.push({message:`Reference: ${arcana} rank ${reference.targetRank} is listed as requiring ${reference.points} hidden affinity points. Your current total is not recorded; dialogue notes are not exact points, and meeting the threshold alone does not confirm availability or other prerequisites.`,source:reference.sources[0]});
 if(usesAffinity&&rank!==undefined&&rank>0&&rank<10&&state.readiness[arcana]==='not-ready'){
  advice.push({message:'Recorded as not ready: an eligible non-rank visit can add affinity. Check availability in game and recheck the rank-up prompt afterward; the hidden total and required number of visits are unknown.',source:pointsSource});
  if((state.ranks.Hermit??0)>=1)advice.push({message:'Fortune slips at Tatsuhime Shrine are another affinity option after unlocking them. Confirm that you have spoken with the man at the shrine to unlock the fortune box. A draw costs ¥200 and uses a time slot; nighttime shrine access requires Courage 2. The random result does not guarantee readiness.',source:fortunesSource});
 }
 if(usesAffinity&&rank!==undefined&&rank>0&&rank<10&&state.inventoryKnown&&!state.personaArcana.includes(arcana))advice.push({message:`No ${arcana} Persona is recorded. A matching Arcana can increase affinity gains where applicable; bringing one does not itself guarantee a rank-up.`,source:pointsSource});
 // Two special outings are required even if the point threshold has been met.
 // The game-state model does not yet record whether either outing happened.
 // https://arcanafuse.com/p4-golden/social-links/marie/
 if(arcana==='Aeon'&&rank===5)advice.push({message:'Marie has a required special outing between ranks 5 and 6. Its completion is not recorded here; if you have not seen it, allow an additional afternoon and confirm it in game.',source:marieSource});
 if(arcana==='Aeon'&&rank===9)advice.push({message:'Marie has a required special outing between ranks 9 and 10. Its completion is not recorded here; if you have not seen it, allow an additional afternoon and confirm it in game.',source:marieSource});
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
