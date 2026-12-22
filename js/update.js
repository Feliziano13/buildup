/* Build Up – Version, Update-Mechanismus und Erweiterungen (Addons) */
(function(){
"use strict";
var BU=window.BU,V=BU.views,A=BU.act,esc=BU.esc;
BU.VERSION="1.4.1";
BU.CHANGELOG=[["1.4.1","Cardio: Option Draußen (30 % des Schadens zusätzlich als Natur-Schaden am Boss) und neue Einheit Gehen für Spaziergänge."],["1.4.0","Schritte-Tracker mit Tagesziel, Garmin-artige Challenges (Serien, Wochen, Monate, Gesamt), Reise Wien-Lissabon. Raid-Boss: Gewicht und Distanz erhöhen den Schaden, Geist-Aufladung (3 Tage in Folge, nächstes Training x1,4), Tipps zur Monats-Schwäche."],["1.3.1","Raid-Boss: Gewicht und Distanz erhöhen den Schaden, Geist-Aufladung nach 3 Tagen (nächstes Training x1,4), Tipps zur Monats-Schwäche."],["1.3.0","Raid-Boss: jeden Monat ein neuer Boss mit eigener Grafik. Dein Season-XP ist der Schaden. Kampfbericht nach jedem Training, Belohnungen bei 25/50/75/100 %, Titel und Trophäensaal."],["1.2.0","Einstufung ist optional: Die App lernt aus jedem Training und jeder Cardio-Einheit. Cardio mit Distanz und Pace eintragen, Auswertung nach dem Training, Gewichte passen sich automatisch an."],["1.1.0","Titel durch Heldentaten (zum Beispiel Murph unter 60 Minuten), Charaktername und Startwert für bereits geschaffte Tage bei Nüchtern und Reinheit."],["1.0.0","Erste Version: 6 Klassen, Geist-Training, Season-System mit 12 Monaten, Einstufung, Favoriten-Token, Erweiterungen und Updates."]];
function vcmp(a,b){a=String(a).split(".").map(Number);b=String(b).split(".").map(Number);for(var i=0;i<3;i++){var d=(a[i]||0)-(b[i]||0);if(d)return d>0?1:-1}return 0}
BU.vcmp=vcmp;

/* ---------- Update-Banner (Service Worker) ---------- */
function banner(){var b=document.getElementById("updbar");if(!b){b=document.createElement("div");b.id="updbar";b.style.cssText="position:fixed;left:12px;right:12px;bottom:84px;z-index:60;background:#1a1613;border:2px solid var(--or,#E8742A);padding:12px 14px;display:flex;gap:10px;align-items:center;justify-content:space-between;box-shadow:4px 4px 0 #f1e9d8";document.body.appendChild(b)}
  b.innerHTML="<div style='font-size:13px'><b>Update verfügbar</b><br><span style='opacity:.7'>Deine Daten bleiben erhalten.</span></div><button class='btn sm' style='width:auto;padding:0 14px;margin:0' data-a='updapply'>Aktualisieren</button>"}
BU.swReady=function(reg){BU.reg=reg;var c=navigator.serviceWorker;
  function watch(w){if(!w)return;w.addEventListener("statechange",function(){if(w.state==="installed"&&c.controller){BU.waiting=w;banner()}})}
  if(reg.waiting&&c.controller){BU.waiting=reg.waiting;banner()}
  reg.addEventListener("updatefound",function(){watch(reg.installing)});
  c.addEventListener("controllerchange",function(){if(BU._reload)location.reload()});
  reg.update().catch(function(){});
  document.addEventListener("visibilitychange",function(){if(!document.hidden)reg.update().catch(function(){})})};
A.updapply=function(){if(BU.S.cur){BU.toast("Beende erst dein laufendes Training.");return}
  if(!BU.waiting){location.reload();return}BU._reload=1;BU.flush&&BU.flush();BU.waiting.postMessage("skipWaiting")};
A.updcheck=function(){BU.ui.updMsg="Suche nach Updates …";BU.render(true);
  fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.json()}).then(function(j){
    BU.ui.latest=j;
    if(vcmp(j.version,BU.VERSION)>0){BU.ui.updMsg="Version "+j.version+" gefunden. Wird geladen …";if(BU.reg)BU.reg.update().catch(function(){});else location.reload()}
    else BU.ui.updMsg="Du hast die aktuelle Version.";BU.render(true)})
  .catch(function(){BU.ui.updMsg="Keine Verbindung zum Update-Server.";BU.render(true)})};

/* ---------- Erweiterungen ---------- */
function ensure(){var S=BU.S;if(!S.addons||typeof S.addons!=="object")S.addons={};return S.addons}
BU.addonWorkouts=function(){var o=[];var ad=ensure();Object.keys(ad).forEach(function(k){(ad[k].workouts||[]).forEach(function(w){o.push(w)})});return o};
var origUnl=BU.unlWorkout;
BU.unlWorkout=function(id){if(String(id).indexOf("ad_")===0){return BU.addonWorkouts().filter(function(w){return w.id===id})[0]}return origUnl(id)};
function clean(pack){if(!pack||typeof pack.id!=="string"||!/^[a-z0-9-]{2,40}$/.test(pack.id)||!Array.isArray(pack.workouts))return null;
  var ws=pack.workouts.map(function(w,i){if(!w||!w.n||!Array.isArray(w.ex))return null;
    var ex=w.ex.filter(function(x){return Array.isArray(x)&&BU.EX[x[0]]&&x[1]>0&&x[1]<=10&&x[2]>0&&x[3]>=x[2]&&x[3]<=300}).map(function(x){return[x[0],+x[1],+x[2],+x[3]]});
    if(!ex.length)return null;
    return{id:"ad_"+pack.id+"_"+(w.id||i),n:String(w.n).slice(0,40),s:String(w.s||w.n).slice(0,10),k:"kraft",art:BU.PAL[w.art]?w.art:"krieger",d:String(w.d||"").slice(0,200),note:String(w.note||"").slice(0,300),ex:ex}}).filter(Boolean);
  if(!ws.length)return null;
  return{id:pack.id,n:String(pack.n||pack.id).slice(0,40),v:String(pack.v||"1.0.0"),d:String(pack.d||"").slice(0,200),workouts:ws}}
BU.installAddon=function(pack){var p=clean(pack);if(!p)return{err:"Die Erweiterung ist ungültig."};ensure()[p.id]=p;BU.save();return{ok:1,n:p.n}};
BU.removeAddon=function(id){delete ensure()[id];BU.save()};
A.addonlist=function(){BU.ui.addMsg="Lade Liste …";BU.render(true);
  fetch("addons/index.json?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.json()}).then(function(j){BU.ui.addList=Array.isArray(j)?j:j.addons||[];BU.ui.addMsg=BU.ui.addList.length?"":"Keine Erweiterungen verfügbar.";BU.render(true)})
  .catch(function(){BU.ui.addMsg="Liste nicht erreichbar (Internet nötig).";BU.render(true)})};
A.addoninst=function(el){var it=(BU.ui.addList||[]).filter(function(x){return x.id===el.dataset.id})[0];if(!it)return;
  fetch("addons/"+String(it.file).replace(/[^a-z0-9._-]/gi,"")+"?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.json()}).then(function(p){var r=BU.installAddon(p);BU.toast(r.err||r.n+" installiert");BU.render(true)})
  .catch(function(){BU.toast("Download fehlgeschlagen.")})};
A.addonrm=function(el){BU.removeAddon(el.dataset.id);BU.toast("Entfernt");BU.render(true)};

var oldE=V.einstellungen;
V.einstellungen=function(){var h=oldE(),S=BU.S,u=BU.ui,ad=ensure(),lat=u.latest;
  var sec="<h2>Updates</h2><div class='card'><div class='row'><div><b>Version "+BU.VERSION+"</b><div class='mut sm'>"+esc(u.updMsg||"Updates werden beim Start automatisch gesucht.")+"</div></div><button class='btn sm' style='width:auto;padding:0 14px;margin:0' data-a='updcheck'>Suchen</button></div>"+
   (lat&&vcmp(lat.version,BU.VERSION)>0?"<div class='note mt8'><b>Neu in "+esc(lat.version)+":</b> "+esc(lat.notes||"")+"</div>":"")+"</div>";
  sec+="<div class='card'><b>Was ist neu</b>"+BU.CHANGELOG.map(function(c){return"<div class='mut sm mt8'><b>"+c[0]+"</b> · "+esc(c[1])+"</div>"}).join("")+"</div>";
  sec+="<h2>Erweiterungen</h2><p class='mut sm'>Zusätzliche Workout-Pakete, die du installieren und wieder entfernen kannst. Deine Daten bleiben unberührt.</p>";
  Object.keys(ad).forEach(function(k){var p=ad[k],lt=(u.addList||[]).filter(function(x){return x.id===k})[0],up=lt&&vcmp(lt.v,p.v)>0;
    sec+="<div class='card'><div class='row'><div><b>"+esc(p.n)+"</b> <span class='mut sm'>v"+esc(p.v)+"</span><div class='mut sm'>"+p.workouts.length+" Workouts</div></div><div>"+(up?"<button class='btn sm' style='width:auto;padding:0 12px;margin:0 6px 0 0' data-a='addoninst' data-id='"+k+"'>Update</button>":"")+"<button class='btn g sm' style='width:auto;padding:0 12px;margin:0' data-a='addonrm' data-id='"+k+"'>Entfernen</button></div></div></div>"});
  (u.addList||[]).filter(function(x){return!ad[x.id]}).forEach(function(x){sec+="<div class='card'><div class='row'><div><b>"+esc(x.n)+"</b> <span class='mut sm'>v"+esc(x.v)+"</span><div class='mut sm'>"+esc(x.d||"")+"</div></div><button class='btn sm' style='width:auto;padding:0 14px;margin:0' data-a='addoninst' data-id='"+esc(x.id)+"'>Installieren</button></div></div>"});
  sec+=(u.addMsg?"<p class='mut sm'>"+esc(u.addMsg)+"</p>":"")+"<button class='btn g sm' data-a='addonlist'>Verfügbare Erweiterungen laden</button>";
  var i=h.indexOf("<h2>Quellen</h2>");h=i<0?h+sec:h.slice(0,i)+sec+h.slice(i);return h.replace("Version 1.0</p>","Version "+BU.VERSION+"</p>")};

var oldT=V.training;
V.training=function(){var h=oldT(),ws=BU.addonWorkouts();if(!ws.length)return h;
  var sec="<h2>Erweiterungen</h2>"+ws.map(function(w){return"<div class='card'><div class='row'><div><b>"+esc(w.n)+"</b><div class='mut sm'>"+w.ex.map(function(x){return esc(BU.EX[x[0]].n)}).join(", ")+"</div></div><button class='btn sm' style='width:auto;padding:0 14px;margin:0' data-a='startunl' data-id='"+esc(w.id)+"'>Start</button></div></div>"}).join("");
  var m="<h2>Schnellstart</h2>",i=h.indexOf(m);return i<0?h+sec:h.slice(0,i)+sec+h.slice(i)};
})();
