/* Build Up – Boss-Grafiken: 12 handgezeichnete Vektor-Bosse im Stil der Charaktere */
(function(){
var BU=window.BU,A=BU._art,tube=A.tube,mix=A.mix,F=A.F,DARK=A.DARK,rng=A.rng;
function poly(a){var d="M"+F(a[0][0])+","+F(a[0][1]);for(var i=1;i<a.length;i++)d+=" L"+F(a[i][0])+","+F(a[i][1]);return"<path d='"+d+"Z'/>"}
function el(x,y,rx,ry,rot){return"<ellipse cx='"+F(x)+"' cy='"+F(y)+"' rx='"+F(rx)+"' ry='"+F(ry)+"'"+(rot?" transform='rotate("+rot+" "+F(x)+" "+F(y)+")'":"")+"/>"}
function ci(x,y,r){return"<circle cx='"+F(x)+"' cy='"+F(y)+"' r='"+F(r)+"'/>"}
function T(p,w){return tube(p,w)}
function mir(a){return a.map(function(q){return[100-q[0],q[1]]})}
function spikes(pts,len,w,dir){/* Dornen entlang einer Linie */var o="";for(var i=0;i<pts.length;i++){var a=pts[i];o+=poly([[a[0]-w,a[1]],[a[0]+(dir||0)*len*.4,a[1]-len],[a[0]+w,a[1]]])}return o}
function eye(x,y,r,c){return"<ellipse cx='"+F(x)+"' cy='"+F(y)+"' rx='"+F(r*2.4)+"' ry='"+F(r*2)+"' fill='"+c+"' opacity='.55' filter='url(#GL)'/><ellipse cx='"+F(x)+"' cy='"+F(y)+"' rx='"+F(r*1.2)+"' ry='"+F(r*.8)+"' fill='"+c+"'/><ellipse cx='"+F(x)+"' cy='"+F(y)+"' rx='"+F(r*.55)+"' ry='"+F(r*.4)+"' fill='#fff'/>"}
function glow(d,c,w){return"<path d='"+d+"' stroke='"+c+"' stroke-width='"+F((w||.5)*3)+"' fill='none' opacity='.35' filter='url(#GL)' stroke-linecap='round' stroke-linejoin='round'/><path d='"+d+"' stroke='"+c+"' stroke-width='"+(w||.5)+"' fill='none' stroke-linecap='round' stroke-linejoin='round'/><path d='"+d+"' stroke='#fff' stroke-width='"+F((w||.5)*.35)+"' fill='none' opacity='.85' stroke-linecap='round' stroke-linejoin='round'/>"}
function pl(a){return a.map(function(q,i){return(i?"L":"M")+F(q[0])+","+F(q[1])}).join(" ")}
function flame(x,y,h,c){return"<path d='M"+F(x)+","+F(y)+" Q"+F(x-h*.35)+","+F(y-h*.4)+" "+F(x)+","+F(y-h)+" Q"+F(x+h*.35)+","+F(y-h*.4)+" "+F(x)+","+F(y)+"Z' fill='"+c+"'/><path d='M"+F(x)+","+F(y)+" Q"+F(x-h*.15)+","+F(y-h*.3)+" "+F(x)+","+F(y-h*.6)+" Q"+F(x+h*.15)+","+F(y-h*.3)+" "+F(x)+","+F(y)+"Z' fill='#fff6d0'/>"}

/* Jeder Boss liefert: back (hinterste Ebene, dunkler), sil (Silhouette, Kontur- und Körperfarbe), det (Leuchtdetails), sc (Szene), pal, sy (Lichtquelle) */
var B=[
/* 0 Hrimgar, der Frostriese */
function(R){var s="",b="",d="";
 b+=T([[36,40],[22,52],[16,70]],[9,8,7])+ci(16,72,5)+poly([[30,30],[8,16],[22,36]])+poly([[70,30],[92,16],[78,36]]);
 s+=T([[41,92],[41,78],[42,64]],[11,10,9])+T([[59,92],[59,78],[58,64]],[11,10,9])+poly([[34,94],[48,94],[48,90],[36,86]])+poly([[66,94],[52,94],[52,90],[64,86]]);
 s+="<path d='M24,38 Q38,26 50,27 Q62,26 76,38 L72,68 Q50,74 28,68Z'/>";
 s+=T([[75,38],[84,52],[84,68]],[10,9,8])+ci(84,70,5.5);
 s+=T([[85,72],[86,44],[88,16]],[3,5,7])+poly([[86,34],[78,28],[85,40]])+poly([[88,26],[96,20],[90,32]])+poly([[87,16],[84,8],[92,12]]);
 s+=ci(50,24,9.5)+el(50,31,8,5);
 s+=poly([[40,30],[38,46],[44,38],[46,52],[50,40],[54,52],[56,38],[62,46],[60,30]]);
 s+=poly([[40,19],[37,4],[44,15],[47,1],[51,14],[55,0],[56,15],[62,3],[60,19]]);
 s+=poly([[22,40],[12,26],[27,34]])+poly([[78,40],[88,26],[73,34]])+poly([[26,44],[16,40],[28,38]]);
 d+=eye(46,24,1.5,"#7fe8ff")+eye(54,24,1.5,"#7fe8ff");
 d+=glow(pl([[44,40],[50,56],[56,40]]),"#9fe8ff",.5)+glow(pl([[86,70],[87,44],[88,18]]),"#cfeeff",.35);
 for(var i=0;i<14;i++)d+="<path d='M"+F(30+R()*40)+","+F(40+R()*26)+" l1.4,-2.6' stroke='#bfeaff' stroke-width='.35' opacity='.7'/>";
 return{back:b,sil:s,det:d,sc:"peaks",pal:"ice",sy:34}},
/* 1 Ferrum, der Schmiedekoloss */
function(R){var s="",b="",d="";
 b+="<rect x='20' y='6' width='5' height='34'/><rect x='72' y='10' width='6' height='30'/>"+ci(23,5,4)+ci(26,0,5)+ci(76,8,4.5);
 s+="<rect x='33' y='62' width='14' height='30'/><rect x='53' y='62' width='14' height='30'/><rect x='30' y='88' width='20' height='6'/><rect x='50' y='88' width='20' height='6'/>";
 s+=poly([[26,30],[74,30],[72,48],[68,68],[32,68],[28,48]]);
 s+=ci(22,34,10)+ci(78,34,10)+poly([[14,30],[10,18],[22,26]])+poly([[86,30],[90,18],[78,26]])+poly([[16,26],[16,14],[24,24]])+poly([[84,26],[84,14],[76,24]]);
 s+="<rect x='41' y='16' width='18' height='16'/>"+poly([[42,16],[46,8],[54,8],[58,16]])+"<rect x='48' y='2' width='4' height='8'/>";
 s+=T([[20,42],[12,56],[14,70]],[12,11,10])+"<rect x='7' y='68' width='14' height='11'/>";
 s+=T([[80,42],[88,52],[86,62]],[12,11,10])+"<rect x='80' y='60' width='12' height='10'/>";
 s+="<rect x='84' y='26' width='3.2' height='42'/><rect x='72' y='14' width='30' height='15'/><rect x='70' y='16' width='4' height='11'/>";
 d+="<rect x='44' y='22' width='12' height='2.4' fill='#ffb347'/>"+"<rect x='44' y='22' width='12' height='2.4' fill='#fff' opacity='.35'/>";
 d+="<circle cx='50' cy='48' r='9' fill='#ff7a1f' opacity='.5' filter='url(#GL)'/><circle cx='50' cy='48' r='6' fill='#ff9a2f'/><circle cx='50' cy='48' r='3.2' fill='#fff2c0'/>";
 for(var i=0;i<5;i++)d+="<rect x='"+F(43+i*3.4)+"' y='42' width='.7' height='12' fill='#2a0e06' opacity='.6'/>";
 d+=glow(pl([[34,36],[38,52],[34,66]]),"#ff7a1f",.45)+glow(pl([[66,36],[62,52],[67,66]]),"#ff7a1f",.45)+glow(pl([[40,68],[41,84]]),"#ff7a1f",.4)+glow(pl([[60,68],[59,84]]),"#ff7a1f",.4);
 for(i=0;i<16;i++)d+=ci(22+R()*56,30+R()*50,.45).replace("<circle","<circle fill='#ffb347' opacity='.9'");
 for(i=0;i<20;i++)d+="<circle cx='"+F(30+R()*40)+"' cy='"+F(50+R()*40)+"' r='.5' fill='#ffd58a' opacity='"+F(.4+R()*.5)+"'/>";
 return{back:b,sil:s,det:d,sc:"fire",pal:"fire",sy:30}},
/* 2 Wurzelmutter, die Waldwächterin */
function(R){var s="",b="",d="",i;
 b+=T([[40,50],[24,36],[10,22],[5,8]],[8,6,4,2])+T([[60,50],[76,36],[90,22],[95,8]],[8,6,4,2]);
 for(i=0;i<9;i++){var a=R()*6,x=10+R()*80,y=8+R()*40;b+=ci(x,y,2+R()*2.2)}
 s+="<path d='M32,92 Q28,72 33,52 Q36,34 50,30 Q64,34 67,52 Q72,72 68,92Z'/>";
 s+=T([[34,90],[22,95],[8,92]],[7,5,2])+T([[40,92],[32,98],[22,100]],[5,4,2])+T([[66,90],[78,95],[92,92]],[7,5,2])+T([[60,92],[68,98],[78,100]],[5,4,2]);
 s+=T([[35,50],[21,44],[11,28],[9,12]],[9,7,5,2.5])+T([[65,50],[79,44],[89,28],[91,12]],[9,7,5,2.5]);
 s+=T([[11,28],[3,24]],[3,1.2])+T([[11,28],[16,20]],[3,1.2])+T([[89,28],[97,24]],[3,1.2])+T([[89,28],[84,20]],[3,1.2])+T([[9,12],[4,6]],[2,1])+T([[91,12],[96,6]],[2,1]);
 s+=T([[44,34],[40,20],[34,10],[30,2]],[4,3,2,1.2])+T([[40,20],[46,8]],[2.4,1])+T([[56,34],[60,20],[66,10],[70,2]],[4,3,2,1.2])+T([[60,20],[54,8]],[2.4,1])+T([[38,16],[28,16]],[2,1])+T([[62,16],[72,16]],[2,1]);
 for(i=0;i<26;i++){var t=R(),side=R()<.5?-1:1,lx=50+side*(12+t*40),ly=44-t*34+(R()-.5)*8;s+=el(lx,ly,2.2+R()*1.6,1.2+R()*1.2,R()*180)}
 d+=eye(44,44,1.7,"#a6ff6a")+eye(56,44,1.7,"#a6ff6a");
 d+=glow(pl([[42,54],[47,58],[53,58],[58,54]]),"#7bd84a",.5)+glow(pl([[40,66],[44,76],[40,86]]),"#7bd84a",.4)+glow(pl([[60,64],[56,74],[61,86]]),"#7bd84a",.4);
 for(i=0;i<22;i++)d+="<circle cx='"+F(R()*100)+"' cy='"+F(14+R()*74)+"' r='"+F(.3+R()*.5)+"' fill='#e8ffb0' opacity='"+F(.4+R()*.6)+"'/>";
 return{back:b,sil:s,det:d,sc:"forest",pal:"ranger",sy:28}},
/* 3 Tempestra, die Sturmwyrm */
function(R){var s="",b="",d="",i;
 b+=poly([[62,54],[82,16],[90,28],[84,34],[94,44],[82,48],[88,62],[70,60]])+poly([[56,56],[28,8],[24,24],[16,18],[18,36],[6,38],[34,58]]);
 b+=T([[62,54],[82,16]],[2.4,1.2])+T([[56,56],[28,8]],[2.4,1.2]);
 s+=T([[4,78],[18,92],[40,88],[58,74],[70,54],[64,38],[52,32]],[2,6,10,13,13,11,9]);
 s+=poly([[54,26],[38,22],[24,28],[36,33],[52,38]])+T([[46,24],[54,10],[64,5]],[3.2,2.2,1])+T([[42,24],[46,10],[44,2]],[2.4,1.6,.8])+poly([[34,32],[28,38],[36,35]]);
 for(i=0;i<9;i++){var u=i/9,x=4+u*56,y=82+Math.sin(u*3)*8-u*10;s+=poly([[x-2,y+2],[x+1,y-5],[x+3,y+2]])}
 d+=eye(41,26,1.5,"#fff2a0")+glow(pl([[58,80],[52,66],[60,56],[56,44]]),"#ffe27a",.35);
 for(i=0;i<3;i++){var bx=8+R()*30,by=2+R()*10,p=[[bx,by]];for(var k=0;k<8;k++)p.push([p[k][0]+(R()-.4)*7,p[k][1]+9]);d+=glow(pl(p),"#d9c8ff",.5)}
 d+=glow(pl([[30,28],[20,34],[24,44],[14,48]]),"#d9c8ff",.4);
 return{back:b,sil:s,det:d,sc:"bolt",pal:"violet",sy:26}},
/* 4 Dornenkönigin */
function(R){var s="",b="",d="",i;
 for(i=0;i<10;i++){var a=i/10*6.283;b+=el(50+Math.cos(a)*17,32+Math.sin(a)*13,10,3.4,a*57.3)}
 b+=T([[44,40],[30,60],[22,80]],[2,2,1])+T([[56,40],[70,60],[78,80]],[2,2,1])+T([[48,40],[44,66],[38,88]],[1.6,1.4,1])+T([[52,40],[56,66],[62,88]],[1.6,1.4,1]);
 s+=el(50,58,15,19)+el(50,40,18,16);
 var L=[[[60,62],[74,56],[85,72],[89,92]],[[58,68],[71,78],[76,92]],[[56,72],[61,84],[63,93]]];
 L.forEach(function(p,k){s+=T(p,[7,6,4,2]);s+=T(mir(p),[7,6,4,2]);for(var j=1;j<p.length;j++){var q=p[j];s+=poly([[q[0]-2,q[1]],[q[0]+3,q[1]-6],[q[0]+2,q[1]+1]])+poly([[100-q[0]+2,q[1]],[100-q[0]-3,q[1]-6],[100-q[0]-2,q[1]+1]])}});
 for(i=0;i<10;i++){var a2=i/10*6.283;s+=el(50+Math.cos(a2)*15,30+Math.sin(a2)*12,9,3.2,a2*57.3)}
 s+=T([[28,34],[18,48],[16,64]],[2.4,2,1])+T([[72,34],[82,48],[84,64]],[2.4,2,1]);
 d+="<circle cx='50' cy='33' r='7' fill='#2a0a1e'/>"+eye(46,32,1.5,"#ff5fb0")+eye(54,32,1.5,"#ff5fb0")+eye(50,36,1.8,"#ff9ad6");
 d+=glow(pl([[44,48],[40,60],[44,72]]),"#a6ff8a",.4)+glow(pl([[56,48],[60,60],[56,72]]),"#a6ff8a",.4);
 for(i=0;i<20;i++)d+="<circle cx='"+F(R()*100)+"' cy='"+F(10+R()*80)+"' r='"+F(.3+R()*.6)+"' fill='"+(R()<.5?"#ffd0ec":"#e8ffb0")+"' opacity='"+F(.4+R()*.6)+"'/>";
 return{back:b,sil:s,det:d,sc:"ruins",pal:"dawn",sy:30}},
/* 5 Solaris, der Sonnenkoloss */
function(R){var s="",b="",d="",i;
 for(i=0;i<28;i++){var a=i/28*6.283;b+=poly([[50+Math.cos(a-.08)*22,26+Math.sin(a-.08)*22],[50+Math.cos(a)*(30+(i%2)*5),26+Math.sin(a)*(30+(i%2)*5)],[50+Math.cos(a+.08)*22,26+Math.sin(a+.08)*22]])}
 b+=ci(50,26,22);
 s+=poly([[32,94],[36,62],[64,62],[68,94]])+poly([[30,36],[70,36],[66,64],[34,64]])+poly([[43,16],[57,16],[59,34],[41,34]])+poly([[40,16],[50,6],[60,16]]);
 s+=ci(26,40,8)+ci(74,40,8)+poly([[18,40],[14,30],[24,34]])+poly([[82,40],[86,30],[76,34]]);
 s+=T([[24,44],[18,60],[20,76]],[8,7,6])+ci(20,78,4.4)+T([[76,44],[82,60],[80,76]],[8,7,6])+ci(80,78,4.4);
 s+=T([[30,50],[36,62],[42,64]],[5,4,3])+T([[70,50],[64,62],[58,64]],[5,4,3]);
 d+=eye(46,24,1.5,"#fff7c0")+eye(54,24,1.5,"#fff7c0");
 d+="<circle cx='50' cy='48' r='7' fill='none' stroke='#ffe08a' stroke-width='.6'/><circle cx='50' cy='48' r='3' fill='#ffe08a'/>";
 for(i=0;i<12;i++){var a3=i/12*6.283;d+="<path d='M"+F(50+Math.cos(a3)*8.5)+","+F(48+Math.sin(a3)*8.5)+" L"+F(50+Math.cos(a3)*12)+","+F(48+Math.sin(a3)*12)+"' stroke='#ffe08a' stroke-width='.6'/>"}
 d+=glow(pl([[34,66],[34,92]]),"#ffd25a",.4)+glow(pl([[66,66],[66,92]]),"#ffd25a",.4)+glow(pl([[32,38],[68,38]]),"#ffd25a",.35);
 return{back:b,sil:s,det:d,sc:"rings",pal:"gold",sy:26}},
/* 6 Ignarok, der Magmadämon */
function(R){var s="",b="",d="",i;
 b+=poly([[32,42],[2,20],[8,38],[0,48],[12,52],[6,66],[32,58]])+poly([[68,42],[98,20],[92,38],[100,48],[88,52],[94,66],[68,58]]);
 b+=T([[32,42],[2,20]],[2.4,1.2])+T([[68,42],[98,20]],[2.4,1.2])+T([[30,48],[8,50]],[2,1])+T([[70,48],[92,50]],[2,1]);
 s+=poly([[30,36],[50,28],[70,36],[64,68],[36,68]]);
 s+=T([[42,68],[34,80],[38,92]],[10,9,7])+T([[58,68],[66,80],[62,92]],[10,9,7])+poly([[30,94],[42,94],[44,88]])+poly([[70,94],[58,94],[56,88]]);
 s+=T([[30,38],[18,34],[10,20],[14,8]],[9,8,6,4])+T([[70,38],[82,34],[90,20],[86,8]],[9,8,6,4])+poly([[14,8],[8,0],[16,4]])+poly([[14,8],[20,2],[18,10]])+poly([[86,8],[92,0],[84,4]])+poly([[86,8],[80,2],[82,10]]);
 s+=poly([[40,22],[50,14],[60,22],[58,34],[42,34]])+T([[43,20],[32,16],[26,8],[30,-2]],[6,5,3,1])+T([[57,20],[68,16],[74,8],[70,-2]],[6,5,3,1]);
 d+=eye(46,24,1.6,"#ffe27a")+eye(54,24,1.6,"#ffe27a");
 d+=glow(pl([[44,30],[48,32],[52,32],[56,30]]),"#ff7a1f",.6);
 d+=glow(pl([[38,40],[44,48],[40,56],[46,66]]),"#ff5a1f",.5)+glow(pl([[62,40],[56,50],[61,58],[55,66]]),"#ff5a1f",.5)+glow(pl([[50,36],[50,50],[52,64]]),"#ffb347",.45);
 d+=glow(pl([[18,34],[14,22]]),"#ff5a1f",.4)+glow(pl([[82,34],[86,22]]),"#ff5a1f",.4)+glow(pl([[36,72],[37,84]]),"#ff5a1f",.4)+glow(pl([[64,72],[63,84]]),"#ff5a1f",.4);
 d+="<ellipse cx='50' cy='94' rx='34' ry='4' fill='#ff7a1f' opacity='.6' filter='url(#GL)'/>";
 return{back:b,sil:s,det:d,sc:"fire",pal:"fire",sy:36}},
/* 7 Dünenschreck, der Wüstenskorpion */
function(R){var s="",b="",d="",i;
 b+=T([[62,64],[70,76],[78,92]],[2,1.6,1])+T([[56,66],[60,80],[66,94]],[2,1.6,1])+T([[24,60],[10,58],[4,46]],[5,4,3]);
 s+=el(46,64,19,9.5)+el(30,63,9,7)+el(62,64,10,8);
 s+=T([[60,66],[74,60],[84,44],[80,24],[64,14],[54,20]],[10,8,7,6,5,3.4]);
 for(i=0;i<5;i++){var q=[[66,64],[76,58],[82,44],[78,26],[66,17]][i];s+=ci(q[0],q[1],4.4-i*.3)}
 s+=poly([[50,16],[58,18],[62,24],[56,36],[52,28]]);
 s+=T([[30,58],[20,54],[12,42]],[6,5,4])+poly([[12,42],[4,30],[13,36],[18,28],[20,42]])+poly([[12,42],[2,40],[10,46]]);
 var Lg=[[[36,70],[28,80],[22,92]],[[42,72],[38,84],[34,95]],[[50,72],[52,84],[54,95]],[[56,70],[62,82],[68,93]]];
 Lg.forEach(function(p){s+=T(p,[4,3,1.6])});
 d+=eye(27,60,.9,"#ffd25a")+eye(32,59.5,.9,"#ffd25a")+eye(30,56,.7,"#ffd25a");
 d+=glow(pl([[58,32],[56,38]]),"#b6ff5a",.5)+"<circle cx='56' cy='40' r='1' fill='#b6ff5a'/>";
 for(i=0;i<5;i++)d+="<path d='M"+F(66+i*2)+","+F(66-i*10)+" l4,-3' stroke='#2a1706' stroke-width='.4' opacity='.7'/>";
 for(i=0;i<26;i++)d+="<circle cx='"+F(R()*100)+"' cy='"+F(70+R()*26)+"' r='"+F(.3+R()*.5)+"' fill='#ffd9a0' opacity='"+F(.3+R()*.5)+"'/>";
 return{back:b,sil:s,det:d,sc:"peaks",pal:"krieger",sy:38}},
/* 8 Der Erntemann */
function(R){var s="",b="",d="",i;
 for(i=0;i<6;i++){var x=6+R()*88,y=6+R()*40;b+=poly([[x-3,y],[x,y-2],[x+3,y],[x+1.4,y+1.2],[x,y+.4],[x-1.4,y+1.2]])+poly([[x-5,y-1.4],[x-3,y]])}
 s+=poly([[36,92],[40,42],[50,36],[60,42],[66,92],[60,86],[56,94],[50,87],[44,94],[40,86]]);
 s+=poly([[38,44],[28,56],[34,60],[40,52]])+T([[60,44],[70,52],[76,44]],[4,3,2.4]);
 s+=T([[78,94],[76,44],[74,12]],[2.6,2.4,2.2]);
 s+="<path d='M74,12 Q52,-2 32,22 Q50,8 72,20Z'/>";
 s+=el(50,32,9.5,8.5)+"<rect x='49' y='20' width='3' height='4'/>";
 s+=el(50,23,16,3)+poly([[40,23],[44,6],[56,6],[60,23]])+poly([[44,8],[56,8],[58,4],[42,4]]);
 for(i=0;i<8;i++)s+=poly([[38+i*3,66],[39+i*3,78],[40.4+i*3,66]]);
 d+="<path d='M44,29 L47,34 L41,34Z M56,29 L59,34 L53,34Z' fill='#ffa63a'/><path d='M44,38 L47,36 L50,39 L53,36 L56,38 L53,40 L50,38 L47,40Z' fill='#ffa63a'/>";
 d+="<ellipse cx='50' cy='33' rx='9' ry='8' fill='#ff8a1f' opacity='.3' filter='url(#GL)'/>";
 d+=glow(pl([[74,14],[52,6],[34,22]]),"#e6e0ff",.45);
 for(i=0;i<8;i++)d+="<path d='M"+F(44+R()*14)+",94 l"+F((R()-.5)*3)+",-5' stroke='#d6a63a' stroke-width='.35' opacity='.8'/>";
 return{back:b,sil:s,det:d,sc:"ruins",pal:"dawn",sy:46}},
/* 9 Nebelwitwe */
function(R){var s="",b="",d="",i;
 for(i=0;i<5;i++)b+=el(16+R()*68,70+R()*24,16+R()*14,2.4,(R()-.5)*18);
 s+="<path d='M50,10 Q38,12 36,26 Q34,40 30,58 Q26,76 10,92 L16,94 L22,88 L30,96 L38,90 L46,98 L54,91 L62,97 L70,89 L78,95 L84,88 L90,92 Q76,76 70,58 Q66,40 64,26 Q62,12 50,10Z'/>";
 s+=T([[38,42],[26,52],[16,62],[12,70]],[4,3,2,1.2])+T([[62,42],[74,48],[82,56],[84,62]],[4,3,2,1.2]);
 s+=T([[12,70],[6,76]],[1.4,.6])+T([[12,70],[10,78]],[1.4,.6])+T([[12,70],[14,79]],[1.4,.6])+T([[84,62],[90,66]],[1.4,.6])+T([[84,62],[88,70]],[1.4,.6])+T([[84,62],[84,71]],[1.4,.6]);
 s+="<rect x='82' y='66' width='5' height='8'/>"+poly([[81,66],[84.5,62],[88,66]])+"<rect x='83.4' y='72' width='2.4' height='1.6'/>";
 for(i=0;i<10;i++)s+=el(8+R()*84,40+R()*50,1.4+R()*2,.5,(R()-.5)*60);
 d+="<ellipse cx='50' cy='24' rx='8' ry='9' fill='#02030a'/>"+eye(46.4,24,1.3,"#bff6ee")+eye(53.6,24,1.3,"#bff6ee");
 d+="<circle cx='84.5' cy='70' r='9' fill='#e6ff9a' opacity='.45' filter='url(#GL)'/><rect x='82.6' y='67' width='3.8' height='6' fill='#fff7b0'/>";
 d+=glow(pl([[42,56],[34,70],[28,84]]),"#bff6ee",.3)+glow(pl([[58,56],[66,70],[72,84]]),"#bff6ee",.3);
 for(i=0;i<3;i++)d+="<path d='M"+F(8+R()*30)+","+F(60+R()*26)+" q10,-4 20,0 q10,4 20,0' stroke='#cfe8e0' stroke-width='.5' fill='none' opacity='.45'/>";
 return{back:b,sil:s,det:d,sc:"forest",pal:"night",sy:30}},
/* 10 Mondschlund, der Fenrir */
function(R){var s="",b="",d="",i;
 b+=poly([[44,26],[50,4],[58,24]])+poly([[56,20],[64,6],[70,26]]);
 for(i=0;i<9;i++){var x=62+i*3.8,y=34+i*3.4;b+=poly([[x-3,y+6],[x+9,y-4],[x+5,y+10]])}
 s+="<path d='M8,56 L12,48 L28,44 L36,38 L42,28 L46,24 L50,8 L56,24 L62,10 L66,30 L82,36 L94,54 L96,94 L22,94 L28,80 L20,72 L10,64Z'/>";
 s+=poly([[10,62],[30,70],[42,76],[36,84],[18,74]]);
 for(i=0;i<8;i++){var x2=64+i*4,y2=34+i*5;s+=poly([[x2-3,y2+4],[x2+10,y2-6],[x2+6,y2+10]])}
 d+=eye(37,38,1.9,"#ffe14a");
 for(i=0;i<5;i++)d+=poly([[14+i*4.6,54],[16.2+i*4.6,60],[18.4+i*4.6,54]]).replace("<path","<path fill='#f4f0e6'");
 for(i=0;i<4;i++)d+=poly([[16+i*5.4,67],[18.4+i*5.4,62],[20.8+i*5.4,67]]).replace("<path","<path fill='#f4f0e6'");
 d+=glow(pl([[44,44],[50,50],[48,60]]),"#c9d6ff",.3)+"<path d='M54,46 l5,10 M58,44 l5,10 M62,43 l5,10' stroke='#05070d' stroke-width='.7'/>";
 d+="<ellipse cx='12.4' cy='53' rx='1.6' ry='1' fill='#05070d'/>";
 return{back:b,sil:s,det:d,sc:"peaks",pal:"night",sy:32}},
/* 11 Kerzenlich */
function(R){var s="",b="",d="",i;
 b+=T([[42,24],[36,14],[26,10]],[3,2,1])+T([[38,18],[34,6]],[2.4,1])+T([[36,14],[26,18]],[2.4,1])+T([[58,24],[64,14],[74,10]],[3,2,1])+T([[62,18],[66,6]],[2.4,1])+T([[64,14],[74,18]],[2.4,1]);
 s+=poly([[34,94],[40,46],[50,40],[60,46],[66,94],[58,90],[50,95],[42,90]]);
 s+=poly([[32,50],[40,44],[40,56]])+poly([[68,50],[60,44],[60,56]])+poly([[28,48],[24,38],[34,46]])+poly([[72,48],[76,38],[66,46]]);
 s+=el(50,31,7.4,8.2)+poly([[45,36],[55,36],[53,42],[47,42]]);
 s+=T([[44,26],[38,16],[28,10],[22,4]],[3.4,2.6,2,1])+T([[56,26],[62,16],[72,10],[78,4]],[3.4,2.6,2,1])+T([[39,16],[32,22],[24,22]],[2,1.6,1])+T([[61,16],[68,22],[76,22]],[2,1.6,1])+T([[28,10],[28,2]],[1.8,.8])+T([[72,10],[72,2]],[1.8,.8]);
 s+=T([[40,50],[30,60],[22,56]],[4,3,2])+T([[60,52],[72,56],[78,50]],[4,3,2]);
 s+=T([[82,94],[80,30]],[2.2,2.2])+ci(80,26,4.4)+poly([[76,26],[80,16],[84,26]]);
 s+="<rect x='20' y='-2' width='3' height='5'/><rect x='76' y='-2' width='3' height='5'/><rect x='26.5' y='6' width='3' height='5'/><rect x='70.5' y='6' width='3' height='5'/><rect x='21' y='1' width='3' height='4'/><rect x='76.6' y='1' width='3' height='4'/>";
 d+=eye(47,29,1.3,"#9fe8ff")+eye(53,29,1.3,"#9fe8ff");
 [[21.5,-2],[77.5,-2],[28,6],[72,6],[22.5,1],[78,1]].forEach(function(q){d+="<circle cx='"+q[0]+"' cy='"+(q[1]-3)+"' r='4.4' fill='#ffd25a' opacity='.45' filter='url(#GL)'/>"+flame(q[0],q[1]-.6,4.6,"#ffb347")});
 d+="<circle cx='80' cy='26' r='6' fill='#9fe8ff' opacity='.5' filter='url(#GL)'/><circle cx='80' cy='26' r='3' fill='#dff8ff'/>";
 d+=glow(pl([[42,60],[40,76],[38,90]]),"#9fe8ff",.3)+glow(pl([[58,60],[60,76],[62,90]]),"#9fe8ff",.3);
 for(i=0;i<24;i++)d+="<circle cx='"+F(R()*100)+"' cy='"+F(8+R()*80)+"' r='"+F(.3+R()*.5)+"' fill='#e8f6ff' opacity='"+F(.4+R()*.6)+"'/>";
 return{back:b,sil:s,det:d,sc:"ruins",pal:"ice",sy:40}}
];

BU.BOSS_N=B.length;
BU.bossArt=function(idx,o){o=o||{};idx=((idx%B.length)+B.length)%B.length;var R=rng("boss"+idx+(o.seed||"")),bs=B[idx](R),pal=BU.PAL[bs.pal]||BU.PAL.night,id="bo"+A.id(),
  hz=mix(pal[1],pal[2],.4),defs="",s="",i,sy=bs.sy,rim=mix(pal[2],"#ffffff",.25);
 var L=function(k,n){return mix(hz,DARK,Math.min(.97,(k+.7)/(n+.2)))},mi=0,M=function(y,h,c,op){var m=A.mistG(id+"m"+(mi++),y,h,c,op);defs+=m.def;return m.use};
 defs+="<filter id='"+id+"g' x='-50%' y='-50%' width='200%' height='200%'><feGaussianBlur stdDeviation='1.1'/></filter>";
 defs+="<linearGradient id='"+id+"' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='"+mix(pal[0],DARK,.35)+"'/><stop offset='.5' stop-color='"+pal[0]+"'/><stop offset='.85' stop-color='"+mix(pal[0],pal[1],.8)+"'/><stop offset='1' stop-color='"+hz+"'/></linearGradient>";
 defs+="<linearGradient id='"+id+"b' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='"+mix(pal[1],DARK,.78)+"'/><stop offset='1' stop-color='"+mix(DARK,"#000000",.4)+"'/></linearGradient>";
 defs+="<linearGradient id='"+id+"k' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='"+mix(pal[0],DARK,.72)+"'/><stop offset='1' stop-color='"+DARK+"'/></linearGradient>";
 defs+="<linearGradient id='"+id+"v' x1='0' y1='0' x2='0' y2='1'><stop offset='.6' stop-color='#000' stop-opacity='0'/><stop offset='1' stop-color='#000' stop-opacity='.65'/></linearGradient><radialGradient id='"+id+"q' cx='.5' cy='.5' r='.75'><stop offset='.5' stop-color='#000' stop-opacity='0'/><stop offset='1' stop-color='#000' stop-opacity='.6'/></radialGradient>";
 defs+=A.radial(id+"s",50,sy,40,pal[2],.95,true)+A.radial(id+"a",50,60,52,pal[2],.5,true);
 s+="<rect width='100' height='100' fill='url(#"+id+")'/>";
 for(i=0;i<34;i++)s+="<circle cx='"+F(R()*100)+"' cy='"+F(R()*50)+"' r='"+F(.12+R()*.35)+"' fill='#fff' opacity='"+F(.2+R()*.6)+"'/>";
 s+=A.clouds(R,pal,6,6,46,.3);
 s+="<circle cx='50' cy='"+sy+"' r='42' fill='url(#"+id+"s)'/>";
 s+=A.rays(id+"s",50,sy,R,7).replace(/url\(#[^)]*\)/g,"url(#"+id+"s)");
 if(bs.sc==="peaks")s+=A.ridge(R,66,30,L(0,4),9,true,mix(pal[2],"#ffffff",.55))+M(54,26,hz,.5)+A.ridge(R,78,20,L(1,4),11,true);
 else if(bs.sc==="forest")s+=A.pines(R,72,24,16,34,L(0,4),-4,104)+M(56,22,hz,.5)+A.pines(R,84,18,20,40,L(1,4),-4,104);
 else if(bs.sc==="ruins"||bs.sc==="rings")s+=A.ridge(R,74,12,L(0,4),12)+M(62,22,hz,.5)+[8,22,78,92].map(function(p0,k){var h=20+R()*22;return"<rect x='"+F(p0-3)+"' y='"+F(86-h)+"' width='6' height='"+F(h+20)+"' fill='"+L(1,3)+"'/>"}).join("");
 else if(bs.sc==="fire")s+=A.ridge(R,70,24,mix(L(0,4),"#2a0e06",.6),10,true)+M(62,24,pal[1],.55);
 else if(bs.sc==="bolt")s+=A.ridge(R,80,18,L(1,4),12,true)+M(64,20,hz,.4);
 else s+=A.ridge(R,74,12,L(0,4),12)+M(62,22,hz,.5);
 s+="<ellipse cx='50' cy='62' rx='46' ry='40' fill='url(#"+id+"a)'/>";
 var inner=function(str){return str.replace(/url\(#GL\)/g,"url(#"+id+"g)")};
 s+="<g fill='url(#"+id+"k)' opacity='.9'>"+bs.back+"</g>";
 s+="<g fill='"+rim+"' opacity='.85' transform='translate(-.75,-.9)'>"+bs.sil+"</g>";
 s+="<g fill='url(#"+id+"b)'>"+bs.sil+"</g>";
 s+="<g>"+inner(bs.det)+"</g>";
 s+=M(78,20,hz,.6)+A.hills(R,96,6,DARK,9)+A.embers(R,pal,18);
 s+="<rect width='100' height='100' fill='url(#"+id+"v)'/><rect width='100' height='100' fill='url(#"+id+"q)'/>";
 return"<svg class='art boss' viewBox='0 0 100 100' preserveAspectRatio='"+(o.small?"xMidYMin":"xMidYMid")+" slice' xmlns='http://www.w3.org/2000/svg' aria-hidden='true'><defs>"+defs+"</defs>"+s+"</svg>"};
})();
