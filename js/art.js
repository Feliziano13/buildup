/* Build Up – Artwork-Engine v2: geschichtete RPG-Szenen und Helden-Silhouetten als SVG (optional echte Bilder aus /art) */
(function(){
var BU=window.BU;
BU.ART_IMAGES=BU.ART_IMAGES!==false;
function hash(s){var h=2166136261;s=String(s);for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){var a=hash(seed);return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hx(c){c=c.replace("#","");return[parseInt(c.substr(0,2),16),parseInt(c.substr(2,2),16),parseInt(c.substr(4,2),16)]}
function mix(a,b,t){var x=hx(a),y=hx(b),o=[0,1,2].map(function(i){return Math.round(x[i]+(y[i]-x[i])*t)});return"#"+o.map(function(v){return("0"+v.toString(16)).slice(-2)}).join("")}
var uid=0,F=function(n){return Math.round(n*10)/10},DARK="#090807";

function tube(pts,ws){var o="";for(var i=0;i<pts.length-1;i++){var a=pts[i],b=pts[i+1],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.sqrt(dx*dx+dy*dy)||1,nx=-dy/l,ny=dx/l,w0=ws[i]/2,w1=ws[i+1]/2;
  o+="<path d='M"+F(a[0]+nx*w0)+","+F(a[1]+ny*w0)+" L"+F(b[0]+nx*w1)+","+F(b[1]+ny*w1)+" L"+F(b[0]-nx*w1)+","+F(b[1]-ny*w1)+" L"+F(a[0]-nx*w0)+","+F(a[1]-ny*w0)+"Z'/>"}
  for(i=0;i<pts.length;i++)o+="<circle cx='"+F(pts[i][0])+"' cy='"+F(pts[i][1])+"' r='"+F(ws[i]/2)+"'/>";return o}
function sm(pts){var d="M"+F(pts[0][0])+","+F(pts[0][1]);for(var i=1;i<pts.length-1;i++){d+=" Q"+F(pts[i][0])+","+F(pts[i][1])+" "+F((pts[i][0]+pts[i+1][0])/2)+","+F((pts[i][1]+pts[i+1][1])/2)}var l=pts[pts.length-1];return d+" L"+F(l[0])+","+F(l[1])}
function radial(id,cx,cy,r,c,a0,us){return"<radialGradient id='"+id+"'"+(us?" gradientUnits='userSpaceOnUse' cx='"+cx+"' cy='"+cy+"' r='"+r+"'":"")+"><stop offset='0' stop-color='"+c+"' stop-opacity='"+a0+"'/><stop offset='.45' stop-color='"+c+"' stop-opacity='"+F(a0*.3)+"'/><stop offset='1' stop-color='"+c+"' stop-opacity='0'/></radialGradient>"}

var P={
 stand:{h:[0,-44],n:[0,-39],sl:[-7,-37],sr:[7,-37],hp:[0,-21],el:[-9,-28],hl:[-9,-18],er:[9,-28],hr:[10,-18],kl:[-4,-11],fl:[-5,0],kr:[4,-11],fr:[5,0]},
 fist:{h:[0,-44],n:[0,-39],sl:[-7,-37],sr:[7,-37],hp:[0,-21],el:[-9,-28],hl:[-9,-18],er:[12,-44],hr:[10,-57],kl:[-5,-11],fl:[-7,0],kr:[5,-11],fr:[7,0]},
 lift:{h:[0,-43],n:[0,-38],sl:[-7,-36],sr:[7,-36],hp:[0,-21],el:[-12,-46],hl:[-13,-61],er:[12,-46],hr:[13,-61],kl:[-6,-11],fl:[-8,0],kr:[6,-11],fr:[8,0]},
 run:{h:[9,-43],n:[6,-38.5],sl:[4,-36],sr:[7,-36],hp:[-4,-22],el:[-6,-28],hl:[-14,-33],er:[12,-31],hr:[16,-38],kl:[-7,-13],fl:[-19,-9],kr:[8,-19],fr:[4,-8]},
 lotus:{h:[0,-31],n:[0,-27],sl:[-6,-24],sr:[6,-24],hp:[0,-7],el:[-11,-14],hl:[-12,-5],er:[11,-14],hr:[12,-5],kl:[-15,-3],fl:[3,-1],kr:[15,-3],fr:[-3,-1]},
 rock:{h:[0,-43],n:[0,-38],sl:[-7,-36],sr:[7,-36],hp:[0,-21],el:[-12,-42],hl:[-8,-55],er:[12,-42],hr:[8,-55],kl:[-6,-11],fl:[-8,0],kr:[6,-11],fr:[8,0]}};
var KW={krieger:1.22,schurke:.92,ranger:1,moench:1,barde:.95,priester:1.06},BLD=["krieger","schurke","ranger","moench","barde","priester"];
function kitOf(o,pal){if(o.kit)return o.kit;if(typeof pal==="string"&&BLD.indexOf(pal)>=0)return pal;return(BU.S&&BU.S.build)||"krieger"}

function weapon(kit,acc){
  if(kit==="krieger")return{d:"<path d='M-.9,9 L.9,9 L.9,-24 L-.9,-24Z'/><path d='M.9,-24 Q9,-27 11,-12 Q7,-15 .9,-11Z'/><path d='M-.9,-21 L-5.5,-19.4 L-.9,-17.6Z'/><path d='M-.9,-24 L0,-30 L.9,-24Z'/>",a:"<path d='M2,-23.4 Q8.4,-25 10.2,-13.4' stroke='"+acc+"' stroke-width='.7' fill='none' opacity='.95'/>"};
  if(kit==="schurke")return{d:"<path d='M-1.3,3 L1.3,3 L1.3,-1 L-1.3,-1Z'/><path d='M-2.8,-1 L2.8,-1 L2.8,-2 L-2.8,-2Z'/><path d='M-1.5,-2 L1.5,-2 L0,-18Z'/>",a:"<path d='M0,-3 L0,-17' stroke='"+acc+"' stroke-width='.9' stroke-linecap='round'/><path d='M0,-3 L0,-17' stroke='#fff' stroke-width='.35' stroke-linecap='round' opacity='.8'/>"};
  if(kit==="moench")return{d:"<path d='M-.9,28 L.9,28 L.9,-28 L-.9,-28Z'/><path d='M-1.6,-28 L1.6,-28 L1.6,-26 L-1.6,-26Z M-1.6,26 L1.6,26 L1.6,28 L-1.6,28Z'/>",a:"<path d='M-1,-22 L1,-22 M-1,-14 L1,-14 M-1,16 L1,16 M-1,24 L1,24' stroke='"+acc+"' stroke-width='.6'/>"};
  if(kit==="barde")return{d:"<ellipse cx='0' cy='8' rx='6.4' ry='8.6'/><path d='M-1,0 L1,0 L1,-26 L-1,-26Z'/><path d='M-2.6,-26 L2.6,-26 L2.6,-30 L-2.6,-30Z'/>",a:"<circle cx='0' cy='8' r='2' fill='"+acc+"' opacity='.9'/><path d='M-1.6,3 L-1.6,24 M1.6,3 L1.6,24' stroke='"+acc+"' stroke-width='.3' opacity='.8'/><path d='M-3,-28 L3,-28' stroke='"+acc+"' stroke-width='.5'/>"};
  if(kit==="priester")return{d:"<path d='M-.9,26 L.9,26 L.9,-22 L-.9,-22Z'/><circle cx='0' cy='-26' r='4.2'/><path d='M-3.4,-21 L3.4,-21 L2,-23 L-2,-23Z'/>",a:"<circle cx='0' cy='-26' r='2.3' fill='"+acc+"'/><circle cx='0' cy='-26' r='5.4' fill='none' stroke='"+acc+"' stroke-width='.35' opacity='.7'/>"};
  return{d:"<path d='M0,-24 Q-13,0 0,24 Q-10,0 0,-24Z'/><path d='M-.8,-3 L.8,-3 L.8,3 L-.8,3Z'/>",a:"<path d='M0,-24 L0,24' stroke='"+acc+"' stroke-width='.25' opacity='.8'/><path d='M0,-3 L7,-3' stroke='"+acc+"' stroke-width='.5'/><path d='M7,-3 L5.6,-4.4 M7,-3 L5.6,-1.6' stroke='"+acc+"' stroke-width='.5'/>"}}

function hero(pose,kit,acc,wd,G){
  var J=P[pose]||P.stand,w=KW[kit]||1,dark="",ac="",x=J.h[0],y=J.h[1];
  var cl=kit==="schurke"?24:kit==="ranger"?15:kit==="priester"?20:kit==="barde"?18:kit==="moench"?6:9,ty=pose==="run"?-7:0,cx=(J.sl[0]+J.sr[0])/2,top=J.n[1]+2;
  if(pose==="lotus")dark+="<path d='M"+F(cx-8)+","+F(top)+" Q"+F(cx-11)+",-9 "+F(cx-12)+",-1 L"+F(cx+12)+",-1 Q"+F(cx+11)+",-9 "+F(cx+8)+","+F(top)+"Z'/>";
  else{var hb=J.hp[1],tail=cx+wd*cl;
    dark+="<path d='M"+F(J.sl[0]-1)+","+F(top)+" L"+F(J.sr[0]+1)+","+F(top)+" Q"+F(J.sr[0]+wd*5)+","+F(hb-2)+" "+F(tail)+","+F(hb+14+ty)+" L"+F(tail-wd*3)+","+F(hb+17+ty)+" L"+F(tail-wd*6)+","+F(hb+13+ty)+" L"+F(tail-wd*9)+","+F(hb+19+ty)+" L"+F(tail-wd*12)+","+F(hb+12+ty)+" Q"+F(cx-wd*5)+","+F(hb+4)+" "+F(J.sl[0]-1)+","+F(top)+"Z'/>"}
  if(kit==="ranger"&&pose!=="lotus"){dark+="<g transform='rotate("+(wd>0?-18:18)+" "+F(cx-wd*6)+" "+F(J.hp[1]-8)+")'><rect x='"+F(cx-wd*6-2.2)+"' y='"+F(J.hp[1]-20)+"' width='4.4' height='17' rx='1.6'/></g>";
    ac+="<path d='M"+F(cx-wd*8.5)+","+F(J.hp[1]-22)+" l-1,-5 M"+F(cx-wd*6.5)+","+F(J.hp[1]-22)+" l.5,-5.5 M"+F(cx-wd*4.5)+","+F(J.hp[1]-21)+" l1.4,-5' stroke='"+acc+"' stroke-width='.6' stroke-linecap='round'/>"}
  dark+=tube([J.hp,J.kl,J.fl],[5.4*w,4.4*w,3.2])+tube([J.hp,J.kr,J.fr],[5.4*w,4.4*w,3.2]);
  [J.fl,J.fr].forEach(function(f){dark+="<path d='M"+F(f[0]-3)+","+F(f[1]+.8)+" L"+F(f[0]+3.4)+","+F(f[1]+.8)+" L"+F(f[0]+3.4)+","+F(f[1]-2)+" L"+F(f[0]-3)+","+F(f[1]-1)+"Z'/>"});
  dark+=tube([J.n,[(J.n[0]*.4+J.hp[0]*.6),(J.n[1]+J.hp[1])/2],J.hp],[13*w,9.6*w,8*w])+tube([J.sl,J.sr],[5*w,5*w]);
  dark+=tube([J.sl,J.el,J.hl],[3.9*w,3.2*w,2.9])+tube([J.sr,J.er,J.hr],[3.9*w,3.2*w,2.9])+tube([J.n,[J.h[0],J.h[1]+3.6]],[3.4,3.2]);
  dark+="<circle cx='"+F(x)+"' cy='"+F(y)+"' r='"+(kit==="krieger"?4.4:4.1)+"'/>";
  if(kit==="krieger"){
    dark+="<path d='M"+F(x-5.2)+","+F(y+1.5)+" Q"+F(x-5.4)+","+F(y-7)+" "+F(x)+","+F(y-7.2)+" Q"+F(x+5.4)+","+F(y-7)+" "+F(x+5.2)+","+F(y+1.5)+" L"+F(x+4.2)+","+F(y+5)+" L"+F(x+1.2)+","+F(y+3)+" L"+F(x-1.2)+","+F(y+3)+" L"+F(x-4.2)+","+F(y+5)+"Z'/>"
      +"<path d='M"+F(x-4.8)+","+F(y-3)+" Q"+F(x-11)+","+F(y-4)+" "+F(x-11.5)+","+F(y-13)+" Q"+F(x-8)+","+F(y-7)+" "+F(x-3.6)+","+F(y-5.4)+"Z'/><path d='M"+F(x+4.8)+","+F(y-3)+" Q"+F(x+11)+","+F(y-4)+" "+F(x+11.5)+","+F(y-13)+" Q"+F(x+8)+","+F(y-7)+" "+F(x+3.6)+","+F(y-5.4)+"Z'/>"
      +"<ellipse cx='"+F(J.sl[0])+"' cy='"+F(J.sl[1]+.5)+"' rx='5.8' ry='4.4'/><ellipse cx='"+F(J.sr[0])+"' cy='"+F(J.sr[1]+.5)+"' rx='5.8' ry='4.4'/><path d='M"+F(J.sl[0]-4)+","+F(J.sl[1]-2)+" l-1.4,-4.4 l3.4,2.4Z M"+F(J.sr[0]+4)+","+F(J.sr[1]-2)+" l1.4,-4.4 l-3.4,2.4Z'/>";
    ac+="<path d='M"+F(x-3)+","+F(y+.6)+" L"+F(x+3)+","+F(y+.6)+"' stroke='"+acc+"' stroke-width='.9' stroke-linecap='round'/>"}
  else if(kit==="schurke"){
    dark+="<path d='M"+F(x+4)+","+F(y+5)+" Q"+F(x+5.4)+","+F(y-1)+" "+F(x+1)+","+F(y-6)+" Q"+F(x-3)+","+F(y-8)+" "+F(x-wd*11)+","+F(y-3)+" Q"+F(x-wd*5.5)+","+F(y-1)+" "+F(x-wd*5.6)+","+F(y+5.5)+"Z'/><path d='M"+F(x-5.5)+","+F(J.n[1]+1)+" L"+F(x+5.5)+","+F(J.n[1]+1)+" L"+F(x+3)+","+F(J.n[1]+5)+" L"+F(x-3)+","+F(J.n[1]+5)+"Z'/>";
    ac+="<circle cx='"+F(x+1.8)+"' cy='"+F(y-.2)+"' r='.75' fill='"+acc+"'/><circle cx='"+F(x-.7)+"' cy='"+F(y-.2)+"' r='.75' fill='"+acc+"'/>"}
  else if(kit==="ranger"){
    dark+="<ellipse cx='"+F(x)+"' cy='"+F(y-3.4)+"' rx='9.4' ry='1.7'/><path d='M"+F(x-4.4)+","+F(y-3.6)+" Q"+F(x-3)+","+F(y-9)+" "+F(x+1)+","+F(y-12.4)+" Q"+F(x+3.4)+","+F(y-9)+" "+F(x+4.4)+","+F(y-3.6)+"Z'/><path d='M"+F(x-5)+","+F(J.n[1]+.5)+" L"+F(x+5)+","+F(J.n[1]+.5)+" L"+F(x+3)+","+F(J.n[1]+4.4)+" L"+F(x-3)+","+F(J.n[1]+4.4)+"Z'/>";
    ac+="<path d='M"+F(x+1)+","+F(y-12)+" q4,-1 6,-5' stroke='"+acc+"' stroke-width='.8' fill='none' stroke-linecap='round'/>"}
  else if(kit==="moench"){
    dark+="<path d='M"+F(x-4)+","+F(y-2)+" Q"+F(x)+","+F(y-5.8)+" "+F(x+4)+","+F(y-2)+" L"+F(x+3.6)+","+F(y-3.6)+" Q"+F(x)+","+F(y-7)+" "+F(x-3.6)+","+F(y-3.6)+"Z'/><circle cx='"+F(x+wd*.4)+"' cy='"+F(y-7.6)+"' r='1.9'/><path d='M"+F(J.hp[0]-4.4*w)+","+F(J.hp[1]-4)+" L"+F(J.hp[0]+4.4*w)+","+F(J.hp[1]-4)+" L"+F(J.hp[0]+3.6*w)+","+F(J.hp[1]+9)+" L"+F(J.hp[0]-3.6*w)+","+F(J.hp[1]+9)+"Z'/>";
    ac+="<path d='M"+F(x-4.2)+","+F(y-1.4)+" L"+F(x+4.2)+","+F(y-1.4)+"' stroke='"+acc+"' stroke-width='.9' stroke-linecap='round'/><path d='M"+F(x+4)+","+F(y-1.4)+" l"+F(wd*-3)+",3.4' stroke='"+acc+"' stroke-width='.6' stroke-linecap='round'/>"}
  else if(kit==="barde"){
    dark+="<ellipse cx='"+F(x)+"' cy='"+F(y-3)+"' rx='7.6' ry='1.5'/><path d='M"+F(x-4)+","+F(y-3.2)+" Q"+F(x-2)+","+F(y-8.4)+" "+F(x+3)+","+F(y-9.6)+" Q"+F(x+4.2)+","+F(y-6)+" "+F(x+4)+","+F(y-3.2)+"Z'/><path d='M"+F(x-4)+","+F(J.n[1]+.5)+" L"+F(x+4)+","+F(J.n[1]+.5)+" L"+F(x+2.6)+","+F(J.n[1]+4)+" L"+F(x-2.6)+","+F(J.n[1]+4)+"Z'/>";
    ac+="<path d='M"+F(x+2.4)+","+F(y-9)+" q"+F(wd*8)+",-6 "+F(wd*13)+",-1 q"+F(wd*-6)+",2 "+F(wd*-11)+",5' fill='"+acc+"' opacity='.95'/><path d='M"+F(x-4)+","+F(y-3.4)+" L"+F(x+4)+","+F(y-3.4)+"' stroke='"+acc+"' stroke-width='.5'/>"}
  else if(kit==="priester"){
    dark+="<path d='M"+F(x+4.6)+","+F(y+5.6)+" Q"+F(x+6.2)+","+F(y-1)+" "+F(x+2)+","+F(y-6.4)+" Q"+F(x)+","+F(y-8)+" "+F(x-2)+","+F(y-6.4)+" Q"+F(x-6.2)+","+F(y-1)+" "+F(x-4.6)+","+F(y+5.6)+" L"+F(x-3)+","+F(y+3)+" Q"+F(x)+","+F(y+4.6)+" "+F(x+3)+","+F(y+3)+"Z'/><path d='M"+F(x-6)+","+F(J.n[1]+1)+" L"+F(x+6)+","+F(J.n[1]+1)+" L"+F(x+3.4)+","+F(J.n[1]+5.6)+" L"+F(x-3.4)+","+F(J.n[1]+5.6)+"Z'/>";
    ac+="<ellipse cx='"+F(x)+"' cy='"+F(y-10.4)+"' rx='5.4' ry='1.5' fill='none' stroke='"+acc+"' stroke-width='.8'/><path d='M"+F(x-2.6)+","+F(y-1.4)+" L"+F(x+2.6)+","+F(y-1.4)+"' stroke='"+acc+"' stroke-width='.5' opacity='.8'/>"}
  ac+="<path d='M"+F(J.hp[0]-5*w)+","+F(J.hp[1]-3)+" L"+F(J.hp[0]+5*w)+","+F(J.hp[1]-3)+"' stroke='"+acc+"' stroke-width='.55' opacity='.55'/>";
  var gc=function(k){return G&&G[k]?BU.RC[G[k]-1]:null};
  if(G){var c1,t1,fy=kit==="ranger"?y-13:kit==="krieger"?y-7.6:kit==="barde"?y-9.4:kit==="priester"?y-8.4:kit==="moench"?y-6.4:y-8.6,tx=(J.n[0]*.5+J.hp[0]*.5),ty2=J.n[1]*.62+J.hp[1]*.38;
    if(c1=gc("head")){t1=G.head;ac+="<circle cx='"+F(x)+"' cy='"+F(fy+1.2)+"' r='"+F(.8+t1*.14)+"' fill='"+c1+"'/>";if(t1>=3)ac+="<path d='M"+F(x-2.4)+","+F(fy+.6)+" L"+F(x)+","+F(fy-2-t1*1.1)+" L"+F(x+2.4)+","+F(fy+.6)+"Z' fill='"+c1+"' opacity='.9'/>"}
    if(c1=gc("shoulder")){t1=G.shoulder;[J.sl,J.sr].forEach(function(q,i){ac+="<circle cx='"+F(q[0])+"' cy='"+F(q[1]+.4)+"' r='"+F(1.5+t1*.4)+"' fill='none' stroke='"+c1+"' stroke-width='.65'/>";if(t1>=4)ac+="<path d='M"+F(q[0]-1.2)+","+F(q[1]-2.2)+" L"+F(q[0]+(i?1:-1)*.4)+","+F(q[1]-5.5)+" L"+F(q[0]+1.2)+","+F(q[1]-2.2)+"Z' fill='"+c1+"'/>"})}
    if(c1=gc("chest")){t1=G.chest;var r1=.9+t1*.42;ac+="<path d='M"+F(tx)+","+F(ty2-r1*1.3)+" L"+F(tx+r1)+","+F(ty2)+" L"+F(tx)+","+F(ty2+r1*1.3)+" L"+F(tx-r1)+","+F(ty2)+"Z' fill='"+c1+"' opacity='.95'/>"}
    if(c1=gc("hands")){t1=G.hands;[J.hl,J.hr].forEach(function(q){ac+="<circle cx='"+F(q[0])+"' cy='"+F(q[1])+"' r='"+F(1.2+t1*.22)+"' fill='"+c1+"' opacity='.95'/>"})}
    if(c1=gc("feet")){[J.fl,J.fr].forEach(function(q){ac+="<rect x='"+F(q[0]-3)+"' y='"+F(q[1]-1.1)+"' width='6.2' height='.9' rx='.4' fill='"+c1+"'/>"})}
    if(c1=gc("amulet")){t1=G.amulet;ac+="<circle cx='"+F(J.n[0])+"' cy='"+F(J.n[1]+4.6)+"' r='"+F(.7+t1*.16)+"' fill='"+c1+"'/>"}
    if(c1=gc("back")){t1=G.back;ac+="<path d='M"+F(J.sl[0]-1.2)+","+F(J.sl[1]+1)+" Q"+F(J.sl[0]-4-t1)+","+F((J.sl[1]+J.hp[1])/2)+" "+F(J.hp[0]-6*w-t1)+","+F(J.hp[1]+8)+"' stroke='"+c1+"' stroke-width='.8' fill='none' opacity='.9'/><path d='M"+F(J.sr[0]+1.2)+","+F(J.sr[1]+1)+" Q"+F(J.sr[0]+4+t1)+","+F((J.sr[1]+J.hp[1])/2)+" "+F(J.hp[0]+6*w+t1)+","+F(J.hp[1]+8)+"' stroke='"+c1+"' stroke-width='.8' fill='none' opacity='.9'/>"}
    if(c1=gc("ring")){t1=G.ring;ac+="<circle cx='"+F(J.hl[0]+1.4)+"' cy='"+F(J.hl[1]-1.4)+"' r='"+F(.6+t1*.15)+"' fill='"+c1+"'/><circle cx='"+F(J.hr[0]-1.4)+"' cy='"+F(J.hr[1]-1.4)+"' r='"+F(.6+t1*.15)+"' fill='"+c1+"'/>"}
    if(c1=gc("off")){t1=G.off;ac+="<path d='M"+F(J.hp[0]-5*w)+","+F(J.hp[1]-1.6)+" L"+F(J.hp[0]+5*w)+","+F(J.hp[1]-1.6)+"' stroke='"+c1+"' stroke-width='"+F(.5+t1*.18)+"' stroke-linecap='round'/>"}}
  var wp=weapon(kit,gc("weapon")||acc),prop="",pac="";
  if(pose==="lift"){var by=J.hl[1]-1.6;prop="<rect x='"+F(J.hl[0]-27)+"' y='"+F(by-.5)+"' width='"+F(J.hr[0]-J.hl[0]+54)+"' height='1.1'/><rect x='"+F(J.hl[0]-27)+"' y='"+F(by-9)+"' width='3.2' height='18.6' rx='.6'/><rect x='"+F(J.hr[0]+23.8)+"' y='"+F(by-9)+"' width='3.2' height='18.6' rx='.6'/><rect x='"+F(J.hl[0]-23.4)+"' y='"+F(by-6.4)+"' width='2.6' height='13.4' rx='.5'/><rect x='"+F(J.hr[0]+20.8)+"' y='"+F(by-6.4)+"' width='2.6' height='13.4' rx='.5'/>";
    pac="<path d='M"+F(J.hl[0]-21)+","+F(by-.1)+" L"+F(J.hr[0]+21)+","+F(by-.1)+"' stroke='"+acc+"' stroke-width='.3' opacity='.9'/><path d='M"+F(J.hl[0]-26.4)+","+F(by-8)+" l0,16' stroke='"+acc+"' stroke-width='.4' opacity='.7'/>"}
  else if(pose==="rock"){prop="<path d='M-12,-58 L-9,-67 L-2,-71 L7,-69 L13,-62 L12,-53 L3,-51 L-6,-52Z'/>";pac="<path d='M-9,-67 L-2,-71 L7,-69' stroke='"+acc+"' stroke-width='.5' fill='none' opacity='.8'/>"}
  else if(pose==="lotus"){prop="<g transform='translate(0 -6) rotate(90)'>"+wp.d+"</g>";pac="<g transform='translate(0 -6) rotate(90)'>"+wp.a+"</g><circle cx='"+F(x)+"' cy='"+F(y-1)+"' r='8' fill='none' stroke='"+acc+"' stroke-width='.35' opacity='.5'/>"}
  else{var ang=pose==="run"?-72:pose==="fist"?6:2,sc=pose==="fist"?1.15:1,tr="translate("+F(J.hr[0])+" "+F(J.hr[1])+") rotate("+ang+") scale("+sc+")";
    if(kit==="schurke"&&pose!=="fist"){var t2="translate("+F(J.hl[0])+" "+F(J.hl[1])+") rotate("+(pose==="run"?-100:182)+")";prop="<g transform='"+t2+"'>"+wp.d+"</g>";pac="<g transform='"+t2+"'>"+wp.a+"</g>"}
    if(kit==="ranger"&&pose!=="fist")tr="translate("+F(J.hl[0]-2)+" "+F(J.hl[1]-3)+") rotate("+(pose==="run"?-60:-4)+")";
    prop+="<g transform='"+tr+"'>"+wp.d+"</g>";pac+="<g transform='"+tr+"'>"+wp.a+"</g>"}
  return{dark:dark,prop:prop,ac:ac+pac}}

function figure(pose,kit,x,y,s,pal,wd,sun,gear){
  var id="f"+(++uid),h=hero(pose,kit,pal[2],wd,gear),rim=mix(pal[2],"#ffffff",.35),lx=sun<x?-1:1;
  return"<g transform='translate("+F(x)+" "+F(y)+") scale("+s+")'><ellipse cx='0' cy='1' rx='"+(pose==="lotus"?24:18)+"' ry='2.6' fill='#000' opacity='.55'/>"
   +"<defs><g id='"+id+"'>"+h.dark+h.prop+"</g></defs>"
   +"<use href='#"+id+"' transform='translate("+(lx*1.1)+" -.9)' fill='"+rim+"'/><use href='#"+id+"' transform='translate("+(lx*.55)+" -.45)' fill='"+pal[2]+"' opacity='.8'/><use href='#"+id+"' fill='"+DARK+"'/><g>"+h.ac+"</g></g>"}

function clouds(R,pal,n,ymin,ymax,op){var o="";for(var i=0;i<n;i++){var cy=ymin+R()*(ymax-ymin),cx=R()*110-5,rx=14+R()*30,c=mix(pal[1],pal[2],.35+R()*.3);
  o+="<ellipse cx='"+F(cx)+"' cy='"+F(cy)+"' rx='"+F(rx)+"' ry='"+F(1+R()*2.2)+"' fill='"+c+"' opacity='"+F(op*(.5+R()*.6))+"'/><ellipse cx='"+F(cx+rx*.3)+"' cy='"+F(cy-1.3)+"' rx='"+F(rx*.55)+"' ry='"+F(.8+R()*1.4)+"' fill='"+mix(c,"#ffffff",.3)+"' opacity='"+F(op*.7)+"'/>"}return o}
function mistG(id,y,h,col,op){return{def:"<linearGradient id='"+id+"' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='"+col+"' stop-opacity='0'/><stop offset='.55' stop-color='"+col+"' stop-opacity='"+op+"'/><stop offset='1' stop-color='"+col+"' stop-opacity='0'/></linearGradient>",use:"<rect x='-2' y='"+F(y)+"' width='104' height='"+F(h)+"' fill='url(#"+id+")'/>"}}
function rays(id,sx,sy,R,n){var o="";for(var i=0;i<n;i++){var a=Math.PI*(.12+R()*.76),w=.05+R()*.07;o+="<path d='M"+F(sx)+","+F(sy)+" L"+F(sx+Math.cos(a-w)*150)+","+F(sy+Math.sin(a-w)*150)+" L"+F(sx+Math.cos(a+w)*150)+","+F(sy+Math.sin(a+w)*150)+"Z' fill='url(#"+id+")' opacity='"+F(.5+R()*.5)+"'/>"}return o}
function ridge(R,base,amp,col,steps,peaky,snow){var pts=[],x=-4,p="M-4,110",o="";while(x<106){pts.push([x,base-(peaky?Math.pow(R(),1.5):R())*amp]);x+=100/steps*(.55+R()*.9)}
  pts.forEach(function(q){p+=" L"+F(q[0])+","+F(q[1])});o+="<path d='"+p+" L106,110 Z' fill='"+col+"'/>";
  if(snow)for(var i=1;i<pts.length-1;i++){var q=pts[i];if(q[1]<pts[i-1][1]&&q[1]<pts[i+1][1]&&base-q[1]>amp*.5){var w=(pts[i+1][0]-pts[i-1][0])*.22,hh=(base-q[1])*.3;
    o+="<path d='M"+F(q[0])+","+F(q[1])+" L"+F(q[0]+w)+","+F(q[1]+hh)+" L"+F(q[0]+w*.4)+","+F(q[1]+hh*.7)+" L"+F(q[0])+","+F(q[1]+hh*1.1)+" L"+F(q[0]-w*.5)+","+F(q[1]+hh*.75)+" L"+F(q[0]-w)+","+F(q[1]+hh)+"Z' fill='"+snow+"' opacity='.8'/>"}}
  return o}
function hills(R,base,amp,col,n){var pts=[],x=-6;while(x<108){pts.push([x,base-R()*amp]);x+=100/n*(.7+R()*.6)}pts.push([110,base]);return"<path d='"+sm(pts)+" L110,110 L-6,110Z' fill='"+col+"'/>"}
function pines(R,y0,count,hmin,hmax,col,x0,x1){var o="";for(var i=0;i<count;i++){var x=x0+R()*(x1-x0),h=hmin+R()*(hmax-hmin),w=h*.34;
  o+="<path d='M"+F(x)+","+F(y0-h)+" L"+F(x+w*.5)+","+F(y0-h*.62)+" L"+F(x+w*.25)+","+F(y0-h*.62)+" L"+F(x+w*.72)+","+F(y0-h*.3)+" L"+F(x+w*.32)+","+F(y0-h*.3)+" L"+F(x+w*.9)+","+F(y0)+" L"+F(x-w*.9)+","+F(y0)+" L"+F(x-w*.32)+","+F(y0-h*.3)+" L"+F(x-w*.72)+","+F(y0-h*.3)+" L"+F(x-w*.25)+","+F(y0-h*.62)+" L"+F(x-w*.5)+","+F(y0-h*.62)+"Z' fill='"+col+"'/>"}return o}
function tower(x,base,w,h,col,roof,lit,R){var o="<rect x='"+F(x-w/2)+"' y='"+F(base-h)+"' width='"+F(w)+"' height='"+F(h+30)+"' fill='"+col+"'/>";
  if(roof==="cone")o+="<path d='M"+F(x-w/2-.8)+","+F(base-h)+" L"+F(x)+","+F(base-h-w*1.5)+" L"+F(x+w/2+.8)+","+F(base-h)+"Z' fill='"+col+"'/>";
  if(lit)for(var wy=base-h+3;wy<base-2;wy+=3.6)if(R()<.55)o+="<rect x='"+F(x-.45)+"' y='"+F(wy)+"' width='.9' height='1.5' fill='"+lit+"' opacity='"+F(.5+R()*.5)+"'/>";return o}
function embers(R,pal,n){var o="";for(var i=0;i<n;i++)o+="<circle cx='"+F(R()*100)+"' cy='"+F(15+R()*80)+"' r='"+F(.25+R()*.6)+"' fill='"+(R()<.5?pal[2]:"#fff2d0")+"' opacity='"+F(.25+R()*.7)+"'/>";return o}
function bolt(R,x,y,len,col){var p="M"+F(x)+","+F(y),cx=x,cy=y,i;for(i=0;i<9;i++){cx+=(R()-.5)*9;cy+=len/9;p+=" L"+F(cx)+","+F(cy)}
  return"<path d='"+p+"' stroke='"+col+"' stroke-width='2.4' fill='none' opacity='.18' stroke-linejoin='round'/><path d='"+p+"' stroke='"+col+"' stroke-width='1.1' fill='none' opacity='.5' stroke-linejoin='round'/><path d='"+p+"' stroke='#fff' stroke-width='.45' fill='none' stroke-linejoin='round'/>"}

BU.art=function(seed,pal,o){o=o||{};var palName=typeof pal==="string"?pal:null;if(typeof pal==="string")pal=BU.PAL[pal]||BU.PAL.krieger;
  var kit=kitOf(o,palName),scenes=["city","peaks","sea","fire","rings","bolt","forest","ruins"],scene=o.scene||scenes[hash(seed)%scenes.length],
  R=rng(seed+"|"+scene),id="a"+(++uid),W=!!o.wide,lite=!!o.lite,i,
  sx=o.sx!=null?o.sx:(18+R()*64),sy=o.sy!=null?o.sy:(W?(36+R()*8):(30+R()*10)),sr=(W?7:8)+R()*5,hz=mix(pal[1],pal[2],.4),defs="",s="";
  if(scene==="rings"||scene==="bolt"){sx=50;sy=scene==="rings"?40:30}
  var fxp=o.fx!=null?o.fx:(o.pose==="run"?56:(sx<50?64:36)+(R()-.5)*12);
  defs+="<linearGradient id='"+id+"' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='"+mix(pal[0],DARK,.35)+"'/><stop offset='.45' stop-color='"+pal[0]+"'/><stop offset='.78' stop-color='"+mix(pal[0],pal[1],.85)+"'/><stop offset='1' stop-color='"+hz+"'/></linearGradient>"
    +"<linearGradient id='"+id+"v' x1='0' y1='0' x2='0' y2='1'><stop offset='.55' stop-color='#000' stop-opacity='0'/><stop offset='1' stop-color='#000' stop-opacity='.6'/></linearGradient>"
    +"<radialGradient id='"+id+"q' cx='.5' cy='.5' r='.75'><stop offset='.55' stop-color='#000' stop-opacity='0'/><stop offset='1' stop-color='#000' stop-opacity='.5'/></radialGradient>"
    +radial(id+"s",sx,sy,sr*3.4,pal[2],.9)+radial(id+"r",sx,sy,110,mix(pal[2],"#ffffff",.4),.38,true);
  s+="<rect width='100' height='100' fill='url(#"+id+")'/>";
  for(i=0;i<(lite?8:30);i++)s+="<circle cx='"+F(R()*100)+"' cy='"+F(R()*45)+"' r='"+F(.15+R()*.4)+"' fill='#fff' opacity='"+F(.2+R()*.6)+"'/>";
  s+=clouds(R,pal,lite?3:7,8,48,.3);
  if(scene!=="rings"&&scene!=="bolt"){s+="<circle cx='"+F(sx)+"' cy='"+F(sy)+"' r='"+F(sr*3.4)+"' fill='url(#"+id+"s)'/><circle cx='"+F(sx)+"' cy='"+F(sy)+"' r='"+F(sr*1.5)+"' fill='none' stroke='"+pal[2]+"' stroke-width='.25' opacity='.5'/><circle cx='"+F(sx)+"' cy='"+F(sy)+"' r='"+F(sr)+"' fill='"+mix(pal[2],"#ffffff",.45)+"'/>";
    if(!lite)s+=rays(id+"r",sx,sy,R,6)}
  var L=function(k,n){return mix(hz,DARK,Math.min(.97,(k+.7)/(n+.2)))},mi=0,M=function(y,h,c,op){var m=mistG(id+"m"+(mi++),y,h,c,op);defs+=m.def;return m.use};
  if(scene==="city"){
    for(i=0;i<9;i++)s+=tower(4+i*11+R()*6,76,2.2+R()*2.6,18+R()*22,L(0,4),"cone",null,R);
    s+=M(58,26,hz,.5);var kx=sx<50?66:34;
    s+=tower(kx,82,9,32,L(1,4),"cone",pal[2],R)+tower(kx-9,82,5,24,L(1,4),"cone",pal[2],R)+tower(kx+9,82,5,22,L(1,4),"cone",pal[2],R)+"<rect x='"+F(kx-24)+"' y='66' width='48' height='30' fill='"+L(1,4)+"'/>";
    for(i=0;i<9;i++)s+="<rect x='"+F(kx-24+i*5.5)+"' y='64.4' width='3' height='2' fill='"+L(1,4)+"'/>";
    for(i=0;i<28;i++)s+="<rect x='"+F(kx-23+R()*46)+"' y='"+F(68+R()*20)+"' width='.9' height='1.5' fill='"+pal[2]+"' opacity='"+F(.4+R()*.6)+"'/>";
    s+=M(70,20,hz,.45)+hills(R,90,6,L(3,4),10);
    for(i=0;i<8;i++){var bx=R()*100,bw=6+R()*10,bh=10+R()*14;s+="<path d='M"+F(bx)+",100 L"+F(bx)+","+F(96-bh)+" L"+F(bx+bw/2)+","+F(88-bh)+" L"+F(bx+bw)+","+F(96-bh)+" L"+F(bx+bw)+",100Z' fill='"+DARK+"'/>"}
  }else if(scene==="peaks"){
    s+=ridge(R,66,32,L(0,4),9,true,mix(pal[2],"#ffffff",.55))+M(52,28,hz,.55)+ridge(R,76,22,L(1,4),11,true,mix(pal[2],"#ffffff",.4))+M(66,24,hz,.5)+ridge(R,86,13,L(2,4),12,false)+pines(R,100,lite?10:22,14,30,DARK,-4,104)+M(80,18,hz,.3)}
  else if(scene==="sea"){
    var hy=60;s+="<rect x='0' y='"+hy+"' width='100' height='50' fill='"+mix(pal[0],DARK,.4)+"'/>"+ridge(R,hy+1,6,L(0,5),16,false)+M(hy-12,24,hz,.5);
    for(i=0;i<16;i++)s+="<rect x='"+F(sx-(10-i*.4)/2+(R()-.5)*5)+"' y='"+F(hy+1+i*2.4)+"' width='"+F(Math.max(1.5,10-i*.55+R()*5))+"' height='.8' fill='"+pal[2]+"' opacity='"+F(.8-i*.045)+"'/>";
    for(i=0;i<6;i++){var yy=hy+6+i*7,p="M-2,"+yy;for(var xx=-2;xx<104;xx+=8)p+=" q4,"+F(-1.2-R()*1.6)+" 8,0";s+="<path d='"+p+" L104,110 L-2,110Z' fill='"+mix(pal[0],DARK,.5+i*.07)+"' opacity='.78'/>"}
    s+="<path d='M62,"+hy+" L66,"+(hy-6)+" L66,"+hy+"Z M66.8,"+hy+" L66.8,"+(hy-8)+" L72,"+hy+"Z' fill='"+DARK+"' opacity='.8'/><path d='M-4,110 L-4,70 L6,66 L12,72 L18,80 L26,86 L34,96 L40,110Z M104,110 L104,84 L94,86 L88,94 L80,110Z' fill='"+DARK+"'/>"+tower(6,70,3.2,22,DARK,"cone",pal[2],R)}
  else if(scene==="fire"){
    s+=ridge(R,70,24,mix(L(0,4),"#2a0e06",.6),10,true)+"<path d='M24,100 L38,56 L44,44 L52,44 L58,56 L76,100Z' fill='"+mix(L(1,4),"#1a0a05",.5)+"'/><ellipse cx='48' cy='44.5' rx='5.4' ry='1.4' fill='"+pal[2]+"'/><ellipse cx='48' cy='44' rx='11' ry='5' fill='url(#"+id+"s)' opacity='.8'/>"
     +"<path d='M46,45 L44,56 L47,66 L43,80 L46,100 M50,45 L52,58 L50,70 L55,86 L53,100' stroke='"+pal[2]+"' stroke-width='.8' fill='none' opacity='.85'/><path d='M46,45 L44,56 L47,66 L43,80 L46,100' stroke='#fff2d0' stroke-width='.3' fill='none'/>"
     +"<path d='M32,48 Q38,30 52,34 Q66,22 74,38 Q64,34 56,42 Q44,36 32,48Z' fill='"+mix(L(1,4),DARK,.6)+"' opacity='.8'/>"+M(66,24,pal[1],.6)+hills(R,90,7,DARK,11)+embers(R,pal,lite?14:48)
     +"<path d='M8,100 L8,70 Q8,62 15,62 Q22,62 22,70 L22,100Z M84,100 L84,72 L92,72 L92,100Z' fill='"+DARK+"'/>"}
  else if(scene==="rings"){
    defs+="<linearGradient id='"+id+"p' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='"+pal[2]+"' stop-opacity='0'/><stop offset='.7' stop-color='"+pal[2]+"' stop-opacity='.4'/><stop offset='1' stop-color='#fff' stop-opacity='.8'/></linearGradient>";
    s+="<circle cx='50' cy='40' r='30' fill='url(#"+id+"s)' opacity='.8'/><rect x='41' y='0' width='18' height='84' fill='url(#"+id+"p)' opacity='.5'/><rect x='46' y='0' width='8' height='84' fill='url(#"+id+"p)' opacity='.7'/>"+ridge(R,80,10,L(1,3),12)+"<ellipse cx='50' cy='86' rx='44' ry='9' fill='"+mix(pal[0],DARK,.6)+"'/>";
    for(i=0;i<4;i++)s+="<ellipse cx='50' cy='86' rx='"+(44-i*8)+"' ry='"+F(9-i*1.7)+"' fill='none' stroke='"+pal[2]+"' stroke-width='"+F(.7-i*.12)+"' opacity='"+F(.95-i*.17)+"'/>";
    for(i=0;i<16;i++){var a=i/16*6.283,rx=Math.cos(a),ry=Math.sin(a);s+="<path d='M"+F(50+rx*36)+","+F(86+ry*7.2)+" L"+F(50+rx*41)+","+F(86+ry*8.2)+"' stroke='"+pal[2]+"' stroke-width='.7' opacity='.9'/>";if(i%2===0)s+="<circle cx='"+F(50+rx*30)+"' cy='"+F(86+ry*6)+"' r='.9' fill='"+pal[2]+"'/>"}
    s+=embers(R,pal,lite?18:56)+"<path d='M-4,100 L-4,70 L4,66 L8,100Z M108,100 L108,72 L96,66 L92,100Z' fill='"+DARK+"'/>"}
  else if(scene==="bolt"){
    s+="<rect width='100' height='56' fill='"+mix(pal[0],DARK,.45)+"' opacity='.6'/>";
    for(i=0;i<9;i++)s+="<ellipse cx='"+F(R()*100)+"' cy='"+F(6+i*5.5+R()*3)+"' rx='"+F(22+R()*26)+"' ry='"+F(3+R()*4)+"' fill='"+mix(L(i%3,5),DARK,.3)+"' opacity='"+F(.55+R()*.35)+"'/>";
    s+="<circle cx='50' cy='30' r='28' fill='url(#"+id+"s)' opacity='.75'/>";
    [24,50,78].forEach(function(b){s+=bolt(R,b+(R()-.5)*8,6+R()*8,48+R()*14,pal[2])});
    s+=ridge(R,82,16,L(2,4),12,true)+tower(88,86,5,26,DARK,"cone",pal[2],R)+tower(10,88,4,16,DARK,"cone",pal[2],R);
    for(i=0;i<(lite?20:70);i++)s+="<path d='M"+F(R()*100)+","+F(R()*100)+" l-1.4,5' stroke='#fff' stroke-width='.18' opacity='"+F(.1+R()*.2)+"'/>";
    s+=hills(R,94,6,DARK,10)}
  else if(scene==="forest"){
    s+=M(40,30,hz,.35)+pines(R,70,lite?14:30,16,34,L(0,4),-4,104)+M(56,22,hz,.55)+pines(R,82,lite?10:22,20,40,L(1,4),-4,104)+M(68,22,hz,.5)+pines(R,94,lite?8:16,28,52,L(2,4),-4,104)+M(72,26,hz,.3)
     +"<path d='M-4,100 L-4,40 L4,40 L7,100Z M96,100 L99,36 L108,36 L108,100Z' fill='"+DARK+"'/>"+pines(R,106,6,50,80,DARK,-6,12)+pines(R,106,6,50,80,DARK,88,108);
    for(i=0;i<(lite?8:26);i++)s+="<circle cx='"+F(R()*100)+"' cy='"+F(48+R()*44)+"' r='"+F(.3+R()*.5)+"' fill='"+pal[2]+"' opacity='"+F(.4+R()*.6)+"'/>"}
  else{
    s+=ridge(R,74,12,L(0,4),12)+M(62,22,hz,.5);
    [8,22,70,86].forEach(function(p0,k){var h=22+R()*22;s+="<rect x='"+F(p0-3)+"' y='"+F(86-h)+"' width='6' height='"+F(h+20)+"' fill='"+L(1,3)+"'/><rect x='"+F(p0-4)+"' y='"+F(86-h-1.6)+"' width='8' height='2' fill='"+L(1,3)+"'/>";if(k%2)s+="<path d='M"+F(p0-3)+","+F(86-h)+" l2,-3 l1.6,2 l1.4,-3 l1,4Z' fill='"+L(1,3)+"'/>"});
    s+="<path d='M22,60 Q46,34 70,60 L70,66 Q46,42 22,66Z' fill='"+L(1,3)+"'/>"+M(76,16,hz,.5)+"<path d='M-4,100 L-4,88 L20,84 L44,90 L70,85 L104,89 L104,100Z' fill='"+DARK+"'/>";
    for(i=0;i<5;i++)s+="<path d='M"+F(20+R()*60)+","+F(14+R()*20)+" q2,-1.5 4,0 q2,-1.5 4,0' stroke='"+DARK+"' stroke-width='.4' fill='none'/>"}
  if(o.pose){var gy=o.gy||(W?80:88),fs=o.fs||(W?.78:.88),wd=(sx<fxp)?1:-1;
    if(o.gear){var mx=0;Object.keys(o.gear).forEach(function(k){mx=Math.max(mx,o.gear[k]||0)});if(mx){var gcl=BU.RC[mx-1];s+="<ellipse cx='"+F(fxp)+"' cy='"+F(gy-22*fs)+"' rx='"+F(27*fs)+"' ry='"+F(34*fs)+"' fill='"+gcl+"' opacity='"+F(.07+mx*.035)+"'/><ellipse cx='"+F(fxp)+"' cy='"+F(gy-22*fs)+"' rx='"+F(27*fs)+"' ry='"+F(34*fs)+"' fill='none' stroke='"+gcl+"' stroke-width='.3' opacity='"+F(.25+mx*.08)+"'/>"}}
    s+="<ellipse cx='"+F(fxp)+"' cy='"+F(gy-24*fs)+"' rx='"+F(24*fs)+"' ry='"+F(30*fs)+"' fill='url(#"+id+"s)' opacity='.38'/>"+figure(o.pose,kit,F(fxp),gy+(o.pose==='run'?5*fs:0),fs,pal,wd,sx,o.gear)}
  if(!lite)s+=embers(R,pal,12);
  s+="<rect width='100' height='100' fill='url(#"+id+"v)'/><rect width='100' height='100' fill='url(#"+id+"q)'/>";
  if(!lite&&W)s+="<filter id='"+id+"g' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' seed='"+(hash(seed)%90)+"'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100' height='100' filter='url(#"+id+"g)' opacity='.09' style='mix-blend-mode:overlay'/>";
  return"<svg class='art' viewBox='0 0 100 100' preserveAspectRatio='xMidYMid slice' xmlns='http://www.w3.org/2000/svg' aria-hidden='true'><defs>"+defs+"</defs>"+s+"</svg>"};

BU.artBox=function(seed,pal,o,imgPath){var h=BU.art(seed,pal,o);
  if(BU.ART_IMAGES&&imgPath)h+="<img class='art-img' src='art/"+imgPath+"' alt='' loading='lazy' onerror='this.remove()'>";return h};

BU.sky=function(key){var c=BU.BGCOL[key]||BU.BGCOL.nacht,R=rng("sky"+key),o="<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 60' preserveAspectRatio='xMidYMax slice'><defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='"+c[0]+"' stop-opacity='0'/><stop offset='1' stop-color='"+c[0]+"' stop-opacity='.55'/></linearGradient></defs><rect width='100' height='60' fill='url(#g)'/>";
  var x=-2;while(x<102){var w=3+R()*6,h=8+R()*30;o+="<rect x='"+F(x)+"' y='"+F(60-h)+"' width='"+F(w)+"' height='"+F(h)+"' fill='#0c0b0a'/>";
    for(var wy=60-h+2;wy<58;wy+=2.6)for(var wx=x+.8;wx<x+w-1;wx+=2)if(R()<.28)o+="<rect x='"+F(wx)+"' y='"+F(wy)+"' width='.8' height='1.1' fill='"+(R()<.5?c[0]:c[1])+"' opacity='"+F(.4+R()*.6)+"'/>";x+=w+.3}
  return"url(\"data:image/svg+xml,"+encodeURIComponent(o+"</svg>")+"\")"};

BU.artFor=function(k,id){
  var m={sessions:[["city","ruins"],["stand","fist"]],sets:[["ruins","peaks"],["lift"]],level:[["rings"],["fist"]],cardio:[["sea","forest"],["run"]],strength:[["fire","ruins"],["lift","rock"]],rec:[["rings","sea"],["lotus"]],xp:[["bolt","rings"],["fist"]],week:[["sea","forest"],["stand","run"]],streak:[["fire","bolt"],["fist","run"]],build:[["city","forest"],["stand","fist"]],attr:[["rings"],["fist","stand"]],pr:[["peaks","ruins"],["fist","lift"]],deload:[["rings","sea"],["lotus"]],checkin:[["sea","forest"],["lotus","stand"]],season:[["bolt","fire"],["fist"]],volume:[["peaks","ruins"],["rock","lift"]]};
  var e=m[k]||m.sessions,h=hash(id||k);return[e[0][h%e[0].length],e[1][(h>>3)%e[1].length]]};
BU.buildScene=function(k,i){return({krieger:["ruins","fire","peaks"],ranger:["forest","peaks","sea"],schurke:["city","bolt","sea"],moench:["peaks","rings","ruins"],barde:["city","sea","bolt"],priester:["rings","forest","sea"]}[k]||["city"])[(i||0)%3]};
BU.questArt=function(id,k){var b=BU.BUILDS&&BU.BUILDS[k]||{pose:"stand"},m={main:[BU.buildScene(k,0),b.pose],checkin:["sea","lotus"],mob:["rings","lotus"],walk:["forest","stand"],breath:["sea","lotus"],sleep:["rings","lotus"],protein:["ruins","rock"],water:["sea","stand"],core:["fire","fist"],z2q:["sea","run"],light:["peaks","stand"],posture:["ruins","stand"],hip:["ruins","lotus"],steps:["forest","run"],meditate:["rings","lotus"],read:["ruins","stand"],grat:["sea","stand"],sigh:["sea","lotus"],reflect:["peaks","lotus"]};return m[id]||[BU.buildScene(k,0),b.pose]};
BU.dayArt=function(nd,k){var h=hash(nd.id||nd.n),b=BU.BUILDS&&BU.BUILDS[k]||{pose:"stand"};
  if(nd.k==="ausdauer")return[["sea","forest","peaks"][h%3],"run"];return[BU.buildScene(k,h),k==="krieger"?(h%2?"rock":"lift"):b.pose]};
BU.palCycle=["krieger","schurke","ranger","ocean","ice","gold","violet","fire","night","dawn"];
BU._art={tube:tube,sm:sm,radial:radial,clouds:clouds,mistG:mistG,rays:rays,ridge:ridge,hills:hills,pines:pines,embers:embers,bolt:bolt,mix:mix,rng:rng,hash:hash,F:F,DARK:DARK,id:function(){return++uid}};
})();
