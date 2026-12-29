import {test,expect} from '@playwright/test';
import {affinityQuestAdvice,affinityThresholdReference,type AffinityQuestState} from '../src/affinityRules';

const state:AffinityQuestState={ranks:{Magician:3,Hermit:1},readiness:{Magician:'not-ready'},personaArcana:[],inventoryKnown:true};

test('fortune recovery identifies its cost, unlock check and nighttime requirement without promising readiness',()=>{
 const result=affinityQuestAdvice('Magician',state);
 const fortune=result.find(item=>item.message.includes('Fortune slips'))!;
 expect(fortune.message).toContain('¥200');
 expect(fortune.message).toContain('Courage 2');
 expect(fortune.message).toContain('does not guarantee readiness');
 expect(fortune.message).toContain('Confirm');
 expect(fortune.source).toContain('Tatsuhime_Shrine');
 expect(affinityQuestAdvice('Magician',{...state,ranks:{Magician:3}}).some(item=>item.message.includes('Fortune slips'))).toBe(false);
});

test('Marie special outings are surfaced conditionally and do not imply they remain incomplete',()=>{
 for(const rank of [5,9]){
  const facts:AffinityQuestState={...state,ranks:{Aeon:rank},readiness:{Aeon:'ready'}};
  const outing=affinityQuestAdvice('Aeon',facts).find(item=>item.message.includes('special outing'))!;
  expect(outing.message).toContain(`between ranks ${rank} and ${rank+1}`);
  expect(outing.message).toContain('not recorded');
  expect(outing.message).toContain('if you have not seen it');
 }
 expect(affinityQuestAdvice('Aeon',{...state,ranks:{Aeon:6}}).some(item=>item.message.includes('special outing'))).toBe(false);
});

test('a sourced threshold does not invent a current hidden total or guarantee progression',()=>{
 const unknown=affinityThresholdReference('Lovers',7)!;
 expect(unknown).toMatchObject({targetRank:8,points:30,currentPoints:null,pointsRemaining:null});
 expect(unknown.sources).toHaveLength(2);
 expect(affinityThresholdReference('Lovers',7,12)?.pointsRemaining).toBe(18);
 expect(affinityThresholdReference('Lovers',7,35)?.pointsRemaining).toBe(0);
 expect(affinityThresholdReference('Lovers',7,-1)?.pointsRemaining).toBeNull();
 expect(affinityThresholdReference('Lovers',7,NaN)?.pointsRemaining).toBeNull();
 expect(affinityThresholdReference('Lovers',6)).toBeNull();
 const messages=affinityQuestAdvice('Lovers',{...state,ranks:{Lovers:7}}).map(item=>item.message).join(' ');
 expect(messages).toContain('current total is not recorded');
 expect(messages).toContain('does not confirm availability');
});
