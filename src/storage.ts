import { useCallback, useEffect, useRef, useState } from 'react';
import type {Progress} from './data';
import {validGameState,type GameState} from './gameState';
export function useStoredState<T>(key: string, fallback: T) {
 const [value, setValue] = useState<T>(() => { try { const raw = localStorage.getItem(`p4g.v1.${key}`); return raw ? JSON.parse(raw) as T : fallback; } catch { return fallback; } });
 useEffect(() => { try { localStorage.setItem(`p4g.v1.${key}`, JSON.stringify(value)); } catch { /* Storage may be unavailable in private browsing. */ } }, [key,value]);
 return [value,setValue] as const;
}
/** Keep the established progress key and migrate prior planner inputs once. */
export function useProgressState(){
 const [initial]=useState(()=>{try{const raw=localStorage.getItem('p4g.v1.progress');if(!raw)return {value:{favorites:[],notes:{}} as Progress,safe:true};const p=JSON.parse(raw);const isRecord=(x:unknown)=>!!x&&typeof x==='object'&&!Array.isArray(x);if(!isRecord(p)||!Array.isArray(p.favorites)||!p.favorites.every((x:unknown)=>typeof x==='string')||!isRecord(p.notes)||!Object.values(p.notes).every(x=>typeof x==='string')||(p.game!==undefined&&!validGameState(p.game))||(p.ranks!==undefined&&!isRecord(p.ranks))||(p.stats!==undefined&&!isRecord(p.stats))||(p.date!==undefined&&typeof p.date!=='string'))throw Error();return {value:p as Progress,safe:true}}catch{return {value:{favorites:[],notes:{}} as Progress,safe:false}}});
 const [progress,setRaw]=useState<Progress>(initial.value);const canWrite=useRef(initial.safe);
 const setProgress=useCallback<React.Dispatch<React.SetStateAction<Progress>>>(value=>{canWrite.current=true;setRaw(value)},[]);
 useEffect(()=>{if(canWrite.current)try{localStorage.setItem('p4g.v1.progress',JSON.stringify(progress))}catch{/* Retain in-memory state if storage is unavailable. */}},[progress]);
 useEffect(()=>{if(!initial.safe)return;
  const read=(key:string)=>{try{const x=JSON.parse(localStorage.getItem(key)||'{}');return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch{return {}}};
  const scheduler=read('p4g.v1.scheduler');const adaptive=read('p4g.v1.adaptive');
  const parts:Partial<GameState>[]=[{readiness:scheduler.readiness},{personaArcana:scheduler.personaArcana},{inventoryKnown:scheduler.inventoryKnown},{slot:adaptive.slot},{weather:adaptive.weather}];
  const migrated=Object.assign({},...parts.filter(validGameState)) as GameState;
  if(Object.values(migrated).some(v=>v!==undefined)||initial.value.game)setProgress(p=>p.game?.legacyMigrated?p:{...p,game:{...migrated,...p.game,legacyMigrated:true}});
 },[initial,setProgress]);
 return [progress,setProgress] as const;
}
