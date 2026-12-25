// Rank number is the destination; affinity assumes a matching Arcana Persona.
export type RankGuide={summary:string; choices:{context:string;recommended:string;alternative?:string;points?:number}[]};
export const rankGuides:Record<string,Record<number,RankGuide>>={
 yosuke:{2:{summary:'Magician rank 1 → 2. Bring a Magician Persona for the listed affinity.',choices:[{context:'When he apologizes for being well known around town',recommended:'Acknowledge that it must be difficult.',points:3}]}},
 chie:{3:{summary:'Chariot rank 2 → 3. Bring a Chariot Persona for the listed affinity.',choices:[{context:'When she asks if her reaction is funny',recommended:'Call it feminine.',alternative:'Call it cute if Courage is at least 3.',points:3}]}},
 yukiko:{2:{summary:'Priestess rank 1 → 2. Bring a Priestess Persona for the listed affinity.',choices:[{context:'When she mentions a book about job qualifications',recommended:'Ask whether she plans to apply.'},{context:'When she suggests a decorating career',recommended:'Say the idea sounds good.',points:3}]}},
 rise:{2:{summary:'Lovers rank 1 → 2. Bring a Lovers Persona for the listed affinity.',choices:[{context:'When she feels awkward eating alone',recommended:'Suggest takeout.',alternative:'Ask whether she eats out.',points:3}]}},
 naoto:{2:{summary:'Fortune rank 1 → 2. Bring a Fortune Persona for the listed affinity.',choices:[{context:'When discussing your concern',recommended:'Express that you are still worried.',points:3},{context:'When discussing the stolen belongings',recommended:'Mention the card.',alternative:'Advise caution.',points:3}]}}
};

// These three links progress through story events rather than ordinary hangouts.
export const automaticLinks:Record<string,string>={
 team:'Story-driven progression; this rank advances through the main story.',
 teddie:'Story-driven progression; the later ranks depend on the story route.',
 seekers:'Story-driven progression; this link and its ranks depend on the story route.'
};
