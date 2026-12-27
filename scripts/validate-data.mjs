import {characters, arcanas, statNames} from '../src/data.ts';
import {answers,deadlineItems} from '../src/answers.ts';
import {automaticLinks,automaticMilestones,rankGuides} from '../src/rankGuides.ts';
import {availability} from '../src/availability.ts';
const errors=[];
const ids=new Set();for(const c of characters){if(ids.has(c.id))errors.push(`Duplicate character: ${c.id}`);ids.add(c.id);if(!c.name||!c.arcana||!URL.canParse(c.source)||!c.source.startsWith('https://'))errors.push(`Invalid profile: ${c.id}`)}
const uniqueDates=new Set();for(const a of answers){const [month,day]=a.date.split('-').map(Number);const parsed=new Date(Date.UTC(2024,month-1,day));if(!/^\d{2}-\d{2}$/.test(a.date)||parsed.getUTCMonth()+1!==month||parsed.getUTCDate()!==day)errors.push(`Invalid date: ${a.date}`);if(!a.answer||!a.topic||!['school','exam','homework'].includes(a.kind))errors.push(`Invalid answer: ${a.date}`);const key=`${a.kind}/${a.date}/${a.order??0}`;if(uniqueDates.has(key))errors.push(`Duplicate answer: ${key}`);uniqueDates.add(key)}
for(const [id,ranks] of Object.entries(rankGuides)){if(!ids.has(id))errors.push(`Unknown rank profile: ${id}`);for(const [rank,guide] of Object.entries(ranks)){if(!Number.isInteger(Number(rank))||Number(rank)<1||Number(rank)>10||!guide.summary||!Array.isArray(guide.choices))errors.push(`Invalid guide: ${id}/${rank}`)}}
for(const id of Object.keys(availability))if(!ids.has(id))errors.push(`Unknown availability profile: ${id}`);
for(const d of deadlineItems)if(!arcanas.includes(d.arcana)||d.target<1||d.target>10||('minimumRank' in d&&(!Number.isInteger(d.minimumRank)||d.minimumRank<0||d.minimumRank>=d.target)))errors.push(`Invalid deadline: ${d.title}`);
const rankCount=Object.values(rankGuides).reduce((n,r)=>n+Object.keys(r).length,0);const classCount=answers.filter(a=>a.kind==='school').length;const examCount=answers.filter(a=>a.kind==='exam').length;
console.log(`Directory: ${characters.length} cards, ${arcanas.length} Arcana`);console.log(`Location and availability summaries: ${Object.keys(availability).length}/${characters.length} cards`);console.log(`Rank summaries: ${rankCount} rank entries across ${Object.keys(rankGuides).length} cards`);console.log(`Answers: ${classCount} classroom, ${examCount} exam entries (includes Knowledge-scored days)`);console.log(`Optional homework answers: ${answers.filter(a=>a.kind==='homework').length}`);console.log(`Deadline entries: ${deadlineItems.length}`);console.log('Complete rank, deadline and image coverage is not yet verified.');
if(errors.length){for(const error of errors)console.error(error);process.exitCode=1}
// Expected question dates and exam slots are maintained separately from answer content.
// These baselines are based on the Golden-specific sources listed in DATA_COVERAGE.md.
const expectedSchool='04-14 04-18 04-20 04-23 04-25 04-26 04-30 05-07 05-26 06-08 06-13 06-15 06-20 06-27 06-30 07-04 07-07 07-13 07-14 07-15 07-16 09-01 09-05 09-17 09-20 09-28 10-04 10-05 10-08 10-11 10-12 10-13 11-01 11-04 11-07 11-11 11-17 11-22 11-24 11-25 11-26 12-09 12-10 12-17 12-21 01-10 01-14 01-19 01-25 01-30 02-01'.split(' ');
const expectedExamDates='05-09 05-10 05-11 07-19 07-20 07-21 07-22 10-14 10-15 10-17 10-18 10-19 11-28 11-29 11-30 12-01 12-02 02-06 02-07 02-08 02-09'.split(' ');
const missingSchool=expectedSchool.filter(date=>!answers.some(a=>a.kind==='school'&&a.date===date));
const missingExam=expectedExamDates.flatMap(date=>[1,2].filter(order=>!answers.some(a=>a.kind==='exam'&&a.date===date&&a.order===order)).map(order=>`${date}#${order}`));
console.log(`Classroom date coverage: ${expectedSchool.length-missingSchool.length}/${expectedSchool.length}; missing: ${missingSchool.join(', ')||'none'}`);
console.log(`Written exam slot coverage: ${expectedExamDates.length*2-missingExam.length}/${expectedExamDates.length*2}; missing: ${missingExam.join(', ')||'none'}`);

const expectedKnowledge='05-12 07-23 10-20 12-03 02-10'.split(' ');
const missingKnowledge=expectedKnowledge.filter(date=>!answers.some(a=>a.kind==='exam'&&a.date===date&&!a.order&&a.answer.includes('Knowledge')));
const extraSchool=answers.filter(a=>a.kind==='school'&&!expectedSchool.includes(a.date));
const extraExam=answers.filter(a=>a.kind==='exam'&&(a.order?!expectedExamDates.includes(a.date):!expectedKnowledge.includes(a.date)));
console.log(`Knowledge-scored exam day coverage: ${expectedKnowledge.length-missingKnowledge.length}/${expectedKnowledge.length}`);
if(missingSchool.length||missingExam.length||missingKnowledge.length||extraSchool.length||extraExam.length){console.error('School or exam date coverage does not match the documented baseline.');process.exitCode=1}

const incompleteProfiles=characters.filter(c=>!automaticLinks[c.id]&&Object.keys(rankGuides[c.id]??{}).length<10).map(c=>`${c.id} (${Object.keys(rankGuides[c.id]??{}).length}/10)`);
console.log(`Profiles with incomplete rank entries: ${incompleteProfiles.join(', ')||'none'}`);

const expectedHomework=['08-28','08-29'];
const missingHomework=expectedHomework.filter(date=>!answers.some(a=>a.kind==='homework'&&a.date===date));
const extraHomework=answers.filter(a=>a.kind==='homework'&&!expectedHomework.includes(a.date));
console.log(`Optional homework date coverage: ${expectedHomework.length-missingHomework.length}/${expectedHomework.length}`);
if(missingHomework.length||extraHomework.length){console.error('Optional homework coverage does not match the documented baseline.');process.exitCode=1}

for(const id of Object.keys(automaticLinks)){const entries=automaticMilestones[id];if(!ids.has(id)||!Array.isArray(entries)||entries.length!==10||entries.some(value=>typeof value!=='string'||!value.trim())){console.error(`Invalid automatic milestones: ${id}`);process.exitCode=1}}
for(const id of Object.keys(automaticMilestones))if(!automaticLinks[id]){console.error(`Unknown automatic milestones: ${id}`);process.exitCode=1}
console.log(`Automatic milestone coverage: ${Object.keys(automaticMilestones).length} profiles`);

// Structural route checks do not establish that the suggested itinerary is viable.
const {provisionalRoute}=await import('../src/provisionalRoute.ts');
const {provisionalExtras}=await import('../src/provisionalExtras.ts');
const {provisionalEvents}=await import('../src/provisionalEvents.ts');
const {provisionalPreparation}=await import('../src/provisionalPreparation.ts');
const {provisionalAhead}=await import('../src/provisionalAhead.ts');
const {provisionalStats}=await import('../src/provisionalStats.ts');
const {provisionalFoxPrep}=await import('../src/provisionalFoxPrep.ts');
const plannerMonths=new Set();let plannerCount=0;let plannerErrors=0;const plannerKeys=new Set();
for(const route of [provisionalRoute,provisionalExtras,provisionalEvents,provisionalPreparation,provisionalAhead,provisionalStats,provisionalFoxPrep])for(const [date,tasks] of Object.entries(route)){
 if(!/^20(?:11|12)-\d{2}-\d{2}$/.test(date)||date<'2011-04-11'||date>'2012-03-20'||!Array.isArray(tasks)){console.error(`Invalid planner date: ${date}`);plannerErrors++;continue}
 plannerMonths.add(date.slice(0,7));
 for(const t of tasks){const key=`${date}:${t.id}`;if(!t.id||!t.period||!t.text||t.provisional!==true||t.rank!==undefined||(t.targetRank!==undefined&&(!Number.isInteger(t.targetRank)||t.targetRank<1||t.targetRank>10||!t.arcana))||(t.expectedStat!==undefined&&(!statNames.includes(t.expectedStat)||!Number.isInteger(t.expectedStatRank)||t.expectedStatRank<1||t.expectedStatRank>5))||plannerKeys.has(key)||(t.arcana&&!arcanas.includes(t.arcana))||(t.character&&!ids.has(t.character))){console.error(`Invalid provisional task: ${key}`);plannerErrors++}plannerKeys.add(key);plannerCount++}
}
console.log(`Provisional route outline: ${plannerCount} tasks across ${plannerMonths.size} months; viability is not yet verified.`);
if(plannerMonths.size!==12||plannerErrors)process.exitCode=1;
