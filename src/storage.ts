import { useEffect, useState } from 'react';
export function useStoredState<T>(key: string, fallback: T) {
 const [value, setValue] = useState<T>(() => { try { const raw = localStorage.getItem(`p4g.v1.${key}`); return raw ? JSON.parse(raw) as T : fallback; } catch { return fallback; } });
 useEffect(() => { try { localStorage.setItem(`p4g.v1.${key}`, JSON.stringify(value)); } catch { /* Storage may be unavailable in private browsing. */ } }, [key,value]);
 return [value,setValue] as const;
}
