/* Build Up – Daten: Builds, Übungen, Pläne, Erfolge */
(function(){
var BU=window.BU=window.BU||{};
BU.ATTRS=["Stärke","Tempo","Ausdauer","Geschick","Kraftausdauer","Mobilität","Erholung","Disziplin","Geist"];
BU.AICON={"Stärke":"🏋️","Tempo":"⚡","Ausdauer":"🫀","Geschick":"🎯","Kraftausdauer":"🔥","Mobilität":"🧘","Erholung":"🌙","Disziplin":"🔒","Geist":"🧠"};
BU.EQ=["Rack","Langhantel","Kurzhanteln","Seilzug","Rudermaschine","Ergo-Bike","Klimmzugstange","Kettlebell"];
BU.RANKS=["Rekrut","Anwärter","Läufer","Kämpfer","Veteran","Elite","Champion","Held","Titan","Legende"];
BU.SEASON_TIERS=[["Bronze IV",0],["Bronze III",300],["Bronze II",550],["Bronze I",900],["Silber IV",1250],["Silber III",1700],["Silber II",2100],["Silber I",2600],["Gold IV",3100],["Gold III",3650],["Gold II",4200],["Gold I",4900],["Platin",5600],["Diamant",6700],["Meister",7850],["Legende",9100]];
BU.FRAMES=[["bronze","Bronze-Rahmen",0],["silber","Silber-Rahmen",4],["gold","Gold-Rahmen",8],["platin","Platin-Rahmen",12],["diamant","Diamant-Rahmen",13],["legende","Legenden-Rahmen",15]];
BU.BGS=[["nacht","Neon-Skyline",0],["glut","Glut",1000],["dämmerung","Dämmerung",5000],["nebel","Nebel",15000],["gold","Goldene Stunde",40000]];
BU.BGCOL={nacht:["#e8742a","#ffb347"],glut:["#ff4d2e","#ff9a52"],"dämmerung":["#d65a9e","#8a5cf0"],nebel:["#5fa7a0","#9ad1c8"],gold:["#e8b422","#ffe08a"]};

BU.PAL={
 moench:["#0e1e26","#3f8da0","#f3e3b0"],barde:["#2e0e1c","#d9505c","#ffdca6"],priester:["#101c33","#8fc2e6","#fff4c6"],
 krieger:["#3a0f08","#e8742a","#ffd58a"],schurke:["#241552","#d65a9e","#ffd28a"],ranger:["#0b2a22","#3f8f6b","#f2d58a"],
 ocean:["#071c3a","#2f7fd0","#ffe0a0"],ice:["#0e2a52","#7fb6e8","#fff2cc"],gold:["#2b1a05","#e0a82e","#fff0b0"],violet:["#1a1a2e","#6a4c93","#f7b267"],fire:["#2a0a05","#ff5a2e","#ffd08a"],night:["#06070f","#2b3a67","#cfe0ff"],dawn:["#2a1230","#ff7a59","#ffe3a3"]
};

/* Builds */
BU.BUILDS={
 schurke:{n:"Schurke",t:"Tempo und Raffinesse",d:"Schnell, wendig, explosiv. Power, Intervalle und saubere Technik.",w:{Tempo:1.5,Geschick:1.5,Ausdauer:1.2,"Stärke":.9},pal:"schurke",pose:"run",pil:["Konzentration unter Druck","Tempo, Power, Technik","Draußen sprinten, klettern, Stadtlauf","Mit Team oder Freunden Tempo machen"]},
 ranger:{n:"Ranger",t:"Survival und SWAT",d:"Ausdauer, Zugkraft und Kraftausdauer für den Einsatz.",w:{Ausdauer:1.5,Kraftausdauer:1.5,"Stärke":1.1,Geschick:1.1},pal:"ranger",pose:"stand",pil:["Ruhe und Wachsamkeit im Einsatz","Ausdauer, Zugkraft, Kraftausdauer","Wald, Wasser, Survival-Skills","Team und Familie im Notfall absichern"]},
 krieger:{n:"Krieger",t:"Strongman und Maximalkraft",d:"Schwere Grundübungen, Carries und eine solide Ausdauerbasis.",w:{"Stärke":1.6,Kraftausdauer:1.1,Disziplin:1.1},pal:"krieger",pose:"lift",pil:["Disziplin, Ruhe nach dem schweren Satz","Maximalkraft, Strongman, Carries","Training draußen: Steine, Holz, Berg","Die Familie schützen und gemeinsam stark sein"]},
 moench:{n:"Mönch",t:"Calisthenics und Körperbeherrschung",d:"Eigengewicht, Balance, Handstand und Mobilität. Kontrolle statt Gewicht.",w:{Kraftausdauer:1.5,Geschick:1.5,"Mobilität":1.3,"Stärke":1.0,Geist:1.2},pal:"moench",pose:"fist",pil:["Stille, Meditation, Atem","Calisthenics: Zug, Druck, Core, Balance","Park, Reck, Wald und Berg als Dojo","Gemeinsam üben, Schüler und Lehrer sein"]},
 barde:{n:"Barde",t:"Rhythmus, Ausdauer und Koordination",d:"Seilspringen, Tanz-Cardio, Kettlebells und Intervalle. Spaß, Tempo, Ausdauer.",w:{Ausdauer:1.5,Tempo:1.3,Geschick:1.4,Kraftausdauer:1.1},pal:"barde",pose:"stand",pil:["Ausdruck, Journal, Freude am Tun","Cardio, Rhythmus, Koordination","Draußen bewegen, tanzen, Seil springen","Gemeinsam bewegen, Menschen verbinden"]},
 priester:{n:"Priester",t:"Heilung, Mobilität und Fürsorge",d:"Yoga-Flow, sanfte Kraft, Zone 2 und Erholung. Für dich selbst und für andere da sein.",w:{"Mobilität":1.5,"Erholung":1.5,Ausdauer:1.2,Geist:1.4,Disziplin:1.1},pal:"priester",pose:"lotus",pil:["Selbstmitgefühl, Dankbarkeit, Gebet oder Stille","Mobilität, sanfte Kraft, Erholung","Spaziergänge, Gärten, Wasser","Gutes tun, zuhören, Fürsorge"]}
};

/* Übungsbibliothek: n Name, u Gruppe, eq Geräte, a Hauptattribut, b Nebenattribut, bw Körpergewicht, tm Sekunden, m Meter, alt Ersatz */
var E=BU.EX={};
function ex(id,n,u,eq,a,b,alt,o){E[id]=Object.assign({id:id,n:n,u:u,eq:eq,a:a,b:b,alt:alt||null},o||{})}
ex("squat","Kniebeuge","lower",["Rack","Langhantel"],"Stärke","Kraftausdauer","bagsquat");
ex("bench","Bankdrücken","upper",["Rack","Langhantel"],"Stärke",null,"pushup");
ex("ohp","Schulterdrücken","upper",["Rack","Langhantel"],"Stärke",null,"pike");
ex("deadlift","Kreuzheben","lower",["Langhantel"],"Stärke","Kraftausdauer","sldl1");
ex("rdl","Rumänisches Kreuzheben","lower",["Langhantel"],"Stärke",null,"sldl1");
ex("rackpull","Rack Pulls","lower",["Rack","Langhantel"],"Stärke",null,"rdl");
ex("row","Langhantelrudern","upper",["Langhantel"],"Stärke","Kraftausdauer","dbrow");
ex("pullup","Klimmzüge","upper",["Klimmzugstange"],"Stärke","Kraftausdauer","pulldown",{bw:1});
ex("pulldown","Seilzug-Latzug","upper",["Seilzug"],"Stärke",null,"dbrow");
ex("facepull","Seilzug Face Pulls","upper",["Seilzug"],"Geschick","Stärke","revfly",{st:2.5});
ex("triext","Seilzug-Trizepsdrücken","upper",["Seilzug"],"Stärke","Kraftausdauer","closepush",{st:2.5});
ex("woodchop","Seilzug-Holzhacker","core",["Seilzug"],"Geschick","Kraftausdauer","plank",{st:2.5});
ex("dbrow","Einarmiges Kurzhantelrudern","upper",["Kurzhanteln"],"Stärke",null,"bagrow",{st:2});
ex("revfly","Umgekehrte Flys","upper",["Kurzhanteln"],"Geschick",null,"bagrow",{st:1});
ex("lunge","Ausfallschritte","lower",["Kurzhanteln"],"Stärke","Geschick","bwlunge",{st:2});
ex("farmer","Farmer’s Walk","carry",["Kurzhanteln"],"Stärke","Kraftausdauer","bagcarry",{m:1,st:2});
ex("kbswing","Kettlebell Swings","lower",["Kettlebell"],"Tempo","Kraftausdauer","goodmorning",{st:4});
ex("kbpress","Kettlebell Clean und Press","upper",["Kettlebell"],"Geschick","Stärke","pike",{st:4});
ex("pushup","Liegestütze","upper",[],"Kraftausdauer","Stärke",null,{bw:1});
ex("closepush","Enge Liegestütze","upper",[],"Kraftausdauer","Stärke",null,{bw:1});
ex("pike","Pike-Liegestütze","upper",[],"Stärke","Kraftausdauer",null,{bw:1});
ex("bagsquat","Rucksack-Kniebeuge","lower",[],"Kraftausdauer","Stärke",null,{bw:1});
ex("sldl1","Einbein-Kreuzheben","lower",[],"Geschick","Stärke",null,{bw:1});
ex("bagrow","Rucksack-Rudern","upper",[],"Kraftausdauer",null,null,{bw:1});
ex("bagcarry","Rucksack-Carry","carry",[],"Kraftausdauer","Stärke",null,{m:1,bw:1});
ex("goodmorning","Good Mornings","lower",[],"Stärke",null,null,{bw:1});
ex("bwlunge","Ausfallschritte ohne Gewicht","lower",[],"Kraftausdauer","Geschick",null,{bw:1});
ex("jumplunge","Sprung-Ausfallschritte","lower",[],"Tempo","Geschick",null,{bw:1});
ex("squatjump","Squat Jumps","lower",[],"Tempo","Geschick",null,{bw:1});
ex("burpee","Burpees","core",[],"Kraftausdauer","Ausdauer",null,{bw:1});
ex("bearcrawl","Bear Crawl","core",[],"Kraftausdauer","Geschick",null,{bw:1,m:1});
ex("plank","Plank","core",[],"Kraftausdauer","Stärke",null,{bw:1,tm:1});
ex("hollow","Hollow Hold","core",[],"Geschick","Kraftausdauer",null,{bw:1,tm:1});
ex("legraise","Beinheben hängend","core",["Klimmzugstange"],"Geschick","Stärke","hollow",{bw:1});
/* Heldentaten-Übungen */
ex("runm","Lauf (Meter)","cardio",[],"Ausdauer","Tempo",null,{m:1,bw:1});
ex("rowm","Rudern (Meter)","cardio",["Rudermaschine"],"Ausdauer","Kraftausdauer","runm",{m:1,bw:1});
ex("airsq","Kniebeuge (Körpergewicht)","lower",[],"Kraftausdauer","Stärke",null,{bw:1});
/* Ausdauer: c = Typ */
ex("z2bike","Zone 2 Ergo-Bike","cardio",["Ergo-Bike"],"Ausdauer",null,"z2run",{c:"z2"});
ex("z2row","Zone 2 Rudern","cardio",["Rudermaschine"],"Ausdauer","Kraftausdauer","z2run",{c:"z2"});
ex("z2run","Zone 2 Lauf oder Marsch","cardio",[],"Ausdauer",null,null,{c:"z2"});
ex("int4bike","Intervalle 4×4 Ergo-Bike","cardio",["Ergo-Bike"],"Ausdauer","Tempo","int4run",{c:"int"});
ex("int4row","Intervalle 4×4 Rudern","cardio",["Rudermaschine"],"Ausdauer","Kraftausdauer","int4run",{c:"int"});
ex("int4run","Intervalle 4×4 Lauf","cardio",[],"Ausdauer","Tempo",null,{c:"int"});

ex("chinup","Chin-Ups","upper",["Klimmzugstange"],"Stärke","Kraftausdauer","invrow",{st:2});
ex("invrow","Australian Pull-Ups (unter Tisch/Stange)","upper",[],"Kraftausdauer","Stärke",null,{bw:1});
ex("dips","Dips (Stuhl/Barren)","upper",[],"Stärke","Kraftausdauer",null,{bw:1});
ex("archer","Archer-Liegestütze","upper",[],"Geschick","Kraftausdauer",null,{bw:1});
ex("hang","Aktives Hängen","upper",["Klimmzugstange"],"Geschick","Kraftausdauer","plank",{bw:1,tm:1});
ex("handstand","Handstand-Halt an der Wand","upper",[],"Geschick","Stärke",null,{bw:1,tm:1});
ex("lsit","L-Sit (Boden/Stühle)","core",[],"Geschick","Kraftausdauer",null,{bw:1,tm:1});
ex("pistol","Pistol Squat (assistiert)","lower",[],"Geschick","Stärke",null,{bw:1});
ex("superman","Superman-Halt","core",[],"Mobilität","Stärke",null,{bw:1,tm:1});
ex("deepsq","Tiefe Hocke halten","lower",[],"Mobilität","Erholung",null,{bw:1,tm:1});
ex("bridge","Glute Bridge","lower",[],"Stärke","Mobilität",null,{bw:1});
ex("sunsal","Sonnengruß-Flow","core",[],"Mobilität","Erholung",null,{bw:1});
ex("catcow","Katze-Kuh","core",[],"Mobilität","Erholung",null,{bw:1});
ex("hip9090","90/90 Hüftwechsel","lower",[],"Mobilität","Geschick",null,{bw:1});
ex("goblet","Goblet-Kniebeuge","lower",["Kettlebell"],"Stärke","Mobilität","bagsquat",{st:4});
ex("tgu","Turkish Get-up","core",["Kettlebell"],"Geschick","Stärke","plank",{st:2});
ex("rope","Seilspringen","cardio",[],"Tempo","Ausdauer",null,{bw:1,tm:1});
ex("skater","Skater-Sprünge","lower",[],"Tempo","Geschick",null,{bw:1});
ex("mtnclimb","Bergsteiger","core",[],"Kraftausdauer","Ausdauer",null,{bw:1});
ex("dance","Rhythmus-Cardio (Tanz, Aerobic, lockeres Seil)","cardio",[],"Ausdauer","Geschick",null,{c:"z2"});

var Z2="Zone 2: Nasenatmung möglich, Puls etwa 65 bis 75 % der maximalen Herzfrequenz. Baut die aerobe Basis auf, ohne viel Erholung zu kosten.";
var IV="Norwegisches 4×4: Nach 10 Min. Einfahren 4 Min. hart (85 bis 95 % HFmax), dann 3 Min. locker. Für den VO2max-Zuwachs gut belegt. Danach 5 Min. ausfahren.";
var PW="Explosiv und frisch: wenige Wiederholungen, volle Pausen (2 bis 3 Min.). Schnellkraft verlangt Qualität vor Menge.";
var KR="Mittlere Wiederholungszahlen bei RIR 1 bis 3 (Wiederholungen im Tank). Steigere das Gewicht, sobald alle Sätze die obere Grenze sauber erreichen.";
/* Plan: [exId, Sätze, lo, hi] */
BU.DAYS={
 schurke:[
  {id:"s0",n:"Power",s:"Power",k:"kraft",art:"dawn",note:PW,ex:[["squatjump",4,5,6],["kbswing",5,10,15],["jumplunge",3,6,10],["hollow",3,20,40]]},
  {id:"s1",n:"Kraft Ganzkörper",s:"Kraft",k:"kraft",art:"violet",note:KR,ex:[["squat",4,5,7],["pullup",4,5,8],["pushup",3,10,15],["woodchop",3,10,12]]},
  {id:"s2",n:"Intervalle 4×4",s:"4×4",k:"ausdauer",art:"fire",note:IV,ex:[["int4bike",4,4,4]]},
  {id:"s3",n:"Zone 2 und Mobility",s:"Zone 2",k:"ausdauer",art:"ocean",note:Z2,ex:[["z2bike",1,40,60]]}
 ],
 ranger:[
  {id:"r0",n:"Kraft Zug",s:"Zug",k:"kraft",art:"ranger",note:KR,ex:[["deadlift",4,4,6],["pullup",4,5,8],["triext",3,10,12],["farmer",4,30,40]]},
  {id:"r1",n:"SWAT-Zirkel",s:"SWAT",k:"kraft",art:"night",note:"5 Runden im Wechsel, 60 bis 90 Sek. Pause zwischen den Runden. Kraftausdauer unter Ermüdung.",ex:[["pushup",5,12,20],["bagsquat",5,12,15],["bearcrawl",5,20,20],["burpee",5,6,10]]},
  {id:"r2",n:"Rudern Zone 2",s:"Zone 2",k:"ausdauer",art:"ocean",note:Z2,ex:[["z2row",1,45,60]]},
  {id:"r3",n:"Intervalle 4×4",s:"4×4",k:"ausdauer",art:"fire",note:IV,ex:[["int4row",4,4,4]]}
 ],
 krieger:[
  {id:"k0",n:"Kraft Unterkörper",s:"Beine",k:"kraft",art:"krieger",note:"Schwere Grundübungen, lange Pausen (3 bis 5 Min.). Bei RIR 2 trainieren, linear steigern.",ex:[["squat",5,4,6],["rdl",3,6,8],["lunge",3,8,10],["plank",3,30,60]]},
  {id:"k1",n:"Kraft Oberkörper",s:"Oberkörper",k:"kraft",art:"gold",note:KR,ex:[["bench",4,4,6],["row",4,6,8],["ohp",3,6,8],["pullup",3,5,8],["facepull",3,12,15]]},
  {id:"k2",n:"Strongman",s:"Strongman",k:"kraft",art:"fire",note:"Schwere Dreier bis Fünfer und Carries trainieren Griff und Rumpf unter Last.",ex:[["deadlift",4,3,5],["farmer",4,30,40],["rackpull",3,4,6],["legraise",3,8,12]]},
  {id:"k3",n:"Zone 2",s:"Zone 2",k:"ausdauer",art:"ocean",note:Z2,ex:[["z2bike",1,40,60]]}
 ]
};
BU.DAYS.moench=[
  {id:"m0",n:"Zug und Handstand",s:"Zug",k:"kraft",art:"moench",note:"Qualität vor Menge: saubere Wiederholungen, kontrollierte Negative (3 Sek. ab). Steigere über Wiederholungen, dann über schwerere Varianten.",ex:[["chinup",4,4,8],["invrow",3,8,12],["hang",3,20,40],["handstand",4,15,30],["hollow",3,20,40]]},
  {id:"m1",n:"Druck und Core",s:"Druck",k:"kraft",art:"gold",note:"Eigengewicht-Progression: erst Wiederholungen, dann schwerere Hebel (Archer, einarmig).",ex:[["dips",4,6,10],["archer",3,4,6],["pike",3,6,10],["lsit",4,10,20],["plank",3,30,60]]},
  {id:"m2",n:"Beine und Balance",s:"Beine",k:"kraft",art:"peaks",note:"Einbeinig trainieren schult Balance und Gelenkstabilität. Assistiert starten, dann tiefer gehen.",ex:[["pistol",4,3,6],["bwlunge",3,10,12],["sldl1",3,8,10],["bridge",3,10,15],["deepsq",3,30,60]]},
  {id:"m3",n:"Zone 2 Lauf",s:"Zone 2",k:"ausdauer",art:"ocean",note:Z2,ex:[["z2run",1,30,45]]}
];
BU.DAYS.barde=[
  {id:"b0",n:"Rhythmus-Zirkel",s:"Zirkel",k:"kraft",art:"barde",note:"4 Runden, 60 bis 90 Sek. Pause. Takt halten: Qualität der Bewegung zählt.",ex:[["rope",5,45,60],["skater",4,10,16],["kbswing",4,12,20],["mtnclimb",4,20,30],["hollow",3,20,40]]},
  {id:"b1",n:"Kraft und Koordination",s:"Kraft",k:"kraft",art:"dawn",note:KR,ex:[["goblet",4,8,12],["tgu",3,3,5],["dbrow",3,8,12],["pushup",3,10,15],["woodchop",3,10,12]]},
  {id:"b2",n:"Tanz-Cardio",s:"Cardio",k:"ausdauer",art:"fire",note:"Musik an, locker bewegen: Nasenatmung bleibt möglich. Auch gemeinsam mit anderen.",ex:[["dance",1,30,60]]},
  {id:"b3",n:"Intervalle 4×4",s:"4×4",k:"ausdauer",art:"violet",note:IV,ex:[["int4bike",4,4,4]]}
];
BU.DAYS.priester=[
  {id:"p0",n:"Flow und Kraft",s:"Flow",k:"kraft",art:"priester",note:"Ruhig und kontrolliert, Atem im Takt. Kein Wettkampf: Beweglichkeit und sanfte Kraft.",ex:[["sunsal",4,4,6],["goblet",3,8,10],["bridge",3,10,15],["catcow",2,8,12],["deepsq",3,30,60]]},
  {id:"p1",n:"Zone 2 im Freien",s:"Zone 2",k:"ausdauer",art:"ranger",note:Z2+" Am besten draußen, gern mit jemandem, mit dem man reden kann.",ex:[["z2run",1,40,60]]},
  {id:"p2",n:"Sanfte Kraft",s:"Kraft",k:"kraft",art:"ocean",note:"Mittlere Intensität, saubere Technik, genug Pause. Fokus auf Aufbau ohne Erschöpfung.",ex:[["sldl1",3,8,10],["bagrow",3,10,12],["bwlunge",3,10,12],["pushup",3,8,12],["plank",3,30,45]]},
  {id:"p3",n:"Mobility-Ritual",s:"Mobility",k:"kraft",art:"night",note:"Langsam und mit Atem. Jede Position 20 bis 60 Sekunden spüren.",ex:[["hip9090",3,8,10],["catcow",3,8,12],["sunsal",3,3,5],["superman",3,20,40],["deepsq",3,30,60]]}
];
BU.EXTRA_DAYS=[
  {id:"x0",n:"Zone 2 Ausdauer",s:"Zone 2",k:"ausdauer",art:"ocean",note:Z2,ex:[["z2bike",1,40,60]]},
  {id:"x1",n:"Intervalle 4×4",s:"4×4",k:"ausdauer",art:"fire",note:IV,ex:[["int4bike",4,4,4]]}
];
BU.REST={squat:150,bench:150,ohp:150,deadlift:180,rdl:120,rackpull:150,row:120};
BU.RECS=[["yoga","Yoga","20 Min.",20,"🧘"],["stretch","Dehnen","15 Min.",15,"🤸"],["walk","Spaziergang","30 Min.",30,"🚶"]];

/* Erfolge */
var A=BU.ACH=[];
function ac(id,n,d,cat,icon,f){A.push({id:id,n:n,d:d,cat:cat,icon:icon,f:f})}
[1,3,5,10,15,25,40,60,100,150].forEach(function(v){ac("ses"+v,v==1?"Erster Schritt":v+" Trainings",v==1?"Schließe dein erstes Training ab.":"Schließe "+v+" Trainings ab.","sessions","🥾",function(s){return s.sessions>=v})});
[25,100,250,500,1000,2500].forEach(function(v){ac("set"+v,v+" Sätze",v+" Sätze insgesamt abgehakt.","sets","💪",function(s){return s.sets>=v})});
[2,3,5,8,10,15,20,25,30].forEach(function(v){ac("lv"+v,"Level "+v,"Erreiche Level "+v+".","level","⭐",function(s){return s.level>=v})});
[1,5,10,25,50].forEach(function(v){ac("aus"+v,v==1?"Erste Ausdauer":v+" Ausdauereinheiten",v+" Ausdauereinheiten abgeschlossen.","cardio","🫀",function(s){return s.cardio>=v})});
[1,5,10,25,50].forEach(function(v){ac("kr"+v,v==1?"Erste Kraft":v+" Krafteinheiten",v+" Krafteinheiten abgeschlossen.","strength","🏋️",function(s){return s.strength>=v})});
[1,3,5,10,25].forEach(function(v){ac("rec"+v,v==1?"Erste Regeneration":v+" Regenerationen","Aktive Regeneration "+v+"× gemacht.","rec","🧘",function(s){return s.recs>=v})});
[500,1000,2500,5000,10000,25000,50000,100000].forEach(function(v){ac("xp"+v,v+" XP",v+" XP gesammelt.","xp","⚡",function(s){return s.xp>=v})});
[3,4,5].forEach(function(v){ac("w"+v,v+" Trainings in 7 Tagen","Trainiere "+v+"× innerhalb von 7 Tagen.","week","📅",function(s){return s.w7>=v})});
[2,4,8,12].forEach(function(v){ac("ws"+v,v+" Wochen in Folge","Mindestens 3 aktive Tage pro Woche, "+v+" Wochen lang.","streak","🔥",function(s){return s.streak>=v})});
Object.keys(BU.BUILDS).forEach(function(k){ac("m_"+k,BU.BUILDS[k].n+"-Meister","10 Trainings als "+BU.BUILDS[k].n+".","build","🎭",function(s){return (s.byBuild[k]||0)>=10})});
ac("allb","Alle Builds","Trainiere mit allen Klassen.","build","🧭",function(s){return Object.keys(s.byBuild).length>=Object.keys(BU.BUILDS).length});
BU.ATTRS.forEach(function(a){ac("a_"+a,a+" 100","Bringe "+a+" auf 100.","attr",BU.AICON[a],function(s){return (s.attrs[a]||0)>=100})});
[1,5,25].forEach(function(v){ac("pr"+v,v==1?"Neuer Rekord":v+" Rekorde",v+" persönliche Rekorde aufgestellt.","pr","🏆",function(s){return s.prs>=v})});
ac("deload","Deload gemeistert","Trainiere in einer Deload-Woche.","deload","🛡️",function(s){return s.deloads>=1});
[1,7,30].forEach(function(v){ac("ci"+v,v==1?"Check-in":v+" Check-ins",v+" tägliche Check-ins gemacht.","checkin","🌙",function(s){return s.checkins>=v})});
[["Silber",4],["Gold",8],["Platin",12]].forEach(function(x){ac("sea"+x[0],x[0]+"-Rang","Erreiche in einer Season "+x[0]+".","season","👑",function(s){return s.bestTier>=x[1]})});
[1,10,50].forEach(function(v){ac("ton"+v,v+(v==1?" Tonne bewegt":" Tonnen bewegt"),"Bewege insgesamt "+v+" t Gewicht.","volume","⛰️",function(s){return s.tons>=v})});
ac("dw1","Tagessieg","Erledige alle Daily Quests eines Tages.","checkin","☀️",function(s){return s.dailyWins>=1});
ac("dw7","7 Tagessiege","Erledige an 7 Tagen alle Daily Quests.","checkin","🌞",function(s){return s.dailyWins>=7});
ac("dw30","30 Tagessiege","Erledige an 30 Tagen alle Daily Quests.","checkin","🌟",function(s){return s.dailyWins>=30});
ac("wq1","Wochenziel","Hole deine erste Wochen-Quest ab.","week","🗓️",function(s){return s.wClaims>=1});
ac("wq10","10 Wochenziele","Hole 10 Wochen-Quests ab.","week","📜",function(s){return s.wClaims>=10});
ac("wqall","Wochenmeister","Schließe alle Wochen-Quests einer Woche ab.","week","🏅",function(s){return s.wAll>=1});
ac("chal1","Herausforderer","Schließe eine Challenge ab.","season","⚔️",function(s){return s.chalDone>=1});
ac("chal5","Challenge-Held","Schließe 5 Challenges ab.","season","🛡️",function(s){return s.chalDone>=5});
ac("rew1","Beute gesichert","Wähle eine Season-Belohnung.","season","🎁",function(s){return s.rewards>=1});
})();
