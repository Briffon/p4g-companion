import type {PlannerTask} from './plannerData';
import type {Slot} from './adaptiveScheduler';

/** A period label alone does not mean a task consumes time: many errands are free. */
export function taskSlot(task:PlannerTask):Slot|undefined{
 const period=task.period.toLowerCase();
 if(period==='evening')return 'evening';
 if(['after school','after class','daytime','afternoon'].includes(period))return 'day';
 return undefined;
}

/** Only classify unambiguous activities. Other tasks need explicit confirmation. */
export function isKnownTimeActivity(task:PlannerTask):boolean{
 const text=task.text;
 if(task.targetRank&&!task.bulkRanks&&task.arcana&&!['Fool','Star','Judgement','Empress'].includes(task.arcana)&&!(task.arcana==='Jester'&&task.targetRank>6))return true;
 if(/^Baseline activity: (?:read .+|study at home\.|eat at Aiya;|(?:Make Envelopes|Sealing Envelopes|Translator|Hospital Janitor|Tutoring|Day Care Assistant) job\.|spend time with .+)/i.test(text))return true;
 if(/^Fox request: (?:work on the model at home|finish working on the model at home)/i.test(text))return true;
 if(text==='Study at home to improve Knowledge.'||text==='Read the first chapter of The Lovely Man.')return true;
 if(/^(?:Ride the scooter around the neighborhood|Ride around the neighborhood a third time|Take a long-distance scooter ride|Take the third long-distance scooter trip)/i.test(text))return true;
 // Explicit completed dungeon outings and outings, not investigation errands or deadline reminders.
 if(/^(?:After the investigation, the baseline recommends completing the third rescue dungeon|Baseline: complete (?:the fourth rescue dungeon|the rescue dungeon for Naoto|the rescue dungeon for Marie)|The baseline recommends completing the November rescue dungeon|On an eligible route, the baseline completes the December dungeon|Optional quest preparation: visit the earlier dungeon|The baseline attends the summer festival)/i.test(text))return true;
 return false;
}

/** Per-task override: done reserves a slot, skipped marks a free action. */
export function reservesSlot(task:PlannerTask,override:'done'|'skipped'|undefined):boolean{
 return !!taskSlot(task)&&(override==='done'||(override===undefined&&isKnownTimeActivity(task)));
}
