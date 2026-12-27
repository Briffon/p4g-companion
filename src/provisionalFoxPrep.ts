import type {PlannerTask} from './plannerData';

// Baseline quest prerequisites. Dates and availability remain provisional.
export const provisionalFoxPrep:Record<string,PlannerTask[]>={
  '2011-07-14':[{id:'fox-sticker-nanako',period:'Evening',text:'Ask Nanako about stickers and thank her to obtain the Tankiriman Sticker for the Fox request. The baseline also schedules cooking tonight.',character:'fox',arcana:'Hermit',provisional:true}],
  '2011-08-22':[{id:'fox-genji-order',period:'Shopping',text:'The baseline recommends ordering the Genji Beetle television-shopping bundle for the later Sea Guardian quest. Keep a beetle for bait.',character:'fox',arcana:'Hermit',provisional:true}],
  '2011-10-02':[{id:'fox-goldfish-order',period:'Shopping',text:'Order the Red Goldfish bundle if needed for the cat request; delivery takes time. The baseline also assumes you already have an Inaba Trout for the earlier cat-feeding request.',character:'fox',arcana:'Hermit',provisional:true}],
  '2012-01-11':[{id:'fox-final-report',period:'After School',text:'The baseline schedules reporting the final request to the Fox today and spending another day to reach the final rank. Maximum Expression is required for the last step.',character:'fox',arcana:'Hermit',provisional:true}]
};
