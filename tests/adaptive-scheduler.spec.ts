import {test,expect} from '@playwright/test';
import {activities,evaluateActivity,generateSchedule,estimateDeadlineRisks,estimateOpportunities,getRescueDeadlineWarnings,type AdaptiveState} from '../src/adaptiveScheduler';
import {arcanas} from '../src/data';

const base:AdaptiveState={date:'2011-05-16',slot:'day',ranks:{Chariot:2,Magician:2,Priestess:1},readiness:{},weather:'clear',unavailable:[],personaArcana:[],inventoryKnown:false,completed:[],skipped:[],locks:{}};
test('draft preserves state, responds to exclusions and ranks, and honors locks',()=>{
 const before=JSON.stringify(base);const original=generateSchedule(base);const first=original[0].recommendation!.activity.id;
 const next=generateSchedule({...base,unavailable:[`${base.date}:${first}`]});expect(next[0].recommendation?.activity.id).not.toBe(first);expect(next[0].alternatives.length).toBeGreaterThan(0);
 const locked=generateSchedule({...base,locks:{'2011-05-16:day':first},unavailable:[`${base.date}:${first}`]});expect(locked[0].warning).toContain('conflicts');
 const maxed=generateSchedule({...base,ranks:{...base.ranks,Chariot:10}});expect(maxed[0].recommendation?.activity.id).not.toBe('chie');
 expect(JSON.stringify(base)).toBe(before);expect(generateSchedule(base)).toEqual(original);
});
test('rain, unknown weather, readiness, Arcana and elapsed slots are distinguished',()=>{
 const chie=activities.find(a=>a.id==='chie')!;
 expect(evaluateActivity(chie,{...base,weather:'rain'},base.date).eligibility).toBe('unavailable');
 expect(evaluateActivity(chie,{...base,weather:'unknown'},base.date).eligibility).toBe('uncertain');
 expect(evaluateActivity(chie,{...base,readiness:{Chariot:'not-ready'},inventoryKnown:true},base.date).reasons.join(' ')).toContain('not ready');
 const tutor=activities.find(a=>a.id==='shu')!;
 const tutorState={...base,date:'2011-05-26'};
 expect(evaluateActivity(tutor,{...tutorState,stats:{Understanding:3}},tutorState.date).eligibility).toBe('unavailable');
 const futureTutor=evaluateActivity(tutor,{...tutorState,stats:{Understanding:3}},'2011-05-28');expect(futureTutor.eligibility).toBe('uncertain');expect(futureTutor.reasons.join(' ')).toContain('could increase');
 expect(evaluateActivity(tutor,{...tutorState,stats:{Understanding:5}},tutorState.date).eligibility).toBe('uncertain');
 expect(generateSchedule({...base,slot:'evening'})[0].slot).toBe('evening');
});
test('active dungeon deadlines reserve one proposed day and completed slots are not replaced',()=>{
 const s={...base,date:'2011-05-31',dungeons:{Kanji:'active' as const},completed:['2011-05-31:chie']};
 const slots=generateSchedule(s,4);expect(slots[0].completed).toBeTruthy();expect(slots[0].recommendation).toBeUndefined();
 const reserved=slots.filter(x=>x.recommendation?.reasons.some(r=>r.includes('One slot is reserved')));expect(reserved).toHaveLength(1);expect(reserved[0].recommendation?.activity.id).toBe('dungeon');
 expect(generateSchedule({...s,dungeons:{Kanji:'complete'}},4).some(x=>x.recommendation?.reasons.some(r=>r.includes('One slot is reserved')))).toBeFalsy();
});
test('deadline estimates do not promise completion and use actual ranks',()=>{
 const s={...base,date:'2011-10-30',ranks:{Jester:5}};const risks=estimateDeadlineRisks(s);const jester=risks.find(x=>x.arcana==='Jester'&&x.target===6)!;expect(jester.daysLeft).toBe(2);expect(jester.remainingRanks).toBe(1);expect(jester.warning).toContain('not been established');
 expect(estimateDeadlineRisks({...s,ranks:{Jester:6}}).some(x=>x.arcana==='Jester'&&x.target===6)).toBeFalsy();
});
test('conditional Jester reminder explains its minimum-rank prerequisite',()=>{
 const state={...base,date:'2011-12-01',ranks:{Jester:3}};
 const reminder=estimateDeadlineRisks(state).find(x=>x.arcana==='Jester'&&x.date==='2011-12-07')!;
 expect(reminder.conditional).toBeTruthy();expect(reminder.warning).toContain('requiring');expect(reminder.warning).toContain('does not meet');expect(reminder.warning).toContain('not necessarily a hard deadline');
 const unknown=estimateDeadlineRisks({...state,ranks:{}}).find(x=>x.arcana==='Jester'&&x.date==='2011-12-07')!;expect(unknown.remainingRanks).toBeNull();expect(unknown.warning).toContain('rank is unknown');
});
test('planning spans the remaining game without changing saved ranks',()=>{
 const state={...base,date:'2011-12-01',ranks:{...base.ranks}};const snapshot=JSON.stringify(state);const slots=generateSchedule(state,365);expect(slots.at(-1)?.date).toBe('2012-03-20');expect(JSON.stringify(state)).toBe(snapshot);
});
test('player-confirmed dates update availability and conditional opportunity counts without overriding hard restrictions',()=>{
 const before=estimateOpportunities(base).find(x=>x.arcana==='Chariot')!;
 const confirm={...base,confirmations:{'2011-05-18:chie':'available' as const}};
 const after=estimateOpportunities(confirm).find(x=>x.arcana==='Chariot')!;
 expect(after.typicalDays).toBe(before.typicalDays!+1);expect(after.candidateDates).toContain('2011-05-18');
 expect(evaluateActivity(activities.find(a=>a.id==='chie')!,confirm,'2011-05-18').eligibility).toBe('uncertain');
 const conflict={...base,weather:'rain' as const,confirmations:{'2011-05-16:chie':'available' as const}};
 const evaluated=evaluateActivity(activities.find(a=>a.id==='chie')!,conflict,base.date);expect(evaluated.eligibility).toBe('unavailable');expect(evaluated.reasons.join(' ')).toContain('conflicts');
 const legacyConflict={...base,unavailable:['2011-05-16:chie'],confirmations:{'2011-05-16:chie':'available' as const}};
 expect(evaluateActivity(activities.find(a=>a.id==='chie')!,legacyConflict,base.date).eligibility).toBe('unavailable');expect(generateSchedule(legacyConflict,1)[0].recommendation?.activity.id).not.toBe('chie');
 const excluded=estimateOpportunities({...base,confirmations:{'2011-05-16:chie':'unavailable'}}).find(x=>x.arcana==='Chariot')!;
 expect(excluded.typicalDays).toBe(before.typicalDays!-1);
});
test('past and imminent active rescue deadlines remain visible as uncertainties',()=>{
 const active={...base,date:'2011-06-05',dungeons:{Kanji:'active' as const}};
 const warning=getRescueDeadlineWarnings(active)[0];expect(warning.daysLeft).toBe(-1);expect(warning.message).toContain('recovery is not established');
 expect(getRescueDeadlineWarnings({...active,dungeons:{Kanji:'complete'}})).toHaveLength(0);
 expect(getRescueDeadlineWarnings({...active,date:'2011-06-03'})[0].daysLeft).toBe(1);
});
test('opportunity estimates are conditional and honor actual state and occupied slots',()=>{
 const state={...base,date:'2012-01-31',ranks:{Chariot:9,Magician:10}};
 const all=estimateOpportunities(state);expect(all).toHaveLength(23);
 const chie=all.find(x=>x.arcana==='Chariot')!;expect(chie.status).toBe('conditional');expect(chie.typicalDays).toBeGreaterThan(0);expect(chie.explanation).toContain('not a feasibility proof');
 expect(all.find(x=>x.arcana==='Magician')?.status).toBe('complete');expect(all.find(x=>x.arcana==='Hermit')?.status).toBe('unknown');
 const occupied=estimateOpportunities({...state,completed:['2012-01-31:slot:day']}).find(x=>x.arcana==='Chariot')!;
 expect(occupied.typicalDays).toBe(chie.typicalDays!-1);
 expect(estimateOpportunities({...state,ranks:{}}).find(x=>x.arcana==='Chariot')?.conditionalTargetDate).toBeNull();
});
test('opportunity estimates exclude today when a recorded stat gate or rain prevents a meeting',()=>{
 const hospital={...base,date:'2011-06-01',stats:{Diligence:2},ranks:{Devil:1}};
 const insufficient=estimateOpportunities(hospital).find(x=>x.arcana==='Devil')!;
 const sufficient=estimateOpportunities({...hospital,stats:{Diligence:3}}).find(x=>x.arcana==='Devil')!;
 expect(insufficient.candidateDates).not.toContain(hospital.date);
 expect(sufficient.candidateDates).toContain(hospital.date);
 expect(insufficient.typicalDays).toBe(sufficient.typicalDays!-1);
 const rain={...base,date:'2011-06-01',weather:'rain' as const,ranks:{Aeon:1}};
 expect(estimateOpportunities(rain).find(x=>x.arcana==='Aeon')!.candidateDates).not.toContain(rain.date);
});
test('Golden job opening dates and Naoto rain restriction remove impossible recommendations',()=>{
 for(const [id,first] of [['eri','2011-04-23'],['sayoko','2011-05-25'],['shu','2011-05-25']] as const){
  const activity=activities.find(a=>a.id===id)!;
  expect(evaluateActivity(activity,{...base,date:'2011-04-22',stats:{Diligence:5,Understanding:5}},'2011-04-22').eligibility).toBe('unavailable');
  expect(activity.earliest).toBe(first);
 }
 const naoto=activities.find(a=>a.id==='naoto')!;
 const state={...base,date:'2011-10-31',ranks:{Fortune:2},weather:'rain' as const};
 expect(evaluateActivity(naoto,state,state.date).eligibility).toBe('unavailable');
 expect(estimateOpportunities(state).find(x=>x.arcana==='Fortune')!.candidateDates).not.toContain(state.date);
});
test('Marie December opportunities reflect recorded dungeon progress without claiming success',()=>{
 const state={...base,date:'2011-12-08',ranks:{Aeon:6},dungeons:{December:'active' as const}};
 const withDungeon=estimateOpportunities(state).find(x=>x.arcana==='Aeon')!;
 const unknown=estimateOpportunities({...state,dungeons:{December:'unknown'}}).find(x=>x.arcana==='Aeon')!;
 expect(withDungeon.candidateDates).toContain('2011-12-08');
 expect(unknown.candidateDates).not.toContain('2011-12-08');
 expect(withDungeon.explanation).toContain('not a feasibility proof');
 expect(evaluateActivity(activities.find(a=>a.id==='marie')!,state,state.date).reasons.join(' ')).toContain('extra December');
});
test('conflicting sources about Shu rain and daycare stat gate remain explicitly uncertain',()=>{
 const shu=activities.find(a=>a.id==='shu')!;const eri=activities.find(a=>a.id==='eri')!;
 const state={...base,date:'2011-06-02',weather:'rain' as const,stats:{Understanding:5}};
 expect(evaluateActivity(shu,state,state.date).reasons.join(' ')).toContain('Sources disagree');
 expect(evaluateActivity(eri,{...state,weather:'clear',stats:{Understanding:1}},state.date).reasons.join(' ')).toContain('Sources disagree');
});
test('matching Persona advice applies to affinity links but not Fox requests',()=>{
 const state={...base,date:'2011-06-01',ranks:{Hermit:3,Chariot:2},inventoryKnown:true,personaArcana:[]};
 expect(evaluateActivity(activities.find(a=>a.id==='chie')!,state,state.date).reasons.join(' ')).toContain('matching');
 expect(evaluateActivity(activities.find(a=>a.id==='fox')!,state,state.date).reasons.join(' ')).not.toContain('matching');
});
test('fixed summer and December story events reserve their actual slots',()=>{
 for(const date of ['2011-06-17','2011-06-22','2011-08-15','2011-08-16','2011-08-17','2011-08-18','2011-08-20','2011-08-21','2011-10-30']){
  const slots=generateSchedule({...base,date},1);
  expect(slots).toHaveLength(2);expect(slots.every(slot=>!slot.recommendation&&slot.alternatives.length===0)).toBeTruthy();
 }
 for(const date of ['2011-04-13','2011-04-14','2011-04-15','2011-04-16','2011-06-15','2011-06-16','2011-06-18','2011-06-23','2011-08-19','2011-08-23','2011-10-27','2011-10-28','2011-10-29','2011-12-04','2011-12-05','2011-12-06','2011-12-07']){
  const first=generateSchedule({...base,date},1)[0];expect(first.slot).toBe('day');expect(first.recommendation).toBeUndefined();
 }
 expect(generateSchedule({...base,date:'2011-08-13'},1).find(slot=>slot.slot==='evening')?.recommendation).toBeUndefined();
 expect(generateSchedule({...base,date:'2011-06-19'},1).find(slot=>slot.slot==='evening')?.recommendation).toBeUndefined();
 expect(generateSchedule({...base,date:'2011-10-31'},1).find(slot=>slot.slot==='evening')?.recommendation).toBeUndefined();
 expect(generateSchedule({...base,date:'2011-10-31'},1).find(slot=>slot.slot==='day')?.recommendation).toBeTruthy();
 const sunday=estimateOpportunities({...base,date:'2011-08-14',ranks:{Death:1}}).find(item=>item.arcana==='Death')!;
 expect(sunday.candidateDates).toContain('2011-08-14');expect(sunday.candidateDates).not.toContain('2011-08-21');
});
test('early-game party links cannot be recommended before their unlock',()=>{
 const chie=activities.find(a=>a.id==='chie')!;const yosuke=activities.find(a=>a.id==='yosuke')!;
 expect(evaluateActivity(chie,{...base,date:'2011-04-11'},'2011-04-11').eligibility).toBe('unavailable');
 expect(evaluateActivity(yosuke,{...base,date:'2011-04-11'},'2011-04-11').eligibility).toBe('unavailable');
 expect(chie.earliest).toBe('2011-04-18');expect(yosuke.earliest).toBe('2011-04-16');
});
test('Jester estimates count listed eligible dates through rank 6 without promising advancement',()=>{
 const state={...base,date:'2011-06-15',slot:'evening' as const,ranks:{Jester:2},readiness:{Jester:'ready'}};
 const ready=estimateOpportunities(state).find(item=>item.arcana==='Jester')!;
 const notReady=estimateOpportunities({...state,readiness:{Jester:'not-ready'}}).find(item=>item.arcana==='Jester')!;
 expect(ready.candidateDates).toContain('2011-06-15');
 expect(notReady.candidateDates).not.toContain('2011-06-15');
 expect(ready.typicalDays).toBe(notReady.typicalDays!+1);
 expect(ready.targetRank).toBe(6);expect(ready.explanation).toContain('not a feasibility proof');
 expect(estimateOpportunities({...state,ranks:{Jester:6}}).find(item=>item.arcana==='Jester')?.status).toBe('unknown');
});
test('an unavailable locked visit does not consume a future proposed rank-up',()=>{
 const ranks=Object.fromEntries(arcanas.map(a=>[a,10]));ranks.Chariot=9;
 const state={...base,weather:'rain' as const,ranks,readiness:{Chariot:'ready'},locks:{'2011-05-16:day':'chie'}};
 const slots=generateSchedule(state,2);
 expect(slots[0].warning).toContain('conflicts');
 expect(slots.find(x=>x.date==='2011-05-17'&&x.slot==='day')?.recommendation?.activity.id).toBe('chie');
});
test('an unavailable locked dungeon outing does not reserve the rescue in later free slots',()=>{
 const state={...base,date:'2011-11-28',dungeons:{December:'active' as const},locks:{'2011-11-28:day':'dungeon'}};
 const slots=generateSchedule(state,25);
 expect(slots[0].warning).toContain('conflicts');
 expect(slots.some(x=>x.date>'2011-11-28'&&x.recommendation?.reasons.some(r=>r.includes('One slot is reserved')))).toBeTruthy();
});
test('generic occupied time slot cannot be replaced or silently bypassed',()=>{
 const s={...base,completed:['2011-05-16:slot:day'],locks:{'2011-05-16:day':'chie'}};const item=generateSchedule(s,1)[0];expect(item.completed).toBeTruthy();expect(item.recommendation).toBeUndefined();expect(item.warning).toContain('daily checklist');
});
test('future draft spreads conditional visits without inventing saved ranks',()=>{
 const ranks=Object.fromEntries(arcanas.map(a=>[a,10]));ranks.Chariot=9;ranks.Magician=9;
 const state={...base,ranks,readiness:{Chariot:'ready',Magician:'ready'}};const snapshot=JSON.stringify(state);
 const slots=generateSchedule(state,7);expect(slots.filter(x=>x.recommendation?.activity.arcana==='Chariot').length).toBe(1);expect(slots.filter(x=>x.recommendation?.activity.arcana==='Magician').length).toBe(1);expect(JSON.stringify(state)).toBe(snapshot);
});
for(let n=0;n<30;n++)test(`conditional planner scenario ${n+1} respects exclusions and forced exam slots`,()=>{
 const date=`2011-05-${String(1+n).padStart(2,'0')}`;const state={...base,date,ranks:{...base.ranks,Chariot:n%3===0?10:n%10},weather:n%4===0?'rain' as const:'unknown' as const};
 if(['2011-05-09','2011-05-10','2011-05-11'].includes(date)){const slot=generateSchedule(state,1)[0];expect(slot.recommendation).toBeUndefined();expect(slot.alternatives).toEqual([]);return}
 const first=generateSchedule(state,1)[0].recommendation;expect(first).toBeTruthy();
 const revised=generateSchedule({...state,unavailable:[`${date}:${first!.activity.id}`]},1)[0];expect(revised.recommendation).toBeTruthy();expect(revised.recommendation!.activity.id).not.toBe(first!.activity.id);expect(revised.recommendation!.eligibility).toBe('uncertain');
});
test('draft preferences persist and can be undone',async({page})=>{
 await page.setViewportSize({width:700,height:900});await page.goto('/');await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Generate a conditional seven-day draft').click();await page.getByLabel('Adaptive time slot').selectOption('evening');await expect(page.getByText(/2011-04-11 \/ evening/)).toBeVisible();await page.reload();await page.getByRole('button',{name:'Open run planner'}).click();await page.getByText('Generate a conditional seven-day draft').click();await expect(page.getByLabel('Adaptive time slot')).toHaveValue('evening');await page.getByLabel('Adaptive time slot').selectOption('day');await page.getByRole('button',{name:'Undo last schedule preference'}).click();await expect(page.getByLabel('Adaptive time slot')).toHaveValue('evening');expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
