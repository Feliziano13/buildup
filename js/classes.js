/* Build Up – Klassen-Spezialisierung: eigene Item-Voraussetzungen, Meisterprüfungen, Klassen-Erfolge */
(function(){
var BU=window.BU,DAY=864e5,M=BU.mind;
function logs(S,t){return S.log.filter(function(l){return l.t>=t})}
function rows(S,t,ids){var o=[];logs(S,t).forEach(function(l){(l.ex||[]).forEach(function(e){if(ids.indexOf(e.x)>=0)o.push({e:e,l:l})})});return o}
function sets(S,t,ids){var o=[];rows(S,t,ids).forEach(function(r){r.e.s.forEach(function(s){o.push(s)})});return o}
function maxKg(S,t,ids,minReps){return sets(S,t,ids).filter(function(s){return s[1]>=minReps}).reduce(function(a,s){return Math.max(a,s[0])},0)}
function maxReps(S,t,ids){return sets(S,t,ids).reduce(function(a,s){return Math.max(a,s[1])},0)}
function sumReps(S,t,ids){return sets(S,t,ids).reduce(function(a,s){return a+s[1]},0)}
function sessMax(S,t,ids){return logs(S,t).reduce(function(a,l){var n=0;(l.ex||[]).forEach(function(e){if(ids.indexOf(e.x)>=0)e.s.forEach(function(s){n+=s[1]})});return Math.max(a,n)},0)}
function qDays(S,t,ids){var k0=BU.dk(t),n=0;Object.keys(S.q).forEach(function(d){if(d>=k0&&ids.some(function(id){return S.q[d][id]==="done"}))n++});return n}
function dayCount(S,t,dayIds){return logs(S,t).filter(function(l){return dayIds.indexOf(l.dayId)>=0}).length}
function z2min(S,t){var m=0;logs(S,t).forEach(function(l){(l.ex||[]).forEach(function(e){if(e.c==="z2")e.s.forEach(function(s){m+=s[1]})})});return m}
function z2max(S,t){var m=0;logs(S,t).forEach(function(l){(l.ex||[]).forEach(function(e){if(e.c==="z2")e.s.forEach(function(s){m=Math.max(m,s[1])})})});return m}
function intCount(S,t){return logs(S,t).filter(function(l){return(l.ex||[]).some(function(e){return e.c==="int"})}).length}
function mindDays(S,t,k){var m=BU.mind.m(),k0=BU.dk(t);return Object.keys(m[k]).filter(function(d){return d>=k0&&m[k][d]>=(k==="med"?5:1)}).length}
var ALL=0;

/* ---------- Klassen-Plätze: Waffe = Meisterprüfungen, dazu 3 klassentypische Plätze ---------- */
var P=["Prüfungen","abgeschlossene Meisterprüfungen"];
function trialsDone(S,kit){return S.chalDone.filter(function(id){return id.indexOf("t_"+kit+"_")===0}).length}
BU.CLS={
 krieger:{
  weapon:{thr:[1,2,3,4,5],req:["abgeschlossene Meisterprüfungen","Prüfungen"],suf:"des Titanen",ach:["Titan","Alle Meisterprüfungen des Kriegers bestanden."],m:function(S){return trialsDone(S,"krieger")}},
  off:{thr:[3,10,25,50,100],req:["Strongman-Einheiten","Einheiten"],suf:"des Bollwerks",ach:["Bollwerk","Strongman-Einheiten absolviert."],m:function(S){return dayCount(S,0,["k2"])}},
  hands:{thr:[10,40,100,200,400],req:["Carry-Sätze (Farmer’s Walk, Rucksack-Carry)","Sätze"],suf:"des Griffs",ach:["Eisengriff","Carry-Sätze gesammelt."],m:function(S){return sets(S,0,["farmer","bagcarry"]).length}},
  feet:{thr:[3,10,25,50,100],req:["Beintage","Einheiten"],suf:"des Fundaments",ach:["Fundament","Beintage absolviert."],m:function(S){return dayCount(S,0,["k0"])}}},
 schurke:{
  weapon:{thr:[1,2,3,4,5],req:["abgeschlossene Meisterprüfungen","Prüfungen"],suf:"der Schatten",ach:["Schattenmeister","Alle Meisterprüfungen des Schurken bestanden."],m:function(S){return trialsDone(S,"schurke")}},
  off:{thr:[3,10,25,50,100],req:["Power-Einheiten","Einheiten"],suf:"der Präzision",ach:["Präzision","Power-Einheiten absolviert."],m:function(S){return dayCount(S,0,["s0"])}},
  hands:{thr:[20,80,200,400,800],req:["explosive Sätze (Sprünge, Swings)","Sätze"],suf:"der Fingerfertigkeit",ach:["Flinke Finger","Explosive Sätze gesammelt."],m:function(S){return sets(S,0,["squatjump","jumplunge","kbswing","skater"]).length}},
  feet:{thr:[3,10,25,50,100],req:["Intervall-Einheiten 4×4","Einheiten"],suf:"des Windes",ach:["Windschritt","4×4-Einheiten absolviert."],m:function(S){return intCount(S,0)}}},
 ranger:{
  weapon:{thr:[1,2,3,4,5],req:["abgeschlossene Meisterprüfungen","Prüfungen"],suf:"des Jägers",ach:["Jagdmeister","Alle Meisterprüfungen des Rangers bestanden."],m:function(S){return trialsDone(S,"ranger")}},
  off:{thr:[3,10,25,50,100],req:["SWAT-Zirkel","Zirkel"],suf:"der Bereitschaft",ach:["Einsatzbereit","SWAT-Zirkel absolviert."],m:function(S){return dayCount(S,0,["r1"])}},
  hands:{thr:[20,80,200,400,800],req:["Zug-Sätze (Klimmzüge, Rudern, Kreuzheben)","Sätze"],suf:"des Kletterers",ach:["Kletterhände","Zug-Sätze gesammelt."],m:function(S){return sets(S,0,["pullup","chinup","invrow","bagrow","dbrow","row","deadlift"]).length}},
  feet:{thr:[60,300,900,1800,3600],req:["Zone-2-Minuten","Min."],suf:"des Wanderers",ach:["Marschstiefel","Zone-2-Minuten gesammelt."],m:function(S){return z2min(S,0)}}},
 moench:{
  weapon:{thr:[1,2,3,4,5],req:["abgeschlossene Meisterprüfungen","Prüfungen"],suf:"des Meisters",ach:["Großmeister","Alle Meisterprüfungen des Mönchs bestanden."],m:function(S){return trialsDone(S,"moench")}},
  off:{thr:[5,20,50,100,200],req:["Tage mit Mobility, Hüft- oder Haltungs-Quest","Tage"],suf:"der Gelassenheit",ach:["Gelassenheit","Tage mit Mobility-Quests."],m:function(S){return qDays(S,0,["mob","hip","posture"])}},
  hands:{thr:[200,1000,3000,7000,15000],req:["Druck-Wiederholungen (Liegestütze, Dips, Archer, Pike)","Wdh."],suf:"der Eisenfaust",ach:["Eisenfaust","Druck-Wiederholungen gesammelt."],m:function(S){return sumReps(S,0,["pushup","closepush","dips","archer","pike"])}},
  feet:{thr:[10,40,100,200,400],req:["Minuten in Halte-Übungen (Handstand, L-Sit, Hang, Hocke)","Min."],suf:"des Gleichgewichts",ach:["Gleichgewicht","Minuten Haltekraft."],m:function(S){return Math.round(sumReps(S,0,["handstand","lsit","hang","deepsq","plank","hollow","superman"])/60)}}},
 barde:{
  weapon:{thr:[1,2,3,4,5],req:["abgeschlossene Meisterprüfungen","Prüfungen"],suf:"des Virtuosen",ach:["Virtuose","Alle Meisterprüfungen des Barden bestanden."],m:function(S){return trialsDone(S,"barde")}},
  off:{thr:[5,20,50,100,200],req:["Tage mit „Gemeinsam bewegen“ oder „Kontakt pflegen“","Tage"],suf:"der Harmonie",ach:["Harmonie","Tage gemeinsam aktiv oder in Kontakt."],m:function(S){return qDays(S,0,["together","call"])}},
  hands:{thr:[10,40,100,200,400],req:["Minuten Seilspringen","Min."],suf:"des Rhythmus",ach:["Taktgefühl","Minuten Seilspringen."],m:function(S){return Math.round(sumReps(S,0,["rope"])/60)}},
  feet:{thr:[3,10,25,50,100],req:["Cardio-Einheiten","Einheiten"],suf:"des Tänzers",ach:["Tänzerfüße","Cardio-Einheiten absolviert."],m:function(S){return logs(S,0).filter(function(l){return l.kind==="ausdauer"}).length}}},
 priester:{
  weapon:{thr:[1,2,3,4,5],req:["abgeschlossene Meisterprüfungen","Prüfungen"],suf:"des Heilers",ach:["Heiler","Alle Meisterprüfungen des Priesters bestanden."],m:function(S){return trialsDone(S,"priester")}},
  off:{thr:[5,20,50,100,200],req:["Tage mit „Gutes tun“ oder Dankbarkeit","Tage"],suf:"der Barmherzigkeit",ach:["Barmherzigkeit","Tage mit Gutes tun oder Dankbarkeit."],m:function(S){return qDays(S,0,["kind","grat"])}},
  hands:{thr:[5,20,50,100,200],req:["Regenerationen","Aktionen"],suf:"der Heilung",ach:["Heilende Hände","Regenerationen absolviert."],m:function(S){return S.recs.filter(function(r){return r.type!=="rest"}).length}},
  feet:{thr:[5,20,50,100,200],req:["Tage mit Spaziergang, Draußen-Zeit oder Naturmoment","Tage"],suf:"des Pilgers",ach:["Pilgerschritt","Tage draußen unterwegs."],m:function(S){return qDays(S,0,["walk","outside","green"])}}}
};
BU.CLS_SLOTS=["weapon","off","hands","feet"];
BU.clsStats=function(S,now){var o={};Object.keys(BU.CLS).forEach(function(k){o[k]={};BU.CLS_SLOTS.forEach(function(s){o[k][s]=BU.CLS[k][s].m(S,now)})});return o};

/* ---------- Meisterprüfungen: 5 pro Klasse, in Reihenfolge, ab bestimmten Leveln ---------- */
BU.TRIAL_LVL=[3,6,10,15,20];BU.TRIAL_XP=[400,500,650,800,1000];
var T={
 krieger:[["Schwerer Schritt","Ein Kniebeugen-Satz mit 100 kg bei mindestens 3 Wiederholungen.",30,100,"kg",function(S,t){return maxKg(S,t,["squat"],3)}],
  ["Der Block","Ein Bankdrück-Satz mit 80 kg bei mindestens 3 Wiederholungen.",30,80,"kg",function(S,t){return maxKg(S,t,["bench"],3)}],
  ["Die große Ziehung","Ein Kreuzheben-Satz mit 140 kg bei mindestens 3 Wiederholungen.",30,140,"kg",function(S,t){return maxKg(S,t,["deadlift"],3)}],
  ["Tonnen-Tag","Eine einzige Einheit mit 10.000 kg Gesamtvolumen.",30,10000,"kg",function(S,t){return logs(S,t).reduce(function(a,l){return Math.max(a,l.vol||0)},0)}],
  ["Drei Giganten","Summe deiner schwersten Sätze in Kniebeuge, Bankdrücken und Kreuzheben (je mind. 3 Wdh.): 350 kg.",60,350,"kg",function(S,t){return maxKg(S,t,["squat"],3)+maxKg(S,t,["bench"],3)+maxKg(S,t,["deadlift"],3)}]],
 schurke:[["Explosiv","Ein Satz Squat Jumps mit 15 Wiederholungen.",21,15,"Wdh.",function(S,t){return maxReps(S,t,["squatjump"])}],
  ["Kettlebell-Tempo","Ein Satz Kettlebell Swings mit 30 Wiederholungen.",21,30,"Wdh.",function(S,t){return maxReps(S,t,["kbswing"])}],
  ["Klimmzug-Meister","Ein Satz mit 12 sauberen Klimmzügen.",30,12,"Wdh.",function(S,t){return maxReps(S,t,["pullup"])}],
  ["Intervall-Schatten","4 Einheiten 4×4 in 21 Tagen.",21,4,"Einheiten",function(S,t){return intCount(S,t)}],
  ["Schattenläufer","8 Trainings in 14 Tagen.",14,8,"Trainings",function(S,t){return logs(S,t).length}]],
 ranger:[["Marschbereit","120 Minuten Zone 2 in 14 Tagen.",14,120,"Min.",function(S,t){return z2min(S,t)}],
  ["SWAT-Dreier","3 SWAT-Zirkel in 14 Tagen.",14,3,"Zirkel",function(S,t){return dayCount(S,t,["r1"])}],
  ["Zugkraft","Ein Satz mit 15 sauberen Klimmzügen.",30,15,"Wdh.",function(S,t){return maxReps(S,t,["pullup"])}],
  ["Der lange Marsch","Eine einzige Zone-2-Einheit mit 90 Minuten.",30,90,"Min.",function(S,t){return z2max(S,t)}],
  ["Burpee-Hölle","100 Burpees in einer einzigen Einheit.",45,100,"Burpees",function(S,t){return sessMax(S,t,["burpee"])}]],
 moench:[["Kopfüber","Ein Handstand-Halt an der Wand über 30 Sekunden.",30,30,"Sek.",function(S,t){return maxReps(S,t,["handstand"])}],
  ["Der Reck-Pfad","Ein Satz mit 10 Chin-Ups.",30,10,"Wdh.",function(S,t){return maxReps(S,t,["chinup","pullup"])}],
  ["L-Sit-Prüfung","Ein L-Sit über 30 Sekunden.",30,30,"Sek.",function(S,t){return maxReps(S,t,["lsit"])}],
  ["Einbeinig","Ein Satz mit 5 Pistol Squats.",30,5,"Wdh.",function(S,t){return maxReps(S,t,["pistol"])}],
  ["Hundert am Stück","100 Liegestütze in einem einzigen Satz.",90,100,"Wdh.",function(S,t){return maxReps(S,t,["pushup"])}]],
 barde:[["Der Takt","Ein Satz Seilspringen über 120 Sekunden.",21,120,"Sek.",function(S,t){return maxReps(S,t,["rope"])}],
  ["Tanz-Marathon","Eine Rhythmus-Cardio-Einheit mit 45 Minuten.",30,45,"Min.",function(S,t){return maxReps(S,t,["dance"])}],
  ["Gemeinsam spielen","An 5 Tagen in 14 gemeinsam bewegen oder Kontakt pflegen.",14,5,"Tage",function(S,t){return qDays(S,t,["together","call"])}],
  ["Der Virtuose","10 Minuten Seilspringen in einer einzigen Einheit.",30,600,"Sek.",function(S,t){return sessMax(S,t,["rope"])}],
  ["Das große Finale","8 Trainings in 14 Tagen.",14,8,"Trainings",function(S,t){return logs(S,t).length}]],
 priester:[["Heilende Hände","An 7 Tagen in 14 Gutes tun.",14,7,"Tage",function(S,t){return qDays(S,t,["kind"])}],
  ["Der stille Tag","An 5 Tagen in 7 meditieren (mind. 5 Min.).",7,5,"Tage",function(S,t){return mindDays(S,t,"med")}],
  ["Pilgerweg","Eine einzige Zone-2-Einheit mit 60 Minuten.",30,60,"Min.",function(S,t){return z2max(S,t)}],
  ["Zuhören","An 5 Tagen in 14 Kontakt pflegen.",14,5,"Tage",function(S,t){return qDays(S,t,["call"])}],
  ["Der große Segen","An 10 Tagen in 14 ins Journal schreiben.",14,10,"Tage",function(S,t){return mindDays(S,t,"jour")}]]
};
Object.keys(T).forEach(function(k){T[k].forEach(function(x,i){BU.CHALS.push({id:"t_"+k+"_"+i,cls:k,tr:i,n:x[0],d:x[1],days:x[2],goal:x[3],unit:x[4],xp:BU.TRIAL_XP[i],m:x[5]})})});
/* Zustand einer Prüfung für die aktuelle Klasse */
BU.trialState=function(S,i){var id="t_"+S.build+"_"+i,d=BU.chalDef(id);if(!d)return null;
  if(S.chalDone.indexOf(id)>=0)return{d:d,st:"done"};
  var L=BU.lv(S.xp);if(S.chal&&S.chal.id===id)return{d:d,st:"run"};
  if(L<BU.TRIAL_LVL[i])return{d:d,st:"locked",why:"Ab Level "+BU.TRIAL_LVL[i]};
  if(i>0&&S.chalDone.indexOf("t_"+S.build+"_"+(i-1))<0)return{d:d,st:"locked",why:"Erst „"+BU.chalDef("t_"+S.build+"_"+(i-1)).n+"“ bestehen"};
  return{d:d,st:"open"}};
BU.trialsOf=function(S){var o=[],i;for(i=0;i<5;i++){var x=BU.trialState(S,i);if(x)o.push(x)}return o};

/* ---------- Klassen-Erfolge ---------- */
var A=BU.ACH;
function ac(id,n,d,icon,f){A.push({id:id,n:n,d:d,cat:"class",icon:icon,f:f})}
var IC={krieger:"🪓",schurke:"🗡️",ranger:"🏹",moench:"👊",barde:"🎶",priester:"✨"};
Object.keys(BU.CLS).forEach(function(k){var C=BU.CLS[k],nm=BU.BUILDS[k].n;
  [0,2,4].forEach(function(i){var tr=BU.chalDef("t_"+k+"_"+i);ac("c_"+k+"_t"+(i+1),nm+": "+tr.n,"Meisterprüfung des "+nm+"s bestanden: "+tr.d,IC[k],function(s){return s.cls[k].weapon>=i+1})});
  ["off","hands","feet"].forEach(function(sl){var c=C[sl];ac("c_"+k+"_"+sl,nm+": "+c.ach[0],c.ach[1].replace(/ gesammelt| absolviert/,"")+" – erreiche "+c.thr[2]+".",IC[k],function(s){return s.cls[k][sl]>=c.thr[2]})});
  ac("c_"+k+"_all",nm+": "+C.weapon.ach[0],C.weapon.ach[1],IC[k],function(s){return s.cls[k].weapon>=5})});
BU.achVisible=function(){var S=BU.S;return BU.ACH.filter(function(a){return a.cat!=="class"||S.ach[a.id]||a.id.indexOf("c_"+S.build+"_")===0})};
})();
