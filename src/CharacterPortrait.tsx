import {useState} from 'react';
import type {Character} from './data';
export function CharacterPortrait({character,compact=false}:{character:Character;compact?:boolean}){
 const [failed,setFailed]=useState(false);
 return <div className={`portrait${compact?' portrait-compact':''}`} style={{'--portrait':character.color} as React.CSSProperties}>
 {!failed?<img src={`${import.meta.env.BASE_URL}portrait-${character.id}.webp`} alt="" loading="lazy" onError={()=>setFailed(true)}/>:<><span>{character.initials}</span><small>PORTRAIT UNAVAILABLE</small></>}
 </div>;
}
