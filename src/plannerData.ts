import {answers} from './answers';
import {provisionalRoute} from './provisionalRoute';
import {provisionalExtras} from './provisionalExtras';
import {provisionalEvents} from './provisionalEvents';
import {provisionalPreparation} from './provisionalPreparation';
import {provisionalAhead} from './provisionalAhead';
import {provisionalStats} from './provisionalStats';
import {provisionalFoxPrep} from './provisionalFoxPrep';
export type PlannerTask={id:string; period:string; text:string; character?:string; arcana?:string; rank?:number; targetRank?:number; bulkRanks?:boolean; reviewWarning?:string; expectedStat?:string; expectedStatRank?:number; provisional?:boolean};
export const plannerSource='https://steamcommunity.com/sharedfiles/filedetails?id=2314361996';
// Initial verified milestones only; missing days are explicitly unverified, not empty recommendations.
const opening:Record<string,PlannerTask[]>={
 '2011-04-11':[{id:'intro',period:'Story',text:'Begin the new game and follow the opening events.'}],
 '2011-04-12':[{id:'courage',period:'Morning',text:'Stand up to the teacher for a Courage increase.'}],
 '2011-04-14':[{id:'concern',period:'After school',text:'Ask if your friends are okay for an Understanding increase.'}],
 '2011-04-15':[{id:'concern',period:'After school',text:'Express concern for Chie for an Understanding increase.'}],
 '2011-04-16':[{id:'magician',period:'Story',text:'Magician begins automatically.',character:'yosuke',arcana:'Magician',rank:1}],
 '2011-04-17':[{id:'fool',period:'Daytime',text:'Complete the story dungeon visit; Fool begins automatically.',character:'team',arcana:'Fool',rank:1},{id:'personas',period:'Dungeon',text:'The baseline guide recommends obtaining Pixie (Magician) and Sandman (Strength) from Shuffle Time.'}],
 '2011-04-18':[{id:'chariot',period:'Story',text:'Chariot begins automatically.',character:'chie',arcana:'Chariot',rank:1},{id:'aeon',period:'After school',text:'Visit the Velvet Room and listen to Marie’s request to begin Aeon.',character:'marie',arcana:'Aeon',rank:1},{id:'study',period:'Evening',text:'Study at home to improve Knowledge.'}],
 '2011-04-19':[{id:'strength',period:'After school',text:'Ask about clubs in the staff room and join a sports club to begin Strength.',arcana:'Strength',rank:1},{id:'study',period:'Evening',text:'Study at home to improve Knowledge.'}],
 '2011-04-21':[{id:'castle',period:'After school',text:'Baseline recommends completing the first rescue dungeon in one visit. Review the linked guide for preparation and the deadline.',provisional:true}],
 '2011-04-20':[{id:'books',period:'After school',text:'Check the bookstore for newly available books.'},{id:'magician',period:'After school',text:'Spend time with Yosuke at school; carry a Magician Persona.',character:'yosuke',arcana:'Magician',rank:2},{id:'read',period:'Evening',text:'Read the first chapter of The Lovely Man.'}]
};
// Deadlines are independent of the proposed run sequence; dates can be reached only on eligible story routes.
const dungeonDeadlines:Record<string,string>={
 '2011-04-29':'Confirm the first rescue dungeon is complete by today.',
 '2011-06-04':'Confirm the second rescue dungeon is complete by today.',
 '2011-07-09':'Confirm the third rescue dungeon is complete by today.',
 '2011-08-12':'Confirm the fourth rescue dungeon is complete by today.',
 '2011-10-05':'Confirm the fifth rescue dungeon is complete by today.',
 '2011-11-20':'Confirm the November rescue dungeon is complete by today.',
 '2011-12-24':'On an eligible route, complete the December story dungeon by today; doing it early advances the calendar and can end Marie’s availability.'
};
export function tasksForDate(date:string):PlannerTask[]{const school=answers.filter(a=>a.date===date.slice(5)).map((a,i)=>({id:`answer-${a.kind}-${a.order??i}`,period:a.kind==='exam'?'Exam':a.kind==='homework'?'Evening':'Class',text:`${a.kind==='homework'?'Optional homework, if you agreed to help: ':''}${a.topic}: ${a.answer}`}));const deadline=dungeonDeadlines[date];return [...school,...(deadline?[{id:"dungeon-deadline",period:"Deadline",text:deadline}]:[]),...(opening[date]??[]),...(provisionalRoute[date]??[]),...(provisionalExtras[date]??[]),...(provisionalEvents[date]??[]),...(provisionalPreparation[date]??[]),...(provisionalAhead[date]??[]),...(provisionalStats[date]??[]),...(provisionalFoxPrep[date]??[])];}
export const startDate='2011-04-11'; export const endDate='2012-03-20';
export function shiftDate(date:string,days:number){const d=new Date(`${date}T12:00:00Z`);d.setUTCDate(d.getUTCDate()+days);return d.toISOString().slice(0,10)}
