import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { validGameState } from './gameState';
import { arcanas, statNames } from './data';
import { validPlannerBackup } from './progressBackup';
import {refreshStoredStates,storedStatesAreDurable} from './storage';

export const syncKeys = ['progress', 'planner', 'adaptive'] as const;
export type SyncKey = typeof syncKeys[number];
export type SaveSnapshot = Record<SyncKey, string | null>;
export type RemoteSave = { version:number; payload:SaveSnapshot; updated_at:string };
export interface SaveBackend { read():Promise<RemoteSave|null>; write(expectedVersion:number|null, payload:SaveSnapshot):Promise<RemoteSave|null> }
export interface SaveStore { read():SaveSnapshot; baseline():SaveSnapshot|null; setBaseline(value:SaveSnapshot):void; apply(value:SaveSnapshot):void; canApply?():boolean; ownerMatches?():boolean; claimOwner?():void }
export type SyncResult = {kind:'synced'; at:string; applied?:boolean}|{kind:'conflict'; local:SaveSnapshot; remote:RemoteSave}|{kind:'retry'}|{kind:'deferred'}|{kind:'account-conflict'};
const same = (a:SaveSnapshot,b:SaveSnapshot) => syncKeys.every(k => a[k] === b[k]);
const isRecord = (v:unknown):v is Record<string,unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
export function validSnapshot(value:unknown):value is SaveSnapshot {
 if(!isRecord(value) || Object.keys(value).sort().join(',') !== [...syncKeys].sort().join(',')) return false;
 try {
  for(const key of syncKeys) if(value[key] !== null && typeof value[key] !== 'string') return false;
  if(value.progress !== null){const p=JSON.parse(value.progress as string); if(!isRecord(p)||!Array.isArray(p.favorites)||!p.favorites.every((x:unknown)=>typeof x==='string')||!isRecord(p.notes)||!Object.values(p.notes).every(x=>typeof x==='string')||(p.game!==undefined&&!validGameState(p.game))||(p.ranks!==undefined&&(!isRecord(p.ranks)||!Object.entries(p.ranks).every(([k,v])=>arcanas.includes(k)&&Number.isInteger(v)&&Number(v)>=0&&Number(v)<=10)))||(p.stats!==undefined&&(!isRecord(p.stats)||!Object.entries(p.stats).every(([k,v])=>statNames.includes(k as typeof statNames[number])&&Number.isInteger(v)&&Number(v)>=1&&Number(v)<=5)))||(p.date!==undefined&&(typeof p.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(p.date)||Number.isNaN(Date.parse(p.date))||new Date(p.date).toISOString().slice(0,10)!==p.date)))return false;}
  const extra:Record<string,unknown>={}; for(const k of ['planner','adaptive'] as const) if(value[k]!==null)extra[k]=JSON.parse(value[k] as string);
  return validPlannerBackup(extra);
 } catch {return false}
}
/** Treat only the application's empty initial save as blank; any recorded data requires a choice. */
export function isEmptySnapshot(s:SaveSnapshot):boolean {
 if(s.planner !== null || s.adaptive !== null) return false;
 if(s.progress===null)return true;
 try {const p=JSON.parse(s.progress);return isRecord(p)&&Object.keys(p).every(k=>['favorites','notes','date','ranks','stats','game'].includes(k))&&Array.isArray(p.favorites)&&p.favorites.length===0&&isRecord(p.notes)&&Object.keys(p.notes).length===0&&!p.date&&(!p.ranks||!Object.keys(p.ranks).length)&&(!p.stats||!Object.keys(p.stats).length)&&(!p.game||Object.keys(p.game).every(k=>k==='legacyMigrated'));} catch{return false}
}
async function withSyncLock<T>(action:()=>Promise<T>):Promise<T|{kind:'retry'}> {
 if(typeof window==='undefined')return action();
 if(!navigator.locks)throw Error('This browser cannot coordinate cloud sync across tabs. Use a current browser with Web Locks support.');
 return navigator.locks.request('p4g-cloud-sync',{ifAvailable:true},lock=>lock?action():{kind:'retry'});
}
export class CloudSync {
 private running=false;
 constructor(private backend:SaveBackend,private store:SaveStore) {}
 async allowAccount(isCurrent:()=>boolean=()=>true){const result=await withSyncLock(async()=>{if(!isCurrent())return false;this.store.claimOwner?.();return true});if(result!==true)throw Error('Account changed or another tab is synchronizing; try again.');}
 async sync(isCurrent:()=>boolean=()=>true):Promise<SyncResult>{return withSyncLock(()=>this.runSync(isCurrent))}
 private async runSync(isCurrent:()=>boolean):Promise<SyncResult> {
  if(this.running)return {kind:'retry'}; this.running=true;
  try {
   if(this.store.ownerMatches && !this.store.ownerMatches())return {kind:'account-conflict'};
   const local=this.store.read(); if(!validSnapshot(local))throw Error('Local progress could not be validated. Export a backup before resolving it.');
   const base=this.store.baseline(); if(base && !validSnapshot(base))throw Error('The local sync checkpoint is invalid.');
   const remote=await this.backend.read(); if(remote&&!validSnapshot(remote.payload))throw Error('Cloud progress could not be validated; local data was not changed.');
   if(!isCurrent()||!same(local,this.store.read()))return {kind:'retry'};
   if(this.store.ownerMatches && !this.store.ownerMatches())return {kind:'account-conflict'};
   if(remote===null){if(base)return {kind:'retry'};const saved=await this.backend.write(null,local);if(!saved||!isCurrent())return {kind:'retry'};this.store.claimOwner?.();this.store.setBaseline(local);return {kind:'synced',at:saved.updated_at};}
   if(same(local,remote.payload)){this.store.claimOwner?.();this.store.setBaseline(local);return {kind:'synced',at:remote.updated_at};}
   // A pristine device or an unchanged checkpoint can accept incoming data only
   // when the coordinated store has no pending/invalid text drafts.
   if((base && same(local,base))||(!base && isEmptySnapshot(local))){
    if(!this.store.canApply?.())return {kind:'deferred'};
    if(!same(local,this.store.read()))return {kind:'retry'};
    this.store.apply(remote.payload);this.store.claimOwner?.();this.store.setBaseline(remote.payload);return {kind:'synced',at:remote.updated_at,applied:true};
   }
   if(!base)return {kind:'conflict',local,remote};
   if(!same(remote.payload,base))return {kind:'conflict',local,remote};
   const saved=await this.backend.write(remote.version,local);if(!saved)return {kind:'retry'};
   if(!isCurrent())return {kind:'retry'};this.store.claimOwner?.();this.store.setBaseline(local);return {kind:'synced',at:saved.updated_at};
  } finally {this.running=false}
 }
 /** Choice is conditional on both versions still matching; never write a stale conflict. */
 async resolve(choice:'local'|'cloud', conflict:Extract<SyncResult,{kind:'conflict'}>, isCurrent:()=>boolean=()=>true):Promise<SyncResult>{return withSyncLock(()=>this.runResolve(choice,conflict,isCurrent))}
 private async runResolve(choice:'local'|'cloud', conflict:Extract<SyncResult,{kind:'conflict'}>, isCurrent:()=>boolean):Promise<SyncResult> {
  if(this.running)return {kind:'retry'};this.running=true;
  try {
   if(this.store.ownerMatches && !this.store.ownerMatches())return {kind:'account-conflict'};
   const remote=await this.backend.read();const local=this.store.read();
   if(!isCurrent()||!remote||remote.version!==conflict.remote.version||!same(local,conflict.local)||!same(remote.payload,conflict.remote.payload))return {kind:'retry'};
   if(choice==='cloud'){if(!this.store.canApply?.())return {kind:'deferred'};this.store.apply(remote.payload);this.store.claimOwner?.();this.store.setBaseline(remote.payload);return {kind:'synced',at:remote.updated_at,applied:true};}
   const saved=await this.backend.write(remote.version,local);if(!saved||!isCurrent())return {kind:'retry'};this.store.claimOwner?.();this.store.setBaseline(local);return {kind:'synced',at:saved.updated_at};
  }finally{this.running=false}
 }
}
export function browserStore(scope:string):SaveStore {
 const checkpoint=`p4g.cloud.checkpoint.${scope}`;
 return {
  ownerMatches:()=>{const owner=localStorage.getItem('p4g.cloud.owner');return owner===null||owner===scope},
  claimOwner:()=>localStorage.setItem('p4g.cloud.owner',scope),
  read:()=>{refreshStoredStates();if(!storedStatesAreDurable())throw Error('A device edit could not be saved. Resolve local storage before syncing.');return Object.fromEntries(syncKeys.map(k=>[k,localStorage.getItem(`p4g.v1.${k}`)])) as SaveSnapshot},
  canApply:()=>{if(!storedStatesAreDurable())return false;if(localStorage.getItem('p4g.v1.game-state-drafts')!==null)return false;if(typeof document==='undefined')return true;if(document.documentElement.dataset.p4gEditorDirty==='true')return false;const active=document.activeElement;return !(active instanceof HTMLElement && (active.isContentEditable||active.matches('textarea,input,select')))},
  baseline:()=>{const v=localStorage.getItem(checkpoint);if(!v)return null;try{return JSON.parse(v)}catch{throw Error('The local sync checkpoint is unreadable.')}},
  setBaseline:v=>localStorage.setItem(checkpoint,JSON.stringify(v)),
  apply:v=>{
   const old=Object.fromEntries(syncKeys.map(k=>[k,localStorage.getItem(`p4g.v1.${k}`)])) as SaveSnapshot;
   // A durable recovery copy must exist before changing any progress key.
   localStorage.setItem('p4g.cloud.previous-local',JSON.stringify({savedAt:new Date().toISOString(),data:old}));
   try {for(const k of syncKeys){if(v[k]===null)localStorage.removeItem(`p4g.v1.${k}`);else localStorage.setItem(`p4g.v1.${k}`,v[k]!)}}
   catch(error){
    // Web Storage has no multi-key transaction. Best-effort rollback; the recovery
    // snapshot stays available even if quota/security errors also prevent rollback.
    let rollbackFailed=false;
    for(const k of syncKeys)try{if(old[k]===null)localStorage.removeItem(`p4g.v1.${k}`);else localStorage.setItem(`p4g.v1.${k}`,old[k]!)}catch{rollbackFailed=true}
    refreshStoredStates();
    throw new Error(rollbackFailed?'Cloud save could not be applied and automatic rollback was incomplete. A recovery snapshot is stored on this device.':'Cloud save could not be applied; the device save was restored.',{cause:error});
   }
   refreshStoredStates();
  },
 };
}
export function makeSupabase(url:string,key:string):SupabaseClient {
 const parsed=new URL(url);if(parsed.protocol!=='https:'||!parsed.hostname.endsWith('.supabase.co')||parsed.username||parsed.password||parsed.pathname!=='/'||parsed.search||parsed.hash)throw Error('Enter your HTTPS Supabase project URL.');
 if(!key || key.startsWith('sb_secret_'))throw Error('Use the public publishable/anon key, never a secret key.');
 try{const part=key.split('.')[1];if(part&&JSON.parse(atob(part.replace(/-/g,'+').replace(/_/g,'/'))).role==='service_role')throw Error('Use the public key, never the service-role key.')}catch(e){if(e instanceof Error&&e.message.includes('service-role'))throw e}
 return createClient(parsed.origin,key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
}
export function supabaseBackend(client:SupabaseClient,userId:string):SaveBackend {
 return {
  async read(){const {data,error}=await client.from('p4g_saves').select('version,payload,updated_at').eq('user_id',userId).maybeSingle();if(error)throw error;return data as RemoteSave|null},
  async write(expectedVersion,payload){const {data,error}=await client.rpc('save_p4g_progress',{expected_version:expectedVersion,new_payload:payload});if(error)throw error;return (data?.[0]??null) as RemoteSave|null},
 };
}
