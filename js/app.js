/* Build Up – App: Router, Aktionen, Start */
(function(){
var BU=window.BU,$=BU.$,V=BU.views,esc=BU.esc,fmt=BU.fmt,u=function(){return BU.ui};
var ROUTES=["heute","training","workout","insights","geist","charakter","season","profil","rating","erfolge","einstellungen","boss","schritte"];
var NAVOF={heute:"heute",training:"training",workout:"training",insights:"profil",geist:"geist",charakter:"profil",season:"season",profil:"profil",rating:"profil",erfolge:"profil",einstellungen:"profil",boss:"season",schritte:"heute"};
function route(){var r=(location.hash||"#heute").slice(1);return ROUTES.indexOf(r)>=0?r:"heute"}
BU.go=function(r){if(location.hash==="#"+r)BU.render();else location.hash=r};

BU.render=function(keep){var S=BU.S,app=$("#app"),nav=$("#nav"),y=keep?window.scrollY:0,r=route(),h,cover=!S.build||u().cover;
  try{
    if(r==="workout"&&!S.cur&&!cover){r="training";if(location.hash!=="#training")history.replaceState(null,"","#training")}
    if(cover){h=V.cover();nav.className="off";app.className="nonav"}
    else{h=V[r]();nav.className=r==="workout"?"off":"";nav.innerHTML=BU.navHtml(NAVOF[r]);app.className=r==="workout"?"nonav":""}
  }catch(e){h="<div class='card'><b>Fehler beim Anzeigen</b><div class='mut sm'>"+esc(e&&e.message)+"</div><button class='btn' data-a='go' data-r='heute'>Zur Startseite</button></div>";console.error(e)}
  app.innerHTML=h;window.scrollTo(0,y);
  document.documentElement.style.setProperty("--sky",BU.sky(S.bg||"nacht"));
  var f=BU.frameKey&&BU.frameKey();var col={bronze:"#8a5a2b",silber:"#9aa3ad",gold:"#c9a227",platin:"#58c3c8",diamant:"#6aa7ff",legende:"#e8742a"}[f];if(col)document.documentElement.style.setProperty("--frame",col);
};

/* Sheet */
BU.sheet=function(html){var s=$("#sheet");s.querySelector(".p").innerHTML=html;s.classList.add("on")};
BU.sheetClose=function(){$("#sheet").classList.remove("on")};

function toggleAnim(el){return el}
function begin(day,idx){if(BU.S.cur){BU.toast("Du hast noch ein laufendes Training.");BU.go("workout");return}BU.rest.stop();BU.startDay(day,idx);BU.go("workout")}
function rd(p,i,j){var x=$("#"+p+i+"_"+j);return x?x.value:undefined}
function num(v){if(v===undefined||v==="")return"";var n=parseFloat(String(v).replace(",","."));return isNaN(n)?"":n}
function post(){var r=BU.afterAction();if(r.bonus){BU.snd("done");BU.toast("Tagessieg! +"+r.bonus+" XP")}if(r.chal&&r.chal.fail)BU.toast("Challenge abgelaufen: "+r.chal.fail.n+". Du kannst sie erneut starten.")}
function exList(q){q=(q||"").toLowerCase();var groups=[["Kraft",function(e){return!e.c}],["Ausdauer",function(e){return!!e.c}]],h="";
  groups.forEach(function(g){var items=Object.keys(BU.EX).map(function(k){return BU.EX[k]}).filter(function(e){return g[1](e)&&(!q||e.n.toLowerCase().indexOf(q)>=0)});
    if(items.length)h+="<h2>"+g[0]+"</h2>"+items.map(function(e){var ok=BU.has(e.eq);return"<button class='pick' data-a='expick' data-x='"+e.id+"'><span>"+esc(e.n)+"</span><span class='mut sm'>"+(ok?(e.eq.join(" + ")||"ohne Gerät"):"Ersatz wird gewählt")+"</span></button>"}).join("")});
  return h||"<p class='mut'>Nichts gefunden. Lege unten eine eigene Übung an.</p>"}

var A=BU.act={
  go:function(el){BU.go(el.dataset.r)},
  ovnext:function(){BU.fx.next()},
  sheetclose:function(el,e){if(e.target===el)BU.sheetClose()},
  tab:function(el){u().tab=+el.dataset.i;BU.render(true)},
  rtab:function(el){u().rating=el.dataset.m;BU.render(true)},
  pick:function(el){u().pick=el.dataset.b;BU.render(true)},
  eqd:function(el){var d=u().eqDraft,e=el.dataset.e;d[e]=d[e]===false;BU.render(true)},
  coverok:function(){var S=BU.S;S.build=u().pick||S.build;S.eq=Object.assign({},u().eqDraft||S.eq);if(!S.created)S.created=Date.now();u().pick=null;u().eqDraft=null;u().cover=false;BU.flush();BU.go("heute");BU.render()},
  covercancel:function(){u().cover=false;u().pick=null;u().eqDraft=null;BU.render()},
  buildchange:function(){u().cover=true;u().pick=BU.S.build;u().eqDraft=null;BU.render()},
  startnext:function(){var S=BU.S,ds=BU.DAYS[S.build]||[],i=BU.advice(S,Date.now()).next;begin(ds[i],i)},
  startday:function(el){var i=+el.dataset.i;begin(BU.DAYS[BU.S.build][i],i)},
  startextra:function(el){begin(BU.EXTRA_DAYS[+el.dataset.i],null)},
  startunl:function(el){var d=BU.unlWorkout(el.dataset.id);if(d)begin(d,null)},
  wclaim:function(el){var r=BU.claimWeekly(el.dataset.id);if(r.err){BU.toast(r.err);return}BU.snd("done");BU.toast("+"+r.xp+" XP"+(r.all?" · alle Wochen-Quests geschafft!":""));post();BU.render(true)},
  claimopen:function(el){var t=+el.dataset.t,o=BU.rewardOptions(BU.S,t);BU.sheet("<div class='row'><h1 style='font-size:26px'>Belohnung wählen</h1><button class='ico' data-a='sheetclosebtn' aria-label='Schließen'>✕</button></div><p class='mut mt8'>Du kannst eine der drei Belohnungen nehmen. Die Wahl ist endgültig.</p>"+o.map(function(x){return"<button class='card' style='width:100%;text-align:left;cursor:pointer;margin:0 0 10px' data-a='claim' data-t='"+t+"' data-o='"+x.id+"'><div class='lab or'>"+x.ic+" "+x.cat+"</div><b style='font-size:18px'>"+esc(x.n)+"</b><div class='mut sm'>"+esc(x.d)+"</div></button>"}).join(""))},
  claim:function(el){var r=BU.claimReward(+el.dataset.t,el.dataset.o);BU.sheetClose();if(r.err){BU.toast(r.err);return}BU.snd("ach");BU.toast("Freigeschaltet: "+r.opt.n);post();BU.render(true)},
  chalstart:function(el){var r=BU.startChallenge(el.dataset.id);if(r.err){BU.toast(r.err);return}BU.snd("tick");BU.toast("Challenge gestartet. Viel Erfolg!");BU.render(true)},
  startcustom:function(){if(BU.S.cur){BU.go("workout");return}BU.startCustom();BU.go("workout");setTimeout(function(){A.exsheet()},60)},
  /* Workout */
  set:function(el){var S=BU.S,i=+el.dataset.i,j=+el.dataset.j,e=S.cur.ex[i],was=e.sets[j].done,
      vals={kg:e.c?"":num(rd("k",i,j)),reps:num(rd("r",i,j)),rir:e.c?"":num(rd("i",i,j)),hr:e.c?num(rd("h",i,j)):""};
    var r=BU.toggleSet(i,j,vals);if(r.err){BU.toast(r.err);return}
    var st=e.sets[j];el.classList.toggle("on",st.done);var card=$("#ex"+i);if(card)card.classList.toggle("done",e.sets.every(function(s){return s.done}));
    BU.liveUpdate();
    if(!was){BU.snd("tick");BU.buzz(12);var b=el.getBoundingClientRect();BU.pop("+"+Math.max(0,r.xp)+" XP",b.left+b.width/2,b.top-6);
      if(r.bonus)BU.toast("Übung geschafft: "+e.n+" (+10 XP)");
      var last=j===e.sets.length-1,allDone=S.cur.ex.every(function(x){return x.sets.every(function(s){return s.done})});
      if(!allDone&&e.c!=="z2"&&!(last&&S.cur.ex.slice(i+1).length===0&&false))BU.rest.start(e.c==="int"?180:(S.set.rest||e.rest))}
    else{BU.snd("undo")}},
  addset:function(el){BU.addSet(+el.dataset.i);BU.render(true)},
  rmset:function(el){BU.removeSet(+el.dataset.i);BU.render(true)},
  exsheet:function(){BU.sheet("<div class='row'><h1 style='font-size:26px'>Übung hinzufügen</h1><button class='ico' data-a='sheetclosebtn' aria-label='Schließen'>✕</button></div><input class='t mt12' id='exq' data-c='exq' placeholder='Suchen' aria-label='Suchen'><div id='exlist'>"+exList("")+"</div><h2>Eigene Übung</h2><div class='row' style='gap:8px'><input class='t' id='exn' placeholder='Name der Übung' aria-label='Eigene Übung'><button class='btn sm' style='width:auto;padding:0 16px' data-a='excustom'>Hinzu</button></div>")},
  sheetclosebtn:function(){BU.sheetClose()},
  expick:function(el){BU.addExercise(el.dataset.x);BU.sheetClose();BU.render(true);window.scrollTo(0,document.body.scrollHeight)},
  excustom:function(){var n=($("#exn").value||"").trim();if(!n){BU.toast("Gib der Übung einen Namen.");return}BU.addExercise(null,n);BU.sheetClose();BU.render(true)},
  finish:function(){var S=BU.S,c=S.cur,und=0;c.ex.forEach(function(e){e.sets.forEach(function(s){if(!s.done)und++})});
    if(und&&!u().cfFin){u().cfFin=1;BU.toast(und+" Sätze sind offen und werden verworfen. Zum Abschließen nochmal tippen.");return}
    u().cfFin=0;var r=BU.finish();if(r.err){BU.toast(r.err);return}BU.rest.stop();BU.fx.push({t:"summary",entry:r.entry,gains:r.gains,prs:r.prs});post();BU.go("heute")},
  cancel:function(){if(!u().cfCan){u().cfCan=1;BU.toast("Zum Verwerfen nochmal tippen. Die XP dieses Trainings werden entfernt.");return}u().cfCan=0;BU.rest.stop();BU.cancel();BU.go("training")},
  "rest+15":function(){BU.rest.add(15)},"rest-15":function(){BU.rest.add(-15)},reststop:function(){BU.rest.stop()},
  /* Heute */
  rec:function(el){var r=BU.doRec(el.dataset.t);if(r.err){BU.toast(r.err);return}BU.snd("done");BU.toast("+"+r.xp+" XP · "+(el.dataset.t==="rest"?"Ruhetag eingelegt":"Regeneration erledigt"));post();BU.render(true)},
  qdone:function(el){var r=BU.doQuest(el.dataset.q,"done");BU.snd("tick");if(r.xp)BU.toast("+"+r.xp+" XP");post();BU.render(true)},
  qskip:function(el){BU.doQuest(el.dataset.q,"skip");BU.render(true)},
  qundo:function(el){var S=BU.S,td=BU.dk(Date.now()),q=el.dataset.q;if(S.q[td]&&S.q[td][q]==="skip"){delete S.q[td][q];BU.save()}BU.render(true)},
  ci:function(el){var S=BU.S,td=BU.dk(Date.now()),v=Object.assign({},S.checkin[td]);v[el.dataset.k]=+el.dataset.v;var r=BU.doCheckin(v);BU.snd("undo");if(r.first){BU.snd("tick");BU.toast("Check-in gespeichert · +10 XP");post()}BU.render(true)},
  sugdone:function(el){var S=BU.S,td=BU.dk(Date.now());S.sug[td]=S.sug[td]||{done:[]};S.sug[td].done.push(el.dataset.id);BU.save();BU.render(true)},
  sugnext:function(){u().sug++;BU.render(true)},
  /* Season & Erfolge */
  frame:function(el){BU.S.frame=el.dataset.f;BU.save();BU.render(true)},
  bg:function(el){BU.S.bg=el.dataset.b;BU.save();BU.render(true)},
  seasoninfo:function(){BU.sheet("<div class='row'><h1 style='font-size:26px'>So funktioniert die Season</h1><button class='ico' data-a='sheetclosebtn' aria-label='Schließen'>✕</button></div><p class='mut mt12'>Jeden Monat startet eine neue Season. Alle XP aus Training, Regeneration und Quests zählen für deinen Season-Rang von Bronze bis Legende.</p><p class='mut mt8'>Dein Level bleibt immer erhalten. Rahmen schaltest du über deinen besten Season-Rang frei, Hintergründe über deine Gesamt-XP. Am Monatsende wird die Season in deiner Rangliste gespeichert.</p>")},
  achinfo:function(el){var S=BU.S,a=BU.ACH.filter(function(x){return x.id===el.dataset.id})[0],i=BU.ACH.indexOf(a),on=S.ach[a.id],sc=BU.artFor(a.cat,a.id);
    BU.sheet("<div class='row'><h1 style='font-size:26px'>"+(on?esc(a.n):"Gesperrt")+"</h1><button class='ico' data-a='sheetclosebtn' aria-label='Schließen'>✕</button></div>"+(on?"<div class='hero mt12' style='height:220px'>"+BU.artBox(a.id,BU.palCycle[i%10],{scene:sc[0],pose:sc[1],wide:1},"achievements/"+a.id+".jpg")+"</div>":"")+"<p class='mt12'>"+(on?a.icon+" ":"")+esc(a.d)+"</p><p class='mut sm mt8'>"+(on?"Freigeschaltet am "+new Date(on).toLocaleDateString("de-DE"):"Noch nicht freigeschaltet.")+"</p>")},
  /* Einstellungen */
  eq:function(el){var S=BU.S,e=el.dataset.e;S.eq[e]=S.eq[e]===false;BU.save();BU.render(true)},
  restset:function(el){var v=el.dataset.v;BU.S.set.rest=v==="null"?null:+v;BU.save();BU.render(true)},
  sound:function(){BU.S.set.sound=BU.S.set.sound===false;BU.save();BU.snd("tick");BU.render(true)},
  bkshow:function(){$("#bk").value=BU.exportData()},
  bkcopy:function(){var t=$("#bk");if(!t.value)t.value=BU.exportData();t.select();var ok=false;try{if(navigator.clipboard)navigator.clipboard.writeText(t.value).then(function(){BU.toast("Backup kopiert")},function(){document.execCommand("copy");BU.toast("Backup kopiert")});else{document.execCommand("copy");BU.toast("Backup kopiert")}}catch(e){try{document.execCommand("copy");BU.toast("Backup kopiert")}catch(x){BU.toast("Kopieren nicht möglich. Markiere den Text selbst.")}}},
  bkfile:function(){try{var b=new Blob([BU.exportData()],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="build-up-backup-"+BU.dk(Date.now())+".json";document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},500);BU.toast("Backup wird geladen")}catch(e){BU.toast("Download nicht möglich. Nutze Kopieren.")}},
  bkload:function(){try{BU.importData($("#bk").value);BU.toast("Backup geladen");BU.go("heute");BU.render()}catch(e){BU.toast("Dieser Text ist kein gültiges Backup.")}},
  reset:function(){if(!u().confirmReset){u().confirmReset=1;BU.render(true);return}u().confirmReset=0;BU.reset();u().cover=false;BU.fx.clear();location.hash="heute";BU.render()}
};

document.addEventListener("click",function(e){var el=e.target.closest("[data-a]");if(!el)return;var a=el.dataset.a,fn=A[a];if(!fn)return;
  if(a!=="finish")u().cfFin=0;if(a!=="cancel")u().cfCan=0;if(a!=="reset")u().confirmReset=0;
  try{fn(el,e)}catch(x){console.error(x);BU.toast("Etwas ist schiefgelaufen: "+x.message)}});
document.addEventListener("change",function(e){var el=e.target;
  if(el.id==="bkf"&&el.files&&el.files[0]){var fr=new FileReader();fr.onload=function(){$("#bk").value=fr.result;A.bkload()};fr.readAsText(el.files[0]);return}
  if(el.dataset&&el.dataset.c==="f"){var S=BU.S,i=+el.dataset.i,j=+el.dataset.j,f=el.dataset.f,sets=S.cur.ex[i].sets,s=sets[j],v=el.value,old=s[f];
    if(f==="rir")v=+v;else v=num(v);s[f]=v;
    if(f==="kg"){for(var k=j+1;k<sets.length;k++){if(!sets[k].done&&sets[k].kg===old){sets[k].kg=v;var d=$("#k"+i+"_"+k);if(d)d.value=v===""?"":BU.kg(v)}}}
    BU.save()}});
document.addEventListener("input",function(e){var el=e.target;if(el.dataset&&el.dataset.c==="exq"){$("#exlist").innerHTML=exList(el.value)}});
window.addEventListener("hashchange",function(){BU.render()});
document.addEventListener("visibilitychange",function(){if(document.hidden)BU.flush()});window.addEventListener("pagehide",BU.flush);
setInterval(function(){var el=$("#el");if(el&&BU.S.cur)el.textContent=BU.elapsed()},1000);

/* Start */
BU.boot=function(){BU.load().then(function(){BU.render();
  if(BU.S.cur&&route()!=="workout"&&false)BU.go("workout");
  if("serviceWorker" in navigator&&!BU.NO_SW&&/^https?:/.test(location.protocol)){navigator.serviceWorker.register("sw.js").then(function(r){if(BU.swReady)BU.swReady(r)}).catch(function(){})}
  document.documentElement.setAttribute("data-ready","1")})};
})();
