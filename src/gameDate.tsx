import {useId} from 'react';
const months=[4,5,6,7,8,9,10,11,12,1,2,3];
const names=['January','February','March','April','May','June','July','August','September','October','November','December'];
export function gameDate(month:number,day:number):string|undefined {
 const year=month>=4?2011:2012;
 const date=new Date(Date.UTC(year,month-1,day));
 if(date.getUTCMonth()!==month-1||date.getUTCDate()!==day)return;
 const iso=date.toISOString().slice(0,10);
 return iso>='2011-04-11'&&iso<='2012-03-20'?iso:undefined;
}
export function normalizeGameDate(value?:string){const match=value?.match(/^\d{4}-(\d{2})-(\d{2})$/);return match?gameDate(Number(match[1]),Number(match[2])):undefined}
export function formatGameDate(value:string,weekday=false){const iso=normalizeGameDate(value);if(!iso)return 'Date not set';return new Intl.DateTimeFormat('en-US',{timeZone:'UTC',...(weekday?{weekday:'long'}:{}),month:'long',day:'numeric'}).format(new Date(`${iso}T12:00:00Z`))}
export function formatDatesInText(text:string){return text.replace(/\b(?:2011|2012)-\d{2}-\d{2}\b/g, value=>formatGameDate(value))}
export function GameDateSelector({value,onChange,label='In-game date'}:{value?:string;onChange:(date:string)=>void;label?:string}){
 const id=useId(); const date=normalizeGameDate(value);const month=date?Number(date.slice(5,7)):4; const day=date?Number(date.slice(8)):11;
 const days=Array.from({length:31},(_,i)=>i+1).filter(d=>!!gameDate(month,d));
 return <fieldset className="game-date"><legend>{label}</legend><label htmlFor={`${id}-month`}>Month</label><select id={`${id}-month`} aria-label={`${label} month`} value={date?month:''} onChange={e=>{const m=Number(e.target.value); const options=Array.from({length:31},(_,i)=>i+1).filter(d=>!!gameDate(m,d));onChange(gameDate(m,Math.max(options[0],Math.min(day,options.at(-1)!)))!)}}><option value="" disabled>Choose month</option>{months.map(m=><option key={m} value={m}>{names[m-1]}</option>)}</select><label htmlFor={`${id}-day`}>Day</label><select id={`${id}-day`} aria-label={`${label} day`} value={date?day:''} disabled={!date} onChange={e=>onChange(gameDate(month,Number(e.target.value))!)}><option value="" disabled>Choose day</option>{days.map(d=><option key={d}>{d}</option>)}</select></fieldset>
}
