/* Build Up – Heldentaten (Titel-Challenges als echte Workouts) und Charaktername */
(function(){
"use strict";
var BU=window.BU,V=BU.views||{},A=BU.act||{},M=BU.mind,esc=BU.esc;
/* Spezifikation je Zeile: [Übung, Sätze, Wdh. (je Satz), kg (optional)] */
BU.FEATS=[
 {id:"murph",n:"Murph",ic:"🎖️",d:"1,6 km Lauf, 100 Klimmzüge, 200 Liegestütze, 300 Kniebeugen, 1,6 km Lauf. Unter 60 Minuten, ohne Weste.",title:"der Murph-Bezwinger",limit:60,xp:600,need:["Klimmzugstange"],rows:[["runm",1,1600],["pullup",10,10],["pushup",10,20],["airsq",10,30],["runm",1,1600]]},
 {id:"murph2",n:"Halber Murph",ic:"🥈",d:"800 m Lauf, 50 Klimmzüge, 100 Liegestütze, 150 Kniebeugen, 800 m Lauf. Unter 35 Minuten.",title:"der Unermüdliche",limit:35,xp:350,need:["Klimmzugstange"],rows:[["runm",1,800],["pullup",10,5],["pushup",10,10],["airsq",10,15],["runm",1,800]]},
 {id:"burpee",n:"Hundert Burpees",ic:"🔥",d:"100 Burpees in höchstens 15 Minuten.",title:"der Unaufhaltsame",limit:15,xp:350,rows:[["burpee",10,10]]},
 {id:"iron",n:"Eisenprobe",ic:"🏋️",d:"Kniebeuge 100 kg, Bankdrücken 60 kg und Kreuzheben 120 kg, je 5 Wiederholungen.",title:"der Eisenheber",xp:450,need:["Langhantel","Rack"],rows:[["squat",1,5,100],["bench",1,5,60],["deadlift",1,5,120]]},
 {id:"iron2",n:"Titanenprobe",ic:"⛓️",d:"Kniebeuge 140 kg, Bankdrücken 100 kg und Kreuzheben 180 kg, je 5 Wiederholungen.",title:"der Titan des Eisens",xp:900,need:["Langhantel","Rack"],rows:[["squat",1,5,140],["bench",1,5,100],["deadlift",1,5,180]]},
 {id:"run5",n:"Fünfer",ic:"👟",d:"5 km Lauf in höchstens 30 Minuten.",title:"der Schnelle",limit:30,xp:350,rows:[["runm",1,5000]]},
 {id:"run10",n:"Zehner",ic:"🏃",d:"10 km Lauf in höchstens 60 Minuten.",title:"der Langstreckenläufer",limit:60,xp:500,rows:[["runm",1,10000]]},
 {id:"row2k",n:"Zweitausender",ic:"🚣",d:"2.000 m Rudern in höchstens 8 Minuten.",title:"der Wellenbrecher",limit:8,xp:450,need:["Rudermaschine"],rows:[["rowm",1,2000]]},
 {id:"pull",n:"Klimmzug-Meister",ic:"🧗",d:"3 Sätze mit je 12 sauberen Klimmzügen.",title:"der Zugkräftige",xp:400,need:["Klimmzugstange"],rows:[["pullup",3,12]]},
 {id:"push",n:"Brustpanzer",ic:"🛡️",d:"5 Sätze mit je 30 Liegestützen.",title:"der Eisenbrust",xp:400,rows:[["pushup",5,30]]},
 {id:"plank",n:"Felsen-Plank",ic:"🪨",d:"Plank 5 Minuten am Stück (300 Sekunden).",title:"der Fels",xp:350,rows:[["plank",1,300]]},
 {id:"swing",n:"Glockenschwinger",ic:"🔔",d:"500 Kettlebell-Swings in höchstens 25 Minuten.",title:"der Glockenschwinger",limit:25,xp:400,need:["Kettlebell"],rows:[["kbswing",25,20]]},
 {id:"hang",n:"Eiserner Griff",ic:"✊",d:"Dead Hang 3 Minuten (180 Sekunden) an der Stange.",title:"der Eiserne Griff",xp:350,need:["Klimmzugstange"],rows:[["hang",1,180]]}
];
BU.feat=function(id){return BU.FEATS.filter(function(f){return f.id===id})[0]};
BU.featOk=function(f){return!(f.need||[]).some(function(e){return BU.S.eq[e]===false})};
BU.featDay=function(f){return{id:"feat_"+f.id,feat:f.id,n:"Heldentat: "+f.n,s:f.n,k:"kraft",art:BU.S.build||"krieger",
  note:"Heldentat für den Titel „"+f.title+"“. "+f.d+(f.limit?" Die Zeit läuft ab dem Start dieses Trainings, also starte erst, wenn du bereit bist.":"")+" Alle Sätze müssen das Ziel erreichen.",
  ex:f.rows.map(function(r){return[r[0],r[1],r[2],r[2]]})}};
BU.featPlan=function(c,day){var f=BU.feat(day.feat);if(!f)return;c.feat=f.id;
  c.ex.forEach(function(r,i){var sp=f.rows[i];if(!sp)return;var mode=BU.EX[r.x]&&BU.EX[r.x].m?"m":BU.EX[r.x]&&BU.EX[r.x].tm?"s":"x";
    r.lo=r.hi=sp[2];r.testRow="Ziel: "+sp[1]+" × "+sp[2]+(mode==="m"?" m":mode==="s"?" Sek.":" Wdh.")+(sp[3]?" mit "+sp[3]+" kg":"")+(f.limit?" · Zeitlimit "+f.limit+" Min.":"");
    r.sets.forEach(function(s){s.reps=sp[2];s.rir=2;if(sp[3])s.kg=sp[3]});r.src=false;r.tg=null})};
BU.featEval=function(c,now){var f=BU.feat(c.feat),S=BU.S;if(!f)return null;var mins=Math.round((now-c.t0)/6000)/10,why="";
  f.rows.forEach(function(sp,i){var r=c.ex[i];if(!r){why=why||"Übung fehlt";return}
    var ok=r.sets.filter(function(s){return s.done&&(+s.reps||0)>=sp[2]&&(!sp[3]||(+s.kg||0)>=sp[3])}).length;
    if(ok<sp[1])why=why||(BU.EX[sp[0]].n+": "+ok+" von "+sp[1]+" Sätzen erreichen das Ziel")});
  if(!why&&f.limit&&mins>f.limit)why="Zeitlimit überschritten ("+Math.ceil(mins)+" statt "+f.limit+" Min.)";
  var res={id:f.id,ok:!why,why:why,mins:mins,first:false};
  if(!why){var first=!S.titles["t_"+f.id];res.first=first;
    if(first){S.titles["t_"+f.id]=now;BU.addXpL(BU.scaleXp(f.xp,S),f.xp,now);res.xp=BU.scaleXp(f.xp,S)}
    var old=S.feats[f.id];if(!old||(f.limit&&mins<old.mins))S.feats[f.id]={t:now,mins:mins}}
  BU.fx.push({t:"feat",id:f.id,ok:!why,why:why,first:res.first,xp:res.xp||0,mins:mins});return res};

/* Titel: Heldentaten-Titel kommen zu den Ausrüstungs-Titeln hinzu */
var origTitles=M.titles;
M.titles=function(S,now){var o=origTitles(S,now);BU.FEATS.forEach(function(f){if(S.titles&&S.titles["t_"+f.id]&&o.indexOf(f.title)<0)o.push(f.title)});return o};

/* Charaktername */
BU.charName=function(S){return(S||BU.S).set.name||""};
if(BU.views&&typeof document!=="undefined"){
document.addEventListener("change",function(e){var el=e.target;if(el.dataset&&el.dataset.c==="cname"){BU.S.set.name=String(el.value||"").replace(/[<>]/g,"").trim().slice(0,24);BU.save();BU.toast(BU.S.set.name?"Name gespeichert":"Name entfernt");BU.render(true)}});

/* Anzeige */
function featCards(S,now){var h="<h2>Heldentaten</h2><p class='mut sm'>Wähle eine Heldentat, starte das Workout und schaffe das Ziel. Dann gehört dir der Titel dauerhaft. Du kannst es beliebig oft versuchen.</p>";
  BU.FEATS.forEach(function(f){var got=S.titles["t_"+f.id],ok=BU.featOk(f),best=S.feats[f.id];
    h+="<div class='card' style='"+(got?"border-color:var(--ok)":"")+"'><div class='row' style='align-items:flex-start'><div><span class='lab or' style='font-size:9px'>"+f.ic+" TITEL: "+esc(f.title.toUpperCase())+"</span><br><b>"+esc(f.n)+"</b><div class='mut sm'>"+esc(f.d)+"</div>"+(best&&f.limit?"<div class='sm ok'>Bestzeit "+best.mins+" Min.</div>":"")+(!ok?"<div class='sm or'>Benötigt: "+f.need.join(", ")+" (in den Einstellungen aktivieren)</div>":"")+"</div><b class='disp or'>"+(got?"✓":"+"+BU.scaleXp(f.xp,S))+"</b></div>"+
    "<button class='btn sm mt8' "+(ok?"":"disabled style='opacity:.4' ")+"data-a='startfeat' data-id='"+f.id+"'>"+(got?"Erneut versuchen":"Workout starten")+"</button></div>"});
  return h}
var oldT=V.training;
V.training=function(){var h=oldT(),m="<h2>Schnellstart</h2>",i=h.indexOf(m),sec=featCards(BU.S,Date.now());return i<0?h+sec:h.slice(0,i)+sec+h.slice(i)};
A.startfeat=function(el){var S=BU.S,f=BU.feat(el.dataset.id);if(!f)return;
  if(S.cur){BU.toast("Du hast noch ein laufendes Training.");BU.go("workout");return}
  if(!BU.featOk(f)){BU.toast("Dafür fehlt Equipment.");return}
  BU.rest.stop();BU.startDay(BU.featDay(f),null);BU.go("workout")};

var oldC=V.charakter;
V.charakter=function(){var h=oldC(),S=BU.S,now=Date.now(),b=BU.BUILDS[S.build||"krieger"],nm=BU.charName(S);
  var key="<div class='card mt12' style='text-align:center'><div class='disp' style='font-size:26px;text-transform:uppercase'>"+esc(b.n)+"</div>";
  if(h.indexOf(key)>=0)h=h.replace(key,"<div class='card mt12' style='text-align:center'><div class='disp' style='font-size:30px'>"+(nm?esc(nm):"<span class='mut'>Dein Name</span>")+"</div><div class='lab'>"+esc(b.n)+"</div>");
  var edit="<h2>Name</h2><div class='card'><input data-c='cname' maxlength='24' value=\""+esc(nm)+"\" placeholder='Name deines Charakters' style='width:100%' aria-label='Name deines Charakters'></div>";
  var done=BU.FEATS.filter(function(f){return S.titles["t_"+f.id]}).length;
  var feats="<div class='card tap row' data-a='go' data-r='training'><div><b>Heldentaten</b><div class='mut sm'>"+done+" von "+BU.FEATS.length+" Titeln erkämpft. Starte sie im Training-Tab.</div></div><span class='or' style='font-size:22px'>›</span></div>";
  var i=h.indexOf("<h2>Titel</h2>");return i<0?h+edit+feats:h.slice(0,i)+edit+feats+h.slice(i)};
}
})();
