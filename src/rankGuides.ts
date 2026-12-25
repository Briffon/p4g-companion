// Rank number is the destination; affinity assumes a matching Arcana Persona.
export type RankGuide={summary:string; choices:{context:string;recommended:string;alternative?:string;points?:number}[];routes?:{romance:string;friendship:string}};
export const rankGuides:Record<string,Record<number,RankGuide>>={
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
