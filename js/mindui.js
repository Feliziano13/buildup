/* Build Up – Geist & Charakter: Oberfläche und Aktionen */
(function(){
var BU=window.BU,$=BU.$,V=BU.views,esc=BU.esc,fmt=BU.fmt,M=BU.mind,A=BU.act,uid=0;
function kit(){return BU.S.build||"krieger"}
function bld(){return BU.BUILDS[kit()]||BU.BUILDS.krieger}
function back(to,t){return"<div class='row l gap12 mb12'><button class='ico' data-a='go' data-r='"+to+"' aria-label='Zurück'>←</button><h1>"+t+"</h1></div>"}
function bar(p,c){return"<div style='height:6px;background:#2a2620;border-radius:3px;overflow:hidden'><div style='height:100%;width:"+Math.round(Math.max(0,Math.min(1,p))*100)+"%;background:"+(c||"var(--or)")+"'></div></div>"}
function sheetHead(t){return"<div class='row'><h1 style='font-size:26px'>"+t+"</h1><button class='ico' data-a='sheetclosebtn' aria-label='Schließen'>✕</button></div>"}
function post(){var r=BU.afterAction();if(r.bonus){BU.snd("done");BU.toast("Tagessieg! +"+r.bonus+" XP")}}

/* ---------- Item-Grafik ---------- */
BU.itemArt=function(slot,tier,k,px){var c=tier?BU.RC[tier-1]:"#4a4238",id="i"+(++uid),d="#17130f",st="stroke='"+c+"' stroke-width='2.2' stroke-linejoin='round' stroke-linecap='round'",g="",f="fill='"+d+"'",gem="<circle cx='32' cy='"+(slot==="amulet"?46:30)+"' r='"+(2.4+tier*.5)+"' fill='"+c+"'/>";
  var S={
   head:{krieger:"<path "+f+" "+st+" d='M14,38 Q14,10 32,10 Q50,10 50,38 L46,48 L36,42 L28,42 L18,48Z'/><path d='M22,30 L42,30' "+st+"/>",
         schurke:"<path "+f+" "+st+" d='M12,50 Q10,12 32,8 Q54,12 52,50 L40,40 Q32,48 24,40Z'/><path d='M24,30 Q32,26 40,30' "+st+"/>",
         ranger:"<ellipse cx='32' cy='38' rx='24' ry='6' "+f+" "+st+"/><path "+f+" "+st+" d='M18,38 Q20,16 32,8 Q44,16 46,38Z'/><path d='M46,14 Q52,8 54,4' "+st+"/>",
         moench:"<circle cx='32' cy='30' r='17' "+f+" "+st+"/><path d='M15,28 L49,28 M15,34 L49,34' "+st+"/><path d='M49,31 L58,42 M49,31 L56,48' "+st+"/>",
         barde:"<ellipse cx='32' cy='40' rx='26' ry='6' "+f+" "+st+"/><path "+f+" "+st+" d='M18,40 Q18,16 38,12 Q44,26 46,40Z'/><path d='M40,14 Q56,2 60,16 Q52,12 44,22' "+st+" fill='"+c+"' fill-opacity='.4'/>",
         priester:"<path "+f+" "+st+" d='M14,52 Q10,16 32,14 Q54,16 50,52 L42,44 Q32,52 22,44Z'/><ellipse cx='32' cy='8' rx='13' ry='4' fill='none' "+st+"/>"},
   shoulder:{_:"<path "+f+" "+st+" d='M8,44 Q8,16 32,14 Q56,16 56,44 L46,38 Q32,30 18,38Z'/><path d='M14,20 L10,10 M32,14 L32,5 M50,20 L54,10' "+st+"/>"},
   chest:{_:"<path "+f+" "+st+" d='M16,12 L48,12 L56,26 L46,34 L46,54 L18,54 L18,34 L8,26Z'/><path d='M32,12 L32,54' "+st+" opacity='.5'/>"},
   hands:{_:"<path "+f+" "+st+" d='M18,56 L18,30 L23,30 L23,18 L28,18 L28,12 L33,12 L33,18 L38,18 L38,30 L46,36 L46,56Z'/>"},
   feet:{_:"<path "+f+" "+st+" d='M20,8 L38,8 L38,34 L56,44 L56,56 L12,56 L12,40 L20,34Z'/>"},
   weapon:{krieger:"<path d='M26,58 L26,8' "+st+"/><path "+f+" "+st+" d='M26,10 Q52,6 54,32 Q40,26 26,32Z'/>",
           schurke:"<path "+f+" "+st+" d='M14,52 L40,10 L44,14 L22,56Z'/><path "+f+" "+st+" d='M50,52 L24,10 L20,14 L42,56Z'/>",
           moench:"<path d='M32,2 L32,62' "+st+"/><path d='M24,14 L40,14 M24,50 L40,50' "+st+"/>",
           barde:"<ellipse cx='28' cy='42' rx='15' ry='18' "+f+" "+st+"/><path d='M36,30 L52,6 L56,10 L42,34' "+st+"/><circle cx='28' cy='42' r='3.4' fill='"+c+"'/>",
           priester:"<path d='M32,18 L32,62' "+st+"/><circle cx='32' cy='12' r='9' "+f+" "+st+"/><circle cx='32' cy='12' r='3' fill='"+c+"'/>",
           ranger:"<path d='M18,6 Q54,32 18,58' "+st+" fill='none'/><path d='M18,6 L18,58' stroke='"+c+"' stroke-width='1' opacity='.7'/><path d='M12,32 L46,32 M40,27 L46,32 L40,37' "+st+"/>"},
   off:{krieger:"<path "+f+" "+st+" d='M12,10 L52,10 L52,32 Q52,48 32,58 Q12,48 12,32Z'/><path d='M32,10 L32,58 M12,30 L52,30' "+st+" opacity='.5'/>",
        schurke:"<path "+f+" "+st+" d='M32,4 L38,26 L60,32 L38,38 L32,60 L26,38 L4,32 L26,26Z'/>",
        ranger:"<rect x='20' y='20' width='24' height='40' rx='5' "+f+" "+st+"/><path d='M26,20 L24,6 M32,20 L32,4 M38,20 L40,6' "+st+"/>",
        moench:"<path d='M8,32 Q32,12 56,32' fill='none' "+st+"/><circle cx='14' cy='34' r='5' "+f+" "+st+"/><circle cx='26' cy='28' r='5' "+f+" "+st+"/><circle cx='38' cy='28' r='5' "+f+" "+st+"/><circle cx='50' cy='34' r='5' "+f+" "+st+"/>",
        barde:"<path d='M10,50 L50,14' "+st+" stroke-width='6'/><path d='M10,50 L50,14' stroke='"+d+"' stroke-width='3'/><circle cx='26' cy='40' r='2' fill='"+c+"'/><circle cx='34' cy='32' r='2' fill='"+c+"'/><circle cx='42' cy='24' r='2' fill='"+c+"'/>",
        priester:"<rect x='14' y='10' width='36' height='46' rx='3' "+f+" "+st+"/><path d='M32,18 L32,40 M24,26 L40,26' "+st+"/>"},
   back:{_:"<path "+f+" "+st+" d='M18,8 L46,8 L56,56 Q32,46 8,56Z'/><path d='M18,8 Q32,20 46,8' "+st+"/>"},
   ring:{_:"<circle cx='32' cy='38' r='16' fill='none' "+st+" stroke-width='5'/><path d='M24,18 L40,18 L44,10 L20,10Z' "+f+" "+st+"/>"},
   amulet:{_:"<path d='M16,6 Q32,50 48,6' fill='none' "+st+"/><path "+f+" "+st+" d='M32,34 L42,46 L32,58 L22,46Z'/>"}
  };
  var e=S[slot]||S.chest,sv=e[k]||e._||e.krieger||"";
  var locked=!tier;
  return"<svg width='"+px+"' height='"+px+"' viewBox='0 0 64 64' style='display:block'><defs><radialGradient id='"+id+"' cx='.5' cy='.5' r='.7'><stop offset='0' stop-color='"+c+"' stop-opacity='"+(locked?.05:.38)+"'/><stop offset='1' stop-color='#0d0b0a' stop-opacity='0'/></radialGradient></defs><rect width='64' height='64' fill='url(#"+id+")'/><g opacity='"+(locked?.35:1)+"'>"+sv+(locked?"":gem)+"</g></svg>"};

/* ---------- Geist ---------- */
function pathCard(id){var P=M.PATHS[id],m=M.m(),td=BU.dk(Date.now()),now=Date.now(),h="<div class='card'>";
  if(P.kind==="streak"){var p=m.p[id],st=M.streak(id,now),done=!!p.chk[td];
    h+="<div class='row'><div><div class='lab or'>"+P.ic+" "+esc(P.t)+"</div>";
    if(!p.on){h+="<div class='mut sm mt8'>"+esc(P.sub)+"</div></div></div><button class='btn mt12' data-a='mstart' data-i='"+id+"'>Pfad starten</button>"}
    else{var next=P.ms.filter(function(x){return x>st})[0]||0;
      h+="</div><div style='text-align:right'><b class='num' style='font-size:46px;line-height:1'>"+st+"</b><div class='lab' style='font-size:9px'>Tage in Folge</div></div></div>";
      h+="<div class='lab mt8' style='font-size:10px'>Beste Serie "+M.best(id,now)+" · "+(p.fails||0)+" Rückfälle</div>";
      if(next)h+="<div class='row mt8'><span class='lab' style='font-size:9px'>Nächster Meilenstein</span><span class='lab or' style='font-size:9px'>"+next+" Tage</span></div>"+bar(st/next);
      h+=done?"<button class='btn g mt12' disabled>✓ Heute gehalten</button>":"<button class='btn mt12' data-a='mhold' data-i='"+id+"'>Heute gehalten · +15 XP</button>";
      var cf=BU.ui.mrel===id;
      h+="<div class='row mt8' style='gap:8px'><button class='btn g sm' style='flex:1' data-a='mrel' data-i='"+id+"'>"+(cf?"Wirklich Rückfall melden?":"Rückfall melden")+"</button><button class='btn g sm' style='flex:1' data-a='mex' data-id='sos'>🆘 Impuls-SOS</button></div>"+(cf?"<div class='mut sm mt8'>Kein Drama: Die Serie startet neu, deine beste Serie und deine Items bleiben.</div>":"")}
  }else if(id==="med"){var mn=m.med[td]||0;
    h+="<div class='row'><div><div class='lab or'>"+P.ic+" "+esc(P.t)+"</div><div class='mut sm mt8'>"+esc(P.sub)+"</div></div><div style='text-align:right'><b class='num' style='font-size:38px;line-height:1'>"+mn+"</b><div class='lab' style='font-size:9px'>Min. heute</div></div></div>"+bar(mn/10);
    h+="<div class='row mt12' style='gap:8px'><button class='btn sm' style='flex:2' data-a='mex' data-id='sit'>Timer starten</button><button class='btn g sm' style='flex:1' data-a='mmed' data-v='5'>+5 Min.</button><button class='btn g sm' style='flex:1' data-a='mmed' data-v='10'>+10</button></div>"}
  else if(id==="read"){var pg=m.read[td]||0;
    h+="<div class='row'><div><div class='lab or'>"+P.ic+" "+esc(P.t)+"</div><div class='mut sm mt8'>Gesamt "+fmt(m.pagesT)+" Seiten</div></div><div style='text-align:right'><b class='num' style='font-size:38px;line-height:1'>"+pg+"</b><div class='lab' style='font-size:9px'>Seiten heute</div></div></div>"+bar(pg/10);
    h+="<div class='row mt12' style='gap:8px'>"+[5,10,20].map(function(n){return"<button class='btn "+(n===10&&pg<10?"":"g ")+"sm' style='flex:1' data-a='mpg' data-v='"+n+"'>+"+n+" Seiten</button>"}).join("")+"</div>"}
  else{var jn=m.jour[td]||0;
    h+="<div class='row'><div><div class='lab or'>"+P.ic+" "+esc(P.t)+"</div><div class='mut sm mt8'>"+Object.keys(m.jour).length+" Tage geschrieben</div></div><div style='text-align:right'><b class='num' style='font-size:38px;line-height:1'>"+jn+"</b><div class='lab' style='font-size:9px'>Einträge heute</div></div></div>";
    h+="<div class='row mt12' style='gap:8px'><button class='btn sm' style='flex:1' data-a='mwrite' data-id='morgen'>Morgen</button><button class='btn sm' style='flex:1' data-a='mwrite' data-id='reflect'>Abend</button><button class='btn g sm' style='flex:1' data-a='mwrite' data-id='frei'>Frei</button></div>"}
  return h+"</div>"}

function hardCard(){var m=M.m(),H=M.HARD,i=M.hardInfo(Date.now()),h="<div class='card'><div class='row'><div class='lab or'>🔥 "+H.n+"</div><button class='chip static' style='margin:0' data-a='mhardinfo'>Regeln</button></div>";
  if(!i||m.hard.st!=="run"){
    var msg=m.hard&&m.hard.st==="failed"?"<div class='sm mt8' style='color:var(--red)'>Mehr als "+H.free+" Fehltage: dieser Versuch ist vorbei. Deine XP bleiben, du kannst neu starten.</div>":m.hard&&m.hard.st==="done"?"<div class='sm mt8 ok'>Geschafft! Du kannst jederzeit noch einmal starten.</div>":"";
    return h+"<div class='mut sm mt8'>"+H.days+" Tage, "+H.free+" Freitage. Jeden Tag fünf Dinge: Bewegung, 10 Seiten, Atem/Meditation, Journal, kein Alkohol. Belohnung "+H.xp+" XP und ein Erfolg.</div>"+msg+"<button class='btn mt12' data-a='mhardstart'>"+(m.hard?"Neu starten":"Challenge starten")+"</button></div>"}
  var t=i.today,rows=[["Bewegung",t.move],["10 Seiten",t.read],["Atem/Meditation",t.mind],["Journal",t.jour],["Kein Alkohol",t.alk]];
  h+="<div class='row mt8'><b class='num' style='font-size:40px;line-height:1'>"+i.ok+"<span class='mut' style='font-size:18px'> / "+H.days+"</span></b><span class='lab'>Freitage übrig: "+i.left+"</span></div><div style='margin:8px 0'>"+bar(i.ok/H.days)+"</div>";
  h+="<div class='lab' style='font-size:10px'>Heute</div><div class='mt8'>"+rows.map(function(r){return"<span class='chip static "+(r[1]?"on":"")+"' style='"+(r[1]?"color:var(--ok)":"")+"'>"+(r[1]?"✓ ":"")+r[0]+"</span>"}).join("")+"</div>";
  h+="<div class='mut sm'>Die Punkte werden automatisch aus deinen Aktionen erkannt.</div><button class='btn g sm mt8' data-a='mhardabort'>Abbrechen</button></div>";return h}

V.geist=function(){var S=BU.S,now=Date.now(),b=bld(),m=M.m(),gear=M.gear(S,now),h="<h1>Geist</h1><p class='mut mb12'>Training für Kopf und Charakter. Kleine Rituale, jeden Tag.</p>";
  h+="<div class='hero mb12'>"+BU.artBox("geist"+kit(),"ocean",{scene:"rings",pose:"lotus",kit:kit(),wide:1,fx:50,gear:gear},"geist.jpg")+"<div class='in' style='min-height:150px'><div class='lab' style='color:#fff'>🧠 Geist "+(Math.round((S.attrs.Geist||0)*10)/10).toString().replace(".",",")+" · Gearscore "+M.gs(S,now)+"</div><div class='disp' style='font-size:20px;text-transform:uppercase;line-height:1.1'>Wer du wirst, entscheidest du täglich</div></div></div>";
  h+="<div class='card tap row' data-a='go' data-r='charakter'><div><b>Charakter &amp; Ausrüstung</b><div class='mut sm'>"+M.SLOTS.filter(function(s){return gear[s]>0}).length+" von 10 Plätzen belegt · "+esc(M.title(S,now)||"noch kein Titel")+"</div></div><span class='or' style='font-size:22px'>›</span></div>";
  h+=pilCard()+"<div class='card'><div class='lab or'>Fokus deiner Klasse</div>"+b.pil.map(function(t,i){return"<div class='sm mt8'>"+BU.PIL[i][2]+" <b>"+BU.PIL[i][1]+":</b> <span class='mut'>"+esc(t)+"</span></div>"}).join("")+"</div>";
  h+="<h2>Pfade</h2>"+["alk","por","med","read","jour"].map(pathCard).join("");
  h+="<h2>25-Tage-Challenge</h2>"+hardCard();
  h+="<h2>Mentale Stärke üben</h2>"+M.EXS.filter(function(e){return!e.sos&&!e.med}).map(function(e){var done=((m.ex[BU.dk(now)]||{})[e.id]);
    return"<div class='card tap row' data-a='mex' data-id='"+e.id+"'><div style='min-width:0'><b>"+e.ic+" "+esc(e.n)+"</b><div class='mut sm'>"+(e.k==="write"?"Schreiben · 3 Min.":e.min+" Min. geführt")+(done?" · <span class='ok'>heute erledigt</span>":"")+"</div></div><span class='or' style='font-size:22px'>›</span></div>"}).join("");
  h+="<h2>Journal</h2>";
  if(!m.jl.length)h+="<div class='card mut'>Noch keine Einträge. Schreibe oben deinen ersten.</div>";
  m.jl.slice(0,6).forEach(function(e){var d=new Date(e.t),def=M.ex(e.k),nm=def?def.n:(e.k==="morgen"?"Morgen-Absicht":"Freies Schreiben");
    h+="<div class='card'><div class='row'><span class='lab'>"+d.getDate()+"."+(d.getMonth()+1)+". · "+esc(nm)+(e.m?" · "+["","😞","🙁","😐","🙂","😄"][e.m]:"")+"</span><button class='ico' style='width:32px;height:32px' data-a='mdel' data-t='"+e.t+"' aria-label='Löschen'>✕</button></div><div class='sm mt8' style='white-space:pre-wrap'>"+e.f.filter(function(x){return x}).map(esc).join("\n")+"</div></div>"});
  h+="<h2>Warum das wirkt</h2>"+M.WHY.map(function(w){return"<details class='card'><summary><b>"+esc(w[0])+"</b></summary><div class='mut sm mt8'>"+esc(w[1])+"</div></details>"}).join("");
  h+="<p class='mut sm'>Hinweis: Das ist Training und Selbstführung, keine Therapie und keine medizinische Beratung. Bei Alkohol- oder Pornografie-Abhängigkeit, Kontrollverlust oder anhaltender Niedergeschlagenheit sprich bitte mit Hausarzt oder einer Beratungsstelle. In Österreich hilft rund um die Uhr das Telefon 142 (Telefonseelsorge).</p>";
  return h};

/* ---------- Charakter ---------- */
function slotTile(s,gear,now){var t=gear[s],k=kit();
  return"<button class='mslot' data-a='mslot' data-s='"+s+"' style='display:block;width:100%;aspect-ratio:1;padding:0;background:#0d0b0a;border:2px solid "+(t?BU.RC[t-1]:"#3a342c")+";box-shadow:"+(t?"0 0 10px "+BU.RC[t-1]+"66":"none")+";position:relative;cursor:pointer'>"+BU.itemArt(s,t,k,"100%")+"<span class='lab' style='position:absolute;left:0;right:0;bottom:1px;font-size:8px;text-align:center;color:"+(t?BU.RC[t-1]:"#7a7166")+"'>"+M.SL[s]+"</span></button>"}
V.charakter=function(){var S=BU.S,now=Date.now(),b=bld(),gear=M.gear(S,now),L=BU.lv(S.xp),mt=M.metrics(S,now),ti=M.tiers(S,now),ts=M.titles(S,now),cur=M.title(S,now),h=back("profil","Charakter");
  var left=["head","shoulder","chest","hands","feet"],right=["amulet","back","ring","off","weapon"];
  h+="<div style='display:grid;grid-template-columns:62px 1fr 62px;gap:8px;align-items:stretch'><div style='display:grid;gap:8px'>"+left.map(function(s){return slotTile(s,gear,now)}).join("")+"</div>"
    +"<div class='hero' style='margin:0;min-height:370px'>"+BU.artBox("char"+kit(),b.pal,{scene:BU.buildScene(kit(),2),pose:"stand",kit:kit(),fs:.95,gy:92,fx:50,gear:gear},"builds/"+kit()+".jpg")+"</div>"
    +"<div style='display:grid;gap:8px'>"+right.map(function(s){return slotTile(s,gear,now)}).join("")+"</div></div>";
  h+="<div class='card mt12' style='text-align:center'><div class='disp' style='font-size:26px;text-transform:uppercase'>"+esc(b.n)+"</div>"+(cur?"<div class='or' style='font-weight:800'>"+esc(cur)+"</div>":"")+"<div class='lab'>"+esc(BU.rank(L))+" · Level "+L+"</div><div class='row mt8' style='justify-content:center;gap:24px'><div><b class='num' style='font-size:34px'>"+M.gs(S,now)+"</b><div class='lab' style='font-size:9px'>Gearscore</div></div><div><b class='num' style='font-size:34px'>"+M.SLOTS.filter(function(s){return gear[s]>0}).length+"/10</b><div class='lab' style='font-size:9px'>Plätze belegt</div></div></div></div>";
  h+="<div class='mt12'>"+pilCard()+"</div>"+trialsHtml();
  if(ts.length){h+="<h2>Titel</h2><div>"+ts.map(function(t){return"<button class='chip "+(t===cur?"on":"")+"' data-a='mtitle' data-t='"+esc(t)+"'>"+(t===cur?"✓ ":"")+esc(t)+"</button>"}).join("")+"</div>"}
  h+="<h2>Nächste Items</h2>";
  M.SLOTS.forEach(function(s){var t=ti[s],thr=M.thr(s),nx=thr[t],v=mt[s],c=t?BU.RC[t-1]:"#7a7166";
    h+="<div class='card tap' data-a='mslot' data-s='"+s+"'><div class='row'><b style='color:"+c+";min-width:0'>"+(t?esc(M.itemName(s,t,kit())):"Noch leer: "+M.SL[s])+"</b><span class='lab' style='font-size:9px'>"+M.SL[s]+"</span></div>"
      +(nx?"<div class='row mt8'><span class='lab' style='font-size:9px'>"+esc(M.req(s)[0])+"</span><span class='lab or' style='font-size:9px'>"+fmt(v)+" / "+fmt(nx)+"</span></div>"+bar(v/nx,BU.RC[t])+"":"<div class='lab ok mt8'>Höchste Stufe erreicht</div>")+"</div>"});
  return h+"<p class='mut sm'>Items sind Trophäen: Sie zeigen den Weg, den du gegangen bist. Sie verändern keine XP, nur deinen Gearscore und dein Aussehen.</p>"};

function slotSheet(s){var S=BU.S,now=Date.now(),k=kit(),mt=M.metrics(S,now),ti=M.tiers(S,now)[s],eq=M.equipped(S,s,now),h=sheetHead(M.SL[s]);
  h+="<div style='display:flex;justify-content:center'><div style='width:150px'>"+BU.itemArt(s,eq,k,150)+"</div></div><div style='text-align:center;font-weight:800;color:"+(eq?BU.RC[eq-1]:"#7a7166")+"' class='mb12'>"+(eq?esc(M.itemName(s,eq,k)):"Noch leer")+"</div>";
  h+="<div class='lab mb12' style='text-align:center'>"+esc(M.req(s)[0])+": <b class='or'>"+fmt(mt[s])+"</b></div>";
  for(var t=1;t<=5;t++){var have=t<=ti,isEq=t===eq,thr=M.thr(s)[t-1];
    h+="<div class='card row' style='padding:10px;margin-bottom:8px;opacity:"+(have?1:.55)+"'><div style='min-width:0'><b style='color:"+BU.RC[t-1]+";font-size:14px'>"+esc(M.itemName(s,t,k))+"</b><div class='mut sm'>"+BU.RN[t-1]+" · "+fmt(thr)+" "+M.req(s)[1]+(have?"":" · noch "+fmt(thr-mt[s]))+"</div></div>"
      +(have?(isEq?"<span class='chip static on' style='margin:0'>✓</span>":"<button class='chip' style='margin:0' data-a='mequip' data-s='"+s+"' data-t='"+t+"'>Anlegen</button>"):"<span style='font-size:18px'>🔒</span>")+"</div>"}
  return h}

/* ---------- Säulen ---------- */
function pilCard(){var S=BU.S,now=Date.now(),ps=BU.pillars(S,now);
  return"<div class='card'><div class='row'><span class='lab or'>Vier Säulen · letzte 7 Tage</span><span class='lab' style='font-size:9px'>Ziel: je 3 Tage</span></div><div class='row mt12' style='gap:8px;align-items:flex-end'>"+ps.map(function(p){var ok=p.week>=3;
    return"<div style='flex:1;text-align:center'><div style='height:58px;display:flex;align-items:flex-end;justify-content:center'><div style='width:70%;height:"+Math.max(6,Math.round(p.week/7*100))+"%;background:"+(ok?"var(--ok)":"var(--or)")+";opacity:"+(ok?1:.75)+"'></div></div><div style='font-size:18px;margin-top:4px'>"+p.ic+"</div><div class='lab' style='font-size:9px;color:"+(ok?"var(--ok)":"var(--mut)")+"'>"+p.n+" "+p.week+"/7</div></div>"}).join("")+"</div></div>"}
BU.pilCard=pilCard;

/* ---------- Meisterprüfungen ---------- */
function trialsHtml(){var S=BU.S,k=kit(),b=bld(),h="<h2>Meisterprüfungen · "+esc(b.n)+"</h2><p class='mut sm mb12'>Jede Prüfung bringt eine Stufe deiner Klassenwaffe. Sie schalten sich nach und nach frei.</p>",pr=BU.chalProgress(S,Date.now());
  BU.trialsOf(S).forEach(function(x,i){var d=x.d,c=BU.RC[i],nm=M.itemName("weapon",i+1,k);
    h+="<div class='card' style='border-color:"+(x.st==="open"||x.st==="run"?c:"var(--line)")+";opacity:"+(x.st==="locked"?.6:1)+"'><div class='row' style='align-items:flex-start'><div style='min-width:0'><span class='lab' style='font-size:9px;color:"+c+"'>Prüfung "+(i+1)+" · "+BU.RN[i]+"</span><br><b>"+esc(d.n)+"</b><div class='mut sm'>"+esc(d.d)+"</div></div><b class='disp or'>"+(x.st==="done"?"✓":"+"+d.xp)+"</b></div>";
    h+="<div class='sm mt8' style='color:"+c+"'>Belohnung: "+esc(nm)+"</div>";
    if(x.st==="run"&&pr){h+="<div class='row mt8'><span class='lab' style='font-size:9px'>"+Math.round(pr.prog)+" / "+d.goal+" "+esc(d.unit)+"</span><span class='lab or' style='font-size:9px'>noch "+pr.left+" Tage</span></div>"+bar(pr.p,c)}
    else if(x.st==="open")h+="<button class='btn sm mt8' data-a='chalstart' data-id='"+d.id+"'>Prüfung starten · "+d.days+" Tage Zeit</button>";
    else if(x.st==="locked")h+="<div class='lab mt8' style='font-size:10px'>🔒 "+esc(x.why)+"</div>";
    h+="</div>"});return h}
BU.trialsHtml=trialsHtml;

/* ---------- Eltern-Auswahl ---------- */
var PAR=[[null,"Kein Elternteil"],["vater","Vater"],["mutter","Mutter"],["eltern","Elternteil"]];
function parChips(cover){var cur=cover?(BU.ui.parDraft!==undefined?BU.ui.parDraft:BU.S.set.parent||null):(BU.S.set.parent||null);
  return"<div>"+PAR.map(function(x){var on=cur===x[0];return"<button class='chip "+(on?"on":"")+"' data-a='parset' data-v='"+(x[0]||"")+"' data-cv='"+(cover?1:0)+"'>"+(on?"✓ ":"")+x[1]+"</button>"}).join("")+"</div><p class='mut sm'>Mit Eltern-Option erscheinen zusätzliche Quests (Geduld, Einzelzeit, Abendritual, Wiedergutmachen) und Eltern-Challenges. Du kannst das jederzeit ändern.</p>"}
var oldCover=V.cover;V.cover=function(){var h=oldCover(),m="<h2>Dein Equipment</h2>",i=h.indexOf(m);var add="<h2>Familie</h2>"+parChips(true);return i<0?h:h.slice(0,i)+add+h.slice(i)};
var oldSet=V.einstellungen;V.einstellungen=function(){var h=oldSet(),m="<h2>Pausen-Timer</h2>",i=h.indexOf(m);return i<0?h:h.slice(0,i)+"<h2>Familie</h2>"+parChips(false)+h.slice(i)};
var oldCoverOk=A.coverok;A.coverok=function(el,e){if(BU.ui.parDraft!==undefined){BU.S.set.parent=BU.ui.parDraft;BU.ui.parDraft=undefined}oldCoverOk(el,e)};
A.parset=function(el){var v=el.dataset.v||null;if(el.dataset.cv==="1"){BU.ui.parDraft=v}else{BU.S.set.parent=v;BU.save()}BU.render(true)};

/* ---------- Heute / Profil Einhängen ---------- */
var oldHeute=V.heute;
V.heute=function(){var h=oldHeute(),S=BU.S,now=Date.now(),d=M.todayDone(now),m=M.m();
  var chips=[["alk","🍃","Nüchtern"],["por","🛡️","Reinheit"],["med","🧘","Meditation"],["read","📖","Lesen"],["jour","✍️","Journal"]].filter(function(x){return d[x[0]]!==-1}).map(function(x){var v=d[x[0]];return"<span class='chip static "+(v?"on":"")+"' style='margin:0 6px 6px 0;"+(v?"color:var(--ok)":"")+"'>"+(v?"✓ ":"")+x[1]+" "+x[2]+"</span>"}).join("");
  var card="<div class='card tap' data-a='go' data-r='geist'><div class='row'><span class='lab or'>🧠 Rituale heute</span><span class='or' style='font-size:20px'>›</span></div><div class='mt8'>"+chips+"</div></div>";
  card=pilCard()+card;var i=h.indexOf("<div class='seg'>");return i<0?h+card:h.slice(0,i)+card+h.slice(i)};
var oldProfil=V.profil;
V.profil=function(){var h=oldProfil(),S=BU.S,now=Date.now(),g=M.gs(S,now);
  var extra="<div class='card tap row' data-a='go' data-r='charakter'><div><b>Charakter &amp; Ausrüstung</b><div class='mut sm'>Gearscore "+g+" · Titel und Items</div></div><span class='or' style='font-size:22px'>›</span></div><div class='card tap row' data-a='go' data-r='insights'><div><b>Insights</b><div class='mut sm'>Verlauf, Volumen, Vorher und Nachher</div></div><span class='or' style='font-size:22px'>›</span></div>";
  var mk="<div class='card tap row' data-a='go' data-r='rating'>",i=h.indexOf(mk);h=i<0?h+extra:h.slice(0,i)+extra+h.slice(i);return h.replace("8 Attribute","9 Attribute")};
var oldIns=V.insights;V.insights=function(){return"<div class='row l gap12 mb12'><button class='ico' data-a='go' data-r='profil' aria-label='Zurück'>←</button></div>"+oldIns()};

/* ---------- Sitzungen (Atmung & Timer) ---------- */
var RUN=null,SOSP=["Spüre den Drang im Körper. Wo sitzt er?","Atme langsam aus. Du beobachtest nur.","Der Drang steigt, erreicht einen Gipfel und fällt wieder.","Du musst nichts tun. Warte ab.","Wie fühlt sich der Drang jetzt an? Stärker, schwächer, anders?","Du hast schon einen Teil geschafft.","Er wird schwächer. Bleib dabei.","Gleich ist die Welle vorbei.","Lenke deine Aufmerksamkeit auf etwas Konkretes im Raum.","Gut gemacht."];
function stopRun(){if(RUN&&RUN.iv)clearInterval(RUN.iv);RUN=null}
var oldClose=BU.sheetClose;BU.sheetClose=function(){stopRun();oldClose()};
function runSheet(e,min){var h=sheetHead(esc(e.n))+"<div style='display:flex;flex-direction:column;align-items:center;margin:14px 0'>";
  if(e.k==="breath")h+="<div style='width:200px;height:200px;display:flex;align-items:center;justify-content:center'><div id='bc' style='width:200px;height:200px;border-radius:50%;background:radial-gradient(circle,#e8742a99,#e8742a22);border:2px solid var(--or);transform:scale(.55);transition:transform 1s linear'></div></div>";
  h+="<div id='bl' class='disp' style='font-size:30px;margin-top:14px;text-align:center;min-height:36px'>Bereit?</div><div id='bt' class='num' style='font-size:44px'>"+Math.floor(min)+":"+("0"+Math.round((min%1)*60)).slice(-2)+"</div></div>";
  return h}
function startRun(e,min){var total=min*60,cycle=(e.pat||[]).reduce(function(a,p){return a+p[1]},0),el=null;RUN={e:e,t0:Date.now(),total:total,min:min,ph:-1};
  RUN.iv=setInterval(function(){if(!RUN)return;var s=(Date.now()-RUN.t0)/1000,left=Math.ceil(total-s);if(left<=0){finishRun(true);return}
    var bt=$("#bt"),bl=$("#bl"),bc=$("#bc");if(bt)bt.textContent=Math.floor(left/60)+":"+("0"+left%60).slice(-2);
    if(e.pat){var pos=s%cycle,acc=0,i=0;for(;i<e.pat.length;i++){if(pos<acc+e.pat[i][1])break;acc+=e.pat[i][1]}
      if(i!==RUN.ph){RUN.ph=i;var nm=e.pat[i][0];if(bl)bl.textContent=nm;if(bc){var up=/ein|nach/i.test(nm)&&!/aus/i.test(nm),hold=/halten/i.test(nm),prev=e.pat[(i+e.pat.length-1)%e.pat.length][0];
        var big=hold?/ein|nach/i.test(prev)&&!/aus/i.test(prev):up;bc.style.transition="transform "+(hold?.2:e.pat[i][1])+"s linear";bc.style.transform="scale("+(big?1:.55)+")";BU.buzz(10)}}}
    else if(bl){bl.textContent=SOSP[Math.min(SOSP.length-1,Math.floor(s/60))]}},250);
  var bl=$("#bl");if(bl)bl.textContent=e.pat?e.pat[0][0]:SOSP[0]}
function finishRun(full){if(!RUN)return;var e=RUN.e,s=(Date.now()-RUN.t0)/1000,mins=full?RUN.min:Math.max(1,Math.round(s/60));stopRun();
  var r=M.doEx(e.id,Date.now(),e.med?mins:null);BU.snd("done");BU.sheetClose();
  BU.toast(r.xp?"+"+r.xp+" XP · "+e.n:(e.med&&mins<5?"Für Meditation zählen mindestens 5 Min.":e.n+" erledigt"));post();BU.render(true)}

function writeSheet(id){var e=M.ex(id)||(id==="morgen"?{id:"morgen",n:"Morgen-Absicht",f:["Meine Absicht für heute:","Was wird herausfordernd?","Dafür bin ich bereit:"]}:{id:"frei",n:"Freies Schreiben",f:["Was beschäftigt mich gerade?"]});
  BU.ui.mood=0;var h=sheetHead(esc(e.n));
  if(e.how)h+="<p class='mut sm mb12'>"+esc(e.how)+"</p>";
  e.f.forEach(function(q,i){h+="<div class='lab mt8' style='font-size:10px'>"+esc(q)+"</div><textarea class='t' id='mf"+i+"' style='font:16px var(--body);min-height:"+(e.f.length>1?70:150)+"px' maxlength='1200'></textarea>"});
  h+="<div class='lab mt12' style='font-size:10px'>Stimmung (optional)</div><div class='mt8' id='moods'>"+[1,2,3,4,5].map(function(v){return"<button class='chip' data-a='mood' data-v='"+v+"'>"+["😞","🙁","😐","🙂","😄"][v-1]+"</button>"}).join("")+"</div>";
  h+="<button class='btn mt8' data-a='msave' data-id='"+e.id+"'>Speichern · +20 XP</button><p class='mut sm mt8'>Bleibt auf deinem Gerät. Du kannst Einträge jederzeit löschen.</p>";return h}

/* ---------- Aktionen ---------- */
A.mstart=function(el){var id=el.dataset.i,P=M.PATHS[id];BU.sheet(sheetHead(esc(P.t))+"<p class='mut'>Wie viele Tage machst du das schon (ohne heute)? Gib 0 ein, wenn du heute beginnst. Die bisherigen Tage zählen für Serie und Ausrüstung. XP gibt es nur ab heute, nicht rückwirkend.</p><input id='priordays' type='number' inputmode='numeric' min='0' max='3650' value='0' style='width:100%;margin:8px 0 12px'><button class='btn' data-a='mstartgo' data-i='"+id+"'>Pfad starten</button>")};
A.mstartgo=function(el){var v=document.getElementById("priordays"),n=v?Math.max(0,Math.round(+v.value||0)):0;M.start(el.dataset.i,Date.now(),n);BU.sheetClose();BU.toast(n?"Gestartet bei Tag "+n+". XP zählen ab heute.":"Pfad gestartet. Tag 1 beginnt jetzt.");BU.render(true)};
A.mhold=function(el){var r=M.hold(el.dataset.i);if(r.err){BU.toast(r.err);return}BU.snd("done");BU.toast("+"+r.xp+" XP"+(r.ms?" · Meilenstein "+r.ms+" Tage! +"+r.msxp+" XP":""));post();BU.render(true)};
A.mrel=function(el){var id=el.dataset.i;if(BU.ui.mrel!==id){BU.ui.mrel=id;BU.render(true);return}BU.ui.mrel=null;var r=M.relapse(id);BU.toast("Neuer Start. "+r.was+" Tage bleiben als beste Serie.");BU.render(true)};
A.mmed=function(el){var r=M.addMed(+el.dataset.v);BU.snd("tick");if(r.xp)BU.toast("+"+r.xp+" XP");post();BU.render(true)};
A.mpg=function(el){var r=M.addPages(+el.dataset.v);BU.snd("tick");BU.toast(r.xp?"+"+r.xp+" XP · Tagesziel erreicht":"+"+el.dataset.v+" Seiten");post();BU.render(true)};
A.mwrite=function(el){BU.sheet(writeSheet(el.dataset.id))};
A.mood=function(el){BU.ui.mood=+el.dataset.v;[].forEach.call(document.querySelectorAll("#moods .chip"),function(c,i){c.classList.toggle("on",i+1===BU.ui.mood)})};
A.msave=function(el){var id=el.dataset.id,e=M.ex(id),n=(e?e.f.length:id==="morgen"?3:1),f=[],i;for(i=0;i<n;i++){var t=$("#mf"+i);f.push(t?t.value:"")}
  var r=M.journal(id,f,BU.ui.mood);if(r.err){BU.toast(r.err);return}if(e)M.doEx(id);BU.snd("done");BU.sheetClose();BU.toast(r.xp?"Gespeichert · +"+r.xp+" XP":"Gespeichert");post();BU.render(true)};
A.mdel=function(el){M.delEntry(+el.dataset.t);BU.render(true)};
A.mex=function(el){var id=el.dataset.id,e=M.ex(id);if(!e)return;
  if(e.k==="write"){BU.sheet(writeSheet(id));return}
  stopRun();var h;
  if(e.k==="breath"){h=runSheet(e,e.min)+"<p class='mut sm mb12'>"+esc(e.how)+"</p><button class='btn' data-a='mgo' data-id='"+id+"' data-m='"+e.min+"'>Start</button><details class='card mt12'><summary><b>Warum das wirkt</b></summary><div class='mut sm mt8'>"+esc(e.why)+"</div></details>"}
  else{h=sheetHead(esc(e.n))+"<p class='mut mb12'>"+esc(e.how)+"</p>"+(e.sos?"<button class='btn' data-a='mgo' data-id='"+id+"' data-m='10'>Welle beobachten · 10 Min.</button>":"<div class='row' style='gap:8px'>"+[5,10,20].map(function(m){return"<button class='btn "+(m===10?"":"g ")+"sm' style='flex:1' data-a='mgo' data-id='"+id+"' data-m='"+m+"'>"+m+" Min.</button>"}).join("")+"</div>")
    +"<details class='card mt12'><summary><b>Warum das wirkt</b></summary><div class='mut sm mt8'>"+esc(e.why)+"</div></details>"}
  BU.sheet(h)};
A.mgo=function(el){var e=M.ex(el.dataset.id),min=+el.dataset.m||e.min;BU.sheet(runSheet(e,min)+"<button class='btn g' data-a='mfin'>Fertig</button>");startRun(e,min)};
A.mfin=function(){finishRun(false)};
A.mslot=function(el){BU.sheet(slotSheet(el.dataset.s))};
A.mequip=function(el){var m=M.m();m.eq[M.key(el.dataset.s)]=+el.dataset.t;BU.save();BU.snd("tick");BU.sheet(slotSheet(el.dataset.s));BU.render(true)};
A.mtitle=function(el){M.m().title=el.dataset.t;BU.save();BU.render(true)};
A.mhardstart=function(){var r=M.hardStart();if(r.err){BU.toast(r.err);return}BU.snd("tick");BU.toast("Challenge gestartet. Tag 1 läuft.");BU.render(true)};
A.mhardabort=function(){if(!BU.ui.mhab){BU.ui.mhab=1;BU.toast("Zum Abbrechen nochmal tippen.");return}BU.ui.mhab=0;M.hardAbort();BU.render(true)};
A.mhardinfo=function(){BU.sheet(sheetHead("25 Tage Hard")+"<p class='mut mb12'>Eine eigene, kürzere und flexible Variante im Stil der „Hard“-Challenges. Sie ist keine etablierte Methode, sondern ein Rahmen für Gewohnheiten.</p>"+M.HARD.rules.map(function(r){return"<div class='card' style='padding:10px;margin-bottom:8px'>"+esc(r)+"</div>"}).join("")+"<p class='mut sm'>Bis zu "+M.HARD.free+" Tage dürfen fehlen, danach endet der Versuch. Es gibt keine Strafe: Du behältst alle XP und startest neu. Das Original „75 Hard“ wird von Fachleuten wegen des Alles-oder-nichts-Prinzips kritisiert, deshalb gibt es hier Freitage. Fünf Dinge: Die App erkennt sie aus deinen Aktionen.</p>")};
})();

(function(){var V=BU.views,old=V.season;V.season=function(){var h=old(),m="<h2>Challenges</h2>",i=h.indexOf(m);return i<0?h:h.slice(0,i)+BU.trialsHtml()+h.slice(i)}})();
