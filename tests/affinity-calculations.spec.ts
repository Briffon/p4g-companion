import {test,expect} from '@playwright/test';
import {affinityAfterEvent,affinityThresholdReference,affinityThresholds} from '../src/affinityRules';

test('verified Kanji and Chie thresholds use destination-rank numbering',()=>{
 for(const [arcana,rank,threshold] of [['Emperor',6,20],['Emperor',7,25],['Emperor',8,30],['Emperor',9,30],['Chariot',7,25],['Chariot',8,30]] as const){
  const reference=affinityThresholdReference(arcana,rank,10)!;
  expect(reference.targetRank).toBe(rank+1);
  expect(reference.points).toBe(threshold);
  expect(reference.pointsRemaining).toBe(threshold-10);
  expect(reference.sources).toHaveLength(2);
 }
 // Chie's final threshold differs between the cited sources; do not guess.
 expect(affinityThresholdReference('Chariot',9,10)).toBeNull();
 expect(new Set(affinityThresholds.map(t=>`${t.arcana}:${t.targetRank}`)).size).toBe(affinityThresholds.length);
});

test('hidden points reset at rank-up and apply only explicitly known gains',()=>{
 expect(affinityAfterEvent({currentPoints:99,rankUp:true,baseGains:[5,15],matchingPersona:false,otherBonuses:'none'})).toBe(20);
 expect(affinityAfterEvent({rankUp:true,baseGains:[5,15],matchingPersona:true,otherBonuses:'none'})).toBeNull();
 expect(affinityAfterEvent({rankUp:true,baseGains:[15],matchingPersona:true,otherBonuses:'none'})).toBe(22);
 expect(affinityAfterEvent({currentPoints:10,rankUp:false,baseGains:[5],matchingPersona:true,otherBonuses:'none'})).toBe(17);
 expect(affinityAfterEvent({rankUp:false,baseGains:[5],matchingPersona:false,otherBonuses:'none'})).toBeNull();
 expect(affinityAfterEvent({currentPoints:10,rankUp:false,baseGains:[undefined],matchingPersona:false,otherBonuses:'none'})).toBeNull();
 expect(affinityAfterEvent({currentPoints:10,rankUp:false,baseGains:[5],matchingPersona:undefined,otherBonuses:'none'})).toBeNull();
 expect(affinityAfterEvent({currentPoints:10,rankUp:false,baseGains:[5],matchingPersona:true,otherBonuses:'unknown'})).toBeNull();
 expect(affinityAfterEvent({currentPoints:-1,rankUp:false,baseGains:[5],matchingPersona:true,otherBonuses:'none'})).toBeNull();
});
