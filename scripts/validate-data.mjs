import {characters, arcanas} from '../src/data.ts';
import {answers,deadlineItems} from '../src/answers.ts';
import {rankGuides} from '../src/rankGuides.ts';
import {availability} from '../src/availability.ts';
const errors=[];
const ids=new Set();for(const c of characters){if(ids.has(c.id))errors.push(`Duplicate character: ${c.id}`);ids.add(c.id);if(!c.name||!c.arcana||!URL.canParse(c.source)||!c.source.startsWith('https://'))errors.push(`Invalid profile: ${c.id}`)}
const uniqueDates=new Set();for(const a of answers){const [month,day]=a.date.split('-').map(Number);const parsed=new Date(Date.UTC(2024,month-1,day));if(!/^\d{2}-\d{2}$/.test(a.date)||parsed.getUTCMonth()+1!==month||parsed.getUTCDate()!==day)errors.push(`Invalid date: ${a.date}`);if(!a.answer||!a.topic||!['school','exam'].includes(a.kind))errors.push(`Invalid answer: ${a.date}`);const key=`${a.kind}/${a.date}/${a.order??0}`;if(uniqueDates.has(key))errors.push(`Duplicate answer: ${key}`);uniqueDates.add(key)}
for(const [id,ranks] of Object.entries(rankGuides)){if(!ids.has(id))errors.push(`Unknown rank profile: ${id}`);for(const [rank,guide] of Object.entries(ranks)){if(!Number.isInteger(Number(rank))||Number(rank)<1||Number(rank)>10||!guide.summary||!guide.choices.length)errors.push(`Invalid guide: ${id}/${rank}`)}}
for(const id of Object.keys(availability))if(!ids.has(id))errors.push(`Unknown availability profile: ${id}`);
for(const d of deadlineItems)if(!arcanas.includes(d.arcana)||d.target<1||d.target>10)errors.push(`Invalid deadline: ${d.title}`);
const rankCount=Object.values(rankGuides).reduce((n,r)=>n+Object.keys(r).length,0);const classCount=answers.filter(a=>a.kind==='school').length;const examCount=answers.filter(a=>a.kind==='exam').length;
console.log(`Directory: ${characters.length} cards, ${arcanas.length} Arcana`);console.log(`Location and availability summaries: ${Object.keys(availability).length}/${characters.length} cards`);console.log(`Rank summaries: ${rankCount} transitions across ${Object.keys(rankGuides).length} cards`);console.log(`Answers: ${classCount} classroom, ${examCount} exam entries (includes Knowledge-scored days)`);console.log(`Deadline entries: ${deadlineItems.length}`);console.log('Complete rank, question-date, deadline and image coverage is not yet verified.');
if(errors.length){for(const error of errors)console.error(error);process.exitCode=1}
