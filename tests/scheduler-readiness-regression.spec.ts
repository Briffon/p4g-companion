import {expect,test} from '@playwright/test';
import {estimateOpportunities,generateSchedule,type AdaptiveState} from '../src/adaptiveScheduler';
import {allocateVisits} from '../src/visitAllocation';

const state:AdaptiveState={date:'2012-02-04',slot:'day',ranks:{Chariot:9},readiness:{Chariot:'not-ready'},weather:'clear',unavailable:[],personaArcana:[],inventoryKnown:false,completed:[],skipped:[],locks:{}};

test('a known affinity shortfall requires an extra modeled opportunity without changing saved progress',()=>{
 const snapshot=JSON.stringify(state);
 const notReady=estimateOpportunities(state).find(item=>item.arcana==='Chariot')!;
 const ready=estimateOpportunities({...state,readiness:{Chariot:'ready'}}).find(item=>item.arcana==='Chariot')!;
 expect(ready.typicalDays).toBe(1);
 expect(ready.conditionalTargetDate).toBe('2012-02-04');
 expect(notReady.status).toBe('attention');
 expect(notReady.conditionalTargetDate).toBeNull();
 expect(notReady.explanation).toContain('more may be needed');
 const link=allocateVisits(state).links.find(item=>item.arcana==='Chariot')!;
 expect(link.needed).toBe(2);
 expect(link.assigned).toBe(1);
 expect(JSON.stringify(state)).toBe(snapshot);
});

test('marking readiness or a missed opportunity recalculates the conditional allocation and draft',()=>{
 const ready={...state,readiness:{Chariot:'ready'}};
 expect(allocateVisits(ready).links.find(item=>item.arcana==='Chariot')?.needed).toBe(1);
 const missed={...ready,skipped:['2012-02-04:chie']};
 expect(allocateVisits(missed).links.find(item=>item.arcana==='Chariot')?.assigned).toBe(0);
 expect(generateSchedule(missed,1).find(item=>item.slot==='day')?.recommendation?.activity.id).not.toBe('chie');
});

test('valid future locks reserve the coordinated visit instead of duplicating it earlier',()=>{
 const locked={...state,date:'2011-05-16',readiness:{Chariot:'ready'},locks:{'2011-05-21:day':'chie'}};
 const linkVisits=allocateVisits(locked).assignments.filter(item=>item.arcana==='Chariot');
 expect(linkVisits).toHaveLength(1);
 expect(linkVisits[0]).toMatchObject({date:'2011-05-21',activityId:'chie'});
 const changed={...locked,unavailable:['2011-05-21:chie']};
 const revised=allocateVisits(changed).assignments.filter(item=>item.arcana==='Chariot');
 expect(revised).toHaveLength(1);
 expect(revised[0].date).not.toBe('2011-05-21');
});
