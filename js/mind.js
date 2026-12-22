/* Build Up – Geist: Rituale, Journal, Übungen, Items & Charakter */
(function(){
var BU=window.BU,DAY=864e5;
var M=BU.mind={};

/* ---------- Rarität (wie im Vorbild-Genre) ---------- */
BU.RC=["#9d9d9d","#1eff00","#0070dd","#a335ee","#ff8000"];
BU.RN=["Gewöhnlich","Ungewöhnlich","Selten","Episch","Legendär"];
BU.ILVL=[0,10,25,45,70,100];

/* ---------- Pfade ---------- */
M.PATHS={
  alk:{n:"Nüchtern",ic:"🍃",kind:"streak",t:"Alkoholfrei",sub:"Kein Alkohol. Du zählst ab deinem Startdatum.",ms:[7,30,90,180,365]},
  por:{n:"Reinheit",ic:"🛡️",kind:"streak",t:"Ohne Pornografie",sub:"Bewusst auf Pornografie verzichten und Impulse aushalten.",ms:[7,30,90,180,365]},
  med:{n:"Meditation",ic:"🧘",kind:"day",t:"Meditation",sub:"Mindestens 5 Minuten still sitzen oder atmen. Ziel: 10 Min."},
  read:{n:"Lesen",ic:"📖",kind:"day",t:"10 Seiten lesen",sub:"Ein Sachbuch oder Roman, 10 Seiten pro Tag."},
  jour:{n:"Journal",ic:"✍️",kind:"day",t:"Journal",sub:"Kurz schreiben: Gedanken ordnen, Dank, Lernen."}
};
M.MSXP=[50,150,400,800,1500];

/* ---------- Übungen ---------- */
M.EXS=[
 {id:"sigh",n:"Zyklisches Seufzen",ic:"🌬️",k:"breath",min:5,pat:[["Einatmen",2],["Nachatmen",1],["Lang ausatmen",6]],q:"sigh",
  how:"Zweimal kurz durch die Nase einatmen (der zweite Zug füllt nach), dann lang und leise durch den Mund ausatmen. 5 Minuten.",
  why:"In einer Studie von Balban et al. (2023, Cell Reports Medicine) verbesserte 5 Min. täglich über 4 Wochen die Stimmung stärker als Achtsamkeitsmeditation. Kleine Gruppen, aber gute Evidenz für eine so einfache Übung."},
 {id:"box",n:"Box-Atmung",ic:"🔲",k:"breath",min:2,pat:[["Ein",4],["Halten",4],["Aus",4],["Halten",4]],
  how:"4 Sek. ein, 4 halten, 4 aus, 4 halten. 2 Minuten, wenn du angespannt bist.",
  why:"Langsame, gleichmäßige Atmung senkt Puls und Anspannung. Als Technik in Einsatzkräfte-Trainings verbreitet, direkte Studien dazu sind klein."},
 {id:"grat",n:"3 Dinge, für die ich dankbar bin",ic:"🙏",k:"write",f:["Das war heute gut …","Dafür bin ich dankbar …","Das hat mich gefreut …"],q:"grat",
  how:"Schreibe drei konkrete Dinge auf. Konkret schlägt allgemein.",
  why:"Dankbarkeits-Journale zeigen in Meta-Analysen kleine bis mittlere Effekte auf Wohlbefinden. Wirkung kommt von Regelmäßigkeit, nicht von Länge."},
 {id:"reframe",n:"Umdeuten (Reappraisal)",ic:"🔄",k:"write",f:["Was belastet mich gerade?","Welche andere Sichtweise ist ebenso wahr?","Was kann ich als Nächstes tun?"],
  how:"Eine belastende Situation neu bewerten und einen kleinen Schritt festlegen.",
  why:"Kognitive Neubewertung ist eine der am besten belegten Emotionsregulations-Strategien und Kern der Resilienz-Trainings."},
 {id:"reflect",n:"Abend-Reflexion",ic:"🌙",k:"write",f:["Was habe ich heute gut gemacht?","Was würde ich anders machen?","Was nehme ich für morgen mit?"],q:"reflect",
  how:"Drei Fragen im Stil der stoischen Abendreflexion. 3 Minuten reichen.",
  why:"Kurzes Reflektieren stärkt Lernen aus Erfahrung und Selbststeuerung. Als Praxis alt, Studienlage gemischt bis positiv."},
 {id:"ifthen",n:"Wenn-Dann-Plan",ic:"🧩",k:"write",f:["Mein Ziel:","Wenn … (Auslöser, z. B. Stress am Abend)","… dann tue ich … (konkrete Handlung)"],
  how:"Lege fest, was du in einer schwierigen Situation automatisch tust.",
  why:"Implementierungsintentionen (Gollwitzer) erhöhen laut Meta-Analysen die Zielerreichung deutlich, besonders gegen Gewohnheiten."},
 {id:"sos",n:"Impuls-SOS",ic:"🆘",k:"timer",min:10,sos:1,
  how:"Starker Drang? Starte den Timer, atme und beobachte den Drang wie eine Welle: Er steigt, erreicht einen Gipfel und fällt ab. Du musst ihm nicht folgen.",
  why:"„Urge Surfing“ stammt aus der achtsamkeitsbasierten Rückfallprävention. Dranggefühle klingen meist nach Minuten ab. Bei starker Abhängigkeit ersetzt das keine Hilfe."},
 {id:"sit",n:"Stille Meditation",ic:"🕯️",k:"timer",min:10,med:1,
  how:"Setz dich bequem hin, richte die Aufmerksamkeit auf den Atem. Wandert sie ab, bringe sie sanft zurück.",
  why:"Achtsamkeitsmeditation zeigt in Meta-Analysen kleine bis mittlere Effekte auf Stress, Angst und Grübeln. Schon 10 Minuten täglich sind sinnvoll."}
];
M.ex=function(id){return M.EXS.filter(function(e){return e.id===id})[0]};

/* ---------- Evidenz-Karten ---------- */
M.WHY=[
 ["Alkoholpause","Beobachtungsdaten (Dry January): 1 Monat ohne Alkohol ging mit besserem Blutdruck, Gewicht und Insulinwerten einher. Selbstberichte: 70 % schliefen besser, 67 % konzentrierter, 81 % fühlten sich mehr in Kontrolle. Nach 6 Monaten tranken viele weniger. Einschränkung: keine Kausalbeweise, die Zahlen stammen von der Kampagne selbst."],
 ["Pornografie","Die Evidenz ist dünn. Für „NoFap“-Abstinenz als solche gibt es keine guten Belege für Sonderwirkungen. Klein angelegte Studien (z. B. ACT-Training, 28 Männer) zeigen, dass bewusster Umgang und Akzeptanz-Training zwanghaften Konsum stark senken können. Hier steht deshalb Selbstkontrolle im Vordergrund, nicht Strafe. Bei Kontrollverlust hilft eine Beratungsstelle oder Therapie."],
 ["Atmung","Balban et al. 2023 (RCT): 5 Min. täglich, 28 Tage, zyklisches Seufzen verbesserte Stimmung und senkte die Atemfrequenz am meisten. Exploratives Studiendesign."],
 ["Gewohnheiten","Eine Gewohnheit braucht Wiederholung in stabiler Situation. Wie lange es dauert, schwankt stark von Person zu Person (häufig genannt: ca. 2 bis 8 Monate). Ein Ausrutscher ruiniert den Fortschritt nicht, deshalb gibt es hier keinen Strafen-Reset außer deinem eigenen."],
 ["75 Hard & Co.","75 Hard (2 Workouts, Diät, 4 Liter Wasser, Lesen, Foto, bei Fehler Neustart) wird von Fachleuten wegen des Alles-oder-nichts-Prinzips und der Verletzungsgefahr kritisiert. Flexiblere Varianten wie 75 Medium gelten als nachhaltiger. „25 Hard“ ist keine etablierte Challenge: Das hier ist eine eigene, kürzere Version mit 2 Freitagen."],
 ["Journaling","Expressives Schreiben und Dankbarkeits-Journale zeigen kleine bis mittlere Effekte. 10 Minuten reichen. Wichtig ist Regelmäßigkeit."]
];

/* ---------- Zustand ---------- */
M.fresh=function(){return{p:{alk:{on:0,s:null,best:0,fails:0,chk:{},ms:[]},por:{on:0,s:null,best:0,fails:0,chk:{},ms:[]}},med:{},read:{},jour:{},ex:{},xd:{},jl:[],pagesT:0,sos:0,hard:null,hardDone:0,eq:{},seen:{},title:null}};
M.m=function(){var S=BU.S,f=M.fresh(),m=S.mind;
  if(!m||typeof m!=="object"){m=S.mind=f}
  Object.keys(f).forEach(function(k){if(m[k]==null)m[k]=f[k]});
  ["alk","por"].forEach(function(k){if(!m.p[k])m.p[k]=f.p[k];if(!m.p[k].chk)m.p[k].chk={};if(!m.p[k].ms)m.p[k].ms=[]});
  return m};
function dd(a,b){var p=function(k){var x=k.split("-");return new Date(+x[0],+x[1]-1,+x[2]).getTime()};return Math.round((p(b)-p(a))/DAY)}
function xd(m,td){return m.xd[td]=m.xd[td]||{}}
function once(m,td,k,xp,g,now){var x=xd(m,td);if(x[k])return 0;x[k]=1;if(xp)BU.addXp(xp,now);if(g)BU.applyGains(g,now);return xp}
/* Quest automatisch abhaken, wenn die passende Übung gemacht wurde */
function autoQuest(id,now){try{var td=BU.dk(now);if(BU.dailyIds(BU.S,now).indexOf(id)>=0&&BU.qStatus(BU.S,id,td)==="todo")BU.doQuest(id,"done",now)}catch(e){}}

/* ---------- Serien ---------- */
M.streak=function(id,now){var m=M.m(),p=m.p[id],td=BU.dk(now||Date.now());if(!p||!p.on||!p.s)return 0;return Math.max(0,dd(p.s,td))+(p.chk[td]?1:0)};
M.best=function(id,now){var p=M.m().p[id];return Math.max(p.best||0,M.streak(id,now))};
M.start=function(id,now,prior){now=now||Date.now();var m=M.m(),p=m.p[id];prior=Math.max(0,Math.min(3650,Math.round(+prior||0)));p.on=1;p.s=BU.dk(now-prior*864e5);p.chk={};
  if(prior>0){/* Bereits geschaffte Tage: Items und Meilensteine zählen, aber ohne nachträgliche XP */
    p.best=Math.max(p.best||0,prior);M.PATHS[id].ms.forEach(function(th){if(th<=prior&&p.ms.indexOf(th)<0)p.ms.push(th)});
    var ti=M.tiers(BU.S,now);M.SLOTS.forEach(function(sl){var kk=M.key(sl);if(ti[sl]>(m.seen[kk]||0)){m.seen[kk]=ti[sl];m.eq[kk]=ti[sl]}})}
  BU.save();return{prior:prior}};
M.hold=function(id,now){now=now||Date.now();var m=M.m(),p=m.p[id],td=BU.dk(now),r={xp:0,ms:0};
  if(!p.on)return{err:"Starte den Pfad zuerst."};if(p.chk[td])return{err:"Heute schon abgehakt."};
  p.chk[td]=1;r.xp=15;BU.addXp(15,now);BU.applyGains({Geist:1.5,"Disziplin":1},now);
  var st=M.streak(id,now);p.best=Math.max(p.best||0,st);
  M.PATHS[id].ms.forEach(function(th,i){if(st>=th&&p.ms.indexOf(th)<0){p.ms.push(th);r.ms=th;r.msxp=M.MSXP[i];BU.addXp(M.MSXP[i],now)}});
  BU.save();M.check(now);return r};
M.relapse=function(id,now){now=now||Date.now();var p=M.m().p[id],st=M.streak(id,now);p.best=Math.max(p.best||0,st);p.fails=(p.fails||0)+1;p.s=BU.dk(now);p.chk={};BU.save();return{was:st}};
M.stop=function(id){var p=M.m().p[id];p.best=Math.max(p.best||0,M.streak(id));p.on=0;p.s=null;p.chk={};BU.save()};

/* ---------- Tägliche Rituale ---------- */
M.addPages=function(n,now){now=now||Date.now();var m=M.m(),td=BU.dk(now);n=Math.max(0,Math.min(200,Math.round(n)));if(!n)return{};
  m.read[td]=(m.read[td]||0)+n;m.pagesT+=n;var xp=0;
  if(m.read[td]>=10)xp=once(m,td,"read",20,{Geist:1,"Disziplin":1},now);
  if(m.read[td]>=10)autoQuest("read",now);BU.save();M.check(now);return{xp:xp}};
M.addMed=function(min,now){now=now||Date.now();var m=M.m(),td=BU.dk(now);min=Math.max(0,Math.min(180,Math.round(min)));if(!min)return{};
  m.med[td]=(m.med[td]||0)+min;var xp=0;
  if(m.med[td]>=5){xp=once(m,td,"med",20,{Geist:2,"Erholung":1},now);autoQuest("meditate",now)}BU.save();M.check(now);return{xp:xp}};
M.journal=function(kind,fields,mood,now){now=now||Date.now();var m=M.m(),td=BU.dk(now);
  var f=(fields||[]).map(function(x){return String(x||"").trim().slice(0,1200)});
  if(!f.some(function(x){return x}))return{err:"Schreibe mindestens einen Satz."};
  m.jl.unshift({t:now,k:kind,f:f,m:mood||0});if(m.jl.length>400)m.jl.length=400;
  m.jour[td]=(m.jour[td]||0)+1;var xp=once(m,td,"jour",20,{Geist:1.5},now);
  if(kind==="reflect")autoQuest("reflect",now);if(kind==="grat")autoQuest("grat",now);
  BU.save();M.check(now);return{xp:xp}};
M.delEntry=function(t){var m=M.m();m.jl=m.jl.filter(function(e){return e.t!==t});BU.save()};
M.doEx=function(id,now,min){now=now||Date.now();var m=M.m(),td=BU.dk(now),e=M.ex(id);if(!e)return{};
  m.ex[td]=m.ex[td]||{};var first=!m.ex[td][id];m.ex[td][id]=1;var xp=0;
  if(e.sos){m.sos++;xp=once(m,td,"sos",15,{Geist:2,"Disziplin":1},now)}
  else if(e.med){m.med[td]=(m.med[td]||0)+(min||e.min||10);xp=once(m,td,"med",20,{Geist:2,"Erholung":1},now);autoQuest("meditate",now)}
  else if(e.k==="breath"){xp=once(m,td,"ex_"+id,12,{Geist:1,"Erholung":1},now);if(id==="sigh")autoQuest("sigh",now)}
  else xp=once(m,td,"ex_"+id,0,{Geist:1},now);
  BU.save();M.check(now);return{xp:xp,first:first}};
M.todayDone=function(now){now=now||Date.now();var m=M.m(),td=BU.dk(now),o={};
  ["alk","por"].forEach(function(k){o[k]=m.p[k].on?(m.p[k].chk[td]?1:0):-1});
  o.med=(m.med[td]||0)>=5?1:0;o.read=(m.read[td]||0)>=10?1:0;o.jour=(m.jour[td]||0)>=1?1:0;return o};

/* ---------- 25-Tage-Challenge ---------- */
M.HARD={n:"25 Tage Hard",days:25,free:2,xp:600,
  rules:["Bewegung: ein Training, eine Regeneration oder ein 20-Min.-Spaziergang","10 Seiten lesen","Meditation oder Atemübung (mindestens 5 Min.)","Ein Journal-Eintrag","Kein Alkohol (Pfad Nüchtern: „Tag gehalten“ abhaken)"]};
M.hardDay=function(day,now){var S=BU.S,m=M.m(),t0=new Date(day+"T00:00:00").getTime(),t1=t0+DAY,r={};
  r.move=S.log.some(function(l){return l.t>=t0&&l.t<t1})||S.recs.some(function(x){return x.t>=t0&&x.t<t1&&x.type!=="rest"})||((S.q[day]||{}).walk==="done");
  r.read=(m.read[day]||0)>=10;
  r.mind=(m.med[day]||0)>=5||!!((m.ex[day]||{}).sigh||(m.ex[day]||{}).box);
  r.jour=(m.jour[day]||0)>=1;
  r.alk=!!m.p.alk.chk[day];
  r.ok=r.move&&r.read&&r.mind&&r.jour&&r.alk;return r};
M.hardStart=function(now){now=now||Date.now();var m=M.m();if(m.hard&&m.hard.st==="run")return{err:"Läuft bereits."};
  if(!m.p.alk.on)M.start("alk",now);m.hard={s:BU.dk(now),st:"run"};BU.save();return{}};
M.hardInfo=function(now){now=now||Date.now();var m=M.m(),h=m.hard;if(!h)return null;
  var td=BU.dk(now),n=Math.min(dd(h.s,td),M.HARD.days+5),ok=0,miss=0,i,days=[];
  for(i=0;i<=n;i++){var d=BU.dk(BU.addDays(new Date(h.s+"T12:00:00").getTime(),i)),r=M.hardDay(d,now),past=d<td;
    if(r.ok)ok++;else if(past)miss++;days.push({d:d,ok:r.ok,past:past,today:d===td})}
  return{s:h.s,ok:ok,miss:miss,days:days,left:Math.max(0,M.HARD.free-miss),st:h.st,today:M.hardDay(td,now)}};
M.hardAbort=function(){var m=M.m();m.hard=null;BU.save()};

/* ---------- Items ---------- */
M.SLOTS=["head","shoulder","chest","hands","feet","weapon","off","amulet","back","ring"];
M.SL={head:"Kopf",shoulder:"Schultern",chest:"Brust",hands:"Hände",feet:"Füße",weapon:"Waffe",off:"Nebenhand",amulet:"Amulett",back:"Umhang",ring:"Ring"};
M.THR={head:[7,30,90,180,365],chest:[7,30,90,180,365],amulet:[7,30,75,150,300],off:[100,500,1500,3000,6000],shoulder:[7,30,75,150,300],hands:[3,15,40,90,200],weapon:[5,25,75,150,300],feet:[3,10,25,50,100],back:[5,20,50,100,200],ring:[5,20,50,100,200]};
M.REQ={head:["Tage alkoholfrei in Folge (beste Serie)","Tage"],chest:["Tage in Folge ohne Pornografie (beste Serie)","Tage"],amulet:["Tage mit Meditation","Tage"],off:["gelesene Seiten","Seiten"],shoulder:["Tage mit Journal-Eintrag","Tage"],hands:["Tagessiege (alle Daily Quests)","Tagessiege"],weapon:["abgeschlossene Trainings","Trainings"],feet:["Ausdauer-Einheiten","Einheiten"],back:["Tage mit Natur-Quests (draußen, Naturmoment, Spaziergang)","Tage"],ring:["Tage mit Familien- und Sozial-Quests","Tage"]};
M.SUF={head:"der Klarheit",chest:"der Reinheit",amulet:"der Stille",off:"des Wissens",shoulder:"der Reflexion",hands:"der Disziplin",weapon:"des Champions",feet:"der Ausdauer",back:"der Wildnis",ring:"der Verbundenheit"};
M.NOUN={
 krieger:{head:["Helm","m"],shoulder:["Schulterplatten","p"],chest:["Plattenpanzer","m"],hands:["Panzerhandschuhe","p"],feet:["Eisenstiefel","p"],weapon:["Streitaxt","f"],off:["Wappenschild","m"],amulet:["Talisman","m"],back:["Fellumhang","m"],ring:["Siegelring","m"]},
 schurke:{head:["Kapuze","f"],shoulder:["Mantelspange","f"],chest:["Lederharnisch","m"],hands:["Handschuhe","p"],feet:["Schleichstiefel","p"],weapon:["Dolche","p"],off:["Wurfmesser","n"],amulet:["Amulett","n"],back:["Schattenumhang","m"],ring:["Siegelring","m"]},
 ranger:{head:["Jägerhut","m"],shoulder:["Schulterpolster","n"],chest:["Lederweste","f"],hands:["Handschützer","p"],feet:["Wanderstiefel","p"],weapon:["Langbogen","m"],off:["Köcher","m"],amulet:["Amulett","n"],back:["Waldumhang","m"],ring:["Siegelring","m"]},
 moench:{head:["Stirnband","n"],shoulder:["Schulterwickel","m"],chest:["Mönchsrobe","f"],hands:["Handbandagen","p"],feet:["Sandalen","p"],weapon:["Kampfstab","m"],off:["Gebetsperlen","p"],amulet:["Gebetskette","f"],back:["Wanderumhang","m"],ring:["Jadering","m"]},
 barde:{head:["Federhut","m"],shoulder:["Schulterumhang","m"],chest:["Samtwams","n"],hands:["Spielmannshandschuhe","p"],feet:["Spielmannsstiefel","p"],weapon:["Laute","f"],off:["Flöte","f"],amulet:["Medaillon","n"],back:["Reiseumhang","m"],ring:["Siegelring","m"]},
 priester:{head:["Haube","f"],shoulder:["Schulterkragen","m"],chest:["Priestergewand","n"],hands:["Heilerhandschuhe","p"],feet:["Pilgersandalen","p"],weapon:["Heilstab","m"],off:["Gebetbuch","n"],amulet:["Heiliges Symbol","n"],back:["Pilgerumhang","m"],ring:["Siegelring","m"]}};
var ADJ=["Einfach","Geschmiedet","Gehärtet","Erhaben","Legendär"],END={m:"er",f:"e",n:"es",p:"e"};
M.cs=function(slot,kit){var c=BU.CLS&&BU.CLS[kit||BU.S.build];return c&&c[slot]};
M.thr=function(slot,kit){var c=M.cs(slot,kit);return c?c.thr:M.THR[slot]};
M.req=function(slot,kit){var c=M.cs(slot,kit);return c?c.req:M.REQ[slot]};
M.suf=function(slot,kit){var c=M.cs(slot,kit);return c?c.suf:M.SUF[slot]};
M.key=function(slot){return M.cs(slot)?BU.S.build+":"+slot:slot};
M.itemName=function(slot,tier,kit){var n=(M.NOUN[kit]||M.NOUN.krieger)[slot];return ADJ[tier-1]+END[n[1]]+" "+n[0]+" "+M.suf(slot,kit)};
M.TITLES={head:["der Klare","der Unbeugsame"],chest:["der Reine","der Unantastbare"],amulet:["der Stille","der Erleuchtete"],off:["der Belesene","der Weise"],shoulder:["der Nachdenkliche","der Selbsterkenner"],hands:["der Disziplinierte","der Eiserne"],weapon:["der Kämpfer","der Champion"],feet:["der Ausdauernde","der Unermüdliche"],back:["der Wanderer","der Naturverbundene"],ring:["der Verbundene","der Herzensmensch"]};

M.metrics=function(S,now,kit){now=now||Date.now();kit=kit||S.build;var m=M.m(),td=BU.dk(now);
  var pmm=BU.pillarMap?BU.pillarMap(S):{nature:{},social:{}},pm={nature:Object.keys(pmm.nature).length,social:Object.keys(pmm.social).length};
  var cardio=S.log.filter(function(l){return l.kind==="ausdauer"}).length;
  var o={head:M.best("alk",now),chest:M.best("por",now),amulet:Object.keys(m.med).filter(function(k){return m.med[k]>=5}).length,off:m.pagesT,
    shoulder:Object.keys(m.jour).filter(function(k){return m.jour[k]>0}).length,hands:Object.keys(S.dqb||{}).length,weapon:S.log.length,feet:cardio,back:pm.nature,ring:pm.social};
  ["weapon","off","hands","feet"].forEach(function(sl){var c=M.cs(sl,kit);if(c)o[sl]=c.m(S,now)});return o};
M.tierOf=function(slot,v,kit){var t=0;M.thr(slot,kit).forEach(function(x,i){if(v>=x)t=i+1});return t};
M.tiers=function(S,now){var mt=M.metrics(S,now),o={};M.SLOTS.forEach(function(s){o[s]=M.tierOf(s,mt[s])});return o};
M.equipped=function(S,slot,now){var m=M.m(),best=M.tierOf(slot,M.metrics(S,now)[slot]),e=m.eq[M.key(slot)];return(e!=null&&e<=best)?e:best};
M.gear=function(S,now){var o={};M.SLOTS.forEach(function(s){o[s]=M.equipped(S,s,now)});return o};
M.gs=function(S,now){var g=M.gear(S,now),t=0;M.SLOTS.forEach(function(s){t+=BU.ILVL[g[s]]});return t};
M.titles=function(S,now){var ti=M.tiers(S,now),o=[];M.SLOTS.forEach(function(s){if(ti[s]>=3)o.push(M.TITLES[s][0]);if(ti[s]>=5)o.push(M.TITLES[s][1])});return o};
M.title=function(S,now){var t=M.titles(S,now),c=M.m().title;return(c&&t.indexOf(c)>=0)?c:(t.length?t[t.length-1]:"")};

/* Prüft neue Items und Herausforderung. Wird nach jeder Aktion aufgerufen. */
M.check=function(now){now=now||Date.now();var S=BU.S,m=M.m(),ti=M.tiers(S,now),out=[];
  M.SLOTS.forEach(function(s){var kk=M.key(s),seen=m.seen[kk]||0;if(ti[s]>seen){for(var t=seen+1;t<=ti[s];t++){out.push({slot:s,tier:t});BU.addXp(t*40,now)}
    m.seen[kk]=ti[s];m.eq[kk]=ti[s];BU.fx.push({t:"item",slot:s,tier:ti[s]})}});
  ["alk","por"].forEach(function(k){var p=m.p[k];if(p.on)p.best=Math.max(p.best||0,M.streak(k,now))});
  var h=m.hard;if(h&&h.st==="run"){var i=M.hardInfo(now);
    if(i.ok>=M.HARD.days){h.st="done";m.hardDone++;BU.addXp(M.HARD.xp,now);BU.fx.push({t:"hard"});out.push({hard:1})}
    else if(i.miss>M.HARD.free){h.st="failed"}}
  BU.save();return out};

/* ---------- Erfolge ---------- */
var A=BU.ACH;function ac(id,n,d,cat,icon,f){A.push({id:id,n:n,d:d,cat:cat,icon:icon,f:f})}
[7,30,90,180,365].forEach(function(v){ac("alk"+v,v+" Tage nüchtern",v+" Tage in Folge ohne Alkohol.","mind","🍃",function(s){return s.mind.head>=v})});
[7,30,90].forEach(function(v){ac("por"+v,v+" Tage Reinheit",v+" Tage in Folge ohne Pornografie.","mind","🛡️",function(s){return s.mind.chest>=v})});
[1,7,30,75].forEach(function(v){ac("med"+v,v==1?"Erste Meditation":v+" Meditationstage",v==1?"Meditiere mindestens 5 Minuten.":"An "+v+" Tagen meditiert.","mind","🧘",function(s){return s.mind.amulet>=v})});
[1,7,30,75].forEach(function(v){ac("jr"+v,v==1?"Erster Eintrag":v+" Journal-Tage",v==1?"Schreibe deinen ersten Journal-Eintrag.":"An "+v+" Tagen ins Journal geschrieben.","mind","✍️",function(s){return s.mind.shoulder>=v})});
[100,500,1500].forEach(function(v){ac("pg"+v,v+" Seiten",v+" Seiten gelesen.","mind","📖",function(s){return s.mind.off>=v})});
ac("sos1","Welle gesurft","Nutze den Impuls-SOS und halte einen Drang aus.","mind","🌊",function(s){return s.sos>=1});
ac("hard1","25 Tage Hard","Schließe die 25-Tage-Challenge ab.","mind","🔥",function(s){return s.hardDone>=1});
ac("gear1","Erstes Item","Verdiene dein erstes Item.","mind","🎒",function(s){return s.slotsFilled>=1});
ac("gear8","Vollständig ausgerüstet","Fülle alle 10 Ausrüstungsplätze.","mind","🛡️",function(s){return s.slotsFilled>=10});
ac("gs200","Gearscore 200","Erreiche Gearscore 200.","mind","⚔️",function(s){return s.gs>=200});
ac("gs500","Gearscore 500","Erreiche Gearscore 500.","mind","👑",function(s){return s.gs>=500});
ac("leg1","Legendäres Item","Verdiene ein legendäres Item.","mind","🔶",function(s){return s.legend>=1});

[7,30,100].forEach(function(v){ac("nat"+v,v+" Natur-Tage","An "+v+" Tagen Zeit in der Natur verbracht.","pillar","🌲",function(s){return s.pil.nature>=v})});
[7,30,100].forEach(function(v){ac("soc"+v,v+" Familien-Tage","An "+v+" Tagen bewusst Zeit mit Familie oder Freunden verbracht.","pillar","🤝",function(s){return s.pil.social>=v})});
ac("pbal","Im Gleichgewicht","Stärke alle vier Säulen an je 3 Tagen in einer Woche.","pillar","☯️",function(s){return s.pilBal});
ac("pwk1","Vier Säulen","Hole die Wochen-Quest „Vier Säulen“ ab.","pillar","🏛️",function(s){return s.pilClaims>=1});
ac("pwk5","Fundament","Hole 5-mal die Wochen-Quest „Vier Säulen“ ab.","pillar","🏰",function(s){return s.pilClaims>=5});
ac("kind10","Gutes tun","Erledige 10-mal die Quest „Gutes tun“.","pillar","💛",function(s){return s.kind>=10});
ac("par1","Ruhiger Pol","Schließe deine erste Eltern-Challenge ab.","pillar","👨‍👧",function(s){return s.parChal>=1});
ac("par5","Elternkraft","Schließe 5 Eltern-Challenges ab.","pillar","🏡",function(s){return s.parChal>=5});
BU.mindStats=function(S,now){var ti=M.tiers(S,now),m=M.m(),f=0,l=0;M.SLOTS.forEach(function(s){if(ti[s]>0)f++;if(ti[s]>=5)l++});
  var pm=BU.pillarMap(S),pw=BU.pillars(S,now),cnt=0;Object.keys(S.q).forEach(function(d){if(S.q[d].kind==="done")cnt++});
  var pc=Object.keys(S.wqc).filter(function(k){return k.slice(-4)===":pil"}).length,pcl=S.chalDone.filter(function(id){var d=BU.chalDef(id);return d&&d.par}).length;
  return{cls:BU.clsStats(S,now),pil:{nature:Object.keys(pm.nature).length,social:Object.keys(pm.social).length},pilBal:pw.every(function(x){return x.week>=3}),pilClaims:pc,kind:cnt,parChal:pcl,mind:M.metrics(S,now),sos:m.sos,hardDone:m.hardDone,slotsFilled:f,gs:M.gs(S,now),legend:l}};
})();
