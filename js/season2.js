/* Build Up – Season-Katalog (12 Monate), Favoriten-Token, Einstufung */
(function(){
"use strict";
var BU=window.BU,EX=BU.EX,DAY=864e5;
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function p2(n){return(n<10?"0":"")+n}

/* ---------- Monatsthemen ---------- */
BU.MONTHS=[["Frostfest","❄️"],["Eisenschmiede","🔨"],["Frühlingserwachen","🌱"],["Sturmlauf","🌪️"],["Maienkraft","🌸"],["Sonnenwende","☀️"],["Hitzeschlacht","🔥"],["Hochsommer","🌊"],["Erntezeit","🌾"],["Nebelpfad","🌫️"],["Dunkelmond","🌑"],["Wintersonnenwende","🕯️"]];
BU.seasonMonth=function(S){var k=(S||BU.S).season.key||BU.monthKey(Date.now());return Math.max(0,Math.min(11,(+k.split("-")[1]||1)-1))};
BU.seasonTheme=function(S){var m=BU.MONTHS[BU.seasonMonth(S)];return{n:m[0],ic:m[1]}};

/* ---------- Workout-Katalog ---------- */
var POOL={
 krieger:{push:["bench","ohp","dips","pushup","closepush","kbpress","triext"],pull:["row","pullup","pulldown","dbrow","chinup","facepull","revfly","invrow"],lower:["squat","rdl","deadlift","lunge","rackpull","goblet","goodmorning","sldl1","bagsquat"],core:["plank","legraise","woodchop","hollow","bearcrawl","farmer","bagcarry"],extra:["kbswing","burpee","farmer","tgu","squatjump"]},
 schurke:{push:["pushup","closepush","pike","dips","kbpress","archer","bench"],pull:["pullup","chinup","invrow","dbrow","bagrow","facepull","hang"],lower:["squatjump","jumplunge","kbswing","bwlunge","squat","pistol","skater","goblet"],core:["hollow","mtnclimb","legraise","plank","burpee","bearcrawl","woodchop"],extra:["burpee","tgu","rope","skater","kbswing"]},
 ranger:{push:["pushup","bench","ohp","closepush","triext","pike","dips"],pull:["pullup","row","bagrow","dbrow","chinup","invrow","pulldown"],lower:["deadlift","bagsquat","lunge","rdl","goodmorning","sldl1","squat","bwlunge"],core:["bearcrawl","plank","bagcarry","farmer","hollow","legraise","burpee"],extra:["farmer","bagcarry","burpee","kbswing","mtnclimb"]},
 moench:{push:["dips","archer","pike","handstand","pushup","closepush"],pull:["chinup","pullup","invrow","hang","bagrow"],lower:["pistol","bwlunge","sldl1","bridge","deepsq","squatjump","jumplunge","goodmorning"],core:["hollow","lsit","plank","superman","legraise","mtnclimb","bearcrawl"],extra:["handstand","burpee","hang","lsit","skater"]},
 barde:{push:["pushup","closepush","pike","kbpress","dips","triext"],pull:["dbrow","invrow","pullup","facepull","revfly","bagrow"],lower:["goblet","skater","lunge","bwlunge","kbswing","squatjump","jumplunge","rdl"],core:["hollow","woodchop","mtnclimb","plank","tgu","bearcrawl","legraise"],extra:["rope","skater","burpee","kbswing","mtnclimb"]},
 priester:{push:["pushup","closepush","pike","kbpress","triext"],pull:["bagrow","invrow","dbrow","facepull","revfly","superman"],lower:["sldl1","bwlunge","bridge","goblet","deepsq","hip9090","rdl","pistol"],core:["plank","sunsal","catcow","superman","tgu","hollow","woodchop"],extra:["sunsal","hip9090","catcow","tgu","bridge"]}
};
/* Stile je Belohnungsstufe: Name, Kurzname, Sätze, Wdh. (Last), Wdh. (Körper), Sek., Hinweis */
var STYLES=[
 {n:"Aufbau",s:"Aufbau",sets:3,lo:8,hi:12,blo:8,bhi:15,tlo:20,thi:40,note:"Nahe am Muskelversagen (RIR 1 bis 2), 60 bis 90 Sek. Pause. Solider Muskelaufbau."},
 {n:"Kraft",s:"Kraft",sets:5,lo:3,hi:5,blo:4,bhi:8,tlo:20,thi:40,note:"Wenige Wiederholungen, saubere Technik, 2 bis 3 Min. Pause. Maximalkraft aufbauen."},
 {n:"Kraftausdauer",s:"Ausdauer",sets:3,lo:15,hi:20,blo:12,bhi:25,tlo:30,thi:60,note:"Hohe Wiederholungen, kurze Pausen (45 bis 60 Sek.). Durchhalten trainieren."},
 {n:"Tempo",s:"Tempo",sets:4,lo:5,hi:8,blo:5,bhi:10,tlo:20,thi:40,note:"Jede Wiederholung explosiv und kontrolliert, 90 Sek. Pause. Schnelligkeit und Technik."},
 {n:"Volumen",s:"Volumen",sets:4,lo:10,hi:15,blo:10,bhi:20,tlo:30,thi:50,note:"Viele Arbeitssätze, RIR 1 bis 2, 60 Sek. Pause. Viel Reiz für das Muskelwachstum."},
 {n:"Gipfel",s:"Gipfel",sets:5,lo:2,hi:4,blo:3,bhi:6,tlo:30,thi:60,note:"Schwere Sätze mit langen Pausen (3 bis 4 Min.). Nur bei guter Erholung, Technik zuerst."}
];
var FOCUS=[["push","push","pull","pull","core"],["lower","lower","lower","core","extra"],["push","pull","lower","core","extra"],["lower","lower","push","pull","core"],["pull","pull","push","core","extra"],["lower","push","pull","core"]];
function rowFor(id,st){var e=EX[id];
  if(e.tm)return[id,st.sets>4?4:3,st.tlo,st.thi];
  if(e.m)return[id,Math.min(4,st.sets),30,40];
  if(e.bw)return[id,st.sets,st.blo,st.bhi];
  return[id,st.sets,st.lo,st.hi]}
var cache={};
BU.sw=function(kit,mi,j){var key="sw_"+kit+"_"+p2(mi+1)+"_"+j;if(cache[key])return cache[key];
  var st=STYLES[j],pool=POOL[kit],fc=FOCUS[(j+mi)%FOCUS.length];
  /* Reihenfolge je Monat verschieben, damit nichts doppelt vorkommt */
  var sig,att=0,ids;
  do{ids=[];fc.forEach(function(pat,k){var lst=pool[pat],i=hash(key+pat+k+":"+att)%lst.length,n=0;while(ids.indexOf(lst[i%lst.length])>=0&&n++<lst.length)i++;ids.push(lst[i%lst.length])});
    sig=ids.slice().sort().join(",")+"|"+j;att++}
  while(sigs[kit+sig]&&sigs[kit+sig]!==key&&att<40);
  sigs[kit+sig]=key;
  var th=BU.MONTHS[mi];
  var w={id:key,n:th[0]+": "+st.n,s:st.s,k:"kraft",art:kit,d:th[1]+" "+st.n+"-Training im Thema "+th[0]+". "+ids.length+" Übungen.",note:st.note,seasonal:1,ex:ids.map(function(id){return rowFor(id,st)})};
  cache[key]=w;return w};
var sigs={};
/* alle Workouts vorab erzeugen: Eindeutigkeit pro Klasse deterministisch (Reihenfolge Monat, Stufe) */
BU.swAll=function(kit){var o=[];for(var m=0;m<12;m++)for(var j=0;j<6;j++)o.push(BU.sw(kit,m,j));return o};
Object.keys(POOL).forEach(function(k){BU.swAll(k)});

var origUnl=BU.unlWorkout;
BU.unlWorkout=function(id){if(String(id).indexOf("sw_")===0){var p=id.split("_");return BU.sw(p[1],+p[2]-1,+p[3])}return origUnl(id)};

/* ---------- Season-Challenges ---------- */
var ROM=["I","II","III","IV","V","VI"];
function since(S,t0){return S.log.filter(function(l){return l.t>=t0})}
function pdays(S,t,p){var k0=BU.dk(t),m=BU.pillarMap(S)[p];return Object.keys(m).filter(function(d){return d>=k0}).length}
function mdays(S,t,k){var k0=BU.dk(t),x=((S.mind||{})[k])||{};return Object.keys(x).filter(function(d){return d>=k0&&x[d]>0}).length}
var FAM=[
 {n:"Eiserne Woche",u:"Krafteinheiten",ic:"⚔️",a:[[7,3],[7,4],[7,4],[10,6],[7,5],[14,9]],t:"Krafteinheiten",m:function(S,t){return since(S,t).filter(function(l){return l.kind!=="ausdauer"}).length}},
 {n:"Atem holen",u:"Min. Zone 2",a:[[14,90],[14,120],[14,150],[14,180],[21,300],[21,360]],t:"Min. Zone 2",m:function(S,t){var m=0;since(S,t).forEach(function(l){(l.ex||[]).forEach(function(e){if(e.c==="z2")e.s.forEach(function(s){m+=s[1]})})});return m}},
 {n:"Tagessieger",a:[[14,5],[14,7],[14,9],[14,11],[21,16],[28,22]],t:"Tage mit allen Daily Quests",m:function(S,t){var k0=BU.dk(t);return Object.keys(S.dqb).filter(function(d){return d>=k0}).length}},
 {n:"Satz-Jäger",a:[[7,60],[7,80],[10,130],[10,160],[14,260],[14,320]],t:"Sätze",m:function(S,t){var n=0;since(S,t).forEach(function(l){n+=l.sets||0});return n}},
 {n:"Rekordjäger",a:[[14,2],[14,3],[14,4],[21,6],[21,7],[28,10]],t:"neue Rekorde",m:function(S,t){return since(S,t).reduce(function(a,l){return a+(l.prs||0)},0)}},
 {n:"Erholungs-Profi",a:[[7,2],[7,3],[10,5],[10,6],[14,9],[14,11]],t:"aktive Regenerationen",m:function(S,t){return S.recs.filter(function(r){return r.t>=t&&r.type!=="rest"}).length}},
 {n:"Draußen-Pakt",a:[[7,4],[7,5],[10,8],[10,9],[14,13],[14,14]],t:"Tage mit Naturzeit",m:function(S,t){return pdays(S,t,"nature")}},
 {n:"Herzens-Pakt",a:[[7,4],[7,5],[10,8],[10,9],[14,13],[14,14]],t:"Tage mit Familie oder Freunden",m:function(S,t){return pdays(S,t,"social")}},
 {n:"Klarheits-Serie",a:[[7,4],[7,5],[10,8],[10,9],[14,13],[14,14]],t:"Tage mit Geist-Training",m:function(S,t){return pdays(S,t,"mind")}},
 {n:"Leseratte",a:[[14,60],[14,100],[14,150],[21,250],[21,350],[28,500]],t:"Seiten",m:function(S,t){var k0=BU.dk(t),x=((S.mind||{}).read)||{},n=0;Object.keys(x).forEach(function(d){if(d>=k0)n+=x[d]||0});return n}},
 {n:"Schreib-Serie",a:[[7,4],[10,6],[14,9],[14,11],[21,16],[28,22]],t:"Tage mit Journal",m:function(S,t){return mdays(S,t,"jour")}},
 {n:"Tonnen-Jäger",a:[[10,12000],[10,16000],[14,30000],[14,40000],[21,70000],[28,100000]],t:"kg bewegt",m:function(S,t){return since(S,t).reduce(function(a,l){return a+(l.vol||0)},0)}}
];
var chCache={};
BU.sc=function(mi,j){var id="sc_"+p2(mi+1)+"_"+j;if(chCache[id])return chCache[id];
  var s=mi*6+j,f=FAM[s%12],o=Math.floor(s/12),a=f.a[o],days=a[0],goal=a[1],xp=Math.round((200+days*18)*(1+.2*o)/10)*10;
  var d={id:id,sc:1,n:f.n+" "+ROM[o],d:goal.toLocaleString("de-DE")+" "+f.t+" in "+days+" Tagen.",days:days,goal:goal,unit:f.t,xp:xp,m:f.m};
  chCache[id]=d;return d};
var origDef=BU.chalDef;
BU.chalDef=function(id){var d=String(id).indexOf("sc_")===0?BU.sc(+id.split("_")[1]-1,+id.split("_")[2]):origDef(id);if(!d||!BU.S)return d;return Object.assign({},d,{xp0:d.xp,xp:BU.scaleXp(d.xp,BU.S)})};
/* alte, nicht mehr als Belohnung genutzte Challenges bleiben nur für laufende Challenges lesbar */

/* ---------- Belohnungen ---------- */
var NOTE=" Gilt bis Monatsende. Mit einem Favoriten-Token bleibt es dauerhaft.";
BU.rewardOptions=function(S,tier){var j=Math.max(0,BU.REWARD_TIERS.indexOf(tier)),mi=BU.seasonMonth(S),kit=POOL[S.build]?S.build:"krieger",w=BU.sw(kit,mi,j),c=BU.sc(mi,j),o=[];
  o.push({id:"w:"+w.id,cat:"Workout",n:w.n,d:w.d+NOTE,ic:"🏋️"});
  o.push({id:"c:"+c.id,cat:"Challenge",n:c.n,d:c.d+" Belohnung: "+BU.chalDef(c.id).xp+" XP."+" Muss im Monat gestartet werden.",ic:"⚔️"});
  o.push({id:"b:xp",cat:"Boost",n:"XP-Boost",d:"+20 % XP auf deine nächsten 3 Trainings.",ic:"⚡"});
  return o};
BU.claimReward=function(tier,optId){var S=BU.S,st=BU.rewardStates(S).filter(function(r){return r.tier===tier})[0];
  if(!st||st.state!=="open")return{err:"Diese Belohnung ist nicht verfügbar."};
  var opt=BU.rewardOptions(S,tier).filter(function(o){return o.id===optId})[0];if(!opt)return{err:"Ungültige Auswahl."};
  var p=optId.split(":"),k=S.season.key;
  if(p[0]==="w")S.unl.w.push({id:p[1],k:k});else if(p[0]==="c")S.unl.c.push({id:p[1],k:k});else{S.boost=S.boost?{n:S.boost.n+3,pct:.2}:{n:3,pct:.2}}
  S.rewards[BU.rewardKey(S,tier)]=optId;BU.save();BU.checkAch(Date.now());return{opt:opt}};
function eid(x){return typeof x==="string"?x:x.id}
BU.unlAvail=function(S,now){var k=BU.monthKey(now||Date.now()),w=[],c=[],fav=S.fav||[];
  S.unl.w.forEach(function(x){if(typeof x==="string")return;if((x.k===k||fav.indexOf(x.id)>=0)&&w.indexOf(x.id)<0)w.push(x.id)});
  S.unl.c.forEach(function(x){if(typeof x==="string")return;if(x.k===k&&c.indexOf(x.id)<0&&S.chalDone.indexOf(x.id)<0&&!(S.chal&&S.chal.id===x.id))c.push(x.id)});
  return{w:w,c:c,fav:fav.slice()}};
BU.favToggle=function(id,now){var S=BU.S,k=BU.monthKey(now||Date.now()),i=S.fav.indexOf(id);
  if(i>=0){S.fav.splice(i,1);BU.save();return{ok:1,off:1}}
  if(S.fav.length>=2)return{err:"Beide Favoriten-Token sind vergeben. Gib zuerst einen frei."};
  if(!S.unl.w.some(function(x){return typeof x!=="string"&&x.id===id&&x.k===k}))return{err:"Nur Workouts dieser Season können Favorit werden."};
  S.fav.push(id);BU.save();return{ok:1}};
/* Starten einer Season-Challenge: nur wenn freigeschaltet und im Monat */
var origStart=BU.startChallenge;
BU.startChallenge=function(id,now){var S=BU.S;now=now||Date.now();
  if(String(id).indexOf("sc_")===0){if(S.chal)return{err:"Es läuft schon eine Challenge."};
    if(BU.unlAvail(S,now).c.indexOf(id)<0)return{err:"Diese Challenge ist nicht freigeschaltet oder abgelaufen."};
    S.chal={id:id,t0:now};BU.save();return{ok:true}}
  return origStart(id,now)};

/* ---------- Einstufung ---------- */
var T=function(id,n,d,ex){return{id:id,n:n,d:d,ex:ex}};
BU.TESTS={
 krieger:[T("u","Unterkörper","Kniebeuge und Kreuzheben",["squat","deadlift"]),T("o","Oberkörper","Bankdrücken, Schulterdrücken, Rudern",["bench","ohp","row"]),T("g","Griff und Rumpf","Klimmzüge und Plank",["pullup","plank"])],
 schurke:[T("u","Unterkörper","Kniebeuge und Rumänisches Kreuzheben",["squat","rdl"]),T("o","Oberkörper","Liegestütze, Klimmzüge, Kettlebell-Press",["pushup","pullup","kbpress"]),T("t","Tempo","Seitliche Sprünge und Core",["skater","hollow"])],
 ranger:[T("u","Unterkörper","Kreuzheben und Rucksack-Kniebeuge",["deadlift","bagsquat"]),T("o","Oberkörper","Liegestütze, Klimmzüge, Rudern",["pushup","pullup","row"]),T("g","Rumpf","Plank und Hollow Hold",["plank","hollow"])],
 moench:[T("d","Druck","Dips und Pike-Liegestütze",["dips","pike"]),T("z","Zug","Klimmzüge, Australian Rows, Dead Hang",["pullup","invrow","hang"]),T("b","Beine und Core","Einbeinkniebeuge, Ausfallschritt, Hollow, L-Sit",["pistol","bwlunge","hollow","lsit"])],
 barde:[T("k","Kraft","Goblet Squat, Kurzhantelrudern, Liegestütze",["goblet","dbrow","pushup"]),T("t","Tempo und Koordination","Seilspringen, Skater, Mountain Climber",["rope","skater","mtnclimb"])],
 priester:[T("m","Mobilität","Tiefe Kniebeuge halten, Brücke, 90/90",["deepsq","bridge","hip9090"]),T("k","Sanfte Kraft","Goblet Squat, Liegestütze, Rucksack-Rudern",["goblet","pushup","bagrow"])]
};
function mode(id){var e=EX[id];if(!e)return"load";return e.bw?(e.tm?"hold":"amrap"):"load"}
BU.calMode=mode;
BU.testDay=function(kit,tid){var t=BU.TESTS[kit].filter(function(x){return x.id===tid})[0];if(!t)return null;
  return{id:"cal_"+kit+"_"+tid,n:"Einstufung: "+t.n,s:"Test",k:"kraft",art:kit,test:true,note:"Einstufung: Wärme dich gut auf. Bei Gewichten steigerst du dich über 3 Sätze (leicht, mittel, Testsatz) und gehst im letzten Satz auf 5 bis 8 Wiederholungen mit 1 bis 2 Wiederholungen Reserve. Bei Körpergewicht oder Halten zählt ein Satz so viele saubere Wiederholungen oder Sekunden wie möglich. Daraus werden deine Startgewichte geschätzt (Richtwerte, nicht exakt).",
  ex:t.ex.map(function(x){var m=mode(x);return m==="load"?[x,3,5,8]:[x,1,1,m==="hold"?180:50]})}};
BU.testHint=function(r){var m=mode(r.x);return m==="load"?"Satz 1 leicht, Satz 2 mittel, Satz 3 Test: 5 bis 8 Wdh., 1 bis 2 in Reserve":m==="hold"?"1 Satz: so lange wie sauber möglich halten (Sek.)":"1 Satz: so viele saubere Wiederholungen wie möglich"};
function e1(S,x){var c=S.cal[x];return c&&c.mode==="load"?c.e1:null}
/* Verhältnisse zu verwandten Übungen (grobe Richtwerte aus gängigen Kraftstandards) */
var RAT={ohp:["bench",.62],row:["bench",.78],rdl:["deadlift",.75],rackpull:["deadlift",.9],lunge:["squat",.22],goblet:["squat",.3],kbswing:["squat",.25],kbpress:["bench",.3],dbrow:["bench",.33],pulldown:["bench",.65],triext:["bench",.25],facepull:["bench",.2],revfly:["bench",.12],woodchop:["bench",.2],farmer:["deadlift",.25],deadlift:["squat",1.15],squat:["deadlift",.87],bench:["ohp",1.6],goodmorning:["deadlift",.35],squatjump:["squat",.0]};
var ALT={ohp:["bench"],row:["bench"],bench:["ohp"],squat:["deadlift","goblet"],deadlift:["squat"],rdl:["squat"],goblet:["squat"]};
BU.calE1=function(S,x){var d=e1(S,x);if(d)return d;var r=RAT[x];if(r&&r[1]>0){var b=e1(S,r[0]);if(b)return b*r[1]}
  /* Rückrichtung: z. B. Goblet aus Kniebeuge */return null};
function stepOf(e){return e.st||(e.u==="lower"?5:2.5)}
BU.applyCal=function(S,row,e,x){var p=S.prog[e.id]||{};if(S.cur&&S.cur.deload===undefined&&false)return;
  var cal=S.cal||{},r0=cal[e.id];
  if(e.c==="z2"||e.c==="int"){var tg=BU.cardioTarget(S,e.id);if(tg)row.tg=tg;return}
  if(e.m)return;
  if(e.bw){if(p.kg!=null&&(+p.kg||0)>0)return;var c=r0&&(r0.mode==="amrap"||r0.mode==="hold")?r0:null;if(!c)return;
    var lo=row.lo,hi=row.hi,rr=Math.max(lo,Math.min(hi,Math.round(c.R*(c.mode==="hold"?.7:.65))));
    if(p.last&&p.last.length)return;row.sets.forEach(function(s){s.reps=rr});row.src="cal";return}
  if(p.kg!=null)return;
  var v=BU.calE1(S,e.id);if(!v)return;
  var kg=v/(1+(row.lo+2)/30),st=row.step||stepOf(e);kg=Math.max(st,Math.floor(kg/st)*st);kg=Math.round(kg*100)/100;
  row.sets.forEach(function(s){s.kg=kg});row.src="cal"};
BU.calUpdate=function(S,e,best,now,isTest){var m=mode(e.x),done=e.sets.filter(function(s){return s.done});if(!done.length)return;
  if(m==="load"){if(!best||e.c||!best.reps||best.reps>12||!(best.kg>0))return;var c=S.cal[e.x];
    if(isTest||!c){if(isTest)S.cal[e.x]={mode:"load",e1:Math.round(best.v*10)/10,kg:best.kg,reps:best.reps,t:now}}
    else if(best.v>c.e1)S.cal[e.x]=Object.assign({},c,{e1:Math.round(best.v*10)/10})}
  else{var R=Math.max.apply(null,done.map(function(s){return+s.reps||0}));if(!R)return;var c2=S.cal[e.x];
    if(isTest)S.cal[e.x]={mode:m,R:R,t:now};else if(c2&&R>c2.R)S.cal[e.x]=Object.assign({},c2,{R:R})}};
/* Ausdauer: 12-Minuten-Test */
BU.CARDIO={run:{n:"Laufen",u:"m",d:"So weit wie möglich in 12 Minuten laufen (Meter).",min:600,max:5000},bike:{n:"Ergo-Bike",u:"Watt",d:"12 Minuten so gleichmäßig hart wie möglich fahren. Durchschnitt in Watt eintragen.",min:40,max:600},row:{n:"Rudern",u:"m",d:"So weit wie möglich in 12 Minuten rudern (Meter).",min:600,max:4500}};
BU.saveCardio=function(kind,v,now){var S=BU.S,c=BU.CARDIO[kind];v=Math.round(+v);if(!c||!(v>=c.min&&v<=c.max))return{err:"Bitte einen plausiblen Wert eingeben ("+c.min+" bis "+c.max+" "+c.u+")."};
  now=now||Date.now();var first=!S.cal.cardio||now-S.cal.cardio.t>20*DAY;S.cal.cardio={mode:kind,v:v,t:now};S.tests.cardio=now;
  if(first)BU.addXp(80,now);BU.save();BU.checkAch(now);return{ok:1,xp:first?80:0}};
function mmss(sec){sec=Math.round(sec);return Math.floor(sec/60)+":"+p2(sec%60)}
BU.cardioPaces=function(c){if(!c)return null;
  if(c.mode==="run"){var sp=c.v/720,f=function(k){return mmss(1000/(sp*k))};return{z2:"ca. "+f(.7)+" min/km",int:"ca. "+f(.92)+" min/km"}}
  if(c.mode==="bike"){return{z2:"ca. "+Math.round(c.v*.6)+" W",int:"ca. "+Math.round(c.v*.88)+" W"}}
  if(c.mode==="row"){var sp2=c.v/720,g=function(k){return mmss(500/(sp2*k))};return{z2:"ca. "+g(.84)+" /500 m",int:"ca. "+g(.96)+" /500 m"}}
  return null};
BU.cardioTarget=function(S,id){var c=S.cal&&S.cal.cardio;if(!c||!/(run|bike|row)$/.test(id))return null;var kind=id.replace(/^(z2|int4)/,"");if(kind!==c.mode)return null;
  var p=BU.cardioPaces(c),z=id.indexOf("z2")===0;return(z?"Zielwert Zone 2: ":"Zielwert Intervall: ")+(z?p.z2:p.int)+" (Richtwert aus deiner Einstufung)"};
BU.calStatus=function(S,now){var kit=S.build,ts=BU.TESTS[kit]||[],n=0,old=false;now=now||Date.now();
  ts.forEach(function(t){var d=BU.testDay(kit,t.id),tt=S.tests[d.id];if(tt){n++;if(now-tt>56*DAY)old=true}});
  var cd=S.tests.cardio;if(cd&&now-cd>56*DAY)old=true;
  return{done:n,total:ts.length,cardio:!!S.cal.cardio,old:old,all:ts.length>0&&n===ts.length&&!!S.cal.cardio}};
/* Erfolge */
var A=BU.ACH;
A.push({id:"cal_first",n:"Vermessen",d:"Absolviere deine erste Einstufung.",cat:"sessions",icon:"📏",f:function(){var t=BU.S.tests;return Object.keys(t).length>=1}});
A.push({id:"cal_all",n:"Klar eingestuft",d:"Schließe alle Einstufungen deiner Klasse und den 12-Minuten-Test ab.",cat:"sessions",icon:"🧭",f:function(){var S=BU.S,st=BU.calStatus(S);return st.all}});
A.push({id:"fav_both",n:"Zwei Lieblinge",d:"Belege beide Favoriten-Token.",cat:"sessions",icon:"★",f:function(){return BU.S.fav.length>=2}});
})();
