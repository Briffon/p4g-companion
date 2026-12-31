export type Character = { id:string; name:string; arcana:string; color:string; initials:string; unlock:string; progression:string; source:string };
export type Progress = { favorites:string[]; notes:Record<string,string>; date?:string; ranks?:Record<string,number>; stats?:Record<string,number>; game?:import('./gameState').GameState };
export const socialSource = 'https://www.rpgsite.net/feature/9850-persona-4-golden-social-link-guide-dialogue-options-love-interests-and-full-s-link-walkthroughs';
export const schoolSource = 'https://www.rpgsite.net/feature/9825-persona-4-golden-answers-school-class-quiz-classroom-test-and-exam-questions-and-solutions';
const urls: Record<string,string> = {"Chariot": "https://www.rpgsite.net/feature/9841-persona-4-golden-chie-chariot-social-link-choices-unlock-guide", "Magician": "https://www.rpgsite.net/feature/9842-persona-4-golden-yosuke-magician-social-link-choices-unlock-guide", "Priestess": "https://www.rpgsite.net/feature/9843-persona-4-golden-yukiko-priestess-social-link-choices-unlock-guide", "Emperor": "https://www.rpgsite.net/feature/9844-persona-4-golden-kanji-emperor-social-link-choices-unlock-guide", "Lovers": "https://www.rpgsite.net/feature/9845-persona-4-golden-rise-lovers-social-link-choices-unlock-guide", "Fortune": "https://www.rpgsite.net/feature/9846-persona-4-golden-naoto-fortune-social-link-choices-unlock-guide", "Moon": "https://www.rpgsite.net/feature/9834-persona-4-golden-ai-ebihara-moon-social-link-choices-unlock-guide", "Sun": "https://www.rpgsite.net/feature/9826-persona-4-golden-yumi-ayane-sun-social-link-choices-unlock-guide", "Aeon": "https://www.rpgsite.net/feature/9849-persona-4-golden-marie-aeon-social-link-choices-unlock-guide", "Empress": "https://www.rpgsite.net/feature/9837-persona-4-golden-fusion-solutions-for-the-empress-social-link-margaret", "Hermit": "https://www.rpgsite.net/feature/9832-persona-4-golden-fox-hermit-social-link-quest-guide", "Strength": "https://www.rpgsite.net/feature/9831-persona-4-golden-athletes-strength-social-link-choices-unlock-guide", "Hanged Man": "https://www.rpgsite.net/feature/9829-persona-4-golden-naoki-konishi-hanged-man-social-link-choices-unlock-guide", "Justice": "https://www.rpgsite.net/feature/9838-persona-4-golden-nanako-justice-social-link-choices-unlock-guide", "Hierophant": "https://www.rpgsite.net/feature/9839-persona-4-golden-dojima-hierophant-social-link-choices-unlock-guide", "Jester": "https://www.rpgsite.net/feature/9830-persona-4-golden-adachi-social-link-choices-unlock-guide", "Devil": "https://www.rpgsite.net/feature/9828-persona-4-golden-sayoko-uehara-devil-social-link-choices-unlock-guide", "Death": "https://www.rpgsite.net/feature/9835-persona-4-golden-hisano-kuroda-death-social-link-choices-unlock-guide", "Temperance": "https://www.rpgsite.net/feature/9827-persona-4-golden-eri-minami-temperance-social-link-choices-unlock-guide", "Tower": "https://www.rpgsite.net/feature/9836-persona-4-golden-shu-nakajima-tower-social-link-choices-unlock-guide", "Fool": "https://www.rpgsite.net/feature/9840-persona-4-golden-social-link-unlocks-for-fool-star-and-judgement-investigation-team-teddie-igor", "Star": "https://www.rpgsite.net/feature/9840-persona-4-golden-social-link-unlocks-for-fool-star-and-judgement-investigation-team-teddie-igor", "Judgement": "https://www.rpgsite.net/feature/9840-persona-4-golden-social-link-unlocks-for-fool-star-and-judgement-investigation-team-teddie-igor"};
const raw: [string,string,string,string,string,string,string][] = [
  [
    "yosuke",
    "Yosuke Hanamura",
    "Magician",
    "#ed832c",
    "YH",
    "Automatic story unlock; advance by spending time.",
    "Manual rank-ups after story unlock."
  ],
  [
    "chie",
    "Chie Satonaka",
    "Chariot",
    "#76a940",
    "CS",
    "Automatic story unlock; advance by spending time.",
    "Manual rank-ups after story unlock."
  ],
  [
    "yukiko",
    "Yukiko Amagi",
    "Priestess",
    "#cc4b42",
    "YA",
    "Automatic story unlock on May 17; availability depends on story progress",
    "Manual social link."
  ],
  [
    "kanji",
    "Kanji Tatsumi",
    "Emperor",
    "#9a8ab5",
    "KT",
    "From June 9, ask the student by the classroom-building stairs, then speak to Kanji",
    "Manual social link."
  ],
  [
    "rise",
    "Rise Kujikawa",
    "Lovers",
    "#da7591",
    "RK",
    "Automatic story unlock on July 23; availability depends on story progress",
    "Manual social link."
  ],
  [
    "naoto",
    "Naoto Shirogane",
    "Fortune",
    "#6987aa",
    "NS",
    "From October 21, talk to Naoto, then the man in black in the shopping district; return to Naoto with Knowledge and Courage at rank 5",
    "Manual social link; prerequisites apply."
  ],
  [
    "team",
    "Investigation Team",
    "Fool",
    "#d5a331",
    "IT",
    "Unlocked through the story",
    "Progresses automatically through the story."
  ],
  [
    "margaret",
    "Margaret",
    "Empress",
    "#8d74a0",
    "MA",
    "From May 19, speak to Margaret in the Velvet Room with Knowledge at rank 3",
    "Fusion requests advance this link."
  ],
  [
    "dojima",
    "Ryotaro Dojima",
    "Hierophant",
    "#818c7b",
    "RD",
    "Automatic story unlock; speak to Dojima at home to advance",
    "Manual social link; Expression is required for later ranks."
  ],
  [
    "nanako",
    "Nanako Dojima",
    "Justice",
    "#f08b75",
    "ND",
    "Automatic story unlock; speak to Nanako at home to advance",
    "Manual social link; Expression is required for later ranks."
  ],
  [
    "fox",
    "Fox",
    "Hermit",
    "#c58f5b",
    "FO",
    "Story unlock on May 5; visit the fox at the shrine for requests",
    "Complete shrine requests to advance."
  ],
  [
    "kou",
    "Kou Ichijo",
    "Strength",
    "#8d8b55",
    "KI",
    "From April 19, join the basketball club",
    "Alternative Strength route; only one club route per playthrough."
  ],
  [
    "daisuke",
    "Daisuke Nagase",
    "Strength",
    "#63867f",
    "DN",
    "From April 19, join the soccer club",
    "Alternative Strength route; only one club route per playthrough."
  ],
  [
    "naoki",
    "Naoki Konishi",
    "Hanged Man",
    "#9a7283",
    "NK",
    "Speak with Naoki repeatedly; requires Understanding rank 3",
    "Manual social link."
  ],
  [
    "hisano",
    "Hisano Kuroda",
    "Death",
    "#887d94",
    "HK",
    "Raise Devil to rank 4, then speak to Hisano",
    "Manual social link."
  ],
  [
    "eri",
    "Eri Minami",
    "Temperance",
    "#b38a6b",
    "EM",
    "Work daycare shifts; most guides say the link begins on the second shift",
    "Manual social link."
  ],
  [
    "sayoko",
    "Sayoko Uehara",
    "Devil",
    "#ba6870",
    "SU",
    "Work two shifts at the hospital; job requires Diligence rank 3",
    "Manual social link."
  ],
  [
    "shu",
    "Shu Nakajima",
    "Tower",
    "#8289ab",
    "SN",
    "Take the tutor job; requires Understanding rank 5",
    "Manual social link."
  ],
  [
    "teddie",
    "Teddie",
    "Star",
    "#e4ae4b",
    "TE",
    "Unlocked through the story",
    "Progresses automatically through the story."
  ],
  [
    "ai",
    "Ai Ebihara",
    "Moon",
    "#987398",
    "AE",
    "Reach Strength rank 4, then speak with Ai; requires Courage rank 3",
    "Manual social link; route choices can matter."
  ],
  [
    "yumi",
    "Yumi Ozawa",
    "Sun",
    "#d99550",
    "YO",
    "From April 25, join the drama club",
    "Alternative Sun route; only one club route per playthrough."
  ],
  [
    "ayane",
    "Ayane Matsunaga",
    "Sun",
    "#79a49c",
    "AM",
    "From April 25, join the music club",
    "Alternative Sun route; only one club route per playthrough."
  ],
  [
    "seekers",
    "Seekers of Truth",
    "Judgement",
    "#9f8858",
    "ST",
    "Unlocked through the story",
    "Progresses automatically through the story."
  ],
  [
    "adachi",
    "Tohru Adachi",
    "Jester",
    "#8a846f",
    "TA",
    "From May 13, speak to Adachi at Junes and agree to spend time together",
    "Mixed progression; later ranks depend on story choices."
  ],
  [
    "marie",
    "Marie",
    "Aeon",
    "#7f9cb3",
    "MR",
    "From April 18, listen to Marieâ€™s request in the Velvet Room",
    "Manual social link; finish before a late-December story cutoff."
  ]
];
export const characters:Character[] = raw.map(([id,name,arcana,color,initials,unlock,progression])=>({id,name,arcana,color,initials,unlock,progression,source:urls[arcana] || socialSource}));
// Major Arcana sequence followed by Golden's added links.
export const arcanas=['Fool','Magician','Priestess','Empress','Emperor','Hierophant','Lovers','Chariot','Justice','Hermit','Fortune','Strength','Hanged Man','Death','Temperance','Devil','Tower','Star','Moon','Sun','Judgement','Aeon','Jester'];
export const arcanaLabel=(arcana:string)=>`${arcana} — ${characters.filter(c=>c.arcana===arcana).map(c=>c.name).join(' / ')}`;
export const statNames=['Knowledge','Courage','Diligence','Understanding','Expression'] as const;
