import {useCallback,useEffect,useMemo,useRef,useState} from 'react';
import type {Session} from '@supabase/supabase-js';
import {browserStore,CloudSync,makeSupabase,supabaseBackend,validSnapshot,type SaveSnapshot,type SyncResult} from './cloudSync';

type Config={url:string;key:string};
const configKey='p4g.cloud.config';
// Publishable client key: row-level security and authenticated policies enforce access.
const defaultConfig:Config={url:'https://yejzvxetbqfbrhrivxfb.supabase.co',key:'sb_publishable_o0v99bV5ibGH7-lR-Gtnxw_wrly8wd9'};
function readConfig():Config|null{try{const c=JSON.parse(localStorage.getItem(configKey)||'null');return c&&typeof c.url==='string'&&typeof c.key==='string'?c:defaultConfig}catch{return defaultConfig}}
export function useCloudSync(){
 const [config,setConfig]=useState<Config|null>(readConfig),[session,setSession]=useState<Session|null>(null);
 const [status,setStatus]=useState('Cloud sync is not configured.'),[lastSave,setLastSave]=useState<string|null>(null);
 const [conflict,setConflict]=useState<Extract<SyncResult,{kind:'conflict'}>|null>(null);
 const [accountConflict,setAccountConflict]=useState(false);
 const generation=useRef(0),currentUser=useRef<string|null>(null);
 const assignSession=(next:Session|null)=>{const id=next?.user.id??null;if(id!==currentUser.current){generation.current++;currentUser.current=id}setSession(next)};
 const cloud=useMemo(()=>{try{return config?makeSupabase(config.url,config.key):null}catch{return null}},[config]);
 const engine=useMemo(()=>cloud&&session?new CloudSync(supabaseBackend(cloud,session.user.id),browserStore(`${config!.url}:${session.user.id}`)):null,[cloud,session?.user.id]);
 const engineRef=useRef(engine);engineRef.current=engine;
 const saveTimeKey=cloud&&session?`p4g.cloud.last-save.${config!.url}:${session.user.id}`:null;
 const saveTimeKeyRef=useRef(saveTimeKey);saveTimeKeyRef.current=saveTimeKey;
 useEffect(()=>{try{setLastSave(saveTimeKey?localStorage.getItem(saveTimeKey):null)}catch{setLastSave(null)}},[saveTimeKey]);
 const onResult=useCallback((result:SyncResult)=>{if(result.kind==='retry'){setStatus('Save changed while syncing; retrying safely.');return} if(result.kind==='deferred'){setStatus('Cloud update waiting for you to finish editing.');return} if(result.kind==='account-conflict'){setAccountConflict(true);setConflict(null);setStatus('This device has a different cloud account.');return}if(result.kind==='conflict'){setConflict(result);setStatus('Conflicting changes need your choice.');return}setConflict(null);setAccountConflict(false);setLastSave(result.at);try{if(saveTimeKeyRef.current)localStorage.setItem(saveTimeKeyRef.current,result.at)}catch{/* Timestamp is optional; the save was already completed. */}setStatus('Synced');},[]);
 useEffect(()=>{if(!cloud){assignSession(null);return}let active=true;const authEpoch=generation.current;void cloud.auth.getSession().then(({data,error})=>{if(!active||generation.current!==authEpoch)return;if(error)setStatus(error.message);else assignSession(data.session)});const {data:{subscription}}=cloud.auth.onAuthStateChange((_event,s)=>{if(active)assignSession(s)});return()=>{active=false;subscription.unsubscribe()}},[cloud]);
 useEffect(()=>{if(!engine){setStatus(config?'Sign in to synchronize.':'Cloud sync is not configured.');return}let active=true;const epoch=generation.current;let timer:ReturnType<typeof setTimeout>;
  const run=async()=>{if(!active)return;if(!navigator.onLine){setStatus('Offline — changes stay on this device.');timer=setTimeout(run,4000);return}try{const result=await engine.sync(()=>active&&generation.current===epoch&&engineRef.current===engine);if(active&&engineRef.current===engine)onResult(result)}catch(e){if(active)setStatus(`Waiting to sync: ${e instanceof Error?e.message:'connection error'}`)}if(active)timer=setTimeout(run,4000)};
  void run();const online=()=>{clearTimeout(timer);void run()};window.addEventListener('online',online);return()=>{active=false;clearTimeout(timer);window.removeEventListener('online',online)};
 },[engine,config,onResult]);
 const configure=(url:string,key:string)=>{makeSupabase(url,key);const next={url:url.replace(/\/$/,''),key};localStorage.setItem(configKey,JSON.stringify(next));generation.current++;currentUser.current=null;setSession(null);setConfig(next);setConflict(null);setAccountConflict(false)};
 const signIn=async(email:string)=>{if(!cloud)throw Error('Configure Supabase first.');const {error}=await cloud.auth.signInWithOtp({email,options:{emailRedirectTo:`${location.origin}${location.pathname}`}});if(error)throw error;setStatus('Check your email for a sign-in link.');};
 const signOut=async()=>{generation.current++;currentUser.current=null;setSession(null);if(cloud){const {error}=await cloud.auth.signOut();if(error)throw error}setConflict(null);setAccountConflict(false);setLastSave(null)};
 const resolve=async(choice:'local'|'cloud')=>{const current=engineRef.current;const epoch=generation.current;if(!conflict||!current)return;try{const result=await current.resolve(choice,conflict,()=>generation.current===epoch&&engineRef.current===current);if(generation.current===epoch&&engineRef.current===current)onResult(result)}catch(e){setStatus(`Could not resolve: ${e instanceof Error?e.message:'connection error'}`)}};
 const allowAccount=async()=>{const current=engineRef.current,epoch=generation.current;if(!current)throw Error('Sign in first.');await current.allowAccount(()=>generation.current===epoch&&engineRef.current===current);setAccountConflict(false);setStatus('Account changed; checking saves.');};
 return {config,session,status,lastSave,conflict,accountConflict,configure,signIn,signOut,resolve,allowAccount};
}
type CloudState=ReturnType<typeof useCloudSync>;
export function CloudSettings({cloud}:{cloud:CloudState}){
 const [url,setUrl]=useState(cloud.config?.url||''),[key,setKey]=useState(cloud.config?.key||''),[email,setEmail]=useState(''),[error,setError]=useState('');
 const run=async(action:()=>void|Promise<void>)=>{try{setError('');await action()}catch(e){setError(e instanceof Error?e.message:'Could not complete request.')}};
 const download=(data:SaveSnapshot,label:string)=>{const blob=new Blob([JSON.stringify({format:'inaba-companion-progress',version:1,progress:data.progress?JSON.parse(data.progress):{favorites:[],notes:{}},plannerBackup:Object.fromEntries(['planner','adaptive'].filter(k=>data[k as 'planner'|'adaptive']!==null).map(k=>[k,JSON.parse(data[k as 'planner'|'adaptive']!)]))},null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`p4g-${label}-backup.json`;a.click();URL.revokeObjectURL(a.href)};
 const recovery=()=>{try{const data=JSON.parse(localStorage.getItem('p4g.cloud.previous-local')||'null')?.data;if(!validSnapshot(data))throw Error('No valid device recovery snapshot is available.');download(data,'device-recovery')}catch(e){throw e instanceof Error?e:Error('Could not read the recovery snapshot.')}};
 return <div className="progress-panel"><h2>Cloud sync</h2><p>Optional Supabase account. Progress stays on this device while offline; incoming updates apply when no edits are pending. A conflict requires your choice.</p><p role="status">{cloud.status}{cloud.lastSave&&<> · Last saved {new Date(cloud.lastSave).toLocaleString()}</>}</p>
 <details><summary>Cloud project settings</summary><p>Use an authorized project and its public publishable or anon key. Never enter a secret or service-role key.</p><label className="field-label">Project URL <input value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://your-project.supabase.co"/></label><label className="field-label">Public key <input value={key} onChange={e=>setKey(e.target.value)} autoComplete="off"/></label><button className="outline-button" onClick={()=>void run(()=>cloud.configure(url.trim(),key.trim()))}>Save cloud settings</button></details>
 {cloud.config&&!cloud.session&&<><label className="field-label">Email <input type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email"/></label><button className="outline-button" onClick={()=>void run(()=>cloud.signIn(email.trim()))}>Email sign-in link</button></>}
 {cloud.session&&<><p>Signed in as {cloud.session.user.email}</p><button className="outline-button" onClick={()=>void run(cloud.signOut)}>Sign out</button></>}
 {cloud.accountConflict&&<div className="notice"><p><strong>Different cloud account.</strong> This device was linked to another account or project. Download a device backup before allowing this account to access its current save. You can sign out to keep using the previous account.</p><button className="outline-button" onClick={()=>void run(()=>download(browserStore('backup').read(),'device'))}>Download device backup</button><button className="outline-button" onClick={()=>void run(cloud.allowAccount)}>Allow this account</button></div>}
 {cloud.conflict&&<div className="notice"><p><strong>A cloud version differs from this device.</strong> Neither version has been overwritten. Finish editing and download both backups before choosing which version to keep.</p><button className="outline-button" onClick={()=>download(cloud.conflict!.local,'local')}>Download device backup</button><button className="outline-button" onClick={()=>download(cloud.conflict!.remote.payload,'cloud')}>Download cloud backup</button><button className="outline-button" onClick={()=>void run(()=>cloud.resolve('local'))}>Keep this device</button><button className="outline-button" onClick={()=>void run(()=>cloud.resolve('cloud'))}>Use cloud version</button></div>}
 <button className="outline-button" onClick={()=>void run(recovery)}>Download last device recovery</button>{error&&<p role="alert">{error}</p>}</div>;
}

