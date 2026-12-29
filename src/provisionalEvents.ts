import type {PlannerTask} from './plannerData';
// Additional baseline activities; unverified and potentially conditional.
export const provisionalEvents:Record<string,PlannerTask[]>={
  "2011-04-27": [
    {
      "id": "baseline-event-1",
      "period": "After School",
      "text": "If the first rescue remains incomplete, the baseline suggests finishing it today; see the source for its alternative timing.",
      "provisional": true
    }
  ],
  "2011-04-29": [
    {
      "id": "baseline-event-2",
      "period": "Daytime",
      "text": "If not already completed, the source marks this as the last day for Yukiko. Consult the source for requirements.",
      "provisional": true
    }
  ],
  "2011-05-07": [
    {
      "id": "baseline-event-3",
      "period": "Evening",
      "text": "Baseline activity: spend time with Nanako. Location: Dojima Residence. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "nanako"
    }
  ],
  "2011-05-13": [
    {
      "id": "baseline-event-4",
      "period": "After School",
      "text": "Fox request: talk to the student outside your classroom again and confirm that you read her letter.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2011-05-18": [
    {
      "id": "baseline-event-5",
      "period": "After School",
      "text": "Baseline: gather information for Kanji's rescue, step 1/2. Consult the source for the specific contacts.",
      "provisional": true
    },
    {
      "id": "baseline-event-6",
      "period": "After School",
      "text": "Fox request: return to the student outside your classroom, then report the completed request to the Fox.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2011-05-19": [
    {
      "id": "baseline-event-7",
      "period": "After School",
      "text": "Baseline: gather information for Kanji's rescue, step 2/2. Consult the source for the specific contacts.",
      "provisional": true
    },
    {
      "id": "boss-prep-2",
      "period": "Preparation",
      "text": "Preparation estimate for the second rescue boss: around levels 25–28. The baseline allows an early visit; confirm the investigation prerequisite first.",
      "provisional": true
    }
  ],
  "2011-06-03": [
    {
      "id": "baseline-event-8",
      "period": "Evening",
      "text": "Baseline activity: spend time with Dojima. Location: Dojima Residence. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "dojima"
    }
  ],
  "2011-06-04": [
    {
      "id": "baseline-event-9",
      "period": "After School",
      "text": "If not already completed, the source marks this as the last day for Kanji. Consult the source for requirements.",
      "provisional": true
    }
  ],
  "2011-06-05": [
    {
      "id": "baseline-event-10",
      "period": "Evening",
      "text": "Baseline activity: spend time with Nanako. Location: Dojima Residence. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "nanako"
    },
    {
      "id": "baseline-bug-net",
      "period": "Daytime",
      "text": "Begin obtaining the bug net: talk with the child at the shrine, then return at night to speak with the woman there; revisit the child during the day.",
      "provisional": true
    }
  ],
  "2011-06-12": [
    {
      "id": "baseline-event-11",
      "period": "Daytime",
      "text": "Baseline activity: spend time with Marie. Location: Shopping District, South. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "marie"
    }
  ],
  "2011-06-15": [
    {
      "id": "baseline-event-12",
      "period": "Evening",
      "text": "Baseline activity: spend time with Nanako. Location: Dojima Residence. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "nanako"
    }
  ],
  "2011-06-24": [
    {
      "id": "baseline-event-13",
      "period": "After School",
      "text": "Baseline: gather information for Rise's rescue, step 1/2. Consult the source for the specific contacts.",
      "provisional": true
    },
    {
      "id": "baseline-naoki-meet-3",
      "period": "After School",
      "text": "Baseline target: Hanged Man rank 1. Return the handkerchief; Understanding rank 3 is required.",
      "provisional": true,
      "character": "naoki",
      "arcana": "Hanged Man",
      "targetRank": 1
    }
  ],
  "2011-06-25": [
    {
      "id": "baseline-event-14",
      "period": "After School",
      "text": "Baseline: gather information for Rise's rescue, step 2/2. Consult the source for the specific contacts.",
      "provisional": true
    },
    {
      "id": "baseline-rescue-rise",
      "period": "After School",
      "text": "After the investigation, the baseline recommends completing the third rescue dungeon today; Star rank 2 requires that completion.",
      "provisional": true
    },
    {
      "id": "boss-prep-3",
      "period": "Preparation",
      "text": "Preparation estimates for the third rescue boss range from about level 35 to 40. Plan for consecutive fights and bring recovery items.",
      "provisional": true
    }
  ],
  "2011-06-27": [
    {
      "id": "baseline-event-15",
      "period": "After School",
      "text": "Fox request: accept at the shrine, speak to the woman near Shiroku, obtain Meat Gum from Chie on the roof, and give it to the woman.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2011-07-02": [
    {
      "id": "baseline-event-16",
      "period": "After School",
      "text": "Fox request: accept at the shrine and meet the dog on the riverbank.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2011-07-03": [
    {
      "id": "baseline-event-17",
      "period": "Daytime",
      "text": "Fox request: find the dog in the northern shopping district and speak gently.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2011-07-04": [
    {
      "id": "baseline-event-18",
      "period": "After School",
      "text": "Fox request: speak gently to the dog at the flood plain; buy a Steak Skewer from Souzai Daigaku.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2011-07-05": [
    {
      "id": "baseline-event-19",
      "period": "After School",
      "text": "Fox request: give the Steak Skewer to the dog at the flood plain.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2011-07-06": [
    {
      "id": "baseline-event-20",
      "period": "Evening",
      "text": "Baseline activity: spend time with Dojima. Location: Dojima Residence. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "dojima"
    }
  ],
  "2011-07-07": [
    {
      "id": "baseline-event-21",
      "period": "After School",
      "text": "Baseline activity: spend time with Yukiko. Location: Classroom Building, 1F. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "yukiko"
    }
  ],
  "2011-07-09": [
    {
      "id": "baseline-event-22",
      "period": "After School",
      "text": "If not already completed, the source marks this as the last day for Rise. Consult the source for requirements.",
      "provisional": true
    }
  ],
  "2011-07-13": [
    {
      "id": "baseline-event-23",
      "period": "After School",
      "text": "Fox request: accept at the shrine, meet the boy at the flood plain, decline his money, and give him a Prize Sticker.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2011-07-14": [
    {
      "id": "baseline-event-24",
      "period": "After School",
      "text": "Fox request: talk to the boy at the flood plain again.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    },
    {
      "id": "baseline-event-25",
      "period": "After School",
      "text": "Baseline activity: spend time with Adachi. Location: Junes. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "adachi"
    }
  ],
  "2011-07-15": [
    {
      "id": "baseline-event-26",
      "period": "After School",
      "text": "Fox request: give the boy at the flood plain the Tankiriman Sticker obtained from Nanako.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2011-07-24": [
    {
      "id": "baseline-event-27",
      "period": "Daytime",
      "text": "Fox request: talk to the boy at the flood plain again to complete the request.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2011-07-28": [
    {
      "id": "baseline-event-28",
      "period": "Daytime",
      "text": "Fox request: accept at the shrine and collect the model from the man in the northern shopping district.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    },
    {
      "id": "baseline-investigate-2",
      "period": "Daytime",
      "text": "Gather the next investigation clues at Junes and the north shopping district.",
      "provisional": true
    },
    {
      "id": "baseline-scooter-2",
      "period": "Daytime",
      "text": "Ride the scooter around the neighborhood, trip 2 of 3.",
      "provisional": true
    }
  ],
  "2011-07-30": [
    {
      "id": "baseline-event-29",
      "period": "Evening",
      "text": "Fox request: work on the model at home, as directed by the baseline.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2011-07-31": [
    {
      "id": "baseline-event-30",
      "period": "Evening",
      "text": "Fox request: work on the model at home again.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2011-08-01": [
    {
      "id": "baseline-event-31",
      "period": "Daytime",
      "text": "Baseline: complete the fourth rescue dungeon. Consult the source for preparation and prerequisites.",
      "provisional": true
    },
    {
      "id": "boss-prep-4",
      "period": "Preparation",
      "text": "Preparation estimate for the fourth rescue boss: around level 45. Check the full boss guide for mechanics and equipment.",
      "provisional": true
    }
  ],
  "2011-08-24": [
    {
      "id": "baseline-event-32",
      "period": "Daytime",
      "text": "Baseline activity: spend time with Marie. Location: Shopping District, South. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "marie"
    }
  ],
  "2011-09-04": [
    {
      "id": "baseline-event-33",
      "period": "Evening",
      "text": "Fox request: finish working on the model at home.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2011-09-05": [
    {
      "id": "baseline-event-34",
      "period": "After School",
      "text": "Fox request: return the completed model to the man in the northern shopping district.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2011-09-06": [
    {
      "id": "baseline-event-35",
      "period": "Evening",
      "text": "Baseline activity: spend time with Dojima. Location: Dojima Residence. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "dojima"
    }
  ],
  "2011-09-13": [
    {
      "id": "baseline-event-36",
      "period": "Evening",
      "text": "Baseline activity: spend time with Dojima. Location: Dojima Residence. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "dojima"
    }
  ],
  "2011-09-16": [
    {
      "id": "baseline-event-37",
      "period": "After School",
      "text": "Baseline: gather information for Naoto's rescue, step 1/2. Consult the source for the specific contacts.",
      "provisional": true
    }
  ],
  "2011-09-17": [
    {
      "id": "baseline-event-38",
      "period": "After School",
      "text": "Baseline: gather information for Naoto's rescue, step 2/2. Consult the source for the specific contacts.",
      "provisional": true
    }
  ],
  "2011-09-19": [
    {
      "id": "baseline-event-39",
      "period": "After School",
      "text": "Baseline: complete the rescue dungeon for Naoto. Consult the source for requirements.",
      "provisional": true
    },
    {
      "id": "boss-prep-5",
      "period": "Preparation",
      "text": "Preparation estimate for the fifth rescue boss: around levels 50–55. Consult the source for boss mechanics.",
      "provisional": true
    }
  ],
  "2011-09-20": [
    {
      "id": "baseline-event-40",
      "period": "After School",
      "text": "Fox request: talk to the student on the school roof.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2011-09-21": [
    {
      "id": "baseline-event-41",
      "period": "After School",
      "text": "Fox request: return to the student on the roof and offer to help her practice speaking.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2011-09-22": [
    {
      "id": "baseline-event-42",
      "period": "After School",
      "text": "Fox request: speak to the student on the roof and advise her to apologize.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2011-09-26": [
    {
      "id": "baseline-event-43",
      "period": "Evening",
      "text": "Baseline activity: spend time with Dojima. Location: Dojima Residence. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "dojima"
    }
  ],
  "2011-09-30": [
    {
      "id": "baseline-event-44",
      "period": "Evening",
      "text": "Baseline activity: spend time with Nanako. Location: Dojima Residence. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "nanako"
    }
  ],
  "2011-10-01": [
    {
      "id": "baseline-event-45",
      "period": "Evening",
      "text": "Baseline activity: spend time with Nanako. Location: Dojima Residence. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "nanako"
    }
  ],
  "2011-10-02": [
    {
      "id": "baseline-event-46",
      "period": "Daytime",
      "text": "Fox request: accept at the shrine and ask the man at the flood plain about his fear. If needed, complete the bookstore reader’s Quest 18 (Peach Seed), then Quest 20 (feed the cat fish and report back). Once the cat appears outside home, interact with it and check the quest prompt. Some guides require returning to the man on a later day before the fish handover.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2011-10-08": [
    {
      "id": "baseline-event-47",
      "period": "Evening",
      "text": "Baseline activity: spend time with Nanako. Location: Dojima Residence. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "nanako"
    }
  ],
  "2011-10-12": [
    {
      "id": "baseline-event-48",
      "period": "Evening",
      "text": "Baseline activity: spend time with Nanako. Location: Dojima Residence. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "nanako"
    }
  ],
  "2011-10-13": [
    {
      "id": "baseline-event-49",
      "period": "After School",
      "text": "Fox request: revisit the man at the flood plain and show him the Red Goldfish ordered on October 2. If the handover does not appear, check your quest and inventory before continuing.",
      "reviewWarning": "The baseline says to show him the item; other Golden walkthroughs identify it as the Red Goldfish. One guide describes an extra intermediate visit, so verify the in-game quest state.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2011-10-20": [
    {
      "id": "baseline-event-50",
      "reviewWarning": "This follow-up assumes the Red Goldfish was handed over on an earlier visit. One guide describes an extra intermediate visit; verify that the request is complete before reporting to the Fox.",
      "period": "After School",
      "text": "Fox request: after giving the man a Red Goldfish on the previous visit, speak to him again at the flood plain to complete the request.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2011-10-22": [
    {
      "id": "baseline-event-51",
      "period": "Evening",
      "text": "Baseline activity: spend time with Nanako. Location: Dojima Residence. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "nanako"
    }
  ],
  "2011-11-06": [
    {
      "id": "baseline-event-52",
      "period": "Daytime",
      "text": "Fox request: accept at the shrine. Help the woman at the flood plain locate both wallets, checking the riverbed bushes and the pole south of the shrine gate.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    },
    {
      "id": "baseline-fool-9",
      "period": "After School",
      "text": "Baseline target: Fool rank 9 (story-driven).",
      "provisional": true,
      "character": "team",
      "arcana": "Fool",
      "targetRank": 9
    }
  ],
  "2011-11-12": [
    {
      "id": "baseline-event-53",
      "period": "After School",
      "text": "Final Fox request: accept at the shrine, try fishing at the beach, and ask the riverbank fisherman about the Guardian and its bait.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2011-11-13": [
    {
      "id": "baseline-event-54",
      "period": "Daytime",
      "text": "Baseline activity: spend time with Marie. Location: Shopping District, South. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "marie"
    }
  ],
  "2011-11-14": [
    {
      "id": "baseline-event-55",
      "period": "Evening",
      "text": "Baseline activity: spend time with Rise. Location: Shopping District, South. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "rise"
    }
  ],
  "2011-11-15": [
    {
      "id": "baseline-event-56",
      "period": "Evening",
      "text": "Baseline activity: spend time with Ai. Location: Shopping District, South. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "ai"
    }
  ],
  "2011-11-16": [
    {
      "id": "baseline-event-57",
      "period": "Evening",
      "text": "Baseline activity: spend time with Naoto. Location: Shopping District, South. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "naoto"
    }
  ],
  "2011-11-18": [
    {
      "id": "baseline-event-58",
      "period": "After School",
      "text": "Final Fox request: try to catch the River Guardian using an Inaba Jewel Beetle; look for splashing ripples. Conditions and bait remain subject to verification.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2011-11-21": [
    {
      "id": "baseline-event-59",
      "period": "Evening",
      "text": "Baseline activity: spend time with Rise. Location: Shopping District, South. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "rise"
    }
  ],
  "2011-11-22": [
    {
      "id": "baseline-event-60",
      "period": "After School",
      "text": "Final Fox request: show the River Guardian to the fisherman to receive the Deep-Sea Rod, and ask about the next catch. Obtain Genji Beetles if needed.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    },
    {
      "id": "baseline-event-61",
      "period": "After School",
      "text": "Baseline activity: spend time with Naoto. Location: Classroom Building 1F. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "naoto"
    }
  ],
  "2011-12-20": [
    {
      "id": "baseline-event-62",
      "period": "After School",
      "text": "Final Fox request: attempt to catch the Sea Guardian at the beach with a Genji Beetle and Deep-Sea Rod. Sources differ on the required weather.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2011-12-21": [
    {
      "id": "baseline-event-63",
      "period": "After School",
      "text": "Final Fox request: show the Sea Guardian to the riverbank fisherman. Report to the Fox on the baseline’s later date.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2012-01-16": [
    {
      "id": "baseline-event-64",
      "period": "After School",
      "text": "Baseline activity: spend time with Yukiko. Location: Classroom Building 1F. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "yukiko"
    }
  ],
  "2012-01-17": [
    {
      "id": "baseline-event-65",
      "period": "After School",
      "text": "Baseline activity: spend time with Chie. Location: School Rooftop. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "chie"
    }
  ],
  "2012-01-18": [
    {
      "id": "baseline-event-66",
      "period": "After School",
      "text": "Baseline activity: spend time with Kanji. Location: Practice Building 1F. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "kanji"
    }
  ],
  "2012-01-23": [
    {
      "id": "baseline-event-67",
      "period": "After School",
      "text": "Baseline activity: spend time with Naoto. Location: Classroom Building 1F. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "naoto"
    }
  ],
  "2012-01-25": [
    {
      "id": "conditional-kanji-jan25",
      "period": "After School",
      "text": "Conditional alternative: if Kanji is already rank 9 and ready to advance, check his normal daytime Social Link at school instead of the optional Teddie outing. A Golden calendar lists Kanji as available today.",
      "reviewWarning": "This uses the same time slot as the baseline Teddie outing. Availability and rank readiness must be checked in game; the disputed earlier Kanji steps and full max-run route are not verified.",
      "provisional": true,
      "character": "kanji",
      "arcana": "Emperor"
    },
    {
      "id": "baseline-event-68",
      "period": "After School",
      "text": "Baseline activity: spend time with Teddie. Location: Junes. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "teddie"
    }
  ],
  "2012-01-26": [
    {
      "id": "baseline-event-69",
      "period": "After School",
      "text": "Baseline activity: spend time with Yosuke. Location: Classroom Building 2F. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "yosuke"
    }
  ],
  "2012-01-27": [
    {
      "id": "baseline-event-70",
      "period": "After School",
      "text": "Baseline activity: spend time with Rise. Location: Classroom Building 1F. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "rise"
    }
  ],
  "2012-02-01": [
    {
      "id": "baseline-event-71",
      "period": "After School",
      "text": "Baseline activity: spend time with Kanji. Location: Practice Building 1F. Check the source for the purpose and prerequisites.",
      "provisional": true,
      "character": "kanji"
    }
  ],
  "2012-02-13": [
    {
      "id": "baseline-event-72",
      "period": "Daytime",
      "text": "Baseline: complete the rescue dungeon for Marie. Consult the source for requirements.",
      "provisional": true
    }
  ],
  "2011-11-07": [
    {
      "id": "baseline-rescue-november",
      "period": "After School",
      "text": "The baseline recommends completing the November rescue dungeon today; some later story milestones depend on completion.",
      "provisional": true
    },
    {
      "id": "boss-prep-6",
      "period": "Preparation",
      "text": "Preparation estimate for the November rescue boss: around level 60 or higher. Consult the source for boss mechanics.",
      "provisional": true
    }
  ],
  "2011-12-22": [
    {
      "id": "baseline-december-dungeon",
      "period": "After School",
      "text": "On an eligible route, the baseline completes the December dungeon today. Clearing it earlier skips available days; complete Marie’s link first.",
      "provisional": true
    },
    {
      "id": "boss-prep-7",
      "period": "Preparation",
      "text": "Preparation estimate for the December boss: around level 70. This event is route-dependent; finish Marie’s link first.",
      "provisional": true
    }
  ],
  "2012-01-02": [
    {
      "id": "baseline-january-request",
      "period": "Daytime",
      "text": "On an eligible route, visit the Velvet Room and ask Margaret to investigate Marie’s situation; completing Aeon beforehand is required for later Golden content.",
      "provisional": true,
      "character": "marie",
      "arcana": "Aeon"
    }
  ],
  "2011-06-09": [
    {
      "id": "baseline-naoki-meet-1",
      "period": "After School",
      "text": "Baseline: speak with Naoki at school; this is the first of several prerequisite conversations.",
      "provisional": true,
      "character": "naoki",
      "arcana": "Hanged Man"
    }
  ],
  "2011-06-13": [
    {
      "id": "baseline-naoki-meet-2",
      "period": "After School",
      "text": "Baseline: speak with Naoki again at school; continue his prerequisite conversations.",
      "provisional": true,
      "character": "naoki",
      "arcana": "Hanged Man"
    }
  ],
  "2011-04-21": [
    {
      "id": "boss-prep-1",
      "period": "Preparation",
      "text": "Preparation estimate: one Golden guide suggests levels 12–15 for the first boss, while another recommends above 17. Bring healing and consider fire resistance; difficulty and equipment matter.",
      "provisional": true
    }
  ],
  "2012-03-20": [
    {
      "id": "boss-prep-8",
      "period": "Preparation",
      "text": "On the eligible final route, one Golden guide suggests around level 80 for the final boss. This is an estimate, not a strict requirement.",
      "provisional": true
    }
  ],
  "2011-05-12": [
    {
      "id": "baseline-fox-quest-1",
      "period": "After School",
      "text": "Accept the first Fox request and speak with the student near the school lockers. Accepting the request does not use the afternoon.",
      "provisional": true,
      "character": "fox",
      "arcana": "Hermit"
    }
  ],
  "2011-05-15": [
    {
      "id": "baseline-question-may15",
      "period": "Evening",
      "text": "During the story conversation, the baseline selects the neutral response to increase Courage.",
      "provisional": true
    }
  ],
  "2011-05-27": [
    {
      "id": "baseline-book-exchange",
      "period": "After School",
      "text": "Optional book exchange: offer a Peach Seed to the reader outside the bookstore for The Gentle Way.",
      "provisional": true
    }
  ],
  "2011-06-10": [
    {
      "id": "baseline-ai-meet",
      "period": "After School",
      "text": "Speak with Ai at school to prepare the Moon link; the source specifies Courage rank 3.",
      "provisional": true,
      "character": "ai",
      "arcana": "Moon"
    },
    {
      "id": "baseline-scooter-1",
      "period": "After School",
      "text": "Ride the scooter around the neighborhood, trip 1 of 3.",
      "provisional": true
    }
  ],
  "2011-07-27": [
    {
      "id": "baseline-investigate-1",
      "period": "Daytime",
      "text": "Gather the first set of investigation clues from Kanji and Dojima.",
      "provisional": true
    }
  ],
  "2011-07-29": [
    {
      "id": "baseline-investigate-3",
      "period": "Daytime",
      "text": "Finish gathering the investigation clues near the tofu shop to unlock the next rescue dungeon.",
      "provisional": true
    }
  ],
  "2011-08-02": [
    {
      "id": "baseline-scooter-3",
      "period": "Daytime",
      "text": "Ride around the neighborhood a third time to unlock Okina City; the baseline combines this outing with a movie invitation.",
      "provisional": true
    }
  ],
  "2011-08-06": [
    {
      "id": "baseline-long-1",
      "period": "Daytime",
      "text": "Take a long-distance scooter ride, trip 1 of 3.",
      "provisional": true
    }
  ],
  "2011-08-11": [
    {
      "id": "baseline-long-2",
      "period": "Daytime",
      "text": "Take a long-distance scooter ride, trip 2 of 3.",
      "provisional": true
    }
  ],
  "2011-08-21": [
    {
      "id": "baseline-festival",
      "period": "Daytime",
      "text": "The baseline attends the summer festival with an available invite and selects a study-focused wish; it lists The Divine Way as a reward.",
      "provisional": true
    }
  ],
  "2011-10-05": [
    {
      "id": "baseline-long-3",
      "period": "After School",
      "text": "Take the third long-distance scooter trip to unlock Shichiri Beach, needed for the final Fox request.",
      "provisional": true
    }
  ],
  "2011-11-04": [
    {
      "id": "baseline-revisit-dungeon",
      "period": "After School",
      "text": "Optional quest preparation: visit the earlier dungeon and collect the requested materials; follow the source for the target floors.",
      "provisional": true
    }
  ],
  "2011-11-20": [
    {
      "id": "baseline-november-movie",
      "period": "Daytime",
      "text": "If the November rescue is already complete, the baseline suggests a movie outing with Naoto; otherwise the rescue deadline takes priority.",
      "provisional": true,
      "character": "naoto",
      "arcana": "Fortune"
    }
  ]
};
