// Rank is the destination. Values are cited guide indicators with a matching Arcana Persona, not exact hidden points.
export type RankGuide={summary:string; choices:{context:string;recommended:string;alternative?:string;points?:number}[];routes?:{romance:string;friendship:string}};
export const rankGuides:Record<string,Record<number,RankGuide>>={
 kou:{
  1:{summary:'Strength rank 1: join basketball from April 19. This selects Kou instead of Daisuke for the shared Strength link.',choices:[]},
  2:{summary:'Strength rank 1 → 2. Bring a Strength Persona.',choices:[{context:'When asked where to eat',recommended:'Choose Aiya or Junes.',points:3},{context:'When Kou discusses sweets',recommended:'Say you are jealous.',points:2},{context:'When he offers you sweets',recommended:'Accept.',alternative:'Decline politely.',points:2}]},
  3:{summary:'Strength rank 2 → 3. Bring a Strength Persona.',choices:[{context:'When Daisuke asks for help initially',recommended:'Ask him how.',points:3},{context:'When he describes a criticism of basketball',recommended:'Say it is only a sport.',alternative:'Say you understand.',points:2},{context:'When he asks you to help Kou',recommended:'Offer to take care of it.',points:3}]},
  4:{summary:'Strength rank 3 → 4. Bring a Strength Persona.',choices:[{context:'When Kou describes a formal gathering',recommended:'Say it is hard to imagine.',alternative:'Say you can picture it.',points:2},{context:'When he tries to sound cheerful',recommended:'Encourage him.',alternative:'Say it is good for him.',points:2}]},
  5:{summary:'Strength rank 4 → 5. Sources disagree about the affinity amounts.',choices:[{context:'When Kou asks if practice ended',recommended:'Say he has some nerve.',alternative:'Ask if something is wrong.'},{context:'When he feels down',recommended:'Suggest doing something fun.',alternative:'Suggest a rest.'}]},
  6:{summary:'Strength rank 5 → 6. Bring a Strength Persona.',choices:[{context:'When Daisuke asks you to agree',recommended:'Agree.',points:3},{context:'When he explains how to assemble a team',recommended:'The three listed responses have equal affinity.',points:2}]},
  7:{summary:'Strength rank 6 → 7. Sources list no point-sensitive responses.',choices:[]},
  8:{summary:'Strength rank 7 → 8. Bring a Strength Persona.',choices:[{context:'When Daisuke is worried',recommended:'Suggest catching up to Kou.',points:3},{context:'When Kou asks why you are there',recommended:'Ask if he is all right.',alternative:'Ask whether he found anything out.',points:3}]},
  9:{summary:'Strength rank 8 → 9. Sources disagree on affinity amounts.',choices:[{context:'When Kou considers leaving',recommended:'Tell him not to jump to conclusions.'},{context:'When discussing a letter',recommended:'Ask whether it was written recently.'}]},
  10:{summary:'Strength rank 9 → 10. Sources list no point-sensitive responses.',choices:[]}
 },
 daisuke:{
  1:{summary:'Strength rank 1: join soccer from April 19. This selects Daisuke instead of Kou for the shared Strength link.',choices:[]},
  2:{summary:'Strength rank 1 → 2. Sources disagree on the affinity amount for the final answer.',choices:[{context:'When asked to clean up',recommended:'Agree to raise Understanding.'},{context:'After the cleanup',recommended:'Thank the others for helping.'}]},
  3:{summary:'Strength rank 2 → 3 has no dialogue prompts.',choices:[]},
  4:{summary:'Strength rank 3 → 4. Bring a Strength Persona.',choices:[{context:'When Daisuke complains about girls',recommended:'Agree with him.',points:2}]},
  5:{summary:'Strength rank 4 → 5. Bring a Strength Persona.',choices:[{context:'When Kou is pleased about your performance',recommended:'Say you are just getting warmed up.',points:3}]},
  6:{summary:'Strength rank 5 → 6. Bring a Strength Persona.',choices:[{context:'When Kou proposes meeting another time',recommended:'Say you would do anything for them if Understanding is rank 4.',alternative:'Say it is no problem for fewer points.',points:3}]},
  7:{summary:'Strength rank 6 → 7. Sources disagree on several affinity amounts.',choices:[{context:'When Kou offers to treat you to a meal',recommended:'Accept the invitation.'},{context:'When he asks whether the issues might be related',recommended:'Say they could be.'},{context:'When he asks what you think',recommended:'Say there is a problem.'}]},
  8:{summary:'Strength rank 7 → 8. Sources disagree on the first affinity amount.',choices:[{context:'When the argument escalates',recommended:'Intervene.'},{context:'When Kou comments on Daisuke’s sincerity',recommended:'Say that is his charm.',points:3}]},
  9:{summary:'Strength rank 8 → 9. Bring a Strength Persona.',choices:[{context:'When Daisuke wonders about someone’s feelings',recommended:'Say it could be.',alternative:'Say you do not know.',points:3}]},
  10:{summary:'Strength rank 9 → 10 has no dialogue prompts.',choices:[]}
 },
 yumi:{
  1:{summary:'Sun rank 1: join the drama club from April 25. This selects Yumi instead of Ayane for the shared Sun link.',choices:[]},
  2:{summary:'Sun rank 1 → 2. Bring a Sun Persona.',choices:[{context:'When she asks everyone to take practice seriously',recommended:'Promise to give it your all.',points:3}]},
  3:{summary:'Sun rank 2 → 3. Sources list no point-sensitive responses.',choices:[]},
  4:{summary:'Sun rank 3 → 4. Guides disagree on some affinity amounts.',choices:[{context:'When she asks whether she was wrong',recommended:'Say no.',alternative:'Say the issue was how she said it.'},{context:'When she wants to be away from home',recommended:'Ask whether something is wrong.',alternative:'Offer help.'},{context:'When she asks you to forget',recommended:'Say you cannot forget.'}]},
  5:{summary:'Sun rank 4 → 5. Sources differ on some point-bearing prompts.',choices:[{context:'When she asks why you are there',recommended:'Say you were passing by.'},{context:'When she says her parents hold her back',recommended:'Tell her to take care of herself too.'},{context:'When she says it does not involve you',recommended:'Say it does involve you.'}]},
  6:{summary:'Sun rank 5 → 6. Bring a Sun Persona.',choices:[{context:'After she returns from visiting family',recommended:'Ask about her mother.',points:2}]},
  7:{summary:'Sun rank 6 → 7. Bring a Sun Persona.',choices:[{context:'When she criticizes her father',recommended:'Call him a kind father.',points:3}]},
  8:{summary:'Sun rank 7 → 8. Bring a Sun Persona.',choices:[{context:'When she struggles to understand',recommended:'Gently encourage her.',alternative:'Cry with her.',points:3}]},
  9:{summary:'Sun rank 8 → 9. Sources disagree about the strongest response to the final question.',choices:[{context:'When she asks what it means to bear fruit',recommended:'Suggest taking time to think.',alternative:'Suggest not stressing over it.'}]},
  10:{summary:'Sun rank 9 → 10. This is Yumi’s relationship choice.',choices:[],routes:{romance:'Hug her.',friendship:'Leave the room.'}}
 },
 ayane:{
  1:{summary:'Sun rank 1: join music club from April 25. This selects Ayane instead of Yumi for the shared Sun link. Helping with cleanup raises Understanding.',choices:[]},
  2:{summary:'Sun rank 1 → 2. Guides disagree on one stat gate; bring a Sun Persona.',choices:[{context:'When she compares her talent to yours',recommended:'Say she has talent if Understanding is rank 3.'},{context:'When she faces cleanup alone',recommended:'Help her; this also raises Understanding.'}]},
  3:{summary:'Sun rank 2 → 3. Bring a Sun Persona.',choices:[{context:'When she wants to keep practicing',recommended:'Suggest leaving it for today.',points:3},{context:'When she lists other ways to help the club',recommended:'Praise her attitude.',points:2}]},
  4:{summary:'Sun rank 3 → 4. Sources disagree on rewards and some stat gates; Courage and Understanding rank 3 unlock useful choices.',choices:[{context:'When she struggles with a passage',recommended:'Ask whether she wants to give up if Courage is rank 3.',points:3},{context:'When she wants to practice outdoors',recommended:'Offer to accompany her; check the available stat-gated options.'},{context:'When she worries about distracting you',recommended:'Reassure her if Understanding is rank 3.'}]},
  5:{summary:'Sun rank 4 → 5. Sources disagree about the relative affinity of the options.',choices:[{context:'When she doubts she can do it',recommended:'Say it is okay to make mistakes if Understanding is rank 3.',alternative:'Encourage her if that option is unavailable.'}]},
  6:{summary:'Sun rank 5 → 6 has no dialogue prompts; the event advances when available.',choices:[]},
  7:{summary:'Sun rank 6 → 7. Speaking up raises Expression; the affinity reward for holding her requires Courage rank 3 according to a Golden-specific point table.',choices:[{context:'When the other members stay silent',recommended:'Stand up for Ayane to raise Expression.'},{context:'When she is upset',recommended:'Hold her if Courage is rank 3.',points:3}]},
  8:{summary:'Sun rank 7 → 8. This is Ayane’s relationship choice.',choices:[],routes:{romance:'Reveal your feelings.',friendship:'Change the subject.'}},
  9:{summary:'Sun rank 8 → 9 differs by relationship. Sources disagree on affinity values; the house invitation requires Courage rank 5.',choices:[],routes:{romance:'The house invitation requires Courage rank 5; other choices remain available.',friendship:'The friendship event has no dialogue prompts.'}},
  10:{summary:'Sun rank 9 → 10. The final event depends on the relationship route; sources list no point-sensitive responses.',choices:[],routes:{romance:'Continue the established romantic route.',friendship:'Continue the friendship route.'}}
 },
 fox:{
  1:{summary:'Hermit rank 1 begins at the shrine on May 5. Accept ema requests, fulfill them, then report back; accepting a request does not consume time, but ranking up does.',choices:[]},
  2:{summary:'Hermit rank 1 → 2: quest 7. Speak to the student in the first-floor school lobby, return upstairs the next day and say you read her letter, then speak to her once more on a later day.',choices:[]},
  3:{summary:'Hermit rank 2 → 3: quest 8. Give Meat Gum to the woman in the south shopping district. Chie can provide it on the school roof when available.',choices:[]},
  4:{summary:'Hermit rank 3 → 4: quest 9. Visit the dog at the riverbank and shopping district on successive dry days, approach gently, and give it a Beef Skewer when prompted.',choices:[]},
  5:{summary:'Hermit rank 4 → 5: quest 10. Decline the floodplain boy’s money and give him a Prize Sticker, then a sticker from Nanako; speak to him again on a later day.',choices:[]},
  6:{summary:'Hermit rank 5 → 6: quest 11. Offer to build the model for the man in the north shopping district, work on it at your desk over several evenings, and return it.',choices:[]},
  7:{summary:'Hermit rank 6 → 7: quest 12. Speak with the student on the school roof across several days; the documented options require Understanding, Expression and Courage rank 3.',choices:[]},
  8:{summary:'Hermit rank 7 → 8: quest 13. Complete quest 20 to bring the cat home first; quest 20 itself follows quest 18. Help the man at the floodplain over several days and provide a Red Goldfish.',choices:[]},
  9:{summary:'Hermit rank 8 → 9: quest 14. Help the floodplain woman locate her wallet. Show her the round wallet from the riverbank bush first; then retrieve the square wallet near the north shopping district shrine entrance.',choices:[]},
  10:{summary:'Hermit rank 9 → 10: quest 15. Unlock the beach by scooter, attempt sea fishing, then ask the riverbank angler about a better rod. Catch the River Guardian with an Inaba Jewel Bug, obtain the Deep-Sea Rod, and catch the Sea Guardian with a Genji Beetle. Rain improves the odds; sources disagree whether it is required.',choices:[]}
 },
 margaret:{
  1:{summary:'Empress rank 1: enter the Velvet Room from May 19 with Knowledge rank 3. Later ranks require showing Margaret requested Personas with specific skills; visits do not consume a time slot.',choices:[]},
  2:{summary:'Empress rank 1 → 2: show Ippon-Datara with Sukukaja. One fusion uses Sylph with Sukukaja plus Archangel; protagonist level 17 is needed to fuse it.',choices:[]},
  3:{summary:'Empress rank 2 → 3: show Matador with Mahama. Fuse a level 19 Anzu that knows Mahama with Berith, inheriting the skill; fusion requires protagonist level 24.',choices:[]},
  4:{summary:'Empress rank 3 → 4: show Gdon with Rampage. One option is Ares at level 28 with Rampage plus Shiisaa; Gdon fusion requires protagonist level 31.',choices:[]},
  5:{summary:'Empress rank 4 → 5: show Neko Shogun with Bufula. Pass Bufula through Kusi Mitama, then cross-fuse it with Ara, Saki and Nigi Mitama. Cross fusion unlocks July 20; protagonist level 32 is required.',choices:[]},
  6:{summary:'Empress rank 5 → 6: show Black Frost with Auto-Sukukaja. Pass the skill from level 20 Anzu through Jack Frost, then use the five-Persona Black Frost fusion. Protagonist level 38 is required to fuse it.',choices:[]},
  7:{summary:'Empress rank 6 → 7: show Yatagarasu with Megido. Pass Megido from Taotie through Ares, then fuse Ares with Black Frost. Protagonist level 40 is required for the final fusion.',choices:[]},
  8:{summary:'Empress rank 7 → 8: show Yatsufusa with Mediarama. Use the five-Persona star fusion and inherit Mediarama from Thoth at level 47. The final fusion requires protagonist level 49.',choices:[]},
  9:{summary:'Empress rank 8 → 9: show Ganesha with Tetrakarn. One solution fuses Decarabia carrying Tetrakarn with Cu Chulainn; protagonist level 50 is required.',choices:[]},
  10:{summary:'Empress rank 9 → 10: show Trumpeter with Mind Charge. For the six-Persona fusion, pass Mind Charge from a level 38 Taotie; protagonist level 67 is required. Consult the full guide for all ingredients.',choices:[]}
 },
 shu:{
  1:{summary:'Tower rank 1 starts with the tutoring job, available from May 25 and requiring Understanding rank 5.',choices:[{context:'When choosing what to teach',recommended:'Physical education also raises Diligence; the subjects raise Knowledge and Expression.'}]},
  2:{summary:'Tower rank 1 → 2. Bring a Tower Persona. Optional answers require Knowledge rank 4 and Diligence rank 5.',choices:[{context:'When he asks if you understand a term',recommended:'Say you do if Knowledge is rank 4.',points:2},{context:'When tutoring time runs out',recommended:'Offer to stay if Diligence is rank 5.',points:2}]},
  3:{summary:'Tower rank 2 → 3. Bring a Tower Persona.',choices:[{context:'When he asks about your school',recommended:'Call it boring.',points:3},{context:'When he comments on living in town',recommended:'Mention that it is the countryside.',points:3}]},
  4:{summary:'Tower rank 3 → 4. Sources differ on the second affinity value.',choices:[{context:'When he complains about learning',recommended:'Say that is how things are.',points:2},{context:'When he speaks about school',recommended:'Say he is not alone if Courage is rank 4; this also raises Courage.'}]},
  5:{summary:'Tower rank 4 → 5. Guides disagree about one answer; Golden-specific point tables favor offering help.',choices:[{context:'When he asks about bullying',recommended:'Say there is none.',points:2},{context:'When he questions whether it counts as bullying',recommended:'Offer to take care of it; sources disagree about this answer.'},{context:'When he worries about discussing unrelated things',recommended:'Say you do not mind; this also raises Understanding.',points:2}]},
  6:{summary:'Tower rank 5 → 6. Bring a Tower Persona.',choices:[{context:'When he asks whether you tutor only for pay',recommended:'Say that is not the reason.',points:3}]},
  7:{summary:'Tower rank 6 → 7. Sources differ on affinity values for the conversation topics.',choices:[{context:'When he changes the subject',recommended:'Discuss your preferences in a partner; this also raises Courage.'}]},
  8:{summary:'Tower rank 7 → 8. Sources differ on some affinity amounts. An additional visit is needed before rank 9.',choices:[{context:'When he asks if you know someone like that',recommended:'Point to yourself.'},{context:'When he looks troubled',recommended:'Cheer him up if Expression is rank 5.',alternative:'Ask what worries him if that option is unavailable.'}]},
  9:{summary:'Tower rank 8 → 9 requires an extra tutoring scene after rank 8 that does not itself raise the rank. The rank 9 dialogue does not affect affinity.',choices:[{context:'When he becomes upset near the end',recommended:'Reason with him gently to raise Diligence.'}]},
  10:{summary:'Tower rank 9 → 10. The listed final responses have equal affinity.',choices:[]}
 },
 eri:{
  1:{summary:'Temperance rank 1 begins on your second daycare shift. Apply at the town job board and take the bus to work.',choices:[]},
  2:{summary:'Temperance rank 1 → 2. Bring a Temperance Persona for the listed affinity.',choices:[{context:'When Eri asks whether you like children',recommended:'Say you dislike kids.',points:3}]},
  3:{summary:'Temperance rank 2 → 3. Bring a Temperance Persona.',choices:[{context:'When Eri guesses Yuuta misses his father',recommended:'Say probably.',alternative:'Say you do not know.',points:2}]},
  4:{summary:'Temperance rank 3 → 4. Bring a Temperance Persona.',choices:[{context:'When she asks whether her idea is wonderful',recommended:'Agree with her.',points:3},{context:'When she wants to return to the city',recommended:'Suggest letting it go.',points:2}]},
  5:{summary:'Temperance rank 4 → 5. Sources list no point-sensitive responses.',choices:[]},
  6:{summary:'Temperance rank 5 → 6. Bring a Temperance Persona.',choices:[{context:'When she wonders what a child wants',recommended:'Suggest the Featherman show.',points:3}]},
  7:{summary:'Temperance rank 6 → 7. Bring a Temperance Persona.',choices:[{context:'When she wonders whether he is afraid',recommended:'Say both are afraid.',points:3},{context:'When she worries he hates her presence',recommended:'Reassure her that is untrue.',points:3}]},
  8:{summary:'Temperance rank 7 → 8. Sources list no point-sensitive responses.',choices:[]},
  9:{summary:'Temperance rank 8 → 9. Bring a Temperance Persona.',choices:[{context:'When she asks whether you were hurt',recommended:'Say you are fine.',points:3},{context:'When she calls him a sweet boy',recommended:'Agree.',alternative:'Say she is a doting parent.',points:3},{context:'When she wonders why it took so long',recommended:'Say it is never too late.',points:3}]},
  10:{summary:'Temperance rank 9 → 10. Bring a Temperance Persona.',choices:[{context:'When she describes their plans',recommended:'Say it is for the best.',alternative:'Say you will be lonely.',points:3}]}
 },
 sayoko:{
  1:{summary:'Devil rank 1 begins on your second hospital cleaning shift. The job opens May 25 and requires Diligence rank 3.',choices:[]},
  2:{summary:'Devil rank 1 → 2. Bring a Devil Persona for the listed affinity.',choices:[{context:'When she offers to study together',recommended:'Ask what she means.',alternative:'Say you are not interested.',points:2}]},
  3:{summary:'Devil rank 2 → 3. Bring a Devil Persona.',choices:[{context:'When she asks why you work there',recommended:'Say it is for the money.',points:3},{context:'When she asks if you have a girlfriend',recommended:'Say yes.',alternative:'Say she is in front of you.',points:2},{context:'When she asks if you understand her implication',recommended:'Tell her to stop.',points:3}]},
  4:{summary:'Devil rank 3 → 4 introduces a prerequisite for the Death Social Link. Bring a Devil Persona.',choices:[{context:'When she asks you not to inquire',recommended:'Any listed response gives the same affinity.',points:2}]},
  5:{summary:'Devil rank 4 → 5. Bring a Devil Persona.',choices:[{context:'When she describes an insult',recommended:'Compare it to a soap opera.',points:2},{context:'When she questions her purpose',recommended:'Comfort her if Understanding is rank 5.',alternative:'Cheer her up for fewer points.',points:3}]},
  6:{summary:'Devil rank 5 → 6. Sources list no point-sensitive responses.',choices:[]},
  7:{summary:'Devil rank 6 → 7. Bring a Devil Persona.',choices:[{context:'When she appears exhausted',recommended:'Encourage her to hang in there.',points:3}]},
  8:{summary:'Devil rank 7 → 8 has no dialogue choice according to the sources.',choices:[]},
  9:{summary:'Devil rank 8 → 9. Sources list no point-sensitive responses.',choices:[]},
  10:{summary:'Devil rank 9 → 10. Either listed response has the same outcome.',choices:[]}
 },
 adachi:{
  1:{summary:'Jester rank 1: from May 13, talk to Adachi at Junes during the day and accept his invitation.',choices:[]},
  2:{summary:'Jester rank 1 → 2 takes place during the day. Bring a Jester Persona for the listed affinity.',choices:[{context:'When he complains about a long conversation',recommended:'Agree that it sounds annoying.',points:3}]},
  3:{summary:'Jester rank 2 → 3 takes place at night. Bring a Jester Persona.',choices:[{context:'When he apologizes for using you',recommended:'Invite him to visit for real.',points:2},{context:'When he wonders whether it would be strange',recommended:'Mention that you cook well.',points:3}]},
  4:{summary:'Jester rank 3 → 4 takes place at night. Bring a Jester Persona.',choices:[{context:'When he asks whether Dojima praises your help',recommended:'Say no.',points:2},{context:'When Nanako praises Adachi',recommended:'Say you were surprised.',points:3}]},
  5:{summary:'Jester rank 4 → 5 takes place at night. Bring a Jester Persona.',choices:[{context:'When he stresses efficiency',recommended:'Agree with him.',points:3}]},
  6:{summary:'Jester rank 5 → 6 takes place during the day. Reach this rank by November 1 for later progression.',choices:[{context:'When he talks about enjoying time alone',recommended:'Agree with him.',points:3}]},
  7:{summary:'Jester rank 6 → 7 advances through the story after reaching rank 6 in time. Dialogue here does not affect affinity.',choices:[]},
  8:{summary:'Jester rank 7 → 8 is story-driven on an eligible route. On December 7, accept the opportunity to see him alone to keep the later Hunger route available; otherwise that route stops at rank 8. Earlier story decisions also affect the route.',choices:[]},
  9:{summary:'Hunger rank 8 → 9 is story-driven on the eligible route after the December 7 solo visit. The alternate Jester route follows a different ending.',choices:[]},
  10:{summary:'Hunger rank 9 → 10 occurs during the true-ending path on March 20. The alternate Jester path can end the game early; consult the source before committing to that route.',choices:[]}
 },
 naoki:{
  1:{summary:'Hanged Man rank 1 requires Understanding rank 3. From early June, speak to Naoki on several days at school and return his handkerchief.',choices:[]},
  2:{summary:'Hanged Man rank 1 → 2. Bring a Hanged Man Persona; sources disagree on some affinity amounts.',choices:[{context:'When he mentions eating nearby less often',recommended:'Ask if he is tired of the food.'},{context:'When he asks about an admirable life',recommended:'Say making parents happy.',alternative:'Say you do not know.'}]},
  3:{summary:'Hanged Man rank 2 → 3. Sources disagree on the relative rewards for some responses.',choices:[{context:'When he laughs during your conversation',recommended:'Share an embarrassing story of your own.'},{context:'When he reacts to gossip',recommended:'Offer to confront the people talking.'}]},
  4:{summary:'Hanged Man rank 3 → 4. Bring a Hanged Man Persona.',choices:[{context:'When he looks distressed',recommended:'Stand up to the woman if Courage is rank 4.',alternative:'Flatter her if Expression is rank 4.',points:3},{context:'When he apologizes for the awkwardness',recommended:'Say it is not his fault.'}]},
  5:{summary:'Hanged Man rank 4 → 5. Bring a Hanged Man Persona.',choices:[{context:'When he considers his future',recommended:'Say the idea sounds good.',points:3}]},
  6:{summary:'Hanged Man rank 5 → 6. Sources disagree on whether another answer is equally rewarding.',choices:[{context:'When he asks whether he deserves pity',recommended:'Say he is not the only one.',points:3}]},
  7:{summary:'Hanged Man rank 6 → 7. Sources disagree about the relative value of the answers.',choices:[{context:'When he apologizes for before',recommended:'Say you do not mind.',points:3},{context:'When he wonders how to move forward',recommended:'Suggest taking action.'}]},
  8:{summary:'Hanged Man rank 7 → 8. Sources disagree on whether another response gives the same reward.',choices:[{context:'When he calls you and Yosuke nosy',recommended:'Say you cannot ignore him.',points:3}]},
  9:{summary:'Hanged Man rank 8 → 9. Sources disagree on the relative rewards; one option requires Understanding rank 5.',choices:[{context:'When he compares his feelings with actors’ reactions',recommended:'Say people are different.'},{context:'When he struggles to express himself',recommended:'Encourage him to let it out if Understanding is rank 5.',alternative:'Without that stat, say she can hear him.'}]},
  10:{summary:'Hanged Man rank 9 → 10. Bring a Hanged Man Persona.',choices:[{context:'When he thanks you',recommended:'Say you did not do anything.',points:3}]}
 },
 hisano:{
  1:{summary:'Death rank 1 requires Devil rank 4. Meet Hisano at the flood plain on a dry Sunday or holiday to begin.',choices:[]},
  2:{summary:'Death rank 1 → 2 advances when you meet her; dialogue choices do not affect progression.',choices:[]},
  3:{summary:'Death rank 2 → 3 advances when you meet her; dialogue choices do not affect progression.',choices:[]},
  4:{summary:'Death rank 3 → 4 advances when you meet her; dialogue choices do not affect progression.',choices:[]},
  5:{summary:'Death rank 4 → 5 advances when you meet her; dialogue choices do not affect progression.',choices:[]},
  6:{summary:'Death rank 5 → 6 advances when you meet her. Before the next rank, obtain a letter from Daidara at the weapon shop.',choices:[]},
  7:{summary:'Death rank 6 → 7 requires the letter from Daidara. Return to Hisano after collecting it.',choices:[]},
  8:{summary:'Death rank 7 → 8 advances when you meet her; dialogue choices do not affect progression.',choices:[]},
  9:{summary:'Death rank 8 → 9 advances when you meet her; dialogue choices do not affect progression.',choices:[]},
  10:{summary:'Death rank 9 → 10 advances when you meet her; dialogue choices do not affect progression.',choices:[]}
 },
 ai:{
  1:{summary:'Moon rank 1 requires Strength rank 4 and Courage rank 3. Accept Ai’s invitation at school.',choices:[]},
  2:{summary:'Moon rank 1 → 2. Bring a Moon Persona for the listed affinity.',choices:[{context:'When the store has nothing new',recommended:'Suggest returning another time.',points:3},{context:'When she asks you to buy her a drink',recommended:'Tell her to buy it herself.',points:3}]},
  3:{summary:'Moon rank 2 → 3. A later answer can reverse the link by one rank.',choices:[{context:'When she asks what to do instead',recommended:'Suggest relaxing.',points:3},{context:'After she rejects someone',recommended:'Ask her to be nicer.',alternative:'Suggest she could have talked to him. Calling her cruel reverses the link.'}]},
  4:{summary:'Moon rank 3 → 4. Bring a Moon Persona; the first choice also helps Strength.',choices:[{context:'When the conversation turns offensive',recommended:'Intervene.',points:3},{context:'When Ai falls silent',recommended:'Ask if she heard them.',alternative:'Suggest leaving.',points:3}]},
  5:{summary:'Moon rank 4 → 5. Refusing her request reverses the link by one rank.',choices:[{context:'When she thanks you',recommended:'Acknowledge her thanks.',points:2},{context:'When she doubts her appeal',recommended:'Encourage her confidence.',points:3},{context:'When she asks you to find out someone’s preference',recommended:'Agree to help.'}]},
  6:{summary:'Moon rank 5 → 6 determines which route follows. The temporary romance cannot become the lasting romance at rank 10.',choices:[],routes:{romance:'For the later lasting romance, stay silent at her first proposal and question the second proposal; decide at rank 10. Offering to date now starts the temporary route.',friendship:'The normal route also permits friendship at rank 10. The temporary route can end in friendship if the link survives rank 9.'}},
  7:{summary:'Moon rank 6 → 7 differs by the route chosen at rank 6. Bring a Moon Persona.',choices:[{context:'Normal route: when she apologizes for taking your time',recommended:'Say you do not mind.',points:3},{context:'Normal route: when she asks why',recommended:'Say you are friends.',alternative:'Suggest she has a crush on you.',points:3},{context:'Temporary route: when she asks about clothing',recommended:'Suggest cute or sexy clothes.',points:3},{context:'Temporary route: when she seeks agreement and reassurance',recommended:'Agree, then reassure her; each answer gives +3.',points:3}]},
  8:{summary:'Moon rank 7 → 8 differs by route. Bring a Moon Persona.',choices:[{context:'Normal route: when she reflects on her feelings',recommended:'Say that such feelings are common.',points:3},{context:'Temporary route: when she asks about love and being needed',recommended:'Answer both questions reassuringly; each answer gives +3.',points:3}]},
  9:{summary:'Moon rank 8 → 9 differs by route. On the temporary route, rejecting friendship at the final prompt permanently breaks the link.',choices:[{context:'Normal route: when Ai is in danger',recommended:'Help her.'},{context:'Normal route: after she apologizes',recommended:'Ask if she is all right.',alternative:'Tell her she was reckless.',points:3},{context:'Temporary route: when she doubts her worth',recommended:'Reassure her or say she determines her own worth.',points:3},{context:'Temporary route: when she asks to remain friends',recommended:'Agree to remain friends.',alternative:'Say you knew; asking for time apart breaks the link.',points:3}]},
  10:{summary:'Moon rank 9 → 10. The normal route offers a lasting relationship or friendship; the temporary route ends in friendship if the link was preserved.',choices:[],routes:{romance:'On the normal route, accept her at the final choice.',friendship:'On the normal route, decline; the preserved temporary route also concludes as friends.'}}
 },
 dojima:{
  1:{summary:'Hierophant rank 1 begins through the story on May 6.',choices:[]},
  2:{summary:'Hierophant rank 1 → 2 requires Expression rank 2. Bring a Hierophant Persona for the listed affinity.',choices:[{context:'When asked about after-school activities',recommended:'Say you have been working.',points:3},{context:'When he says you have little in common',recommended:'Ask him about himself.',points:3},{context:'When he compares you to a younger brother',recommended:'Say that comparison is a stretch.',alternative:'Asking whether to call him big brother may give fewer hidden points.',points:3}]},
  3:{summary:'Hierophant rank 2 → 3. Bring a Hierophant Persona.',choices:[{context:'When he doubts his place in the family',recommended:'Reassure him that he is family.',alternative:'Say you do not understand.',points:3}]},
  4:{summary:'Hierophant rank 3 → 4. Guides disagree whether Expression rank 3 is needed here or for the following rank. Bring a Hierophant Persona.',choices:[{context:'When he asks how you take coffee',recommended:'Ask for cream.',alternative:'Ask him to surprise you.',points:3},{context:'When he offers to bring it to you',recommended:'Say he does not need to do that.',points:3}]},
  5:{summary:'Hierophant rank 4 → 5. Guides disagree whether Expression rank 3 or 4 is needed here; raise it to 4 to satisfy both accounts. Bring a Hierophant Persona.',choices:[{context:'When he apologizes',recommended:'Offer to help.',points:3},{context:'When he says to go to sleep',recommended:'Ask if he is okay.',alternative:'Ask about Nanako.',points:3}]},
  6:{summary:'Hierophant rank 5 → 6. One Golden-specific point table lists an Expression rank 4 gate here; other guides place it at the previous rank. Bring a Hierophant Persona.',choices:[{context:'When he wants to stop the conversation',recommended:'Suggest going outside.',points:3}]},
  7:{summary:'Hierophant rank 6 → 7. Bring a Hierophant Persona.',choices:[{context:'When he says he can do something any time',recommended:'Ask whether this is more important.',points:2}]},
  8:{summary:'Hierophant rank 7 → 8. Bring a Hierophant Persona.',choices:[{context:'When his hands are full',recommended:'Offer coffee.',points:3},{context:'When he asks whether you understand why',recommended:'Call him a coward if Courage is rank 5.',alternative:'The other listed responses yield less affinity.',points:3}]},
  9:{summary:'Hierophant rank 8 → 9. Bring a Hierophant Persona.',choices:[{context:'When he apologizes for bringing you along',recommended:'Say it was fun.',points:3},{context:'When he explains his absence',recommended:'Ask whether it was hard.',alternative:'Asking whether he has stopped running may give fewer hidden points.',points:3}]},
  10:{summary:'Hierophant rank 9 → 10. Bring a Hierophant Persona.',choices:[{context:'When he gives you a personal mug',recommended:'Say your name is not necessary.',alternative:'Thanking him may give fewer hidden points.',points:3},{context:'When he asks you to look after Nanako',recommended:'Any of the listed responses have equal affinity.',points:3}]}
 },
 nanako:{
  1:{summary:'Justice rank 1 begins through the story on May 3.',choices:[]},
  2:{summary:'Justice rank 1 → 2. Bring a Justice Persona for the listed affinity.',choices:[{context:'When she hesitates to ask something',recommended:'Encourage her to ask.',points:3},{context:'When she asks if you are an only child',recommended:'Answer yes.',alternative:'Answer no, then say you have her.',points:3}]},
  3:{summary:'Justice rank 2 → 3. Bring a Justice Persona.',choices:[{context:'When she worries about disappointing her dad',recommended:'Offer to buy the item.',alternative:'Offer to go together.',points:3},{context:'When she looks sad',recommended:'Say it is not her fault if Expression is rank 3.',points:3}]},
  4:{summary:'Justice rank 3 → 4 requires Expression rank 3. Bring a Justice Persona.',choices:[{context:'When she nods happily',recommended:'Ask whether there is anything else.',points:3},{context:'When she asks what happens after death',recommended:'Answer that people go to heaven.',points:3},{context:'When she asks why people do bad things',recommended:'Say you do not know.',points:2},{context:'When she asks about her dad’s priorities',recommended:'Say he is protecting her.',points:2}]},
  5:{summary:'Justice rank 4 → 5. Bring a Justice Persona.',choices:[{context:'When she asks what real family means',recommended:'Describe someone you love a lot.',points:3},{context:'When she worries about her father',recommended:'Ask whether he said that.',points:3},{context:'When deciding how to help',recommended:'Listen to her if Understanding is rank 3.',alternative:'Talk with her for fewer points.',points:3}]},
  6:{summary:'Justice rank 5 → 6 requires Expression rank 5. Bring a Justice Persona.',choices:[{context:'When she is about to cry',recommended:'Make the promise.',points:2},{context:'When she worries he cannot come',recommended:'Offer to ask him together.',alternative:'Say he will come.',points:3}]},
  7:{summary:'Justice rank 6 → 7. One response also helps the Hierophant link.',choices:[{context:'When Dojima asks what happened',recommended:'Offer to look for her together; the guide reports +2 toward Hierophant.'},{context:'When Nanako speaks to you',recommended:'Suggest going home.',points:3}]},
  8:{summary:'Justice rank 7 → 8. Bring a Justice Persona.',choices:[{context:'When she worries about a lost item',recommended:'Offer to help look.',points:3},{context:'When she asks why her dad stopped smiling',recommended:'Say he is lonely too.',alternative:'Say it is because she is lonely.',points:3}]},
  9:{summary:'Justice rank 8 → 9. The listed responses to the last two questions have equal affinity.',choices:[{context:'When she says she loves her dad',recommended:'Say he loves her too.',alternative:'Say you know.',points:3}]},
  10:{summary:'Justice rank 9 → 10. Bring a Justice Persona.',choices:[{context:'When she asks for a salad',recommended:'Agree to make it.',points:3},{context:'When she proposes working hard together',recommended:'Agree enthusiastically.',points:3}]}
 },
 kanji:{
  1:{summary:'Emperor rank 1: after June 9, follow the school lead and speak with Kanji to begin.',choices:[]},
  2:{summary:'Emperor rank 1 → 2. Bring an Emperor Persona for the listed affinity.',choices:[{context:'When he worries about his mother',recommended:'Suggest apologizing to her.',alternative:'Suggest that he change.',points:3}]},
  3:{summary:'Emperor rank 2 → 3. The sources list no point-sensitive answers in this conversation.',choices:[]},
  4:{summary:'Emperor rank 3 → 4. Bring an Emperor Persona for the listed affinity.',choices:[{context:'When he asks what his mother said',recommended:'Say she said plenty.',points:3},{context:'When he prepares to leave',recommended:'Offer to go with him.',alternative:'Discourage violence.',points:3},{context:'When he apologizes for involving you',recommended:'Ask about giving the child a replacement.',points:3}]},
  5:{summary:'Emperor rank 4 → 5. Bring an Emperor Persona for the listed affinity.',choices:[{context:'When he says he was called cool',recommended:'Tell him it was impressive.',points:3}]},
  6:{summary:'Emperor rank 5 → 6. The sources list no point-sensitive answers in this conversation.',choices:[]},
  7:{summary:'Emperor rank 6 → 7. The responses to his first question have equal listed affinity; the other choice is neutral.',choices:[]},
  8:{summary:'Emperor rank 7 → 8. Bring an Emperor Persona for the listed affinity.',choices:[{context:'When an officer asks him to come along',recommended:'Defend Kanji.',alternative:'Ask for a warrant.',points:3},{context:'When the officer doubts the explanation',recommended:'Encourage Kanji to speak.',alternative:'Ask the officer to believe it.',points:3}]},
  9:{summary:'Emperor rank 8 → 9. Bring an Emperor Persona for the listed affinity.',choices:[{context:'When he describes a visit',recommended:'Ask how it went.',alternative:'Ask why he had not gone earlier.',points:3},{context:'When he talks about acceptance',recommended:'Encourage him to find more people who accept him.',alternative:'Say you are happy for him.',points:3}]},
  10:{summary:'Emperor rank 9 → 10. The sources list no point-sensitive answers in this conversation.',choices:[]}
 },
 marie:{
  1:{summary:'Aeon rank 1: from April 18, listen to Marie’s request in the Velvet Room.',choices:[]},
  2:{summary:'Aeon rank 1 → 2. The sources list no point-bearing dialogue choices in this event; choose freely.',choices:[]},
  3:{summary:'Aeon rank 2 → 3. Bring an Aeon Persona for the listed affinity.',choices:[{context:'When asked what you do in the city',recommended:'All three responses have equal listed affinity.',points:3},{context:'When she asks whether she is included',recommended:'Suggest hurrying.',alternative:'Ask whether she is going.',points:3}]},
  4:{summary:'Aeon rank 3 → 4. Bring an Aeon Persona for the listed affinity.',choices:[{context:'When asked whether you tire of showing her around',recommended:'Say it is fun.',alternative:'Say it is your duty.',points:3}]},
  5:{summary:'Aeon rank 4 → 5 requires Rise to have joined the team, from July 24. The sources list no point-bearing choices.',choices:[]},
  6:{summary:'Aeon rank 5 → 6 requires an additional afternoon with Marie after rank 5. Bring an Aeon Persona.',choices:[{context:'When discussing whether an object can help',recommended:'Mention its material.',alternative:'Ask if it is sold somewhere.',points:3}]},
  7:{summary:'Aeon rank 6 → 7. The sources list no point-bearing dialogue choices in this event.',choices:[]},
  8:{summary:'Aeon rank 7 → 8. The sources list no point-bearing dialogue choices in this event.',choices:[]},
  9:{summary:'Aeon rank 8 → 9. Bring an Aeon Persona for the listed affinity.',choices:[{context:'When discussing making more memories',recommended:'Offer to help.',alternative:'The other two answers have the same listed affinity.',points:3}],routes:{romance:'Express love, then hug her to confirm the relationship.',friendship:'Choose the friendship response, or decline the hug after choosing love.'}},
  10:{summary:'Aeon rank 9 → 10 requires an additional afternoon together after rank 9. The conversation differs by relationship route.',choices:[{context:'Romance route: when she looks around your room',recommended:'Any of the listed responses earn the same affinity.',points:3},{context:'Romance route: discussing future memories',recommended:'Offer reassurance.',alternative:'Say that many memories will not do it.',points:3},{context:'Friendship route: when she thanks you for helping',recommended:'Say it was fun.',points:3}],routes:{romance:'Continue the established romantic route.',friendship:'The final conversation follows the friendship route.'}}
 },
 yosuke:{
  1:{summary:'Magician rank 1 begins automatically through the story on April 16.',choices:[]},
  2:{summary:'Magician rank 1 → 2. Bring a Magician Persona for the listed affinity.',choices:[{context:'When he apologizes for being well known around town',recommended:'Acknowledge that it must be difficult.',points:3}]},
  3:{summary:'Magician rank 2 → 3. Bring a Magician Persona for the listed affinity.',choices:[{context:'When he compares himself to Teddie',recommended:'Joke that he looks hairier.',points:3}]},
  4:{summary:'Magician rank 3 → 4. Bring a Magician Persona for the listed affinity.',choices:[{context:'When he is tired of handling complaints',recommended:'Tell him he is impressive.',points:3},{context:'When he says he has to do what he can',recommended:'Encourage his determination.',points:3}]},
  5:{summary:'Magician rank 4 → 5. Bring a Magician Persona for the listed affinity.',choices:[{context:'When he asks about what is under your futon',recommended:'Answer affirmatively.',alternative:'Respond with confusion.',points:3},{context:'When he asks about inviting someone over',recommended:'Say you will soon.',points:3}]},
  6:{summary:'Magician rank 5 → 6. Bring a Magician Persona for the listed affinity.',choices:[{context:'When he thanks you for being there',recommended:'Respond that it was no problem.',alternative:'The other two responses have equal listed affinity.',points:3},{context:'When he discusses outsiders',recommended:'Agree with him.',alternative:'Compliment his maturity.',points:3}]},
  7:{summary:'Magician rank 6 → 7. The sources list no point-sensitive answers in this conversation.',choices:[]},
  8:{summary:'Magician rank 7 → 8. The sources list no point-sensitive answers in this conversation.',choices:[]},
  9:{summary:'Magician rank 8 → 9. Bring a Magician Persona. Sources disagree on the exact bonus for the first choice.',choices:[{context:'When he smiles sadly',recommended:'Try to cheer him up.'},{context:'When he reflects on being important to someone',recommended:'The three listed responses have equal affinity.',points:3}]},
  10:{summary:'Magician rank 9 → 10. The sources list no point-sensitive answers in this conversation.',choices:[]}
 },
 chie:{
  1:{summary:'Chariot rank 1 begins automatically through the story on April 18.',choices:[]},
  2:{summary:'Chariot rank 1 → 2. Bring a Chariot Persona for the listed affinity.',choices:[{context:'When she suggests training',recommended:'Agree with her.',points:3},{context:'When she checks whether you mind',recommended:'Say you are okay with it.',points:3}]},
  3:{summary:'Chariot rank 2 → 3. Bring a Chariot Persona for the listed affinity.',choices:[{context:'When she asks if her reaction is funny',recommended:'Call it feminine.',alternative:'Call it cute if Courage is at least 3.',points:3}]},
  4:{summary:'Chariot rank 3 → 4. Bring a Chariot Persona for the listed affinity.',choices:[{context:'When another person speaks about Yukiko',recommended:'Tell him to stop criticizing her if Courage is rank 3.',alternative:'Tell him it is none of his business for fewer points.',points:3},{context:'When deciding how to respond',recommended:'Make a joke.',alternative:'Hold Chie’s hand if Courage is rank 3.',points:3}]},
  5:{summary:'Chariot rank 4 → 5. The available answers to the two point-bearing questions have equal listed affinity.',choices:[]},
  6:{summary:'Chariot rank 5 → 6. Bring a Chariot Persona for the listed affinity.',choices:[{context:'When she condemns people ganging up on the weak',recommended:'Agree with her.',points:3},{context:'When she proposes making them apologize',recommended:'Agree to help.',points:3}]},
  7:{summary:'Chariot rank 6 → 7. One initial option requires Courage rank 4; both choices there are equal.',choices:[{context:'When she apologizes for causing trouble',recommended:'Reassure her it was no trouble.',points:2}]},
  8:{summary:'Chariot rank 7 → 8. The listed responses to her self-reflection have equal affinity.',choices:[]},
  9:{summary:'Chariot rank 8 → 9. Bring a Chariot Persona for the listed affinity.',choices:[{context:'When she questions her actions',recommended:'Reassure her that she protected someone.',alternative:'Say things turned out all right.',points:3}],routes:{romance:'Ask her to be your girlfriend.',friendship:'Choose the response that you are counting on her.'}},
  10:{summary:'Chariot rank 9 → 10. The conversation differs by your relationship route.',choices:[{context:'Romance route: when comparing your old room',recommended:'Say it was messier or about the same.',points:3},{context:'Romance route: when she suggests something together',recommended:'Respond positively.',points:3}],routes:{romance:'Continue the established romantic route.',friendship:'The final conversation follows the friendship route.'}}
 },
 yukiko:{
  1:{summary:'Priestess rank 1 begins through the story on May 17.',choices:[]},
  2:{summary:'Priestess rank 1 → 2. Bring a Priestess Persona. Sources disagree on the first answer’s exact bonus.',choices:[{context:'When she mentions job qualifications',recommended:'Ask whether she plans to apply.'},{context:'When she suggests a decorating career',recommended:'Say the idea sounds good.',points:3}]},
  3:{summary:'Priestess rank 2 → 3. Bring a Priestess Persona.',choices:[{context:'When she considers different eggs',recommended:'Ask if she is making dinner at the inn.',points:3},{context:'When she intends to practice',recommended:'Wish her luck.',points:3},{context:'When she asks for your help',recommended:'Enthusiastically agree if Courage is rank 4.',alternative:'Say you do not mind for fewer points.',points:3}]},
  4:{summary:'Priestess rank 3 → 4. Bring a Priestess Persona.',choices:[{context:'When a strong smell appears',recommended:'Suggest eating if Courage is rank 3.',alternative:'The other responses give fewer points.',points:3},{context:'When Yukiko looks sad',recommended:'Encourage her to try again.',points:3},{context:'When she apologizes for taking your time',recommended:'Say you are having fun.',points:3}]},
  5:{summary:'Priestess rank 4 → 5. Bring a Priestess Persona.',choices:[{context:'When she looks at furniture',recommended:'Ask what it is for.',points:3}]},
  6:{summary:'Priestess rank 5 → 6. Bring a Priestess Persona.',choices:[{context:'When she says the list is ready',recommended:'Ask whether she has improved.',points:2},{context:'When her cooking differs from the book',recommended:'Encourage her to keep practicing.',points:3},{context:'When she wonders why others worry',recommended:'Say they care about her.',points:3}]},
  7:{summary:'Priestess rank 6 → 7. Bring a Priestess Persona.',choices:[{context:'When she apologizes for a misunderstanding',recommended:'Say it is okay.',alternative:'Say they are not mistaken.',points:3}]},
  8:{summary:'Priestess rank 7 → 8. Bring a Priestess Persona.',choices:[{context:'When she asks if she was scary',recommended:'Say she was cool.',alternative:'Say she could have said more.',points:3}]},
  9:{summary:'Priestess rank 8 → 9. Bring a Priestess Persona.',choices:[{context:'When she asks what you will wish for',recommended:'Wish for everyone.',alternative:'Wish for her.',points:3}],routes:{romance:'Tell her you like her romantically.',friendship:'Choose the classmate or friend response.'}},
  10:{summary:'Priestess rank 9 → 10. Both relationship versions have neutral choices.',choices:[],routes:{romance:'Continue the established romantic route.',friendship:'The final conversation follows the friendship route.'}}
 },
 rise:{
  1:{summary:'Lovers rank 1 begins through the story on July 23.',choices:[]},
  2:{summary:'Lovers rank 1 → 2. Bring a Lovers Persona.',choices:[{context:'When she feels awkward eating alone',recommended:'Suggest takeout.',alternative:'Ask whether she eats out.',points:3}]},
  3:{summary:'Lovers rank 2 → 3. The choices about walking around have equal listed affinity.',choices:[]},
  4:{summary:'Lovers rank 3 → 4. Bring a Lovers Persona.',choices:[{context:'When Rise becomes worried',recommended:'Take her hand and run.',alternative:'Call the police.',points:3},{context:'When she looks desperate',recommended:'Go along with her.',points:3},{context:'When she apologizes for a story she told',recommended:'Say you do not mind.',alternative:'React with surprise.',points:3}]},
  5:{summary:'Lovers rank 4 → 5. Bring a Lovers Persona.',choices:[{context:'When she asks whether you push yourself too hard',recommended:'Say it happens often or sometimes.',points:3},{context:'When she asks why you spend time with her',recommended:'Say no to her suggestion.',alternative:'Say you do not know.',points:3}]},
  6:{summary:'Lovers rank 5 → 6. Bring a Lovers Persona.',choices:[{context:'When she worries about expectations',recommended:'Ask if she is having second thoughts.',alternative:'Say the person will understand if Understanding is rank 5.',points:3},{context:'When she asks whether something sounds fun',recommended:'Respond positively.',alternative:'Ask whether she is serious.',points:3}]},
  7:{summary:'Lovers rank 6 → 7. Bring a Lovers Persona.',choices:[{context:'When she mentions being a former idol',recommended:'Say that part does not matter.',points:3},{context:'When she looks helpless',recommended:'Move closer or cheer her up.',alternative:'Laugh it off if Courage is rank 5.',points:3}]},
  8:{summary:'Lovers rank 7 → 8. The conversation includes a relationship decision.',choices:[],routes:{romance:'Hold her when the important moment appears.',friendship:'Stand there instead.'}},
  9:{summary:'Lovers rank 8 → 9. The listed responses to her question have equal affinity.',choices:[]},
  10:{summary:'Lovers rank 9 → 10. The scene depends on the relationship route; the sources list no point-sensitive responses.',choices:[],routes:{romance:'Continue the established romantic route.',friendship:'The final conversation follows the friendship route.'}}
 },
 naoto:{
  1:{summary:'Fortune rank 1: from October 21, follow the school and shopping-district lead; Knowledge and Courage must both be rank 5.',choices:[]},
  2:{summary:'Fortune rank 1 → 2. Bring a Fortune Persona for the listed affinity.',choices:[{context:'When discussing your concern',recommended:'Express that you are still worried.',points:3},{context:'When discussing the stolen belongings',recommended:'Mention the card.',alternative:'Advise caution.',points:3}]},
  3:{summary:'Fortune rank 2 → 3. Bring a Fortune Persona.',choices:[{context:'When she holds a sealed letter',recommended:'Ask if it is a challenge.',alternative:'Ask whether the card is involved again.',points:3}]},
  4:{summary:'Fortune rank 3 → 4. Bring a Fortune Persona.',choices:[{context:'When she holds another card',recommended:'Ask about the card again.',points:3},{context:'When she is angry about ignoring it',recommended:'Offer to catch the sender together.',alternative:'Wish her luck.',points:3}]},
  5:{summary:'Fortune rank 4 → 5. One question may depend on story progress; an unsafe response can reverse the link.',choices:[{context:'If she asks what to do with an item',recommended:'Suggest burning it.',points:3},{context:'When solving the letter-eating riddle',recommended:'Identify a mailbox.',points:3},{context:'When she recovers an item',recommended:'Say you are glad it was recovered.',points:3},{context:'When she asks for help',recommended:'Agree enthusiastically.',alternative:'Do not choose the response leaving her on her own; it reverses the link.',points:3}]},
  6:{summary:'Fortune rank 5 → 6. The relationship flag below affects whether romance can be chosen later.',choices:[{context:'When she asks why you were chosen',recommended:'Say you looked reliable.',alternative:'Say you looked useless.',points:3},{context:'When discussing the riddle',recommended:'Focus on the numbers.',points:3}],routes:{romance:'Choose the response saying you are glad Naoto is a girl; this sets a required later romance flag.',friendship:'Choose the response that gender does not matter; it gives +3 with a matching Persona but locks the romance route.'}},
  7:{summary:'Fortune rank 6 → 7. Bring a Fortune Persona.',choices:[{context:'When discussing the minus sign',recommended:'Suggest subtracting 40 and 4.',points:3},{context:'When she talks about changing',recommended:'Tell her not to be afraid.',points:3}]},
  8:{summary:'Fortune rank 7 → 8. The romance decision requires the flag set at rank 6.',choices:[{context:'When she expects to catch the sender',recommended:'Say you feel sad.',alternative:'Say she seems happy.',points:3}],routes:{romance:'If the rank 6 flag was set, choose to protect Naoto and then express love.',friendship:'Choose to run or fight back, or choose the friendship response after protecting her.'}},
  9:{summary:'Fortune rank 8 → 9. Bring a Fortune Persona.',choices:[{context:'When choosing a place',recommended:'Suggest somewhere high.',points:3},{context:'When considering something she cannot stand',recommended:'Suggest throwing things away.',points:3}]},
  10:{summary:'Fortune rank 9 → 10 differs by relationship route. Sources disagree on some affinity values in the final conversation.',choices:[],routes:{romance:'A response about preferring a higher voice can affect a later costume if the event conditions are met.',friendship:'The final conversation follows the friendship route.'}}
 }

};

// These three links progress through story events rather than ordinary hangouts.
export const automaticLinks:Record<string,string>={
 team:'Story-driven progression; this rank advances through the main story.',
 teddie:'Story-driven progression; the later ranks depend on the story route.',
 seekers:'Story-driven progression; this link and its ranks depend on the story route.'
};
