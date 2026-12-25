// Rank number is the destination; affinity assumes a matching Arcana Persona.
export type RankGuide={summary:string; choices:{context:string;recommended:string;alternative?:string;points?:number}[]};
export const rankGuides:Record<string,Record<number,RankGuide>>={
 naoto:{2:{summary:'Fortune rank 1 → 2. Bring a Fortune Persona for the listed affinity.',choices:[{context:'When discussing your concern',recommended:'Express that you are still worried.',points:3},{context:'When discussing the stolen belongings',recommended:'Mention the card.',alternative:'Advise caution.',points:3}]}}
};
