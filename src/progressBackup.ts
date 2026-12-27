const keys=['planner','adaptive'] as const;
type BackupKey=typeof keys[number];
type ExtraBackup=Partial<Record<BackupKey,unknown>>;
const record=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==='object'&&!Array.isArray(v);
const stringMap=(v:unknown)=>record(v)&&Object.values(v).every(x=>typeof x==='string');
/** Extra local planner state is included in the same export, without touching old backups. */
export function readPlannerBackup():ExtraBackup{const backup:ExtraBackup={};for(const key of keys){try{const raw=localStorage.getItem(`p4g.v1.${key}`);if(raw)backup[key]=JSON.parse(raw)}catch{/* Leave invalid local data untouched. */}}return backup}
export function validPlannerBackup(v:unknown):v is ExtraBackup{
 if(!record(v))return false;
 if(v.planner!==undefined){const p=v.planner;if(!record(p)||typeof p.date!=='string'||!record(p.tasks)||!Object.values(p.tasks).every(x=>x==='done'||x==='skipped')||!stringMap(p.notes))return false}
 if(v.adaptive!==undefined){const p=v.adaptive;if(!record(p)||!['day','evening'].includes(String(p.slot))||!['unknown','clear','rain'].includes(String(p.weather))||!Array.isArray(p.unavailable)||!p.unavailable.every(x=>typeof x==='string')||!stringMap(p.locks)||(p.confirmations!==undefined&&(!record(p.confirmations)||!Object.values(p.confirmations).every(x=>x==='available'||x==='unavailable'))))return false}
 return Object.keys(v).every(k=>keys.includes(k as BackupKey));
}
export function restorePlannerBackup(v:ExtraBackup){for(const key of keys)if(v[key]!==undefined)localStorage.setItem(`p4g.v1.${key}`,JSON.stringify(v[key]))}
