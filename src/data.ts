export type Character = { id: string; name: string; arcana: string; color: string; initials: string; location: string };
// Presentation placeholders only. Verify all guide details before publishing Phase 2.
export const characters: Character[] = [
 {id:'yosuke',name:'Yosuke Hanamura',arcana:'Magician',color:'#ed832c',initials:'YH',location:'Inaba'},
 {id:'chie',name:'Chie Satonaka',arcana:'Chariot',color:'#76a940',initials:'CS',location:'Inaba'},
 {id:'yukiko',name:'Yukiko Amagi',arcana:'Priestess',color:'#cc4b42',initials:'YA',location:'Inaba'},
 {id:'kanji',name:'Kanji Tatsumi',arcana:'Emperor',color:'#9a8ab5',initials:'KT',location:'Inaba'},
 {id:'rise',name:'Rise Kujikawa',arcana:'Lovers',color:'#da7591',initials:'RK',location:'Inaba'},
 {id:'naoto',name:'Naoto Shirogane',arcana:'Fortune',color:'#6987aa',initials:'NS',location:'Inaba'},
];
export type GuideEntry = { id: string; date?: string; prompt: string; answer?: string; source?: string; verified: boolean };
export type Progress = { favorites: string[]; notes: Record<string,string> };
