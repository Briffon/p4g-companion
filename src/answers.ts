export type Answer = {date:string; kind:'school'|'exam'; topic:string; answer:string; order?:number};
// A small cross-checked sample; coverage is deliberately not represented as complete.
export const answers:Answer[] = [
 {date:'04-14',kind:'school',topic:'Year before 1 AD',answer:'1 BC'},
 {date:'04-18',kind:'school',topic:'Origin of alphabet',answer:'Beta'},
 {date:'04-20',kind:'school',topic:'Classroom question',answer:'Three'},
 {date:'04-23',kind:'school',topic:'Economic bubble',answer:'Tulip mania'},
 {date:'04-25',kind:'school',topic:'Muscle growth after exercise',answer:'Overcompensation'},
 {date:'04-26',kind:'school',topic:'Types of numbers',answer:'Marriage numbers'},
 {date:'04-30',kind:'school',topic:'Largest canyon in the solar system',answer:'Valles Marineris'},
 {date:'05-09',kind:'exam',order:1,topic:'Muscle growth after exercise',answer:'Overcompensation'},
 {date:'05-09',kind:'exam',order:2,topic:'Year before 1 AD',answer:'1 BC'},
 {date:'05-10',kind:'exam',order:1,topic:'Types of numbers',answer:'Marriage numbers'},
 {date:'05-10',kind:'exam',order:2,topic:'Translation of a phrase',answer:'Soseki Natsume'},
 {date:'05-11',kind:'exam',order:1,topic:'Freedom and laws',answer:'Pythagoras'},
 {date:'05-11',kind:'exam',order:2,topic:'Highest mountain in the solar system',answer:'Olympus Mons'},
];
export const deadlineItems=[{date:'11-01',arcana:'Jester',target:6,title:'Jester',description:'Reach rank 6 by November 1; later progression depends on story choices.'},{date:'12-21',arcana:'Aeon',target:10,title:'Marie (Aeon)',description:'Recommended target: finish rank 10 by December 21. Story progression can end availability earlier; check the guide.'}];
