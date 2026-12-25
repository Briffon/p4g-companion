// Rank number is the destination; affinity assumes a matching Arcana Persona.
export type RankGuide={summary:string; choices:{context:string;recommended:string;alternative?:string;points?:number}[];routes?:{romance:string;friendship:string}};
export const rankGuides:Record<string,Record<number,RankGuide>>={
 kanji:{2:{summary:'Emperor rank 1 → 2. Bring an Emperor Persona for the listed affinity.',choices:[{context:'When he worries about his mother',recommended:'Suggest apologizing to her.',alternative:'Suggest that he change.',points:3}]}},
 marie:{9:{summary:'Aeon rank 8 → 9. Bring an Aeon Persona for the listed affinity.',choices:[{context:'When discussing making more memories',recommended:'Offer to help.',alternative:'The other two answers have the same listed affinity.',points:3}],routes:{romance:'Express love, then hug her to confirm the relationship.',friendship:'Choose the friendship response, or decline the hug after choosing love.'}},2:{summary:'Aeon rank 1 → 2. The sources list no point-bearing dialogue choices in this event; choose freely.',choices:[]}},
 yosuke:{3:{summary:'Magician rank 2 → 3. Bring a Magician Persona for the listed affinity.',choices:[{context:'When he compares himself to Teddie',recommended:'Joke that he looks hairier.',points:3}]},2:{summary:'Magician rank 1 → 2. Bring a Magician Persona for the listed affinity.',choices:[{context:'When he apologizes for being well known around town',recommended:'Acknowledge that it must be difficult.',points:3}]}},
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
 yukiko:{2:{summary:'Priestess rank 1 → 2. Bring a Priestess Persona for the listed affinity.',choices:[{context:'When she mentions a book about job qualifications',recommended:'Ask whether she plans to apply.'},{context:'When she suggests a decorating career',recommended:'Say the idea sounds good.',points:3}]}},
 rise:{8:{summary:'Lovers rank 7 → 8. The conversation includes a relationship decision.',choices:[],routes:{romance:'Hold her when the important moment appears.',friendship:'Stand there instead.'}},2:{summary:'Lovers rank 1 → 2. Bring a Lovers Persona for the listed affinity.',choices:[{context:'When she feels awkward eating alone',recommended:'Suggest takeout.',alternative:'Ask whether she eats out.',points:3}]}},
 naoto:{2:{summary:'Fortune rank 1 → 2. Bring a Fortune Persona for the listed affinity.',choices:[{context:'When discussing your concern',recommended:'Express that you are still worried.',points:3},{context:'When discussing the stolen belongings',recommended:'Mention the card.',alternative:'Advise caution.',points:3}]}}
};

// These three links progress through story events rather than ordinary hangouts.
export const automaticLinks:Record<string,string>={
 team:'Story-driven progression; this rank advances through the main story.',
 teddie:'Story-driven progression; the later ranks depend on the story route.',
 seekers:'Story-driven progression; this link and its ranks depend on the story route.'
};
