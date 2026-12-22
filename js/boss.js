/* Build Up – Raid-Boss: ein Boss pro Monat, Schaden = Season-XP, Kampfbericht nach jedem Training */
(function(){
var BU=window.BU,DAY=864e5,HAS=typeof document!=="undefined",esc=BU.esc;
BU.CATS={kraft:["Wuchtschlag","💪","Kraft"],ausdauer:["Hetzjagd","🏃","Ausdauer"],geist:["Geisteskraft","🧠","Geist"],natur:["Naturzorn","🌲","Natur"],bund:["Band der Familie","🤝","Familie"],erholung:["Regeneration","🧘","Erholung"],quest:["Taktik","📜","Quests"],allg:["Schlag","⚔️","Sonstiges"]};
BU.BOSSES=[
{n:"Hrimgar",ep:"der Frostriese",wk:"kraft",title:"Hrimgar-Bezwinger",
 intro:"Mit dem ersten Frost ist Hrimgar vom Gletscherthron herabgestiegen. Wo er geht, gefriert der Atem. Nur wer Wärme aus Eisen und Schweiß schlägt, bricht seine Rüstung.",
 q:["„Ein Zwerg mit Hantel? Wie niedlich.“","„Das Eis in meinen Adern ist älter als dein Name!“","„Sie… wärmt. Diese Kraft… wärmt.“"],dead:"Hrimgar zerbirst zu Glitzerstaub. Der Winter weicht ein Stück zurück."},
{n:"Ferrum",ep:"der Schmiedekoloss",wk:"ausdauer",title:"Ferrum-Bezwinger",
 intro:"Aus der kalten Esse erhob sich Ferrum, ein Koloss aus Eisen und Glut. Er schmiedet nie müde weiter. Nur wer länger durchhält als sein Hammer, kann ihn überhitzen.",
 q:["„Mein Hammer ruht nie. Und du?“","„Funken! Mehr Funken! Das Metall singt!“","„Der Kern… er glüht zu heiß…“"],dead:"Ferrum erkaltet Stück für Stück. Die Esse verstummt."},
{n:"Wurzelmutter",ep:"die Waldwächterin",wk:"quest",title:"Wurzelmutter-Bezwinger",
 intro:"Der Frühling erwacht, doch die Wurzelmutter zürnt: Ihr Wald wächst ohne Ziel. Sie belohnt nur Menschen mit Plan. Erledige deine Aufgaben, Tag für Tag, und ihre Rinde bricht.",
 q:["„Jedes Jahr kommt einer mit Axt. Du kommst mit Plan?“","„Meine Wurzeln reichen tiefer als deine Disziplin!“","„Ein Samen… den du gesät hast… geht auf.“"],dead:"Die Wurzelmutter sinkt in die Erde. Wo sie fiel, blüht der Wald."},
{n:"Tempestra",ep:"die Sturmwyrm",wk:"geist",title:"Tempestra-Bezwinger",
 intro:"Über den Gipfeln kreist Tempestra, Gewitter in Schuppen. Ihr Zorn macht blind und laut. Wer klaren Kopf behält, liest ihre Blitze und trifft, wo sie schwach ist.",
 q:["„Ich bin der Sturm! Was bist du?“","„Deine Ruhe ist… lästig!“","„Es wird still. Zum ersten Mal still.“"],dead:"Tempestra stürzt in die Wolken. Der Himmel klart auf."},
{n:"Dornenkönigin",ep:"Matriarchin der Ranken",wk:"natur",title:"Dornenkönigin-Bezwinger",
 intro:"Im Mai blüht die Dornenkönigin und mit ihr ein Dickicht aus Gift und Schönheit. Raus ins Freie! Natur, Licht und frische Luft sind Gift für sie.",
 q:["„Bleib doch. Drinnen ist es so bequem.“","„Jede Ranke ein Jahr deines Lebens!“","„Die Sonne… sie brennt…“"],dead:"Die Dornenkönigin welkt. Zurück bleibt eine einzige Blüte."},
{n:"Solaris",ep:"der Sonnenkoloss",wk:"erholung",title:"Solaris-Bezwinger",
 intro:"Zur Sonnenwende steht Solaris im Zenit und brennt alles nieder, was nie rastet. Erholung ist deine Waffe: Wer Kraft sammelt, statt sie zu verbrennen, hält stand.",
 q:["„Ich brenne ewig. Und du?“","„Deine Schatten fressen mein Licht nicht!“","„Ich… verglühe…“"],dead:"Solaris erlischt zu einem sanften Abendlicht."},
{n:"Ignarok",ep:"der Magmadämon",wk:"bund",title:"Ignarok-Bezwinger",
 intro:"Aus dem Schlund des Vulkans kriecht Ignarok. Einzelkämpfer verschlingt er zuerst. Gemeinsamkeit, Familie und Freunde sind das, was er nicht versteht und nicht ertragen kann.",
 q:["„Allein bist du Asche.“","„Ich schmelze jeden Stahl!“","„Ihr… seid zu viele…“"],dead:"Ignarok erstarrt zu Obsidian. Das Feuer legt sich."},
{n:"Dünenschreck",ep:"der Wüstenskorpion",wk:"kraft",title:"Dünenschreck-Bezwinger",
 intro:"Im Hochsommer gräbt sich der Dünenschreck aus dem Sand. Sein Panzer ist hart, sein Stachel schnell. Nur rohe Kraft knackt den Chitin.",
 q:["„Der Sand verschluckt Schwache.“","„Mein Gift macht dich träge!“","„Der Panzer… er bricht…“"],dead:"Der Dünenschreck zerfällt zu Staub. Der Wind trägt ihn fort."},
{n:"Der Erntemann",ep:"Herr der Kürbisfelder",wk:"ausdauer",title:"Erntemann-Bezwinger",
 intro:"Wenn die Felder gelb werden, steht er da: der Erntemann mit der Sense. Er mäht, wer stehen bleibt. Wer in Bewegung bleibt, entkommt ihm und trifft ihn.",
 q:["„Alles hat seine Zeit. Auch du.“","„Lauf nur, ich ernte, was bleibt!“","„Die Sense… sie ist… stumpf…“"],dead:"Der Erntemann fällt als Strohhaufen. Die Ernte ist eingefahren."},
{n:"Nebelwitwe",ep:"Hüterin der Laterne",wk:"geist",title:"Nebelwitwe-Bezwinger",
 intro:"Der Nebel zieht auf, und mit ihm die Witwe mit der kalten Laterne. Sie flüstert Zweifel. Nur ein wacher, ruhiger Geist sieht den Weg durch den Dunst.",
 q:["„Gib auf. Es ist so ruhig hier.“","„Dein Licht ist klein, kleiner Wanderer.“","„Die Laterne… verlischt…“"],dead:"Die Witwe löst sich im Nebel auf. Der Weg liegt klar vor dir."},
{n:"Mondschlund",ep:"der Fenrir",wk:"bund",title:"Mondschlund-Bezwinger",
 intro:"Zum Dunkelmond heult Mondschlund. Er jagt den Einsamen. Das Rudel, deine Familie, deine Leute, bricht seinen Fluch.",
 q:["„Ich rieche Einsamkeit.“","„Mein Rudel ist das Dunkel selbst!“","„Du hast ein Rudel… ich nur den Mond…“"],dead:"Mondschlund verstummt. Der Mond scheint wieder."},
{n:"Kerzenlich",ep:"Fürst der Wintersonnenwende",wk:"natur",title:"Kerzenlich-Bezwinger",
 intro:"In der längsten Nacht erhebt sich der Kerzenlich, jede Flamme ein verlorenes Jahr. Gehe hinaus ins Kalte, atme tief. Wer sich der Natur stellt, löscht seine Kerzen.",
 q:["„Jede Kerze ein Vorsatz, den du vergaßst.“","„Die Nacht ist lang. Meine Geduld länger!“","„Die letzte Kerze… erlischt… ein Jahr, das du genutzt hast.“"],dead:"Die Kerzen erlöschen eine nach der anderen. Das Licht kehrt zurück."}
];
var TH=[25,50,75,100],CH=[200,400,600,1500];
function mIdx(key){return Math.max(0,Math.min(11,(+(String(key).split("-")[1])||1)-1))}
BU.bossHp=function(S,mi){var L=BU.lv(S.xp);return Math.round((11000+400*mi)*Math.min(1.4,1+.006*(L-1))/50)*50};
BU.bossCur=function(S,now){S=S||BU.S;now=now||Date.now();BU.rollSeason(now);var k=S.season.key||BU.monthKey(now);
  if(!S.bosses)S.bosses={};
  if(S.boss&&S.boss.key!==k){S.bosses[S.boss.key]={mi:S.boss.mi,hp:S.boss.hp,dmg:S.boss.dmg,won:!!S.boss.won,cat:S.boss.cat};S.boss=null}
  if(!S.boss){var mi=mIdx(k);S.boss={key:k,mi:mi,hp:BU.bossHp(S,mi),dmg:0,cat:{},log:[],ms:[],won:false}}
  return S.boss};
BU.bossDef=function(b){return BU.BOSSES[(b||BU.S.boss).mi]};
BU.bossTitles=function(S){var o=[];BU.BOSSES.forEach(function(d,i){var w=S.titles&&S.titles["bt_"+i];if(w)o.push(d.title)});return o};
BU.bossKills=function(S){var n=0;BU.BOSSES.forEach(function(d,i){if(S.titles&&S.titles["bt_"+i])n++});return n};
function tracker(b){var S=BU.S;if(BU._fin)return BU._fin;if(!S.cur)return null;return S.cur.bt||(S.cur.bt={bd:{},ms:[],d0:b.dmg})}
BU.bossHit=function(n,now){var S=BU.S,b=BU.bossCur(S,now);if(b.won&&n>0)return 0;
  var cat=BU._cat||"allg",def=BU.bossDef(b),mult=cat===def.wk?1.5:1,t=tracker(b);
  if(BU._load&&BU._load!==1&&(cat==='kraft'))mult*=BU._load;
  var bf=S.buff&&(S.cur||BU._fin)&&(cat==='kraft'||cat==='ausdauer')&&n>0;if(bf)mult*=BU.BUFF_MULT;
  if(cat==='geist'&&n>0&&!BU._extraRun){var dk=BU.dk(now||Date.now());S.gday=S.gday||{};S.gday[dk]=(S.gday[dk]||0)+n}
  var want=Math.round(n*mult);
  var before=b.dmg,after=Math.max(0,Math.min(b.hp,before+want)),d=after-before;if(!d)return 0;
  b.dmg=after;b.cat[cat]=Math.max(0,(b.cat[cat]||0)+d);
  if(t){t.bd[cat]=Math.max(0,(t.bd[cat]||0)+d)}
  if(d>0){b.log.push({t:now||Date.now(),c:cat,d:d});if(b.log.length>40)b.log.shift()}
  TH.forEach(function(th,i){if(b.ms.indexOf(th)<0&&after>=b.hp*th/100){b.ms.push(th);if(t)t.ms.push(th);
    if(th===100){b.won=true;S.titles["bt_"+b.mi]=now||Date.now();BU.addXp(BU.scaleXp(500),now,true);BU.addXp(500,now)}
    BU.addXp(BU.scaleXp(CH[i]),now,true)}});
  if(cat==='geist'&&d>0)BU.geistCheck(now||Date.now());
  return d};
BU.BUFF_MULT=1.4;BU.GEIST_MIN=30;
BU.geistStreak=function(S,now){S.gday=S.gday||{};var d=0,t=now||Date.now(),ok=function(x){var k=BU.dk(x);return(S.gday[k]||0)>=BU.GEIST_MIN&&(!S.gSpent||k>S.gSpent)};
  var today=ok(t);if(!today)t=BU.addDays(t,-1);while(ok(t)&&d<30){d++;t=BU.addDays(t,-1)}return{n:d,today:today}};
BU.geistCheck=function(now){var S=BU.S,g=BU.geistStreak(S,now);if(g.today&&g.n>=3){S.gch=Math.min(2,(S.gch||0)+1);S.gSpent=BU.dk(now);BU.save();if(BU.toast&&BU.S)try{BU.toast("🧠 Geist-Aufladung bereit: nächstes Training ×"+String(BU.BUFF_MULT).replace(".",",")+" Schaden")}catch(e){}}};
BU.buffUse=function(now){var S=BU.S;if(S.buff)return{err:"Aufladung ist schon aktiv."};if(!(S.gch>0))return{err:"Keine Aufladung verfügbar."};S.gch--;S.buff={t:now||Date.now()};BU.save();return{ok:1}};
/* Hook in addXp (nur Season-XP) */
var oAdd=BU.addXp;
BU.addXp=function(n,now,noSeason){var r=oAdd.apply(this,arguments);if(!noSeason&&n&&!BU._inHit){BU._inHit=1;try{BU.bossHit(n,now)}finally{BU._inHit=0}}return r};
/* Kategorie-Kontext */
function ctx(obj,name,fn){var o=obj[name];if(!o)return;obj[name]=function(){var p=BU._cat;BU._cat=fn?fn.apply(this,arguments):p;try{return o.apply(this,arguments)}finally{BU._cat=p}}}
var kindCat=function(){var c=BU.S.cur;return c&&c.kind==="ausdauer"?"ausdauer":"kraft"};
BU.loadF=function(kg,reps,bw){kg=+kg||0;reps=+reps||0;if(kg<=0)kg=bw?35:0;if(!kg||!reps)return 1;return Math.max(.4,Math.min(2.2,Math.pow(kg*reps/500,.6)))};
(function(){var o=BU.toggleSet;BU.toggleSet=function(i,j,vals){var S=BU.S,c=S.cur,pc=BU._cat,pl=BU._load;
  try{var e=c.ex[i],st=e.sets[j];BU._cat=kindCat();BU._load=(e.c||e.tm||c.kind==="ausdauer")?1:BU.loadF(vals&&vals.kg!==undefined?vals.kg:st.kg,vals&&vals.reps!==undefined?vals.reps:st.reps,e.bw);
    var r=o.apply(this,arguments);if(r&&!r.err&&!st.done===false){var t=c.bt;if(t&&BU._load!==1){t.ls=(t.ls||0)+BU._load;t.ln=(t.ln||0)+1}}return r}
  finally{BU._cat=pc;BU._load=pl}}})();
ctx(BU,"doRec",function(){return"erholung"});ctx(BU,"doCheckin",function(){return"erholung"});
ctx(BU,"claimWeekly",function(){return"quest"});ctx(BU,"checkChal",function(){return"quest"});
ctx(BU,"doQuest",function(id){var c="quest";if(BU.PQ){var m={mind:"geist",nature:"natur",social:"bund",body:"erholung"};Object.keys(BU.PQ).forEach(function(p){if(BU.PQ[p].indexOf(id)>=0)c=m[p]||"quest"})}return c});
["hold","addPages","addMed","journal","doEx","check"].forEach(function(k){ctx(BU.mind,k,function(){return"geist"})});
/* Finish: Kampfbericht */
var oFin=BU.finish;
function report(b,t){var d0=t?t.d0:b.dmg;return{ld:t&&t.ln?t.ls/t.ln:0,dist:t&&t.dist||0,buff:!!(t&&t.buff),mi:b.mi,hp:b.hp,d0:d0,d1:b.dmg,bd:t?t.bd:{},ms:t?t.ms:[],won:b.won&&t&&t.ms.indexOf(100)>=0,wk:BU.bossDef(b).wk}}
BU.finish=function(now){var S=BU.S,c=S.cur;if(!c)return oFin.apply(this,arguments);
  var b=BU.bossCur(S,now),pre=c.bt||{bd:{},ms:[],d0:b.dmg};BU._fin=pre;var pc=BU._cat;BU._cat=c.kind==="ausdauer"?"ausdauer":"kraft";
  var r;pre.buff=!!S.buff;try{r=oFin.apply(this,arguments);var ex=BU._extra;BU._extra=null;if(r&&!r.err&&ex>0){BU._cat='ausdauer';BU._fin=pre;BU._extraRun=1;var dd=BU.bossHit(ex,now);pre.dist=dd;BU._extraRun=0}if(r&&!r.err&&BU._out){var bo=BU.bossCur(S,now),nat=Math.round(.3*Math.max(0,bo.dmg-pre.d0));if(nat>0){BU._cat='natur';BU._fin=pre;BU._extraRun=1;BU.bossHit(nat,now)}}if(r&&!r.err&&S.buff){S.buff=null}}finally{BU._cat=pc;BU._fin=null;BU._extra=null;BU._extraRun=0;BU._out=false}
  if(r&&!r.err){b=BU.bossCur(S,now);var rep=report(b,pre);r.boss=rep;if(rep.d1-rep.d0>0||rep.ms.length)BU.fx.push({t:"battle",rep:rep});BU.save()}
  return r};
BU.distEq=function(o){var mode=o.mode,k=0;if(mode==="walk")k=(o.km||0)*.6;else if(mode==="bike"){k=(o.watts||0)*(o.mins||0)*60/1000/70}else if(mode==="row")k=(o.km||0)*1.8;else k=o.km||0;var f=o.effort==="h"?1.3:o.effort==="z"?1.15:1;return Math.min(700,Math.round(k*45*f))};
if(BU.cardioLog){var oCL=BU.cardioLog;BU.cardioLog=function(o){BU._extra=BU.distEq(o);BU._out=!!o.out;try{return oCL.apply(this,arguments)}finally{BU._extra=null;BU._out=false}}}
BU.walkLog=function(o,now){var S=BU.S;now=now||Date.now();var km=+o.km,m=Math.round(+o.mins);
  if(!(km>=.3&&km<=60))return{err:"Bitte die Distanz in km eingeben."};if(!(m>=5&&m<=600))return{err:"Bitte Zeit eingeben (5 bis 600 Minuten)."};
  var spd=km*1000/(m*60);if(spd>3)return{err:"Das ist zu schnell fürs Gehen. Bitte als Laufen eintragen."};
  if(S.cur)return{err:"Beende zuerst dein laufendes Training."};
  var day={id:"walklog",n:"Spaziergang",s:"Gehen",k:"ausdauer",art:S.build||"krieger",ex:[["z2run",1,m,m]]};
  BU.startDay(day,null,now);var c=S.cur,r=c.ex[0];c.t0=now-m*6e4;c.name=day.n;r.sets=[{done:true,kg:"",reps:m,rir:"",hr:""}];
  BU._extra=BU.distEq({mode:"walk",km:km});BU._out=!!o.out;var fin;try{fin=BU.finish(now)}finally{BU._extra=null;BU._out=false}
  if(fin.err)return fin;return{ok:1,entry:fin.entry,gains:fin.gains,prs:fin.prs,boss:fin.boss}};
/* Achievements */
var oStats=BU.stats;BU.stats=function(S,now){var st=oStats.apply(this,arguments);st.bosses=BU.bossKills(S);return st};
[[1,"Bossjäger","Besiege deinen ersten Raid-Boss."],[3,"Titanentöter","Besiege 3 Raid-Bosse."],[6,"Legendenjäger","Besiege 6 Raid-Bosse."],[12,"Herr der zwölf Monate","Besiege alle 12 Raid-Bosse."]].forEach(function(a){BU.ACH.push({id:"boss"+a[0],n:a[1],d:a[2],cat:"boss",icon:"🐉",f:function(s){return(s.bosses||0)>=a[0]}})});
/* Titel */
var oT=BU.mind.titles;BU.mind.titles=function(S,now){var o=oT.apply(this,arguments);BU.bossTitles(S).forEach(function(t){if(o.indexOf(t)<0)o.push(t)});return o};
/* Prognose */
BU.bossPace=function(S,now){var b=BU.bossCur(S,now),d=new Date(now||Date.now()),last=new Date(d.getFullYear(),d.getMonth()+1,0).getDate(),left=Math.max(1,last-d.getDate()+1),rem=Math.max(0,b.hp-b.dmg);
  return{rem:rem,left:left,perDay:Math.ceil(rem/left),pct:b.dmg/b.hp}};
if(!HAS||!BU.views)return;
/* ---------- UI ---------- */
var V=BU.views,A=BU.act,fmt=BU.fmt;
var st=document.createElement("style");st.textContent=".bossbox{position:relative;overflow:hidden;border:2px solid var(--cream);box-shadow:5px 5px 0 var(--frame);margin:0 5px 14px 0;background:#111;border-radius:2px;aspect-ratio:1/1;max-height:62vh;width:100%}.bossbox svg{width:100%;height:100%;display:block}.bossbox.sm{aspect-ratio:16/9;max-height:none}.bossbox.sm svg{height:100%}.hpbar{position:relative;height:18px;background:#1a1210;border:1.5px solid var(--cream);border-radius:3px;overflow:hidden}.hpbar i{position:absolute;left:0;top:0;bottom:0;display:block}.hpbar .tk{position:absolute;top:0;bottom:0;width:1.5px;background:var(--cream);opacity:.6}.hpbar b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 10px var(--mono);color:#fff;text-shadow:0 1px 2px #000}.catrow{display:flex;align-items:center;gap:8px;margin:6px 0;font-size:12px}.catrow .cb{flex:1;height:10px;background:#1a1210;border-radius:2px;overflow:hidden}.catrow .cb i{display:block;height:100%;background:var(--or);width:0;transition:width .9s cubic-bezier(.2,.8,.2,1)}@keyframes bhit{0%{transform:translate(0)}15%{transform:translate(-5px,2px)}30%{transform:translate(5px,-2px)}45%{transform:translate(-3px,1px)}100%{transform:translate(0)}}@keyframes bflash{0%{opacity:.85}100%{opacity:0}}@keyframes bnum{0%{transform:scale(.3);opacity:0}60%{transform:scale(1.2);opacity:1}100%{transform:scale(1)}}.bossbox.hit svg{animation:bhit .5s .3s}.bossbox .fl{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}.bossbox.hit .fl{animation:bflash .45s .3s}.bossbox.dead svg{filter:grayscale(1) brightness(.6);transition:filter 1.6s}.bnum{position:absolute;left:0;right:0;bottom:10px;text-align:center;font:900 46px var(--disp,inherit);color:#ffd58a;text-shadow:0 3px 0 #5a1d08,0 0 18px #e8742a;animation:bnum .6s .4s both}";document.head.appendChild(st);
function bar(b,before){var p0=before/b.hp*100,p1=b.dmg/b.hp*100;return"<div class='hpbar'><i style='width:"+(100-p0)+"%;background:#7a1f12'></i><i class='hpf' data-to='"+(100-p1)+"' style='width:"+(100-p0)+"%;background:linear-gradient(#ff5a3a,#c4301a);transition:width 1.1s cubic-bezier(.2,.8,.2,1) .6s'></i>"+[25,50,75].map(function(t){return"<span class='tk' style='left:"+t+"%'></span>"}).join("")+"<b>"+fmt(Math.max(0,b.hp-b.dmg))+" / "+fmt(b.hp)+"</b></div>"}
function phaseOf(f){return f>=.75?3:f>=.5?2:f>=.25?1:0}
BU.battleHtml=function(it){var rep=it.rep,S=BU.S,def=BU.BOSSES[rep.mi],b={hp:rep.hp,dmg:rep.d1},tot=rep.d1-rep.d0,cats=Object.keys(rep.bd).filter(function(k){return rep.bd[k]>0}).sort(function(a,c){return rep.bd[c]-rep.bd[a]}),mx=cats.length?rep.bd[cats[0]]:1;
  var q="";if(rep.won)q=def.dead;else{var p=-1;[.25,.5,.75].forEach(function(f,i){if(rep.d0<rep.hp*f&&rep.d1>=rep.hp*f)p=i});if(p>=0)q=def.q[p]}
  var h="<div class='lab or' style='margin-bottom:6px'>KAMPFBERICHT · "+esc(BU.MONTHS[rep.mi][0]).toUpperCase()+"</div><div class='bossbox hit"+(rep.won?" dead":"")+"' id='bbx' style='width:min(88vw,340px);aspect-ratio:1/1'>"+BU.bossArt(rep.mi)+"<div class='fl'></div><div class='bnum'>"+(tot>=0?"-":"+")+fmt(Math.abs(tot))+"</div></div>"
   +"<h1 style='font-size:30px;margin-bottom:2px'>"+esc(def.n)+"</h1><div class='mut mb12' style='font:600 13px var(--mono);letter-spacing:.06em'>"+esc(def.ep)+"</div>"
   +"<div style='width:min(88vw,340px);margin:6px 0 10px'>"+bar(b,rep.d0)+"</div>";
  if(q)h+="<div class='mb12 sm' style='width:min(88vw,340px);font-style:italic;color:#e8d9bf'>"+esc(q)+"</div>";
  h+="<div style='width:min(88vw,340px);text-align:left' class='mb12'>"+cats.map(function(k){var c=BU.CATS[k]||BU.CATS.allg;return"<div class='catrow'><span style='width:22px'>"+c[1]+"</span><span style='width:112px'>"+c[0]+(k===rep.wk?" <b class='or'>×1,5</b>":"")+"</span><span class='cb'><i data-w='"+Math.round(rep.bd[k]/mx*100)+"'></i></span><b class='mono' style='width:48px;text-align:right'>"+fmt(rep.bd[k])+"</b></div>"}).join("")+(cats.length?"":"<div class='mut sm'>Kein Schaden.</div>")+"</div>";
  var xl=[];if(rep.ld)xl.push("🏋️ Laststärke Ø ×"+rep.ld.toFixed(2).replace(".",",")+" (schwerer = mehr Schaden)");if(rep.dist)xl.push("📏 Distanz-Bonus +"+fmt(rep.dist));if(rep.buff)xl.push("🧠 Geist-Aufladung ×"+String(BU.BUFF_MULT).replace(".",","));
  if(xl.length)h+="<div class='mb12 sm mut' style='width:min(88vw,340px);text-align:left'>"+xl.join("<br>")+"</div>";
  if(rep.ms.length){var cx=[];rep.ms.forEach(function(t){var i=TH.indexOf(t);if(t===100)cx.push("🏆 Titel <b class='or'>"+esc(def.title)+"</b> · +"+fmt(BU.scaleXp(2000))+" XP");else cx.push("🎁 "+t+" % geschafft · +"+fmt(BU.scaleXp(CH[i]))+" XP")});h+="<div class='mb12 sm' style='width:min(88vw,340px)'>"+cx.join("<br>")+"</div>"}
  else h+="<div class='mb12 mut sm'>Noch "+fmt(Math.max(0,rep.hp-rep.d1))+" Lebenspunkte. Nächste Marke: "+(function(){var n=TH.filter(function(t){return rep.d1<rep.hp*t/100})[0];return n?n+" %":"Sieg"})()+".</div>";
  BU.snd&&BU.snd(rep.won?"level":"done");BU.buzz&&BU.buzz(rep.won?[40,30,40,30,120]:[40,30,60]);
  return h+"<button class='btn' data-a='ovnext'>"+(rep.won?"Sieg!":"Weiter")+"</button>"};
BU.battleAnim=function(){var e=document.getElementById("ov");if(!e)return;[].forEach.call(e.querySelectorAll(".hpf"),function(i){i.style.width=i.dataset.to+"%"});[].forEach.call(e.querySelectorAll(".cb i"),function(i){i.style.width=i.dataset.w+"%"})};
BU.CATTIPS={kraft:"Krafttraining abschließen (Sätze abhaken). Schwerere Gewichte treffen härter.",ausdauer:"Ausdauer-Workouts und „Cardio-Einheit eintragen“ (Distanz zählt extra).",quest:"Wochen-Quests einlösen und die laufende Challenge schaffen.",erholung:"Check-in, Erholungs-Einheiten (Yoga, Dehnen, Spaziergang) und Körper-Quests.",geist:"Meditation, Lesen, Journal, mentale Übungen und Geist-Quests.",natur:"Natur-Quests: Spaziergang, Tageslicht, Schritte, draußen sein, Grünzeit.",bund:"Familien-Quests: Familienzeit, Anruf, Gutes tun, gemeinsam, Besonderes."};
function tipNames(cat){var m={geist:"mind",natur:"nature",bund:"social",erholung:"body"},p=m[cat];if(!p||!BU.PQ)return"";return BU.PQ[p].map(function(id){var q=BU.QUESTS.filter(function(x){return x[0]===id})[0];return q?q[1]:""}).filter(Boolean).join(", ")}
function geistCard(S,now){var g=BU.geistStreak(S,now),ch=S.gch||0,h="<div class='card'><div class='lab'>🧠 Geist-Aufladung</div><div class='sm mt8'>"+(S.buff?"<b class='ok'>Aktiv:</b> Dein nächstes Training macht ×"+String(BU.BUFF_MULT).replace(".",",")+" Schaden.":"Erledige an <b>3 Tagen in Folge</b> Geist-Dinge (ca. "+BU.GEIST_MIN+" XP pro Tag, z. B. Meditation plus Lesen) und lade den nächsten Angriff auf: ×"+String(BU.BUFF_MULT).replace(".",",")+" Schaden im nächsten Training.")+"</div>";
  h+="<div class='row mt8'><span class='mono sm'>Serie: "+Math.min(3,g.n)+" / 3 Tage"+(g.today?" ✓ heute":"")+"</span><span class='mono sm'>Aufladungen: "+ch+" / 2</span></div>";
  if(ch>0&&!S.buff)h+="<button class='btn mt8' style='width:100%' data-a='buffuse'>⚡ Aufladung für das nächste Training einlösen</button>";return h+"</div>"}
function history(S){var h="",rows=[];BU.BOSSES.forEach(function(d,i){var w=S.titles&&S.titles["bt_"+i];rows.push("<div style='text-align:center;opacity:"+(w?1:.55)+"'><div class='bossbox sm' style='aspect-ratio:1/1;margin:0 0 4px;box-shadow:none;border-width:1.5px;"+(w?"":"filter:grayscale(1) brightness(.5)")+"'>"+BU.bossArt(i)+"</div><div class='lab' style='font-size:8.5px'>"+esc(BU.MONTHS[i][0])+"</div><div style='font-size:10px'>"+(w?"🏆 "+esc(d.n):"???")+"</div></div>")});
  return"<h2>Trophäensaal</h2><div style='display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-right:5px'>"+rows.join("")+"</div>"}
V.boss=function(){var S=BU.S,now=Date.now(),b=BU.bossCur(S,now),def=BU.bossDef(b),pc=BU.bossPace(S,now),h="<div class='row l gap12 mb12'><button class='ico' data-a='go' data-r='season' aria-label='Zurück'>←</button><h1>Raid-Boss</h1></div>";
  var wc=BU.CATS[def.wk];
  h+="<div class='bossbox'>"+BU.bossArt(b.mi)+"</div><div class='lab or'>"+esc(BU.MONTHS[b.mi][1]+" "+BU.MONTHS[b.mi][0]).toUpperCase()+"</div><h1 style='font-size:34px;margin:2px 0'>"+esc(def.n)+"</h1><div class='sub mb12'>"+esc(def.ep)+"</div>";
  h+="<div class='card'>"+bar(b,b.dmg).replace(/transition:[^']*/,"")+"<div class='row mt8'><span class='mut sm'>"+(b.won?"Besiegt":"Noch "+pc.left+" Tage")+"</span><span class='mut sm'>"+Math.round(pc.pct*100)+" % Schaden</span></div>"
   +(b.won?"<div class='ok sm mt8'>🏆 Titel „"+esc(def.title)+"“ gewonnen.</div>":"<div class='sm mt8'>Bis zum Sieg: <b>"+fmt(pc.rem)+"</b> Schaden · im Schnitt <b class='or'>"+fmt(pc.perDay)+" pro Tag</b>"+(pc.perDay>600?" (Training plus Quests).":".")+"</div>")+"</div>";
  h+="<div class='card'><div class='lab'>Geschichte</div><div class='sm mt8'>"+esc(def.intro)+"</div></div>";
  h+="<div class='card'><div class='lab'>Schwäche</div><div class='sm mt8'>"+wc[1]+" <b class='or'>"+wc[2]+"</b>: dort macht jede Aktion ×1,5 Schaden.</div><div class='sm mut mt8'><b>So triffst du sie:</b> "+esc(BU.CATTIPS[def.wk])+(tipNames(def.wk)?"<br>"+esc(tipNames(def.wk)):"")+"</div></div>"+geistCard(S,now)+"<div class='card'><div class='lab'>Wie viel Schaden?</div><div class='sm mut mt8'>🏋️ <b>Gewicht:</b> Jeder Satz zählt nach Last (kg × Wdh.). 100 kg × 8 trifft etwa dreimal so hart wie 10 kg × 8.<br>📏 <b>Distanz:</b> Laufen und Rudern bringen pro Kilometer Bonus-Schaden (Rudern zählt mehr, schnelle Einheiten mehr). Dafür „Cardio-Einheit eintragen“ nutzen.</div></div>";
  var cats=Object.keys(b.cat).filter(function(k){return b.cat[k]>0}).sort(function(a,c){return b.cat[c]-b.cat[a]}),mx=cats.length?b.cat[cats[0]]:1;
  h+="<div class='card'><div class='lab'>Schaden nach Angriff</div>"+(cats.length?cats.map(function(k){var c=BU.CATS[k]||BU.CATS.allg;return"<div class='catrow'><span style='width:22px'>"+c[1]+"</span><span style='width:112px'>"+c[0]+"</span><span class='cb'><i style='width:"+Math.round(b.cat[k]/mx*100)+"%;transition:none'></i></span><b class='mono' style='width:52px;text-align:right'>"+fmt(b.cat[k])+"</b></div>"}).join(""):"<div class='mut sm mt8'>Noch kein Treffer. Jedes Training, jede Quest und jede Gewohnheit zählt.</div>")+"</div>";
  h+="<div class='card'><div class='lab'>Belohnungen</div>"+TH.map(function(t,i){var got=b.ms.indexOf(t)>=0;return"<div class='row' style='margin:6px 0;opacity:"+(got?.55:1)+"'><span class='sm'>"+(got?"✅":"🎁")+" "+(t===100?"Sieg: Titel „"+esc(def.title)+"“":t+" % Schaden")+"</span><b class='or mono sm'>+"+fmt(BU.scaleXp(t===100?2000:CH[i]))+" XP</b></div>"}).join("")+"</div>";
  var lg=b.log.slice(-6).reverse();
  if(lg.length)h+="<div class='card'><div class='lab'>Letzte Treffer</div>"+lg.map(function(x){var c=BU.CATS[x.c]||BU.CATS.allg;return"<div class='row sm' style='margin:5px 0'><span>"+c[1]+" "+c[0]+"</span><b class='mono'>-"+fmt(x.d)+"</b></div>"}).join("")+"</div>";
  return h+history(S)+"<div class='mut sm' style='margin:10px 5px 0 0'>Schaden entspricht deinen Season-XP. Jeden Monat wartet ein neuer Boss. Mit 4 bis 5 Trainings allein ist er nicht zu schaffen: Quests, Erholung und Gewohnheiten gehören dazu.</div>"};
A.buffuse=function(){var r=BU.buffUse();if(r.err)BU.toast(r.err);else BU.toast("Aufladung aktiv: nächstes Training ×"+String(BU.BUFF_MULT).replace(".",",")+" Schaden");BU.render(true)};
var oH=V.heute;V.heute=function(){var h=oH(),S=BU.S;if(!S.build)return h;var b=BU.bossCur(S,Date.now()),def=BU.bossDef(b),p=Math.round(b.dmg/b.hp*100);
  var c="<div class='card tap' data-a='go' data-r='boss' style='padding:0;overflow:hidden'><div class='bossbox sm' style='margin:0;border:0;box-shadow:none;border-radius:0'>"+BU.bossArt(b.mi,{small:1})+"</div><div style='padding:10px 14px'><div class='row'><div><div class='lab or'>RAID-BOSS</div><b>"+esc(def.n)+"</b> <span class='mut sm'>"+esc(def.ep)+"</span></div><b class='mono'>"+p+" %</b></div>"+(S.buff?"<div class='sm ok mt8'>⚡ Aufladung aktiv: nächstes Training ×"+String(BU.BUFF_MULT).replace('.',',')+"</div>":(S.gch>0?"<div class='sm or mt8'>🧠 Geist-Aufladung bereit. In der Boss-Ansicht einlösen.</div>":""))+"<div style='margin-top:8px'>"+bar(b,b.dmg).replace(/transition:[^']*/,"")+"</div></div></div>";
  var i=h.indexOf("Vier Säulen");if(i>=0)i=h.lastIndexOf("<div class='card",i);return i<0?h+c:h.slice(0,i)+c+h.slice(i)};
var oS=V.season;V.season=function(){var h=oS(),b=BU.bossCur(BU.S,Date.now()),def=BU.bossDef(b);
  var c="<button class='btn' style='width:100%;margin-bottom:12px' data-a='go' data-r='boss'>🐉 Raid-Boss: "+esc(def.n)+" · "+Math.round(b.dmg/b.hp*100)+" %</button>";
  var i=h.indexOf("<h2>");return i<0?h+c:h.slice(0,i)+c+h.slice(i)};
})();
