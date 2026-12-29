import type {PlannerTask} from './plannerData';

// Baseline quest prerequisites. Dates and availability remain provisional.
export const provisionalFoxPrep:Record<string,PlannerTask[]>={
  '2011-07-14':[{id:'fox-sticker-nanako',period:'Evening',text:'Ask Nanako about stickers and thank her to obtain the Tankiriman Sticker for the Fox request. The baseline also schedules cooking tonight.',character:'fox',arcana:'Hermit',provisional:true}],
  '2011-08-22':[{id:'fox-genji-order',period:'Shopping',text:'The baseline recommends ordering the Genji Beetle television-shopping bundle for the later Sea Guardian quest. Keep a beetle for bait.',character:'fox',arcana:'Hermit',provisional:true}],
  '2011-10-02':[{id:'fox-goldfish-order',period:'Shopping',text:'Order the Red Goldfish bundle if needed for the cat request; delivery takes time. The baseline uses an Inaba Trout for the earlier cat-feeding request, but other fish may also work; complete Quest 18 first if Quest 20 is unavailable.',character:'fox',arcana:'Hermit',provisional:true}],
  // Sources disagree on whether another visit to the man is required between bringing him to the cat and offering the fish. This check is not proof of a valid recovery route.
  '2011-10-12':[{id:'fox-cat-progress-check',period:'Daytime',text:'Conditional Fox quest check: if you already brought the man to the cat, check the flood plain before the October 13 fish handover. One guide describes an extra conversation first. Verify the man is available and check the quest in game.',character:'fox',arcana:'Hermit',reviewWarning:'Sources disagree on the number of intermediate visits; this optional check and its time cost are not verified.',provisional:true}],
  '2012-01-11':[{id:'fox-final-report',period:'After School',text:'The baseline schedules reporting the final request to the Fox today and spending another day to reach the final rank. Maximum Expression is required for the last step.',character:'fox',arcana:'Hermit',provisional:true}]
};
