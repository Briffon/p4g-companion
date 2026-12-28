/** Player-entered facts. Missing values mean unknown, not false. */
export type GameState={
 slot?:'day'|'evening'; weather?:'unknown'|'clear'|'rain';
 readiness?:Record<string,'unknown'|'ready'|'not-ready'>;
 personaArcana?:string[]; inventoryKnown?:boolean; personas?:string[];
 dungeons?:Record<string,'unknown'|'not-started'|'active'|'complete'>;
 quests?:Record<string,'active'|'complete'>;
 jobs?:string[]; clubs?:string[]; decisions?:Record<string,string>;
 items?:string[]; level?:number; money?:number;
 books?:Record<string,{chaptersRead:number;totalChapters?:number}>;
 legacyMigrated?:boolean;
};
const record=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==='object'&&!Array.isArray(v);
const strings=(v:unknown)=>Array.isArray(v)&&v.length<=500&&v.every(x=>typeof x==='string'&&x.length<=200);
const stringMap=(v:unknown,allowed?:string[])=>record(v)&&Object.entries(v).length<=500&&Object.entries(v).every(([k,x])=>k.length<=200&&typeof x==='string'&&x.length<=200&&(!allowed||allowed.includes(x)));
/** Reject malformed imports atomically. */
export function validGameState(v:unknown):v is GameState{
 if(!record(v))return false;
 const validNumber=(x:unknown,min:number,max:number)=>Number.isInteger(x)&&Number(x)>=min&&Number(x)<=max;
 return (v.slot===undefined||v.slot==='day'||v.slot==='evening')&&
 (v.weather===undefined||['unknown','clear','rain'].includes(String(v.weather)))&&
 (v.readiness===undefined||stringMap(v.readiness,['unknown','ready','not-ready']))&&
 (v.dungeons===undefined||stringMap(v.dungeons,['unknown','not-started','active','complete']))&&
 (v.quests===undefined||stringMap(v.quests,['active','complete']))&&
 (v.decisions===undefined||stringMap(v.decisions))&&
 (v.books===undefined||(record(v.books)&&Object.entries(v.books).length<=500&&Object.entries(v.books).every(([name,entry])=>name.length>0&&name.length<=200&&record(entry)&&validNumber(entry.chaptersRead,0,999)&&(entry.totalChapters===undefined||(validNumber(entry.totalChapters,1,999)&&Number(entry.chaptersRead)<=Number(entry.totalChapters))))))&&
 ['personaArcana','personas','jobs','clubs','items'].every(k=>v[k]===undefined||strings(v[k]))&&
 (v.inventoryKnown===undefined||typeof v.inventoryKnown==='boolean')&&(v.legacyMigrated===undefined||typeof v.legacyMigrated==='boolean')&&
 (v.level===undefined||validNumber(v.level,1,99))&&(v.money===undefined||validNumber(v.money,0,999999999));
}
