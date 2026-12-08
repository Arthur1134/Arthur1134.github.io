(()=>{
/* Ghost Pop Mansion - base: canvas, bitmap font, text, particles, UI widgets (shared Retro Gaming Dad pixel kit) */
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
 L.lines.forEach((ln,i)=>{const q=L.squash?L.squash[i]:1;if(q<1){cx.save();cx.translate(Math.round(x),0);cx.scale(q,1);cx.translate(-Math.round(x),0)}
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
const UI={hits:[],press:null,scroll:{},lastDown:null,ox:0};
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
function iconLockBadge(x,y){R(x-5,y-5,10,10,OUT);R(x-4,y-4,8,8,'#4a5478');R(x-2,y-3,4,1,'#e6ecff');R(x-2,y-2,1,2,'#e6ecff');R(x+1,y-2,1,2,'#e6ecff');R(x-3,y,6,4,'#e6ecff');R(x,y+1,1,2,'#4a5478')}
function backBtn(cb,label){btn('back',W/2-40,384-30,80,22,label||'BACK',()=>{Audio_.play('back');cb()},{col:'grey',sc:2})}
const offY=()=>Math.max(0,(H-384)/2);

/* Ghost Pop Mansion - constants, floors, colours, boosters, cosmetics, daily room, save */
const VERSION='1.0.1';
const W=216;            // logical width (216 x 384..470)
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
const fmt=n=>String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g,',');

/* ---------- board geometry (sim coordinates; the screen adds a vertical offset) ---------- */
const BR=8, RH=14, COLS=13, X0=4, CEIL=34, GY0=CEIL+BR, MAXR=26, LOSE=17;
const SX=W/2, SY=GY0+LOSE*RH+46;     // launcher position
const SPEED=300;
const COLORS=[
 {id:'pink',c:'#ff7ab8',d:'#b83a80',l:'#ffd6ec'},
 {id:'sky',c:'#5ac8ff',d:'#2a78b8',l:'#c8f0ff'},
 {id:'mint',c:'#6ee07a',d:'#2a9a4a',l:'#d0ffd4'},
 {id:'sun',c:'#ffd23c',d:'#c98a1a',l:'#fff2b0'},
 {id:'violet',c:'#b080ff',d:'#6a3ab8',l:'#e6d4ff'},
 {id:'peach',c:'#ff9a5a',d:'#c9561f',l:'#ffd8bc'}];

/* ---------- floors and bosses ---------- */
const FLOORS=[
 {id:'foyer',name:'The Foyer',short:'FOYER',music:'foyer',wall:'#6a3a8a',wall2:'#5a2f7a',floor:'#2a1a40',boss:{name:'SIR BOO-SLEY',act:['swap'],every:5}},
 {id:'library',name:'The Library',short:'LIBRARY',music:'library',wall:'#3a5a7a',wall2:'#2f4a68',floor:'#1a2a40',boss:{name:'MADAME PAGE',act:['ice','swap'],every:5}},
 {id:'kitchen',name:'The Kitchen',short:'KITCHEN',music:'kitchen',wall:'#2f7a6a',wall2:'#276a5a',floor:'#1a3a38',boss:{name:'CHEF SPOOKS',act:['rot','swap'],every:4}},
 {id:'attic',name:'The Attic',short:'ATTIC',music:'attic',wall:'#4a3a7a',wall2:'#3a2a68',floor:'#16122e',boss:{name:'GRAN GLOOM',act:['rot','ice','swap'],every:4}}];
const OBJ=['clear','clear','kittens','clear','score','kittens','clear','score','kittens','boss'];
const SHAPES=['full','tri','hourglass','stripes','arch','checker'];

/* the 40 rooms: floor f = id/10, room r = id%10 (room 9 = boss). Budgets (shots, score goal, boss HP) come from the solver bot (02-calib.js). */
function levelSpec(id){
 const f=Math.floor(id/10),r=id%10,boss=r===9;const obj=OBJ[r];
 const nc=[r<5?4:5,5,r<5?5:6,6][f];
 const rows=boss?9+Math.min(f,2):7+(r%3)+(f>=2?1:0);
 const N=Math.max(5,[9,8,7,6][f]-(r>=5?1:0));
 const sp={id,f,r,obj,nc,rows,N,boss,seed:id*131+17,shape:boss?'full':SHAPES[(id*7+f+r)%SHAPES.length],
  rb:id>=3?.045+f*.01:0,bomb:id>=8?.03+f*.005:0,ice:f>=1?.05+.01*r*(f>=2?1:.5)/2:0,chest:f>=2?2+(r>=6?1:0)+(f>=3?1:0):0,candle:f>=1&&r>=3?1+(r>=7?1:0):0,
  qRb:id>=5?.06:0,qBomb:f>=2?.04:0,kit:obj==='kittens'?Math.min(4,2+(f>=2?1:0)+(r>=8?1:0)):0,
  refill:obj==='score'||boss,shots:CAL.shots[id],goal:CAL.goal[id]};
 if(boss){sp.hp=CAL.goal[id];sp.bossCfg=FLOORS[f].boss}
 return sp}
const roomName=id=>FLOORS[Math.floor(id/10)].short+' '+(id%10===9?'BOSS':(id%10)+1);
function objText(sp){return sp.obj==='clear'?'CLEAR THE BOARD':sp.obj==='kittens'?'FREE '+sp.kit+' KITTENS':sp.obj==='score'?'SCORE '+fmt(sp.goal):'BEAT '+sp.bossCfg.name}
/* daily room: a normal (non-boss) room from the date, with a fresh board seed */
function todayKey(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function dailySpec(key){const h=hashStr('gpm'+key);const ids=[];for(let i=0;i<40;i++)if(i>=6&&![4,7,9].includes(i%10))ids.push(i);const id=ids[h%ids.length];const sp=levelSpec(id);
 sp.daily=true;sp.shots=Math.ceil(sp.shots*1.25)+2;return sp}   /* same board as that room: calibrated and solver-verified */

/* ---------- boosters, cosmetics ---------- */
const BOOST=[{id:'shots',name:'Extra Shots',desc:'+5 shots',price:60},{id:'aim',name:'Aim Extender',desc:'Longer aim line',price:40},{id:'swap',name:'Color Swap',desc:'Change your bubble',price:40}];
const LAUNCH=[
 {id:'cauldron',name:'Cauldron',price:0,a:'#4a4a6a',b:'#8a8ab0',c:'#6ee07a'},
 {id:'teacup',name:'Tea Cup',price:120,a:'#e8e0f0',b:'#ffffff',c:'#ff7ab8'},
 {id:'candy',name:'Candy Cane',price:160,a:'#ee4a5a',b:'#ffffff',c:'#ffd6ec'},
 {id:'bat',name:'Bat Wing',price:220,a:'#3a2a5a',b:'#6a4a9a',c:'#ffd23c'},
 {id:'moon',name:'Moon Beam',price:300,a:'#4a6ab8',b:'#c8d8ff',c:'#fff2b0'},
 {id:'gold',name:'Golden Wand',price:500,a:'#c98a1a',b:'#ffd23c',c:'#ffffff'}];
const PETS=[
 {id:'none',name:'No Pet',price:0},
 {id:'boo',name:'Boo Buddy',price:100,body:'#f4f0ff',acc:'#ff7ab8'},
 {id:'cat',name:'Mew-Boo',price:180,body:'#ffe0b8',acc:'#ff9a5a'},
 {id:'bat',name:'Bitsy Bat',price:240,body:'#8a6ad0',acc:'#ffd23c'},
 {id:'pump',name:'Pumpkin Pal',price:300,body:'#ff9a3a',acc:'#6ee07a'},
 {id:'crown',name:'Royal Boo',price:500,body:'#fff2b0',acc:'#ff4a6a'}];
const CANDY_WIN=10;

/* ---------- save ---------- */
const SAVE_KEY='ghostPopMansion.v1';
const store=(()=>{let mem={};try{const t='__gpm';localStorage.setItem(t,'1');localStorage.removeItem(t);return{get:k=>localStorage.getItem(k),set:(k,v)=>localStorage.setItem(k,v),del:k=>localStorage.removeItem(k)}}catch(e){return{get:k=>mem[k]||null,set:(k,v)=>{mem[k]=v},del:k=>{delete mem[k]}}}})();
function defSave(){return{v:1,candy:60,total:0,rooms:0,pops:0,
 settings:{music:true,sfx:true,vib:true},stars:new Array(40).fill(0),best:new Array(40).fill(0),
 boost:{shots:1,aim:1,swap:1},own:{launch:{cauldron:1},pet:{none:1}},eq:{launch:'cauldron',pet:'none'},
 tutorial:false,daily:{d:'',done:false,stars:0},endless:{top:[]},runsSinceAd:0}}
let SAVE=defSave();
function loadSave(){try{const r=store.get(SAVE_KEY);if(r){const o=JSON.parse(r);const d=defSave();
  SAVE=Object.assign(d,o);for(const k of['settings','boost','eq','daily','endless'])SAVE[k]=Object.assign(d[k],o[k]||{});
  SAVE.own={launch:Object.assign({cauldron:1},(o.own&&o.own.launch)||{}),pet:Object.assign({none:1},(o.own&&o.own.pet)||{})};
  for(const k of['stars','best']){if(!Array.isArray(SAVE[k])||SAVE[k].length!==40)SAVE[k]=new Array(40).fill(0)}
  if(!Array.isArray(SAVE.endless.top))SAVE.endless.top=[]}}catch(e){SAVE=defSave()}}
function writeSave(){try{store.set(SAVE_KEY,JSON.stringify(SAVE))}catch(e){}}
function roomUnlocked(id){return id===0||SAVE.stars[id-1]>0}
function floorUnlocked(f){return f===0||SAVE.stars[f*10-1]>0}
function totalStars(){return SAVE.stars.reduce((a,b)=>a+b,0)}

/* solver-bot calibration (generated by tools/calib.mjs + apply-calib.mjs): shots budget per room, score goal / boss HP */
const CAL={shots:[28,32,28,36,32,28,54,34,28,47,39,36,28,28,36,28,28,39,28,52,47,28,28,56,41,28,63,43,28,56,78,54,28,41,45,28,28,47,28,61],
goal:[600,600,600,600,1000,600,600,1100,600,138,600,600,600,600,1250,600,600,1100,600,160,600,600,600,600,2650,600,600,2500,600,176,600,600,600,600,2100,600,600,2500,600,193]};

/* Ghost Pop Mansion - board simulation (pure, deterministic; also driven by the node solver bot) */
const rowP=(w,r)=>(r+w.sh)&1;
const cellX=(w,r,c)=>X0+BR+c*2*BR+(rowP(w,r)?BR:0);
const cellY=r=>GY0+r*RH;
const validC=(w,r,c)=>r>=w.cr&&r<MAXR&&c>=0&&c<COLS-rowP(w,r);
function nbrs(w,r,c){const a=rowP(w,r)?c:c-1;const o=[[r,c-1],[r,c+1],[r-1,a],[r-1,a+1],[r+1,a],[r+1,a+1]];return o.filter(q=>validC(w,q[0],q[1]))}
const mkN=c=>({t:'n',c,ice:0,hp:0,kit:0});
const mkS=t=>({t,c:-1,ice:0,hp:t==='chest'?2:0,kit:0});
const cellsOf=w=>{const o=[];for(let r=w.cr;r<MAXR;r++)for(let c=0;c<COLS;c++)if(w.g[r][c])o.push([r,c]);return o};
const countCells=w=>{let n=0;for(let r=w.cr;r<MAXR;r++)for(let c=0;c<COLS;c++)if(w.g[r][c])n++;return n};

function shapeKeep(shape,r,c,n,rows){const mid=(n-1)/2;switch(shape){
 case'tri':return c>=Math.floor(r*.8)&&c<=n-1-Math.floor(r*.8);
 case'hourglass':return Math.abs(c-mid)<=Math.abs(r-(rows-1)/2)*1.0+2;
 case'stripes':return !(c%4===3&&r>=2);
 case'arch':return !(r>=2&&r<=rows-3&&Math.abs(c-mid)<=1.5);
 case'checker':return !((r+c)%5===0&&r>0);
 default:return true}}
function pickCells(w,rnd,n,filter){const all=cellsOf(w).filter(q=>filter(w.g[q[0]][q[1]],q));const out=[];while(out.length<n&&all.length){out.push(all.splice(Math.floor(rnd()*all.length),1)[0])}return out}
function roomWon(w){const sp=w.sp;if(sp.mode==='endless')return false;if(sp.obj==='clear')return countCells(w)===0;if(sp.obj==='kittens')return w.freed>=sp.kit;if(sp.obj==='score')return w.score>=sp.goal;if(sp.obj==='boss')return w.hp<=0;return false}
/* a room that one lucky shot (either bubble, any angle) can win is re-rolled, so no room is trivial */
function trivialRoom(w){for(const b of [w.cur,w.nxt]){const seen=new Set();for(let a=8;a<=172;a+=2){const t=trace(w,a*Math.PI/180,false);if(!t.cell)continue;const key=t.cell[0]*16+t.cell[1];if(seen.has(key))continue;seen.add(key);
 const k={...w,g:w.g.map(r=>r.map(x=>x?{...x}:null)),ev:[],fl:null};k.g[t.cell[0]][t.cell[1]]={t:b.t,c:b.c,ice:0,hp:0,kit:0};resolveAt(k,t.cell[0],t.cell[1]);if(roomWon(k))return true}}return false}
function newRoom(sp,o){o=o||{};if(sp.mode==='endless')return newRoom0(sp,o,0);let w,salt=0;for(;salt<16;salt++){w=newRoom0(sp,o,salt);if(!trivialRoom(w))break}return w}
function newRoom0(sp,o,salt){o=o||{};const brnd=mulberry32(sp.seed*7+1+salt*7919);
 const w={sp,rnd:mulberry32(o.seed!=null?o.seed:sp.seed),g:[],sh:0,cr:0,st:'aim',shots:sp.mode==='endless'?1e9:sp.shots,used:0,score:0,pops:0,drops:0,freed:0,chests:0,candy:0,sinceDrop:0,N:sp.N,ev:[],fl:null,aimExt:false,
  hp:sp.boss?sp.hp:0,hpMax:sp.boss?sp.hp:0,bossN:0,over:null,reason:'',res:null,dropsCount:0,conts:0,cur:null,nxt:null,time:0};
 for(let r=0;r<MAXR;r++)w.g.push(new Array(COLS).fill(null));
 for(let r=0;r<sp.rows;r++){const n=COLS-rowP(w,r);for(let c=0;c<n;c++){if(!shapeKeep(sp.shape,r,c,n,sp.rows))continue;
   const lf=c>0?w.g[r][c-1]:null,up=r>0?w.g[r-1][c]:null;let col;const x=brnd();
   if(lf&&x<.3)col=lf.c;else if(up&&x<.55)col=up.c;else col=Math.floor(brnd()*sp.nc);if(col<0)col=Math.floor(brnd()*sp.nc);
   w.g[r][c]=mkN(col)}}
 removeFloating(w,true);
 for(const q of pickCells(w,brnd,sp.chest,x=>true))w.g[q[0]][q[1]]=mkS('chest');
 for(const q of pickCells(w,brnd,sp.candle,x=>x.t==='n'))w.g[q[0]][q[1]]=mkS('candle');
 const total=countCells(w);
 for(const q of cellsOf(w))if(w.g[q[0]][q[1]].t==='n'){const x=brnd();if(x<sp.rb)w.g[q[0]][q[1]]=mkS('rb');else if(x<sp.rb+sp.bomb)w.g[q[0]][q[1]]=mkS('bomb');else if(x<sp.rb+sp.bomb+sp.ice)w.g[q[0]][q[1]].ice=1}
 removeFloating(w,true);
 for(const q of pickCells(w,brnd,sp.kit,(x,q)=>x.t==='n'&&!x.ice&&q[0]>=Math.max(3,sp.rows-4)))w.g[q[0]][q[1]].kit=1;
 w.cur=newBubble(w);w.nxt=newBubble(w);return w}
function fillRow(w,r){const sp=w.sp,p=rowP(w,r),n=COLS-p,dc=w.dropsCount,nc=sp.mode==='endless'?Math.min(6,5+(dc>=12?1:0)):sp.nc;
 for(let c=0;c<n;c++){if(w.rnd()<.08)continue;let col=Math.floor(w.rnd()*nc);const l=c>0&&w.g[r][c-1];if(l&&l.c>=0&&w.rnd()<.4)col=l.c;
  const x=w.rnd();const ice=sp.mode==='endless'?Math.min(.1,dc*.004):sp.ice,rb=sp.rb||0;
  if(x<rb*.5)w.g[r][c]=mkS('rb');else if(sp.mode==='endless'&&dc>=8&&x<.03)w.g[r][c]=mkS('chest');else{w.g[r][c]=mkN(col);if(w.rnd()<ice)w.g[r][c].ice=1}}}
function present(w){const s=new Set();for(const q of cellsOf(w)){const x=w.g[q[0]][q[1]];if(x.t==='n'&&!x.ice)s.add(x.c)}return[...s]}
function newBubble(w){const pr=present(w),sp=w.sp,x=w.rnd();
 if(x<sp.qRb)return{t:'rb',c:-1};if(x<sp.qRb+sp.qBomb)return{t:'bomb',c:-1};
 const pool=pr.length?pr:Array.from({length:sp.nc},(_,i)=>i);return{t:'n',c:pool[Math.floor(w.rnd()*pool.length)]}}

/* ---------- matching, specials ---------- */
function group(w,r,c,col){const seen=new Set([r*16+c]),out=[],st=[[r,c]];
 while(st.length){const q=st.pop();out.push(q);for(const m of nbrs(w,q[0],q[1])){const k=m[0]*16+m[1];if(seen.has(k))continue;const x=w.g[m[0]][m[1]];if(x&&!x.ice&&(x.t==='rb'||(x.t==='n'&&x.c===col))){seen.add(k);st.push(m)}}}
 return out}
function blast(w,r,c){const x0=cellX(w,r,c),y0=cellY(r),o=[];for(const q of cellsOf(w)){const dx=cellX(w,q[0],q[1])-x0,dy=cellY(q[0])-y0;if(dx*dx+dy*dy<=30*30)o.push(q)}return o}
function rowCells(w,r){const o=[];for(let c=0;c<COLS;c++)if(w.g[r][c])o.push([r,c]);return o}
function removeFloating(w,silent){const seen=new Set(),st=[];
 for(let c=0;c<COLS-rowP(w,w.cr);c++)if(w.g[w.cr][c]){seen.add(w.cr*16+c);st.push([w.cr,c])}
 while(st.length){const q=st.pop();for(const m of nbrs(w,q[0],q[1])){const k=m[0]*16+m[1];if(!seen.has(k)&&w.g[m[0]][m[1]]){seen.add(k);st.push(m)}}}
 const out=[];for(const q of cellsOf(w))if(!seen.has(q[0]*16+q[1]))out.push(q);
 out.forEach((q,i)=>{const x=w.g[q[0]][q[1]];w.g[q[0]][q[1]]=null;if(!silent){w.ev.push({t:'drop',x:cellX(w,q[0],q[1]),y:cellY(q[0]),col:x.c,bt:x.t,ice:x.ice,kit:x.kit,i});if(x.kit){w.freed++;w.score+=200;w.ev.push({t:'kit',x:cellX(w,q[0],q[1]),y:cellY(q[0])})}if(x.t==='chest'){w.chests++;w.candy+=5;w.score+=100}}});
 if(!silent&&out.length){let s=0;s=25*out.length;w.score+=s;w.drops+=out.length;if(w.hp>0||w.hpMax)w.hp-=out.length}
 return out.length}
/* one resolution after a bubble sticks at (r,c): pops, special reactions, chains, then hanging bubbles drop. Returns {pop,drop} counts */
function resolveAt(w,r,c){const cell=w.g[r][c];let pending=new Map();const add=q=>{pending.set(q[0]*16+q[1],q)};
 const touched=new Set();
 const react=(x0,y0,tag)=>{const x=w.g[x0][y0];if(!x)return;const k=x0*16+y0;if(touched.has(k))return;
  if(x.ice){x.ice=0;touched.add(k);w.ev.push({t:'thaw',x:cellX(w,x0,y0),y:cellY(x0)});return}
  if(x.t==='chest'){touched.add(k);x.hp--;if(x.hp<=0){add([x0,y0])}else w.ev.push({t:'crack',x:cellX(w,x0,y0),y:cellY(x0)});return}
  if(x.t==='candle'){touched.add(k);w.ev.push({t:'candle',x:cellX(w,x0,y0),y:cellY(x0),row:x0});for(const q of rowCells(w,x0))add(q);return}
  if(x.t==='bomb'){touched.add(k);w.ev.push({t:'boom',x:cellX(w,x0,y0),y:cellY(x0)});for(const q of blast(w,x0,y0))add(q)}};
 let col=cell.c;
 if(cell.t==='bomb'){w.ev.push({t:'boom',x:cellX(w,r,c),y:cellY(r)});for(const q of blast(w,r,c))add(q)}
 else{if(cell.t==='rb'){let best=-1,bs=0;const cols=new Set();for(const m of nbrs(w,r,c)){const x=w.g[m[0]][m[1]];if(x&&x.t==='n'&&!x.ice)cols.add(x.c)}
   for(const k of cols){const n=group(w,r,c,k).length;if(n>bs){bs=n;best=k}}col=best}
  if(col>=0){const gp=group(w,r,c,col);if(gp.length>=3){for(const q of gp)add(q)}}}
 for(const m of nbrs(w,r,c)){if(!pending.has(m[0]*16+m[1]))react(m[0],m[1])}
 let wave=1,pop=0;
 while(pending.size){const cells=[...pending.values()];pending=new Map();touched.clear();const removed=new Set();
  cells.forEach((q,i)=>{const x=w.g[q[0]][q[1]];if(!x)return;w.g[q[0]][q[1]]=null;removed.add(q[0]*16+q[1]);pop++;
   w.score+=10*wave+(x.t==='chest'?100:0)+(x.kit?200:0);if(x.t==='chest'){w.chests++;w.candy+=5}
   if(x.kit){w.freed++;w.ev.push({t:'kit',x:cellX(w,q[0],q[1]),y:cellY(q[0])})}
   w.ev.push({t:'pop',x:cellX(w,q[0],q[1]),y:cellY(q[0]),col:x.c,bt:x.t,wave,i,kit:x.kit,ice:x.ice})});
  for(const q of cells)for(const m of nbrs(w,q[0],q[1])){if(!removed.has(m[0]*16+m[1]))react(m[0],m[1])}
  wave++}
 if(pop>0){w.ev.push({t:'chain',wave:wave-1,n:pop});}
 const drop=removeFloating(w,false);w.pops+=pop;if(w.hpMax)w.hp-=pop;
 return{pop,drop,chain:wave-1}}

/* ---------- flight ---------- */
function hitsBubble(w,x,y){const r0=Math.round((y-GY0)/RH);for(let r=Math.max(w.cr,r0-1);r<=Math.min(MAXR-1,r0+1);r++){const p=rowP(w,r);const c0=Math.round((x-X0-BR-(p?BR:0))/(2*BR));
  for(let c=Math.max(0,c0-1);c<=Math.min(COLS-1-p,c0+1);c++){const q=w.g[r][c];if(!q)continue;const dx=cellX(w,r,c)-x,dy=cellY(r)-y;if(dx*dx+dy*dy<169)return true}}return false}
function snapCell(w,x,y){const r0=Math.round((y-GY0)/RH);let best=null,bd=1e9;
 for(let r=Math.max(w.cr,r0-2);r<=Math.min(MAXR-1,r0+2);r++){const n=COLS-rowP(w,r);for(let c=0;c<n;c++){if(w.g[r][c])continue;
   let ok=r===w.cr;if(!ok)for(const m of nbrs(w,r,c))if(w.g[m[0]][m[1]]){ok=true;break}
   if(!ok)continue;const dx=cellX(w,r,c)-x,dy=cellY(r)-y,d=dx*dx+dy*dy;if(d<bd){bd=d;best=[r,c]}}}
 return best}
/* path of a shot fired at angle a (radians, pi/2 = straight up). dense=true keeps every 2 px point for animation */
function trace(w,a,dense){let x=SX,y=SY;const vx0=Math.cos(a),vy=-Math.sin(a);let vx=vx0;const verts=[[x,y]],pts=dense?[[x,y]]:null;let bn=0;const top=cellY(w.cr);
 for(let i=0;i<1500;i++){x+=vx*2;y+=vy*2;
  if(x<BR){x=2*BR-x;vx=-vx;bn++;verts.push([x,y])}else if(x>W-BR){x=2*(W-BR)-x;vx=-vx;bn++;verts.push([x,y])}
  if(dense)pts.push([x,y]);
  if(y<=top){y=top;break}
  if(hitsBubble(w,x,y))break}
 verts.push([x,y]);return{verts,pts,x,y,bn,cell:snapCell(w,x,y)}}

/* ---------- turn handling ---------- */
function fire(w,a){if(w.st!=='aim'||w.shots<=0)return false;a=clamp(a,.14,Math.PI-.14);const t=trace(w,a,true);if(!t.cell)return false;
 w.shots--;w.used++;w.fl={path:t.pts,i:0,b:w.cur,cell:t.cell,a};w.cur=w.nxt;w.nxt=newBubble(w);w.st='fly';w.ev.push({t:'fire',a});return true}
function swapBubbles(w){if(w.st!=='aim')return;const t=w.cur;w.cur=w.nxt;w.nxt=t;w.ev.push({t:'swap'})}
function stepRoom(w,dt){w.time+=dt;if(w.st==='fly'){const f=w.fl;f.i+=SPEED*dt/2;if(f.i>=f.path.length-1){landNow(w)}}}
function landNow(w){const f=w.fl;w.fl=null;let cell=f.cell;
 if(w.g[cell[0]][cell[1]]){cell=snapCell(w,cellX(w,cell[0],cell[1]),cellY(cell[0]))||cell}
 const b=f.b;w.g[cell[0]][cell[1]]={t:b.t,c:b.c,ice:0,hp:0,kit:0};w.ev.push({t:'land',x:cellX(w,cell[0],cell[1]),y:cellY(cell[0]),bt:b.t,col:b.c});
 const res=resolveAt(w,cell[0],cell[1]);w.last=res;
 afterShot(w)}
function bossAct(w){const cfg=w.sp.bossCfg;if(!cfg)return;const a=cfg.act[w.bossN%cfg.act.length];w.bossN++;const norm=cellsOf(w).filter(q=>{const x=w.g[q[0]][q[1]];return x.t==='n'&&!x.ice});const rnd=w.rnd;const info={t:'boss',a,list:[]};
 if(a==='swap'){for(let k=0;k<3&&norm.length>1;k++){const p=norm[Math.floor(rnd()*norm.length)],q=norm[Math.floor(rnd()*norm.length)];const x=w.g[p[0]][p[1]],y=w.g[q[0]][q[1]];if(x.c!==y.c){const t=x.c;x.c=y.c;y.c=t;info.list.push([cellX(w,p[0],p[1]),cellY(p[0])],[cellX(w,q[0],q[1]),cellY(q[0])])}}}
 else if(a==='ice'){for(let k=0;k<3&&norm.length;k++){const p=norm.splice(Math.floor(rnd()*norm.length),1)[0];w.g[p[0]][p[1]].ice=1;info.list.push([cellX(w,p[0],p[1]),cellY(p[0])])}}
 else if(a==='rot'){const rows=[];for(let r=w.cr;r<LOSE-1;r++){if(rowCells(w,r).length>=4)rows.push(r)}
  if(rows.length){const r=rows[Math.floor(rnd()*rows.length)],n=COLS-rowP(w,r),old=w.g[r].slice(0,n);for(let c=0;c<n;c++)w.g[r][(c+1)%n]=old[c];info.list.push([W/2,cellY(r)])}}
 w.ev.push(info);removeFloating(w,false)}
function dropCeiling(w){for(let r=MAXR-1;r>0;r--)w.g[r]=w.g[r-1];w.g[0]=new Array(COLS).fill(null);w.sh^=1;
 if(w.sp.refill)fillRow(w,0);else w.cr++;w.dropsCount++;w.ev.push({t:'ceil'});
 if(w.sp.mode==='endless')w.N=Math.max(4,8-Math.floor(w.dropsCount/5))}
function maxRow(w){let m=-1;for(const q of cellsOf(w))if(q[0]>m)m=q[0];return m}
function starsFor(w){const sp=w.sp,ratio=w.used/sp.shots;return ratio<=.5?3:ratio<=.75?2:1}
function afterShot(w){const sp=w.sp;w.sinceDrop++;
 const won=()=>{if(sp.mode==='endless')return false;if(sp.obj==='clear')return countCells(w)===0;if(sp.obj==='kittens')return w.freed>=sp.kit;if(sp.obj==='score')return w.score>=sp.goal;if(sp.obj==='boss')return w.hp<=0;return false};
 if(won()){finish(w,true);return}
 if(sp.refill&&countCells(w)===0){dropCeiling(w);w.sinceDrop=0}
 if(sp.boss&&w.used%sp.bossCfg.every===0)bossAct(w);
 if(w.sinceDrop>=w.N){dropCeiling(w);w.sinceDrop=0}
 if(won()){finish(w,true);return}
 if(maxRow(w)>=LOSE){finish(w,false,'full');return}
 if(w.shots<=0){finish(w,false,'shots');return}
 w.st='aim'}
function finish(w,win,reason){w.st=win?'won':'lost';w.reason=reason||'';w.over=win?'won':'lost';
 const stars=win&&!w.sp.daily&&w.sp.mode!=='endless'?starsFor(w):win?starsFor(w):0;
 w.res={won:win,stars,score:w.score,used:w.used,left:w.shots,candy:win?CANDY_WIN+6*stars+w.candy+(w.sp.boss?30:0):0,reason}}
/* continue after a loss: +5 shots, and if the board overflowed clear the lowest rows */
function continueRoom(w){if(w.over!=='lost')return false;w.shots+=5;w.conts++;
 if(w.reason==='full'){for(let r=LOSE-3;r<MAXR;r++)for(let c=0;c<COLS;c++){const x=w.g[r][c];if(x){w.g[r][c]=null;w.ev.push({t:'drop',x:cellX(w,r,c),y:cellY(r),col:x.c,bt:x.t,ice:0,kit:0,i:c})}}removeFloating(w,false)}
 w.over=null;w.res=null;w.st='aim';w.reason='';return true}
function useBoost(w,id){if(id==='shots'){w.shots+=5;return true}if(id==='aim'){w.aimExt=true;return true}
 if(id==='swap'&&w.st==='aim'){const pr=present(w);if(!pr.length)return false;const i=pr.indexOf(w.cur.c);w.cur={t:'n',c:pr[(i+1)%pr.length]};return true}return false}
const CANDY_WIN_=0;
function endlessSpec(){return{id:-1,f:0,r:0,obj:'endless',mode:'endless',nc:5,rows:5,N:8,boss:false,seed:Math.floor(Math.random()*1e6)+1,shape:'full',rb:.03,bomb:0,ice:0,chest:0,candle:0,qRb:.05,qBomb:.03,kit:0,refill:true,shots:1e9,goal:0}}

/* Ghost Pop Mansion - runtime chiptune "spooky swing" (menu + one loop per floor) + SFX. DSP is pure JS (Float32 buffers, also exported to WAV by node tools);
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
 menu:{name:'Spooky Swing',bpm:104,root:57,scale:SCALES.dorian,progs:[[0,3,0,4],[0,5,3,4],[5,3,0,4],[0,3,5,4]],swing:.3,duty:.25,drum:3,seed:8101,padWave:'tri',padV:.06,arpWave:'pulse',arpV:.04,leadV:.13,vib:.014,bassSet:[5,4,5],bassV:.21,echo:.22,echoG:.25},
 foyer:{name:'Haunted Hallway',bpm:112,root:55,scale:SCALES.minor,progs:[[0,5,3,4],[0,3,6,4],[5,3,0,4],[0,5,6,4]],swing:.28,duty:.25,drum:1,seed:8202,bassSet:[0,5,2],bassV:.22,leadV:.14,vib:.012,arpV:.04,echo:.18,echoG:.22},
 library:{name:'Whisper Stacks',bpm:100,root:62,scale:SCALES.dorian,progs:[[0,3,4,0],[0,5,3,4],[3,4,0,5],[0,3,5,4]],swing:.26,duty:.5,drum:3,seed:8303,leadWave:'tri',leadV:.17,vib:.02,bassSet:[3,1,3],bassV:.2,arpV:.035,arpWave:'tri',padWave:'sin',padV:.07,echo:.3,echoG:.35},
 kitchen:{name:'Cauldron Boogie',bpm:124,root:60,scale:SCALES.mixo,progs:[[0,3,4,3],[0,6,3,4],[3,3,0,4],[0,3,6,4]],swing:.32,duty:.125,drum:2,seed:8404,bassSet:[2,0,2],bassV:.24,leadV:.12,vib:.01,arpV:.045,arpOct:24,echo:.16,echoG:.2},
 attic:{name:'Moonlit Rafters',bpm:108,root:59,scale:SCALES.phryg,progs:[[0,1,5,4],[0,5,1,4],[3,1,0,4],[0,1,3,4]],swing:.27,duty:.25,drum:1,seed:8505,leadWave:'saw',leadV:.1,vib:.02,echo:.26,echoG:.3,padV:.07,padWave:'sin',padUp:12,arpV:.04,arpOct:24,bassSet:[1,3,1]}};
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
 count:(b)=>{vb(b,0,.22,440,.4,'pulse',{duty:.5,r:.06})},
 tick:(b)=>{vb(b,0,.02,1800,.12,'pulse',{duty:.25,r:.01})},
 shoot:(b)=>{vb(b,0,.14,300,.3,'pulse',{duty:.25,f1:1100,r:.04});nz(b,0,.1,.18,{dec:.04,hp:1})},
 bounce:(b)=>{vb(b,0,.08,900,.22,'pulse',{duty:.25,f1:1400,r:.03})},
 stick:(b)=>{vb(b,0,.07,180,.35,'sin',{f1:90,r:.03});nz(b,0,.05,.2,{dec:.02,lp:.4})},
 pop1:(b)=>{vb(b,0,.09,700,.3,'pulse',{duty:.25,f1:1500,r:.03});nz(b,0,.05,.2,{dec:.02,hp:1})},
 pop2:(b)=>{vb(b,0,.09,880,.3,'pulse',{duty:.25,f1:1800,r:.03});nz(b,0,.05,.2,{dec:.02,hp:1})},
 pop3:(b)=>{vb(b,0,.09,1100,.3,'pulse',{duty:.25,f1:2200,r:.03});nz(b,0,.05,.2,{dec:.02,hp:1})},
 pop4:(b)=>{vb(b,0,.09,1320,.3,'pulse',{duty:.25,f1:2640,r:.03});nz(b,0,.05,.2,{dec:.02,hp:1})},
 drop:(b)=>{vb(b,0,.5,1400,.25,'sin',{f1:200,r:.15});vb(b,.45,.08,110,.3,'sin',{f1:60,r:.04})},
 boom:(b)=>{nz(b,0,.4,.6,{dec:.14,lp:.5});kick(b,0,.7);vb(b,0,.3,200,.3,'saw',{f1:50,r:.1})},
 candle:(b)=>{nz(b,0,.3,.3,{dec:.12,lp:.6,sweep:.4});arpn(b,[784,988,1175,1568],.05,.06,.2,.22,{r:.12,sus:.4,dec:.1})},
 chest:(b)=>{vb(b,0,.25,150,.3,'saw',{f1:110,vib:.1,vibf:30,r:.08});arpn(b,[1047,1319,1568,2093],.25,.05,.1,.25)},
 crack:(b)=>{nz(b,0,.07,.5,{dec:.025,hp:1});vb(b,0,.08,260,.25,'pulse',{duty:.125,f1:140,r:.02})},
 thaw:(b)=>{arpn(b,[1568,1319,1047],0,.06,.12,.22,{duty:.125,r:.08});nz(b,0,.15,.12,{dec:.07,hp:1})},
 rainbow:(b)=>{arpn(b,[523,659,784,988,1175,1568],0,.045,.16,.26,{duty:.125,r:.1,sus:.5,dec:.1})},
 kitten:(b)=>{vb(b,0,.4,700,.3,'sin',{f1:1000,r:.12,vib:.04,vibf:10});vb(b,.2,.3,1000,.25,'sin',{f1:600,r:.12,vib:.04,vibf:10})},
 giggle:(b)=>{[1100,1400,1200,1550,1300,1650].forEach((f,i)=>vb(b,i*.055,.05,f,.2,'pulse',{duty:.5,f1:f*1.15,r:.015}))},
 ceil:(b)=>{nz(b,0,.4,.5,{dec:.2,lp:.15});vb(b,0,.35,70,.4,'sin',{f1:45,r:.1});vb(b,.3,.1,90,.3,'sin',{f1:60,r:.04})},
 warn:(b)=>{vb(b,0,.12,880,.25,'pulse',{duty:.5,r:.03});vb(b,.16,.12,880,.25,'pulse',{duty:.5,r:.03})},
 swap:(b)=>{vb(b,0,.06,700,.25,'pulse',{duty:.25,r:.02});vb(b,.06,.08,1050,.25,'pulse',{duty:.25,r:.03})},
 boost:(b)=>{arpn(b,[392,523,659,784,1047],0,.05,.14,.28,{duty:.25,r:.08});nz(b,0,.25,.15,{dec:.1,hp:1})},
 boss:(b)=>{vb(b,0,.5,110,.4,'saw',{f1:70,vib:.05,vibf:5,r:.2});vb(b,.1,.5,165,.2,'tri',{f1:100,r:.2});arpn(b,[330,392,330,262],.3,.1,.14,.2,{duty:.5})},
 bossout:(b)=>{[1500,1300,1600,1400,1800,1500,2000].forEach((f,i)=>vb(b,i*.07,.07,f,.22,'pulse',{duty:.5,r:.02}));vb(b,.5,.7,1047,.2,'sin',{f1:2093,r:.4})},
 win:(b)=>{const n=[523,659,784,1047,0,784,1047,1319];const t=[0,.12,.24,.36,.5,.6,.72,.86];n.forEach((f,i)=>{if(!f)return;vb(b,t[i],i===7?.6:.12,f,.28,'pulse',{duty:.25,r:.08,vib:i===7?.02:0});vb(b,t[i],i===7?.6:.12,f/2,.18,'tri',{r:.08})})},
 lose:(b)=>{[392,370,349,330].forEach((f,i)=>vb(b,i*.22,i===3?.6:.2,f,.3,'pulse',{duty:.5,r:.08,vib:i===3?.02:0,vibf:6}))},
 unlock:(b)=>{arpn(b,[523,659,784,1047,1319,1568],0,.06,.16,.26,{duty:.125,r:.08})},
 meow:(b)=>{vb(b,0,.25,800,.25,'sin',{f1:1100,r:.1,vib:.05,vibf:12})}};
const SFX_LEN={click:.2,back:.2,buy:.9,nope:.4,pause:.2,coin:.4,star:.9,count:.35,tick:.08,shoot:.3,bounce:.15,stick:.2,pop1:.2,pop2:.2,pop3:.2,pop4:.2,drop:.7,boom:.7,candle:.6,chest:.6,crack:.2,thaw:.4,rainbow:.5,kitten:.7,giggle:.45,ceil:.7,warn:.4,swap:.3,boost:.5,boss:1,bossout:1.3,win:1.6,lose:1.2,unlock:.8,meow:.4};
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


/* Ghost Pop Mansion - sprites and scene drawing (all art is drawn with code) */
const mkCv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const SPR={};
const PX=(g,x,y,col)=>{g.fillStyle=col;g.fillRect(x,y,1,1)};
function disc(g,cxx,cyy,r,fill,out,shade,hi){for(let y=0;y<16;y++)for(let x=0;x<16;x++){const dx=x+.5-cxx,dy=y+.5-cyy,d=Math.sqrt(dx*dx+dy*dy);if(d>r)continue;
  let c=fill;if(d>r-1.1)c=out;else if(shade&&dx+dy>5.5&&d>r-3.2)c=shade;PX(g,x,y,c)}
 if(hi){PX(g,4,3,hi);PX(g,5,3,hi);PX(g,3,4,hi);PX(g,4,4,hi);PX(g,3,5,hi)}}
const FACES=[
 g=>{PX(g,6,10,'#2b1b2f');PX(g,7,11,'#2b1b2f');PX(g,8,11,'#2b1b2f');PX(g,9,10,'#2b1b2f')},          // smile
 g=>{PX(g,7,10,'#2b1b2f');PX(g,8,10,'#2b1b2f');PX(g,7,11,'#2b1b2f');PX(g,8,11,'#2b1b2f')},          // o
 g=>{PX(g,6,10,'#2b1b2f');PX(g,7,10,'#2b1b2f');PX(g,8,10,'#2b1b2f');PX(g,9,10,'#2b1b2f')},          // flat
 g=>{PX(g,6,10,'#2b1b2f');PX(g,7,11,'#2b1b2f');PX(g,8,11,'#2b1b2f');PX(g,9,10,'#2b1b2f');PX(g,8,12,'#ff6a8a')}, // tongue
 g=>{PX(g,5,10,'#2b1b2f');PX(g,6,11,'#2b1b2f');PX(g,7,10,'#2b1b2f');PX(g,8,11,'#2b1b2f');PX(g,9,10,'#2b1b2f')}, // w
 g=>{PX(g,7,10,'#2b1b2f');PX(g,8,11,'#2b1b2f');PX(g,9,10,'#2b1b2f')}];                                // lopsided
function bubbleSpr(ci){const k='b'+ci;if(SPR[k])return SPR[k];const c=mkCv(16,16),g=c.getContext('2d'),co=COLORS[ci];
 disc(g,8,8,7.9,co.c,OUT,co.d,co.l);
 const eye=ci===5?[[5,6,2],[10,7,1]]:[[5,6,2],[10,6,2]];for(const e of eye){PX(g,e[0],e[1],'#2b1b2f');if(e[2]>1)PX(g,e[0],e[1]+1,'#2b1b2f')}
 FACES[ci%6](g);PX(g,3,9,mix(co.c,'#ff4a7a',.5));PX(g,12,9,mix(co.c,'#ff4a7a',.5));SPR[k]=c;return c}
function iceOverlay(){if(SPR.ice)return SPR.ice;const c=mkCv(16,16),g=c.getContext('2d');g.globalAlpha=.55;for(let y=0;y<16;y++)for(let x=0;x<16;x++){const dx=x+.5-8,dy=y+.5-8;if(dx*dx+dy*dy<=62)PX(g,x,y,'#bff2ff')}g.globalAlpha=1;
 for(let y=0;y<16;y++)for(let x=0;x<16;x++){const dx=x+.5-8,dy=y+.5-8,d=Math.sqrt(dx*dx+dy*dy);if(d<=7.9&&d>6.7)PX(g,x,y,'#e8fbff')}
 PX(g,3,3,'#fff');PX(g,4,3,'#fff');PX(g,3,4,'#fff');PX(g,11,10,'#fff');PX(g,10,12,'#fff');PX(g,9,11,'#fff');SPR.ice=c;return c}
function kitOverlay(){if(SPR.kit)return SPR.kit;const c=mkCv(16,16),g=c.getContext('2d');
 for(const[x,y]of[[2,0],[3,0],[3,1],[2,1],[3,2],[4,2],[4,1],[13,0],[12,0],[12,1],[13,1],[12,2],[11,2],[11,1]])PX(g,x,y,OUT);
 for(const[x,y]of[[3,1],[4,1],[4,2],[12,1],[11,1],[11,2]])PX(g,x,y,'#ffe0b8');PX(g,3,1,'#ff9ab8');PX(g,12,1,'#ff9ab8');
 PX(g,7,9,'#ff6a8a');PX(g,8,9,'#ff6a8a');PX(g,1,8,'#fff');PX(g,0,9,'#fff');PX(g,14,8,'#fff');PX(g,15,9,'#fff');SPR.kit=c;return c}
function pumpkinSpr(){if(SPR.bomb)return SPR.bomb;const c=mkCv(16,16),g=c.getContext('2d');disc(g,8,8.5,7.7,'#ff8a1a',OUT,'#c9500a','#ffc26a');
 for(let y=2;y<15;y++){PX(g,5,y,'#d96a0e');PX(g,10,y,'#d96a0e')}for(const[x,y]of[[7,0],[8,0],[8,1],[9,1],[7,1]])PX(g,x,y,x===7&&y===0?OUT:'#4aa84a');
 for(const[x,y]of[[4,6],[5,6],[4,7],[10,6],[11,6],[11,7],[7,9],[8,9],[6,10],[9,10],[7,11],[8,11]])PX(g,x,y,'#ffe86a');SPR.bomb=c;return c}
function chestSpr(hp){const k='chest'+hp;if(SPR[k])return SPR[k];const c=mkCv(16,16),g=c.getContext('2d');
 disc(g,8,8,7.9,'#5a3a2a',OUT,'#3a241a','#8a5a3a');
 for(let x=3;x<13;x++)for(let y=4;y<12;y++)PX(g,x,y,y<7?'#c98a3a':'#a8682a');for(let x=3;x<13;x++){PX(g,x,4,OUT);PX(g,x,11,OUT);PX(g,x,7,'#7a4a1a')}for(let y=4;y<12;y++){PX(g,3,y,OUT);PX(g,12,y,OUT)}
 PX(g,7,7,'#ffd23c');PX(g,8,7,'#ffd23c');PX(g,7,8,'#ffd23c');PX(g,8,8,'#ffd23c');PX(g,7,9,OUT);if(hp<2){for(const[x,y]of[[5,4],[6,5],[5,6],[10,7],[11,8],[10,9]])PX(g,x,y,'#2b1b2f');PX(g,6,6,'#2b1b2f')}SPR[k]=c;return c}
function candleSpr(fr){const k='candle'+fr;if(SPR[k])return SPR[k];const c=mkCv(16,16),g=c.getContext('2d');disc(g,8,8,7.9,'#4a3a6a',OUT,'#2e2348','#7a6aa8');
 for(let y=7;y<14;y++)for(let x=6;x<10;x++)PX(g,x,y,x===9?'#e0c89a':'#fff3d6');PX(g,7,6,OUT);PX(g,8,5,OUT);
 const fl=fr?[[7,3],[8,3],[7,4],[8,4],[8,5],[7,5]]:[[8,2],[7,3],[8,3],[7,4],[8,4],[7,5]];for(const[x,y]of fl)PX(g,x,y,'#ffb13c');PX(g,7,4,'#ffe86a');PX(g,8,4,'#ffe86a');PX(g,8,5,'#ffe86a');SPR[k]=c;return c}
function rainbowSpr(fr){const k='rb'+fr;if(SPR[k])return SPR[k];const c=mkCv(16,16),g=c.getContext('2d');const cols=['#ff7ab8','#ffd23c','#6ee07a','#5ac8ff','#b080ff'];
 for(let y=0;y<16;y++)for(let x=0;x<16;x++){const dx=x+.5-8,dy=y+.5-8,d=Math.sqrt(dx*dx+dy*dy);if(d>7.9)continue;if(d>6.8){PX(g,x,y,OUT);continue}
  const a=Math.atan2(dy,dx)+fr*1.57+d*.35;const i=((Math.floor((a+7)/ (6.283/5)))%5+5)%5;PX(g,x,y,d<2.2?'#fff':cols[i])}
 PX(g,6,6,'#2b1b2f');PX(g,10,6,'#2b1b2f');PX(g,7,10,'#2b1b2f');PX(g,8,10,'#2b1b2f');PX(g,9,10,'#2b1b2f');SPR[k]=c;return c}
function cellSprite(cell,t){if(cell.t==='bomb')return pumpkinSpr();if(cell.t==='chest')return chestSpr(cell.hp);if(cell.t==='candle')return candleSpr(Math.floor(t*6)&1);if(cell.t==='rb')return rainbowSpr(Math.floor(t*4)&3);return bubbleSpr(cell.c)}
function drawCell(cell,x,y,t,sc,al){const s=cellSprite(cell,t);sc=sc||1;const w=16*sc;if(al!=null)cx.globalAlpha=al;cx.drawImage(s,Math.round(x-w/2),Math.round(y-w/2),w,w);
 if(cell.ice)cx.drawImage(iceOverlay(),Math.round(x-w/2),Math.round(y-w/2),w,w);if(cell.kit)cx.drawImage(kitOverlay(),Math.round(x-w/2),Math.round(y-w/2),w,w);cx.globalAlpha=1}
/* mini ghost used for "giggling away" and the title */
function ghostMini(x,y,col,sc,t){sc=sc||1;x=Math.round(x);y=Math.round(y);const c=col||'#fff';const u=sc;
 R(x-5*u,y-6*u,10*u,2*u,OUT);R(x-6*u,y-4*u,12*u,9*u,OUT);R(x-5*u,y-5*u,10*u,10*u,c);R(x-4*u,y-6*u,8*u,1*u,c);
 for(let i=0;i<3;i++){R(x-5*u+i*4*u,y+5*u,2*u+1,2*u,c)}R(x-3*u,y-2*u,u,2*u,OUT);R(x+2*u,y-2*u,u,2*u,OUT);R(x-1*u,y+1*u,2*u,u,OUT);R(x-5*u,y-1*u,u,u,'#ffb0c8');R(x+4*u,y-1*u,u,u,'#ffb0c8')}
function drawPet(id,x,y,t,happy){if(id==='none')return;const p=PETS.find(q=>q.id===id);if(!p)return;const bob=Math.sin(t*3)*1.5-(happy>0?Math.abs(Math.sin(happy*18))*4:0);const u=1;x=Math.round(x);y=Math.round(y+bob);
 const body=p.body,acc=p.acc;
 if(id==='bat'){R(x-9,y-2,6,4,OUT);R(x+3,y-2,6,4,OUT);R(x-8,y-1,5,2,body);R(x+3,y-1,5,2,body);R(x-9+((t*6|0)&1)*0,y-4,3,2,OUT)}
 R(x-5,y-6,10,2,OUT);R(x-6,y-4,12,9,OUT);R(x-5,y-5,10,10,body);R(x-4,y-6,8,1,body);
 for(let i=0;i<3;i++)R(x-5+i*4,y+5,2,2,body);
 if(id==='cat'){R(x-6,y-9,3,4,OUT);R(x+3,y-9,3,4,OUT);R(x-5,y-8,1,2,acc);R(x+4,y-8,1,2,acc)}
 if(id==='pump'){R(x-1,y-9,3,3,acc);R(x-6,y-4,1,9,mix(body,'#000000',.25));R(x+5,y-4,1,9,mix(body,'#000000',.25))}
 if(id==='crown'){R(x-4,y-10,8,4,OUT);R(x-3,y-9,6,3,acc);R(x-3,y-11,1,2,acc);R(x,y-12,1,3,acc);R(x+2,y-11,1,2,acc)}
 if(id==='boo'){R(x-2,y-8,5,2,acc);R(x-1,y-9,3,1,acc)}
 const bl=Math.floor(t*.9)%4===0&&(t*10%10)<1;R(x-3,y-2,1,bl?1:2,OUT);R(x+2,y-2,1,bl?1:2,OUT);if(happy>0){R(x-1,y+1,3,2,OUT)}else R(x-1,y+1,2,1,OUT);R(x-5,y,1,1,'#ffb0c8');R(x+4,y,1,1,'#ffb0c8')}
function drawLauncher(id,x,y,ang,t){const L=LAUNCH.find(q=>q.id===id)||LAUNCH[0];x=Math.round(x);y=Math.round(y);
 cx.save();cx.translate(x,y);cx.rotate(Math.PI/2-ang);R(-4,-16,8,16,OUT);R(-3,-15,6,14,L.a);R(-3,-15,2,14,L.b);R(-5,-18,10,4,OUT);R(-4,-17,8,2,L.b);R(-2,-17,4,1,L.c);cx.restore();
 R(x-11,y-4,22,12,OUT);R(x-10,y-3,20,10,L.a);R(x-10,y-3,20,2,L.b);R(x-8,y+5,16,2,mix(L.a,'#000000',.3));R(x-3,y+1,6,3,L.c);
 if(id==='candy'){for(let i=0;i<4;i++)R(x-9+i*5,y-1,2,8,'#ffffff')}if(id==='bat'){R(x-14,y-2,4,5,OUT);R(x+10,y-2,4,5,OUT);R(x-13,y-1,3,3,L.b);R(x+10,y-1,3,3,L.b)}
 if(id==='moon'){R(x+9,y-9,4,5,L.b);R(x+10,y-9,2,5,'#4a6ab8')}if(id==='gold'||id==='teacup'){R(x+10,y-2,3,5,OUT);R(x+10,y-1,2,3,L.b)}}
function drawBoss(f,x,y,t,mood,sc){sc=sc||1;const bob=Math.sin(t*2)*2;x=Math.round(x);y=Math.round(y+bob);const col=['#f4eaff','#e8f2ff','#fff6e0','#e8e0f0'][f];const u=sc;
 const rowsW=[8,12,15,17,18,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19];
 for(let i=0;i<20;i++){const hw=rowsW[i]*u*.5*1.0;R(x-hw-1,y-20+i,hw*2+2,1,OUT);}
 for(let i=0;i<20;i++){const hw=rowsW[i]*u*.5;R(x-hw,y-20+i,hw*2,1,col)}
 for(let i=0;i<4;i++){R(x-9*u+i*5*u,y,3*u,6,OUT);R(x-9*u+i*5*u+1,y,3*u-2,5,col)}
 R(x-9*u,y-1,18*u,1,col);
 const ey=y-8;R(x-6,ey,3,5,OUT);R(x+3,ey,3,5,OUT);R(x-5,ey+1,1,1,'#fff');R(x+4,ey+1,1,1,'#fff');R(x-9,ey+6,3,2,'#ffb0c8');R(x+6,ey+6,3,2,'#ffb0c8');
 if(mood==='hit'){R(x-3,ey+8,6,3,OUT);R(x-2,ey+9,4,1,'#ff6a8a')}else{R(x-3,ey+8,1,1,OUT);R(x-2,ey+9,4,1,OUT);R(x+2,ey+8,1,1,OUT)}
 if(f===0){R(x-7,y-30,14,3,OUT);R(x-5,y-36,10,7,OUT);R(x-4,y-35,8,5,'#2b2b44');R(x-4,y-31,8,1,'#ee4a5a')}
 if(f===1){R(x-8,ey-1,6,6,OUT);R(x-7,ey,4,4,'#bfe8ff');R(x+2,ey-1,6,6,OUT);R(x+3,ey,4,4,'#bfe8ff');R(x-2,ey+1,4,1,OUT)}
 if(f===2){R(x-8,y-28,16,5,OUT);R(x-7,y-27,14,4,'#fff');R(x-6,y-34,12,7,OUT);R(x-5,y-33,10,6,'#fff');R(x-9,y-24,18,1,'#e0e0f0')}
 if(f===3){R(x-4,y-30,8,5,OUT);R(x-3,y-29,6,3,'#c8c8d8');R(x-8,ey-1,6,6,OUT);R(x-7,ey,4,4,'#ffe8b0');R(x+2,ey-1,6,6,OUT);R(x+3,ey,4,4,'#ffe8b0');R(x-10,y-12,20,3,'#9a6ac0')}}

/* room backgrounds (per floor, cached) */
function bgFor(f,h){const k='bg'+f+'|'+h;if(SPR[k])return SPR[k];const c=mkCv(W,h),g=c.getContext('2d');const F=FLOORS[f];const rr=(x,y,w,hh,col)=>{g.fillStyle=col;g.fillRect(x,y,w,hh)};
 rr(0,0,W,h,F.wall);for(let x=0;x<W;x+=12)rr(x,0,6,h,F.wall2);
 const rnd=mulberry32(f+9);
 if(f===0){for(let y=20;y<h-60;y+=28)for(let x=(y/28&1)*12+6;x<W;x+=24){rr(x-2,y,4,4,mix(F.wall,'#ffffff',.12));rr(x-1,y-2,2,8,mix(F.wall,'#ffffff',.12))}}
 if(f===1){for(let y=36;y<h-70;y+=46){rr(0,y,W,3,'#2a1a10');for(let x=0;x<W;x+=7){const bh=8+(rnd()*10|0);rr(x,y-bh,5,bh,['#c8504a','#4a8a5a','#c8a04a','#5a6ac8','#8a4a8a'][(rnd()*5)|0])}}}
 if(f===2){for(let y=30;y<h-60;y+=16)for(let x=0;x<W;x+=16){rr(x,y,15,15,((x+y)/16&1)?mix(F.wall,'#ffffff',.08):F.wall)}for(let i=0;i<4;i++){rr(14+i*50,60+((i&1)*30),8,22,'#c8a04a');rr(16+i*50,56+((i&1)*30),4,6,'#c8c8d8')}}
 if(f===3){for(let y=0;y<h-60;y+=18)rr(0,y,W,2,'#2a1f50');rr(166,50,40,48,'#10102a');rr(168,52,36,44,'#1c2a5a');rr(184,52,3,44,'#10102a');rr(168,72,36,3,'#10102a');g.fillStyle='#fff6c8';g.beginPath();g.arc(192,64,7,0,6.3);g.fill();g.fillStyle='#1c2a5a';g.beginPath();g.arc(195,62,6,0,6.3);g.fill();for(let i=0;i<14;i++)rr((rnd()*34|0)+169,(rnd()*40|0)+53,1,1,'#fff')}
 const fy=h-44;rr(0,fy,W,44,F.floor);for(let x=0;x<W;x+=16)for(let y=fy;y<h;y+=16)if(((x+y)/16&1))rr(x,y,16,16,mix(F.floor,'#ffffff',.06));rr(0,fy,W,2,'#0a0614');
 SPR[k]=c;return c}
function drawBg(f){cx.drawImage(bgFor(f,H),0,0)}

/* gameplay scene */
function drawScene(w,ox,oy,t){
 const sp=w.sp,f=sp.mode==='endless'?Math.floor(w.dropsCount/12)%4:sp.f;
 const cr=w.cr,dropA=G.dropAnim||0,yo=-RH*dropA;
 // ceiling band
 const ch=CEIL-4+cr*RH+yo*(sp.refill?0:1);R(0,0,W,Math.max(CEIL-4,ch),'#2e2150');R(0,Math.max(CEIL-4,ch)-2,W,2,'#6a50a8');R(0,Math.max(CEIL-4,ch),W,2,'#120a24');
 for(let x=6;x<W;x+=12)R(x,Math.max(CEIL-4,ch)+2,2,2,'#4a3a7a');
 // danger line
 const dy=cellY(LOSE)-RH/2+1;const danger=maxRow(w)>=LOSE-2;for(let x=0;x<W;x+=8)R(x,dy,5,1,danger&&((t*4|0)&1)?'#ff5a6a':'#8a4a6a');
 // bubbles
 for(let r=0;r<MAXR;r++){const row=w.g[r];for(let c=0;c<COLS;c++){const cell=row[c];if(!cell)continue;const x=cellX(w,r,c),y=cellY(r)+yo;if(y>SY)continue;
   const wob=cell.kit?Math.sin(t*5+c)*.6:0;drawCell(cell,x,y+wob,t)}}
}
function drawAim(w,ang,t){const ext=w.aimExt;const tr=trace(w,ang,false);const cap=ext?9999:150;let used=0;const v=tr.verts;let bn=0;let dots=0;
 for(let i=0;i<v.length-1;i++){const[a0,b0]=v[i],[a1,b1]=v[i+1];const L=Math.hypot(a1-a0,b1-b0);if(i>0)bn++;if(!ext&&bn>1)break;if(ext&&bn>2)break;
  for(let d=((t*20)%7);d<L;d+=7){if(used+d>cap)break;const x=a0+(a1-a0)*d/L,y=b0+(b1-b0)*d/L;const al=1-(used+d)/(cap+40);cx.globalAlpha=clamp(al,.25,1);R(x-1,y-1,2,2,'#ffffff');dots++}
  used+=L;if(used>cap)break}
 cx.globalAlpha=1;
 if(ext&&tr.cell){const x=cellX(w,tr.cell[0],tr.cell[1]),y=cellY(tr.cell[0]);cx.globalAlpha=.5;cx.strokeStyle='#fff';cx.lineWidth=1;cx.beginPath();cx.arc(x,y,BR-.5,0,6.3);cx.stroke();cx.globalAlpha=1}}
function iconCandy(x,y,s){s=s||1;x=Math.round(x);y=Math.round(y);R(x-3*s,y-2*s,6*s,4*s,OUT);R(x-2*s,y-1*s,4*s,2*s,'#ff7ab8');R(x-5*s,y-2*s,2*s,1*s,'#ffd6ec');R(x-5*s,y+1*s,2*s,1*s,'#ffd6ec');R(x+3*s,y-2*s,2*s,1*s,'#ffd6ec');R(x+3*s,y+1*s,2*s,1*s,'#ffd6ec');R(x-1*s,y-1*s,1*s,1*s,'#fff')}
function iconBoost(id,x,y){x=Math.round(x);y=Math.round(y);
 if(id==='shots'){R(x-4,y-1,8,4,OUT);R(x-3,y,6,2,'#ffd23c');R(x-1,y-4,2,4,'#ffd23c');R(x-2,y-5,4,1,OUT);R(x-4,y-1,1,1,OUT)}
 else if(id==='aim'){for(let i=0;i<3;i++)R(x-4+i*3,y+2-i*2,2,2,'#fff');R(x+4,y-4,2,2,'#ffd23c')}
 else{R(x-4,y-3,4,6,OUT);R(x-3,y-2,2,4,'#ff7ab8');R(x,y-3,4,6,OUT);R(x+1,y-2,2,4,'#5ac8ff')}}
function iconGhost(x,y){ghostMini(x,y,'#fff',1)}
function titleLogo(y,t){T('GHOST POP',W/2,y,3,'#fff3c8','c',{c:'#6a3a9a'});T('MANSION',W/2,y+26,4,'#ffb13c','c',{c:'#7a3a1a'})}
/* band=[y0,y1]: the only vertical strip where the faint background ghosts may drift (a strip with no text or buttons); no band = no ghosts, so they never sit behind readable UI */
function bgMenu(f,t,band){cx.save();cx.setTransform(1,0,0,1,0,0);drawBg(f||0);cx.restore();t=t||0;if(!band)return;const bh=band[1]-band[0];for(let i=0;i<3;i++){const x=(i*71+t*8*(1+i%3*.3))%(W+30)-15,y=band[0]+bh*(.5+.5*Math.sin(t*.7+i*2.1));cx.globalAlpha=.25;ghostMini(x,y,'#ffffff',1+(i%2),t);cx.globalAlpha=1}}

/* Ghost Pop Mansion - menus and screens */
const OY=()=>Math.floor((H-384)/2);
function hit(id,x,y,w,h,cb){UI.hits.push({id,x,y,w,h,cb})}
function sub(s,y,col){T(s,W/2,y,1,col||'#d8c8ff','c',null)}
function candyBadge(){const s=fmt(SAVE.candy);const ww=tw(s,1)+22;panel(W-ww-4,4,ww,14,'#241a40');iconCandy(W-ww+3,11);T(s,W-8,8,1,'#fff','r',null)}
function chipTabs(labels,cur,onPick,y){const n=labels.length,cw=Math.floor((W-4-(n-1)*2)/n);labels.forEach((l,i)=>btn('tab'+i,2+i*(cw+2),y,cw,16,l,()=>{Audio_.play('click');onPick(i)},{col:i===cur?'orange':'grey',sc:1,pad:4}))}

function scrTitle(){bgMenu(0,G.t);const t=G.t;titleLogo(40,t);
 cx.save();cx.translate(W/2,150+Math.sin(t*2)*4);ghostMini(0,0,'#fff',5,t);cx.restore();
 if(SAVE.tutorial||true){const y0=200;btn('play',28,y0,W-56,24,'PLAY',()=>{Audio_.play('click');G.floor=Math.max(0,Math.min(3,Math.floor(firstOpenRoom()/10)));G.screen='map'},{col:'green',sc:2});
  btn('endless',28,y0+28,W-56,20,'HAUNTED NIGHT',()=>{Audio_.play('click');G.mode='endless';G.spec=endlessSpec();G.screen='pre'},{col:'purple',sc:1,sub:'ENDLESS - BEST '+fmt(bestEndless())});
  btn('daily',28,y0+54,W-56,20,'DAILY ROOM',()=>{Audio_.play('click');openDaily()},{col:'orange',sc:1,sub:SAVE.daily.d===todayKey()&&SAVE.daily.done?'DONE TODAY':'NEW ROOM EVERY DAY'});
  const hw=(W-56-4)/2;btn('shop',28,y0+80,hw,20,'SHOP',()=>{Audio_.play('click');G.tab=0;G.screen='shop'},{col:'blue',sc:1});
  btn('how',32+hw,y0+80,hw,20,'HOW TO PLAY',()=>{Audio_.play('click');G.how=0;G.screen='how'},{col:'grey',sc:1});
  btn('set',28,y0+104,W-56,18,'SETTINGS',()=>{Audio_.play('click');G.screen='settings'},{col:'grey',sc:1})}
 candyBadge();T('STARS '+totalStars()+'/120',8,8,1,'#ffd23c','l',null);
 T('MADE BY RETROGAMINGDAD',W/2,384-22,1,'#ffd23c','c',{c:'#7a3a1a'});T('V'+VERSION,W/2,384-12,1,'#8a7ab8','c',null)}
function firstOpenRoom(){for(let i=0;i<40;i++)if(roomUnlocked(i)&&SAVE.stars[i]===0)return i;return 39}
function bestEndless(){const t=SAVE.endless.top;return t.length?t[0].s:0}

function scrMap(){bgMenu(G.floor,G.t,[250,330]);dim(.45);T('MANSION',8,6,2,'#ffd23c','l',{c:'#7a3a1a'});candyBadge();const F=FLOORS[G.floor];
 chipTabs(FLOORS.map(f=>f.short.slice(0,7)),G.floor,i=>{if(floorUnlocked(i))G.floor=i;else toast('CLEAR THE '+FLOORS[i-1].short+' BOSS FIRST')},34);
 T(F.name.toUpperCase(),W/2,58,2,'#fff','c',{c:'#3a2a6a'});
 for(let i=0;i<10;i++){const id=G.floor*10+i,x=11+(i%5)*40,y=76+(i/5|0)*58,un=roomUnlocked(id)&&floorUnlocked(G.floor),st=SAVE.stars[id];const boss=i===9;
  const col=!un?'grey':st>=3?'yellow':st>0?'green':boss?'red':'blue';
  btn('r'+id,x,y,38,50,'',()=>{if(un){Audio_.play('click');openRoom(id)}else{Audio_.play('nope');toast('CLEAR THE ROOM BEFORE IT FIRST')}},{col,sc:1});
  // one clean state per tile: playable = number (or boss ghost); locked = dimmed number (or dim ghost) + a small lock badge in the top-right corner, never stacked
  if(boss)ghostMini(x+19,y+20,un?'#fff':'#b4bbd4',1,un?G.t:0);else T(String(i+1),x+19,y+13,2,un?'#fff':'#8e95ae','c',{c:'#2d3348'});
  if(!un)iconLockBadge(x+32,y+8);for(let k=0;k<3;k++)iconStar(x+8+k*11,y+41,st>k,1)}
 T('BOSS: '+F.boss.name,W/2,200,1,'#ffd08a','c',null);sub('FEWER SHOTS = MORE STARS',214);
 backBtn(()=>{G.screen='title'})}

function openRoom(id){G.mode='room';G.spec=levelSpec(id);G.screen='pre'}
function openDaily(){G.mode='daily';G.spec=dailySpec(todayKey());G.screen='pre'}
function scrPre(){const sp=G.spec;const f=sp.mode==='endless'?0:sp.f;bgMenu(f,G.t);dim(.5);
 const title=sp.mode==='endless'?'HAUNTED NIGHT':G.mode==='daily'?'DAILY ROOM':roomName(sp.id);ttl(title,10);
 panel(14,42,W-28,150,'#1a1038');
 if(sp.mode==='endless'){T('HOW LONG CAN YOU LAST?',W/2,52,1,'#fff','c',null);sub('NO SHOT LIMIT',68);sub('THE CEILING LOWERS FASTER',82);sub('AND FRESH GHOSTS KEEP COMING',96);
  T('TOP SCORES',W/2,114,1,'#ffd23c','c',null);const tp=SAVE.endless.top;for(let i=0;i<5;i++){T((i+1)+'. '+(tp[i]?fmt(tp[i].s):'---'),W/2-34,128+i*11,1,tp[i]?'#fff':'#7a6aa8','l',null);if(tp[i])T(tp[i].d,W/2+66,128+i*11,1,'#a898d8','r',null)}}
 else{T(objText(sp),W/2,52,1,'#fff','c',null);
  if(sp.obj==='boss'){drawBoss(sp.f,W/2,112,G.t,'',1);T(sp.bossCfg.name,W/2,150,1,'#ffd23c','c',null)}else{const k=sp.obj==='kittens'?kitOverlay:null;drawCell({t:'n',c:(sp.id*3)%sp.nc,ice:0,kit:sp.obj==='kittens'?1:0,hp:0},W/2,100,G.t,3);}
  T('SHOTS '+sp.shots+'    CEILING EVERY '+sp.N,W/2,166,1,'#d8c8ff','c',null);
  T('3 STARS: USE '+Math.floor(sp.shots*.5)+' SHOTS OR LESS',W/2,178,1,'#ffd23c','c',null)}
 if(G.mode==='room'){for(let k=0;k<3;k++)iconStar(W/2-14+k*14,206,SAVE.stars[sp.id]>k,1.5)}
 if(G.mode==='daily'){sub(SAVE.daily.d===todayKey()&&SAVE.daily.done?'TODAY: DONE ('+SAVE.daily.stars+' STARS) - PLAY AGAIN FOR FUN':'FIRST CLEAR TODAY PAYS 40 CANDY',204,'#ffd08a')}
 const bl=['shots','aim','swap'].map(i=>SAVE.boost[i]);sub('BOOSTERS  +5:'+bl[0]+'  AIM:'+bl[1]+'  SWAP:'+bl[2],222);
 btn('go',28,238,W-56,24,'START',()=>{Audio_.play('click');startRoom()},{col:'green',sc:2});
 btn('free',28,268,W-56,20,'FREE BOOSTER',async()=>{if(await watchRewarded('free_booster','Free Booster')){const k=BOOST[Math.floor(Math.random()*3)].id;SAVE.boost[k]++;writeSave();Audio_.play('boost');toast('+1 '+BOOST.find(b=>b.id===k).name.toUpperCase())}},{col:'orange',sc:1,sub:'WATCH AN AD'});
 backBtn(()=>{G.screen=G.mode==='room'?'map':'title'})}

function scrShop(){bgMenu(0,G.t);dim(.55);ttl('SHOP',8);candyBadge();chipTabs(['BOOSTERS','LAUNCHER','PETS'],G.tab,i=>{G.tab=i},30);
 const rows=G.tab===0?BOOST:G.tab===1?LAUNCH:PETS;const kind=G.tab===1?'launch':'pet';
 rows.forEach((it,i)=>{const y=54+i*34;panel(8,y,W-16,30,'#1a1038');
  if(G.tab===0){iconBoost(it.id,24,y+15);T(it.name.toUpperCase(),38,y+5,1,'#fff','l',null);T(it.desc.toUpperCase(),38,y+16,1,'#a898d8','l',null);T('X'+SAVE.boost[it.id],W-74,y+10,1,'#ffd23c','r',null);
   btn('buy'+it.id,W-70,y+5,60,20,String(it.price),()=>{if(SAVE.candy>=it.price){SAVE.candy-=it.price;SAVE.boost[it.id]++;writeSave();Audio_.play('buy')}else{Audio_.play('nope');toast('NOT ENOUGH CANDY')}},{col:SAVE.candy>=it.price?'green':'grey',sc:1,icon:(x,y2)=>iconCandy(x,y2)})}
  else{const own=SAVE.own[kind][it.id],eq=SAVE.eq[kind]===it.id;
   if(G.tab===1){cx.save();cx.translate(0,0);drawLauncher(it.id,26,y+19,Math.PI/2,G.t);cx.restore()}else if(it.id==='none')T('-',24,y+11,2,'#a898d8','c',null);else drawPet(it.id,24,y+17,G.t,0);
  T(it.name.toUpperCase(),44,y+11,1,'#fff','l',null);
  btn('it'+it.id,W-70,y+5,60,20,eq?'IN USE':own?'USE':String(it.price),()=>{if(eq)return;if(own){SAVE.eq[kind]=it.id;writeSave();Audio_.play('click')}else if(SAVE.candy>=it.price){SAVE.candy-=it.price;SAVE.own[kind][it.id]=1;SAVE.eq[kind]=it.id;writeSave();Audio_.play('buy')}else{Audio_.play('nope');toast('NOT ENOUGH CANDY')}},{col:eq?'grey':own?'blue':SAVE.candy>=it.price?'green':'grey',sc:1,icon:own||eq?null:(x,y2)=>iconCandy(x,y2)})}});
 backBtn(()=>{G.screen='title'})}

function toggle(id,y,label,on,cb){btn(id,28,y,W-56,20,label+(on?': ON':': OFF'),()=>{Audio_.play('click');cb()},{col:on?'green':'red',sc:1})}
function scrSettings(){bgMenu(0,G.t,[252,330]);dim(.6);ttl('SETTINGS',10);const s=SAVE.settings;
 toggle('sm',50,'MUSIC',s.music,()=>{s.music=!s.music;writeSave();Audio_.apply();if(s.music)Audio_.music(G.curMusic,true)});
 toggle('ss',76,'SFX',s.sfx,()=>{s.sfx=!s.sfx;writeSave();Audio_.apply()});
 toggle('sv',102,'VIBRATION',s.vib,()=>{s.vib=!s.vib;writeSave();vibrate(30)});
 btn('rt',28,132,W-56,20,'REPLAY TUTORIAL',()=>{SAVE.tutorial=false;writeSave();Audio_.play('click');toast('TUTORIAL ON FOR ROOM 1')},{col:'blue',sc:1});
 btn('er',28,166,W-56,20,'ERASE SAVE',()=>{Audio_.play('click');G.screen='confirm'},{col:'red',sc:1});
 T('MADE BY RETROGAMINGDAD',W/2,230,1,'#ffd23c','c',null);T('V'+VERSION,W/2,244,1,'#8a7ab8','c',null);
 backBtn(()=>{G.screen=G.back||'title';G.back=null})}
function scrConfirm(){bgMenu(0,G.t,[240,330]);dim(.7);panel(18,110,W-36,110,'#2a1040');T('ERASE ALL PROGRESS?',W/2,122,1,'#fff','c',null);sub('ROOMS, STARS, CANDY, PETS',138);sub('AND SCORES ARE DELETED',150);
 btn('no',30,174,70,24,'NO',()=>{Audio_.play('back');G.screen='settings'},{col:'green',sc:2});
 btn('yes',W-100,174,70,24,'YES',()=>{store.del(SAVE_KEY);SAVE=defSave();writeSave();Audio_.apply();Audio_.play('click');G.screen='title';toast('SAVE ERASED')},{col:'red',sc:2})}
function scrHow(){bgMenu(0,G.t);dim(.65);ttl('HOW TO PLAY',8);
 if(G.how===0){const L=['DRAG TO AIM, RELEASE TO FIRE','THE DOTTED LINE BOUNCES OFF WALLS','MATCH 3 OR MORE OF A COLOR TO POP','GHOSTS LEFT HANGING DROP FOR BONUS','TAP THE NEXT GHOST TO SWAP','THE CEILING LOWERS EVERY FEW SHOTS','DONT LET GHOSTS REACH THE RED LINE','PC: MOUSE OR ARROWS + SPACE'];
  L.forEach((s,i)=>T(s,W/2,40+i*17,1,i%2?'#d8c8ff':'#fff','c',null));
  T('3 STARS FOR FEW SHOTS',W/2,190,1,'#ffd23c','c',null);for(let k=0;k<3;k++)iconStar(W/2-16+k*16,212,1,2)}
 else{const L=[[{t:'bomb'},'PUMPKIN: BIG BLAST'],[{t:'rb'},'RAINBOW: MATCHES ANY'],[{t:'n',c:1,ice:1},'ICE: TOUCH TO MELT'],[{t:'chest',hp:2},'CHEST: 2 HITS, CANDY'],[{t:'candle'},'CANDLE: CLEARS A ROW'],[{t:'n',c:0,kit:1},'KITTEN: POP OR DROP IT']];
  L.forEach((q,i)=>{drawCell(q[0],24,52+i*26,G.t,1.5);T(q[1],42,48+i*26,1,'#fff','l',null)});
  sub('BOSS GHOSTS SHUFFLE YOUR GHOSTS',212);sub('BEAT THEM TO CLEAR A FLOOR',224)}
 btn('hp',W/2-76,384-54,70,18,G.how?'PAGE 1':'PAGE 2',()=>{Audio_.play('click');G.how=1-G.how},{col:'blue',sc:1});
 btn('hb',W/2+6,384-54,70,18,'BACK',()=>{Audio_.play('back');G.screen='title'},{col:'grey',sc:1})}
function scrPause(){dim(.7);panel(26,100,W-52,140,'#1a1038');ttl('PAUSED',108);
 btn('resume',38,138,W-76,22,'RESUME',()=>{Audio_.play('click');G.screen='play'},{col:'green',sc:1});
 const s=SAVE.settings,half=(W-88)/2;
 btn('pm',38,164,half,18,'MUSIC '+(s.music?'ON':'OFF'),()=>{s.music=!s.music;writeSave();Audio_.apply();if(s.music)Audio_.music(G.curMusic,true)},{col:s.music?'green':'red',sc:1});
 btn('ps',50+half,164,half,18,'SFX '+(s.sfx?'ON':'OFF'),()=>{s.sfx=!s.sfx;writeSave();Audio_.apply()},{col:s.sfx?'green':'red',sc:1});
 btn('restart',38,186,W-76,20,'RESTART ROOM',()=>{Audio_.play('click');startRoom()},{col:'blue',sc:1});
 btn('quit',38,210,W-76,20,'QUIT',()=>{Audio_.play('back');quitRoom()},{col:'red',sc:1})}
function scrResult(){const r=G.res,sp=G.spec,w=G.world;dim(.72);const win=r.won;
 panel(14,60,W-28,248,'#1a1038');
 if(G.mode==='endless'){ttl('NIGHT OVER',68,'#c8a8ff');T('SCORE',W/2,100,1,'#d8c8ff','c',null);T(fmt(r.score),W/2,112,3,'#fff','c',{c:'#6a3a9a'});
  const rank=G.endRank;T(rank===0?'NEW BEST!':rank>0&&rank<5?'RANK '+(rank+1):'NOT IN THE TOP 5',W/2,142,1,rank===0?'#ffd23c':'#d8c8ff','c',null);
  T('TOP SCORES',W/2,154,1,'#ffd23c','c',null);const tp=SAVE.endless.top;for(let i=0;i<5;i++)T((i+1)+'. '+(tp[i]?fmt(tp[i].s):'---'),W/2-34,166+i*10,1,tp[i]?'#fff':'#7a6aa8','l',null)}
 else{ttl(win?'ROOM CLEARED':r.reason==='full'?'OVERRUN':'OUT OF SHOTS',68,win?'#ffd23c':'#ff8aa0');
  if(win)for(let k=0;k<3;k++)iconStar(W/2-24+k*24,110,r.stars>k&&G.t-G.resT>.25*k,3);else ghostMini(W/2,108,'#fff',3,G.t);
  T('SCORE '+fmt(r.score),W/2,140,1,'#fff','c',null);T('SHOTS USED '+r.used+'/'+sp.shots,W/2,154,1,'#d8c8ff','c',null);
  if(win&&w&&w.freed)T('KITTENS FREED '+w.freed,W/2,166,1,'#ffb0c8','c',null);
  iconCandy(W/2-24,184,1.5);T('+'+(G.resCandy),W/2-12,180,2,'#ffd23c','l',{c:'#7a3a1a'});
  if(G.mode==='daily'&&win&&G.dailyBonus)T('DAILY BONUS +'+G.dailyBonus,W/2,200,1,'#7dff9a','c',null)}
 let y=216;
 if(win&&G.mode!=='endless'){if(!G.doubled)btn('dbl',24,y,W-48,20,'DOUBLE CANDY',async()=>{if(await watchRewarded('double_candy','Double Candy')){G.doubled=true;SAVE.candy+=G.resCandy;SAVE.total+=G.resCandy;writeSave();G.resCandy*=2;Audio_.play('coin')}},{col:'orange',sc:1,sub:'WATCH AN AD'});else T('CANDY DOUBLED!',W/2,y+6,1,'#7dff9a','c',null);y+=24}
 if(!win&&G.mode!=='endless'&&w&&w.conts<2)btn('cont',24,y,W-48,20,'+5 SHOTS',async()=>{if(await watchRewarded('continue_shots','+5 Shots')){continueRoom(w);G.screen='play';G.endT=0;G.res=null;Audio_.play('boost');banner('+5 SHOTS!','#7dff9a',1.2)}},{col:'orange',sc:1,sub:'WATCH AN AD ('+(2-w.conts)+' LEFT)'}),y+=24;
 const hw=(W-52)/2;
 if(G.mode==='endless'){btn('again',24,y,hw,20,'AGAIN',()=>afterRun(()=>{G.spec=endlessSpec();startRoom()}),{col:'green',sc:1});btn('home',28+hw,y,hw,20,'TITLE',()=>afterRun(()=>{G.screen='title'}),{col:'grey',sc:1})}
 else{const nxt=G.mode==='room'&&win&&sp.id<39&&roomUnlocked(sp.id+1);
  if(nxt)btn('next',24,y,W-48,20,'NEXT ROOM',()=>afterRun(()=>{G.spec=levelSpec(sp.id+1);G.floor=Math.floor((sp.id+1)/10);G.screen='pre'}),{col:'green',sc:1});else btn('retry',24,y,W-48,20,'TRY AGAIN',()=>afterRun(()=>startRoom()),{col:win?'blue':'green',sc:1});
  y+=24;btn('retry2',24,y,hw,18,nxt?'RETRY':'AGAIN',()=>afterRun(()=>startRoom()),{col:'blue',sc:1,dis:!nxt&&false});btn('map',28+hw,y,hw,18,G.mode==='room'?'MAP':'TITLE',()=>afterRun(()=>{G.screen=G.mode==='room'?'map':'title'}),{col:'grey',sc:1})}}
function scrAd(){if(!G.ad)return;cx.save();cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=.92;R(0,0,W,H,'#0a0614');cx.globalAlpha=1;cx.translate(0,OY());const a=G.ad;T('AD PREVIEW',W/2,172,2,'#7ee8ff','c');T(a.name.toUpperCase(),W/2,194,1,'#fff','c');T('PLACEHOLDER - REAL ADS RUN IN THE RUN APP',W/2,208,1,'#d8c8ff','c',null);bar(W/2-50,226,100,6,a.t/a.dur,'#7ee8ff');cx.restore()}

/* Ghost Pop Mansion - game flow, ads, input, effects, HUD, tutorial and main loop */
const G={screen:'title',t:0,keys:{},ptr:{down:false},world:null,spec:null,mode:'room',floor:0,tab:0,how:0,aim:Math.PI/2,aiming:false,cancel:false,showAim:false,fx:[],dropAnim:0,res:null,resCandy:0,resT:0,doubled:false,dailyBonus:0,
 ad:null,lastAdAt:-1e9,curMusic:null,banner:null,bannerT:0,tut:null,toastT:0,toastS:'',endT:0,happy:0,bossMood:'',bossT:0,popSnd:0,warned:false,audioStarted:false,back:null,touchSeen:false,endRank:-1};
const adsApi=()=>window.GPAds||{isRunHost(){return false},async isRewardedReady(){return false},async showRewarded(){return false},async showInterstitial(){return false}};
const anl=(n,p)=>{try{window.GPAnalytics&&window.GPAnalytics.recordCustomEvent(n,p||{})}catch(e){}};
function toast(s){G.toastS=s;G.toastT=1.8}
function banner(s,col,t){G.banner={s,col:col||'#ffd23c'};G.bannerT=t||1.4}
function setMusic(n){G.curMusic=n;Audio_.music(n)}

/* ---------- ads ---------- */
function adPlaceholder(name,dur){return new Promise(res=>{G.ad={name,t:0,dur:dur||1.8,resolve:res}})}
async function watchRewarded(id,name){
 if(G.ad)return false;anl('rewarded_'+id+'_request');let ok=false;
 try{const A=adsApi();if(A.isRunHost()){ok=!!(await A.showRewarded({adDisplayId:id,adDisplayName:name}))}else ok=await adPlaceholder(name,1.8)}catch(e){ok=false}
 if(ok){G.lastAdAt=performance.now();anl('rewarded_'+id)}return ok}
function adDue(){return SAVE.runsSinceAd>=3&&performance.now()-G.lastAdAt>75000}
async function maybeInterstitial(){
 if(!adDue())return;SAVE.runsSinceAd=0;writeSave();G.lastAdAt=performance.now();anl('interstitial_between_rooms');
 try{const A=adsApi();if(A.isRunHost()){await A.showInterstitial({adDisplayId:'between_rooms',adDisplayName:'Between Rooms'})}else await adPlaceholder('Between Rooms',1.4)}catch(e){}}
function afterRun(next){maybeInterstitial().then(()=>{Audio_.play('click');next()})}

/* ---------- room flow ---------- */
function startRoom(){const sp=G.spec;G.world=newRoom(sp);G.fx=[];PT.length=0;G.res=null;G.doubled=false;G.endT=0;G.aim=Math.PI/2;G.aiming=false;G.showAim=false;G.dropAnim=0;G.warned=false;G.bossMood='';G.happy=0;G.banner=null;G.dailyBonus=0;
 G.tut=(!SAVE.tutorial&&G.mode==='room'&&sp.id===0)?{}:null;G.screen='play';setMusic(sp.mode==='endless'?'foyer':FLOORS[sp.f].music);
 anl('room_start',{id:sp.id,mode:G.mode});try{window.GPAnalytics&&window.GPAnalytics.trackFunnelStep(2,'room_start','gp_funnel',1)}catch(e){}}
function quitRoom(){G.world=null;G.screen=G.mode==='room'?'map':'title';setMusic('menu')}
function pauseGame(){if(G.screen==='play'&&G.world&&!G.world.over&&!G.ad){G.screen='pause';G.aiming=false;Audio_.play('pause')}}
function roomOver(){const w=G.world,sp=G.spec,r=w.res;G.res=r;G.resT=G.t;G.doubled=false;G.dailyBonus=0;let candy=r.candy;const today=todayKey();
 if(G.mode==='endless'){candy=Math.floor(r.score/250);const top=SAVE.endless.top;top.push({s:r.score,d:today.slice(5)});top.sort((a,b)=>b.s-a.s);G.endRank=top.findIndex(q=>q.s===r.score);SAVE.endless.top=top.slice(0,5)}
 else if(r.won){if(G.mode==='room'){const old=SAVE.stars[sp.id];if(r.stars>old)SAVE.stars[sp.id]=r.stars;SAVE.best[sp.id]=Math.max(SAVE.best[sp.id],r.score);if(old===0)candy+=10}
  if(G.mode==='daily'&&!(SAVE.daily.d===today&&SAVE.daily.done)){G.dailyBonus=40+10*r.stars;candy+=G.dailyBonus;SAVE.daily={d:today,done:true,stars:r.stars}}}
 if(!r.won&&G.mode!=='endless')candy=0;r.candy=candy;G.resCandy=candy;SAVE.candy+=candy;SAVE.total+=candy;SAVE.rooms++;SAVE.runsSinceAd++;SAVE.pops+=w.pops;SAVE.tutorial=true;writeSave();
 G.screen='result';G.tut=null;Audio_.play(r.won?'win':'lose');if(r.won){vibrate(60);setTimeout(()=>Audio_.play('giggle'),500)}
 anl('room_end',{id:sp.id,mode:G.mode,won:r.won,stars:r.stars,used:w.used})}

/* ---------- events -> sound, particles, juice ---------- */
function popFx(e,delay){G.fx.push({k:'pop',x:e.x,y:e.y,col:e.col,bt:e.bt,wave:e.wave,d:delay,kit:e.kit})}
function onEvents(w){let drops=0,nPops=0;
 for(const e of w.ev){switch(e.t){
  case'fire':Audio_.play('shoot');vibrate(8);break;
  case'land':Audio_.play('stick');spawn(4,e.x,e.y,{col:'#fff',s0:10,s1:20,l0:.15,l1:.1,sz:1,sq:1});break;
  case'pop':popFx(e,(e.wave-1)*.13+e.i*.03);nPops++;break;
  case'chain':if(e.wave>=2){floatText('CHAIN X'+e.wave,W/2,SY-70,'#ffd23c');shake=Math.max(shake,e.wave);G.happy=.7;setTimeout(()=>Audio_.play('giggle'),120)}
   if(e.n>=6){G.happy=.8}break;
  case'drop':{drops++;G.fx.push({k:'fall',x:e.x,y:e.y,vy:-40,vx:(Math.random()-.5)*30,col:e.col,bt:e.bt,ice:e.ice,kit:e.kit,d:e.i*.03});break}
  case'boom':Audio_.play('boom');shake=Math.max(shake,5);flash=.35;flashCol='#ffb13c';spawn(24,e.x,e.y,{cols:['#ffb13c','#ff5a3a','#ffe86a'],s0:30,s1:70,l0:.3,l1:.3,sz:2,sq:1});vibrate(30);break;
  case'candle':Audio_.play('candle');G.fx.push({k:'sweep',y:e.y,t:0});flash=.2;flashCol='#ffe0a0';break;
  case'thaw':Audio_.play('thaw');spawn(8,e.x,e.y,{cols:['#bff2ff','#fff'],s0:15,s1:35,l0:.3,l1:.2,sz:2,sq:1});break;
  case'crack':Audio_.play('crack');shake=Math.max(shake,1.5);break;
  case'kit':Audio_.play('kitten');G.fx.push({k:'kit',x:e.x,y:e.y,t:0});banner('KITTEN FREED!','#ffb0c8',1.2);vibrate(30);break;
  case'ceil':Audio_.play('ceil');G.dropAnim=1;shake=Math.max(shake,3);break;
  case'swap':Audio_.play('swap');break;
  case'boss':Audio_.play('boss');G.bossMood='hit';G.bossT=.8;banner(e.a==='swap'?'BOO! COLORS SWAPPED':e.a==='ice'?'BRRR! ICE':'WHOOSH! ROW SHIFTED','#c8a8ff',1.3);for(const p of e.list)spawn(6,p[0],p[1],{cols:['#c8a8ff','#fff'],s0:15,s1:40,l0:.3,l1:.3,sz:2,sq:1});break}}
 if(drops>0){Audio_.play('drop');if(drops>=5){shake=Math.max(shake,4+Math.min(4,drops/3));banner('BIG DROP! X'+drops,'#7dff9a',1.1);vibrate(40);G.happy=.9;setTimeout(()=>Audio_.play('giggle'),200)}}
 w.ev.length=0}
function fxUpdate(dt){for(let i=G.fx.length-1;i>=0;i--){const f=G.fx[i];
  if(f.d>0){f.d-=dt;continue}
  if(f.k==='pop'){const co=f.col>=0?COLORS[f.col]:null;const cols=co?[co.c,co.l,'#fff']:f.bt==='bomb'?['#ffb13c','#ff8a1a']:f.bt==='chest'?['#ffd23c','#c98a3a']:f.bt==='candle'?['#ffe86a','#fff']:['#ffffff','#ffd23c'];
   spawn(7,f.x,f.y,{cols,s0:25,s1:50,l0:.25,l1:.25,sz:2,sq:1});if(G.popSnd<=0){Audio_.play('pop'+Math.min(4,f.wave||1));G.popSnd=.05}
   if(f.bt==='chest')Audio_.play('chest');
   if(f.bt==='n'||f.bt==='rb')G.fx.push({k:'rise',x:f.x,y:f.y,col:f.col,t:0,life:.9,ph:Math.random()*6});G.fx.splice(i,1);continue}
  if(f.k==='rise'){f.t+=dt;f.y-=34*dt;f.x+=Math.sin(f.t*9+f.ph)*.6;if(f.t>=f.life){if(Math.random()<.18)floatText('HEE!',f.x,f.y,'#fff');G.fx.splice(i,1)}continue}
  if(f.k==='fall'){f.vy+=520*dt;f.y+=f.vy*dt;f.x+=f.vx*dt;if(f.y>H+20)G.fx.splice(i,1);continue}
  if(f.k==='sweep'){f.t+=dt;if(f.t>.5)G.fx.splice(i,1);continue}
  if(f.k==='kit'){f.t+=dt;f.y-=40*dt;if(f.t>1.2)G.fx.splice(i,1)}}
 if(G.popSnd>0)G.popSnd-=dt}
function drawFx(t){for(const f of G.fx){if(f.d>0)continue;
  if(f.k==='fall'){const cell={t:f.bt||'n',c:f.col,ice:f.ice,kit:f.kit,hp:2};drawCell(cell,f.x,f.y,t,1)}
  else if(f.k==='rise'){const co=COLORS[f.col>=0?f.col:0];cx.globalAlpha=clamp(1-f.t/f.life,0,1);ghostMini(f.x,f.y,co.l,1,t);cx.globalAlpha=1}
  else if(f.k==='sweep'){const a=1-f.t/.5;cx.globalAlpha=clamp(a,0,1);R(0,f.y-5,W,10,'#ffb13c');R(0,f.y-2,W,4,'#fff6c0');cx.globalAlpha=1}
  else if(f.k==='kit'){cx.globalAlpha=clamp(1.3-f.t,0,1);drawCell({t:'n',c:0,ice:0,kit:1,hp:0},f.x,f.y,t,1.2);iconHeart(f.x+10,f.y-8,true);cx.globalAlpha=1}}}

/* ---------- input ---------- */
const toGame=ev=>{const r=cv.getBoundingClientRect();return[(ev.clientX-r.left)/CSS,(ev.clientY-r.top)/CSS-OY()]};
function aimAt(gx,gy){const dx=gx-SX,dy=SY-gy;G.aim=clamp(Math.atan2(dy,dx),.14,Math.PI-.14);G.cancel=gy>SY-10}
function fireNow(){const w=G.world;if(!w||G.ad||G.screen!=='play'||w.st!=='aim')return false;const ok=fire(w,G.aim);if(ok){G.showAim=false;G.aiming=false;if(G.tut)G.tut.fired=true}return ok}
function swapNow(){const w=G.world;if(w&&w.st==='aim'&&!G.ad&&G.screen==='play'){swapBubbles(w);if(G.tut)G.tut.swapped=true}}
function doBoost(id){const w=G.world;if(!w||w.st==='fly'||G.screen!=='play')return;if(SAVE.boost[id]<=0){Audio_.play('nope');toast('NONE LEFT - BUY MORE IN THE SHOP');return}
 if(id==='aim'&&w.aimExt){toast('ALREADY ACTIVE');return}if(useBoost(w,id)){SAVE.boost[id]--;writeSave();Audio_.play('boost');banner(id==='shots'?'+5 SHOTS':id==='aim'?'AIM EXTENDER ON':'COLOR CHANGED','#7dff9a',1)}else Audio_.play('nope')}
function pDown(ev){
 Audio_.init();Audio_.resume();if(Audio_.ready&&!G.audioStarted){G.audioStarted=true;Audio_.prerender(['menu','foyer']);Audio_.music(G.curMusic||'menu',true)}
 if(ev.pointerType==='touch')G.touchSeen=true;
 const[gx,gy]=toGame(ev);if(G.ad)return;
 const P=G.ptr;P.down=true;P.sx=gx;P.sy=gy;P.moved=0;P.id=ev.pointerId;try{cv.setPointerCapture(ev.pointerId)}catch(e){}
 const h=hitAt(gx,gy);UI.press=h?{id:h.id,in:true,h}:null;
 if(!h&&G.screen==='play'&&G.world&&G.world.st==='aim'){G.aiming=true;G.showAim=true;aimAt(gx,gy)}}
function pMove(ev){const[gx,gy]=toGame(ev);const P=G.ptr;
 if(G.screen==='play'&&G.world&&!G.ad){if(P.down&&ev.pointerId===P.id&&G.aiming){aimAt(gx,gy);P.moved+=1}else if(!P.down&&ev.pointerType==='mouse'&&G.world.st==='aim'&&gy<SY-10&&gy>20){aimAt(gx,gy);G.showAim=true}}
 if(!P.down||ev.pointerId!==P.id)return;
 if(UI.press){const h=UI.press.h;UI.press.in=gx>=h.x&&gx<h.x+h.w&&gy>=h.y&&gy<h.y+h.h}}
function pUp(ev){const P=G.ptr;if(!P.down||(ev&&ev.pointerId!==P.id))return;P.down=false;
 const pr=UI.press;UI.press=null;
 if(G.aiming){G.aiming=false;const[gx,gy]=toGame(ev);aimAt(gx,gy);if(!G.cancel)fireNow();else G.showAim=false;return}
 if(pr&&pr.in&&pr.h.cb)pr.h.cb()}
cv.addEventListener('pointerdown',e=>{e.preventDefault();pDown(e)});
cv.addEventListener('pointermove',e=>{e.preventDefault();pMove(e)});
cv.addEventListener('pointerup',e=>{e.preventDefault();pUp(e)});
cv.addEventListener('pointercancel',e=>{if(G.ptr.down){G.aiming=false;G.ptr.down=false;UI.press=null}});
cv.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{Audio_.init();Audio_.resume();if(Audio_.ready&&!G.audioStarted){G.audioStarted=true;Audio_.prerender(['menu','foyer']);Audio_.music(G.curMusic||'menu',true)}
 const c=e.code,k=(e.key||'').toLowerCase();
 if(c==='ArrowLeft'||c==='KeyA'||k==='arrowleft')G.keys.L=true;if(c==='ArrowRight'||c==='KeyD'||k==='arrowright')G.keys.R=true;
 if(G.screen==='play'){
  if(c==='Space'||k===' '||c==='Enter'){fireNow();e.preventDefault();return}
  if(c==='KeyQ'||c==='ArrowDown'||k==='q'){swapNow();e.preventDefault();return}
  if(c==='Digit1')doBoost('shots');if(c==='Digit2')doBoost('aim');if(c==='Digit3')doBoost('swap');
  if(c==='ArrowLeft'||c==='ArrowRight'||c==='ArrowUp'){G.showAim=true;e.preventDefault()}}
 if(c==='Escape'||c==='KeyP'||k==='p'||k==='escape'){if(G.ad)return;if(G.screen==='play')pauseGame();else if(G.screen==='pause'){G.screen='play'}}
 if((c==='Enter')&&!G.ad&&G.screen==='title'){G.floor=Math.min(3,Math.floor(firstOpenRoom()/10));G.screen='map';Audio_.play('click')}});
addEventListener('keyup',e=>{const c=e.code,k=(e.key||'').toLowerCase();if(c==='ArrowLeft'||c==='KeyA'||k==='arrowleft')G.keys.L=false;if(c==='ArrowRight'||c==='KeyD'||k==='arrowright')G.keys.R=false});
addEventListener('blur',()=>{G.keys={};if(G.screen==='play')pauseGame();Audio_.suspend()});
addEventListener('focus',()=>{Audio_.resume()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){G.keys={};if(G.screen==='play')pauseGame();Audio_.suspend()}else Audio_.resume()});
addEventListener('resize',resize);

/* ---------- gameplay frame ---------- */
const PAUSE_R={x:W-25,y:3,w:22,h:22};
function playUpdate(dt){const w=G.world;
 if(G.keys.L)G.aim=clamp(G.aim+1.5*dt,.14,Math.PI-.14);if(G.keys.R)G.aim=clamp(G.aim-1.5*dt,.14,Math.PI-.14);
 const was=w.st;stepRoom(w,dt);onEvents(w);fxUpdate(dt);
 if(G.dropAnim>0)G.dropAnim=Math.max(0,G.dropAnim-dt*5);
 if(G.happy>0)G.happy-=dt;if(G.bossT>0){G.bossT-=dt;if(G.bossT<=0)G.bossMood=''}
 const danger=maxRow(w)>=LOSE-2;if(danger&&!G.warned&&!w.over){G.warned=true;Audio_.play('warn');banner('DANGER!','#ff8aa0',1)}if(!danger)G.warned=false;
 stepParticles(dt);if(G.bannerT>0)G.bannerT-=dt;
 if(w.over){G.endT+=dt;if(G.endT>1.1)roomOver()}}
function tutText(w){if(!G.tut)return null;const u=w.used;if(u<1)return'DRAG TO AIM, RELEASE TO FIRE';if(u<3)return'MATCH 3 OR MORE OF THE SAME COLOR';if(u<5)return'GHOSTS LEFT HANGING DROP FOR BONUS';if(u<7)return'TAP THE NEXT GHOST TO SWAP';if(u<9)return'CEILING LOWERS EVERY '+w.N+' SHOTS';return null}
function drawHUD(w,sp,t){
 T('SHOTS',6,9,1,'#d8c8ff','l',null);T(w.shots>1e8?'-':String(w.shots),38,4,2,w.shots<=3&&w.shots<1e8&&((t*4|0)&1)?'#ff8aa0':'#ffffff','l',{c:'#2a1a50'});
 const pr=w.sinceDrop,left=w.N-pr;T('DROP',92,9,1,'#d8c8ff','l',null);for(let i=0;i<w.N;i++)R(118+i*6,9,4,4,i<pr?'#3a2a5a':left===1&&((t*5|0)&1)?'#ff5a6a':'#ffd23c');
 let line='';if(sp.mode==='endless')line='SCORE '+fmt(w.score);else if(sp.obj==='clear')line='GHOSTS '+countCells(w);else if(sp.obj==='kittens')line='KITTENS '+Math.min(sp.kit,w.freed)+'/'+sp.kit;else if(sp.obj==='score')line='SCORE '+fmt(w.score);else line=sp.bossCfg.name;
 T(line,6,21,1,'#ffd23c','l',null);
 if(sp.obj==='boss')bar(W-110,21,78,6,clamp(w.hp/w.hpMax,0,1),'#ff6a8a','#3a1a4a');else if(sp.obj==='score')bar(W-110,21,78,6,w.score/sp.goal,'#7dff9a','#1a3a2a');else if(sp.mode!=='endless')T('SCORE '+fmt(w.score),W-30,21,1,'#d8c8ff','r',null);
 R(PAUSE_R.x,PAUSE_R.y,22,22,OUT);R(PAUSE_R.x+1,PAUSE_R.y+1,20,20,'#5a3a9a');R(PAUSE_R.x+7,PAUSE_R.y+6,3,10,'#fff');R(PAUSE_R.x+12,PAUSE_R.y+6,3,10,'#fff');hit('pause',PAUSE_R.x,PAUSE_R.y,22,22,()=>{pauseGame()})}
function drawPlay(){const w=G.world,sp=G.spec,t=G.t;const f=sp.mode==='endless'?Math.floor(w.dropsCount/12)%4:sp.f;
 cx.setTransform(1,0,0,1,0,0);drawBg(f);
 let sx=0,sy=0;if(shake>0){sx=(Math.random()-.5)*shake*1.6;sy=(Math.random()-.5)*shake*1.6}
 cx.setTransform(1,0,0,1,Math.round(sx),Math.round(OY()+sy));
 if(sp.boss){drawBoss(sp.f,34,SY-4,t,G.bossMood,1)}
 drawScene(w,0,0,t);drawFx(t);
 // launcher, loaded and next bubbles
 const ang=G.aim;
 if(w.st==='aim'&&(G.showAim||G.aiming)&&!(G.aiming&&G.cancel))drawAim(w,ang,t);
 drawLauncher(SAVE.eq.launch,SX,SY,ang,t);
 if(w.st==='aim'||w.st==='fly')drawCell(w.st==='aim'?w.cur:w.cur,SX,SY-3,t,1);
 if(w.st==='fly'&&w.fl){const p=w.fl.path[Math.min(w.fl.path.length-1,Math.floor(w.fl.i))];drawCell(w.fl.b,p[0],p[1],t,1)}
 T('NEXT',SX-44,SY+1,1,'#d8c8ff','c',null);drawCell(w.nxt,SX-44,SY+16,t,.9);hit('swap',SX-58,SY-4,28,34,()=>{swapNow()});
 drawPet(SAVE.eq.pet,SX+46,SY+10,t,G.happy);
 drawParticles(0);
 drawHUD(w,sp,t);
 // boosters
 BOOST.forEach((b,i)=>{const x=6+i*71,y=360,n=SAVE.boost[b.id],lab=b.id==='shots'?'+5':b.id==='aim'?'AIM':'SWAP';btn('b'+b.id,x,y,64,18,'',()=>{doBoost(b.id)},{col:n>0?'purple':'grey',sc:1});iconBoost(b.id,x+10,y+10);
  // label is fitted between the icon and the right edge; the count lives on its own badge on the top-right corner, so the two can never touch
  fitText(lab,x+18+(64-18-3)/2,y+6,64-18-3,{pad:0,sc:1,col:n>0?'#fff':'#c0c6da'});
  const cs='X'+n,bw=tw(cs,1)+8,bx=x+64-bw+1,by=y-5;R(bx-1,by-1,bw+2,11,OUT);TB('panel',bx,by,bw,9,'badge');R(bx,by,bw,9,n>0?'#2a1a50':'#3a3f5a');T(cs,bx+bw/2,by+1,1,n>0?'#ffd23c':'#c0c6da','c',null)});
 if(G.bannerT>0&&G.banner){const a=clamp(G.bannerT*3,0,1);cx.globalAlpha=a;fitText(G.banner.s,W/2,196,W-8,{pad:0,sc:2,maxLines:2,col:G.banner.col,sh:{c:'#2a1a50'}});cx.globalAlpha=1}
 const tt=tutText(w);if(tt&&w.st==='aim'){const L=fitLayout(tt,W-8,{sc:1,pad:6,maxLines:2});const ww=Math.min(W-8,Math.max(...L.lines.map(l=>tw(l,1)))+16),hh=L.lines.length*8+8;panel(W/2-ww/2,SY-110,ww,hh,'#1a1038');fitText(tt,W/2,SY-106,W-8,{pad:6,sc:1,maxLines:2,col:'#fff'})}
 if(flash>0){cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=flash*.8;R(0,0,W,H,flashCol);cx.globalAlpha=1}
 if(w.over&&G.screen==='play'){cx.setTransform(1,0,0,1,0,OY());cx.globalAlpha=Math.min(1,G.endT*2);T(w.over==='won'?(sp.boss?'GHOST GIGGLES AWAY!':'ALL CLEAR!'):'OH NO!',W/2,170,3,w.over==='won'?'#ffd23c':'#ff8aa0','c',{c:'#2a1a50'});cx.globalAlpha=1}
 cx.setTransform(1,0,0,1,0,0)}
function update(dt){
 if(G.toastT>0)G.toastT-=dt;
 if(G.ad){G.ad.t+=dt;if(G.ad.t>=G.ad.dur){const r=G.ad.resolve;G.ad=null;r(true)}return}
 if(G.screen==='play')playUpdate(dt);
 else if(G.screen==='pause'){}
 else{stepParticles(dt);if(G.screen==='result'){fxUpdate(dt);if(G.curMusic!=='menu'&&false)setMusic('menu')}else if(G.curMusic!=='menu'&&!G.world)setMusic('menu')}}
function draw(){UI.hits=[];cx.setTransform(1,0,0,1,0,0);
 if(G.screen==='play')drawPlay();
 else if(G.screen==='pause'){drawPlay();UI.hits=[];cx.setTransform(1,0,0,1,0,OY());scrPause()}
 else if(G.screen==='result'){drawPlay();UI.hits=[];dim(.0);cx.setTransform(1,0,0,1,0,OY());scrResult()}
 else{cx.setTransform(1,0,0,1,0,OY());switch(G.screen){case'title':scrTitle();break;case'map':scrMap();break;case'pre':scrPre();break;case'shop':scrShop();break;case'settings':scrSettings();break;case'confirm':scrConfirm();break;case'how':scrHow();break}
  drawParticles(0)}
 cx.setTransform(1,0,0,1,0,OY());
 if(G.toastT>0){const a=clamp(G.toastT*3,0,1);cx.globalAlpha=a;const s=G.toastS;const ww=tw(s,1)+14;panel(W/2-ww/2,330,ww,14,'#1a1038');T(s,W/2,333,1,'#fff','c',null);cx.globalAlpha=1}
 if(G.ad){UI.hits=[];scrAd()}cx.setTransform(1,0,0,1,0,0)}
let last=0;
function frame(ts){requestAnimationFrame(frame);const dt=Math.min(.05,Math.max(0,(ts-last)/1000));last=ts;G.t+=dt;update(dt);draw()}
function boot(){loadSave();writeSave();resize();G.curMusic='menu';try{window.GPAnalytics&&window.GPAnalytics.trackFunnelStep(1,'boot','gp_funnel',1)}catch(e){}
 setTimeout(resize,50);requestAnimationFrame(t=>{last=t;frame(t)})}
boot();

})();
