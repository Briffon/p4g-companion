import { useEffect, useState } from 'react';
import type {Progress} from './data';
import {validGameState,type GameState} from './gameState';
export function useStoredState<T>(key: string, fallback: T) {
 const [value, setValue] = useState<T>(() => { try { const raw = localStorage.getItem(`p4g.v1.${key}`); return raw ? JSON.parse(raw) as T : fallback; } catch { return fallback; } });
 useEffect(() => { try { localStorage.setItem(`p4g.v1.${key}`, JSON.stringify(value)); } catch { /* Storage may be unavailable in private browsing. */ } }, [key,value]);
 return [value,setValue] as const;
}
/** Keep the established progress key and migrate prior planner inputs once. */
export function useProgressState(){
 const [progress,setProgress]=useStoredState<Progress>('progress',{favorites:[],notes:{}});
 useEffect(()=>{try{
  const scheduler=JSON.parse(localStorage.getItem('p4g.v1.scheduler')||'{}');
  const adaptive=JSON.parse(localStorage.getItem('p4g.v1.adaptive')||'{}');
  const migrated:GameState={readiness:scheduler.readiness,personaArcana:scheduler.personaArcana,inventoryKnown:scheduler.inventoryKnown,slot:adaptive.slot,weather:adaptive.weather};
  if(validGameState(migrated)&&Object.values(migrated).some(v=>v!==undefined))setProgress(p=>p.game?p:{...p,game:migrated});
 }catch{/* Keep existing data if legacy storage is malformed. */}},[setProgress]);
 return [progress,setProgress] as const;
}
