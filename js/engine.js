/* Build Up – Engine: Zustand, Speicher, XP, Level, Progression, Recovery, Erfolge */
(function(){
var BU=window.BU,DAY=864e5,EX=BU.EX;
function p2(n){return n<10?"0"+n:""+n}
BU.now=function(){return Date.now()};
BU.dk=function(t){var d=new Date(t);return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate())};
BU.parseDk=function(k){var a=k.split("-");return new Date(+a[0],+a[1]-1,+a[2]).getTime()};
BU.addDays=function(t,n){var d=new Date(t);d.setDate(d.getDate()+n);return d.getTime()};
BU.dayStart=function(t){var d=new Date(t);d.setHours(0,0,0,0);return d.getTime()};
BU.weekStart=function(t){var d=new Date(t);d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getTime()};
BU.monthKey=function(t){var d=new Date(t);return d.getFullYear()+"-"+p2(d.getMonth()+1)};
BU.fx=BU.fx||{push:function(){}};

/* ---------- Zustand ---------- */
BU.fresh=function(){
  var s={v:2,build:null,created:null,xp:0,attrs:{},attrDay:{},xpDay:{},eq:{},log:[],recs:[],q:{},checkin:{},prog:{},best:{},ach:{},prs:0,deloads:0,
    season:{key:null,xp:0},seasons:[],dq:{},wq:{},wqc:{},dqb:{},rewards:{},fav:[],cal:{},tests:{},titles:{},feats:{},addons:{},unl:{w:[],c:[],t:[]},chal:null,chalDone:[],boost:null,mind:null,frame:null,bg:"nacht",set:{sound:true,rest:null},cur:null,sug:{},saved:0};
  BU.ATTRS.forEach(function(a){s.attrs[a]=0});BU.EQ.forEach(function(e){s.eq[e]=true});return s;
};
function normalize(o){
  var f=BU.fresh();var s=Object.assign(f,o||{});
  s.attrs=Object.assign(f.attrs,o&&o.attrs);s.eq=Object.assign(f.eq,o&&o.eq);s.set=Object.assign(f.set,o&&o.set);
  s.season=(o&&o.season)||f.season;
  ["attrDay","xpDay","q","checkin","prog","best","ach","sug","dq","wq","wqc","dqb","rewards"].forEach(function(k){if(!s[k]||typeof s[k]!=="object")s[k]={}});
  if(!s.addons||typeof s.addons!=="object")s.addons={};if(!s.titles||typeof s.titles!=="object")s.titles={};if(!s.feats||typeof s.feats!=="object")s.feats={};
  if(!Array.isArray(s.fav))s.fav=[];if(!s.cal||typeof s.cal!=="object")s.cal={};if(!s.tests||typeof s.tests!=="object")s.tests={};
  s.unl=Object.assign({w:[],c:[],t:[]},s.unl);["w","c","t"].forEach(function(k){if(!Array.isArray(s.unl[k]))s.unl[k]=[]});
  ["log","recs","seasons","chalDone"].forEach(function(k){if(!Array.isArray(s[k]))s[k]=[]});
  return s;
}
BU.normalize=normalize;
BU.S=BU.fresh();

/* ---------- Speicher: IndexedDB + localStorage ---------- */
var KEY="buildup2";
function idb(){return new Promise(function(res,rej){
  try{var r=indexedDB.open("buildup",1),to=setTimeout(function(){rej(new Error("timeout"))},1500);
    r.onupgradeneeded=function(){r.result.createObjectStore("kv")};
    r.onsuccess=function(){clearTimeout(to);res(r.result)};r.onerror=function(){clearTimeout(to);rej(r.error)};r.onblocked=function(){rej(new Error("blocked"))};
  }catch(e){rej(e)}})}
function idbGet(){return idb().then(function(db){return new Promise(function(res,rej){var q=db.transaction("kv").objectStore("kv").get("state");q.onsuccess=function(){res(q.result)};q.onerror=function(){rej(q.error)}})})}
function idbSet(v){return idb().then(function(db){return new Promise(function(res,rej){var t=db.transaction("kv","readwrite");t.objectStore("kv").put(v,"state");t.oncomplete=res;t.onerror=function(){rej(t.error)}})})}
var timer=null;
BU.flush=function(){clearTimeout(timer);timer=null;var S=BU.S;S.saved=Date.now();var js=null;
  try{js=JSON.stringify(S)}catch(e){return}
  try{localStorage.setItem(KEY,js)}catch(e){}
  try{idbSet(JSON.parse(js)).catch(function(){})}catch(e){}};
BU.save=function(){if(timer)return;timer=setTimeout(BU.flush,250)};

function migrate(old){
  var s=BU.fresh();if(!old||typeof old!=="object")return null;
  s.build=BU.BUILDS[old.build]?old.build:null;s.xp=+old.xp||0;
  BU.ATTRS.forEach(function(a){s.attrs[a]=(old.st&&+old.st[a])||0});
  if(old.eq)BU.EQ.forEach(function(e){if(old.eq[e]===false)s.eq[e]=false});
  (old.log||[]).forEach(function(l,i){var t=+new Date(l.d)||Date.now();
    if(l.rec)s.recs.push({t:t,type:"übernommen",xp:l.xp||0});
    else s.log.push({id:"m"+i,t:t,kind:l.k||"kraft",build:l.b||s.build,dayId:null,dayIdx:null,name:"Training (übernommen)",art:"krieger",dur:0,sets:l.sets||0,vol:0,xp:l.xp||0,prs:0,ex:[],mig:1})});
  var byName={};Object.keys(EX).forEach(function(k){byName[EX[k].n]=k});
  Object.keys(old.kg||{}).forEach(function(n){var id=byName[n];var v=parseFloat(old.kg[n]);if(id&&v>0)s.prog[id]={kg:v}});
  var first=s.log.concat(s.recs).reduce(function(m,x){return Math.min(m,x.t)},Date.now());
  s.created=first;s.migrated=true;return s;
}
BU.load=function(){
  var a=null,b=null;
  try{var raw=localStorage.getItem(KEY);if(raw)a=JSON.parse(raw)}catch(e){}
  return idbGet().catch(function(){return null}).then(function(r){
    b=r;var s=(a&&b)?((b.saved||0)>(a.saved||0)?b:a):(a||b);
    if(!s){try{var o=localStorage.getItem("buildup");if(o)s=migrate(JSON.parse(o))}catch(e){}}
    BU.S=normalize(s);
    try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
    BU.rollSeason(Date.now());
    return BU.S;
  });
};
BU.exportData=function(){return JSON.stringify(BU.S)};
BU.importData=function(txt){var o=JSON.parse(txt);if(!o||typeof o!=="object"||typeof o.xp!=="number"||!Array.isArray(o.log))throw new Error("kein Backup");
  BU.S=normalize(o);BU.S.cur=null;BU.rollSeason(Date.now());BU.flush();return true};
BU.reset=function(){BU.S=BU.fresh();BU.flush()};

/* ---------- Level, Rang, Season ---------- */
/* WoW-artige Kurve: xp(L) = 80 * (L-1)^2.2. Level 2 nach dem ersten Training, Level 10 nach ca. 5 Wochen, Level 20 nach ca. 7 Monaten */
BU.xpAt=function(L){return L<=1?0:Math.round(80*Math.pow(L-1,2.1)*Math.pow(1.01,Math.max(0,L-2)))};
BU.lv=function(x){x=Math.max(0,x);var L=1+Math.floor(Math.pow(x/80,1/2.2));while(BU.xpAt(L+1)<=x)L++;while(L>1&&BU.xpAt(L)>x)L--;return L};
BU.lvInfo=function(x){var L=BU.lv(x),lo=BU.xpAt(L),hi=BU.xpAt(L+1);return{L:L,lo:lo,hi:hi,p:(x-lo)/(hi-lo),to:hi-x}};
BU.rank=function(L){return BU.RANKS[Math.min(9,Math.floor((L-1)/4))]};
BU.nextRankLevel=function(L){return(Math.floor((L-1)/4)+1)*4+1};
BU.tier=function(xp){var t=0;BU.SEASON_TIERS.forEach(function(x,i){if(xp>=x[1])t=i});return t};
BU.rollSeason=function(now){var S=BU.S,k=BU.monthKey(now);
  if(S.season.key!==k){if(S.season.key)S.seasons.push({key:S.season.key,xp:S.season.xp,tier:BU.tier(S.season.xp)});S.season={key:k,xp:0}}};
BU.bestTier=function(S){var t=BU.tier(S.season.xp);S.seasons.forEach(function(x){if(x.tier>t)t=x.tier});return t};
BU.xpScale=function(S){return Math.min(2.5,1+.03*(BU.lv(S.xp)-1))};
BU.scaleXp=function(n,S){return Math.round(n*BU.xpScale(S||BU.S)/5)*5};
BU.addXpL=function(total,base,now){BU.addXp(base,now);if(total>base)BU.addXp(total-base,now,true)};
BU.addXp=function(n,now,noSeason){var S=BU.S;now=now||Date.now();BU.rollSeason(now);
  var oL=BU.lv(S.xp),oT=BU.tier(S.season.xp);
  S.xp=Math.max(0,S.xp+n);if(!noSeason)S.season.xp=Math.max(0,S.season.xp+n);var d=BU.dk(now);S.xpDay[d]=Math.max(0,(S.xpDay[d]||0)+n);
  var nL=BU.lv(S.xp);for(var l=oL+1;l<=nL;l++)BU.fx.push({t:"level",L:l,rank:(l-1)%4===0});
  var nT=BU.tier(S.season.xp);if(nT>oT&&n>0)BU.fx.push({t:"season",tier:nT});
  BU.save();
};
BU.weekNum=function(S,now){var c=S.created||now;return Math.round((BU.weekStart(now)-BU.weekStart(c))/(7*DAY))+1};
BU.isDeload=function(S,now){var w=BU.weekNum(S,now);return w>0&&w%4===0};
BU.dayNum=function(S,now){var c=S.created||now;return Math.round((BU.dayStart(now)-BU.dayStart(c))/DAY)+1};

/* ---------- Plan ---------- */
BU.has=function(eq){var S=BU.S;return eq.every(function(e){return S.eq[e]!==false})};
BU.resolve=function(id){var e=EX[id],n=0;while(e&&!BU.has(e.eq)&&e.alt&&n++<8)e=EX[e.alt];return e};
BU.days=function(){return BU.DAYS[BU.S.build]||[]};
BU.nextDay=function(S){var ds=BU.DAYS[S.build]||[];for(var i=S.log.length-1;i>=0;i--){var l=S.log[i];if(l.build===S.build&&typeof l.dayIdx==="number")return(l.dayIdx+1)%ds.length}return 0};
BU.dayStats=function(day){var sets=0;day.ex.forEach(function(x){sets+=x[1]});
  if(day.k==="ausdauer"){var m=0;day.ex.forEach(function(x){var e=EX[x[0]];m+=e.c==="int"?10+x[1]*7+5:x[3]});return{ex:day.ex.length,sets:sets,min:Math.round(m)}}
  return{ex:day.ex.length,sets:sets,min:Math.round(sets*3)}};
function restFor(e){return BU.REST[e.id]||(e.u==="core"||e.tm?60:90)}
function stepFor(e){return e.st||(e.u==="lower"?5:2.5)}
BU.planSession=function(day,idx,now){var S=BU.S,dl=BU.isDeload(S,now),c={id:"s"+now,t0:now,kind:day.k,build:S.build,dayId:day.id,dayIdx:idx,name:day.n,art:day.art,note:day.note,deload:dl,ex:[],xp:0};
  day.ex.forEach(function(x){var orig=EX[x[0]],e=BU.resolve(x[0]);if(!e)return;var p=S.prog[e.id]||{},lo=x[2],hi=x[3]+(p.bonusHi||0),n=x[1],sets=[],i;
    var row={x:e.id,n:e.n,orig:e.id!==orig.id?orig.n:null,lo:lo,hi:hi,rest:restFor(e),step:stepFor(e),c:e.c||null,bw:!!e.bw,tm:!!e.tm,m:!!e.m,bonus:false,pr:false,prSet:-1,sets:sets};
    if(e.c==="z2"){var tg=Math.max(lo,Math.min(x[3],p.min||lo));row.lo=tg;row.hi=x[3];sets.push({kg:"",reps:tg,rir:"",hr:"",done:false})}
    else if(e.c==="int"){for(i=0;i<4;i++)sets.push({kg:"",reps:4,rir:"",hr:"",done:false});row.lo=4;row.hi=4}
    else{if(dl)n=Math.max(2,Math.round(n*.6));
      for(i=0;i<n;i++)sets.push({kg:p.kg!=null?p.kg:"",reps:(p.last&&p.last[i])||lo,rir:2,done:false})}
    if(BU.applyCal)BU.applyCal(S,row,e,x);c.ex.push(row)});
  if(day.feat&&BU.featPlan)BU.featPlan(c,day);
  if(day.test){c.test=true;c.testId=day.id;c.ex.forEach(function(r){r.src=false;r.tg=null;r.testRow=BU.testHint?BU.testHint(r):"Einstufung"})}
  return c};
BU.startDay=function(day,idx,now){var S=BU.S;now=now||Date.now();BU.rollSeason(now);if(!S.created)S.created=now;S.cur=BU.planSession(day,idx,now);BU.save();return S.cur};
BU.startCustom=function(now){var S=BU.S;now=now||Date.now();if(!S.created)S.created=now;S.cur={id:"s"+now,t0:now,kind:"kraft",build:S.build,dayId:null,dayIdx:null,name:"Freies Training",art:"night",note:"Füge Übungen hinzu und hake deine Sätze ab.",deload:false,ex:[],xp:0,custom:true};BU.save();return S.cur};
BU.addExercise=function(id,name){var S=BU.S,c=S.cur;if(!c)return;var e=id?BU.resolve(id):null,p=e?(S.prog[e.id]||{}):{};
  var row=e?{x:e.id,n:e.n,orig:null,lo:8,hi:12,rest:restFor(e),step:stepFor(e),c:e.c||null,bw:!!e.bw,tm:!!e.tm,m:!!e.m,bonus:false,pr:false,prSet:-1,sets:[]}
    :{x:"c:"+name,n:name,orig:null,lo:8,hi:12,rest:90,step:2.5,c:null,bw:false,tm:false,m:false,bonus:false,pr:false,prSet:-1,sets:[]};
  if(e&&e.c==="z2"){row.lo=40;row.hi=60;row.sets.push({kg:"",reps:p.min||40,rir:"",hr:"",done:false})}
  else if(e&&e.c==="int"){row.lo=4;row.hi=4;for(var i=0;i<4;i++)row.sets.push({kg:"",reps:4,rir:"",hr:"",done:false})}
  else for(var j=0;j<3;j++)row.sets.push({kg:p.kg!=null?p.kg:"",reps:(p.last&&p.last[j])||(e&&e.tm?30:8),rir:2,done:false});
  if(e&&e.tm){row.lo=20;row.hi=60}if(e&&e.m){row.lo=20;row.hi=40}
  if(e&&(e.c==="int"||e.c==="z2"))c.kind="ausdauer";
  c.ex.push(row);BU.save();return row};
BU.addSet=function(i){var c=BU.S.cur,e=c&&c.ex[i];if(!e)return;var l=e.sets[e.sets.length-1]||{kg:"",reps:e.lo,rir:2,hr:""};e.sets.push({kg:l.kg,reps:l.reps,rir:l.rir,hr:"",done:false});e.bonus=false;BU.save()};
BU.removeSet=function(i){var c=BU.S.cur,e=c&&c.ex[i];if(!e||e.sets.length<=1)return;var s=e.sets[e.sets.length-1];if(s.done)return;e.sets.pop();BU.save()};
BU.cancel=function(){var c=BU.S.cur;if(!c)return;var back=0;c.ex.forEach(function(e){e.sets.forEach(function(s){if(s.done)back+=s.xp||0});if(e.bonus)back+=10;if(e.pr)back+=50});
  if(back)BU.addXp(-back);BU.S.cur=null;BU.save()};

function metric(e,kg,reps){kg=+kg||0;reps=+reps||0;if(e.tm)return reps;if(kg>0)return kg*(1+reps/30);return reps}
BU.metric=metric;
/* Satz abhaken / zurücknehmen. vals: {kg,reps,rir,hr} aus dem Formular */
BU.toggleSet=function(i,j,vals,now){var S=BU.S,c=S.cur,e=c.ex[i],st=e.sets[j],tot=0,res={xp:0,pr:false,bonus:false};now=now||Date.now();
  if(vals){["kg","reps","rir","hr"].forEach(function(k){if(vals[k]!==undefined)st[k]=vals[k]})}
  if(!st.done){
    var reps=+st.reps;if(!(reps>0))return{err:e.c?"Minuten eintragen":(e.tm?"Sekunden eintragen":"Wiederholungen eintragen")};
    st.done=true;st.t=now;
    st.xp=e.c==="z2"?Math.max(6,Math.round(reps/5)*6):e.c==="int"?25:15;tot+=st.xp;
    if(!e.c){var prior=S.best[e.x],ed=EX[e.x]||{tm:e.tm},v=metric(e,st.kg,st.reps),ref=prior?prior.v:Infinity;
      e.sets.forEach(function(s,k){if(k!==j&&s.done)ref=Math.max(ref===Infinity?0:ref,metric(e,s.kg,s.reps))});
      if(prior&&!e.pr&&v>ref+.001){e.pr=true;e.prSet=j;tot+=50;res.pr=true;BU.fx.push({t:"pr",name:e.n,kg:+st.kg||0,reps:+st.reps,tm:e.tm})}}
    if(!e.bonus&&e.sets.every(function(s){return s.done})){e.bonus=true;tot+=10;res.bonus=true}
  }else{
    st.done=false;tot-=st.xp||15;st.xp=0;
    if(e.bonus){e.bonus=false;tot-=10}
    if(e.pr&&e.prSet===j){e.pr=false;e.prSet=-1;tot-=50}
  }
  c.xp+=tot;res.xp=tot;BU.addXp(tot,now);return res};

function gainsFor(c){var S=BU.S,g={},w=(BU.BUILDS[c.build]||{}).w||{},add=function(a,v){if(a&&v)g[a]=(g[a]||0)+v};
  c.ex.forEach(function(e){var n=e.sets.filter(function(s){return s.done}).length;if(!n)return;var d=EX[e.x]||{a:"Stärke",b:"Kraftausdauer"};
    if(e.c==="z2"){var m=e.sets.reduce(function(a,s){return a+(s.done?+s.reps||0:0)},0);add(d.a,Math.round(m/5)*2);add(d.b,Math.round(m/10))}
    else if(e.c==="int"){add(d.a,n*4);add(d.b,n*2)}
    else{add(d.a,n*2);add(d.b,n)}});
  Object.keys(g).forEach(function(a){g[a]=Math.round(g[a]*(w[a]||1)*2)/2});
  g["Disziplin"]=(g["Disziplin"]||0)+3;return g}
function applyGains(g,now){var S=BU.S,d=BU.dk(now);S.attrDay[d]=S.attrDay[d]||{};Object.keys(g).forEach(function(a){S.attrs[a]=(S.attrs[a]||0)+g[a];S.attrDay[d][a]=(S.attrDay[d][a]||0)+g[a]})}
BU.applyGains=applyGains;

function progress(S,e){/* Doppelte Progression */
  var d=EX[e.x];if(!d||e.c==="int")return;var done=e.sets.filter(function(s){return s.done});if(!done.length)return;
  var p=S.prog[e.x]=S.prog[e.x]||{};
  if(e.c==="z2"){var m=done.reduce(function(a,s){return a+(+s.reps||0)},0);if(m>=e.lo)p.min=Math.min(e.hi,m+5);return}
  var kg0=+done[0].kg||0,allHi=done.every(function(s){return +s.reps>=e.hi&&(s.rir===""||+s.rir>=2)}),anyLow=done.some(function(s){return +s.reps<e.lo}),full=done.length>=e.sets.length;
  p.last=e.sets.map(function(s){return +s.reps||e.lo});
  if(kg0>0||!e.bw){
    var veryEasy=allHi&&done.every(function(s){return s.rir!==""&&+s.rir>=4});
    if(allHi&&full&&!(S.cur&&S.cur.deload)){var nx=kg0+e.step*(veryEasy?2:1),tg=BU.calTarget?BU.calTarget(S,e):null;
      if(tg&&tg>nx)nx=Math.min(tg,Math.round(kg0*1.1/e.step)*e.step);/* Lastsprung nach geschätzter Maximalkraft, höchstens +10 % */
      p.kg=Math.round(nx*100)/100;p.last=null;p.fail=0;p.up=true}
    else if(anyLow){p.fail=(p.fail||0)+1;p.kg=kg0;p.up=false;if(p.fail>=2&&kg0>0){p.kg=Math.max(0,Math.round(kg0*.9/e.step)*e.step);p.fail=0;p.last=null}}
    else{p.kg=kg0;p.up=false}
  }else{
    if(allHi&&full&&!(S.cur&&S.cur.deload)){p.bonusHi=(p.bonusHi||0)+(e.tm?10:2);p.last=null;p.up=true}else p.up=false;
  }
}
BU.finish=function(now){var S=BU.S,c=S.cur;now=now||Date.now();if(!c)return null;
  var doneSets=0,vol=0,prs=[];c.ex.forEach(function(e){e.sets.forEach(function(s){if(s.done){doneSets++;if(!e.c&&!e.tm&&+s.kg>0)vol+=(+s.kg)*(+s.reps||0)}});if(e.pr)prs.push(e.n)});
  if(!doneSets)return{err:"Hake mindestens einen Satz ab."};
  var bonus=c.test?80:c.kind==="ausdauer"?40:(c.custom?40:50);BU.addXp(bonus,now);c.xp+=bonus;
  var boost=0;if(S.boost&&S.boost.n>0){boost=Math.round(c.xp*S.boost.pct);BU.addXp(boost,now);c.xp+=boost;S.boost.n--;if(S.boost.n<=0)S.boost=null}
  var dur=Math.max(1,Math.min(240,Math.round((now-c.t0)/60000)));
  var g=gainsFor(c);applyGains(g,now);
  c.ex.forEach(function(e){var best=null;e.sets.forEach(function(s){if(!s.done||e.c)return;var v=metric(e,s.kg,s.reps);if(!best||v>best.v)best={v:v,kg:+s.kg||0,reps:+s.reps}});
    if(best){var pr=S.best[e.x];if(!pr||best.v>pr.v)S.best[e.x]={v:best.v,kg:best.kg,reps:best.reps,t:now}}
    if(BU.calUpdate)BU.calUpdate(S,e,best,now,!!c.test);
    if(!c.test&&!c.feat)progress(S,e)});
  S.prs+=prs.length;if(c.deload)S.deloads++;
  var entry={id:c.id,t:now,kind:c.kind,build:c.build,dayId:c.dayId,dayIdx:c.dayIdx,name:c.name,art:c.art,dur:dur,sets:doneSets,vol:Math.round(vol),xp:c.xp,boost:boost,prs:prs.length,deload:!!c.deload,test:c.testId||null,an:(c.ex.map(function(e){return e.an?{x:e.x,n:e.n,e1:e.an.e1,prev:e.an.prev,next:(S.prog[e.x]||{}).kg,R:e.an.R,Rprev:e.an.Rprev}:null}).filter(Boolean)),
    ex:c.ex.map(function(e){return{x:e.x,n:e.n,c:e.c,s:e.sets.filter(function(s){return s.done}).map(function(s){return[+s.kg||0,+s.reps||0,s.rir===""?null:+s.rir,s.hr===""?null:+s.hr]})}}).filter(function(e){return e.s.length})};
  if(c.test)S.tests[c.testId]=now;
  if(c.feat&&BU.featEval)entry.feat=BU.featEval(c,now);
  S.log.push(entry);S.cur=null;BU.save();
  var newAch=BU.checkAch(now);
  return{entry:entry,gains:g,prs:prs,newAch:newAch,xp:c.xp,feat:entry.feat||null}};

/* Regeneration & Ruhetag */
BU.doRec=function(type,now){var S=BU.S;now=now||Date.now();var td=BU.dk(now);
  if(S.recs.some(function(r){return BU.dk(r.t)===td&&r.type!=="rest"&&type!=="rest"})&&type!=="rest")return{err:"Heute schon erledigt."};
  if(type==="rest"&&S.recs.some(function(r){return BU.dk(r.t)===td&&r.type==="rest"}))return{err:"Ruhetag ist schon eingetragen."};
  var adv=BU.advice(S,now),xp=type==="rest"?30:(adv.s==="rest"||adv.s==="rec"?60:40);
  S.recs.push({t:now,type:type,xp:xp});
  if(type!=="rest"){applyGains({"Erholung":3,"Mobilität":2,"Disziplin":2},now)}else applyGains({"Erholung":4,"Disziplin":1},now);
  BU.addXp(xp,now);BU.save();return{xp:xp,ach:BU.checkAch(now)}};
BU.doQuest=function(id,st,now){var S=BU.S;now=now||Date.now();var td=BU.dk(now);S.q[td]=S.q[td]||{};
  if(S.q[td][id]===st)return{};
  var q=BU.QUESTS.filter(function(x){return x[0]===id})[0],xp=0;
  if(st==="done"&&S.q[td][id]!=="done"&&q){xp=q[3];if(BU.DQA&&BU.DQA[id])applyGains(BU.DQA[id],now)}
  S.q[td][id]=st;if(xp)BU.addXp(xp,now);BU.save();return{xp:xp,ach:BU.checkAch(now)}};
BU.checkinDone=function(c){return !!(c&&c.sleep&&c.energy&&c.sore)};
BU.doCheckin=function(v,now){var S=BU.S;now=now||Date.now();var td=BU.dk(now),was=BU.checkinDone(S.checkin[td]);S.checkin[td]=v;
  var first=!was&&BU.checkinDone(v);if(first){BU.addXp(10,now);applyGains({"Disziplin":1},now)}BU.save();return{first:first,ach:BU.checkAch(now)}};

/* Status der Quests an einem Tag */
BU.qStatus=function(S,id,day){
  if(id==="checkin"){var c=S.checkin[day];return BU.checkinDone(c)?"done":((S.q[day]||{}).checkin==="skip"?"skip":"todo")}
  if(id==="main"){if(S.log.some(function(l){return BU.dk(l.t)===day})||S.recs.some(function(r){return BU.dk(r.t)===day}))return"done";return(S.q[day]||{}).main==="skip"?"skip":"todo"}
  var v=(S.q[day]||{})[id];return v==="done"?"done":v==="skip"?"skip":"todo"};
BU.qStreak=function(S,id,now){var n=0;for(var i=0;i<400;i++){var d=BU.dk(BU.addDays(now,-i)),st=BU.qStatus(S,id,d);
  if(st==="done")n++;else if(st==="skip")continue;else if(i===0)continue;else break}return n};

/* ---------- Recovery-Engine ---------- */
BU.advice=function(S,now){var td=BU.dk(now),nextIdx=BU.nextDay(S),ds=BU.DAYS[S.build]||[],nd=ds[nextIdx];
  var sT=S.log.filter(function(l){return BU.dk(l.t)===td}),rT=S.recs.filter(function(r){return BU.dk(r.t)===td});
  if(sT.length)return{s:"done",t:"Heute erledigt",x:["Jetzt zählt die Erholung: Eiweiß, Schlaf und Wasser."],next:nextIdx,score:null};
  if(rT.length)return{s:"recdone",t:rT[0].type==="rest"?"Ruhetag eingelegt":"Regeneration erledigt",x:["Gut gemacht. Morgen geht es erholt weiter."],next:nextIdx,score:null};
  var days={};S.log.forEach(function(l){days[BU.dk(l.t)]=l});var c=0;for(var i=1;i<30;i++){if(days[BU.dk(BU.addDays(now,-i))])c++;else break}
  var w7=S.log.filter(function(l){return l.t>now-7*DAY}).length,yest=days[BU.dk(BU.addDays(now,-1))],ci=S.checkin[td],why=[],score=100;
  if(c>=3){score-=45;why.push(c+" Tage in Folge trainiert. Nach drei Tagen am Stück bringt eine Pause mehr Fortschritt.")}else if(c===2){score-=30;why.push("Zwei Tage in Folge trainiert. Eine lockere Regeneration lässt dich stärker zurückkommen.")}
  if(w7>=5){score-=25;why.push(w7+" Trainings in 7 Tagen. Das ist viel Belastung.")}else if(w7===4){score-=10;why.push("4 Trainings in 7 Tagen.")}
  if(yest&&(yest.kind==="kraft"||(yest.ex||[]).some(function(e){return e.c==="int"}))){score-=8;why.push("Gestern war eine harte Einheit. Muskeln und Nervensystem brauchen 24 bis 48 Stunden.")}
  if(BU.checkinDone(ci)){score+=(ci.sleep-3)*8+(ci.energy-3)*8+(2-ci.sore)*8;
    if(ci.sleep<=2)why.push("Wenig Schlaf bremst die Erholung.");if(ci.sore>=4)why.push("Starker Muskelkater.");if(ci.energy<=2)why.push("Wenig Energie heute.");
    if(ci.sleep>=4&&ci.energy>=4&&ci.sore<=2)why.push("Gut geschlafen, viel Energie, kaum Muskelkater.")}
  else if(!why.length)why.push("Mache den Check-in für eine genauere Empfehlung.");
  score=Math.max(0,Math.min(100,Math.round(score)));
  var s=(c>=3||score<40)?"rest":score<65?"rec":"go";
  if(s==="go"&&!why.length)why.push("Du bist erholt.");
  if(s==="go"&&nd)why.push("Empfohlen: "+nd.n+".");
  return{s:s,t:s==="go"?"Bereit fürs Training":s==="rec"?"Aktive Regeneration empfohlen":"Ruhetag empfohlen",x:why,next:nextIdx,score:score,c:c,w7:w7}};

/* ---------- Statistik & Erfolge ---------- */
BU.weekStreak=function(S,now){var days={};S.log.forEach(function(l){days[BU.dk(l.t)]=1});S.recs.forEach(function(r){if(r.type!=="rest")days[BU.dk(r.t)]=1});
  var wk={};Object.keys(days).forEach(function(k){var w=BU.dk(BU.weekStart(BU.parseDk(k)));wk[w]=(wk[w]||0)+1});
  var cw=BU.weekStart(now),n=0;if((wk[BU.dk(cw)]||0)>=3)n=1;var w=BU.addDays(cw,-7);while((wk[BU.dk(w)]||0)>=3){n++;w=BU.addDays(w,-7)}return n};
BU.stats=function(S,now){now=now||Date.now();var st={sessions:S.log.length,sets:0,cardio:0,strength:0,tons:0,byBuild:{}};
  S.log.forEach(function(l){st.sets+=l.sets||0;if(l.kind==="ausdauer")st.cardio++;else st.strength++;st.tons+=(l.vol||0)/1000;if(l.build&&!l.mig||l.build&&l.mig)st.byBuild[l.build]=(st.byBuild[l.build]||0)+1});
  st.recs=S.recs.filter(function(r){return r.type!=="rest"}).length;st.xp=S.xp;st.level=BU.lv(S.xp);
  st.w7=S.log.filter(function(l){return l.t>now-7*DAY}).length;st.streak=BU.weekStreak(S,now);st.attrs=S.attrs;st.prs=S.prs;st.deloads=S.deloads;
  st.checkins=Object.keys(S.checkin).filter(function(k){return BU.checkinDone(S.checkin[k])}).length;st.bestTier=BU.bestTier(S);st.dailyWins=Object.keys(S.dqb).length;st.wClaims=Object.keys(S.wqc).filter(function(k){return k.slice(-4)!==":all"}).length;st.wAll=Object.keys(S.wqc).filter(function(k){return k.slice(-4)===":all"}).length;st.chalDone=S.chalDone.length;st.rewards=Object.keys(S.rewards).length;if(BU.mindStats)Object.assign(st,BU.mindStats(S,now));return st};
BU.checkAch=function(now){var S=BU.S,st=BU.stats(S,now),out=[];now=now||Date.now();
  BU.ACH.forEach(function(a){if(!S.ach[a.id]&&a.f(st)){S.ach[a.id]=now;out.push(a);BU.fx.push({t:"ach",id:a.id})}});
  if(out.length)BU.save();return out};
BU.achCount=function(S){return BU.ACH.filter(function(a){return S.ach[a.id]}).length};
BU.sessionsOn=function(S,key){return S.log.filter(function(l){return BU.dk(l.t)===key})};

/* ---------- Auswertungen ---------- */
BU.weekVolumes=function(S,n,now){var out=[],ws=BU.weekStart(now);for(var i=n-1;i>=0;i--){var a=BU.addDays(ws,-7*i),b=BU.addDays(a,7);
  var v=0,c=0;S.log.forEach(function(l){if(l.t>=a&&l.t<b){v+=l.vol||0;c++}});out.push({t:a,vol:v,n:c})}return out};
BU.xpWeek=function(S,now){var ws=BU.weekStart(now),out=[];for(var i=0;i<7;i++)out.push(S.xpDay[BU.dk(BU.addDays(ws,i))]||0);return out};
BU.xpAvg=function(S,now){var ws=BU.weekStart(now),tot=0,n=0;for(var w=1;w<=4;w++)for(var i=0;i<7;i++){var v=S.xpDay[BU.dk(BU.addDays(ws,-7*w+i))];tot+=v||0}return Math.round(tot/28)};
BU.cumSessions=function(S,days,now){var out=[],start=BU.addDays(BU.dayStart(now),-(days-1)),base=S.log.filter(function(l){return l.t<start}).length,c=base;
  for(var i=0;i<days;i++){var d=BU.dk(BU.addDays(start,i));c+=S.log.filter(function(l){return BU.dk(l.t)===d}).length;out.push(c)}return{pts:out,base:base}};
BU.beforeAfter=function(S){var first={};S.log.forEach(function(l){(l.ex||[]).forEach(function(e){if(e.c||!e.s.length||first[e.x])return;var b=null;e.s.forEach(function(s){var v=BU.metric({tm:false},s[0],s[1]);if(!b||v>b.v)b={v:v,kg:s[0],reps:s[1]}});first[e.x]={n:e.n,b:b,t:l.t}})});
  var out=[];Object.keys(first).forEach(function(k){var cur=S.best[k],f=first[k];if(cur&&f&&cur.v>f.b.v+.01)out.push({n:f.n,from:f.b,to:cur,gain:cur.v/(f.b.v||1)})});
  out.sort(function(a,b){return b.gain-a.gain});return out.slice(0,6)};
BU.rating=function(S,mode,now){var a={},xp=S.xp,d=BU.dk(now),keys=Object.keys(S.xpDay).concat(Object.keys(S.attrDay)).sort(),first=keys[0];
  BU.ATTRS.forEach(function(k){var v=Math.floor(S.attrs[k]||0),dl=0,i;
    if(mode==="aktuell"){for(i=0;i<7;i++)dl+=((S.attrDay[BU.dk(BU.addDays(now,-i))]||{})[k])||0;a[k]={v:v,d:Math.floor(dl)}}
    else if(mode==="tag1"){a[k]={v:Math.floor(((S.attrDay[first]||{})[k])||0),d:0}}
    else{a[k]={v:v,d:Math.floor(((S.attrDay[d]||{})[k])||0)}}});
  if(mode==="tag1")xp=S.xpDay[first]||0;
  return{attrs:a,xp:xp,L:BU.lv(xp)}};
})();
