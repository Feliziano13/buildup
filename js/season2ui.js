/* Build Up – UI für Einstufung, Season-Workouts, Favoriten */
(function(){
"use strict";
var BU=window.BU,V=BU.views,A=BU.act,esc=BU.esc,DAY=864e5;
function days(t,now){return Math.floor((now-t)/DAY)}
function head(t){return"<div class='row'><h1 style='font-size:26px'>"+t+"</h1><button class='ico' data-a='sheetclosebtn' aria-label='Schließen'>✕</button></div>"}

function calCard(S,now){var st=BU.calStatus(S,now),kit=S.build,h="<h2>Einstufung</h2><div class='card'><div class='row' style='align-items:flex-start'><div><b>"+(st.all?(st.old?"Einstufung auffrischen":"Eingestuft"):"Finde deine Startwerte")+"</b><div class='mut sm'>Kurze Tests für deine Klasse legen Startgewichte und Zielwerte fest. Die Werte sind Schätzungen (Richtwerte) und passen sich mit jedem Training an deine Eingaben an.</div></div><span class='chip static' style='margin:0'>"+(st.done+(st.cardio?1:0))+" / "+(st.total+1)+"</span></div>";
  BU.TESTS[kit].forEach(function(t){var d=BU.testDay(kit,t.id),tt=S.tests[d.id],old=tt&&now-tt>56*DAY;
    h+="<div class='row mt8'><div><b>"+esc(t.n)+"</b><div class='mut sm'>"+esc(t.d)+(tt?" · "+(old?"vor "+days(tt,now)+" Tagen, bitte auffrischen":"erledigt"):"")+"</div></div><button class='btn sm' style='width:auto;padding:0 14px;margin:0' data-a='starttest' data-id='"+t.id+"'>"+(tt?"Neu":"Start")+"</button></div>"});
  var c=S.cal.cardio,pc=BU.cardioPaces(c);
  h+="<div class='row mt8'><div><b>12-Minuten-Ausdauertest</b><div class='mut sm'>"+(c?BU.CARDIO[c.mode].n+": "+c.v+" "+BU.CARDIO[c.mode].u+" · Zone 2 "+pc.z2:"So weit oder so hart wie möglich, Ergebnis eintragen.")+"</div></div><button class='btn sm' style='width:auto;padding:0 14px;margin:0' data-a='caltest'>"+(c?"Neu":"Eintragen")+"</button></div></div>";
  return h}

function seasonWorkouts(S,now){var av=BU.unlAvail(S,now),th=BU.seasonTheme(S),left=new Date(now).getDate(),h="<h2>Season-Workouts</h2>";
  if(!av.w.length)return h+"<div class='card mut'>Noch keine Season-Workouts freigeschaltet. Wähle sie als Belohnung im Season-Fenster. Sie gelten bis Monatsende. Mit einem Favoriten-Token bleiben sie dauerhaft.</div>";
  h+="<p class='mut sm'>Favoriten-Token: "+(2-S.fav.length)+" von 2 frei. Ein Favorit bleibt auch nach dem Monatswechsel verfügbar.</p>";
  av.w.forEach(function(id){var d=BU.unlWorkout(id),k=S.unl.w.filter(function(x){return typeof x!=="string"&&x.id===id})[0],cur=k&&k.k===BU.monthKey(now),fav=S.fav.indexOf(id)>=0;
    h+="<div class='card'><div class='row' style='align-items:flex-start'><div><span class='lab or' style='font-size:9px'>"+(fav?"★ FAVORIT":"SEASON · BIS MONATSENDE")+"</span><br><b>"+esc(d.n)+"</b><div class='mut sm'>"+d.ex.map(function(x){return esc(BU.EX[x[0]].n)}).join(", ")+"</div></div></div><div class='row mt8'><button class='btn sm' style='margin:0' data-a='startunl' data-id='"+id+"'>Starten</button>"+(cur||fav?"<button class='btn g sm' style='margin:0 0 0 8px' data-a='favtoggle' data-id='"+id+"'>"+(fav?"★ Token freigeben":"☆ Als Favorit")+"</button>":"")+"</div></div>"});
  return h}

var oldT=V.training;
V.training=function(){var h=oldT(),S=BU.S,now=Date.now(),m="<h2>Schnellstart</h2>",i=h.indexOf(m);
  var add=calCard(S,now)+seasonWorkouts(S,now);return i<0?h+add:h.slice(0,i)+add+h.slice(i)};

var oldS=V.season;
V.season=function(){var h=oldS(),S=BU.S,th=BU.seasonTheme(S),m="<div class='box frame-",i=h.indexOf(m);
  var note="<div class='note mt12'><b>"+th.ic+" "+esc(th.n)+"</b> · Dein Season-Rang startet jeden Monat bei null. Dein Charakter-Level, Gearscore und deine Ausrüstung bleiben für immer. Jeden Monat gibt es neue Belohnungen, die sich erst im nächsten Jahr wiederholen.</div>";
  return i<0?h:h.slice(0,i)+note+h.slice(i)};

A.starttest=function(el){var S=BU.S;if(S.cur){BU.toast("Du hast noch ein laufendes Training.");BU.go("workout");return}
  var d=BU.testDay(S.build,el.dataset.id);if(!d)return;BU.rest.stop();BU.startDay(d,null);BU.go("workout")};
A.favtoggle=function(el){var r=BU.favToggle(el.dataset.id);if(r.err){BU.toast(r.err);return}BU.toast(r.off?"Token freigegeben":"Favorit gespeichert");BU.render(true)};
A.caltest=function(){var h=head("12-Minuten-Test")+"<p class='mut'>Wärme dich auf und gib 12 Minuten alles, was gleichmäßig durchzuhalten ist. Trage dann dein Ergebnis ein. Daraus werden deine Zielwerte für Zone 2 und Intervalle geschätzt.</p>";
  Object.keys(BU.CARDIO).forEach(function(k){var c=BU.CARDIO[k];h+="<div class='card'><b>"+c.n+"</b><div class='mut sm'>"+esc(c.d)+"</div><div class='row mt8'><input id='cal_"+k+"' type='number' inputmode='numeric' placeholder='"+c.u+"' style='flex:1;margin-right:8px'><button class='btn sm' style='width:auto;padding:0 14px;margin:0' data-a='calsave' data-k='"+k+"'>Speichern</button></div></div>"});
  BU.sheet(h)};
A.calsave=function(el){var k=el.dataset.k,v=document.getElementById("cal_"+k).value,r=BU.saveCardio(k,v);if(r.err){BU.toast(r.err);return}BU.sheetClose();BU.snd&&BU.snd("done");BU.toast("Gespeichert"+(r.xp?" · +"+r.xp+" XP":""));BU.render(true)};
})();
