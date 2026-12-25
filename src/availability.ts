// Typical availability can change with weather, school events and story progress.
// Cross-checked against the individual RPG Site walkthroughs and Siliconera's overview.
export type Availability = {location:string; schedule:string; note?:string};
export const availability:Record<string,Availability>={
 kanji:{location:'School practice building, 1F; north shopping district on days off',schedule:'Wednesday, Thursday, Saturday and Sunday; no rain.'},
 ai:{location:'School classroom building, 1F',schedule:'Wednesday, Thursday and Friday; no rain.'},
 naoki:{location:'Initially classroom building, 1F; locations may change after unlocking',schedule:'Monday through Thursday; no rain.',note:'Sources differ on his regular location; check school and the north shopping district.'},
 hisano:{location:'Samegawa riverbank',schedule:'Sundays and holidays; no rain.'},
 eri:{location:'Daycare, reached by the south shopping district bus stop',schedule:'Monday, Friday and Saturday; no rain.'},
 shu:{location:'Tutor job, reached by the shopping district bus stop',schedule:'Tuesday, Thursday and Saturday evenings; rain does not prevent the job.'},
 adachi:{location:'Junes by day; south shopping district gas station at night',schedule:'Specific dates, not a regular weekly schedule. Time depends on rank.',note:'Reach rank 6 by November 1; follow the linked guide for exact dates.'},
 kou:{location:'School classroom building, 2F; join the basketball club',schedule:'Weekday schedules vary by source; no rain.',note:'Check the linked guide and in-game availability.'},
 daisuke:{location:'School classroom building, 2F; join the soccer club',schedule:'Weekday schedules vary by source; no rain.',note:'Check the linked guide and in-game availability.'},
 yosuke:{location:'School classroom building, 2F; Junes on days off',schedule:'Usually Monday, Thursday, Saturday and Sunday; no rain.',note:'Sources disagree about Friday. Check in game.'},
 chie:{location:'School rooftop; south shopping district on days off',schedule:'Monday, Tuesday, Thursday and Saturday; no rain.'},
 yukiko:{location:'School classroom building, 1F; south shopping district on days off',schedule:'Monday through Thursday and some Sundays; no rain.'},
 rise:{location:'School classroom building, 1F; south shopping district on days off',schedule:'Friday, Saturday and Sunday; no rain.'},
 naoto:{location:'School classroom building, 1F; Samegawa Flood Plain on days off',schedule:'Monday, Tuesday, Wednesday, Saturday and Sunday; weather or story may restrict availability.'},
};
