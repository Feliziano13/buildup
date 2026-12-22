/* Build Up – Effekte: Töne, Toast, Pop, Overlays (Level-Up, Rekord, Erfolg, Zusammenfassung), Pausen-Timer */
(function(){
var BU=window.BU;
var $=BU.$=function(s,r){return(r||document).querySelector(s)};
BU.esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
BU.fmt=function(n){return Math.round(n).toLocaleString("de-DE")};
BU.kg=function(n){return(Math.round(n*100)/100).toString().replace(".",",")};

/* Töne (WebAudio, keine Dateien) */
var ac=null;
function ctx(){try{if(!ac){var C=window.AudioContext||window.webkitAudioContext;if(C)ac=new C()}if(ac&&ac.state==="suspended")ac.resume()}catch(e){}return ac}
function tone(f,t,d,type,g){var a=ctx();if(!a)return;var o=a.createOscillator(),v=a.createGain(),n=a.currentTime+t;o.type=type||"sine";o.frequency.value=f;
  v.gain.setValueAtTime(.0001,n);v.gain.linearRampToValueAtTime(g||.1,n+.01);v.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(v);v.connect(a.destination);o.start(n);o.stop(n+d+.03)}
BU.snd=function(k){if(BU.S.set.sound===false)return;
  if(k==="tick"){tone(660,0,.08,"triangle",.09);tone(990,.06,.1,"triangle",.09)}
  else if(k==="undo")tone(330,0,.09,"triangle",.06);
  else if(k==="level")[523,659,784,1047].forEach(function(f,i){tone(f,i*.11,.35,"square",.05)});
  else if(k==="pr")[784,988,1175,1568].forEach(function(f,i){tone(f,i*.09,.3,"sawtooth",.045)});
  else if(k==="ach"){tone(880,0,.12,"triangle",.09);tone(1319,.1,.3,"triangle",.09)}
  else if(k==="rest")[0,.25,.5].forEach(function(t){tone(1000,t,.15,"square",.06)});
  else if(k==="done")[523,659,784].forEach(function(f,i){tone(f,i*.1,.3,"triangle",.09)})};
BU.buzz=function(p){try{if(navigator.vibrate&&BU.S.set.sound!==false)navigator.vibrate(p)}catch(e){}};

/* Toast & Pop */
var tt=null;
BU.toast=function(m){var t=$("#toast");t.textContent=m;t.style.display="block";clearTimeout(tt);tt=setTimeout(function(){t.style.display="none"},2400)};
BU.pop=function(txt,x,y){var e=document.createElement("div");e.className="pop";e.textContent=txt;e.style.left=(x||innerWidth/2)+"px";e.style.top=(y||innerHeight/2)+"px";document.body.appendChild(e);setTimeout(function(){e.remove()},950)};

/* Overlays */
var PR={feat:3,level:0,season:1,pr:2,chal:3,item:3,hard:3,summary:4,battle:4.5,ach:5},Q=[],showing=null,shown=0;
function buildPal(){var b=BU.BUILDS[BU.S.build||"krieger"];return b?b.pal:"krieger"}
function btn(l){return"<button class='btn' data-a='ovnext'>"+(l||"Weiter")+"</button>"}
function anBlock(e){var an=(e.an||[]).slice(0,4);if(!an.length)return"";var f1=function(v){return(Math.round(v*10)/10).toString().replace(".",",")};
  return"<div class='mb12 sm' style='text-align:left;width:min(88vw,340px);color:#d8cdb8'><div class='lab or' style='font-size:9px'>AUSWERTUNG · SCHÄTZUNG</div>"+an.map(function(a){var d=a.e1!=null?(a.prev!=null?a.e1-a.prev:null):(a.Rprev!=null?a.R-a.Rprev:null),txt=a.e1!=null?"Maximalkraft ca. "+f1(a.e1)+" kg":"Wiederholungs-Maximum ca. "+f1(a.R);
    var up=d!=null?(Math.abs(d)<.05?" (gleich)":" ("+(d>0?"+":"")+f1(d)+")"):" (neu erfasst)";return"<div>"+BU.esc(a.n)+": "+txt+up+(a.next!=null&&a.e1!=null&&a.next>0?" · nächstes Mal "+f1(a.next)+" kg":"")+"</div>"}).join("")+"<div class='mut' style='font-size:11px'>Die Pläne passen sich damit automatisch an.</div></div>"}
function body(it){var S=BU.S,h="";
  if(it.t==="level"){var rk=BU.rank(it.L);
    h="<div class='hero'>"+BU.artBox("lv"+it.L,buildPal(),{scene:"rings",pose:"fist"},"levelup.jpg")+"</div><h1>Level up</h1><div class='sub'>Level "+it.L+"</div><div class='mut mb12'>"+(it.rank?"Neuer Rang: <b class='or'>"+BU.esc(rk)+"</b>":BU.esc(rk)+" · "+BU.fmt(BU.xpAt(it.L+1)-S.xp)+" XP bis Level "+(it.L+1))+"</div>"+btn();BU.snd("level");BU.buzz([30,40,60])}
  else if(it.t==="pr"){var val=it.tm?it.reps+" Sek.":(it.kg>0?BU.kg(it.kg)+" kg × "+it.reps:it.reps+" Wdh.");
    h="<div class='hero'>"+BU.artBox("pr"+it.name,"gold",{scene:"peaks",pose:"lift"},"record.jpg")+"</div><h1>Neuer Rekord</h1><div class='sub'>"+BU.esc(it.name)+"</div><div class='mut mb12'>"+BU.esc(val)+" · <b class='or'>+50 XP</b></div>"+btn();BU.snd("pr");BU.buzz([40,30,40,30,90])}
  else if(it.t==="season"){var tn=BU.SEASON_TIERS[it.tier][0];
    h="<div class='hero'>"+BU.artBox("se"+it.tier,"gold",{scene:"bolt",pose:"fist"},"season.jpg")+"</div><h1>Rang-Aufstieg</h1><div class='sub'>"+BU.esc(tn)+"</div><div class='mut mb12'>Neuer Rang in dieser Season"+(BU.rewardOpen&&BU.rewardOpen(S)?"<br><b class='or'>🎁 Eine Belohnung wartet in der Season</b>":"")+"</div>"+btn();BU.snd("level")}
  else if(it.t==="chal"){var cd=BU.chalDef(it.id);
    h="<div class='hero'>"+BU.artBox("ch"+it.id,"gold",{scene:"bolt",pose:"fist"},"challenge.jpg")+"</div><h1>Challenge geschafft</h1><div class='sub'>"+BU.esc(cd.n)+"</div><div class='mut mb12'><b class='or'>+"+BU.fmt(it.xp)+" XP</b></div>"+btn();BU.snd("level");BU.buzz([40,30,80])}
  else if(it.t==="ach"){var a=BU.ACH.filter(function(x){return x.id===it.id})[0],i=BU.ACH.indexOf(a),sc=BU.artFor(a.cat,a.id);
    h="<div class='hero' style='width:min(60vw,240px);height:min(60vw,240px)'>"+BU.artBox(a.id,BU.palCycle[i%10],{scene:sc[0],pose:sc[1]},"achievements/"+a.id+".jpg")+"</div><h1 style='font-size:46px'>Erfolg</h1><div class='sub'>"+a.icon+" "+BU.esc(a.n)+"</div><div class='mut mb12'>"+BU.esc(a.d)+"</div>"+btn();BU.snd("ach")}
  else if(it.t==="item"){var kt=S.build||"krieger",xpb=it.tier*40;
    h="<div class='hero' style='display:flex;align-items:center;justify-content:center;background:#0d0b0a'>"+BU.itemArt(it.slot,it.tier,kt,190)+"</div><div class='lab' style='color:"+BU.RC[it.tier-1]+"'>"+BU.RN[it.tier-1]+" · "+BU.mind.SL[it.slot]+"</div><h1 style='font-size:34px;color:"+BU.RC[it.tier-1]+"'>"+BU.esc(BU.mind.itemName(it.slot,it.tier,kt))+"</h1><div class='mut mb12'>Neues Item verdient · <b class='or'>+"+xpb+" XP</b></div>"+btn("Ansehen")}
  else if(it.t==="hard"){
    h="<div class='hero'>"+BU.artBox("hard","gold",{scene:"bolt",pose:"fist",gear:BU.mind.gear(S,Date.now())},"challenge.jpg")+"</div><h1>25 Tage geschafft</h1><div class='sub'>25 Tage Hard</div><div class='mut mb12'>Du hast durchgezogen. <b class='or'>+"+BU.mind.HARD.xp+" XP</b></div>"+btn()}
  else if(it.t==="feat"){var fd=BU.feat(it.id);
    if(it.ok)h="<div class='hero'>"+BU.artBox("feat"+it.id,"gold",{scene:"bolt",pose:"fist"},"challenge.jpg")+"</div><h1>Heldentat vollbracht</h1><div class='sub'>"+BU.esc(fd.n)+"</div><div class='mut mb12'>"+(it.first?"Neuer Titel: <b class='or'>"+BU.esc(fd.title)+"</b><br><b class='or'>+"+BU.fmt(it.xp)+" XP</b>":"Wieder geschafft"+(it.mins&&fd.limit?" in "+it.mins+" Min.":""))+"</div>"+btn();
    else h="<div class='hero'>"+BU.artBox("featf"+it.id,"night",{scene:"bolt",pose:"stand"},"challenge.jpg")+"</div><h1 style='font-size:40px'>Noch nicht geschafft</h1><div class='sub'>"+BU.esc(fd.n)+"</div><div class='mut mb12'>"+BU.esc(it.why||"")+". Du kannst es jederzeit erneut versuchen.</div>"+btn();
    BU.snd(it.ok?"level":"done")}
  else if(it.t==="battle")h=BU.battleHtml(it);
  else if(it.t==="summary"){var e=it.entry;
    h="<div class='hero'>"+BU.artBox("sum"+e.id,buildPal(),{scene:"sea",pose:"stand",wide:1},"summary.jpg")+"</div><h1 style='font-size:46px'>Geschafft</h1><div class='sub'>"+BU.esc(e.name)+"</div>"
     +"<div class='grid3 mb12' style='width:min(88vw,340px)'><div class='kpi'><span class='lab'>Dauer</span><b>"+e.dur+" Min.</b></div><div class='kpi'><span class='lab'>Sätze</span><b>"+e.sets+"</b></div><div class='kpi'><span class='lab'>"+(e.vol?"Volumen":"XP")+"</span><b>"+(e.vol?BU.fmt(e.vol)+" kg":"+"+BU.fmt(e.xp))+"</b></div></div>"
     +(e.vol?"<div class='mb12 or disp' style='font-size:28px'>+"+BU.fmt(e.xp)+" XP</div>":"")+(e.boost?"<div class='mb12 sm ok'>⚡ XP-Boost: +"+BU.fmt(e.boost)+" XP</div>":"")
     +anBlock(e)
     +(it.prs.length?"<div class='mb12'>🏆 Rekorde: "+it.prs.map(BU.esc).join(", ")+"</div>":"")
     +"<div class='mb12 sm' style='color:#d8cdb8'>"+Object.keys(it.gains).map(function(a){return BU.AICON[a]+" "+a+" <b class='ok'>+"+(Math.round(it.gains[a]*10)/10).toString().replace(".",",")+"</b>"}).join(" &nbsp; ")+"</div>"
     +(e.deload?"<div class='mb12 mut sm'>Deload-Woche: weniger Volumen, mehr Erholung.</div>":"")+btn("Weiter");BU.snd("done");BU.buzz([30,30,30])}
  return h}
function render(it){var o=$("#ov"),more=Q.length;shown++;o.innerHTML=body(it)+(more?"<div class='lab mt8'>Noch "+more+" weitere</div>":"");o.classList.add("on");o.scrollTop=0;if(it.t==="battle")setTimeout(BU.battleAnim,80)}
BU.fx={
  push:function(it){var p=PR[it.t],i=Q.length;while(i>0&&PR[Q[i-1].t]>p)i--;Q.splice(i,0,it);setTimeout(BU.fx.pump,40)},
  pump:function(){if(showing||!Q.length)return;showing=Q.shift();render(showing)},
  next:function(){showing=null;if(Q.length){showing=Q.shift();render(showing)}else{$("#ov").classList.remove("on");shown=0;if(BU.render)BU.render(true)}},
  busy:function(){return!!showing},clear:function(){Q.length=0;showing=null;$("#ov").classList.remove("on")}
};

/* Pausen-Timer */
var R={end:0,total:0,iv:null};
BU.rest={
  start:function(sec){R.total=sec;R.end=Date.now()+sec*1000;BU.rest.show();if(!R.iv)R.iv=setInterval(BU.rest.tick,250);BU.rest.tick()},
  show:function(){$("#rest").classList.add("on")},
  tick:function(){var left=Math.ceil((R.end-Date.now())/1000),el=$("#rest .t");if(!el)return;
    if(left<=0){if(R.end){R.end=0;BU.snd("rest");BU.buzz([200,100,200]);el.textContent="Los!";setTimeout(BU.rest.stop,2600)}return}
    el.textContent=Math.floor(left/60)+":"+("0"+left%60).slice(-2)},
  add:function(s){if(!R.end)return;R.end+=s*1000;R.total+=s;BU.rest.tick()},
  stop:function(){R.end=0;clearInterval(R.iv);R.iv=null;$("#rest").classList.remove("on")}
};
})();
