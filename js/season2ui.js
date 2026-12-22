/* Build Up – UI für Einstufung, Season-Workouts, Favoriten */
(function(){
"use strict";
var BU=window.BU,V=BU.views,A=BU.act,esc=BU.esc,DAY=864e5;
function days(t,now){return Math.floor((now-t)/DAY)}
function head(t){return"<div class='row'><h1 style='font-size:26px'>"+t+"</h1><button class='ico' data-a='sheetclosebtn' aria-label='Schließen'>✕</button></div>"}

function calCard(S,now){var st=BU.calStatus(S,now),kit=S.build,h="<h2>Einstufung</h2><div class='card'><div class='row' style='align-items:flex-start'><div><b>"+(st.all?(st.old?"Einstufung auffrischen":"Eingestuft"):"Einstufung (optional)")+"</b><div class='mut sm'>Optional. Du kannst die Tests machen oder einfach normal trainieren: Die App lernt auch aus jedem Training und jeder Cardio-Einheit. Alle Werte sind Schätzungen (Richtwerte).</div></div><span class='chip static' style='margin:0'>"+(st.done+(st.cardio?1:0))+" / "+(st.total+1)+"</span></div>";
  BU.TESTS[kit].forEach(function(t){var d=BU.testDay(kit,t.id),tt=S.tests[d.id],old=tt&&now-tt>56*DAY;
    h+="<div class='row mt8'><div><b>"+esc(t.n)+"</b><div class='mut sm'>"+esc(t.d)+(tt?" · "+(old?"vor "+days(tt,now)+" Tagen, bitte auffrischen":"erledigt"):"")+"</div></div><button class='btn sm' style='width:auto;padding:0 14px;margin:0' data-a='starttest' data-id='"+t.id+"'>"+(tt?"Neu":"Start")+"</button></div>"});
  var c=S.cal.cardio,pc=BU.cardioPaces(c);
  h+="<div class='row mt8'><div><b>12-Minuten-Ausdauertest</b><div class='mut sm'>"+(c?BU.CARDIO[c.mode].n+": "+c.v+" "+BU.CARDIO[c.mode].u+" · Zone 2 "+pc.z2:"So weit oder so hart wie möglich, Ergebnis eintragen.")+"</div></div><button class='btn sm' style='width:auto;padding:0 14px;margin:0' data-a='caltest'>"+(c?"Neu":"Eintragen")+"</button></div></div>";
  return h}

function profile(S){var rows=[],NM=function(x){return BU.EX[x]?BU.EX[x].n:x};
  Object.keys(S.cal).filter(function(k){return BU.EX[k]&&S.cal[k]}).forEach(function(k){var c=S.cal[k];rows.push({n:NM(k),t:c.mode==="load"?"ca. "+Math.round(c.e1*10)/10+" kg (1RM geschätzt)":"ca. "+Math.round(c.R*10)/10+(c.mode==="hold"?" Sek.":" Wdh. maximal"),src:c.src==="test"?"Test":"Training",u:c.u||c.t})});
  rows.sort(function(a,b){return b.u-a.u});var cm=S.cal.cm||{},h="";
  h+="<div class='card mt8'><div class='row'><div><b>Dein Leistungsprofil</b><div class='mut sm'>Wird nach jedem Training und jeder Cardio-Einheit aktualisiert und steuert deine nächsten Gewichte und Zielwerte.</div></div></div>";
  if(!rows.length&&!Object.keys(cm).length)h+="<div class='mut sm mt8'>Noch leer. Nach deinem ersten Training mit Gewichten oder einer Cardio-Einheit füllt es sich.</div>";
  rows.slice(0,8).forEach(function(r){h+="<div class='row mt8 sm'><span>"+esc(r.n)+"</span><span class='mut'>"+r.t+" · "+r.src+"</span></div>"});
  Object.keys(cm).forEach(function(k){var pc=BU.cardioPaces({mode:k,v:cm[k].v});h+="<div class='row mt8 sm'><span>"+BU.CARDIO[k].n+" Zone 2</span><span class='mut'>"+pc.z2+" · "+(cm[k].src==="test"?"Test":"Training")+"</span></div>"});
  h+="<button class='btn g sm mt8' data-a='cardiolog' data-m='run'>Cardio-Einheit eintragen</button></div>";return h}
function seasonWorkouts(S,now){var av=BU.unlAvail(S,now),th=BU.seasonTheme(S),left=new Date(now).getDate(),h="<h2>Season-Workouts</h2>";
  if(!av.w.length)return h+"<div class='card mut'>Noch keine Season-Workouts freigeschaltet. Wähle sie als Belohnung im Season-Fenster. Sie gelten bis Monatsende. Mit einem Favoriten-Token bleiben sie dauerhaft.</div>";
  h+="<p class='mut sm'>Favoriten-Token: "+(2-S.fav.length)+" von 2 frei. Ein Favorit bleibt auch nach dem Monatswechsel verfügbar.</p>";
  av.w.forEach(function(id){var d=BU.unlWorkout(id),k=S.unl.w.filter(function(x){return typeof x!=="string"&&x.id===id})[0],cur=k&&k.k===BU.monthKey(now),fav=S.fav.indexOf(id)>=0;
    h+="<div class='card'><div class='row' style='align-items:flex-start'><div><span class='lab or' style='font-size:9px'>"+(fav?"★ FAVORIT":"SEASON · BIS MONATSENDE")+"</span><br><b>"+esc(d.n)+"</b><div class='mut sm'>"+d.ex.map(function(x){return esc(BU.EX[x[0]].n)}).join(", ")+"</div></div></div><div class='row mt8'><button class='btn sm' style='margin:0' data-a='startunl' data-id='"+id+"'>Starten</button>"+(cur||fav?"<button class='btn g sm' style='margin:0 0 0 8px' data-a='favtoggle' data-id='"+id+"'>"+(fav?"★ Token freigeben":"☆ Als Favorit")+"</button>":"")+"</div></div>"});
  return h}

var oldT=V.training;
V.training=function(){var h=oldT(),S=BU.S,now=Date.now(),m="<h2>Schnellstart</h2>",i=h.indexOf(m);
  var add=calCard(S,now)+profile(S)+seasonWorkouts(S,now);return i<0?h+add:h.slice(0,i)+add+h.slice(i)};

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

(function(){
var A=BU.act,esc=BU.esc;
function sh(t){return"<div class='row'><h1 style='font-size:26px'>"+t+"</h1><button class='ico' data-a='sheetclosebtn' aria-label='Schließen'>✕</button></div>"}
A.cardiolog=function(el){var m=el.dataset.m||"run",chips=Object.keys(BU.CARDIO).map(function(k){return"<button class='chip "+(k===m?"on":"")+"' data-a='cardiolog' data-m='"+k+"'>"+BU.CARDIO[k].n+"</button>"}).join("")+"<button class='chip "+(m==="walk"?"on":"")+"' data-a='cardiolog' data-m='walk'>Gehen</button>";
  var f=function(id,l,ph,mode){return"<label class='lab' style='display:block;margin-top:10px'>"+l+"</label><input id='"+id+"' "+(mode||"")+" placeholder='"+ph+"' style='width:100%'>"};
  var h=sh("Cardio eintragen")+"<p class='mut sm'>Trage deine Einheit ein. Sie zählt wie ein Training, und deine Zielwerte für Zone 2 und Intervalle passen sich an.</p><div>"+chips+"</div>";
  if(m==="bike")h+=f("cl_w","Durchschnitt in Watt","z. B. 140","inputmode='numeric'")+f("cl_t","Dauer (Minuten)","z. B. 45","inputmode='decimal'");
  else if(m==="run")h+=f("cl_km","Distanz (km)","z. B. 3","inputmode='decimal'")+f("cl_p","Pace pro km (min:sek)","z. B. 5:15","inputmode='text'")+f("cl_t","oder Gesamtzeit (min:sek)","z. B. 15:45 (optional, wenn keine Pace)","inputmode='text'");
  else if(m==="walk")h+=f("cl_km","Distanz (km)","z. B. 4","inputmode='decimal'")+f("cl_t","Gesamtzeit (min:sek)","z. B. 55:00","inputmode='text'");
  else h+=f("cl_km","Distanz (km)","z. B. 5","inputmode='decimal'")+f("cl_t","Gesamtzeit (min:sek)","z. B. 22:30","inputmode='text'");
  if(m!=="walk")h+="<label class='lab' style='display:block;margin-top:10px'>Wie hart war es?</label><select id='cl_e' style='width:100%'><option value='l'>Locker (gut unterhalten möglich)</option><option value='z'>Zügig (Gespräch fällt schwer)</option><option value='h'>Hart (so schnell wie möglich)</option></select>";
  h+="<label style='display:flex;gap:10px;align-items:center;margin-top:14px'><input id='cl_out' type='checkbox' "+(m==="walk"?"checked":"")+" style='width:22px;height:22px'><span>🌲 Draußen <span class='mut sm'>(30 % des Schadens zusätzlich als Natur-Schaden am Boss)</span></span></label>";
  h+="<button class='btn mt12' data-a='cardiosave' data-m='"+m+"'>Speichern</button>";BU.sheet(h)};
A.cardiosave=function(el){var m=el.dataset.m,g=function(id){var x=document.getElementById(id);return x?x.value:""},eff=g("cl_e")||"l";
  var out=!!(document.getElementById("cl_out")&&document.getElementById("cl_out").checked);
  if(m==="walk"){var rw=BU.walkLog({km:parseFloat(String(g("cl_km")).replace(",",".")),mins:(BU.parseTime(g("cl_t"))||0),out:out});if(rw.err){BU.toast(rw.err);return}BU.sheetClose();BU.fx.push({t:"summary",entry:rw.entry,gains:rw.gains,prs:rw.prs});BU.toast("Spaziergang gespeichert");BU.render(true);return}
  var o={out:out,mode:m,effort:eff,km:parseFloat(String(g("cl_km")).replace(",",".")),pace:BU.parseTime(g("cl_p")),mins:BU.parseTime(g("cl_t")),watts:parseFloat(g("cl_w"))};
  var r=BU.cardioLog(o);if(r.err){BU.toast(r.err);return}BU.sheetClose();BU.fx.push({t:"summary",entry:r.entry,gains:r.gains,prs:r.prs});BU.toast("Gespeichert. Zone 2 jetzt "+r.z2+", Intervalle "+r.int);BU.render(true)};
})();
