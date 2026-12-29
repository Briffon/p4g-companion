import type {PlannerTask} from './plannerData';

// Baseline quest prerequisites. Dates and availability remain provisional.
export const provisionalFoxPrep:Record<string,PlannerTask[]>={
  '2011-07-14':[{id:'fox-sticker-nanako',period:'Evening',text:'Ask Nanako about stickers and thank her to obtain the Tankiriman Sticker for the Fox request. The baseline also schedules cooking tonight.',character:'fox',arcana:'Hermit',provisional:true}],
  '2011-08-22':[{id:'fox-genji-order',period:'Shopping',text:'The baseline recommends ordering the Genji Beetle television-shopping bundle for the later Sea Guardian quest. Keep a beetle for bait.',character:'fox',arcana:'Hermit',provisional:true}],
  '2011-10-02':[{id:'fox-goldfish-order',period:'Shopping',text:'Order the Red Goldfish bundle if needed for the cat request; delivery takes time. The baseline uses an Inaba Trout for the earlier cat-feeding request, but other fish may also work; complete Quest 18 first if Quest 20 is unavailable.',character:'fox',arcana:'Hermit',provisional:true}],
  // Three Golden guides place a separate "let him see" encounter after the initial cat interaction and before the goldfish; another combines those stages.
  // https://www.rpgsite.net/feature/9832-persona-4-golden-fox-quests-hermit-social-link-guide
  // https://walkthroughwizard.com/all-posts/rpgs/persona-4-golden/persona-4-social-link-guides/persona-4-fox-social-link-guide/
  // https://gamefaqs.gamespot.com/ps4/370927-persona-4-golden/faqs/64387
  // https://jusgameguide.wordpress.com/2018/04/25/quest-11-20-guide/
  '2011-10-12':[{id:'fox-cat-progress-check',period:'Daytime',text:'Conditional Fox quest check: after meeting the cat outside home, check the flood plain for the man before the October 13 fish handover. If the prompt appears, choose “Let him see”. Several guides place this encounter on a later day than the cat interaction. Verify the man is available and check the quest in game.',character:'fox',arcana:'Hermit',reviewWarning:'Guides disagree whether the encounter is a separate day. The October 13 handover also needs a later day if this step occurs today; availability and the time cost are not verified.',provisional:true}],
  '2012-01-11':[{id:'fox-final-report',period:'After School',text:'The baseline schedules reporting the final request to the Fox today and spending another day to reach the final rank. Maximum Expression is required for the last step.',character:'fox',arcana:'Hermit',provisional:true}]
};
