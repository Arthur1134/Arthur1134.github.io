(()=>{
/* Mole Bonk Garden - base: canvas, bitmap font, text, particles, UI widgets (shared Retro Gaming Dad pixel kit) */
const cv=document.getElementById('c'),cx=cv.getContext('2d');
let H=384,CSS=1,CW=216,VW=216;
// portrait only: logical width 216, height 384..470 (taller phones get extra height); desktop shows the same column with side panels
function resize(){const vw=innerWidth,vh=innerHeight,asp=vh/vw;
 H=clamp(Math.round(W*asp),384,470);VW=W;
 const cw=Math.min(vw,vh*W/H),ch=cw*H/W;CSS=cw/W;CW=cw;
 cv.width=W;cv.height=H;cv.style.width=cw+'px';cv.style.height=ch+'px';cv.style.left=((vw-cw)/2)+'px';cv.style.top=((vh-ch)/2)+'px';
 const side=(vw-cw)/2;const wide=side>130;document.body.classList.toggle('wide',wide);document.body.style.setProperty('--sw',Math.max(0,side-16)+'px');
 cx.imageSmoothingEnabled=false;UI.ox=0}

/* ---------- bitmap font 5x7 ---------- */
const FONT_SRC=`
A .###. #...# #...# ##### #...# #...# #...#
B ####. #...# #...# ####. #...# #...# ####.
C .#### #.... #.... #.... #.... #.... .####
D ####. #...# #...# #...# #...# #...# ####.
E ##### #.... #.... ####. #.... #.... #####
F ##### #.... #.... ####. #.... #.... #....
G .#### #.... #.... #..## #...# #...# .####
H #...# #...# #...# ##### #...# #...# #...#
I .###. ..#.. ..#.. ..#.. ..#.. ..#.. .###.
J ..### ...#. ...#. ...#. ...#. #..#. .##..
K #...# #..#. #.#.. ##... #.#.. #..#. #...#
L #.... #.... #.... #.... #.... #.... #####
M #...# ##.## #.#.# #.#.# #...# #...# #...#
N #...# ##..# #.#.# #..## #...# #...# #...#
O .###. #...# #...# #...# #...# #...# .###.
P ####. #...# #...# ####. #.... #.... #....
Q .###. #...# #...# #...# #.#.# #..#. .##.#
R ####. #...# #...# ####. #.#.. #..#. #...#
S .#### #.... #.... .###. ....# ....# ####.
T ##### ..#.. ..#.. ..#.. ..#.. ..#.. ..#..
U #...# #...# #...# #...# #...# #...# .###.
V #...# #...# #...# #...# #...# .#.#. ..#..
W #...# #...# #...# #.#.# #.#.# ##.## #...#
X #...# #...# .#.#. ..#.. .#.#. #...# #...#
Y #...# #...# .#.#. ..#.. ..#.. ..#.. ..#..
Z ##### ....# ...#. ..#.. .#... #.... #####
0 .###. #...# #..## #.#.# ##..# #...# .###.
1 ..#.. .##.. ..#.. ..#.. ..#.. ..#.. .###.
2 .###. #...# ....# ...#. ..#.. .#... #####
3 .###. #...# ....# ..##. ....# #...# .###.
4 ...#. ..##. .#.#. #..#. ##### ...#. ...#.
5 ##### #.... ####. ....# ....# #...# .###.
6 ..##. .#... #.... ####. #...# #...# .###.
7 ##### ....# ...#. ..#.. .#... .#... .#...
8 .###. #...# #...# .###. #...# #...# .###.
9 .###. #...# #...# .#### ....# ...#. .##..
. ..... ..... ..... ..... ..... .##.. .##..
, ..... ..... ..... ..... .##.. ..#.. .#...
: ..... .##.. .##.. ..... .##.. .##.. .....
! ..#.. ..#.. ..#.. ..#.. ..#.. ..... ..#..
? .###. #...# ....# ...#. ..#.. ..... ..#..
+ ..... ..#.. ..#.. ##### ..#.. ..#.. .....
- ..... ..... ..... ##### ..... ..... .....
x ..... ..... #...# .#.#. ..#.. .#.#. #...#
/ ....# ....# ...#. ..#.. .#... #.... #....
% ##..# ##..# ...#. ..#.. .#... #..## #..##
' ..#.. ..#.. .#... ..... ..... ..... .....
( ...#. ..#.. .#... .#... .#... ..#.. ...#.
) .#... ..#.. ...#. ...#. ...#. ..#.. .#...
< ...#. ..#.. .#... #.... .#... ..#.. ...#.
> .#... ..#.. ...#. ....# ...#. ..#.. .#...
= ..... ##### ..... ##### ..... ..... .....
* ..... #.#.# .###. ##### .###. #.#.# .....
`;
const GL={};for(const ln of FONT_SRC.trim().split('\n')){const p=ln.trim().split(' ');GL[p[0]]=p.slice(1).join('')}
GL[' ']='.'.repeat(35);
const tcache=new Map();
function textImg(s,col,sc){const k=s+'|'+col+'|'+sc;let c=tcache.get(k);if(c)return c;
 c=document.createElement('canvas');c.width=Math.max(1,(s.length*6-1)*sc);c.height=7*sc;const g=c.getContext('2d');g.fillStyle=col;
 for(let i=0;i<s.length;i++){const gl=GL[s[i]];if(!gl)continue;for(let j=0;j<35;j++)if(gl[j]==='#')g.fillRect((i*6+j%5)*sc,((j/5)|0)*sc,sc,sc)}
 if(tcache.size>900)tcache.clear();tcache.set(k,c);return c}
function tw(s,sc){return(String(s).length*6-1)*(sc||1)}
const TR={on:false,list:[],boxes:[]};
function T(s,x,y,sc,col,al,sh){s=String(s).toUpperCase();sc=sc||1;col=col||'#fff';const w=tw(s,sc);let px=al==='c'?x-w/2:al==='r'?x-w:x;px=Math.round(px);y=Math.round(y);
 if(sh!==null&&sh!==false){const o=sh&&typeof sh==='object'?sh:null;const so=sc>=4?2:1;cx.drawImage(textImg(s,(o&&o.c)||'#10163a',sc),px+so,y+so)}
 cx.drawImage(textImg(s,col,sc),px,y);
 // text registry for the layout audit (tools/layout-audit.mjs); positions are in the current 216-wide logical space
 if(TR.on){const m=cx.getTransform();const ww=w+(sh!==null&&sh!==false?1:0),hh=7*sc+(sh!==null&&sh!==false?1:0);
  const xs=[px,px+ww].map(X=>m.a*X+m.c*y+m.e),xe=[px,px+ww].map(X=>m.a*X+m.c*(y+hh)+m.e);
  const ys=[y,y+hh].map(Y=>m.b*px+m.d*Y+m.f),ye=[y,y+hh].map(Y=>m.b*(px+ww)+m.d*Y+m.f);
  const x0=Math.min(...xs,...xe),x1=Math.max(...xs,...xe),y0=Math.min(...ys,...ye),y1=Math.max(...ys,...ye);
  TR.list.push({s,x:x0,y:y0,w:x1-x0,h:y1-y0,sc})}}
function TB(kind,x,y,w,h,id){if(TR.on){const m=cx.getTransform();TR.boxes.push({kind,id:id||'',x:m.a*x+m.c*y+m.e,y:m.b*x+m.d*y+m.f,w:w*Math.abs(m.a),h:h*Math.abs(m.d)})}}
/* shared fit-text helper: draws s centred/left/right inside maxW with `pad` px padding on each side.
   Integer bitmap scales only, so it first tries the requested scale, then smaller scales, then wraps onto up to maxLines lines.
   Returns the number of lines drawn (line pitch 8*sc+1). */
function fitWrap(s,maxW,sc){if(String(s).includes('\n'))return String(s).toUpperCase().split('\n').flatMap(p=>fitWrap(p,maxW,sc));const words=String(s).toUpperCase().split(/\s+/).filter(Boolean).flatMap(w=>/.-./.test(w)?w.split(/(?<=-)/):[w]);const out=[];let cur='';
 for(const wd of words){const t=cur?(cur.endsWith('-')?cur+wd:cur+' '+wd):wd;if(cur&&tw(t,sc)>maxW){out.push(cur);cur=wd}else cur=t}if(cur)out.push(cur);return out.length?out:['']}
function fitLayout(s,maxW,o){o=o||{};const pad=o.pad==null?6:o.pad,avail=maxW-2*pad;const maxSc=o.sc||1,minSc=o.minSc||1,maxLines=o.maxLines||1;
 if(!String(s).includes('\n'))for(let sc=maxSc;sc>=minSc;sc--){if(tw(String(s).toUpperCase(),sc)<=avail)return{lines:[String(s).toUpperCase()],sc}}
 for(let sc=maxSc;sc>=minSc;sc--){const L=fitWrap(s,avail,sc);if(L.length<=maxLines&&L.every(l=>tw(l,sc)<=avail))return{lines:L,sc}}
 let L=fitWrap(s,avail,minSc);
 // too many lines for the allowed count: keep the text on maxLines lines and condense horizontally instead of overflowing
 if(L.length>maxLines){if(maxLines===1&&!String(s).includes('\n'))L=[String(s).toUpperCase()];else L=L.slice(0,maxLines-1).concat([L.slice(maxLines-1).join(' ')])}
 // a single word wider than the box: condense it horizontally (pixel-crisp enough at >=0.6) instead of overflowing
 return{lines:L,sc:minSc,squash:L.map(l=>{const w=tw(l,minSc);return w>avail?Math.max(.5,avail/w):1})}}
function fitText(s,x,y,maxW,o){o=o||{};const L=fitLayout(s,maxW,o);const pitch=o.pitch||(8*L.sc+1);
 L.lines.forEach((ln,i)=>{const q=L.squash?L.squash[i]:1;if(q<1){if(TR.on)(TR.sq=TR.sq||[]).push([ln,+q.toFixed(2)]);cx.save();cx.translate(Math.round(x),0);cx.scale(q,1);cx.translate(-Math.round(x),0)}
  T(ln,x,y+i*pitch,L.sc,o.col||'#fff',o.al||'c',o.sh===undefined?null:o.sh);if(q<1)cx.restore()});return L.lines.length}
function fitHeight(s,maxW,o){const L=fitLayout(s,maxW,o);return L.lines.length*(o&&o.pitch||(8*L.sc+1))}
const R=(x,y,w,h,c)=>{cx.fillStyle=c;cx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
const OUT='#2b1b2f';
function mix(a,b,t){const pa=parseInt(a.slice(1),16),pb=parseInt(b.slice(1),16);const r=(pa>>16&255)*(1-t)+(pb>>16&255)*t,g=(pa>>8&255)*(1-t)+(pb>>8&255)*t,bl=(pa&255)*(1-t)+(pb&255)*t;return'#'+((1<<24)+(Math.round(r)<<16)+(Math.round(g)<<8)+Math.round(bl)).toString(16).slice(1)}

const PT=[];let shake=0,flash=0,flashCol='#fff';
function spawn(n,x,y,o){for(let i=0;i<n&&PT.length<420;i++){const a=(o.a0!=null?o.a0:0)+Math.random()*(o.a1!=null?o.a1:6.283),s=(o.s0||10)+Math.random()*(o.s1||30);
  PT.push({x:x+(Math.random()-.5)*(o.sx||0),y:y+(Math.random()-.5)*(o.sy||0),vx:Math.cos(a)*s+(o.vx||0),vy:Math.sin(a)*s+(o.vy||0),g:o.g||0,life:(o.l0||.3)+Math.random()*(o.l1||.3),max:0,col:o.cols?o.cols[(Math.random()*o.cols.length)|0]:(o.col||'#fff'),sz:o.sz||1,sq:!!o.sq})}
 for(const p of PT)if(!p.max)p.max=p.life}
function floatText(s,x,y,col){PT.push({txt:s,x,y,vx:0,vy:-26,g:0,life:.8,max:.8,col:col||'#fff'})}
function stepParticles(dt){for(let i=PT.length-1;i>=0;i--){const p=PT[i];p.life-=dt;if(p.life<=0){PT.splice(i,1);continue}p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}
 if(shake>0)shake=Math.max(0,shake-dt*14);if(flash>0)flash=Math.max(0,flash-dt*3)}
function drawParticles(camY){for(const p of PT){const sy=p.y-camY,a=clamp(p.life/p.max*1.5,0,1);cx.globalAlpha=a;
  if(p.txt){T(p.txt,Math.round(p.x),Math.round(sy),1,p.col,'c')}else if(p.sq){const s=p.sz*(.4+.6*p.life/p.max);R(p.x-s/2,sy-s/2,s,s,p.col)}else R(p.x,sy,p.sz,p.sz,p.col);cx.globalAlpha=1}}
const UI={hits:[],press:null,scroll:{},lastDown:null,ox:0,off:0};
const C={yellow:['#ffcf3a','#c9921f','#fff0a0'],green:['#4fd05a','#2b8f3a','#a8f5a0'],blue:['#4a8fe8','#2b5cb0','#a8d0ff'],red:['#ee5a4a','#a8352b','#ffb0a0'],orange:['#ff9a3a','#c9601f','#ffd0a0'],grey:['#7a86a8','#4a5478','#b8c2de'],pink:['#ee6ac0','#a83a8a','#ffb8ee'],dark:['#2a3560','#18204a','#4a5a90'],purple:['#9a6ae8','#5a3a9a','#d0b8ff']};
function panel(x,y,w,h,col){col=col||'#1a2552';TB('panel',x,y,w,h);R(x-1,y-1,w+2,h+2,OUT);R(x,y,w,h,col);R(x,y,w,1,mix(col,'#ffffff',.25));R(x,y+h-1,w,1,mix(col,'#000000',.3))}
/* button text: label (+ optional sub line) fitted inside the button.
   Candidates in preference order: label at requested scale + 1-line sub; + 2-line wrapped sub; smaller label scale...
   The first candidate whose lines all fit the width and whose block fits the button face (above the 3px bottom shade) wins. */
function fitBtnText(label,sub,x,y,w,h,sc0,ip,col,sh,pad){
 pad=pad==null?5:pad;const avail=w-2*pad-(ip||0);let pick=null,fallback=null;
 outer:for(let lsc=sc0;lsc>=1;lsc--)for(let subL=1;subL<=2;subL++){
  const Ls=fitLayout(label,avail+2*pad,{sc:lsc,minSc:lsc,pad:pad,maxLines:sub?1:2});
  const Lt=sub?fitLayout(sub,w-(ip||0),{pad:pad,maxLines:subL}):null;
  const okW=Ls.lines.every(l=>tw(l,Ls.sc)<=avail)&&(!Lt||Lt.lines.every((l,k)=>tw(l,Lt.sc)*(Lt.squash?Lt.squash[k]:1)<=w-2*pad-(ip||0)));
  const hL=Ls.lines.length*7*Ls.sc+(Ls.lines.length-1)*2,hT=Lt?Lt.lines.length*7+(Lt.lines.length-1)*1:0;
  const tot=hL+(Lt?2+hT:0);
  const c={Ls,Lt,hL,tot};
  if(!fallback||tot<fallback.tot)fallback=c;
  if(okW&&tot<=h-3){pick=c;break outer}}
 const{Ls,Lt,hL,tot}=pick||fallback;
 const ty=y+Math.floor((h-3-tot)/2);
 const lcx=x+(ip||0)/2+w/2;
 Ls.lines.forEach((ln,k)=>drawSq(ln,lcx,ty+k*(7*Ls.sc+2),Ls.sc,col,'c',sh,Ls.squash?Ls.squash[k]:1));
 if(Lt){const sy=ty+hL+2;Lt.lines.forEach((ln,k)=>drawSq(ln,lcx,sy+k*8,Lt.sc,col,'c',sh,Lt.squash?Lt.squash[k]:1))}}
function drawSq(s,x,y,sc,col,al,sh,q){if(q&&q<1){cx.save();cx.translate(Math.round(x),0);cx.scale(q,1);cx.translate(-Math.round(x),0)}
 T(s,x,y,sc,col,al,sh);if(q&&q<1)cx.restore()}
function btn(id,x,y,w,h,label,cb,o){o=o||{};const c=C[o.col||'yellow'];const pr=UI.press&&UI.press.id===id&&UI.press.in;const dis=!!o.dis;const oy=pr?1:0;
 x=Math.round(x);y=Math.round(y);
 R(x-1,y-1+oy,w+2,h+2,OUT);R(x,y+oy,w,h,dis?'#59607a':c[0]);R(x,y+oy,w,2,dis?'#7a829c':c[2]);R(x,y+h-3+oy,w,3,dis?'#434a62':c[1]);
 TB('btn',x,y,w,h,id);
 fitBtnText(label,o.sub,x,y+oy,w,h,o.sc||2,o.icon?14:0,dis?'#c0c6da':'#ffffff',{c:dis?'#2d3348':c[1]},o.pad);
 if(o.icon)o.icon(x+8,y+oy+h/2);
 UI.hits.push({id,x:x+UI.ox,y,w,h,cb:dis?null:cb,dis})}
function hitAt(gx,gy){for(let i=UI.hits.length-1;i>=0;i--){const h=UI.hits[i];if(gx>=h.x&&gx<h.x+h.w&&gy>=h.y&&gy<h.y+h.h)return h}return null}
function iconHeart(x,y,on){const c=on?'#ff4d6a':'#3a2a4a';R(x-4,y-3,9,3,OUT);R(x-3,y-4,3,5,OUT);R(x+1,y-4,3,5,OUT);R(x-3,y-3,3,2,c);R(x+1,y-3,3,2,c);R(x-3,y-1,7,2,c);R(x-2,y+1,5,1,c);R(x-1,y+2,3,1,c);R(x-1,y+3,1,1,OUT);if(on)R(x-3,y-3,1,1,'#ffb0bd')}
const STAR_BM=['...#...','..###..','#######','.#####.','..###..','.##.##.','.#...#.'];
function drawBM(rows,x,y,col,sc){for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++)if(rows[j][i]==='#')R(x+i*sc,y+j*sc,sc,sc,col)}
function iconStar(x,y,on,s){s=Math.max(1,Math.round(s||1));const c=on?'#ffd23c':'#3a3f6a',o=on?'#a8651a':'#222644',x0=x-Math.floor(3.5*s),y0=y-Math.floor(3.5*s);
 for(const[dx,dy]of[[-1,0],[1,0],[0,-1],[0,1],[1,1],[-1,-1],[1,-1],[-1,1]])drawBM(STAR_BM,x0+dx*s,y0+dy*s,o,s);drawBM(STAR_BM,x0,y0,c,s);if(on)R(x0+3*s,y0+2*s,s,s,'#fff7c2')}
function iconLock(x,y){R(x-4,y-1,9,7,OUT);R(x-3,y,7,5,'#b8c2de');R(x-3,y-5,2,5,'#b8c2de');R(x+2,y-5,2,5,'#b8c2de');R(x-3,y-6,7,2,'#b8c2de');R(x,y+2,1,2,OUT)}
function iconRocket(x,y){R(x-2,y-6,5,10,OUT);R(x-1,y-5,3,8,'#fff');R(x-1,y-7,3,2,'#ee5a4a');R(x-4,y+1,2,4,'#ee5a4a');R(x+3,y+1,2,4,'#ee5a4a');R(x-1,y+4,3,2,'#ffb13c')}
function iconPlay(x,y){R(x-3,y-4,2,8,'#fff');R(x-1,y-3,2,6,'#fff');R(x+1,y-2,2,4,'#fff');R(x+3,y-1,1,2,'#fff')}
function bar(x,y,w,h,f,col,bg){R(x-1,y-1,w+2,h+2,OUT);R(x,y,w,h,bg||'#222a50');if(f>0)R(x,y,Math.max(1,Math.round(w*clamp(f,0,1))),h,col||'#4fd05a')}
function dim(a){cx.save();cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=a==null?.55:a;R(0,0,W,H,'#0a0614');cx.restore()}
function ttl(s,y,col){const sc=s.length*18-3>W-10?2:3;T(s,W/2,y+(sc===2?3:0),sc,col||'#ffd23c','c',{c:'#7a3a1a'})}
function backBtn(cb,label){btn('back',W/2-40,384-30,80,22,label||'BACK',()=>{Audio_.play('back');cb()},{col:'grey',sc:2})}
const offY=()=>Math.max(0,(H-384)/2);

/* Mole Bonk Garden - core data: gardens, critters, levels, upgrades, cosmetics, save */
const W=216;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const todayKey=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const hashStr=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};

/* 3x3 holes (layout units, 384-tall play area) */
const HOLES=[];for(let r=0;r<3;r++)for(let c=0;c<3;c++)HOLES.push({x:44+c*64,y:178+r*64});
const GARDENS=[
 {name:'VEGGIE PATCH',sky:['#7ad0ff','#d8f4ff'],grass:['#5cc84a','#3f9a34','#86e06a'],dirt:['#8a5a34','#5a3a20','#b07a48'],deco:'veg',music:'veggie',king:'CARROT KING'},
 {name:'SUNFLOWER MEADOW',sky:['#ffb860','#ffe6a0'],grass:['#9ad048','#6a9a2c','#c4ec6a'],dirt:['#9a6a3a','#6a4424','#c08a50'],deco:'sun',music:'meadow',king:'SUNNY KING'},
 {name:'MUSHROOM GROVE',sky:['#5a3a8a','#c07ac0'],grass:['#3a8a6a','#246050','#5ab08a'],dirt:['#6a4a5a','#3a2838','#8a6a7a'],deco:'shroom',music:'grove',king:'SHROOM KING'}];
/* critters: pts = base points, good = should be bonked, hp = hits */
const CRIT={
 mole:{pts:1,good:true,hp:1,name:'MOLE'},
 helmet:{pts:3,good:true,hp:2,name:'HARD HAT MOLE'},
 gold:{pts:5,good:true,hp:1,name:'GOLDEN MOLE',up:.7},
 bomb:{pts:-5,good:false,hp:1,name:'BOMB MOLE'},
 bunny:{pts:-3,good:false,hp:1,name:'BUNNY'},
 king:{pts:4,good:true,hp:1,name:'KING MOLE',up:1.1}};
const CKEYS=['mole','helmet','gold','bomb','bunny','king'];

/* upgrades: quick swing (shorter hammer cooldown), sticky dirt (moles stay up longer), lucky seeds (more golden moles), extra time */
const UPG={
 swing:{name:'QUICK SWING',desc:'FASTER HAMMER',cost:[60,160,380,760,1400]},
 sticky:{name:'STICKY DIRT',desc:'MOLES STAY UP LONGER',cost:[80,200,460,900,1600]},
 lucky:{name:'LUCKY SEEDS',desc:'MORE GOLDEN MOLES',cost:[70,180,420,820,1500]},
 time:{name:'EXTRA TIME',desc:'+2 S PER ROUND',cost:[90,220,500,980,1700]}};
const UKEYS=['swing','sticky','lucky','time'];
const HAMMERS=[
 {id:'wood',name:'WOODEN MALLET',cost:0,head:'#b07a48',hi:'#d8a070',handle:'#7a4a24'},
 {id:'red',name:'RED SQUEAKY',cost:150,head:'#ee5a4a',hi:'#ffb0a0',handle:'#ffcf3a'},
 {id:'frying',name:'FRYING PAN',cost:300,head:'#4a5478',hi:'#b8c2de',handle:'#2a2a3a',pan:1},
 {id:'carrot',name:'GIANT CARROT',cost:450,head:'#ff9a3a',hi:'#ffd0a0',handle:'#4fd05a',carrot:1},
 {id:'gold',name:'GOLDEN HAMMER',cost:900,head:'#ffcf3a',hi:'#fff0a0',handle:'#a8651a'},
 {id:'rubber',name:'RUBBER CHICKEN',cost:1200,head:'#fff0a0',hi:'#ffffff',handle:'#ff9a3a',chicken:1}];
const BOOSTERS={slow:{name:'SLOW-MO',desc:'8 S OF SLOW MOLES',cost:40},frenzy:{name:'FRENZY',desc:'8 S OF DOUBLE POINTS',cost:50}};

/* ---------- levels: 3 gardens x 10 ---------- */
const LTYPE=['score','count','score','count','nomiss','count','score','nomiss','score','boss'];
function baseGear(g){return{swing:g,sticky:g,lucky:g,time:0}}
function levelSpec(id){const g=Math.floor(id/10),i=id%10,d=id/29;
 const type=LTYPE[i];const sp={id,mode:'level',garden:g,idx:i,type,seed:1000+id*7919,dur:type==='boss'?45:40,
  iv:lerp(.95,.5,d),up:lerp(1.3,.78,d),dbl:lerp(.05,.3,d),
  wt:{mole:10,helmet:i>=3||g>0?lerp(1,4,d):0,gold:1.1,bomb:id>=2?lerp(.8,2.6,d):0,bunny:g>=1?lerp(1,2.6,d):0}};
 if(type==='count'){const kinds=['mole','helmet','gold'];sp.target=kinds[(i===1?0:i===3?1:2)];if(sp.target==='helmet')sp.wt.helmet=Math.max(sp.wt.helmet,4.5);if(sp.target==='gold')sp.wt.gold=3.5;}
 if(type==='boss'){sp.bossHp=(typeof CAL!=='undefined'&&CAL.goal[id])||10;sp.wt.mole=6}
 if(type==='nomiss')sp.maxMiss=(typeof CAL!=='undefined'&&CAL.mm&&CAL.mm[id])||4;
 return sp}
function endlessSpec(){return{id:-1,mode:'endless',garden:0,type:'endless',seed:(Math.random()*1e9)|0,dur:0,iv:1.1,up:1.45,dbl:.05,wt:{mole:10,helmet:1,gold:1.1,bomb:.8,bunny:.6},hearts:5}}
function dailySpec(key,maxG){const h=hashStr('mole'+key);const g=h%(maxG+1);const d=.25+((h>>>8)%50)/100;
 return{id:-2,mode:'daily',garden:g,type:'score',seed:h%1e9,dur:40,iv:lerp(.95,.5,d),up:lerp(1.3,.78,d),dbl:lerp(.05,.3,d),wt:{mole:10,helmet:lerp(1,4,d),gold:1.1,bomb:lerp(.8,2.6,d),bunny:g>=1?lerp(1,2.6,d):.6},daily:key,dd:d}}
function objText(sp){const C_=(typeof CAL!=='undefined'&&CAL.goal)||{};
 switch(sp.type){case'score':return'SCORE '+goalOf(sp)+' POINTS';case'count':return'BONK '+goalOf(sp)+' '+CRIT[sp.target].name+'S';
  case'nomiss':return'SCORE '+goalOf(sp)+', MISS '+sp.maxMiss+' OR LESS';case'boss':return'BONK THE '+GARDENS[sp.garden].king+'!';case'endless':return'5 HEARTS. DO NOT LET MOLES GET AWAY!'}return''}
function goalOf(sp){if(sp.mode==='daily')return CAL.daily(sp.dd,sp.garden);if(sp.type==='boss')return sp.bossHp;return(CAL.goal[sp.id]||10)}
function starGoals(sp){const g=goalOf(sp);if(sp.type==='score'||sp.type==='nomiss')return[g,Math.round(g*1.25),Math.round(g*1.5)];return null}

/* ---------- save ---------- */
const SAVE_KEY='moleBonkGarden.v1';
const store=(()=>{let mem={};try{const t='__mbg';localStorage.setItem(t,'1');localStorage.removeItem(t);return{get:k=>localStorage.getItem(k),set:(k,v)=>localStorage.setItem(k,v),del:k=>localStorage.removeItem(k)}}catch(e){return{get:k=>mem[k]||null,set:(k,v)=>{mem[k]=v},del:k=>{delete mem[k]}}}})();
const DEFKEYS={h1:'KeyQ',h2:'KeyW',h3:'KeyE',h4:'KeyA',h5:'KeyS',h6:'KeyD',h7:'KeyZ',h8:'KeyX',h9:'KeyC',up:'ArrowUp',down:'ArrowDown',left:'ArrowLeft',right:'ArrowRight',bonk:'Space',boost:'KeyB',pause:'Escape'};
const KACT=['h1','h2','h3','h4','h5','h6','h7','h8','h9','up','down','left','right','bonk','boost','pause'];
function defSave(){return{v:1,carrots:30,total:0,bonks:0,
 settings:{music:true,sfx:true,vib:true},keys:Object.assign({},DEFKEYS),stars:new Array(30).fill(0),best:new Array(30).fill(0),
 gear:{swing:0,sticky:0,lucky:0,time:0},boost:{slow:1,frenzy:1},own:{wood:1},hammer:'wood',
 seen:{},tutorial:false,daily:{d:'',done:false,stars:0},endless:{top:[]},runsSinceAd:0,fails:{}}}
let SAVE=defSave();
function loadSave(){try{const r=store.get(SAVE_KEY);if(r){const o=JSON.parse(r);const d=defSave();
  SAVE=Object.assign(d,o);for(const k of['settings','keys','gear','boost','own','seen','daily','endless','fails'])SAVE[k]=Object.assign(d[k],o[k]||{});
  for(const k of['stars','best']){if(!Array.isArray(SAVE[k])||SAVE[k].length!==30)SAVE[k]=new Array(30).fill(0)}
  if(!Array.isArray(SAVE.endless.top))SAVE.endless.top=[];if(!HAMMERS.find(h=>h.id===SAVE.hammer))SAVE.hammer='wood'}}catch(e){SAVE=defSave()}}
function writeSave(){try{store.set(SAVE_KEY,JSON.stringify(SAVE))}catch(e){}}
function gardenUnlocked(g){return g===0||SAVE.stars[g*10-1]>0}
function levelUnlocked(id){return id===0||SAVE.stars[id-1]>0}
function totalStars(){return SAVE.stars.reduce((a,b)=>a+b,0)}
function highGarden(){let g=0;for(let i=1;i<3;i++)if(gardenUnlocked(i))g=i;return g}
function gearFor(sp,own){const o=own||SAVE.gear;if(sp.mode==='level'){const b=baseGear(sp.garden);const r={};for(const k of UKEYS)r[k]=Math.max(o[k]||0,b[k]);return r}return Object.assign({},o)}

/* generated by tools/calib.mjs - do not edit by hand */
const CAL={goal:[94,23,77,5,98,4,97,112,101,26,107,19,92,7,114,7,117,123,126,26,162,22,159,8,172,11,179,176,184,25],mm:[null,null,null,null,4,null,null,4,null,null,null,null,null,null,4,null,null,4,null,null,null,null,null,null,6,null,null,6],dly:[[85,99,106,78,94,145,99,117,97,112,113,98,136,115,130,114,113,94,118,133,96,107,112,131,106,133,141,119,115,122,147,134,161,129,137,136,131,168,133,168,148,167,174,148,127,156,159,156,179,162],[100,106,118,85,83,128,93,95,96,122,93,92,127,81,85,108,130,110,111,120,105,103,90,132,118,120,107,118,116,99,149,135,133,126,122,101,120,161,111,112,132,125,131,139,144,139,130,140,110,131],[100,106,118,85,83,128,93,95,96,122,93,92,127,81,85,108,130,110,111,120,105,103,90,132,118,120,107,118,116,99,149,135,133,126,122,101,120,161,111,112,132,125,131,139,144,139,130,140,110,131]],daily(d,g){const k=Math.round((d-.25)*100);return this.dly[g][k]||30}};

/* Mole Bonk Garden - deterministic round simulation (no DOM; also run by node bots) */
const RISE=.16,SINK=.16;
function newWorld(sp,opt){opt=opt||{};const gear=opt.gear||gearFor(sp);const rng=mulberry32(opt.seed!=null?opt.seed:sp.seed);
 const mercy=Math.min(3,opt.mercy||0);if(mercy&&sp.type==='nomiss')sp=Object.assign({},sp,{maxMiss:sp.maxMiss+mercy});
 const w={sp,gear,rng,t:0,mercy,dur:sp.dur?sp.dur+2*gear.time+3*mercy:0,left:0,score:0,combo:0,bestCombo:0,hits:0,miss:0,whiff:0,bad:0,cnt:{},
  holes:HOLES.map(()=>null),next:.8,cd:0,stun:0,slowT:0,frenzyT:0,golden:!!opt.golden,hearts:sp.hearts||0,bossHp:sp.bossHp||0,bossNext:sp.type==='boss'?1.2:-1,
  ev:[],over:false,won:false,why:'',conts:0,carrotsGold:0,lvl:0};
 for(const k of CKEYS)w.cnt[k]=0;w.left=w.dur;return w}
function swingCD(w){return .2-.02*w.gear.swing}
function upTime(w,c){const base=(CRIT[c].up||1)*w.sp.up*(1+.1*w.gear.sticky);return w.sp.mode==='endless'?base*Math.max(.55,1-w.t/240):base}
function pickType(w){const wt=Object.assign({},w.sp.wt);wt.gold=(wt.gold||0)*(1+.35*w.gear.lucky);
 if(w.sp.mode==='endless'){const k=Math.min(1,w.t/150);wt.helmet=lerp(1,4,k);wt.bomb=lerp(.3,2.6,k);wt.bunny=lerp(.3,2.6,k)}
 let s=0;for(const k in wt)s+=wt[k];let r=w.rng()*s;for(const k in wt){r-=wt[k];if(r<=0)return k}return'mole'}
function spawnAt(w,type){const free=[];for(let i=0;i<9;i++)if(!w.holes[i])free.push(i);if(!free.length)return-1;
 const i=free[Math.floor(w.rng()*free.length)];const c=CRIT[type];w.holes[i]={type,ph:'rise',t:0,up:upTime(w,type),hp:type==='king'?1:c.hp,hit:0,id:Math.floor(w.rng()*1e6),born:w.t};
 w.ev.push({e:'pop',h:i,type});if(!w.seenT)w.seenT={};if(!w.seenT[type]){w.seenT[type]=1;w.ev.push({e:'first',type})}return i}
function interval(w){if(w.sp.mode==='endless')return Math.max(.42,1.1-w.t/250);return w.sp.iv*lerp(1.08,.85,w.dur?w.t/w.dur:0)}
function hittable(c){return c&&!c.hit&&(c.ph==='up'||(c.ph==='rise'&&c.t>RISE*.35)||(c.ph==='sink'&&c.t<SINK*.5))}
function mult(w){return Math.min(4,1+Math.floor(w.combo/5))*(w.frenzyT>0?2:1)}
function bonk(w,h){if(w.over||w.cd>0||w.stun>0)return false;w.cd=swingCD(w);const c=w.holes[h];
 if(!hittable(c)){w.whiff++;w.ev.push({e:'whiff',h});return true}
 const C_=CRIT[c.type];
 if(!C_.good){c.hit=1;c.ph='sink';c.t=0;w.bad++;w.combo=0;w.score=Math.max(0,w.score+C_.pts);
  if(c.type==='bomb'){w.stun=.8;w.ev.push({e:'boom',h});if(w.sp.mode==='endless'){w.hearts--;w.ev.push({e:'heart',h})}}else w.ev.push({e:'bunny',h});
  return true}
 const dmg=w.golden?2:1;c.hp-=dmg;
 if(c.hp>0){w.ev.push({e:'clank',h});return true}
 c.hit=1;c.ph='sink';c.t=0;w.combo++;w.bestCombo=Math.max(w.bestCombo,w.combo);w.hits++;w.cnt[c.type]++;
 let pts=C_.pts*mult(w);if(w.golden)pts=Math.ceil(pts*1.5);w.score+=pts;
 if(c.type==='gold')w.carrotsGold+=3;
 w.ev.push({e:'bonk',h,type:c.type,pts,combo:w.combo});
 if(c.type==='king'){w.bossHp-=1;w.ev.push({e:'kinghit',h,hp:w.bossHp});if(w.bossHp<=0){w.ev.push({e:'kingdown',h});endRound(w,true,'boss');return true}w.bossNext=.45}
 if(w.sp.type==='count'&&c.type===w.sp.target&&w.cnt[c.type]>=goalOf(w.sp))endRound(w,true,'count');
 return true}
function escaped(w,i,c){if(CRIT[c.type].good&&!c.hit){w.miss++;w.combo=0;w.ev.push({e:'miss',h:i,type:c.type});
  if(w.sp.mode==='endless'){w.hearts--;w.ev.push({e:'heart',h:i});}
  if(c.type==='king')w.bossNext=.3;
  if(w.sp.type==='nomiss'&&w.miss>w.sp.maxMiss)endRound(w,false,'missed')}}
function step(w,dt){if(w.over)return;const sdt=w.slowT>0?dt*.55:dt;
 w.t+=dt;if(w.dur){w.left=Math.max(0,w.dur-w.t)}w.cd=Math.max(0,w.cd-dt);w.stun=Math.max(0,w.stun-dt);w.slowT=Math.max(0,w.slowT-dt);w.frenzyT=Math.max(0,w.frenzyT-dt);
 for(let i=0;i<9;i++){const c=w.holes[i];if(!c)continue;c.t+=sdt;
  if(c.ph==='rise'&&c.t>=RISE){c.ph='up';c.t=0}else if(c.ph==='up'&&c.t>=c.up){c.ph='sink';c.t=0}
  else if(c.ph==='sink'&&c.t>=SINK){w.holes[i]=null;escaped(w,i,c);if(w.over)return}}
 if(w.sp.type==='boss'&&w.bossHp>0){const kingUp=w.holes.some(c=>c&&c.type==='king');if(!kingUp){w.bossNext-=sdt;if(w.bossNext<=0){if(spawnAt(w,'king')>=0)w.bossNext=99}}}
 w.next-=sdt;if(w.next<=0){w.next+=interval(w);spawnAt(w,pickType(w));if(w.rng()<(w.sp.mode==='endless'?Math.min(.35,.05+w.t/400):w.sp.dbl))spawnAt(w,pickType(w))}
 if(w.sp.mode==='endless'&&w.hearts<=0){endRound(w,false,'hearts');return}
 if(w.dur&&w.t>=w.dur){const g=goalOf(w.sp);let won=false;
  if(w.sp.type==='score'||w.sp.type==='nomiss')won=w.score>=g;endRound(w,won,'time')}}
function endRound(w,won,why){if(w.over)return;w.over=true;w.won=won;w.why=why;w.ev.push({e:won?'win':'lose',why})}
function continueRun(w){if(w.conts>=2)return false;w.conts++;w.over=false;w.won=false;w.why='';if(w.dur){w.dur+=10;w.left=w.dur-w.t}if(w.sp.mode==='endless'){w.hearts=2}
 if(w.sp.type==='nomiss')w.sp=Object.assign({},w.sp,{maxMiss:w.miss+2});return true}
function useBoost(w,k){if(k==='slow')w.slowT=8;else if(k==='frenzy')w.frenzyT=8;w.ev.push({e:'boost',k})}
function starsFor(w){if(!w.won)return 0;const sp=w.sp;if(sp.mode==='endless')return 0;
 if(sp.type==='score'||sp.type==='nomiss'){const s=starGoals(sp);return w.score>=s[2]?3:w.score>=s[1]?2:1}
 const f=w.left/w.dur;return f>=.3?3:f>=.12?2:1}
function carrotsFor(w){if(w.sp.mode==='endless')return Math.floor(w.score/3)+w.carrotsGold;return Math.floor(w.score/2)+w.carrotsGold+(w.won?15:0)}

/* Mole Bonk Garden - runtime chiptune garden tunes (menu + one loop per garden + boss) + SFX. DSP is pure JS (Float32 buffers, also exported to WAV by node tools);
   the engine at the bottom plays them through WebAudio. */
const SR=22050;
const mtof=n=>440*Math.pow(2,(n-69)/12);
const SCALES={major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10],dorian:[0,2,3,5,7,9,10],lydian:[0,2,4,6,7,9,11],phryg:[0,1,3,5,7,8,10],mixo:[0,2,4,5,7,9,10]};
function vb(buf,t0,dur,f0,vol,wave,o){o=o||{};
 const i0=Math.floor(t0*SR),n=Math.floor(dur*SR),a=Math.max(.001,o.a||.004),r=o.r||.05,rs=Math.floor(r*SR),sus=o.sus==null?1:o.sus,dt=o.dec||.15,f1=o.f1||f0,vib=o.vib||0,vf=o.vibf||6,duty=o.duty||.5,fm=o.fm||0;
 let ph=0;const L=buf.length;
 for(let k=0;k<n+rs;k++){const i=i0+k;if(i<0)continue;if(i>=L)break;const t=k/SR;
  let e=t<a?t/a:1;if(sus<1)e*=sus+(1-sus)*Math.exp(-(t-a>0?t-a:0)/dt);if(k>=n)e*=1-(k-n)/rs;
  let f=f0*(f1===f0?1:Math.pow(f1/f0,Math.min(1,t/dur)));if(vib)f*=1+vib*Math.sin(6.2832*vf*t);if(fm)f*=1+fm*Math.sin(6.2832*(o.fmf||9)*t)*Math.exp(-t*(o.fmd||5));
  ph+=f/SR;ph-=Math.floor(ph);
  let s;switch(wave){case'tri':s=ph<.5?4*ph-1:3-4*ph;break;case'saw':s=2*ph-1;break;case'sin':s=Math.sin(6.2832*ph);break;default:s=ph<duty?1:-1}
  buf[i]+=s*e*vol}}
function nz(buf,t0,dur,vol,o){o=o||{};const i0=Math.floor(t0*SR),n=Math.floor(dur*SR),dec=o.dec||dur/3,lp=o.lp==null?1:o.lp,hp=o.hp||0,sw=o.sweep||0;let seed=(o.seed||12345)+i0,y=0,py=0;const L=buf.length;
 for(let k=0;k<n;k++){const i=i0+k;if(i<0)continue;if(i>=L)break;seed=(Math.imul(seed,1664525)+1013904223)|0;let x=((seed>>>9)/4194304)-1;
  const c=lp+(sw?sw*k/n:0);y+=(x-y)*clamp(c,.01,1);let s=y;if(hp){s=x-py;py=x}
  buf[i]+=s*vol*Math.exp(-k/SR/dec)*(k<8?k/8:1)}}
function kick(b,t,v){const n=Math.floor(.25*SR);let ph=0;for(let k=0;k<n;k++){const i=Math.floor(t*SR)+k;if(i>=b.length)break;const tt=k/SR;ph+=(48+110*Math.exp(-tt*32))/SR;b[i]+=Math.sin(6.2832*ph)*Math.exp(-tt*13)*v}}
function snare(b,t,v){nz(b,t,.16,v*.8,{dec:.05,lp:.8});vb(b,t,.09,200,v*.5,'sin',{f1:130,r:.03})}
function hat(b,t,v,open){nz(b,t,open?.14:.04,v*.45,{dec:open?.05:.014,hp:1})}

/* ---------- composer ---------- */
const RHY=[[[0,3],[3,1],[4,2],[6,2],[8,3],[11,1],[12,4]],[[0,2],[2,2],[4,4],[8,2],[10,2],[12,4]],[[0,4],[4,2],[6,2],[8,4],[12,2],[14,2]],[[0,1],[2,1],[4,3],[7,1],[8,2],[10,2],[12,3],[15,1]],[[0,6],[6,2],[8,2],[10,2],[12,4]],[[2,2],[4,2],[6,2],[8,2],[10,2],[12,2],[14,2]]];
const BASSP=[[0,null,0,null,12,null,0,null,0,null,0,null,7,null,12,null],[0,null,null,0,null,0,7,null,0,null,null,0,null,5,7,null],[0,0,12,0,0,0,12,0,0,0,12,0,0,7,5,3],[0,null,null,null,null,null,null,null,7,null,null,null,5,null,null,null],[0,null,4,null,7,null,9,null,10,null,9,null,7,null,4,null],[0,null,7,null,12,null,7,null,0,null,7,null,12,null,10,null],[0,null,0,null,7,null,7,null,5,null,5,null,7,null,12,null]];
function degMidi(sp,d){const S=sp.scale,n=S.length;const o=Math.floor(d/n);return sp.root+S[((d%n)+n)%n]+12*o}
function chordTones(sp,d){return[d,d+2,d+4]}
function mkPhrase(sp,seed,ch,span){const r=mulberry32(seed),notes=[];let cur=ch[0]+7+Math.floor(r()*3);
 for(let bi=0;bi<2;bi++){const rh=RHY[Math.floor(r()*RHY.length)];const cd=ch[bi];
  for(let ni=0;ni<rh.length;ni++){const[st,ln]=rh[ni];const x=r();
   if(ni===0||st===0){const ct=chordTones(sp,cd).map(c=>c+7);let b=ct[0],bd=99;for(const c of ct){const dd=Math.abs(c-cur);if(dd<bd){bd=dd;b=c}}cur=b+(r()<.2?2:0)}
   else if(x<.4)cur+=r()<.5?1:-1;else if(x<.6)cur+=r()<.5?2:-2;else if(x<.8){const ct=chordTones(sp,cd).map(c=>c+7+(r()<.3?7:0));cur=ct[Math.floor(r()*3)]}
   cur=clamp(cur,5,span||15);
   notes.push({s:bi*16+st,l:ln,d:cur})}}
 const last=notes[notes.length-1];last.d=ch[1]+7+(sp.endUp?2:0);return notes}
function* composeGen(sp,seed){
 const bpm=sp.bpm,stepT=60/bpm/4,barT=stepT*16,bars=sp.bars,len=Math.ceil(bars*barT*SR)+Math.floor(SR*2.5);
 const buf=new Float32Array(len),r=mulberry32(seed);const sw=sp.swing||0;const ST=s=>s*stepT+((s%2===1)?sw*stepT:0);
 for(let sec=0;sec<sp.plan.length;sec++){
  const P=sp.plan[sec],prog=sp.progs[P.prog%sp.progs.length];
  for(let b=0;b<4;b++){
   const bar=sec*4+b,t0=bar*barT,deg=prog[b];
   const root=degMidi(sp,deg),ct=chordTones(sp,deg).map(d=>degMidi(sp,d));
   if(P.pad){for(const m of ct){vb(buf,t0,barT*.98,mtof(m-12+(sp.padUp||0)),sp.padV||.05,sp.padWave||'tri',{a:.25,r:.3,vib:sp.padVib||.004,vibf:4.5});yield}}
   if(P.bass){const pat=BASSP[sp.bassSet?sp.bassSet[P.bassPat%sp.bassSet.length]:P.bassPat%BASSP.length];for(let s=0;s<16;s++){const iv=pat[s];if(iv==null)continue;const nt=root-24+iv;vb(buf,t0+ST(s),stepT*1.7,mtof(nt),sp.bassV||.2,'tri',{a:.004,r:.04,sus:.6,dec:.2})}}
   if(P.arp){const st=P.arp===2?1:2,arr=[ct[0],ct[1],ct[2],ct[1]+12,ct[2],ct[1]];for(let s=0,k=0;s<16;s+=st,k++){const m=arr[k%arr.length]+(sp.arpOct||12);vb(buf,t0+ST(s),stepT*st*.9,mtof(m),(sp.arpV||.045),sp.arpWave||'pulse',{duty:.125,a:.002,r:.03,sus:.3,dec:.09})}}
   yield;
   if(P.drum){for(let s=0;s<16;s++){const T=t0+ST(s);
     const pat=sp.drum||0;
     if(s===0||s===8||(pat===1&&(s===10||s===3))||(pat===2&&s===6))kick(buf,T,.55);
     if(s===4||s===12)snare(buf,T,.34);else if(pat===3&&(s===7||s===15))snare(buf,T,.12);
     if(P.hat===16){if(s%2===1)hat(buf,T,.28);else hat(buf,T,.2)}else if(s%2===0)hat(buf,T,.26,s===14);
     if(P.fill&&b===3&&s>=12)snare(buf,T,.2+.05*(s-12))}}
   yield;
  }
  if(P.lead){
   const key=P.lead==='B'?'B':'A';
   for(let ph=0;ph<2;ph++){const ch=[prog[ph*2],prog[ph*2+1]];
    const seed0=(seed+(key==='B'?9000:0)+(ph*131))|0;
    const notes=mkPhrase(sp,seed0+(P.var&&ph===1?7:0),ch,sp.span||15);
    const t0=(sec*4+ph*2)*barT;
    for(const n of notes){let m=degMidi(sp,n.d)+(P.up?12:0);vb(buf,t0+ST(n.s%16)+Math.floor(n.s/16)*barT,Math.max(stepT*.9,n.l*stepT*.92),mtof(m),sp.leadV||.14,sp.leadWave||'pulse',{duty:sp.duty||.25,a:.006,r:.05,sus:.7,dec:.3,vib:sp.vib||.01,vibf:5.5})}
    yield;
    if(P.harm){for(const n of notes){const m=degMidi(sp,n.d-2)+(P.up?12:0);vb(buf,t0+ST(n.s%16)+Math.floor(n.s/16)*barT,Math.max(stepT*.9,n.l*stepT*.92),mtof(m),(sp.leadV||.14)*.45,sp.harmWave||'pulse',{duty:.125,a:.006,r:.05,sus:.6,dec:.3})}}}}
 }
 if(sp.echo){const d=Math.floor(sp.echo*SR);for(let i=d;i<len;i++)buf[i]+=buf[i-d]*sp.echoG}
 // make the loop seamless: fold the tail (release/echo ring-out) back onto the start
 const loopN=Math.floor(bars*barT*SR),out=new Float32Array(loopN);
 for(let i=0;i<len;i++){out[i%loopN]+=buf[i]}
 yield;
 let pk=0;for(let i=0;i<loopN;i++){const v=out[i];out[i]=Math.tanh(v*1.25)/Math.tanh(1.25);pk=Math.max(pk,Math.abs(out[i]))}
 const g=.8/pk;for(let i=0;i<loopN;i++)out[i]*=g;
 return out}

function planFor(kind){ // 9 sections x 4 bars = 36 bars
 const A=(o)=>Object.assign({prog:0,bassPat:0,pad:1},o);
 return[A({bass:1,hat:8,drum:0,pad:1,prog:0}),A({bass:1,drum:1,hat:8,arp:1,prog:0}),A({bass:1,drum:1,hat:8,arp:1,lead:'A',prog:0}),A({bass:1,drum:1,hat:16,arp:2,lead:'A',var:1,prog:1,bassPat:1}),
  A({bass:0,pad:1,arp:1,lead:'B',prog:2,hat:8,drum:0}),A({bass:1,drum:1,hat:16,arp:1,lead:'B',harm:1,prog:2,bassPat:2,fill:1}),A({bass:1,drum:1,hat:16,arp:2,lead:'A',harm:1,up:1,prog:0,bassPat:1}),
  A({bass:1,drum:1,hat:16,arp:1,lead:'A',var:1,harm:1,prog:3,bassPat:2,fill:1}),A({bass:1,drum:1,hat:8,arp:1,prog:0,bassPat:1})]}
const MUS={
 garden:{name:'Sunny Shed Shuffle',bpm:112,root:60,scale:SCALES.major,progs:[[0,3,0,4],[0,5,3,4],[3,4,0,5],[0,3,4,0]],swing:.3,duty:.25,drum:3,seed:7101,padWave:'tri',padV:.05,arpWave:'pulse',arpV:.04,leadWave:'pulse',leadV:.13,vib:.012,bassSet:[5,4,5],bassV:.2,echo:.18,echoG:.22},
 veggie:{name:'Carrot Patch Polka',bpm:126,root:62,scale:SCALES.major,progs:[[0,4,0,4],[0,3,4,0],[5,3,4,4],[0,3,4,0]],swing:.12,duty:.25,drum:1,seed:7202,leadWave:'pulse',leadV:.13,bassSet:[2,0,2],bassV:.22,arpV:.04,padV:.05,echo:.12,echoG:.2},
 meadow:{name:'Sunflower Strut',bpm:118,root:57,scale:SCALES.mixo,progs:[[0,6,3,0],[0,3,6,4],[3,3,0,4],[0,6,3,4]],swing:.3,duty:.125,drum:2,seed:7303,leadWave:'tri',leadV:.16,vib:.014,bassSet:[3,1,3],bassV:.21,arpV:.04,arpOct:24,echo:.2,echoG:.25},
 grove:{name:'Mushroom Mischief',bpm:116,root:57,scale:SCALES.dorian,progs:[[0,3,0,4],[0,5,3,4],[5,3,0,4],[0,3,5,4]],swing:.25,duty:.25,drum:3,seed:7404,leadWave:'pulse',leadV:.12,vib:.02,padWave:'sin',padV:.07,arpWave:'tri',arpV:.045,arpOct:24,bassSet:[0,5,2],bassV:.22,echo:.26,echoG:.28},
 boss:{name:'King of the Hill',bpm:136,root:55,scale:SCALES.minor,progs:[[0,5,3,4],[0,3,6,4],[5,3,0,4],[0,5,6,4]],swing:.08,duty:.25,drum:1,seed:7505,leadWave:'saw',leadV:.1,vib:.01,bassSet:[2,0,2],bassV:.24,padWave:'saw',padV:.04,arpV:.04,echo:.15,echoG:.2}};
for(const k in MUS){MUS[k].plan=planFor(k);MUS[k].bars=36}
function renderTrack(name){const sp=MUS[name];const g=composeGen(sp,sp.seed);let r;do{r=g.next()}while(!r.done);return r.value}
function trackSeconds(name){const sp=MUS[name];return sp.bars*4*60/sp.bpm}

/* ---------- sound effects ---------- */
const arpn=(b,fs,t0,gap,len,vol,o)=>fs.forEach((f,i)=>vb(b,t0+i*gap,len,f,vol,'pulse',Object.assign({duty:.25,r:.05},o||{})));
const SFXD={
 click:(b)=>{vb(b,0,.04,660,.3,'pulse',{duty:.5,r:.01})},
 back:(b)=>{vb(b,0,.05,420,.3,'pulse',{duty:.5,r:.015})},
 buy:(b)=>{nz(b,0,.06,.3,{hp:1,dec:.02});arpn(b,[523,659,784,1047],.03,.07,.14,.3,{r:.08});vb(b,.33,.4,2093,.2,'sin',{r:.3,sus:.2,dec:.1})},
 nope:(b)=>{vb(b,0,.07,120,.45,'pulse',{duty:.5,r:.01});vb(b,.1,.1,95,.45,'pulse',{duty:.5,r:.02})},
 pause:(b)=>{vb(b,0,.08,500,.3,'pulse',{duty:.5,f1:350,r:.02})},
 coin:(b)=>{vb(b,0,.06,1318,.28,'pulse',{duty:.25,r:.02});vb(b,.06,.22,1760,.28,'pulse',{duty:.25,r:.14,sus:.4,dec:.1})},
 star:(b)=>{arpn(b,[659,784,988,1319,1568],0,.09,.2,.3,{duty:.125,r:.1,sus:.5,dec:.15})},
 tick:(b)=>{vb(b,0,.02,1800,.12,'pulse',{duty:.25,r:.01})},
 count:(b)=>{vb(b,0,.12,520,.3,'pulse',{duty:.5,r:.04})},
 go:(b)=>{vb(b,0,.3,1046,.3,'pulse',{duty:.5,r:.08});vb(b,0,.3,523,.2,'tri',{r:.08})},
 pop:(b)=>{nz(b,0,.08,.2,{dec:.03,lp:.4});vb(b,0,.09,240,.22,'sin',{f1:520,r:.03})},
 bonk:(b)=>{kick(b,0,.6);nz(b,0,.06,.35,{dec:.02,lp:.7});vb(b,0,.08,700,.22,'pulse',{duty:.5,f1:300,r:.03})},
 bonk2:(b)=>{kick(b,0,.6);nz(b,0,.06,.35,{dec:.02,lp:.7});vb(b,0,.08,900,.22,'pulse',{duty:.5,f1:400,r:.03});vb(b,.06,.12,1320,.2,'pulse',{duty:.25,r:.05})},
 squeak:(b)=>{vb(b,0,.12,1400,.2,'sin',{f1:2200,vib:.06,vibf:30,r:.04})},
 clank:(b)=>{vb(b,0,.25,1180,.22,'pulse',{duty:.125,r:.2,sus:.2,dec:.08});vb(b,0,.25,1770,.16,'sin',{r:.2,sus:.2,dec:.06});nz(b,0,.04,.3,{dec:.01,hp:1})},
 gold:(b)=>{arpn(b,[1047,1319,1568,2093],0,.05,.2,.24,{duty:.125,r:.15,sus:.5,dec:.1});nz(b,0,.3,.12,{dec:.12,hp:1})},
 boom:(b)=>{nz(b,0,.5,.6,{dec:.16,lp:.5});kick(b,0,.7);vb(b,0,.35,200,.3,'saw',{f1:45,r:.1})},
 bunny:(b)=>{vb(b,0,.1,900,.25,'tri',{f1:600,r:.03});vb(b,.12,.18,500,.25,'tri',{f1:300,vib:.05,vibf:12,r:.05})},
 miss:(b)=>{vb(b,0,.3,180,.25,'saw',{f1:120,vib:.12,vibf:28,r:.06})},
 whiff:(b)=>{nz(b,0,.12,.25,{dec:.05,lp:.3,sweep:.6})},
 combo:(b)=>{arpn(b,[784,988,1175,1568],0,.04,.1,.22,{duty:.25,r:.05})},
 frenzy:(b)=>{arpn(b,[523,659,784,1047,1319,1568],0,.05,.12,.24,{duty:.25,r:.05});nz(b,0,.3,.15,{dec:.1,hp:1})},
 slow:(b)=>{vb(b,0,.6,800,.25,'tri',{f1:200,r:.1});vb(b,.05,.6,600,.15,'sin',{f1:150,r:.1})},
 kinghit:(b)=>{kick(b,0,.8);vb(b,0,.18,200,.3,'saw',{f1:120,r:.05});vb(b,.04,.15,1200,.15,'pulse',{duty:.125,r:.06})},
 kingdown:(b)=>{nz(b,0,.4,.4,{dec:.15,lp:.5});arpn(b,[392,523,659,784,1047,1319,1568,2093],.1,.07,.22,.26,{duty:.125,r:.12,sus:.5,dec:.2})},
 king:(b)=>{vb(b,0,.5,110,.35,'saw',{f1:70,vib:.05,vibf:5,r:.2});arpn(b,[220,277,330,440],.25,.1,.16,.22,{duty:.5})},
 heart:(b)=>{vb(b,0,.15,440,.3,'pulse',{duty:.5,f1:220,r:.05});vb(b,.15,.2,330,.3,'pulse',{duty:.5,f1:165,r:.08})},
 win:(b)=>{const n=[523,659,784,1047,0,784,1047,1319];const t=[0,.12,.24,.36,.5,.6,.72,.86];n.forEach((f,i)=>{if(!f)return;vb(b,t[i],i===7?.6:.12,f,.28,'pulse',{duty:.25,r:.08,vib:i===7?.02:0});vb(b,t[i],i===7?.6:.12,f/2,.18,'tri',{r:.08})})},
 lose:(b)=>{[392,370,349,330].forEach((f,i)=>vb(b,i*.22,i===3?.6:.2,f,.3,'pulse',{duty:.5,r:.08,vib:i===3?.02:0,vibf:6}))},
 unlock:(b)=>{arpn(b,[523,659,784,1047,1319,1568],0,.06,.16,.26,{duty:.125,r:.08})},
 equip:(b)=>{vb(b,0,.06,700,.25,'pulse',{duty:.25,r:.02});vb(b,.06,.1,1050,.25,'pulse',{duty:.25,r:.04})},
 stamp:(b)=>{kick(b,0,.7);nz(b,0,.12,.4,{dec:.04,lp:.7});vb(b,0,.1,220,.3,'saw',{f1:100,r:.04})},
 tip:(b)=>{vb(b,0,.08,988,.22,'pulse',{duty:.25,r:.03});vb(b,.09,.14,1319,.22,'pulse',{duty:.25,r:.06})},
 timeup:(b)=>{[880,880,880].forEach((f,i)=>vb(b,i*.15,.08,f,.25,'pulse',{duty:.5,r:.02}));vb(b,.45,.4,440,.3,'pulse',{duty:.5,r:.1})},
 hurry:(b)=>{vb(b,0,.06,1200,.2,'pulse',{duty:.5,r:.02});vb(b,.1,.06,1200,.2,'pulse',{duty:.5,r:.02})},
 rebind:(b)=>{vb(b,0,.05,1000,.22,'pulse',{duty:.25,r:.02});vb(b,.05,.05,1500,.22,'pulse',{duty:.25,r:.02})}};
const SFX_LEN={buy:.9,star:.9,boom:.8,kingdown:1.0,king:.9,win:1.6,lose:1.2,unlock:.7,gold:.5,frenzy:.6,slow:.8,timeup:.9,clank:.35,bunny:.4,miss:.4,heart:.45};
function renderSfx(name){const b=new Float32Array(Math.floor((SFX_LEN[name]||.6)*SR));SFXD[name](b);let pk=0;for(let i=0;i<b.length;i++)pk=Math.max(pk,Math.abs(b[i]));const g=pk>.9?.9/pk:1;if(g<1)for(let i=0;i<b.length;i++)b[i]*=g;return b}

/* ---------- engine ---------- */
const Audio_={ctx:null,master:null,mus:null,sfx:null,bufs:{},tracks:{},cur:null,curSrc:null,curGain:null,want:null,jobs:{},order:[],pumping:false,ready:false,
 init(){if(this.ctx)return;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;this.ctx=new C();
   this.master=this.ctx.createGain();this.master.connect(this.ctx.destination);this.mus=this.ctx.createGain();this.sfx=this.ctx.createGain();this.mus.connect(this.master);this.sfx.connect(this.master);
   this.apply();for(const n in SFXD){const d=renderSfx(n);const ab=this.ctx.createBuffer(1,d.length,SR);ab.copyToChannel(d,0);this.bufs[n]=ab}this.ready=true;
   if(this.want)this.music(this.want,true)}catch(e){this.ctx=null}},
 resume(){if(this.ctx&&this.ctx.state!=='running'){try{this.ctx.resume()}catch(e){}}},
 apply(){if(!this.ctx)return;const s=SAVE.settings;this.mus.gain.value=s.music?.5:0;this.sfx.gain.value=s.sfx?.8:0},
 prerender(names){for(const n of names)this.want_(n)},
 want_(n){if(this.tracks[n]||this.jobs[n])return;this.jobs[n]=composeGen(MUS[n],MUS[n].seed);this.order.push(n);this.pump()},
 pump(){if(this.pumping||!this.order.length)return;this.pumping=true;const run=()=>{const n=this.want&&this.jobs[this.want]?this.want:this.order[0];const g=this.jobs[n];if(!g){this.pumping=false;return}
   const t0=performance.now();let r;try{do{r=g.next()}while(!r.done&&performance.now()-t0<7)}catch(e){delete this.jobs[n];this.order=this.order.filter(x=>x!==n);setTimeout(run,0);return}
   if(r.done){delete this.jobs[n];this.order=this.order.filter(x=>x!==n);try{const d=r.value;const ab=this.ctx.createBuffer(1,d.length,SR);ab.copyToChannel(d,0);this.tracks[n]=ab}catch(e){}
    if(this.want===n&&this.cur!==n)this.music(n,true)}
   if(this.order.length)setTimeout(run,r.done?60:0);else this.pumping=false};setTimeout(run,0)},
 music(name,force){this.want=name;if(!this.ctx||!this.ready)return;if(this.cur===name&&!force)return;
   const t=this.ctx.currentTime;if(this.curSrc){const g=this.curGain,s=this.curSrc;try{g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+.8);s.stop(t+.9)}catch(e){}this.curSrc=null}
   this.cur=name;if(!name)return;
   if(!this.tracks[name]){this.cur=null;this.want_(name);this.pump();return}
   try{const src=this.ctx.createBufferSource();src.buffer=this.tracks[name];src.loop=true;const g=this.ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+.9);src.connect(g);g.connect(this.mus);src.start(t);this.curSrc=src;this.curGain=g}catch(e){}},
 play(name,vol,rate){if(!this.ctx||!this.ready||!SAVE.settings.sfx)return;const b=this.bufs[name];if(!b)return;try{const s=this.ctx.createBufferSource();s.buffer=b;if(rate)s.playbackRate.value=rate;const g=this.ctx.createGain();g.gain.value=vol==null?1:vol;s.connect(g);g.connect(this.sfx);s.start()}catch(e){}},
 suspend(){if(this.ctx&&this.ctx.state==='running'){try{this.ctx.suspend()}catch(e){}}}};
const vibrate=ms=>{try{if(SAVE.settings.vib&&navigator.vibrate)navigator.vibrate(ms)}catch(e){}};


/* Mole Bonk Garden - pixel art drawn in code: garden backdrops, holes, critters, hammers, icons */
function grad(y0,y1,a,b,n){n=n||10;const h=(y1-y0)/n;for(let i=0;i<n;i++)R(0,y0+i*h,W,h+1,mix(a,b,i/(n-1)))}
function cloud(x,y,s){R(x,y,18*s,5*s,'#ffffff');R(x+4*s,y-4*s,9*s,5*s,'#ffffff');R(x+2*s,y+4*s,14*s,1*s,'#d8ecff')}
function drawBg(g,t,top){const G_=GARDENS[g];const o=-(top||0);
 grad(o,120,G_.sky[0],G_.sky[1],12);
 if(g===2){for(let i=0;i<14;i++){const x=(i*53)%W,y=o+8+((i*37)%(110-o));R(x,y,1,1,'#fff6d0')}R(160,30,16,16,'#f0e8ff');R(164,30,12,12,G_.sky[0])}
 else{R(170,24,20,20,'#fff6b0');R(174,20,12,28,'#fff6b0');R(166,28,28,12,'#fff6b0');R(174,28,12,12,g===1?'#ffd060':'#ffe880');cloud((t*4)%260-40,40,1);cloud((t*2.5+120)%260-40,70,.8)}
 // hills
 for(let x=0;x<W;x+=4){const h=10+8*Math.sin(x/30+g)+5*Math.sin(x/11);R(x,104-h,4,h+20,mix(G_.grass[1],G_.sky[1],.35))}
 // fence
 for(let x=4;x<W;x+=18){R(x,98,4,18,'#e8d8b8');R(x,97,4,1,'#fff6e0')}R(0,102,W,3,'#d8c8a8');R(0,110,W,3,'#d8c8a8');
 grad(116,H-o,G_.grass[0],G_.grass[1],8);
 for(let i=0;i<60;i++){const x=(i*41)%W,y=122+((i*67)%260);R(x,y,1,3,G_.grass[2]);R(x+2,y+1,1,2,G_.grass[2])}
 // garden deco row
 for(let i=0;i<7;i++){const x=10+i*33,y=128;
  if(G_.deco==='veg'){R(x,y,8,4,'#ff9a3a');R(x+2,y+4,4,3,'#ff9a3a');R(x+1,y-5,2,5,'#4fd05a');R(x+5,y-6,2,6,'#4fd05a');R(x+3,y-4,2,4,'#2b8f3a')}
  else if(G_.deco==='sun'){const sw=Math.sin(t*1.5+i)*1;R(x+3,y-14,2,20,'#3f9a34');R(x-1+sw,y-22,10,10,'#ffcf3a');R(x+1+sw,y-20,6,6,'#7a4a24');R(x+5,y-6,4,2,'#5cc84a')}
  else{R(x+2,y-4,3,9,'#f0e0d0');R(x-2,y-9,11,5,i%2?'#ee5a4a':'#9a6ae8');R(x,y-10,7,1,i%2?'#ee5a4a':'#9a6ae8');R(x,y-8,2,2,'#fff');R(x+5,y-7,2,2,'#fff')}}}
function drawHoleBack(x,y,g){const d=GARDENS[g].dirt;R(x-22,y-4,44,10,d[0]);R(x-18,y-6,36,2,d[0]);R(x-19,y-3,38,7,'#1e140c');R(x-15,y-5,30,2,'#1e140c')}
function drawHoleFront(x,y,g){const d=GARDENS[g].dirt;R(x-24,y+3,48,5,d[2]);R(x-20,y+7,40,3,d[0]);R(x-22,y+2,44,2,d[1]);for(let i=-20;i<20;i+=7)R(x+i,y+4,3,2,d[1])}
const CPAL={mole:['#8a5a3a','#6a4028','#b08060'],helmet:['#8a5a3a','#6a4028','#b08060'],gold:['#ffcf3a','#c9921f','#fff0a0'],bomb:['#6a6a7a','#4a4a5a','#9a9aaa'],bunny:['#f4f4f8','#c8c8d8','#ffffff'],king:['#7a4a2a','#5a3018','#a07050']};
function drawCritter(c,x,y,vis,t,g){const p=CPAL[c.type];const big=c.type==='king'?1.25:1;const by=y+Math.round((1-vis)*34*big);
 cx.save();cx.beginPath();cx.rect(x-30,y-60,60,62);cx.clip();cx.translate(x,by);if(big!==1)cx.scale(big,big);
 const hit=c.hit&&c.type!=='bomb';const sq=hit?1.2:1;
 if(c.type==='bunny'){R(-8,-34,5,14,p[0]);R(3,-34,5,14,p[0]);R(-7,-32,3,10,'#ffb0c8');R(4,-32,3,10,'#ffb0c8')}
 // body
 R(-11*sq,-22,22*sq,26,p[0]);R(-9*sq,-25,18*sq,3,p[0]);R(-11*sq,-22,3,26,p[1]);R(6*sq,-20,3,22,p[2]);
 R(-6,-10,12,12,c.type==='bunny'?'#ffffff':mix(p[0],'#ffe0c0',.45));
 // face
 if(hit||c.ph==='sink'&&c.hit){R(-7,-17,4,1,'#2b1b2f');R(3,-17,4,1,'#2b1b2f');R(-6,-18,1,3,'#2b1b2f');R(5,-18,1,3,'#2b1b2f');}
 else{R(-6,-18,3,4,'#2b1b2f');R(3,-18,3,4,'#2b1b2f');R(-5,-18,1,1,'#fff');R(4,-18,1,1,'#fff')}
 R(-2,-14,4,3,c.type==='bunny'?'#ff8ab0':'#ff7a9a');R(-1,-14,1,1,'#fff');
 if(c.type!=='bunny'){R(-1,-11,2,2,'#fff');R(-14,-4,4,3,'#ffd0b0');R(10,-4,4,3,'#ffd0b0');R(-14,-4,1,1,'#fff')}
 if(c.type==='helmet'&&c.hp>1){R(-12,-29,24,6,'#ffcf3a');R(-9,-32,18,3,'#ffcf3a');R(-12,-23,26,2,'#c9921f');R(-3,-32,6,1,'#fff0a0');R(-1,-30,2,6,'#c9921f')}
 if(c.type==='helmet'&&c.hp<=1){R(-6,-26,3,2,'#ffcf3a')}
 if(c.type==='gold'&&Math.floor(t*8)%2){R(-12,-28,1,3,'#fff');R(-13,-27,3,1,'#fff');R(10,-12,1,3,'#fff');R(9,-11,3,1,'#fff')}
 if(c.type==='bomb'){R(-8,-38,16,14,'#20202a');R(-6,-40,12,2,'#20202a');R(-5,-36,3,3,'#5a5a6a');R(-1,-44,2,4,'#a8651a');const sp=Math.floor(t*12)%2;R(-2+sp,-47,3,3,'#ffcf3a');R(-1,-46,1,1,'#fff')}
 if(c.type==='king'){const cc=['#ffcf3a','#ffcf3a','#ffcf3a'][g];R(-10,-32,20,7,cc);R(-10,-36,4,4,cc);R(-2,-37,4,5,cc);R(6,-36,4,4,cc);R(-1,-30,2,2,'#ee5a4a');R(-7,-30,2,2,'#4a8fe8');R(5,-30,2,2,'#4fd05a');
  R(-13,-6,26,8,['#ee5a4a','#9a6ae8','#4fd05a'][g]);R(-13,-6,26,2,'#fff')}
 cx.restore();
 if(c.hit&&c.ph==='sink'&&c.type!=='bomb'&&c.type!=='bunny'){const a=t*10;for(let k=0;k<3;k++){const sx=x+Math.cos(a+k*2.1)*12,sy=by-30+Math.sin(a+k*2.1)*3;R(sx,sy,2,2,'#ffcf3a')}}}
function drawHammer(x,y,ang,skin,sc){const h=HAMMERS.find(o=>o.id===skin)||HAMMERS[0];sc=sc||1;cx.save();cx.translate(Math.round(x),Math.round(y));cx.rotate(ang);cx.scale(sc,sc);
 R(-2,-2,4,24,OUT);R(-1,-1,2,22,h.handle);
 if(h.pan){R(-11,-16,22,16,OUT);R(-10,-15,20,14,h.head);R(-8,-13,16,10,'#2a2a3a');R(-8,-13,4,2,h.hi)}
 else if(h.carrot){R(-15,-9,30,11,OUT);R(-14,-8,24,9,h.head);R(10,-6,4,5,h.head);R(-14,-8,24,2,h.hi);R(-18,-10,4,4,'#4fd05a');R(-18,-3,4,4,'#4fd05a')}
 else if(h.chicken){R(-14,-9,28,11,OUT);R(-13,-8,26,9,h.head);R(9,-12,5,4,'#ee5a4a');R(12,-6,4,2,'#ff9a3a');R(7,-6,2,2,OUT);R(-13,-8,26,2,h.hi)}
 else{R(-13,-10,26,12,OUT);R(-12,-9,24,10,h.head);R(-12,-9,24,2,h.hi);R(-12,-1,24,2,mix(h.head,'#000000',.3))}
 cx.restore()}
function iconCarrot(x,y,s){s=s||1;R(x-3*s,y-2*s,6*s,3*s,'#ff9a3a');R(x-2*s,y+1*s,4*s,2*s,'#ff9a3a');R(x-1*s,y+3*s,2*s,1*s,'#ff9a3a');R(x-2*s,y-5*s,1*s,3*s,'#4fd05a');R(x+1*s,y-5*s,1*s,3*s,'#4fd05a');R(x-3*s,y-2*s,2*s,1*s,'#ffd0a0')}
function iconClock(x,y){R(x-4,y-4,9,9,OUT);R(x-3,y-3,7,7,'#fff');R(x,y-2,1,3,OUT);R(x,y,2,1,OUT)}
function titleLogo(t){const b=Math.round(Math.sin(t*2)*2);T('MOLE BONK',W/2,34+b,3,'#ffcf3a','c',{c:'#6a3a1a'});T('GARDEN',W/2,60+b,4,'#7ae06a','c',{c:'#1a4a1a'})}

/* Mole Bonk Garden - menu screens (drawn in a 216x384 layout, centred vertically) */
const KNAME={h1:'HOLE 1',h2:'HOLE 2',h3:'HOLE 3',h4:'HOLE 4',h5:'HOLE 5',h6:'HOLE 6',h7:'HOLE 7',h8:'HOLE 8',h9:'HOLE 9',up:'CURSOR UP',down:'CURSOR DOWN',left:'CURSOR LEFT',right:'CURSOR RIGHT',bonk:'BONK CURSOR',boost:'BOOSTER',pause:'PAUSE'};
function keyLabel(code){if(!code)return'-';return code.replace(/^Key/,'').replace(/^Digit/,'').replace(/^Arrow/,'').replace(/^Numpad/,'NUM').replace('Escape','ESC').replace('Space','SPACE').replace('Enter','ENTER').replace('Backspace','BKSP').replace('Shift','SHIFT').replace('Control','CTRL').toUpperCase().slice(0,7)}
function carrotsHud(x,y){x=x==null?W-74:x;y=y==null?6:y;panel(x,y,68,16,'#3a2a1a');iconCarrot(x+10,y+8);T(String(SAVE.carrots),x+62,y+5,1,'#ffd0a0','r')}
function drawTitle(){drawBg(0,G.t,offY());titleLogo(G.t);
 const k=Math.sin(G.t*3);drawCritter({type:'mole',ph:'up',hit:0,hp:1},60,150,.75+.25*k,G.t,0);drawCritter({type:'helmet',ph:'up',hit:0,hp:2},156,150,.75-.25*k,G.t,0);drawHoleFront(60,150,0);drawHoleFront(156,150,0);
 drawHammer(108,120,Math.sin(G.t*4)*.5-.3,SAVE.hammer,1.2);
 let y=176;const b=(id,l,cb,o)=>{btn(id,38,y,140,24,l,cb,o);y+=29};
 b('play','PLAY',()=>go('map'),{col:'green'});b('endless','MOLE MAYHEM',()=>openEndless(),{col:'orange'});
 b('daily','DAILY DIG',()=>openDaily(),{col:'blue',sub:null});b('shop','SHED SHOP',()=>go('shop'),{col:'yellow'});
 btn('how',38,y,68,22,'HOW TO',()=>{G.page=0;go('how')},{col:'purple',sc:1});btn('settings',110,y,68,22,'SETTINGS',()=>go('settings'),{col:'grey',sc:1});
 carrotsHud();T('MADE BY RETROGAMINGDAD',W/2,372,1,'#fff6d0','c')}
function drawMap(){const g=G.gsel;drawBg(g,G.t,offY());dim(.35);ttl(GARDENS[g].name,10);
 for(let i=0;i<3;i++){const un=gardenUnlocked(i);btn('g'+i,8+i*68,36,64,20,un?'GARDEN '+(i+1):'LOCKED',()=>{G.gsel=i;Audio_.play('click')},{col:i===g?'green':'dark',sc:1,dis:!un})}
 for(let i=0;i<10;i++){const id=g*10+i,un=gardenUnlocked(g)&&levelUnlocked(id);const x=14+(i%2)*98,y=66+Math.floor(i/2)*54;
  btn('lv'+id,x,y,90,46,'',()=>openLevel(id),{col:i===9?'red':'yellow',dis:!un});
  if(un){T((i===9?'BOSS ':'LEVEL ')+(id+1),x+45,y+6,1,'#fff','c');fitText(typeShort(levelSpec(id)),x+45,y+16,90,{pad:4,sc:1,col:'#fff6d0'});for(let s=0;s<3;s++)iconStar(x+29+s*16,y+34,SAVE.stars[id]>s,1)}
  else iconLock(x+45,y+22)}
 T('STARS '+totalStars()+'/90',W/2,342,1,'#fff','c');backBtn(()=>go('title'))}
function typeShort(sp){return{score:'HIGH SCORE',count:'BONK '+(sp.target==='mole'?'MOLES':sp.target==='helmet'?'HELMETS':'GOLDEN'),nomiss:'NO ESCAPES',boss:GARDENS[sp.garden].king}[sp.type]}
function drawPre(){const sp=G.spec;drawBg(sp.garden,G.t,offY());dim(.45);
 ttl(sp.mode==='daily'?'DAILY DIG':sp.mode==='endless'?'MOLE MAYHEM':'LEVEL '+(sp.id+1),18);
 panel(12,50,192,92,'#2a3560');const words=wrap(objText(sp),30);words.forEach((l,i)=>T(l,W/2,60+i*11,1,'#fff','c'));
 const sg=starGoals(sp);if(sg)sg.forEach((v,i)=>{iconStar(48+i*60,104,true,1);T(String(v),58+i*60,101,1,'#ffd23c')});
 else if(sp.type==='count'||sp.type==='boss'){T('FINISH FAST FOR MORE STARS',W/2,100,1,'#ffd23c','c')}
 if(sp.mode==='endless')T('BEST '+(SAVE.endless.top[0]?SAVE.endless.top[0].s:0),W/2,100,1,'#ffd23c','c');
 if(sp.mode==='daily')T(SAVE.daily.d===todayKey()&&SAVE.daily.done?'DONE TODAY - PLAY FOR FUN':'FIRST WIN TODAY: +60 CARROTS',W/2,122,1,'#a8f5a0','c');
 if(sp.mode==='level'&&(SAVE.fails[sp.id]||0)>0){const m=Math.min(3,SAVE.fails[sp.id]);T('KEEP AT IT! +'+m*3+' S'+(sp.type==='nomiss'?', +'+m+' ESCAPES':'')+' BONUS',W/2,122,1,'#a8f5a0','c')}
 T('BRING A BOOSTER',W/2,152,1,'#fff','c');
 ['none','slow','frenzy'].forEach((k,i)=>{const n=k==='none'?0:SAVE.boost[k];btn('b_'+k,10+i*66,164,62,30,k==='none'?'NONE':BOOSTERS[k].name,()=>{if(k!=='none'&&!n){Audio_.play('nope');toast('BUY BOOSTERS IN THE SHED SHOP');return}G.boostSel=k;Audio_.play('click')},{col:G.boostSel===k?'green':'dark',sc:1,sub:k==='none'?'':'X'+n})});
 btn('golden',22,204,172,30,G.golden?'GOLDEN HAMMER READY!':'GOLDEN HAMMER',()=>{if(G.golden)return;watchRewarded('golden_hammer',()=>{G.golden=true;Audio_.play('gold')})},{col:G.golden?'yellow':'orange',sc:1,sub:G.golden?'2X DAMAGE +50% POINTS':'AD: 2X DAMAGE +50% PTS'});
 btn('start',38,250,140,32,'START',()=>startRun(),{col:'green',sc:3});
 backBtn(()=>go(sp.mode==='level'?'map':'title'))}
function wrap(s,n){const out=[];let cur='';for(const w of s.split(' ')){if((cur+' '+w).trim().length>n){out.push(cur.trim());cur=w}else cur+=' '+w}if(cur.trim())out.push(cur.trim());return out}
function drawResult(){const r=G.res,sp=G.spec;drawBg(sp.garden,G.t,offY());dim(.5);
 const won=r.won;ttl(sp.mode==='endless'?'GAME OVER':won?'GARDEN SAVED!':'MOLES WIN...',20,won?'#ffd23c':'#ffb0a0');
 panel(16,52,184,150,'#2a3560');
 if(sp.mode!=='endless'){for(let s=0;s<3;s++)iconStar(76+s*32,76,r.stars>s&&G.t-r.t0>.4+s*.35,2)}
 T('SCORE '+r.score,W/2,98,2,'#fff','c');fitText('BONKS '+r.hits+'  ESCAPED '+r.miss+'  COMBO '+r.combo,W/2,120,176,{pad:0,sc:1,col:'#cfe0ff'});
 if(r.rec)T('NEW BEST!',W/2,134,2,'#ffcf3a','c');
 iconCarrot(76,160,2);T('+'+r.carrots,92,155,2,'#ffd0a0');
 if(r.why==='time'&&!won&&sp.mode!=='endless')T('TIME UP! '+goalShort(sp),W/2,180,1,'#ffb0a0','c');
 if(r.why==='missed')T('TOO MANY MOLES ESCAPED',W/2,180,1,'#ffb0a0','c');
 let y=212;
 if(r.canCont)btn('cont',22,y,172,28,'+10 SECONDS',()=>watchRewarded('continue',()=>resumeAfterContinue()),{col:'orange',sc:2,sub:'WATCH AN AD ('+(2-G.world.conts)+' LEFT)'}),y+=34;
 if(!r.doubled&&r.carrots>0)btn('double',22,y,172,26,'DOUBLE CARROTS',()=>watchRewarded('double_carrots',()=>{SAVE.carrots+=r.carrots;r.carrots*=2;r.doubled=true;writeSave();Audio_.play('coin')}),{col:'yellow',sc:1,sub:'WATCH AN AD'}),y+=32;
 if(sp.mode==='level'&&won&&sp.id<29)btn('next',38,y,140,26,'NEXT LEVEL',()=>leaveResult(()=>openLevel(sp.id+1)),{col:'green'}),y+=31;
 btn('retry',38,y,140,26,'TRY AGAIN',()=>leaveResult(()=>{sp.mode==='level'?openLevel(sp.id):sp.mode==='daily'?openDaily():openEndless()}),{col:'blue'});y+=31;
 btn('menu',38,y,140,24,sp.mode==='level'?'MAP':'MENU',()=>leaveResult(()=>go(sp.mode==='level'?'map':'title')),{col:'grey'})}
function goalShort(sp){return sp.type==='count'?'BONK '+goalOf(sp):sp.type==='boss'?'BONK THE KING':'NEEDED '+goalOf(sp)}
function drawShop(){drawBg(0,G.t,offY());dim(.4);ttl('SHED SHOP',12);carrotsHud(W/2-34,334);
 ['upg','ham','boo'].forEach((k,i)=>btn('t_'+k,8+i*68,40,64,20,['UPGRADES','HAMMERS','BOOSTERS'][i],()=>{G.tab=k;Audio_.play('click')},{col:G.tab===k?'green':'dark',sc:1}));
 if(G.tab==='upg')UKEYS.forEach((k,i)=>{const u=UPG[k],lv=SAVE.gear[k],y=68+i*66;panel(10,y,196,60,'#2a3560');T(u.name,18,y+6,2,'#ffcf3a');T(u.desc,18,y+24,1,'#cfe0ff');
  for(let j=0;j<5;j++)R(18+j*12,y+36,10,6,j<lv?'#4fd05a':'#18204a');
  const max=lv>=5;btn('u_'+k,118,y+34,82,22,max?'MAX':String(u.cost[lv]),()=>buy(u.cost[lv],()=>{SAVE.gear[k]++}),{col:'yellow',dis:max,sc:1,icon:max?null:(x,yy)=>iconCarrot(x,yy)})});
 if(G.tab==='ham')HAMMERS.forEach((h,i)=>{const x=10+(i%2)*100,y=68+Math.floor(i/2)*88;panel(x,y,96,82,h.id===SAVE.hammer?'#3a6a3a':'#2a3560');drawHammer(x+48,y+30,-.5,h.id,1.3);T(h.name,x+48,y+46,1,'#fff','c');
  const own=SAVE.own[h.id];btn('h_'+h.id,x+8,y+56,80,20,h.id===SAVE.hammer?'EQUIPPED':own?'EQUIP':String(h.cost),()=>{if(own){SAVE.hammer=h.id;writeSave();Audio_.play('equip')}else buy(h.cost,()=>{SAVE.own[h.id]=1;SAVE.hammer=h.id})},{col:own?'green':'yellow',sc:1,dis:h.id===SAVE.hammer,icon:own?null:(xx,yy)=>iconCarrot(xx,yy)})});
 if(G.tab==='boo')Object.keys(BOOSTERS).forEach((k,i)=>{const b=BOOSTERS[k],y=72+i*80;panel(10,y,196,70,'#2a3560');T(b.name,18,y+8,2,'#ffcf3a');T(b.desc,18,y+26,1,'#cfe0ff');T('YOU HAVE '+SAVE.boost[k],18,y+40,1,'#a8f5a0');
  btn('bb_'+k,118,y+38,82,24,String(b.cost),()=>buy(b.cost,()=>{SAVE.boost[k]++}),{col:'yellow',sc:1,icon:(x,yy)=>iconCarrot(x,yy)})});
 backBtn(()=>go('title'))}
function buy(cost,fn){if(SAVE.carrots<cost){Audio_.play('nope');toast('NOT ENOUGH CARROTS');return}SAVE.carrots-=cost;fn();writeSave();Audio_.play('buy');spawn(16,W/2,200,{cols:['#ffcf3a','#ff9a3a','#fff'],s0:30,s1:60,l0:.4,l1:.4,sq:true,sz:3})}
function drawSettings(){drawBg(1,G.t,offY());dim(.45);ttl('SETTINGS',14);const s=SAVE.settings;let y=54;
 const tg=(id,l,k)=>{btn(id,28,y,160,26,l+(s[k]?' ON':' OFF'),()=>{s[k]=!s[k];writeSave();Audio_.apply();Audio_.play('click');if(k==='vib'&&s.vib)vibrate(30)},{col:s[k]?'green':'grey'});y+=32};
 tg('music','MUSIC','music');tg('sfx','SOUND FX','sfx');tg('vib','VIBRATION','vib');
 btn('keys',28,y,160,26,'CONTROLS',()=>{G.kpage=0;go('keys')},{col:'blue'});y+=32;
 btn('tut',28,y,160,26,'REPLAY TUTORIAL',()=>{SAVE.tutorial=false;SAVE.seen={};writeSave();Audio_.play('click');toast('TUTORIAL ON FOR LEVEL 1')},{col:'purple'});y+=32;
 btn('erase',28,y,160,26,'ERASE SAVE',()=>{G.conf={q:'ERASE ALL PROGRESS?',yes:()=>{store.del(SAVE_KEY);SAVE=defSave();writeSave();Audio_.apply();toast('SAVE ERASED');go('title')},no:()=>go('settings')};go('confirm')},{col:'red'});y+=36;
 T('V1.0.0  MADE BY RETROGAMINGDAD',W/2,y,1,'#fff6d0','c');backBtn(()=>go(G.from==='pause'?'pause':'title'))}
function drawKeys(){drawBg(1,G.t,offY());dim(.55);ttl('CONTROLS',8);
 T('TAP AN ACTION, THEN PRESS A KEY',W/2,36,1,'#cfe0ff','c');
 KACT.forEach((a,i)=>{const x=6+(i%2)*104,y=48+Math.floor(i/2)*30;const w8=G.keyWait===a;
  btn('k_'+a,x,y,100,26,'',()=>{G.keyWait=a;Audio_.play('click')},{col:w8?'orange':'dark',sc:1});T(KNAME[a],x+50,y+5,1,'#fff','c');T(w8?'PRESS A KEY':keyLabel(SAVE.keys[a]),x+50,y+15,1,w8?'#fff':'#ffcf3a','c')});
 T('PAD: D-PAD MOVE, A BONK, X BOOST',W/2,290,1,'#a8f5a0','c');T('START PAUSE, B BACK',W/2,300,1,'#a8f5a0','c');T('NUMPAD 1-9 ALSO BONKS HOLES',W/2,310,1,'#a8f5a0','c');
 btn('kreset',48,322,120,22,'RESET KEYS',()=>{SAVE.keys=Object.assign({},DEFKEYS);writeSave();Audio_.play('rebind')},{col:'grey',sc:1});
 backBtn(()=>{G.keyWait=null;go('settings')})}
function drawHow(){drawBg(0,G.t,offY());dim(.5);ttl('HOW TO PLAY',10);panel(10,40,196,296,'#2a3560');
 const pages=[[['BONK MOLES BEFORE THEY HIDE!','#ffcf3a'],['TAP A HOLE, OR USE KEYS Q W E /','#fff'],['A S D / Z X C, NUMPAD, OR MOVE','#fff'],['THE CURSOR AND PRESS SPACE.','#fff'],['',''],['BONK IN A ROW FOR COMBOS: X2','#a8f5a0'],['AT 5, X3 AT 10, X4 AT 15.','#a8f5a0'],['',''],['A MOLE THAT HIDES BREAKS IT.','#ffb0a0'],['',''],['SPEND CARROTS IN THE SHED SHOP','#ffd0a0'],['ON UPGRADES, HAMMERS AND','#ffd0a0'],['BOOSTERS.','#ffd0a0']],
  [['WHO IS WHO','#ffcf3a'],['MOLE: 1 POINT','#fff'],['HARD HAT: BONK TWICE, 3 POINTS','#fff'],['GOLDEN MOLE: 5 POINTS + CARROTS','#ffcf3a'],['BOMB MOLE: DO NOT BONK! STUNS','#ffb0a0'],['YOU AND COSTS 5 POINTS','#ffb0a0'],['BUNNY: DO NOT BONK! -3 POINTS','#ffb0a0'],['KING MOLE: BOSS. BONK HIM OVER','#ff9a3a'],['AND OVER UNTIL HE GIVES UP.','#ff9a3a'],['',''],['SLOW-MO AND FRENZY BOOSTERS:','#a8f5a0'],['PRESS BOOST (B KEY, PAD X).','#a8f5a0'],['MOLE MAYHEM: 5 HEARTS, ENDLESS.','#cfe0ff']]];
 pages[G.page].forEach((l,i)=>T(l[0],W/2,52+i*16,1,l[1]||'#fff','c'));
 if(G.page===1){drawCritter({type:'helmet',ph:'up',hit:0,hp:2},40,316,1,G.t,0);drawCritter({type:'gold',ph:'up',hit:0,hp:1},86,316,1,G.t,0);drawCritter({type:'bomb',ph:'up',hit:0,hp:1},132,316,1,G.t,0);drawCritter({type:'bunny',ph:'up',hit:0,hp:1},178,316,1,G.t,0)}
 else{drawHammer(150,300,Math.sin(G.t*5)*.6,SAVE.hammer,1.3);drawCritter({type:'mole',ph:'up',hit:0,hp:1},70,320,1,G.t,0)}
 btn('pg',140,342,64,22,G.page?'BACK':'NEXT',()=>{G.page=1-G.page;Audio_.play('click')},{col:'blue',sc:1});
 btn('back',12,342,64,22,'DONE',()=>{Audio_.play('back');go(G.from==='pause'?'pause':'title')},{col:'grey',sc:1})}
function drawConfirm(){dim(.7);panel(18,130,180,110,'#2a3560');T(G.conf.q,W/2,150,1,'#fff','c');T('THIS CANNOT BE UNDONE',W/2,164,1,'#ffb0a0','c');
 btn('no',28,196,74,28,'NO',()=>{Audio_.play('back');G.conf.no()},{col:'grey'});btn('yes',114,196,74,28,'YES',()=>{Audio_.play('click');G.conf.yes()},{col:'red'})}
function drawPause(){dim(.6);ttl('PAUSED',90);let y=140;
 btn('resume',38,y,140,28,'RESUME',()=>{Audio_.play('click');G.screen='play';G.lastT=performance.now()},{col:'green'});y+=34;
 btn('phow',38,y,140,26,'HOW TO PLAY',()=>{G.page=0;G.from='pause';G.screen='how'},{col:'purple'});y+=32;
 btn('pset',38,y,140,26,'SETTINGS',()=>{G.from='pause';G.screen='settings'},{col:'grey'});y+=32;
 btn('quit',38,y,140,26,'QUIT ROUND',()=>{Audio_.play('back');quitRun()},{col:'red'})}
function drawAd(){dim(.85);panel(28,140,160,100,'#18204a');T('ADVERTISEMENT',W/2,152,1,'#ffcf3a','c');T('(PLACEHOLDER OUTSIDE RUN)',W/2,166,1,'#cfe0ff','c');
 const left=Math.max(0,Math.ceil(G.ad.dur-G.ad.t));T(G.ad.kind==='interstitial'?'BACK IN '+left:'REWARD IN '+left,W/2,194,2,'#fff','c');bar(48,220,120,6,G.ad.t/G.ad.dur,'#ffcf3a')}

/* Mole Bonk Garden - game state, rounds, ads, input (touch / mouse / keyboard / gamepad), loop */
const G={screen:'title',t:0,world:null,spec:null,res:null,ad:null,cursor:4,focus:null,nav:false,swing:[],banner:null,toastT:0,toastS:'',keyWait:null,conf:null,page:0,tab:'upg',gsel:0,lastAd:-1e9,boostSel:'none',golden:false,from:null,count:0,tipQ:[],hurry:false};
function go(s){G.screen=s;G.from=null;G.focus=null;if(s!=='play')Audio_.music(s==='map'?GARDENS[G.gsel].music:'garden')}
function toast(s){G.toastS=s;G.toastT=1.8}
/* ---------- ads (RUN.world via MBAds bridge; placeholder elsewhere) ---------- */
const ADS=()=>window.MBAds||{isRunHost(){return false}};
function track(n,p){try{window.MBAnalytics&&window.MBAnalytics.recordCustomEvent(n,p||{})}catch(e){}}
async function watchRewarded(kind,cb){track('rewarded_request',{kind});const A=ADS();
 if(A.isRunHost&&A.isRunHost()){Audio_.suspend();let ok=false;try{ok=!!(await A.showRewarded({adDisplayId:kind,adDisplayName:{continue:'Plus 10 Seconds',double_carrots:'Double Carrots',golden_hammer:'Golden Hammer'}[kind]||'Reward'}))}catch(e){ok=false}Audio_.resume();G.lastAd=G.t;SAVE.runsSinceAd=0;
  if(ok){cb();track('rewarded_done',{kind})}else toast('AD NOT AVAILABLE RIGHT NOW');return}
 G.ad={kind,t:0,dur:2,cb}}
function maybeInterstitial(next){if(SAVE.runsSinceAd>=3&&G.t-G.lastAd>=75){SAVE.runsSinceAd=0;G.lastAd=G.t;writeSave();track('interstitial',{at:'between_levels'});const A=ADS();
  if(A.isRunHost&&A.isRunHost()){Audio_.suspend();Promise.resolve(A.showInterstitial({adDisplayId:'between_levels',adDisplayName:'Between Levels'})).catch(()=>{}).then(()=>{Audio_.resume();next()});return}
  G.ad={kind:'interstitial',t:0,dur:1.5,cb:next};return}next()}
function leaveResult(next){maybeInterstitial(next)}
/* ---------- rounds ---------- */
function openLevel(id){G.spec=levelSpec(id);G.gsel=G.spec.garden;G.golden=false;G.boostSel='none';go('pre')}
function openEndless(){G.spec=endlessSpec();G.golden=false;G.boostSel='none';go('pre')}
function openDaily(){G.spec=dailySpec(todayKey(),highGarden());G.golden=false;G.boostSel='none';go('pre')}
function startRun(){const sp=G.spec;const mercy=sp.mode==='level'?Math.min(3,SAVE.fails[sp.id]||0):0;
 G.world=newWorld(sp,{seed:sp.mode==='endless'?(Math.random()*1e9)|0:sp.seed+((SAVE.fails[sp.id]||0)*1009)+(G.retry=(G.retry||0)+1)*31,golden:G.golden,mercy});
 G.res=null;G.boostOn=G.boostSel!=='none'&&SAVE.boost[G.boostSel]>0?G.boostSel:null;G.golden=false;G.swing=[];G.banner=null;G.tipQ=[];G.hurry=false;
 G.count=1.6;G.screen='play';G.focus=null;G.cursor=4;G.tut=sp.mode==='level'&&sp.id===0&&!SAVE.tutorial?0:-1;G.tutT=0;
 Audio_.music(sp.type==='boss'?'boss':GARDENS[sp.garden].music);Audio_.play('count');if(sp.type==='boss')setTimeout(()=>Audio_.play('king'),300);track('round_start',{mode:sp.mode,id:sp.id})}
function doBonk(h){const w=G.world;if(!w||G.screen!=='play'||G.count>0||w.over)return;G.cursor=h;const ok=bonk(w,h);if(ok)G.swing.push({h,t:0});handleEv()}
function useBooster(){const w=G.world;if(!w||!G.boostOn||G.count>0||w.over)return;const k=G.boostOn;if(SAVE.boost[k]<=0)return;SAVE.boost[k]--;writeSave();useBoost(w,k);G.boostOn=null;handleEv()}
function quitRun(){const sp=G.spec;G.world=null;go(sp.mode==='level'?'map':'title')}
function resumeAfterContinue(){if(continueRun(G.world)){G.screen='play';G.count=1.2;G.res=null;Audio_.music(G.spec.type==='boss'?'boss':GARDENS[G.spec.garden].music);track('continue',{n:G.world.conts})}}
const TIPS={mole:'BONK THE MOLES!',helmet:'HARD HAT: BONK TWICE!',gold:'GOLDEN MOLE: BONUS CARROTS!',bomb:'BOMB MOLE: DO NOT BONK!',bunny:'BUNNY: LEAVE IT ALONE!',king:'THE KING! BONK HIM AGAIN!'};
function handleEv(){const w=G.world;if(!w)return;
 for(const e of w.ev){const h=e.h!=null?HOLES[e.h]:null;
  switch(e.e){
   case'pop':Audio_.play('pop',.5,1+Math.random()*.2);spawn(5,h.x,h.y,{cols:GARDENS[w.sp.garden].dirt,s0:20,s1:30,a0:3.6,a1:2.2,g:120,l0:.3,sq:true,sz:2});break;
   case'first':if(!SAVE.seen[e.type]){SAVE.seen[e.type]=1;G.tipQ.push(TIPS[e.type]);if(e.type!=='mole'&&e.type!=='king')w.slowT=Math.max(w.slowT,1.6)}break;
   case'bonk':{const big=e.combo>=5;Audio_.play(big?'bonk2':'bonk',.9,1+Math.min(.5,e.combo*.02));if(e.type==='gold')Audio_.play('gold',.7);vibrate(12);shake=Math.max(shake,e.type==='king'?3:1.5);
    spawn(10,h.x,h.y-18,{cols:['#fff','#ffcf3a','#ffd0a0'],s0:30,s1:60,l0:.2,l1:.25,sq:true,sz:2});floatText('+'+e.pts,h.x,h.y-40,e.type==='gold'?'#ffcf3a':'#fff');
    if(e.combo===5||e.combo===10||e.combo===15){Audio_.play('combo');G.banner={s:'COMBO X'+(1+e.combo/5)+'!',t:1.2,c:'#ffcf3a'}}break}
   case'clank':Audio_.play('clank');spawn(6,h.x,h.y-28,{cols:['#ffcf3a','#fff'],s0:40,s1:60,l0:.2,sq:true,sz:2});floatText('CLANK!',h.x,h.y-44,'#ffcf3a');break;
   case'whiff':Audio_.play('whiff',.6);break;
   case'boom':Audio_.play('boom');vibrate(80);shake=6;flash=.6;flashCol='#ffcf3a';spawn(26,h.x,h.y-20,{cols:['#ffcf3a','#ff9a3a','#ee5a4a','#2b1b2f'],s0:40,s1:90,l0:.3,l1:.4,sq:true,sz:3});floatText('-5 STUNNED!',h.x,h.y-46,'#ffb0a0');break;
   case'bunny':Audio_.play('bunny');vibrate(40);floatText('-3 POOR BUNNY!',h.x,h.y-44,'#ffb0c8');break;
   case'miss':Audio_.play('miss',.5);floatText('ESCAPED',h.x,h.y-30,'#ffb0a0');break;
   case'heart':Audio_.play('heart');shake=3;break;
   case'kinghit':Audio_.play('kinghit');break;
   case'kingdown':Audio_.play('kingdown');shake=8;spawn(40,h.x,h.y-30,{cols:['#ffcf3a','#fff','#ee5a4a'],s0:40,s1:120,l0:.5,l1:.5,sq:true,sz:3});break;
   case'boost':Audio_.play(e.k==='slow'?'slow':'frenzy');G.banner={s:e.k==='slow'?'SLOW-MO!':'FRENZY X2!',t:1.4,c:'#a8f5a0'};break;
   case'win':case'lose':break}}
 w.ev.length=0;if(w.over&&!G.res)finishRun()}
function finishRun(){const w=G.world,sp=w.sp;const stars=starsFor(w);let carrots=carrotsFor(w);let rec=false;
 Audio_.play(w.won||sp.mode==='endless'&&w.score>0?'win':'lose');if(w.why==='time')Audio_.play('timeup',.6);
 if(sp.mode==='level'){const old=SAVE.stars[sp.id];if(stars>old){carrots+=15*(stars-old);if(old===0&&sp.id%10===9&&sp.id<29)setTimeout(()=>{toast('NEW GARDEN UNLOCKED!');Audio_.play('unlock')},900);SAVE.stars[sp.id]=stars}
  if(w.score>SAVE.best[sp.id]){SAVE.best[sp.id]=w.score;rec=SAVE.best[sp.id]>0&&old>0}
  if(w.won){SAVE.fails[sp.id]=0;if(sp.id===0)SAVE.tutorial=true}else SAVE.fails[sp.id]=(SAVE.fails[sp.id]||0)+1}
 if(sp.mode==='endless'){const top=SAVE.endless.top;rec=!top.length||w.score>top[0].s;top.push({s:w.score,d:todayKey().slice(5)});top.sort((a,b)=>b.s-a.s);top.length=Math.min(5,top.length)}
 if(sp.mode==='daily'&&w.won){const k=todayKey();if(!(SAVE.daily.d===k&&SAVE.daily.done)){carrots+=60;SAVE.daily={d:k,done:true,stars}}else SAVE.daily.stars=Math.max(SAVE.daily.stars,stars)}
 SAVE.carrots+=carrots;SAVE.total+=carrots;SAVE.bonks+=w.hits;SAVE.runsSinceAd++;writeSave();
 const canCont=!w.won&&w.conts<2&&sp.mode!=='endless'||sp.mode==='endless'&&w.conts<1;
 G.res={won:w.won,why:w.why,score:w.score,stars,carrots,hits:w.hits,miss:w.miss,combo:w.bestCombo,rec,canCont,doubled:false,t0:G.t};
 track('round_end',{mode:sp.mode,id:sp.id,won:w.won,score:w.score,stars});
 setTimeout(()=>{if(G.res&&G.screen==='play'){G.screen='result';Audio_.music('garden')}},900)}
/* ---------- play view ---------- */
function playUpdate(dt){const w=G.world;if(!w)return;for(const s of G.swing)s.t+=dt;G.swing=G.swing.filter(s=>s.t<.25);
 if(G.banner){G.banner.t-=dt;if(G.banner.t<=0)G.banner=null}
 if(!G.banner&&G.tipQ.length){G.banner={s:G.tipQ.shift(),t:2.2,c:'#ffffff'};Audio_.play('tip')}
 if(G.count>0){const before=Math.ceil(G.count/.5);G.count-=dt;if(G.count<=0){Audio_.play('go');G.banner={s:G.tut===0?'TAP THE MOLES!':'GO!',t:G.tut===0?2.5:.8,c:'#ffffff'}}else if(Math.ceil(G.count/.5)!==before)Audio_.play('count');return}
 if(w.over){return}
 // tutorial: slow the first moles until the player has bonked 3
 if(G.tut>=0){if(w.hits>=3&&G.tut===0){G.tut=1;G.banner={s:'NICE! BONK FAST FOR COMBOS!',t:2.4,c:'#a8f5a0'}}if(G.tut===0)w.slowT=Math.max(w.slowT,.1)}
 const sub=dt>1/30?2:1;for(let i=0;i<sub;i++)step(w,dt/sub);
 if(w.dur&&w.left<5&&!G.hurry){G.hurry=true;Audio_.play('hurry')}
 handleEv()}
function drawPlay(){const w=G.world,sp=w.sp;const g=sp.mode==='endless'?Math.floor(w.t/60)%3:sp.garden;
 cx.save();if(shake>0)cx.translate(Math.round((Math.random()-.5)*shake*2),Math.round((Math.random()-.5)*shake*2));
 drawBg(g,G.t,offY());
 for(let i=0;i<9;i++){const h=HOLES[i];drawHoleBack(h.x,h.y,g);const c=w.holes[i];
  if(c){const vis=c.ph==='rise'?c.t/RISE:c.ph==='up'?1:1-c.t/SINK;drawCritter(c,h.x,h.y,clamp(vis,0,1),G.t,g)}
  drawHoleFront(h.x,h.y,g)}
 // cursor (keyboard / pad)
 if(G.nav){const h=HOLES[G.cursor];const a=Math.floor(G.t*4)%2?'#ffffff':'#ffcf3a';R(h.x-27,h.y-44,8,2,a);R(h.x-27,h.y-44,2,8,a);R(h.x+19,h.y-44,8,2,a);R(h.x+25,h.y-44,2,8,a);R(h.x-27,h.y+12,8,2,a);R(h.x-27,h.y+6,2,8,a);R(h.x+19,h.y+12,8,2,a);R(h.x+25,h.y+6,2,8,a)}
 for(const s of G.swing){const h=HOLES[s.h];const k=s.t/.25;const ang=k<.4?-1.1+2.2*(k/.4):1.1-.9*((k-.4)/.6);drawHammer(h.x+18,h.y-26,ang,w.golden?'gold':SAVE.hammer,1.2)}
 drawParticles(0);cx.restore();
 // HUD
 panel(4,4,208,40,'#2a3560');T('SCORE',10,8,1,'#cfe0ff');T(String(w.score),10,18,2,'#fff');
 const m=mult(w);if(m>1)T('X'+m,74,18,2,w.frenzyT>0?'#a8f5a0':'#ffcf3a');
 if(w.dur){iconClock(110,13);const left=Math.ceil(w.left);T(String(left),120,10,1,left<=5&&Math.floor(G.t*4)%2?'#ee5a4a':'#fff');bar(104,26,60,5,w.left/w.dur,left<=5?'#ee5a4a':'#4fd05a')}
 if(sp.mode==='endless'){for(let i=0;i<5;i++)iconHeart(108+i*11,16,i<w.hearts)}
 btn('pause',186,10,22,22,'II',()=>{G.screen='pause';Audio_.play('pause')},{col:'grey',sc:1});
 // goal line
 let gl='';if(sp.type==='score'||sp.type==='nomiss')gl='GOAL '+goalOf(sp);if(sp.type==='count')gl=CRIT[sp.target].name+' '+w.cnt[sp.target]+'/'+goalOf(sp);if(sp.type==='nomiss')gl+='  ESCAPED '+w.miss+'/'+sp.maxMiss;
 if(sp.type==='boss')gl='KING';T(gl,10,34,1,'#ffd23c');
 if(sp.type==='boss'){bar(40,34,120,5,w.bossHp/sp.bossHp,'#ee5a4a')}
 if(w.combo>=2)T('COMBO '+w.combo,206,34,1,'#ffcf3a','r');
 if(w.slowT>.2)T('SLOW-MO '+Math.ceil(w.slowT),W/2,50,1,'#a8f5a0','c');if(w.frenzyT>0)T('FRENZY '+Math.ceil(w.frenzyT),W/2,58,1,'#a8f5a0','c');if(w.stun>0)T('STUNNED!',W/2,66,1,'#ffb0a0','c');
 if(w.golden)T('GOLDEN HAMMER',W/2,74,1,'#ffcf3a','c');
 if(G.boostOn)btn('boost',70,356,76,22,BOOSTERS[G.boostOn].name,()=>useBooster(),{col:'green',sc:1});
 if(G.count>0){T(String(Math.ceil(G.count/.5)),W/2,140,6,'#fff','c')}
 if(G.banner){const b=G.banner;const sc=b.s.length*12>W-10?1:2;panel(8,92,200,24,'#18204a');T(b.s,W/2,sc===2?97:100,sc,b.c,'c')}
 if(G.tut===0&&G.count<=0){const c=w.holes.findIndex(c=>c&&!c.hit&&CRIT[c.type].good);if(c>=0){const h=HOLES[c];const b=Math.sin(G.t*10)*3;R(h.x-1,h.y-60+b,3,8,'#fff');R(h.x-3,h.y-54+b,7,2,'#fff');R(h.x-2,h.y-52+b,5,2,'#fff')}}
 if(w.over&&!w.won&&sp.mode!=='endless')T(w.why==='time'?'TIME UP!':'TOO MANY ESCAPED!',W/2,150,2,'#fff','c');
 if(w.over&&w.won)T(sp.type==='boss'?'KING BONKED!':'DONE!',W/2,150,3,'#ffcf3a','c')}
/* ---------- input ---------- */
function toLogical(e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/CSS,(e.clientY-r.top)/CSS-offY()]}
function holeAt(x,y){let best=-1,bd=1e9;for(let i=0;i<9;i++){const h=HOLES[i];const dx=x-h.x,dy=y-(h.y-14);const d=dx*dx+dy*dy*.8;if(d<bd){bd=d;best=i}}return bd<34*34?best:-1}
function pdown(e){e.preventDefault();Audio_.init();Audio_.resume();G.nav=false;const[x,y]=toLogical(e);
 if(G.ad)return;
 if(G.screen==='play'&&G.world&&!G.world.over){const hb=hitAt(x,y);if(hb&&(hb.id==='pause'||hb.id==='boost')){UI.press={id:hb.id,in:true,h:hb};return}const h=holeAt(x,y);if(h>=0){doBonk(h);return}return}
 const hb=hitAt(x,y);if(hb)UI.press={id:hb.id,in:true,h:hb}}
function pup(e){if(!UI.press)return;const[x,y]=toLogical(e);const hb=hitAt(x,y);const p=UI.press;UI.press=null;if(hb&&hb.id===p.id&&hb.cb){if(hb.id!=='back'&&hb.id!=='pause')Audio_.play('click');hb.cb()}}
cv.addEventListener('pointerdown',pdown);addEventListener('pointerup',pup);cv.addEventListener('contextmenu',e=>e.preventDefault());
const NUMPAD={Numpad7:0,Numpad8:1,Numpad9:2,Numpad4:3,Numpad5:4,Numpad6:5,Numpad1:6,Numpad2:7,Numpad3:8};
function actionOf(code){for(const a of KACT)if(SAVE.keys[a]===code)return a;return null}
function onKey(code){Audio_.init();Audio_.resume();G.nav=true;
 if(G.keyWait){if(code==='Escape'){G.keyWait=null;return}const a=G.keyWait,prev=SAVE.keys[a];for(const k of KACT)if(SAVE.keys[k]===code&&k!==a)SAVE.keys[k]=prev;SAVE.keys[a]=code;G.keyWait=null;writeSave();Audio_.play('rebind');return}
 const a=actionOf(code);
 if(G.ad)return;
 if(G.screen==='play'&&G.world&&!G.world.over){
  if(NUMPAD[code]!=null){doBonk(NUMPAD[code]);return}
  if(a&&a[0]==='h'&&a.length===2){doBonk(+a[1]-1);return}
  if(a==='up'||a==='down'||a==='left'||a==='right'){moveCursor(a);return}
  if(a==='bonk'||code==='Enter'){doBonk(G.cursor);return}
  if(a==='boost'){useBooster();return}
  if(a==='pause'||code==='KeyP'||code==='Escape'){G.screen='pause';Audio_.play('pause');return}return}
 menuKey(a==='up'||a==='down'||a==='left'||a==='right'?a:code==='Enter'||code==='Space'||a==='bonk'?'ok':code==='Escape'||code==='Backspace'||a==='pause'?'back':null)}
function moveCursor(a){const r=Math.floor(G.cursor/3),c=G.cursor%3;const d={up:[-1,0],down:[1,0],left:[0,-1],right:[0,1]}[a];G.cursor=clamp(r+d[0],0,2)*3+clamp(c+d[1],0,2);Audio_.play('tick',.5)}
function menuKey(k){if(!k)return;const hs=UI.hits.filter(h=>h.cb||h.dis);if(!hs.length)return;let f=hs.find(h=>h.id===G.focus);
 if(k==='back'){if(G.screen==='play')return;const b=UI.hits.find(h=>h.id==='back'||h.id==='no'||h.id==='resume'||h.id==='menu');if(b&&b.cb){Audio_.play('back');b.cb()}return}
 if(k==='ok'){if(f&&f.cb){Audio_.play('click');f.cb()}else if(!f){G.focus=hs[0].id}return}
 if(!f){G.focus=hs[0].id;Audio_.play('tick',.5);return}
 const d={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[k];const fx=f.x+f.w/2,fy=f.y+f.h/2;let best=null,bs=1e9;
 for(const h of hs){if(h===f)continue;const dx=h.x+h.w/2-fx,dy=h.y+h.h/2-fy;const along=dx*d[0]+dy*d[1];if(along<=2)continue;const side=Math.abs(dx*d[1])+Math.abs(dy*d[0]);const s=along+side*2.5;if(s<bs){bs=s;best=h}}
 if(best){G.focus=best.id;Audio_.play('tick',.5)}}
addEventListener('keydown',e=>{if(e.repeat&&G.screen==='play')return;if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Tab'].includes(e.code)||G.keyWait)e.preventDefault();onKey(e.code)});
/* gamepad: A bonk/ok, B back, X boost, Start pause, d-pad / left stick move */
const PADPREV={};let padRep=0;
function pollPad(dt){let pads=[];try{pads=navigator.getGamepads?navigator.getGamepads():[]}catch(e){}const p=pads&&Array.from(pads).find(x=>x&&x.connected);if(!p)return;
 const b=i=>!!(p.buttons[i]&&p.buttons[i].pressed);const ax=p.axes||[];
 const st={a:b(0),b:b(1),x:b(2),start:b(9),up:b(12)||ax[1]<-.55,down:b(13)||ax[1]>.55,left:b(14)||ax[0]<-.55,right:b(15)||ax[0]>.55};
 const edge=k=>st[k]&&!PADPREV[k];const any=Object.values(st).some(Boolean);if(any){G.nav=true;Audio_.init();Audio_.resume()}
 padRep-=dt;const dirs=['up','down','left','right'];let dirHit=null;for(const d of dirs)if(edge(d)){dirHit=d;padRep=.35}else if(st[d]&&padRep<=0){dirHit=d;padRep=.12}
 const play=G.screen==='play'&&G.world&&!G.world.over&&!G.ad;
 if(G.keyWait){Object.assign(PADPREV,st);return}
 if(play){if(dirHit)moveCursor(dirHit);if(edge('a'))doBonk(G.cursor);if(edge('x'))useBooster();if(edge('start')){G.screen='pause';Audio_.play('pause')}}
 else if(!G.ad){if(dirHit)menuKey(dirHit);if(edge('a'))menuKey('ok');if(edge('b'))menuKey('back');if(edge('start')&&G.screen==='pause')menuKey('back')}
 Object.assign(PADPREV,st)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(G.screen==='play'&&G.world&&!G.world.over)G.screen='pause';Audio_.suspend()}else Audio_.resume()});
/* ---------- loop ---------- */
function update(dt){G.t+=dt;stepParticles(dt);pollPad(dt);if(G.toastT>0)G.toastT-=dt;
 if(G.ad){G.ad.t+=dt;if(G.ad.t>=G.ad.dur){const a=G.ad;G.ad=null;G.lastAd=G.t;SAVE.runsSinceAd=0;writeSave();a.cb&&a.cb()}return}
 if(G.screen==='play')playUpdate(dt)}
function draw(){if(G.screen==='art')return;const oy=offY();cx.setTransform(1,0,0,1,0,0);R(0,0,W,H,'#2b1b2f');cx.setTransform(1,0,0,1,0,oy);UI.hits=[];UI.off=oy;
 switch(G.screen){case'title':drawTitle();break;case'map':drawMap();break;case'pre':drawPre();break;case'play':drawPlay();break;case'result':drawResult();break;case'shop':drawShop();break;
  case'settings':drawSettings();break;case'keys':drawKeys();break;case'how':drawHow();break;case'confirm':drawConfirm();break;case'pause':drawPlay();UI.hits=[];drawPause();break}
 if(G.screen!=='play'&&G.screen!=='title')drawParticles(0);
 if(G.nav&&G.focus){const f=UI.hits.find(h=>h.id===G.focus);if(f){const a=Math.floor(G.t*4)%2?'#ffffff':'#ffcf3a';R(f.x-3,f.y-3,f.w+6,2,a);R(f.x-3,f.y+f.h+1,f.w+6,2,a);R(f.x-3,f.y-3,2,f.h+6,a);R(f.x+f.w+1,f.y-3,2,f.h+6,a)}else G.focus=null}
 if(G.toastT>0){panel(20,300,176,20,'#18204a');T(G.toastS,W/2,306,1,'#fff','c')}
 if(flash>0){cx.globalAlpha=flash*.4;R(0,-oy,W,H,flashCol);cx.globalAlpha=1}
 if(G.ad){UI.hits=[];drawAd()}}
let last=performance.now();
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{update(dt);draw()}catch(e){console.error(e)}requestAnimationFrame(frame)}
function boot(){loadSave();resize();addEventListener('resize',resize);Audio_.music('garden');requestAnimationFrame(frame)}
boot();

})();
