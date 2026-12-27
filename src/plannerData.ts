import {answers} from './answers';
export type PlannerTask={id:string; period:string; text:string; character?:string; arcana?:string; rank?:number};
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
 '2011-04-20':[{id:'books',period:'After school',text:'Check the bookstore for newly available books.'},{id:'magician',period:'After school',text:'Spend time with Yosuke at school; carry a Magician Persona.',character:'yosuke',arcana:'Magician',rank:2},{id:'read',period:'Evening',text:'Read the first chapter of The Lovely Man.'}]
};
export function tasksForDate(date:string):PlannerTask[]{const school=answers.filter(a=>a.date===date.slice(5)&&a.kind!=='homework').map((a,i)=>({id:`answer-${a.kind}-${a.order??i}`,period:a.kind==='exam'?'Exam':'Class',text:`${a.topic}: ${a.answer}`}));return [...school,...(opening[date]??[])];}
export const startDate='2011-04-11'; export const endDate='2012-03-20';
export function shiftDate(date:string,days:number){const d=new Date(`${date}T12:00:00Z`);d.setUTCDate(d.getUTCDate()+days);return d.toISOString().slice(0,10)}
