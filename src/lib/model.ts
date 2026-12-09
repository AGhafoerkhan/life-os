export const statuses = ['Active Prep','Weekly Rotation','Maintenance','Paused'] as const;
export type Status = typeof statuses[number];
export type Metric = { id: string; label: string; unit: string };
export type Discipline = { id: string; name: string; category: string; status: Status; weeklyTargetMinutes: number; metrics: Metric[] };
export type Session = { id: string; disciplineId: string; startedAt: string; durationMinutes: number; metrics: Record<string, number>; notes: string };
const m = (id: string, label: string, unit = ''): Metric => ({id,label,unit});
const d = (id: string,name: string,category: string,status: Status,weeklyTargetMinutes: number,metrics: Metric[]): Discipline => ({id,name,category,status,weeklyTargetMinutes,metrics});
export const seed: Discipline[] = [
 d('coding','Coding','Creative/Music','Weekly Rotation',120,[m('problems','Problems solved')]),
 d('culinary','Culinary Craft & Batch Cooking','Life/Operational','Active Prep',0,[m('meals','Meals prepared'),m('recipes','Recipes practiced')]),
 d('video','Video Editing & DaVinci Resolve','Creative/Music','Weekly Rotation',60,[m('edits','Edits completed')]),
 d('scripture','Scripture Study & Physical Journaling','Spiritual','Active Prep',0,[m('chapters','Chapters read')]),
 d('calisthenics','Calisthenics Strength & Physiology','Fitness/Martial Arts','Weekly Rotation',90,[m('sets','Sets'),m('reps','Reps'),m('hold','Longest hold','sec')]),
 d('jujutsu','Jujutsu Martial Arts','Fitness/Martial Arts','Weekly Rotation',120,[m('techniques','Techniques practiced'),m('rounds','Rounds')]),
 d('krump','Krump Movement/Dance','Fitness/Martial Arts','Weekly Rotation',30,[m('moves','Moves practiced')]),
 d('japanese','Japanese Language','Language','Maintenance',15,[m('vocabulary','Words reviewed'),m('kana','Kana reviewed')]),
 d('italian','Italian Language Study','Language','Active Prep',0,[m('vocabulary','Words reviewed')]),
 d('piano','Piano Harmony & Voicing','Creative/Music','Weekly Rotation',90,[m('tempo','Tempo','BPM'),m('voicings','Voicings practiced')]),
 d('guitar','Electric Guitar & Sonic Expression','Creative/Music','Active Prep',0,[m('tempo','Tempo','BPM'),m('riffs','Riffs practiced')]),
 d('engineering','Software Engineering & Architecture','Academic/Tech','Weekly Rotation',120,[m('concepts','Concepts practiced'),m('deliverables','Deliverables finished')]),
 d('ai','Applied Data Science & AI','Academic/Tech','Active Prep',0,[m('experiments','Experiments completed')]),
];
export function weekBounds(now = new Date()) {
 const start = new Date(now); start.setHours(0,0,0,0); start.setDate(start.getDate()-((start.getDay()+6)%7));
 const end = new Date(start); end.setDate(end.getDate()+7); return {start,end};
}
export function weeklySessions(sessions: Session[], now = new Date()) {
 const {start,end} = weekBounds(now); return sessions.filter(s=>{const t=new Date(s.startedAt); return t>=start&&t<end&&t<=now;});
}
export function minutesFor(sessions: Session[], id?: string) {return sessions.filter(s=>!id||s.disciplineId===id).reduce((a,s)=>a+s.durationMinutes,0);}
export function duration(minutes: number) {return `${Math.floor(minutes/60)}h ${minutes%60}m`;}
export function targetPercent(minutes: number,target: number) {return target>0?Math.round(minutes/target*100):null;}
