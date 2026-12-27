import {provisionalRoute} from '../src/provisionalRoute.ts';
import {provisionalExtras} from '../src/provisionalExtras.ts';
import {provisionalEvents} from '../src/provisionalEvents.ts';
import {arcanas} from '../src/data.ts';
// Structural rank coverage only: this cannot prove affinity, stats, time slots or route viability.
const early=[{date:'2011-04-16',arcana:'Magician',targetRank:1},{date:'2011-04-17',arcana:'Fool',targetRank:1},{date:'2011-04-18',arcana:'Chariot',targetRank:1},{date:'2011-04-18',arcana:'Aeon',targetRank:1},{date:'2011-04-19',arcana:'Strength',targetRank:1},{date:'2011-04-20',arcana:'Magician',targetRank:2}];
const entries=[...early];for(const route of [provisionalRoute,provisionalExtras,provisionalEvents])for(const [date,tasks] of Object.entries(route))for(const task of tasks)if(task.arcana&&task.targetRank)entries.push({date,arcana:task.arcana,targetRank:task.targetRank,bulkRanks:task.bulkRanks});
entries.sort((a,b)=>a.date.localeCompare(b.date)||a.targetRank-b.targetRank);
const ranks=Object.fromEntries(arcanas.map(a=>[a,0]));const gaps=[];
for(const event of entries){const previous=ranks[event.arcana];if(event.targetRank>previous+1&&!event.bulkRanks)gaps.push(`${event.date} ${event.arcana} ${previous} → ${event.targetRank}`);ranks[event.arcana]=Math.max(previous,event.targetRank)}
const unfinished=Object.entries(ranks).filter(([,rank])=>rank<10).map(([arcana,rank])=>`${arcana} ${rank}`);
console.log(`Provisional rank milestones: ${entries.length}; ranks below 10: ${unfinished.join(', ')||'none'}.`);
console.log(`Structural jumps requiring review: ${gaps.length?gaps.join('; '):'none detected'}.`);
console.log('This does not verify availability, affinity, stat gates, conditional branches, dungeon timing or actual completion.');
// Typical weekdays are a review heuristic; holidays, special dates, weather and story events can override them.
const typical={Temperance:[1,5,6],Devil:[3,4,5],Tower:[2,4,6],Death:[0], 'Hanged Man':[1,2,3,4],Moon:[3,4,5],Lovers:[0,5,6],Chariot:[1,2,4,6],Emperor:[0,3,4,6]};
const exceptions=entries.filter(e=>typical[e.arcana]&&e.targetRank>1&&!typical[e.arcana].includes(new Date(`${e.date}T12:00:00Z`).getUTCDay()));
console.log(`Typical-weekday exceptions to review (${exceptions.length}): ${exceptions.map(e=>`${e.date} ${e.arcana} ${e.targetRank}`).join('; ')||'none'}.`);
// Check whether the baseline records a matching Persona on point-based rank days.
const {provisionalPreparation}=await import('../src/provisionalPreparation.ts');
const noMatchingNeeded=new Set(['Fool','Star','Judgement','Hermit','Empress','Death']);
const matchingExempt=new Set(['2011-05-01:Aeon:2','2011-08-05:Devil:8','2011-09-21:Devil:10']);
const needsReview=[];
for(const event of entries){if(event.date<='2011-04-20'||event.targetRank<=1||matchingExempt.has(`${event.date}:${event.arcana}:${event.targetRank}`)||noMatchingNeeded.has(event.arcana)||(event.arcana==='Jester'&&event.targetRank>6))continue;
 const prep=(provisionalPreparation[event.date]??[]).find(t=>t.text.startsWith('Baseline calls for matching Persona Arcana:'));
 const named=prep?.text.replace('Baseline calls for matching Persona Arcana: ','').replace(/\.$/,'').split(',').map(x=>x.trim())??[];
 if(!named.includes(event.arcana))needsReview.push(`${event.date} ${event.arcana} ${event.targetRank}`)
}
console.log(`Point-based rank days without matching-Arcana preparation recorded (${needsReview.length}): ${needsReview.join('; ')||'none'}. This is a review signal, not proof of an error.`);
// Compare explicit baseline checkpoints with selected documented unlock gates.
// These are conditional on the player actually attaining the source's stat gains.
const {provisionalStats}=await import('../src/provisionalStats.ts');
const checkpoints=[];for(const [date,tasks] of Object.entries(provisionalStats))for(const t of tasks)if(t.expectedStat&&t.expectedStatRank)checkpoints.push({date,stat:t.expectedStat,rank:t.expectedStatRank});
const gates=[{arcana:'Empress',rank:1,stats:{Knowledge:3}},{arcana:'Moon',rank:1,stats:{Courage:3},link:{arcana:'Strength',rank:4}},{arcana:'Hanged Man',rank:1,stats:{Understanding:3}},{arcana:'Devil',rank:1,stats:{Diligence:3}},{arcana:'Death',rank:1,link:{arcana:'Devil',rank:4}},{arcana:'Tower',rank:1,stats:{Understanding:5}},{arcana:'Fortune',rank:1,stats:{Knowledge:5,Courage:5}},{arcana:'Aeon',rank:5,earliest:'2011-07-24'}];
const gateProblems=[];for(const gate of gates){const event=entries.find(e=>e.arcana===gate.arcana&&e.targetRank===gate.rank);if(!event){gateProblems.push(`${gate.arcana} ${gate.rank}: missing`);continue}
 for(const [stat,needed] of Object.entries(gate.stats??{})){const have=Math.max(1,...checkpoints.filter(c=>c.stat===stat&&c.date<event.date).map(c=>c.rank));if(have<needed)gateProblems.push(`${event.date} ${gate.arcana} ${gate.rank}: ${stat} expected ${have}, needs ${needed}`)}
 if(gate.link){const have=Math.max(0,...entries.filter(e=>e.arcana===gate.link.arcana&&e.date<event.date).map(e=>e.targetRank));if(have<gate.link.rank)gateProblems.push(`${event.date} ${gate.arcana} ${gate.rank}: ${gate.link.arcana} expected ${have}, needs ${gate.link.rank}`)}
 if(gate.earliest&&event.date<gate.earliest)gateProblems.push(`${event.date} ${gate.arcana} ${gate.rank}: before ${gate.earliest}`)
}
console.log(`Selected unlock-gate checks (${gates.length}): ${gateProblems.join('; ')||'no source-checkpoint contradictions detected'}. Actual stat gains and other gates remain unverified.`);
// Only activities confidently classified as time-consuming are compared; unclassified
// steps and conditional branches may still conflict and need independent verification.
const {isKnownTimeActivity,taskSlot}=await import('../src/checklistSlots.ts');
const slots=new Map();for(const route of [provisionalRoute,provisionalExtras,provisionalEvents])for(const [date,tasks] of Object.entries(route))for(const task of tasks){const slot=taskSlot(task);if(!slot||!isKnownTimeActivity(task))continue;const key=`${date}:${slot}`;slots.set(key,[...(slots.get(key)??[]),task.id])}
const overlaps=[...slots].filter(([,ids])=>ids.length>1).map(([key,ids])=>`${key} (${ids.join(', ')})`);
console.log(`Classified baseline time-slot overlaps: ${overlaps.join('; ')||'none detected'}. Free/unclassified tasks and actual game availability were not validated.`);
