/* Build Up – Schritte, Garmin-artige Challenges und Reise */
(function(){
var BU=window.BU,DAY=864e5,HAS=typeof document!=="undefined",esc=function(x){return BU.esc?BU.esc(x):String(x)},fmt=function(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,".")};
BU.stepGoal=function(S){S=S||BU.S;return Math.max(1000,Math.min(30000,+(S.set&&S.set.stepGoal)||8000))};
function st(S){if(!S.steps)S.steps={};if(!S.stepb)S.stepb={};return S.steps}
function dayN(S,t){return st(S)[BU.dk(t)]||0}
BU.stepsToday=function(S,now){return dayN(S||BU.S,now||Date.now())};
function weekSum(S,now){var ws=BU.weekStart(now),n=0,i;for(i=0;i<7;i++)n+=dayN(S,ws+i*DAY);return n}
function weekDays(S,now){var ws=BU.weekStart(now),n=0,g=BU.stepGoal(S),i;for(i=0;i<7;i++)if(dayN(S,ws+i*DAY)>=g)n++;return n}
function monthSum(S,now,goalDays){var p=BU.monthKey(now),n=0,g=BU.stepGoal(S);Object.keys(st(S)).forEach(function(k){if(k.indexOf(p)===0){var v=S.steps[k];n+=goalDays?(v>=g?1:0):v}});return n}
function total(S){var n=0;Object.keys(st(S)).forEach(function(k){n+=S.steps[k]});return n}
function streak(S,now){var g=BU.stepGoal(S),t=now,n=0;if(dayN(S,t)<g)t-=DAY;while(dayN(S,t)>=g&&n<400){n++;t-=DAY}return n}
BU.stepKm=function(n){return n*.75/1000};
var mx=function(S,now){var m=0;Object.keys(st(S)).forEach(function(k){if(S.steps[k]>m)m=S.steps[k]});return m};
BU.STEPCH=[
 {id:"sd10",n:"10.000er",d:"10.000 Schritte an einem Tag.",ic:"👟",xp:60,per:"once",p:function(S,n){return[dayN(S,n),10000]}},
 {id:"sd15",n:"15.000er",d:"15.000 Schritte an einem Tag.",ic:"🥾",xp:120,per:"once",p:function(S,n){return[dayN(S,n),15000]}},
 {id:"sd20",n:"20.000er",d:"20.000 Schritte an einem Tag.",ic:"⛰️",xp:250,per:"once",p:function(S,n){return[dayN(S,n),20000]}},
 {id:"ss3",n:"3-Tage-Serie",d:"Das Schrittziel an 3 Tagen in Folge.",ic:"🔥",xp:50,per:"once",p:function(S,n){return[streak(S,n),3]}},
 {id:"ss7",n:"7-Tage-Serie",d:"Das Schrittziel an 7 Tagen in Folge.",ic:"🔥",xp:150,per:"once",p:function(S,n){return[streak(S,n),7]}},
 {id:"ss14",n:"14-Tage-Serie",d:"Das Schrittziel an 14 Tagen in Folge.",ic:"🔥",xp:300,per:"once",p:function(S,n){return[streak(S,n),14]}},
 {id:"ss30",n:"30-Tage-Serie",d:"Das Schrittziel an 30 Tagen in Folge.",ic:"🔥",xp:800,per:"once",p:function(S,n){return[streak(S,n),30]}},
 {id:"sw56",n:"Marathon-Woche",d:"56.000 Schritte (ca. 42 km) in einer Woche.",ic:"🏅",xp:100,per:"week",p:function(S,n){return[weekSum(S,n),56000]}},
 {id:"sw70",n:"Wochen-Wanderer",d:"70.000 Schritte in einer Woche.",ic:"🥾",xp:150,per:"week",p:function(S,n){return[weekSum(S,n),70000]}},
 {id:"sw100",n:"Wochen-Gipfel",d:"100.000 Schritte in einer Woche.",ic:"🏔️",xp:300,per:"week",p:function(S,n){return[weekSum(S,n),100000]}},
 {id:"sw5d",n:"Fünf von sieben",d:"Das Schrittziel an 5 Tagen einer Woche.",ic:"📅",xp:80,per:"week",p:function(S,n){return[weekDays(S,n),5]}},
 {id:"sm200",n:"200.000 im Monat",d:"200.000 Schritte in einem Monat.",ic:"🗺️",xp:200,per:"month",p:function(S,n){return[monthSum(S,n),200000]}},
 {id:"sm300",n:"300.000 im Monat",d:"300.000 Schritte in einem Monat.",ic:"🗺️",xp:400,per:"month",p:function(S,n){return[monthSum(S,n),300000]}},
 {id:"sm20d",n:"Monats-Disziplin",d:"Das Schrittziel an 20 Tagen eines Monats.",ic:"🎯",xp:300,per:"month",p:function(S,n){return[monthSum(S,n,1),20]}},
 {id:"st100",n:"100.000 gesamt",d:"100.000 Schritte insgesamt.",ic:"🌍",xp:100,per:"once",p:function(S){return[total(S),1e5]}},
 {id:"st500",n:"500.000 gesamt",d:"500.000 Schritte insgesamt.",ic:"🌍",xp:300,per:"once",p:function(S){return[total(S),5e5]}},
 {id:"st1m",n:"Eine Million",d:"1.000.000 Schritte insgesamt.",ic:"🌍",xp:1000,per:"once",p:function(S){return[total(S),1e6]}}
];
BU.JOURNEY=[["Wien → Salzburg",300],["Wien → Venedig",590],["Wien → Rom",1130],["Wien → Paris",1250],["Wien → Lissabon",3000]];
BU.JOURNEY.forEach(function(j,i){BU.STEPCH.push({id:"sj"+i,n:j[0],d:"Wandere auf deiner Reise "+j[0]+" (ca. "+fmt(j[1])+" km).",ic:"🧭",xp:150+i*150,per:"once",p:function(S){return[Math.min(j[1],Math.round(BU.stepKm(total(S)))),j[1]]}})});
function pkey(c,now){return c.per==="week"?c.id+":"+BU.dk(BU.weekStart(now)):c.per==="month"?c.id+":"+BU.monthKey(now):c.id}
BU.stepCheck=function(now){var S=BU.S;now=now||Date.now();st(S);var any=0;
  BU.STEPCH.forEach(function(c){var k=pkey(c,now),p=c.p(S,now);if(!S.stepb[k]&&p[0]>=p[1]){S.stepb[k]=now;any++;BU.addXp(BU.scaleXp(c.xp),now,true);if(BU.toast)try{BU.toast(c.ic+" "+c.n+" geschafft: +"+BU.scaleXp(c.xp)+" XP")}catch(e){}}});
  if(any){BU.save();BU.checkAch(now)}return any};
BU.stepsSet=function(n,now){var S=BU.S;now=now||Date.now();n=Math.round(+n);if(!(n>=0&&n<=100000))return{err:"Bitte eine Zahl zwischen 0 und 100.000 eingeben."};
  var d=BU.dk(now),old=st(S)[d]||0;S.steps[d]=n;
  var bonus=0;if(n>old){var add=Math.max(0,Math.min(n,12000)-Math.min(old,12000));if(add>0){var pc=BU._cat;BU._cat="natur";try{bonus=BU.bossHit(Math.round(add/1000*8),now)||0}finally{BU._cat=pc}}}
  if(n>=BU.stepGoal(S)&&BU.doQuest){var q=S.q[d]||{};if(q.steps!=="done")BU.doQuest("steps","done",now)}
  BU.save();BU.stepCheck(now);BU.checkAch(now);return{ok:1,bonus:bonus}};
/* Erfolge */
BU.STEPCH.forEach(function(c){BU.ACH.push({id:c.id,n:c.n,d:c.d,cat:"steps",icon:c.ic,f:function(s){var b=s.sb||{};return Object.keys(b).some(function(k){return k===c.id||k.indexOf(c.id+":")===0})}})});
var oS=BU.stats;BU.stats=function(S,now){var r=oS.apply(this,arguments);r.sb=S.stepb||{};return r};
if(!HAS||!BU.views)return;
var V=BU.views,A=BU.act;
function bar(a,b){var p=Math.max(0,Math.min(100,Math.round(a/b*100)));return"<div class='hpbar' style='height:10px;border-width:1px'><i style='width:"+p+"%;background:linear-gradient(#e8742a,#b8531a)'></i></div>"}
V.schritte=function(){var S=BU.S,now=Date.now(),g=BU.stepGoal(S),t=dayN(S,now),h="<div class='row l gap12 mb12'><button class='ico' data-a='go' data-r='heute' aria-label='Zurück'>←</button><h1>Schritte</h1></div>";
  h+="<div class='card'><div class='lab'>Heute</div><div class='disp' style='font-size:54px;line-height:1'>"+fmt(t)+"</div><div class='mut sm mb12'>Ziel "+fmt(g)+" · "+BU.stepKm(t).toFixed(1).replace(".",",")+" km</div>"+bar(t,g)
   +"<div class='mt12' style='display:grid;grid-template-columns:1fr auto;gap:10px'><input id='st_n' type='number' inputmode='numeric' placeholder='Schritte heute (gesamt)' value='"+(t||"")+"' style='width:100%;min-width:0;box-sizing:border-box;padding:12px;background:#141210;border:1.5px solid var(--line);border-radius:10px;color:var(--cream);font:700 16px var(--mono)'><button class='btn' data-a='stepsave'>Speichern</button></div><div class='row gap12 mt8' style='display:flex'><button class='mini' data-a='stepadd' data-n='1000'>+1.000</button><button class='mini' data-a='stepadd' data-n='2500'>+2.500</button><button class='mini' data-a='stepadd' data-n='5000'>+5.000</button></div>"
   +"<div class='mut sm mt8'>Trage den Stand aus Health, Garmin oder deinem Schrittzähler ein. Webapps können Apple Health nicht automatisch lesen. Mit erreichtem Ziel wird die Tages-Quest „8.000 Schritte“ erledigt, und jeder Schritt macht Natur-Schaden am Raid-Boss.</div></div>";
  var ws=BU.weekStart(now),days=["Mo","Di","Mi","Do","Fr","Sa","So"],mxv=g,i;for(i=0;i<7;i++)mxv=Math.max(mxv,dayN(S,ws+i*DAY));
  h+="<div class='card'><div class='lab'>Diese Woche · "+fmt(weekSum(S,now))+"</div><div class='bars'>";for(i=0;i<7;i++){var v=dayN(S,ws+i*DAY);h+="<div class='b'><i style='height:"+Math.max(2,Math.round(v/mxv*100))+"%;"+(v>=g?"":"opacity:.45")+"'></i><span class='lab' style='font-size:9px'>"+days[i]+"</span></div>"}
  h+="</div><div class='mut sm mt8'>Serie: "+streak(S,now)+" Tage über dem Ziel</div></div>";
  h+="<div class='card'><div class='row' style='margin-bottom:6px'><span class='lab'>Tagesziel</span><span class='row gap12' style='display:flex'><button class='mini' data-a='stepgoal' data-n='-1000'>−</button><b class='mono'>"+fmt(g)+"</b><button class='mini' data-a='stepgoal' data-n='1000'>+</button></span></div></div>";
  var tot=total(S),km=BU.stepKm(tot),nx=BU.JOURNEY.filter(function(j){return km<j[1]})[0];
  h+="<div class='card'><div class='lab'>🧭 Deine Reise</div><div class='sm mt8'><b>"+fmt(Math.round(km))+" km</b> gewandert ("+fmt(tot)+" Schritte)"+(nx?"<br>Nächstes Ziel: <b class='or'>"+esc(nx[0])+"</b> · noch "+fmt(Math.max(0,Math.round(nx[1]-km)))+" km":"<br><b class='or'>Alle Etappen geschafft!</b>")+"</div>"+(nx?"<div class='mt8'>"+bar(km,nx[1])+"</div>":"")+"</div>";
  h+="<h2>Challenges</h2>";
  [["Heute und Serien",["once"],/^s[ds]/],["Wochen",["week"],/./],["Monate",["month"],/./],["Gesamt und Reise",["once"],/^s[tj]/]].forEach(function(grp){
    h+="<div class='lab mt12 mb12'>"+grp[0]+"</div>";
    BU.STEPCH.filter(function(c){return grp[1].indexOf(c.per)>=0&&(grp[1][0]!=="once"||grp[2].test(c.id))}).forEach(function(c){var p=c.p(S,now),k=pkey(c,now),done=!!S.stepb[k],ever=Object.keys(S.stepb).some(function(x){return x===c.id||x.indexOf(c.id+":")===0});
      h+="<div class='card' style='padding:10px 12px'><div class='row'><div><b>"+c.ic+" "+esc(c.n)+"</b><div class='mut sm'>"+esc(c.d)+"</div></div><b class='or mono sm'>+"+fmt(BU.scaleXp(c.xp))+" XP</b></div><div class='mt8'>"+bar(p[0],p[1])+"</div><div class='row mt8'><span class='mono sm mut'>"+fmt(Math.min(p[0],p[1]))+" / "+fmt(p[1])+"</span><span class='sm "+(done?"ok":"mut")+"'>"+(done?"✅ geschafft"+(c.per!=="once"?" ("+(c.per==="week"?"diese Woche":"dieser Monat")+")":""):(ever&&c.per!=="once"?"schon mal geschafft":""))+"</span></div></div>"});
  });
  return h+"<div class='mut sm' style='margin-right:5px'>Wochen- und Monats-Challenges kannst du jede Woche und jeden Monat neu verdienen. Die XP gehen aufs Level, nicht auf die Season.</div>"};
function val(){var e=document.getElementById("st_n");return e?e.value:""}
A.stepsave=function(){var r=BU.stepsSet(val());if(r.err)BU.toast(r.err);else BU.toast("Gespeichert"+(r.bonus?" · "+r.bonus+" Schaden am Boss":""));BU.render(true)};
A.stepadd=function(el){var r=BU.stepsSet(BU.stepsToday()+(+el.dataset.n||0));if(r.err)BU.toast(r.err);BU.render(true)};
A.stepgoal=function(el){var S=BU.S;S.set.stepGoal=Math.max(3000,Math.min(30000,BU.stepGoal(S)+(+el.dataset.n||0)));BU.save();BU.render(true)};
var oH=V.heute;V.heute=function(){var h=oH(),S=BU.S;if(!S.build)return h;var g=BU.stepGoal(S),t=dayN(S,Date.now());
  var c="<div class='card tap' data-a='go' data-r='schritte'><div class='row'><div><div class='lab or'>👟 SCHRITTE</div><b class='disp' style='font-size:26px'>"+fmt(t)+"</b> <span class='mut sm'>/ "+fmt(g)+"</span></div><span class='or' style='font-size:22px'>›</span></div><div class='mt8'>"+bar(t,g)+"</div></div>";
  var i=h.indexOf("Vier Säulen");if(i>=0)i=h.lastIndexOf("<div class='card",i);return i<0?h+c:h.slice(0,i)+c+h.slice(i)};
})();
