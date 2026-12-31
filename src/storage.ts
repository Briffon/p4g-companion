import {useCallback,useEffect,useState,useSyncExternalStore} from 'react';
import type {Progress} from './data';
import {normalizeGameDate} from './gameDate';
import {validGameState,type GameState} from './gameState';

type Listener=()=>void;
type Entry<T>={key:string;value:T;fallback:T;listeners:Set<Listener>;raw:string|null;dirty:boolean;validate?:(v:unknown)=>v is T};
const entries=new Map<string,Entry<unknown>>();
const healthListeners=new Set<Listener>();
const notifyHealth=()=>{for(const fn of healthListeners)fn()};
const isRecord=(x:unknown):x is Record<string,unknown>=>!!x&&typeof x==='object'&&!Array.isArray(x);
const validProgress=(p:unknown):p is Progress=>isRecord(p)&&Array.isArray(p.favorites)&&p.favorites.every((x:unknown)=>typeof x==='string')&&isRecord(p.notes)&&Object.values(p.notes).every(x=>typeof x==='string')&&(p.game===undefined||validGameState(p.game))&&(p.ranks===undefined||isRecord(p.ranks))&&(p.stats===undefined||isRecord(p.stats))&&(p.date===undefined||typeof p.date==='string');
function getEntry<T>(key:string,fallback:T,validate?:(v:unknown)=>v is T):Entry<T>{
 const existing=entries.get(key);if(existing)return existing as Entry<T>;
 let raw:string|null=null,value=fallback;
 try{raw=localStorage.getItem(`p4g.v1.${key}`);if(raw!==null){const parsed:unknown=JSON.parse(raw);if(!validate||validate(parsed))value=parsed as T}}catch{/* Keep malformed data untouched until an explicit edit. */}
 const e:Entry<T>={key,value,fallback,raw,dirty:false,listeners:new Set(),validate};entries.set(key,e as Entry<unknown>);return e;
}
function emit(e:Entry<unknown>){for(const fn of e.listeners)fn()}
function readCurrent(e:Entry<unknown>){
 if(e.dirty)return;
 try{const raw=localStorage.getItem(`p4g.v1.${e.key}`);if(raw===e.raw)return;let value=e.fallback;if(raw!==null){const candidate:unknown=JSON.parse(raw);if(e.validate&&!e.validate(candidate))return;value=candidate}e.raw=raw;e.value=value;emit(e)}catch{/* Preserve current in-memory state if storage is unavailable. */}
}
/** Call after direct localStorage import/reset or after a cloud snapshot transaction. */
export function refreshStoredStates(){for(const e of entries.values())readCurrent(e)}
/** Never synchronize an in-memory change that could not be persisted. */
export function storedStatesAreDurable(){return [...entries.values()].every(e=>!e.dirty)}
export function useStorageHealth(){return useSyncExternalStore(fn=>{healthListeners.add(fn);return()=>{healthListeners.delete(fn)}},storedStatesAreDurable,()=>true)}
/** Retry only if the persisted value has not changed since the failed write. */
export function retryPendingWrites(){for(const entry of entries.values()){if(!entry.dirty)continue;try{const key=`p4g.v1.${entry.key}`;if(localStorage.getItem(key)!==entry.raw)continue;const raw=JSON.stringify(entry.value);localStorage.setItem(key,raw);entry.raw=raw;entry.dirty=false;emit(entry)}catch{/* Keep the in-memory edit and report the failure. */}}notifyHealth();return storedStatesAreDurable()}
function setEntry<T>(entry:Entry<T>,update:React.SetStateAction<T>){
 // Read the latest committed value before applying functional updates from another tab.
 readCurrent(entry as Entry<unknown>);
 const next=typeof update==='function'?(update as (value:T)=>T)(entry.value):update;
 if(Object.is(next,entry.value))return;
 let raw:string;try{const key=`p4g.v1.${entry.key}`;if(entry.dirty&&localStorage.getItem(key)!==entry.raw)throw Error('Stored value changed after a failed write');raw=JSON.stringify(next);localStorage.setItem(key,raw);entry.raw=raw;entry.dirty=false}catch{entry.dirty=true}
 entry.value=next;emit(entry as Entry<unknown>);notifyHealth();window.dispatchEvent(new Event('p4g-local-change'));
}
let storageListenerInstalled=false;
function watchStorage(){if(storageListenerInstalled||typeof window==='undefined')return;storageListenerInstalled=true;window.addEventListener('storage',event=>{if(!event.key||event.key.startsWith('p4g.v1.'))refreshStoredStates()})}
function useEntry<T>(key:string,fallback:T,validate?:(v:unknown)=>v is T){
 const [entry]=useState(()=>getEntry(key,fallback,validate));
 const subscribe=useCallback((fn:Listener)=>{entry.listeners.add(fn);watchStorage();readCurrent(entry as Entry<unknown>);return()=>{entry.listeners.delete(fn)}},[entry]);
 const value=useSyncExternalStore(subscribe,()=>entry.value,()=>entry.value);
 const setter=useCallback<React.Dispatch<React.SetStateAction<T>>>(next=>setEntry(entry,next),[entry]);
 return [value,setter,entry] as const;
}
export function useStoredState<T>(key:string,fallback:T){const [value,setter]=useEntry(key,fallback);return [value,setter] as const}
/** Keep the established progress key and migrate prior planner inputs once. */
export function useProgressState(){
 const [progress,setProgress,entry]=useEntry<Progress>('progress',{favorites:[],notes:{}},validProgress);
 useEffect(()=>{
  // Do not migrate over malformed existing data.
  if(entry.raw!==null){try{if(!validProgress(JSON.parse(entry.raw)))return}catch{return}}
  const read=(key:string)=>{try{const x=JSON.parse(localStorage.getItem(key)||'{}');return isRecord(x)?x as Record<string,any>:{}}catch{return {}}};
  const scheduler=read('p4g.v1.scheduler'),adaptive=read('p4g.v1.adaptive');
  const parts:Partial<GameState>[]=[{readiness:scheduler.readiness},{personaArcana:scheduler.personaArcana},{inventoryKnown:scheduler.inventoryKnown},{slot:adaptive.slot},{weather:adaptive.weather}];
  const migrated=Object.assign({},...parts.filter(validGameState)) as GameState;
  const normalized=normalizeGameDate(entry.value.date);if(normalized&&normalized!==entry.value.date)setProgress(p=>({...p,date:normalized}));
  if(Object.values(migrated).some(v=>v!==undefined)||entry.value.game)setProgress(p=>p.game?.legacyMigrated?p:{...p,game:{...migrated,...p.game,legacyMigrated:true}});
 },[entry,setProgress]);
 return [progress,setProgress] as const;
}
