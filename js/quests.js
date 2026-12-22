/* Build Up – Daily Quests (adaptiv), Wochen-Quests, Challenges, Season-Belohnungen */
(function(){
var BU=window.BU,DAY=864e5;
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rnd(s){return hash(s)%1000/1000}
function tp(S){return BU.dk}

/* ---------- Daily-Pool: [id, Titel, Untertitel, XP, Art-Palette] ---------- */
BU.DQ_MAIN=["main","Tagesplan","Training oder Erholung",0,"krieger"];
BU.DQ=[
 ["checkin","Check-in","Schlaf, Energie, Muskelkater",10,"night"],
 ["mob","Mobility","10 Min. beweglich bleiben",20,"dawn"],
 ["walk","Spaziergang","20 Min. an die frische Luft",15,"ranger"],
 ["breath","Atemübung","5 Min. ruhig atmen: 4 Sek. ein, 6 Sek. aus",15,"ocean"],
 ["sleep","Schlaf-Ziel","7 bis 9 Stunden im Bett, Bildschirm früh weg",20,"night"],
 ["protein","Eiweiß-Ziel","Etwa 1,6 g pro kg Körpergewicht erreichen",20,"krieger"],
 ["water","Wasser-Ziel","2,5 Liter über den Tag verteilt",10,"ocean"],
 ["core","Rumpf-Finisher","5 Min. Plank, Hollow Hold und Bird Dog",20,"fire"],
 ["z2q","Zone 2 Einheit","30 Min. locker, sprechen muss noch gehen",30,"ocean"],
 ["light","Tageslicht","15 Min. draußen am Vormittag",10,"dawn"],
 ["posture","Haltung","3 Min. Brust öffnen, Schulterblätter zusammen",15,"violet"],
 ["hip","Hüft-Mobility","5 Min. Hüftbeuger und tiefe Hocke",20,"ranger"],
 ["steps","8.000 Schritte","Alltagsbewegung unterstützt die Erholung",20,"ranger"],
 ["meditate","Meditation","10 Min. still sitzen, Atem beobachten",25,"violet"],
 ["read","10 Seiten lesen","Ein Buch statt Bildschirm",20,"dawn"],
 ["grat","Dankbarkeit","3 gute Dinge aufschreiben",15,"gold"],
 ["sigh","Zyklisches Seufzen","5 Min. Atemübung gegen Anspannung",20,"ocean"],
 ["reflect","Abend-Reflexion","3 Fragen: gut, anders, morgen",15,"night"],
 ["outside","Draußen-Zeit","30 Min. draußen, Handy in der Tasche",20,"ranger"],
 ["green","Naturmoment","Wald, Park, Wasser oder Berg bewusst erleben",25,"ranger"],
 ["famtime","Familienzeit","30 Min. ohne Handy ganz da sein",25,"gold"],
 ["call","Kontakt pflegen","Freund oder Familie anrufen, echtes Gespräch",20,"dawn"],
 ["kind","Gutes tun","Eine freundliche Tat für jemand anderen",20,"gold"],
 ["together","Gemeinsam bewegen","Mit Familie oder Freunden Bewegung machen",25,"fire"],
 ["patience","Ruhe vor der Reaktion","Bei Stress erst dreimal atmen, dann reagieren",20,"ocean"],
 ["special","Einzelzeit","15 Min. mit dem Kind, das Kind bestimmt das Spiel",25,"gold"],
 ["bedtime","Gute-Nacht-Ritual","Ruhig und liebevoll, ohne Bildschirm",20,"night"],
 ["repair","Wieder gutmachen","Nach einem Streit entschuldigen und Verbindung herstellen",20,"violet"]
];
BU.PARENT_Q=["patience","special","bedtime","repair"];
BU.QUESTS=[BU.DQ_MAIN].concat(BU.DQ);
BU.DQA={mob:{"Mobilität":3,"Disziplin":2},walk:{"Ausdauer":1,"Erholung":1,"Disziplin":2},breath:{"Erholung":2,"Disziplin":1},sleep:{"Erholung":3,"Disziplin":2},
 protein:{"Disziplin":2,"Stärke":1},water:{"Disziplin":1,"Erholung":1},core:{"Kraftausdauer":2,"Stärke":1,"Disziplin":1},z2q:{"Ausdauer":3,"Disziplin":1},
 light:{"Erholung":1,"Disziplin":1},posture:{"Mobilität":2,"Disziplin":1},hip:{"Mobilität":3,"Disziplin":1},steps:{"Ausdauer":2,"Erholung":1,"Disziplin":1},meditate:{"Geist":3,"Erholung":1},read:{"Geist":2,"Disziplin":1},grat:{"Geist":2},sigh:{"Geist":2,"Erholung":1},reflect:{"Geist":2,"Disziplin":1},outside:{"Ausdauer":1,"Erholung":1,"Disziplin":1},green:{"Erholung":2,"Geist":1},famtime:{"Geist":2,"Disziplin":1},call:{"Geist":1.5},kind:{"Geist":2},together:{"Ausdauer":1,"Geist":1,"Disziplin":1},patience:{"Geist":2,"Disziplin":2},special:{"Geist":2,"Disziplin":1},bedtime:{"Geist":1,"Erholung":1,"Disziplin":1},repair:{"Geist":2,"Disziplin":1}};
/* Wissenschaftlicher Hintergrund pro Quest (kurz, für die Info-Zeile) */
BU.DQWHY={checkin:"Subjektive Bereitschaft ist ein verlässlicher Hinweis auf Erholung.",mob:"Regelmäßige Mobility verbessert Bewegungsumfang und Technik.",walk:"Lockere Bewegung fördert die Durchblutung und Erholung.",
 breath:"Langsame Ausatmung aktiviert den Parasympathikus und senkt Stress.",sleep:"Schlaf ist der stärkste Hebel für Muskelaufbau und Regeneration.",protein:"1,4 bis 2,0 g Eiweiß pro kg und Tag unterstützen den Muskelaufbau.",
 water:"Schon leichter Flüssigkeitsmangel senkt die Leistung.",core:"Ein stabiler Rumpf überträgt Kraft und schützt den unteren Rücken.",z2q:"Zone 2 baut die aerobe Basis und beschleunigt die Erholung zwischen Einheiten.",
 light:"Morgenlicht stabilisiert den Schlaf-Wach-Rhythmus.",posture:"Gegen langes Sitzen: Brust öffnen entlastet Schultern und Nacken.",hip:"Mobile Hüften verbessern Kniebeuge und Kreuzheben.",steps:"Alltagsschritte erhöhen den Energieumsatz ohne Trainingsstress.",meditate:"Achtsamkeits-Meditation zeigt kleine bis mittlere Effekte auf Stress und Grübeln.",read:"Regelmäßiges Lesen baut Wissen auf und beruhigt vor dem Schlafen.",grat:"Dankbarkeits-Journale haben in Meta-Analysen kleine bis mittlere Effekte auf das Wohlbefinden.",sigh:"Zyklisches Seufzen verbesserte in einer Studie (Balban 2023) die Stimmung am stärksten.",reflect:"Kurze Abend-Reflexion hilft, aus dem Tag zu lernen und abzuschalten.",outside:"Wer pro Woche mindestens ca. 120 Min. in der Natur verbringt, berichtet bessere Gesundheit und mehr Wohlbefinden (White et al. 2019, Beobachtungsstudie).",green:"Naturerleben senkt Stress und hebt die Stimmung. Die Studienlage ist überwiegend beobachtend, aber konsistent.",famtime:"Starke soziale Bindungen gehen mit deutlich besserem Überleben einher (Holt-Lunstad 2010, Meta-Analyse, beobachtend).",call:"Regelmäßiger Kontakt schützt vor Einsamkeit, die ein Gesundheitsrisiko ist.",kind:"Freundliche Taten steigern das Wohlbefinden leicht bis mittel (Meta-Analysen), vor allem mit Abwechslung.",together:"Gemeinsame Bewegung stärkt Bindung und macht Training nachhaltiger.",patience:"Eine kurze Atempause senkt die Erregung, bevor du reagierst. Achtsamkeitsbasierte Elterntrainings senken Elternstress (kleine bis mittlere Effekte).",special:"Kurze, kindgeleitete Spielzeit ist Kern bewährter Eltern-Kind-Programme und stärkt Bindung und Verhalten.",bedtime:"Feste, ruhige Abendrituale verbessern Schlaf und Bindung bei Kindern.",repair:"Nach Konflikten die Verbindung wiederherzustellen („Reparatur“) stärkt Vertrauen. Perfekt sein musst du nicht."};

function ctx(S,now){var td=BU.dk(now),days={};S.log.forEach(function(l){days[BU.dk(l.t)]=l});
  var consec=0;for(var i=1;i<30;i++){if(days[BU.dk(BU.addDays(now,-i))])consec++;else break}
  var w7=S.log.filter(function(l){return l.t>now-7*DAY&&BU.dk(l.t)!==td}),cardio7=w7.filter(function(l){return l.kind==="ausdauer"}).length,mob7=0,ciAgo=99,sl=[],i;
  for(i=0;i<7;i++){if(((S.q[BU.dk(BU.addDays(now,-i))]||{}).mob)==="done")mob7++}
  for(i=1;i<8;i++){var c=S.checkin[BU.dk(BU.addDays(now,-i))];if(BU.checkinDone(c)){if(ciAgo===99)ciAgo=i;if(sl.length<3)sl.push(c.sleep)}}
  var adv=BU.advice(S,now),last=S.checkin[BU.dk(BU.addDays(now,-1))];
  return{adv:adv,consec:consec,w7:w7.length,cardio7:cardio7,mob7:mob7,ciAgo:ciAgo,sleepAvg:sl.length?sl.reduce(function(a,b){return a+b},0)/sl.length:4,
    soreHigh:!!(last&&BU.checkinDone(last)&&last.sore>=4),yest:!!days[BU.dk(BU.addDays(now,-1))],rest:adv.s==="rest"||adv.s==="rec"||adv.s==="recdone",go:adv.s==="go"||adv.s==="done",hist:S.log.length,dl:BU.isDeload(S,now),par:!!(S.set&&S.set.parent)}}
/* Gewichte: je höher, desto eher erscheint die Quest. Begründet durch Trainingslehre. */
var W={
 checkin:function(c){return 2+(c.ciAgo>=2?5:0)+(c.consec>=2?4:0)+(c.dl?3:0)},
 mob:function(c){return 3+(c.mob7<2?4:0)+(c.consec>=2?3:0)},
 walk:function(c){return 2+(c.rest?6:0)+(c.cardio7===0?2:0)},
 breath:function(c){return 1+(c.rest?5:0)+(c.soreHigh?3:0)+(c.sleepAvg<3?3:0)},
 sleep:function(c){return 2+(c.sleepAvg<3.3?6:0)+(c.consec>=2?3:0)},
 protein:function(c){return 2+(c.go?4:0)+(c.yest?2:0)},
 water:function(c){return 1.5},
 core:function(c){return 1+(c.go&&!c.rest?3:0)},
 z2q:function(c){return 1+(c.cardio7===0&&c.hist>=2?7:0)+(c.rest?1:0)},
 light:function(c){return 2+(c.sleepAvg<3.5?3:0)},
 posture:function(c){return 2+(c.soreHigh?1:0)},
 hip:function(c){return 2+(c.yest?2:0)},
 steps:function(c){return 2+(c.rest?4:0)},
 meditate:function(c){return 1.6+(c.rest?2:0)+(c.sleepAvg<3?2:0)},
 read:function(c){return 1.6},
 grat:function(c){return 1.4},
 sigh:function(c){return 1.2+(c.soreHigh?1:0)+(c.sleepAvg<3?2:0)},
 reflect:function(c){return 1.4+(c.go?1:0)},
 outside:function(c){return 2},green:function(c){return 1.6},famtime:function(c){return 2},call:function(c){return 1.6},kind:function(c){return 1.4},together:function(c){return 1.4},
 patience:function(c){return c.par?3.5:-99},special:function(c){return c.par?3.5:-99},bedtime:function(c){return c.par?2.5:-99},repair:function(c){return c.par?1.6:-99}
};
/* Klassen-Neigung: welche Quests zur Klasse passen */
var CB={krieger:{protein:2,core:1,steps:.5},schurke:{mob:1,core:1,z2q:1},ranger:{outside:2.5,green:2,walk:1.5,z2q:1},moench:{mob:2,hip:2,posture:1.5,core:1.5,meditate:1.5},barde:{together:2,call:2,steps:1,journal:0,grat:1},priester:{kind:2.5,meditate:2,grat:1.5,breath:1.5,call:1,sleep:1}};
/* Vier Säulen */
BU.PIL=[["mind","Geist","🧠"],["body","Körper","💪"],["nature","Natur","🌲"],["social","Familie","🤝"]];
BU.PQ={mind:["checkin","breath","meditate","grat","sigh","reflect","read","patience"],body:["mob","core","z2q","hip","posture","protein","water","sleep"],nature:["walk","light","steps","outside","green"],social:["famtime","call","kind","together","special","bedtime","repair"]};
BU.pillarMap=function(S){var o={mind:{},body:{},nature:{},social:{}},m=S.mind||{};
  Object.keys(S.q).forEach(function(d){var q=S.q[d];Object.keys(BU.PQ).forEach(function(p){if(BU.PQ[p].some(function(id){return q[id]==="done"}))o[p][d]=1})});
  S.log.forEach(function(l){o.body[BU.dk(l.t)]=1});S.recs.forEach(function(r){o.body[BU.dk(r.t)]=1});
  ["med","read","jour"].forEach(function(k){var x=m[k]||{};Object.keys(x).forEach(function(d){if(x[d]>0)o.mind[d]=1})});
  Object.keys(m.ex||{}).forEach(function(d){if(Object.keys(m.ex[d]).length)o.mind[d]=1});
  return o};
BU.pillars=function(S,now){var pm=BU.pillarMap(S),ks=[],i;for(i=0;i<7;i++)ks.push(BU.dk(BU.addDays(now,-i)));
  return BU.PIL.map(function(x){var week=ks.filter(function(k){return pm[x[0]][k]}).length;return{id:x[0],n:x[1],ic:x[2],week:week,total:Object.keys(pm[x[0]]).length}})};
BU.questDef=function(id){return BU.QUESTS.filter(function(q){return q[0]===id})[0]};
BU.dailyIds=function(S,now){var td=BU.dk(now);if(S.dq[td])return S.dq[td];
  var c=ctx(S,now),cb=CB[S.build]||{},rec=[1,2,3].map(function(i){return S.dq[BU.dk(BU.addDays(now,-i))]||[]}),sc=BU.DQ.map(function(q){var seen=rec.filter(function(r){return r.indexOf(q[0])>=0}).length;return[q[0],W[q[0]](c)+(cb[q[0]]||0)+rnd(td+q[0])*4-seen*2.2]});
  sc.sort(function(a,b){return b[1]-a[1]});S.dq[td]=sc.slice(0,3).map(function(x){return x[0]});BU.save();return S.dq[td]};
BU.dailyList=function(S,now){return[BU.DQ_MAIN].concat(BU.dailyIds(S,now).map(BU.questDef))};
BU.dailyStatus=function(S,now){var td=BU.dk(now),l=BU.dailyList(S,now),n=0;l.forEach(function(q){if(BU.qStatus(S,q[0],td)==="done")n++});return{n:n,total:l.length,won:!!S.dqb[td]}};

/* ---------- Wochen-Quests ---------- */
function wkey(now){return BU.dk(BU.weekStart(now))}
function wMetrics(S,now){var ws=BU.weekStart(now),we=ws+7*DAY,m={sess:0,sets:0,cardio:0,prs:0,recs:0,ci:0,mob:0,wins:0,pil:0};
  S.log.forEach(function(l){if(l.t>=ws&&l.t<we){m.sess++;if(l.kind!=="ausdauer")m.sets+=l.sets||0;m.prs+=l.prs||0;
    (l.ex||[]).forEach(function(e){if(e.c==="z2")e.s.forEach(function(s){m.cardio+=s[1]});else if(e.c==="int")m.cardio+=e.s.length*7})}});
  S.recs.forEach(function(r){if(r.t>=ws&&r.t<we)m.recs++});
  for(var i=0;i<7;i++){var k=BU.dk(BU.addDays(ws,i));if(BU.checkinDone(S.checkin[k]))m.ci++;if(((S.q[k]||{}).mob)==="done")m.mob++;if(S.dqb[k])m.wins++}
  var pm=BU.pillarMap(S);BU.PIL.forEach(function(x){var n=0;for(var j=0;j<7;j++){if(pm[x[0]][BU.dk(BU.addDays(ws,j))])n++}if(n>=3)m.pil++});
  return m}
BU.wMetrics=wMetrics;
/* [id, Titel, Untertitel, Metrik, XP, Einheit] */
BU.WQ={
 sess:["sess","Trainings absolvieren","Regelmäßigkeit schlägt Einzelleistung","sess",160,"Einheiten"],
 str:["str","Arbeitssätze sammeln","Genug Volumen ist der Motor für Kraft und Muskeln","sets",120,"Sätze"],
 cardio:["cardio","Ausdauer-Minuten","Zone 2 und Intervalle zählen","cardio",130,"Min."],
 pr:["pr","Neuer Rekord","Steigere dich in einer Übung über deine Bestmarke","prs",150,"Rekord"],
 rec:["rec","Erholungs-Aktionen","Regeneration oder Ruhetag bewusst einlegen","recs",100,"Aktionen"],
 ci:["ci","Check-ins","Höre auf deinen Körper","ci",90,"Check-ins"],
 mob:["mob","Mobility-Tage","Beweglich bleiben schützt die Gelenke","mob",100,"Tage"],
 pil:["pil","Vier Säulen","Geist, Körper, Natur und Familie an je 3 Tagen","pil",200,"Säulen"],
 wins:["wins","Tagessiege","Alle Daily Quests eines Tages erledigen","wins",180,"Tage"]};
function wGoal(id,S,now,prev){
  if(id==="sess")return prev.sess>=4?4:3;
  if(id==="str")return Math.max(30,Math.min(90,Math.round((prev.sets||40)*0.9/5)*5));
  if(id==="cardio")return prev.cardio>=60?Math.min(120,Math.round((prev.cardio+15)/15)*15):60;
  if(id==="pil")return prev.pil>=3?4:3;if(id==="pr")return 1;if(id==="rec")return 2;if(id==="ci")return 4;if(id==="mob")return 3;if(id==="wins")return 3;return 1}
BU.weekQuests=function(S,now){var wk=wkey(now),prev=wMetrics(S,BU.addDays(now,-7)),cur=wMetrics(S,now);
  if(!S.wq[wk]){var hist=S.log.length,sc=[["str",3],["cardio",5+(prev.cardio<40?4:0)],["pr",hist>=4?3+(prev.prs===0?3:0):0.5],["rec",3+(prev.sess>=4?4:0)],["ci",3+(prev.ci<3?3:0)],["mob",3+(prev.mob<2?3:0)],["wins",3],["pil",3.4]];
    sc=sc.map(function(x){return[x[0],x[1]+rnd(wk+x[0])*2.5]}).sort(function(a,b){return b[1]-a[1]});
    S.wq[wk]=["sess"].concat(sc.slice(0,3).map(function(x){return x[0]}));
    var goals={};S.wq[wk].forEach(function(id){goals[id]=wGoal(id,S,now,prev)});S.wq[wk+":g"]=goals;BU.save()}
  var goals=S.wq[wk+":g"]||{};
  return S.wq[wk].map(function(id){var d=BU.WQ[id],goal=goals[id]||wGoal(id,S,now,prev),prog=cur[d[3]]||0;
    return{id:id,n:d[1],sub:d[2],goal:goal,prog:prog,xp:BU.scaleXp(d[4],S),xp0:d[4],unit:d[5],done:prog>=goal,claimed:!!S.wqc[wk+":"+id]}})};
BU.claimWeekly=function(id,now){var S=BU.S;now=now||Date.now();var wk=wkey(now),q=BU.weekQuests(S,now).filter(function(x){return x.id===id})[0];
  if(!q||!q.done)return{err:"Das Ziel ist noch nicht erreicht."};if(q.claimed)return{err:"Schon abgeholt."};
  S.wqc[wk+":"+id]=1;BU.addXpL(q.xp,q.xp0,now);var xp=q.xp,all=false;
  if(BU.weekQuests(S,now).every(function(x){return x.claimed})&&!S.wqc[wk+":all"]){S.wqc[wk+":all"]=1;BU.addXpL(BU.scaleXp(100,S),100,now);xp+=BU.scaleXp(100,S);all=true}
  BU.save();BU.checkAch(now);return{xp:xp,all:all}};

/* ---------- Challenges ---------- */
function since(S,t0){return S.log.filter(function(l){return l.t>=t0})}
BU.CHALS=[
 {id:"ch1",n:"Eiserne Woche",d:"4 Krafteinheiten in 7 Tagen.",days:7,goal:4,unit:"Krafteinheiten",xp:350,m:function(S,t){return since(S,t).filter(function(l){return l.kind!=="ausdauer"}).length}},
 {id:"ch2",n:"Tonnen-Jäger",d:"Bewege 15.000 kg in 10 Tagen.",days:10,goal:15000,unit:"kg",xp:400,m:function(S,t){return since(S,t).reduce(function(a,l){return a+(l.vol||0)},0)}},
 {id:"ch3",n:"Atem holen",d:"120 Min. Zone 2 in 14 Tagen.",days:14,goal:120,unit:"Min. Zone 2",xp:450,m:function(S,t){var m=0;since(S,t).forEach(function(l){(l.ex||[]).forEach(function(e){if(e.c==="z2")e.s.forEach(function(s){m+=s[1]})})});return m}},
 {id:"ch4",n:"Rekordjäger",d:"3 neue Rekorde in 14 Tagen.",days:14,goal:3,unit:"Rekorde",xp:450,m:function(S,t){return since(S,t).reduce(function(a,l){return a+(l.prs||0)},0)}},
 {id:"ch5",n:"Disziplin-Pakt",d:"10 Check-ins in 14 Tagen.",days:14,goal:10,unit:"Check-ins",xp:350,m:function(S,t){var k0=BU.dk(t);return Object.keys(S.checkin).filter(function(k){return k>=k0&&BU.checkinDone(S.checkin[k])}).length}},
 {id:"ch6",n:"Erholungs-Profi",d:"3 aktive Regenerationen in 7 Tagen.",days:7,goal:3,unit:"Regenerationen",xp:250,m:function(S,t){return S.recs.filter(function(r){return r.t>=t&&r.type!=="rest"}).length}},
 {id:"ch7",n:"Intervall-Meister",d:"3 Einheiten 4×4 in 14 Tagen.",days:14,goal:3,unit:"4×4-Einheiten",xp:450,m:function(S,t){return since(S,t).filter(function(l){return(l.ex||[]).some(function(e){return e.c==="int"})}).length}},
 {id:"ch8",n:"Allrounder",d:"5 Einheiten inklusive einer Ausdauer-Einheit in 10 Tagen.",days:10,goal:6,unit:"Punkte",xp:400,m:function(S,t){var s=since(S,t);return Math.min(5,s.length)+(s.some(function(l){return l.kind==="ausdauer"})?1:0)}}
];
BU.qd=qd;function qd(S,t,ids){var k0=BU.dk(t),n=0;Object.keys(S.q).forEach(function(d){if(d>=k0&&ids.some(function(id){return S.q[d][id]==="done"}))n++});return n}
BU.CHALS=BU.CHALS.concat([
 {id:"pa1",par:1,n:"Selbstbeherrschung",d:"An 10 von 14 Tagen vor der Reaktion atmen.",days:14,goal:10,unit:"Tage",xp:450,m:function(S,t){return qd(S,t,["patience"])}},
 {id:"pa2",par:1,n:"Einzelzeit",d:"8 Mal 15 Minuten Einzelzeit in 14 Tagen.",days:14,goal:8,unit:"Einzelzeiten",xp:450,m:function(S,t){return qd(S,t,["special"])}},
 {id:"pa3",par:1,n:"Gute-Nacht-Held",d:"5 ruhige Abendrituale in 7 Tagen.",days:7,goal:5,unit:"Abende",xp:300,m:function(S,t){return qd(S,t,["bedtime"])}},
 {id:"pa4",par:1,n:"Handyfreie Familienzeit",d:"7 Tage mit Familienzeit in 10 Tagen.",days:10,goal:7,unit:"Tage",xp:400,m:function(S,t){return qd(S,t,["famtime"])}},
 {id:"pa5",par:1,n:"Elternpause",d:"10 Tage in 14 mit einer eigenen Atem-, Meditations- oder Ruhepause.",days:14,goal:10,unit:"Tage",xp:450,m:function(S,t){return qd(S,t,["breath","sigh","meditate"])}},
 {id:"pa6",par:1,n:"Gemeinsam draußen",d:"5 Mal gemeinsam draußen oder in Bewegung in 14 Tagen.",days:14,goal:5,unit:"Mal",xp:400,m:function(S,t){return qd(S,t,["together","green","outside"])}},
 {id:"pa7",par:1,n:"Reparatur-Profi",d:"3 Mal nach einem Konflikt die Verbindung wiederherstellen in 14 Tagen.",days:14,goal:3,unit:"Mal",xp:350,m:function(S,t){return qd(S,t,["repair"])}}
]);
BU.chalDef=function(id){return BU.CHALS.filter(function(c){return c.id===id})[0]};
BU.chalProgress=function(S,now){var c=S.chal;if(!c)return null;var d=BU.chalDef(c.id),p=Math.min(d.goal,d.m(S,c.t0)),end=c.t0+d.days*DAY;
  return{def:d,prog:p,goal:d.goal,p:p/d.goal,left:Math.max(0,Math.ceil((end-(now||Date.now()))/DAY))}};
BU.startChallenge=function(id,now){var S=BU.S;now=now||Date.now();if(S.chal)return{err:"Es läuft schon eine Challenge."};var cd=BU.chalDef(id);if(cd&&cd.cls){var ts=cd.cls===S.build&&BU.trialState(S,cd.tr);if(!ts)return{err:"Diese Prüfung gehört zu einer anderen Klasse."};if(ts.st!=="open")return{err:ts.why||"Diese Prüfung ist nicht verfügbar."}}else if(!(cd&&cd.par&&S.set.parent)&&S.unl.c.indexOf(id)<0)return{err:"Diese Challenge ist noch gesperrt."};
  S.chal={id:id,t0:now};BU.save();return{ok:true}};
BU.checkChal=function(now){var S=BU.S;now=now||Date.now();if(!S.chal)return null;var pr=BU.chalProgress(S,now),d=pr.def;
  if(pr.prog>=d.goal){S.chal=null;S.unl.c=S.unl.c.filter(function(x){return x!==d.id});S.chalDone.push(d.id);BU.addXpL(d.xp,d.xp0||d.xp,now);BU.fx.push({t:"chal",id:d.id,xp:d.xp});BU.save();return{done:d}}
  if(now>S.chal.t0+d.days*DAY){S.chal=null;BU.save();return{fail:d}}return null};

/* ---------- Freischaltbare Season-Workouts ---------- */
var HYP="Nahe am Muskelversagen (RIR 1 bis 2), 60 bis 90 Sek. Pause. Hohes Volumen für Muskelaufbau.";
BU.UNL_W=[
 {id:"u1",n:"Hypertrophie Push",s:"Push",k:"kraft",art:"krieger",d:"Brust, Schulter und Trizeps mit viel Volumen.",note:HYP,ex:[["bench",4,8,12],["ohp",3,8,12],["triext",3,10,15],["pushup",3,12,20]]},
 {id:"u2",n:"Hypertrophie Pull",s:"Pull",k:"kraft",art:"ranger",d:"Rücken und Bizeps mit viel Volumen.",note:HYP,ex:[["row",4,8,12],["pulldown",3,10,12],["dbrow",3,10,12],["facepull",3,15,20],["revfly",2,12,15]]},
 {id:"u3",n:"Beine Volumen",s:"Beine+",k:"kraft",art:"fire",d:"Mehr Beinvolumen für Muskelmasse.",note:HYP,ex:[["squat",4,8,10],["rdl",3,8,10],["lunge",3,10,12],["goodmorning",3,10,12],["legraise",3,10,15]]},
 {id:"u4",n:"Kettlebell-Flow",s:"KB-Flow",k:"kraft",art:"schurke",d:"Explosive Hüfte und stabile Schulter.",note:"Explosiv und sauber. Technik vor Gewicht, 60 bis 90 Sek. Pause.",ex:[["kbswing",5,15,20],["kbpress",4,6,8],["farmer",4,30,40],["plank",3,40,60]]},
 {id:"u5",n:"Grip und Carry",s:"Carry",k:"kraft",art:"krieger",d:"Griffkraft und Ganzkörper-Spannung.",note:"Schwere Carries mit aufrechter Haltung. Strongman-Basis.",ex:[["farmer",5,30,40],["bagcarry",4,40,40],["pullup",4,4,8],["kbswing",4,12,15]]},
 {id:"u6",n:"Lange Zone 2",s:"Zone 2+",k:"ausdauer",art:"ocean",d:"60 bis 90 Min. lockere Ausdauer.",note:"Lange, lockere Einheit im Bereich 60 bis 70 % HFmax. Sprechen muss gehen.",ex:[["z2row",1,60,90]]},
 {id:"u7",n:"Athletik-Zirkel",s:"Athletik",k:"kraft",art:"night",d:"Sprünge und Körpergewicht für Tempo.",note:"4 Runden, volle Qualität in jeder Wiederholung, 90 Sek. Pause zwischen den Runden.",ex:[["squatjump",4,8,10],["burpee",4,8,12],["jumplunge",4,10,12],["pushup",4,12,20],["hollow",4,20,40]]},
 {id:"u8",n:"Kraft-Spitze",s:"Peak",k:"kraft",art:"gold",d:"Schwere Sätze mit wenigen Wiederholungen.",note:"3 bis 5 Wiederholungen bei RIR 1 bis 2, lange Pausen (3 bis 5 Min.). Maximalkraft.",ex:[["squat",5,3,5],["bench",5,3,5],["deadlift",3,3,5]]}
];
BU.unlWorkout=function(id){return BU.UNL_W.filter(function(w){return w.id===id})[0]};

/* ---------- Season-Belohnungen (je Stufe eine Wahl aus drei) ---------- */
BU.REWARD_TIERS=[3,5,8,11,13,15];
BU.rewardKey=function(S,t){return(S.season.key||"x")+":"+t};
BU.rewardOptions=function(S,tier){var key=BU.rewardKey(S,tier),h=hash(key),ws=BU.UNL_W.filter(function(w){return S.unl.w.indexOf(w.id)<0}),
  cs=BU.CHALS.filter(function(c){return!c.par&&!c.cls&&S.unl.c.indexOf(c.id)<0});
  var w=ws.length?ws[h%ws.length]:null,c=cs.length?cs[(h>>3)%cs.length]:null,c2=cs.length>1?cs.filter(function(x){return c&&x.id!==c.id})[(h>>5)%(cs.length-1)]:null,o=[];
  if(w)o.push({id:"w:"+w.id,cat:"Workout",n:w.n,d:w.d+" Wird im Workout-Tracker freigeschaltet.",ic:"🏋️"});
  if(c)o.push({id:"c:"+c.id,cat:"Challenge",n:c.n,d:c.d+" Belohnung: "+c.xp+" XP.",ic:"⚔️"});
  if(!w&&c2)o.push({id:"c:"+c2.id,cat:"Challenge",n:c2.n,d:c2.d+" Belohnung: "+c2.xp+" XP.",ic:"⚔️"});
  o.push({id:"b:xp",cat:"Boost",n:"XP-Boost",d:"+20 % XP auf deine nächsten 3 Trainings.",ic:"⚡"});
  return o.slice(0,3)};
BU.rewardStates=function(S){var t=BU.tier(S.season.xp);return BU.REWARD_TIERS.map(function(x){var k=BU.rewardKey(S,x),ch=S.rewards[k];return{tier:x,state:ch?"claimed":t>=x?"open":"locked",choice:ch||null}})};
BU.rewardOpen=function(S){return BU.rewardStates(S).filter(function(r){return r.state==="open"}).length};
BU.claimReward=function(tier,optId){var S=BU.S,st=BU.rewardStates(S).filter(function(r){return r.tier===tier})[0];
  if(!st||st.state!=="open")return{err:"Diese Belohnung ist nicht verfügbar."};
  var opt=BU.rewardOptions(S,tier).filter(function(o){return o.id===optId})[0];if(!opt)return{err:"Ungültige Auswahl."};
  var p=optId.split(":");if(p[0]==="w")S.unl.w.push(p[1]);else if(p[0]==="c")S.unl.c.push(p[1]);else{S.boost=S.boost?{n:S.boost.n+3,pct:.2}:{n:3,pct:.2}}
  S.rewards[BU.rewardKey(S,tier)]=optId;BU.save();BU.checkAch(Date.now());return{opt:opt}};

/* ---------- Nach jeder Aktion ---------- */
BU.afterAction=function(now){var S=BU.S,r={bonus:0,chal:null};now=now||Date.now();var td=BU.dk(now),st=BU.dailyStatus(S,now);
  if(st.n===st.total&&!S.dqb[td]){S.dqb[td]=1;BU.addXp(25,now);r.bonus=25}
  r.chal=BU.checkChal(now);BU.checkAch(now);if(BU.mind)BU.mind.check(now);BU.save();return r};
})();
