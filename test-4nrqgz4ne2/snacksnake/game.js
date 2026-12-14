(()=>{
/* Snack Snake Picnic - base: canvas, bitmap font, text, particles, UI widgets (shared Retro Gaming Dad pixel kit) */
const cv=document.getElementById('c'),cx=cv.getContext('2d');
let H=384,CSS=1,CW=216,VW=216;
// portrait only: logical width 216, height 384..470 (taller phones get extra height); desktop shows the same column with side panels
function resize(){const sf=window.SSSafe||{top:0,right:0,bottom:0,left:0};const vw=innerWidth-(sf.left||0)-(sf.right||0),vh=innerHeight-(sf.top||0)-(sf.bottom||0),asp=vh/vw;
 H=clamp(Math.round(W*asp),384,470);VW=W;
 const cw=Math.min(vw,vh*W/H),ch=cw*H/W;CSS=cw/W;CW=cw;
 cv.width=W;cv.height=H;cv.style.width=cw+'px';cv.style.height=ch+'px';cv.style.left=((vw-cw)/2+(sf.left||0))+'px';cv.style.top=((vh-ch)/2+(sf.top||0))+'px';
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

/* Snack Snake Picnic - core data: parks, foods, levels, upgrades, skins, save */
const W=216;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const todayKey=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const hashStr=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
/* play field: 18 x 24 cells of 12 px, top-left at (0,60) in the 384-tall layout */
const COLS=18,ROWS=24,CELL=12,FY=60;
const DIRS={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};const DK=['up','right','down','left'];
const PARKS=[
 {name:'SUNNY PARK',grass:['#6ad04a','#5cc040'],hedge:['#2f8a3a','#1f6a2a','#4aa850'],sky:'#7ad0ff',music:'park',queen:'PICNIC FEAST'},
 {name:'BEACH BOARDWALK',grass:['#f0d890','#e6cc80'],hedge:['#c08a50','#8a5a30','#e0aa70'],sky:'#5ac8f0',music:'beach',queen:'BOARDWALK FEAST'},
 {name:'AUTUMN ORCHARD',grass:['#9cbc4a','#90b040'],hedge:['#a8452b','#7a2a1a','#d0603a'],sky:'#ffb070',music:'orchard',queen:'HARVEST FEAST'}];
const FOOD={apple:{pts:1,grow:1,name:'APPLE'},sandwich:{pts:2,grow:2,name:'SANDWICH'},cupcake:{pts:3,grow:1,name:'CUPCAKE',life:7},pie:{pts:5,grow:2,name:'GOLDEN PIE',life:8,gold:1}};
const UPG={
 calm:{name:'CALM PACE',desc:'A LITTLE SLOWER',cost:[60,160,380,760,1400]},
 lucky:{name:'LUCKY BASKET',desc:'MORE GOLDEN PIES',cost:[70,180,420,820,1500]},
 time:{name:'EXTRA TIME',desc:'+4 S PER ROUND',cost:[90,220,500,980,1700]},
 appetite:{name:'BIG APPETITE',desc:'+10% POINTS PER SNACK',cost:[80,200,460,900,1600]}};
const UKEYS=['calm','lucky','time','appetite'];
const SKINS=[
 {id:'green',name:'GARDEN GREEN',cost:0,a:'#4fd05a',b:'#2b8f3a'},
 {id:'coral',name:'CORAL',cost:150,a:'#ff8a6a',b:'#c9503a'},
 {id:'tiger',name:'TIGER',cost:300,a:'#ffb13c',b:'#2b1b2f'},
 {id:'candy',name:'CANDY STRIPE',cost:450,a:'#ffffff',b:'#ee5a7a'},
 {id:'rainbow',name:'RAINBOW',cost:900,a:'rainbow',b:'#ffffff'},
 {id:'gold',name:'GOLDEN',cost:1200,a:'#ffcf3a',b:'#c9921f'}];
const BOOSTERS={slow:{name:'SLOW-MO',desc:'8 S AT HALF SPEED',cost:40},ghost:{name:'GHOST',desc:'8 S: PASS THROUGH ANYTHING',cost:50}};
/* ---------- levels: 3 parks x 10 ---------- */
const LTYPE=['eat','eat','gold','score','eat','gold','score','eat','score','feast'];
function baseGear(p){return{calm:p,lucky:p,time:0,appetite:0}}
function layout(id,seed){/* hedge blocks: symmetric, never touching the start lane (row 12-ish, cols 2-8) */
 const r=mulberry32(seed),cells=new Set();const n=id<2?0:Math.min(10,2+Math.floor(id/3));
 for(let k=0;k<n;k++){const vert=r()<.5,len=2+Math.floor(r()*4);let x=2+Math.floor(r()*7),y=2+Math.floor(r()*17);
  for(let j=0;j<len;j++){const cx_=vert?x:x+j,cy=vert?y+j:y;for(const[px,py]of[[cx_,cy],[COLS-1-cx_,cy]]){if(py>=10&&py<=14&&px<=9)continue;if(px>=2&&px<COLS-2&&py>=2&&py<ROWS-2)cells.add(px+','+py)}}}
 return[...cells].map(s=>s.split(',').map(Number))}
function levelSpec(id){const p=Math.floor(id/10),i=id%10,d=id/29;const type=LTYPE[i];
 const sp={id,mode:'level',park:p,idx:i,type,seed:3000+id*7919,dur:type==='feast'?100:90,speed:lerp(5.2,8.2,d),hedges:layout(id,4000+id*31),
  ants:(p>=1||i>=5)?Math.min(3,1+Math.floor(d*3)):0,wasps:(p>=1&&i>=3)||type==='feast'?Math.min(3,1+p):0,
  wt:{apple:10,sandwich:4,cupcake:i>=2?2:0,pie:type==='gold'?3:.8}};
 return sp}
function endlessSpec(){return{id:-1,mode:'endless',park:0,type:'endless',seed:(Math.random()*1e9)|0,dur:0,speed:5.2,hedges:layout(4,777),ants:1,wasps:1,wt:{apple:10,sandwich:4,cupcake:2,pie:.8}}}
function dailySpec(key,maxP){const h=hashStr('snake'+key);const p=h%(maxP+1);const d=.25+((h>>>8)%50)/100;
 return{id:-2,mode:'daily',park:p,type:'score',seed:h%1e9,dur:90,speed:lerp(5.2,8.2,d),hedges:layout(4+((h>>>4)%20),h%9999),ants:p>=1?2:1,wasps:p,wt:{apple:10,sandwich:4,cupcake:2,pie:.8},daily:key,dd:d}}
function goalOf(sp){if(sp.mode==='daily')return CAL.daily(sp.dd,sp.park);return CAL.goal[sp.id]||10}
function objText(sp){switch(sp.type){case'eat':return'EAT '+goalOf(sp)+' SNACKS';case'gold':return'EAT '+goalOf(sp)+' GOLDEN PIES';case'score':return'SCORE '+goalOf(sp)+' POINTS';
 case'feast':return PARKS[sp.park].queen+': EAT '+goalOf(sp)+' SNACKS, WASPS ABOUT!';case'endless':return'3 HEARTS. HOW LONG CAN YOU GROW?'}return''}
/* ---------- save ---------- */
const SAVE_KEY='snackSnakePicnic.v1';
const store=(()=>{let mem={};try{const t='__ssp';localStorage.setItem(t,'1');localStorage.removeItem(t);return{get:k=>localStorage.getItem(k),set:(k,v)=>localStorage.setItem(k,v),del:k=>localStorage.removeItem(k)}}catch(e){return{get:k=>mem[k]||null,set:(k,v)=>{mem[k]=v},del:k=>{delete mem[k]}}}})();
const DEFKEYS={up:'ArrowUp',down:'ArrowDown',left:'ArrowLeft',right:'ArrowRight',up2:'KeyW',down2:'KeyS',left2:'KeyA',right2:'KeyD',boost:'KeyB',pause:'Escape'};
const KACT=['up','down','left','right','up2','down2','left2','right2','boost','pause'];
function defSave(){return{v:1,coins:30,total:0,eaten:0,
 settings:{music:true,sfx:true,vib:true},keys:Object.assign({},DEFKEYS),stars:new Array(30).fill(0),best:new Array(30).fill(0),
 gear:{calm:0,lucky:0,time:0,appetite:0},boost:{slow:1,ghost:1},own:{green:1},skin:'green',
 seen:{},tutorial:false,daily:{d:'',done:false,stars:0},endless:{top:[]},runsSinceAd:0,fails:{}}}
let SAVE=defSave();
function adoptSave(o){const d=defSave();const n=Object.assign(d,o);for(const k of['settings','keys','gear','boost','own','seen','daily','endless','fails'])n[k]=Object.assign(d[k],o[k]||{});
  for(const k of['stars','best']){if(!Array.isArray(n[k])||n[k].length!==30)n[k]=new Array(30).fill(0)}
  if(!Array.isArray(n.endless.top))n.endless.top=[];if(!SKINS.find(h=>h.id===n.skin))n.skin='green';SAVE=n}
function loadSave(){try{const r=store.get(SAVE_KEY);if(r)adoptSave(JSON.parse(r))}catch(e){SAVE=defSave()}}
function writeSave(){try{const j=JSON.stringify(SAVE);store.set(SAVE_KEY,j);cloudPut(j)}catch(e){}}
/* ---------- RUN cloud save (RUN appStorage; keys must NOT contain periods) ---------- */
const VER='1.1.0';
const CLOUD_KEY='snackSnakePicnic_v1';const CLOUD={st:'off'};
function saveScore(o){try{let s=(o&&+o.total)||0;const st=o&&o.stars;if(Array.isArray(st))for(const v of st)s+=(+v||0)*1000;return s}catch(e){return 0}}
function cloudPut(j){try{const S=window.SSStorage;if(!S||!S.active||CLOUD.st==='off')return;S.set(CLOUD_KEY,j);if(CLOUD.st!=='ready')S.cacheSet(CLOUD_KEY,j)}catch(e){}}
function parkUnlocked(p){return p===0||SAVE.stars[p*10-1]>0}
function levelUnlocked(id){return id===0||SAVE.stars[id-1]>0}
function totalStars(){return SAVE.stars.reduce((a,b)=>a+b,0)}
function highPark(){let g=0;for(let i=1;i<3;i++)if(parkUnlocked(i))g=i;return g}
function gearFor(sp,own){const o=own||SAVE.gear;if(sp.mode==='level'){const b=baseGear(sp.park);const r={};for(const k of UKEYS)r[k]=Math.max(o[k]||0,b[k]);return r}return Object.assign({},o)}

/* generated by tools/calib.mjs - do not edit by hand */
const CAL={goal:[17,18,3,89,26,3,99,28,109,28,26,28,5,72,25,4,71,27,94,26,28,28,5,52,23,4,49,26,65,28],dly:[[112,99,142,99,117,143,129,115,123,138,115,139,136,129,145,126,156,133,167,148,149,130,135,158,159,143,142,149,155,150,172,159,176,155,160,151,154,174,168,152,164,170,154,156,153,161,161,173,179,158],[89,93,83,87,109,106,109,98,102,128,122,50,113,98,111,95,117,84,129,117,105,87,115,142,97,119,107,115,120,120,132,134,109,110,128,105,138,138,145,87,121,114,147,103,142,159,158,138,139,140],[64,84,103,71,97,87,94,96,80,105,83,89,94,113,100,94,95,38,101,107,103,123,98,119,92,100,126,108,92,63,107,114,90,110,116,124,108,110,74,104,124,111,118,109,149,134,114,113,129,108]],daily(d,g){const k=Math.round((d-.25)*100);return this.dly[g][k]||30}};

/* Snack Snake Picnic - deterministic round simulation (no DOM; also run by node bots) */
const START=[[4,12],[3,12],[2,12],[1,12]];
function newWorld(sp,opt){opt=opt||{};const gear=opt.gear||gearFor(sp);const rng=mulberry32(opt.seed!=null?opt.seed:sp.seed);
 const mercy=Math.min(3,opt.mercy||0);
 const w={sp,gear,rng,mercy,t:0,dur:sp.dur?sp.dur+4*gear.time+5*mercy:0,left:0,score:0,eaten:0,golds:0,hearts:3+(mercy>=2?1:0),maxHearts:3+(mercy>=2?1:0),
  body:START.map(c=>c.slice()),dir:'right',queue:[],grow:0,acc:0,foods:[],ants:[],wasps:[],hz:new Set(),hedge:new Set(sp.hedges.map(c=>c[0]+','+c[1])),
  inv:0,freeze:0,slowT:0,ghostT:0,streak:0,lastEat:-9,ev:[],over:false,won:false,why:'',conts:0,coinsGold:0,golden:!!opt.golden,think:null,ticks:0};
 w.left=w.dur;
 for(let k=0;k<sp.ants;k++){const y=k===0?4:k===1?19:8;w.ants.push({x:1+Math.floor(rng()*16),y,dx:rng()<.5?1:-1,dy:0,acc:0,v:2.2})}
 for(let k=0;k<sp.wasps;k++)w.wasps.push({x:2+Math.floor(rng()*14),y:2+Math.floor(rng()*6)+k*7,dx:rng()<.5?1:-1,dy:rng()<.5?1:-1,acc:0,v:1.8});
 for(const a of w.ants.concat(w.wasps))if(w.hedge.has(a.x+','+a.y))w.hedge.delete(a.x+','+a.y);
 w.reach=new Set();{const q=[[4,12]];w.reach.add('4,12');while(q.length){const[x,y]=q.shift();for(const k of DK){const d=DIRS[k],nx=x+d[0],ny=y+d[1],kk=nx+','+ny;if(nx>=0&&nx<COLS&&ny>=0&&ny<ROWS&&!w.hedge.has(kk)&&!w.reach.has(kk)){let n=0;for(const k2 of DK){const e=DIRS[k2];if(!w.hedge.has((nx+e[0])+','+(ny+e[1])))n++}w.reach.add(kk);q.push([nx,ny])}}}}
 hzUpdate(w);spawnFood(w);spawnFood(w);return w}
const key=(x,y)=>x+','+y;
function hzUpdate(w){w.hz=new Set();for(const a of w.ants)w.hz.add(key(a.x,a.y));for(const a of w.wasps)w.hz.add(key(a.x,a.y))}
function occupied(w,x,y){if(w.hedge.has(key(x,y))||w.hz.has(key(x,y)))return true;for(const b of w.body)if(b[0]===x&&b[1]===y)return true;for(const f of w.foods)if(f.x===x&&f.y===y)return true;return false}
function pickFood(w){const wt=Object.assign({},w.sp.wt);wt.pie=(wt.pie||0)*(1+.35*w.gear.lucky);let s=0;for(const k in wt)s+=wt[k];let r=w.rng()*s;for(const k in wt){r-=wt[k];if(r<=0)return k}return'apple'}
function spawnFood(w,type){type=type||pickFood(w);for(let tries=0;tries<200;tries++){const x=Math.floor(w.rng()*COLS),y=Math.floor(w.rng()*ROWS);if(occupied(w,x,y)||!w.reach.has(key(x,y)))continue;let nb=0;for(const k of DK){const d=DIRS[k],ax=x+d[0],ay=y+d[1];if(ax>=0&&ax<COLS&&ay>=0&&ay<ROWS&&!w.hedge.has(key(ax,ay)))nb++}if(nb<2)continue;const h=w.body[0];if(Math.abs(h[0]-x)+Math.abs(h[1]-y)<3)continue;let nearHz=false;for(const a of w.ants.concat(w.wasps))if(Math.abs(a.x-x)+Math.abs(a.y-y)<3)nearHz=true;if(nearHz&&tries<150)continue;
  w.foods.push({x,y,type,born:w.t,life:FOOD[type].life?FOOD[type].life+(FOOD[type].gold?1.5*w.gear.lucky:0):0});w.ev.push({e:'food',type,x,y});return}}
function turn(w,d){const last=w.queue.length?w.queue[w.queue.length-1]:w.dir;const o=DIRS[d],l=DIRS[last];if(o[0]===-l[0]&&o[1]===-l[1])return false;if(d===last)return false;if(w.queue.length<2)w.queue.push(d);return true}
function speedOf(w){let s=w.sp.speed*(1-.03*w.gear.calm);if(w.sp.mode==='endless')s=Math.min(10,5.2+w.t/30);if(w.slowT>0)s*=.5;return s}
function moveHaz(w,dt){for(const a of w.ants.concat(w.wasps)){a.acc+=dt*a.v;while(a.acc>=1){a.acc-=1;let nx=a.x+a.dx,ny=a.y+a.dy;
   if(nx<0||nx>=COLS||w.hedge.has(key(nx,a.y))){a.dx=-a.dx;nx=a.x+a.dx}
   if(a.dy&&(ny<0||ny>=ROWS||w.hedge.has(key(a.x,ny)))){a.dy=-a.dy;ny=a.y+a.dy}
   if(!w.hedge.has(key(nx,ny))&&nx>=0&&nx<COLS&&ny>=0&&ny<ROWS){a.x=nx;a.y=ny;a.stuck=0}else if(++a.stuck>1){a.dx=w.rng()<.5?1:-1;if(a.dy)a.dy=w.rng()<.5?1:-1;a.stuck=0}}}
 hzUpdate(w);const h=w.body[0];if(w.inv<=0&&w.ghostT<=0&&w.hz.has(key(h[0],h[1])))crash(w,'sting',hzKind(w,h[0],h[1]))}
function hzKind(w,x,y){return w.ants.some(a=>a.x===x&&a.y===y)?'ant':'wasp'}
function crash(w,why,by){if(w.over)return;w.hearts--;w.streak=0;w.ev.push({e:'crash',why,by:by||why,x:w.body[0][0],y:w.body[0][1]});
 if(w.hearts<=0){endRound(w,false,'crash');return}
 const from=w.body.length;w.ev.push({e:'halved',from,to:Math.max(4,Math.floor(from/2))});
 crash0(w)}
function tick(w){if(w.think)w.think(w);if(w.queue.length)w.dir=w.queue.shift();const d=DIRS[w.dir],h=w.body[0];const nx=h[0]+d[0],ny=h[1]+d[1];w.ticks++;
 const ghost=w.ghostT>0;
 if(!ghost&&(nx<0||nx>=COLS||ny<0||ny>=ROWS)){crash(w,'wall');return}
 let gx=(nx+COLS)%COLS,gy=(ny+ROWS)%ROWS;
 if(!ghost&&w.hedge.has(key(gx,gy))){crash(w,'hedge');return}
 const tailMoves=w.grow===0;for(let i=0;i<w.body.length-(tailMoves?1:0);i++){const b=w.body[i];if(!ghost&&b[0]===gx&&b[1]===gy){crash(w,'self');return}}
 if(!ghost&&w.inv<=0&&w.hz.has(key(gx,gy))){crash(w,'sting',hzKind(w,gx,gy));return}
 w.body.unshift([gx,gy]);if(w.grow>0)w.grow--;else w.body.pop();
 const fi=w.foods.findIndex(f=>f.x===gx&&f.y===gy);if(fi>=0)eat(w,fi)}
function eat(w,fi){const f=w.foods.splice(fi,1)[0];const F=FOOD[f.type];
 w.streak=w.t-w.lastEat<4?w.streak+1:1;w.lastEat=w.t;const mult=Math.min(3,1+Math.floor((w.streak-1)/3));
 let pts=Math.round(F.pts*mult*(1+.1*w.gear.appetite));if(w.golden)pts=Math.ceil(pts*1.5);w.score+=pts;w.eaten++;w.grow+=F.grow;if(F.gold){w.golds++;w.coinsGold+=3}
 w.ev.push({e:'eat',type:f.type,x:f.x,y:f.y,pts,streak:w.streak,mult});spawnFood(w);
 if(w.foods.length<2+(w.eaten>15?1:0))spawnFood(w);checkGoal(w)}
function checkGoal(w){const sp=w.sp,g=sp.mode==='endless'?1e9:goalOf(sp);
 if((sp.type==='eat'||sp.type==='feast')&&w.eaten>=g)endRound(w,true,'goal');
 if(sp.type==='gold'&&w.golds>=g)endRound(w,true,'goal');
 if(sp.type==='score'&&w.score>=g)endRound(w,true,'goal')}
function step(w,dt){if(w.over)return;w.t+=dt;if(w.dur)w.left=Math.max(0,w.dur-w.t);w.inv=Math.max(0,w.inv-dt);w.slowT=Math.max(0,w.slowT-dt);w.ghostT=Math.max(0,w.ghostT-dt);
 for(let i=w.foods.length-1;i>=0;i--){const f=w.foods[i];if(f.life&&w.t-f.born>f.life||!f.life&&w.t-f.born>14){w.foods.splice(i,1);w.ev.push({e:'spoil',x:f.x,y:f.y});spawnFood(w,f.life?'apple':f.type)}}
 if(w.freeze>0){w.freeze-=dt;moveHaz(w,dt*.5);return}
 moveHaz(w,dt*(w.slowT>0?.5:1));if(w.over)return;
 w.acc+=dt*speedOf(w);while(w.acc>=1&&!w.over){w.acc-=1;tick(w)}
 if(!w.over&&w.dur&&w.t>=w.dur)endRound(w,false,'time')}
function endRound(w,won,why){if(w.over)return;w.over=true;w.won=won;w.why=why;w.ev.push({e:won?'win':'lose',why})}
function continueRun(w){if(w.conts>=2)return false;w.conts++;w.over=false;w.won=false;
 if(w.why==='time'&&w.dur){w.dur+=15;w.left=w.dur-w.t}if(w.why==='crash'){w.hearts=1;crash0(w)}w.why='';return true}
function crash0(w){const len=Math.max(4,Math.floor(w.body.length/2));w.body=[];for(let i=0;i<4;i++)w.body.push([4-i,12]);w.grow=len-4;w.dir='right';w.queue=[];w.inv=2;w.freeze=.8}
function useBoost(w,k){if(k==='slow')w.slowT=8;else if(k==='ghost')w.ghostT=8;w.ev.push({e:'boost',k})}
function starsFor(w){if(!w.won||w.sp.mode==='endless')return 0;const lost=w.maxHearts-w.hearts;return lost<=0?3:lost===1?2:1}
function coinsFor(w){if(w.sp.mode==='endless')return Math.floor(w.score/2)+w.coinsGold;return Math.round(w.score*1.3)+w.coinsGold+(w.won?25:0)}

/* Snack Snake Picnic - runtime chiptune picnic tunes (menu + one loop per park + feast) + SFX. DSP is pure JS (Float32 buffers, also exported to WAV by node tools);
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

function planFor(kind){ // 9 sections x 4 bars = 36 bars per loop
 const A=(o)=>Object.assign({prog:0,bassPat:0,pad:1},o);
 return[A({bass:1,hat:8,drum:0,pad:1,prog:0}),A({bass:1,drum:1,hat:8,arp:1,prog:0}),A({bass:1,drum:1,hat:8,arp:1,lead:'A',prog:0}),A({bass:1,drum:1,hat:16,arp:2,lead:'A',var:1,prog:1,bassPat:1}),
  A({bass:0,pad:1,arp:1,lead:'B',prog:2,hat:8,drum:0}),A({bass:1,drum:1,hat:16,arp:1,lead:'B',harm:1,prog:2,bassPat:2,fill:1}),A({bass:1,drum:1,hat:16,arp:2,lead:'A',harm:1,up:1,prog:0,bassPat:1}),
  A({bass:1,drum:1,hat:16,arp:1,lead:'A',var:1,harm:1,prog:3,bassPat:2,fill:1}),A({bass:1,drum:1,hat:8,arp:1,prog:0,bassPat:1})]}
const MUS={
 menu:{name:'Picnic Blanket Bop',bpm:108,root:60,scale:SCALES.major,progs:[[0,5,3,4],[0,3,4,0],[3,4,0,5],[0,5,3,4]],swing:.33,duty:.25,drum:3,seed:8101,padWave:'tri',padV:.06,arpWave:'pulse',arpV:.04,leadWave:'pulse',leadV:.12,vib:.012,bassSet:[5,4,5],bassV:.2,echo:.2,echoG:.24},
 park:{name:'Sunny Park Slither',bpm:122,root:62,scale:SCALES.major,progs:[[0,4,5,3],[0,3,4,4],[5,3,0,4],[0,4,3,0]],swing:.18,duty:.25,drum:1,seed:8202,leadWave:'pulse',leadV:.13,bassSet:[2,0,2],bassV:.22,arpV:.04,padV:.05,echo:.12,echoG:.2},
 beach:{name:'Boardwalk Wiggle',bpm:116,root:58,scale:SCALES.mixo,progs:[[0,6,3,0],[0,3,6,4],[3,6,0,4],[0,6,3,4]],swing:.28,duty:.125,drum:2,seed:8303,leadWave:'tri',leadV:.16,vib:.016,bassSet:[3,1,3],bassV:.21,arpV:.04,arpOct:24,echo:.24,echoG:.27},
 orchard:{name:'Apple Orchard Amble',bpm:112,root:57,scale:SCALES.dorian,progs:[[0,3,0,4],[0,5,3,4],[5,3,0,4],[0,3,5,4]],swing:.24,duty:.25,drum:3,seed:8404,leadWave:'pulse',leadV:.12,vib:.02,padWave:'sin',padV:.07,arpWave:'tri',arpV:.045,arpOct:24,bassSet:[0,5,2],bassV:.22,echo:.26,echoG:.28},
 feast:{name:'Great Picnic Feast',bpm:138,root:55,scale:SCALES.major,progs:[[0,4,5,3],[0,5,3,4],[3,4,5,4],[0,4,3,4]],swing:.08,duty:.25,drum:1,seed:8505,leadWave:'saw',leadV:.1,vib:.01,bassSet:[2,0,2],bassV:.24,padWave:'saw',padV:.04,arpV:.04,echo:.15,echoG:.2}};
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
 win:(b)=>{const n=[523,659,784,1047,0,784,1047,1319];const t=[0,.12,.24,.36,.5,.6,.72,.86];n.forEach((f,i)=>{if(!f)return;vb(b,t[i],i===7?.6:.12,f,.28,'pulse',{duty:.25,r:.08,vib:i===7?.02:0});vb(b,t[i],i===7?.6:.12,f/2,.18,'tri',{r:.08})})},
 lose:(b)=>{[392,370,349,330].forEach((f,i)=>vb(b,i*.22,i===3?.6:.2,f,.3,'pulse',{duty:.5,r:.08,vib:i===3?.02:0,vibf:6}))},
 unlock:(b)=>{arpn(b,[523,659,784,1047,1319,1568],0,.06,.16,.26,{duty:.125,r:.08})},
 equip:(b)=>{vb(b,0,.06,700,.25,'pulse',{duty:.25,r:.02});vb(b,.06,.1,1050,.25,'pulse',{duty:.25,r:.04})},
 stamp:(b)=>{kick(b,0,.7);nz(b,0,.12,.4,{dec:.04,lp:.7});vb(b,0,.1,220,.3,'saw',{f1:100,r:.04})},
 tip:(b)=>{vb(b,0,.08,988,.22,'pulse',{duty:.25,r:.03});vb(b,.09,.14,1319,.22,'pulse',{duty:.25,r:.06})},
 timeup:(b)=>{[880,880,880].forEach((f,i)=>vb(b,i*.15,.08,f,.25,'pulse',{duty:.5,r:.02}));vb(b,.45,.4,440,.3,'pulse',{duty:.5,r:.1})},
 hurry:(b)=>{vb(b,0,.06,1200,.2,'pulse',{duty:.5,r:.02});vb(b,.1,.06,1200,.2,'pulse',{duty:.5,r:.02})},
 rebind:(b)=>{vb(b,0,.05,1000,.22,'pulse',{duty:.25,r:.02});vb(b,.05,.05,1500,.22,'pulse',{duty:.25,r:.02})},
 heart:(b)=>{vb(b,0,.15,440,.3,'pulse',{duty:.5,f1:220,r:.05});vb(b,.15,.2,330,.3,'pulse',{duty:.5,f1:165,r:.08})},
 slow:(b)=>{vb(b,0,.6,800,.25,'tri',{f1:200,r:.1});vb(b,.05,.6,600,.15,'sin',{f1:150,r:.1})},
 chomp:(b)=>{nz(b,0,.05,.25,{dec:.02,lp:.5});vb(b,0,.07,520,.26,'pulse',{duty:.5,f1:780,r:.03})},
 chomp2:(b)=>{nz(b,0,.05,.25,{dec:.02,lp:.5});vb(b,0,.06,660,.24,'pulse',{duty:.5,f1:990,r:.03});vb(b,.05,.09,1320,.2,'pulse',{duty:.25,r:.05})},
 chomp3:(b)=>{nz(b,0,.05,.25,{dec:.02,lp:.5});vb(b,0,.06,784,.24,'pulse',{duty:.5,f1:1175,r:.03});vb(b,.05,.12,1568,.2,'pulse',{duty:.125,r:.07,sus:.4,dec:.05})},
 cake:(b)=>{arpn(b,[784,988,1175],0,.04,.1,.24,{duty:.25,r:.05});nz(b,0,.06,.15,{dec:.03,lp:.6})},
 gold:(b)=>{arpn(b,[1047,1319,1568,2093],0,.05,.2,.24,{duty:.125,r:.15,sus:.5,dec:.1});nz(b,0,.3,.12,{dec:.12,hp:1})},
 crash:(b)=>{nz(b,0,.35,.55,{dec:.12,lp:.45});kick(b,0,.7);vb(b,0,.3,260,.3,'saw',{f1:60,r:.1})},
 sting:(b)=>{vb(b,0,.12,1600,.22,'saw',{f1:900,r:.03});nz(b,0,.18,.3,{dec:.06,hp:1});vb(b,.1,.25,300,.25,'pulse',{duty:.5,f1:150,r:.08})},
 buzz:(b)=>{vb(b,0,.4,220,.12,'saw',{vib:.04,vibf:40,r:.1})},
 respawn:(b)=>{arpn(b,[392,523,659],0,.07,.12,.22,{duty:.5,r:.05})},
 streak:(b)=>{arpn(b,[784,988,1175,1568],0,.04,.1,.22,{duty:.25,r:.05})},
 ghost:(b)=>{vb(b,0,.6,300,.22,'sin',{f1:900,vib:.08,vibf:7,r:.2});vb(b,.05,.55,450,.12,'tri',{f1:1350,vib:.08,vibf:7,r:.2})},
 spawn:(b)=>{vb(b,0,.08,1400,.12,'sin',{f1:1800,r:.04})},
 feast:(b)=>{vb(b,0,.4,196,.3,'saw',{f1:262,r:.15});arpn(b,[392,523,659,784,1047],.25,.08,.16,.24,{duty:.25})},
 turn:(b)=>{vb(b,0,.02,900,.08,'pulse',{duty:.25,r:.01})}};
const SFX_LEN={buy:.9,star:.9,win:1.6,lose:1.2,unlock:.7,gold:.5,slow:.8,timeup:.9,heart:.45,crash:.6,sting:.5,buzz:.5,ghost:.8,feast:.9,respawn:.45,cake:.35};
function renderSfx(name){const b=new Float32Array(Math.floor((SFX_LEN[name]||.6)*SR));SFXD[name](b);let pk=0;for(let i=0;i<b.length;i++)pk=Math.max(pk,Math.abs(b[i]));const g=pk>.9?.9/pk:1;if(g<1)for(let i=0;i<b.length;i++)b[i]*=g;return b}

/* ---------- engine ---------- */
const Audio_={ctx:null,master:null,mus:null,sfx:null,bufs:{},tracks:{},raw:{},sfxRaw:{},cur:null,curSrc:null,curGain:null,want:null,jobs:{},order:[],pumping:false,ready:false,
 init(){if(this.ctx)return;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;this.ctx=new C();
   this.master=this.ctx.createGain();this.master.connect(this.ctx.destination);this.mus=this.ctx.createGain();this.sfx=this.ctx.createGain();this.mus.connect(this.master);this.sfx.connect(this.master);
   this.apply();for(const n in SFXD){const d=this.sfxRaw[n]||renderSfx(n);const ab=this.ctx.createBuffer(1,d.length,SR);ab.copyToChannel(d,0);this.bufs[n]=ab}this.ready=true;
   if(this.want)this.music(this.want,true)}catch(e){this.ctx=null}},
 resume(){if(this.ctx&&this.ctx.state!=='running'){try{this.ctx.resume()}catch(e){}}},
 apply(){if(!this.ctx)return;const s=SAVE.settings;this.mus.gain.value=s.music?.5:0;this.sfx.gain.value=s.sfx?.8:0},
 prerender(names){for(const n of names)this.want_(n)},
 warm(){const names=Object.keys(SFXD);let i=0;const step=()=>{if(i>=names.length)return;const n=names[i++];try{if(!this.sfxRaw[n])this.sfxRaw[n]=renderSfx(n)}catch(e){}setTimeout(step,12)};setTimeout(step,200)},
 track(n){if(this.tracks[n])return this.tracks[n];if(!this.ctx||!this.raw[n])return null;try{const d=this.raw[n];const ab=this.ctx.createBuffer(1,d.length,SR);ab.copyToChannel(d,0);this.tracks[n]=ab;return ab}catch(e){return null}},
 want_(n){if(this.tracks[n]||this.raw[n]||this.jobs[n])return;this.jobs[n]=composeGen(MUS[n],MUS[n].seed);this.order.push(n);this.pump()},
 pump(){if(this.pumping||!this.order.length)return;this.pumping=true;const run=()=>{const n=this.want&&this.jobs[this.want]?this.want:this.order[0];const g=this.jobs[n];if(!g){this.pumping=false;return}
   const t0=performance.now();let r;try{do{r=g.next()}while(!r.done&&performance.now()-t0<7)}catch(e){delete this.jobs[n];this.order=this.order.filter(x=>x!==n);setTimeout(run,0);return}
   if(r.done){delete this.jobs[n];this.order=this.order.filter(x=>x!==n);this.raw[n]=r.value;this.track(n);
    if(this.want===n&&this.cur!==n)this.music(n,true)}
   if(this.order.length)setTimeout(run,r.done?60:0);else this.pumping=false};setTimeout(run,0)},
 music(name,force){this.want=name;if(!this.ctx||!this.ready){if(name&&!this.raw[name]&&!this.tracks[name]){this.want_(name);this.pump()}return}if(this.cur===name&&!force)return;
   const t=this.ctx.currentTime;if(this.curSrc){const g=this.curGain,s=this.curSrc;try{g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+.4);s.stop(t+.5)}catch(e){}this.curSrc=null}
   this.cur=name;if(!name)return;
   if(!this.track(name)){this.cur=null;this.want_(name);this.pump();return}
   try{const src=this.ctx.createBufferSource();src.buffer=this.tracks[name];src.loop=true;const g=this.ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+.25);src.connect(g);g.connect(this.mus);src.start(t);this.curSrc=src;this.curGain=g}catch(e){}},
 play(name,vol,rate){if(!this.ctx||!this.ready||!SAVE.settings.sfx)return;const b=this.bufs[name];if(!b)return;try{const s=this.ctx.createBufferSource();s.buffer=b;if(rate)s.playbackRate.value=rate;const g=this.ctx.createGain();g.gain.value=vol==null?1:vol;s.connect(g);g.connect(this.sfx);s.start()}catch(e){}},
 suspend(){if(this.ctx&&this.ctx.state==='running'){try{this.ctx.suspend()}catch(e){}}}};
const vibrate=ms=>{try{if(SAVE.settings.vib&&navigator.vibrate)navigator.vibrate(ms)}catch(e){}};


/* Snack Snake Picnic - pixel art drawn in code: parks, hedges, snake skins, snacks, bugs, icons */
function grad(y0,y1,a,b,n){n=n||10;const h=(y1-y0)/n;for(let i=0;i<n;i++)R(0,y0+i*h,W,h+1,mix(a,b,i/(n-1)))}
const RAIN=['#ee5a4a','#ff9a3a','#ffcf3a','#4fd05a','#4a8fe8','#9a6ae8'];
function drawBg(p,t,top){const P=PARKS[p];const o=-(top||0);R(0,o,W,H,P.grass[1]);
 // backdrop strip above the field
 grad(o,58,P.sky,mix(P.sky,'#ffffff',.5),8);
 if(p===1){R(0,44,W,14,'#4ab0e0');for(let x=0;x<W;x+=12)R(x+((t*6)|0)%12,46+(x%24?0:3),6,1,'#e8f8ff')}
 else if(p===2){for(let i=0;i<9;i++){const x=6+i*26;R(x+4,30,4,28,'#7a4a24');R(x-2,18,16,14,'#c8602a');R(x,16,12,2,'#e07a3a');R(x+2,22,3,3,'#ee5a4a')}}
 else{for(let i=0;i<8;i++){const x=4+i*28;R(x+5,34,3,24,'#7a4a24');R(x-1,22,15,14,'#3f9a34');R(x+1,20,11,2,'#5cc84a')}}
 for(let y=60;y<H;y+=12)for(let x=0;x<W;x+=12)if(((x/12)+(y/12))%2)R(x,y,12,12,P.grass[0])}
function drawField(p,t){const P=PARKS[p];R(0,60,W,288,P.grass[1]);for(let cy=0;cy<ROWS;cy++)for(let c=0;c<COLS;c++)if((c+cy)%2)R(c*CELL,FY+cy*CELL,CELL,CELL,P.grass[0]);
 R(0,58,W,2,OUT);R(0,348,W,2,OUT);drawBand(p,t)}
function drawHedge(cx_,cy,p){const h=PARKS[p].hedge;const x=cx_*CELL,y=FY+cy*CELL;
 if(p===1){R(x,y,12,12,h[1]);R(x+1,y+1,10,10,h[0]);R(x+1,y+4,10,1,h[1]);R(x+1,y+8,10,1,h[1]);R(x+1,y+1,10,1,h[2])}
 else if(p===2){R(x,y+1,12,11,h[1]);R(x+1,y+2,10,9,'#e0b050');R(x+1,y+5,10,1,'#b88a30');R(x+1,y+2,10,1,'#f0d070');R(x+3,y+3,1,2,'#b88a30');R(x+8,y+7,1,2,'#b88a30')}
 else{R(x,y,12,12,h[1]);R(x+1,y+1,10,10,h[0]);R(x+2,y+2,3,3,h[2]);R(x+7,y+5,3,3,h[2]);R(x+3,y+8,2,2,h[2])}}
function skinCol(sk,i){if(sk.a==='rainbow')return RAIN[i%6];if(sk.id==='candy'||sk.id==='tiger')return i%2?sk.b:sk.a;return i%2?mix(sk.a,sk.b,.35):sk.a}
function drawSnake(w,t,skinId,blink){const sk=SKINS.find(s=>s.id===skinId)||SKINS[0];const n=w.body.length;
 if(blink&&Math.floor(t*10)%2)return;
 const adj=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])===1;
 // a tube: outline pass, then colour pass; each segment links to the one in front of it
 for(const pass of[0,1])for(let i=n-1;i>=1;i--){const b=w.body[i];const x=b[0]*CELL,y=FY+b[1]*CELL;const tail=i>=n-2&&n>3;const hw=(tail?3:4)+(pass?0:1);const c=pass?skinCol(sk,i):OUT;
  R(x+6-hw,y+6-hw,hw*2,hw*2,c);const nx=w.body[i-1];
  if(adj(nx,b)){const dx=nx[0]-b[0],dy=nx[1]-b[1];if(dx)R(x+6+(dx>0?0:-12),y+6-hw,12,hw*2,c);else R(x+6-hw,y+6+(dy>0?0:-12),hw*2,12,c)}
  if(pass&&!tail)R(x+6-hw+1,y+6-hw,2,2,mix(c,'#ffffff',.45))}
 const h=w.body[0];const x=h[0]*CELL,y=FY+h[1]*CELL;const d=DIRS[w.dir];const hc=skinCol(sk,0);
 R(x,y,12,12,OUT);R(x+1,y+1,10,10,hc);R(x+2,y+1,8,2,mix(hc,'#ffffff',.35));
 const e1=d[0]?[x+5+d[0]*2,y+2]:[x+2,y+5+d[1]*2],e2=d[0]?[x+5+d[0]*2,y+7]:[x+7,y+5+d[1]*2];
 for(const e of[e1,e2]){R(e[0],e[1],3,3,'#ffffff');R(e[0]+(d[0]>0?1:0),e[1]+(d[1]>0?1:0),2,2,OUT)}
 if(Math.floor(t*3)%3===0){const tx=x+6+d[0]*7-(d[1]?0:0),ty=y+6+d[1]*7;R(d[0]?(d[0]>0?tx:tx-2):tx,d[1]?(d[1]>0?ty:ty-2):ty,d[0]?3:1,d[1]?3:1,'#ee3a4a')}
 if(sk.id==='gold'&&Math.floor(t*6)%2)R(x+2,y+2,1,1,'#ffffff')}
function drawFood(f,t,wt){const x=f.x*CELL,y=FY+f.y*CELL;const bob=Math.round(Math.sin(t*4+f.x)*1);
 if(f.life){const left=f.life-(wt-f.born);if(left<2.5&&Math.floor(t*8)%2)return}
 drawSnack(f.type,x+6,y+6+bob,1,t)}
function drawSnack(type,x,y,s,t){s=s||1;const r=(a,b,w_,h_,c)=>R(x+a*s,y+b*s,w_*s,h_*s,c);
 if(type==='apple'){r(-4,-3,8,7,OUT);r(-3,-3,6,6,'#ee3a3a');r(-4,-2,8,4,'#ee3a3a');r(-2,-2,2,2,'#ff9a9a');r(0,-6,1,3,'#7a4a24');r(1,-6,3,2,'#4fd05a')}
 else if(type==='sandwich'){r(-5,-3,10,7,OUT);r(-4,-3,8,2,'#f0c070');r(-5,-1,10,1,'#4fd05a');r(-5,0,10,1,'#ee5a4a');r(-5,1,10,1,'#ffcf3a');r(-4,2,8,2,'#e0a850')}
 else if(type==='cupcake'){r(-4,-4,8,4,OUT);r(-3,-5,6,5,'#ff8ac0');r(-4,-3,8,3,'#ff8ac0');r(-1,-7,2,2,'#ee3a3a');r(-3,0,6,4,'#4a8fe8');r(-3,0,1,4,'#2a5fb8');r(0,0,1,4,'#2a5fb8');r(-2,-4,1,1,'#ffffff')}
 else if(type==='pie'){r(-5,-2,10,6,OUT);r(-5,-3,10,5,'#ffcf3a');r(-4,-4,8,2,'#ffe080');r(-3,-2,1,1,'#c9921f');r(0,-3,1,1,'#c9921f');r(2,-1,1,1,'#c9921f');r(-5,2,10,2,'#c9921f');
  if(t!=null&&Math.floor(t*6)%2){r(-7,-6,1,3,'#ffffff');r(-8,-5,3,1,'#ffffff');r(5,-7,1,3,'#ffffff');r(4,-6,3,1,'#ffffff')}}}
function drawAnt(a,t){const x=a.x*CELL+6,y=FY+a.y*CELL+6;const l=Math.floor(t*10)%2;
 R(x-5,y-1,10,3,OUT);R(x-4,y-1,3,3,'#3a1a1a');R(x-1,y,2,2,'#3a1a1a');R(x+1,y-1,4,3,'#5a2a1a');
 for(const k of[-3,0,3]){R(x+k,y+(l?2:3),1,2,OUT);R(x+k,y-(l?3:2),1,2,OUT)}R(x+(a.dx>0?4:-5),y-3,1,2,OUT)}
function drawWasp(a,t){const x=a.x*CELL+6,y=FY+a.y*CELL+6+Math.round(Math.sin(t*9+a.x)*1.5);const wf=Math.floor(t*20)%2;
 cx.globalAlpha=.75;R(x-4,y-6-wf,4,4,'#e8f8ff');R(x+1,y-6-wf,4,4,'#e8f8ff');cx.globalAlpha=1;
 R(x-5,y-2,10,6,OUT);R(x-4,y-2,8,5,'#ffcf3a');R(x-2,y-2,2,5,OUT);R(x+1,y-2,1,5,OUT);R(x+(a.dx>0?4:-5),y-1,2,3,'#3a2a1a');R(x+(a.dx>0?-6:5),y+1,2,1,OUT)}
function iconCoin(x,y,s){s=s||1;R(x-3*s,y-4*s,6*s,8*s,OUT);R(x-4*s,y-3*s,8*s,6*s,OUT);R(x-3*s,y-3*s,6*s,6*s,'#ffcf3a');R(x-2*s,y-2*s,2*s,2*s,'#fff0a0');R(x,y-2*s,1*s,4*s,'#c9921f')}
function iconClock(x,y){R(x-4,y-4,9,9,OUT);R(x-3,y-3,7,7,'#fff');R(x,y-2,1,3,OUT);R(x,y,2,1,OUT)}
function blanket(x,y,w,h){for(let j=0;j<h;j+=6)for(let i=0;i<w;i+=6)R(x+i,y+j,Math.min(6,w-i),Math.min(6,h-j),((i+j)/6)%2?'#ffffff':'#ee5a5a')}
function titleLogo(t){const b=Math.round(Math.sin(t*2)*2);T('SNACK SNAKE',W/2,26+b,3,'#e6ffc8','c',{c:'#1a4a1a'});T('PICNIC',W/2,54+b,4,'#ffcf3a','c',{c:'#7a3a1a'})}
/* a little decorative snake that slithers along a path (title / how-to) */
function wiggleSnake(x0,y0,len,t,skinId,sc){const sk=SKINS.find(s=>s.id===skinId)||SKINS[0];sc=sc||1;
 for(let i=len-1;i>=0;i--){const x=x0-i*7*sc,y=y0+Math.sin(t*5-i*.7)*4*sc;const c=skinCol(sk,i);R(x-4*sc,y-4*sc,9*sc,9*sc,OUT);R(x-3*sc,y-3*sc,7*sc,7*sc,c);R(x-3*sc,y-3*sc,7*sc,2*sc,mix(c,'#ffffff',.35))}
 const y=y0+Math.sin(t*5)*4*sc;R(x0+1*sc,y-3*sc,3*sc,3*sc,'#fff');R(x0+2*sc,y-2*sc,2*sc,2*sc,OUT);R(x0+1*sc,y+1*sc,3*sc,3*sc,'#fff');R(x0+2*sc,y+2*sc,2*sc,2*sc,OUT);if(Math.floor(t*3)%3===0)R(x0+5*sc,y,4*sc,1*sc,'#ee3a4a')}
/* ---------- the strip of lawn under the playfield: picnic details ---------- */
function bhash(a,b){let h=(a*374761393+b*668265263)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)}
function bFlower(x,y,k,t){const s=Math.round(Math.sin(t*2.2+x*.37));R(x,y-5,1,5,'#2f8a2f');R(x+1,y-3,2,1,'#2f8a2f');const hx=x+s,hy=y-9;
 if(k===0){R(hx-1,hy-3,3,7,'#ffffff');R(hx-3,hy-1,7,3,'#ffffff');R(hx-1,hy-1,3,3,'#ffd23c')}
 else if(k===1){R(hx-2,hy-2,5,5,'#ee4a7a');R(hx-2,hy-4,1,3,'#ee4a7a');R(hx+2,hy-4,1,3,'#ee4a7a');R(hx,hy-3,1,2,'#ee4a7a');R(hx-1,hy,2,2,'#ff90b0')}
 else{R(hx-1,hy-3,3,7,'#ffd23c');R(hx-3,hy-1,7,3,'#ffd23c');R(hx-1,hy-1,3,3,'#a86a2a')}}
function bStar(x,y){R(x-1,y-4,3,7,'#ff9a5a');R(x-4,y-2,9,3,'#ff9a5a');R(x,y-1,1,1,'#ffd0a0')}
function bShell(x,y){R(x-3,y-4,7,5,'#ffe8d0');R(x-2,y-5,5,1,'#ffe8d0');R(x-3,y-2,7,1,'#f0b090');R(x,y-5,1,6,'#f0b090')}
function bLeaf(x,y,c){R(x-3,y-3,7,4,c);R(x-2,y-4,5,1,c);R(x-1,y-2,5,1,'#8a4a1a');R(x+3,y-1,2,1,'#8a4a1a')}
function bAcorn(x,y){R(x-2,y-4,5,5,'#b8782a');R(x-3,y-6,7,3,'#6a3a1a');R(x,y-7,1,1,'#6a3a1a')}
function bShroom(x,y){R(x-1,y-4,3,5,'#f0e0c0');R(x-4,y-8,9,5,'#e03a3a');R(x-3,y-9,7,1,'#e03a3a');R(x-2,y-7,2,2,'#fff');R(x+2,y-6,2,2,'#fff')}
function drawBand(p,t){const yb=H-offY(),y0=350;if(yb-y0<10)return;const g=PARKS[p].grass;
 R(0,y0,W,yb-y0,g[1]);for(let k=0;y0+k*12<yb;k++)for(let c=0;c<COLS;c++)if((c+24+k)%2){const yy=y0+k*12;R(c*CELL,yy,CELL,Math.min(CELL,yb-yy),g[0])}
 R(0,y0,W,2,OUT);
 // picnic cloth / beach towel along the bottom edge
 const sy=yb-6,yg=sy-2;
 for(let i=0;i<36;i++){if(p===1){R(i*6,sy,6,6,i%2?'#4aa0e8':'#fff6e0')}else for(let j=0;j<2;j++)R(i*6,sy+j*3,6,3,((i+j)%2)?(p===2?'#c8782a':'#e04a4a'):(p===2?'#f0d8a0':'#f0e8d8'))}
 R(0,sy-1,W,1,'rgba(0,0,0,.25)');
 // big props, left and right
 if(p===0){ // picnic basket + lemonade
  R(8,yg-9,20,9,'#b8782a');R(8,yg-6,20,1,'#8a5418');R(8,yg-3,20,1,'#8a5418');R(8,yg-9,20,1,'#d8a050');R(11,yg-15,1,6,'#8a5418');R(24,yg-15,1,6,'#8a5418');R(11,yg-16,14,1,'#8a5418');
  for(let i=0;i<9;i++)R(9+i*2,yg-12,2,3,i%2?'#e03a3a':'#f0e8d8');
  R(190,yg-13,11,13,'#ffe36a');R(190,yg-13,11,2,'#fff6b0');R(192,yg-16,7,3,'#e03a3a');R(201,yg-10,2,5,'#ffe36a')}
 else if(p===1){ // sand pail + spade
  R(8,yg-10,15,10,'#e8504a');R(8,yg-10,15,2,'#f8806a');R(9,yg-15,1,5,'#555');R(21,yg-15,1,5,'#555');R(9,yg-15,13,1,'#555');R(12,yg-6,9,2,'#ffd23c');
  R(194,yg-16,2,16,'#c89a4a');R(191,yg-20,8,6,'#4aa0e8');R(191,yg-20,8,1,'#8ac8ff')}
 else { // apple basket + pumpkin
  R(8,yg-9,20,9,'#b8782a');R(8,yg-6,20,1,'#8a5418');R(8,yg-3,20,1,'#8a5418');R(8,yg-9,20,1,'#d8a050');
  R(10,yg-14,6,6,'#e03a3a');R(17,yg-14,6,6,'#d82a2a');R(13,yg-18,6,6,'#ee4a3a');R(12,yg-19,1,2,'#4a8a2a');
  R(189,yg-12,15,12,'#f08a2a');R(189,yg-12,15,2,'#ffb05a');R(195,yg-12,1,12,'#c86a1a');R(199,yg-12,1,12,'#c86a1a');R(195,yg-15,3,4,'#4a8a2a')}
 // scattered flowers / shells / leaves
 for(let r=0;r<3;r++){const base=yg-r*13-(r?bhash(r,9)%3:0);if(base-12<352)break;
  for(let k=0;k<12;k++){const x=10+k*18+bhash(k,r+p*7)%9;if(x>W-8)break;if(r<2&&(x<38||x>180))continue;if(bhash(k,r*5+p)%5===0)continue;
   if(x>=60&&x<=156&&base>356&&base-12<378)continue;
   const q=bhash(k,r+3)%3;
   if(p===0)bFlower(x,base,q===2?0:q,t);else if(p===1){if(q===0)bStar(x,base-2);else bShell(x,base-1)}
   else{if(q===0)bLeaf(x,base-1,bhash(k,r)%2?'#e8742a':'#c8402a');else if(q===1)bAcorn(x,base-1);else bShroom(x,base-1)}}}
 // a little visitor
 const bx=108+Math.sin(t*.6)*84,by=yg-17+Math.sin(t*2.1)*5,w=Math.round(Math.abs(Math.sin(t*14))*3)+1;
 if(p===1){R(bx-4,by,3,1,'#fff');R(bx-1,by+1,2,1,'#fff');R(bx+1,by,3,1,'#fff')}
 else{const wc=p===0?'#8ac8ff':'#ffb04a';R(bx-w,by-1,w,3,wc);R(bx+1,by-1,w,3,wc);R(bx,by-1,1,4,'#222')}
 if(p===0){const lx=((t*7)%(W+30))-15;R(lx,yg-2,5,3,'#e03a3a');R(lx+2,yg-2,1,3,'#222');R(lx+4,yg-1,2,2,'#222');R(lx,yg-1,1,1,'#222')}}


/* Snack Snake Picnic - menu screens (drawn in a 216x384 layout, centred vertically) */
const KNAME={up:'UP',down:'DOWN',left:'LEFT',right:'RIGHT',up2:'UP (ALT)',down2:'DOWN (ALT)',left2:'LEFT (ALT)',right2:'RIGHT (ALT)',boost:'BOOSTER',pause:'PAUSE'};
function keyLabel(code){if(!code)return'-';return code.replace(/^Key/,'').replace(/^Digit/,'').replace(/^Arrow/,'').replace(/^Numpad/,'NUM').replace('Escape','ESC').replace('Space','SPACE').replace('Enter','ENTER').replace('Backspace','BKSP').replace('Shift','SHIFT').replace('Control','CTRL').toUpperCase().slice(0,7)}
function coinsHud(x,y){x=x==null?W-74:x;y=y==null?6:y;panel(x,y,68,16,'#3a2a1a');iconCoin(x+10,y+8);T(String(SAVE.coins),x+62,y+5,1,'#ffe080','r')}
function drawTitle(){drawBg(0,G.t,offY());titleLogo(G.t);
 blanket(30,96,156,60);drawSnack('apple',62,122,2,G.t);drawSnack('pie',108,120,2,G.t);drawSnack('cupcake',154,122,2,G.t);
 const k=(G.t*40)%300;wiggleSnake(-40+k,168,7,G.t,SAVE.skin,1);
 let y=184;const b=(id,l,cb,o)=>{btn(id,38,y,140,24,l,cb,o);y+=29};
 b('play','PLAY',()=>go('map'),{col:'green'});b('endless','PICNIC PANIC',()=>openEndless(),{col:'orange'});
 b('daily','DAILY SNACK',()=>openDaily(),{col:'blue'});b('shop','SNACK SHOP',()=>go('shop'),{col:'yellow'});
 btn('how',38,y,68,22,'HOW TO',()=>{G.page=0;go('how')},{col:'purple',sc:1});btn('settings',110,y,68,22,'SETTINGS',()=>go('settings'),{col:'grey',sc:1});
 coinsHud(W/2-34,330);T('MADE BY RETROGAMINGDAD',W/2,372,1,'#ffffff','c')}
function drawMap(){const g=G.gsel;drawBg(g,G.t,offY());dim(.35);ttl(PARKS[g].name,10);
 for(let i=0;i<3;i++){const un=parkUnlocked(i);btn('g'+i,8+i*68,36,64,20,un?'PARK '+(i+1):'LOCKED',()=>{G.gsel=i;Audio_.play('click');Audio_.music(PARKS[i].music)},{col:i===g?'green':'dark',sc:1,dis:!un})}
 for(let i=0;i<10;i++){const id=g*10+i,un=parkUnlocked(g)&&levelUnlocked(id);const x=14+(i%2)*98,y=66+Math.floor(i/2)*54;
  btn('lv'+id,x,y,90,46,'',()=>openLevel(id),{col:i===9?'red':'yellow',dis:!un});
  if(un){T((i===9?'FEAST ':'LEVEL ')+(id+1),x+45,y+6,1,'#fff','c');T(typeShort(levelSpec(id)),x+45,y+16,1,'#fff6d0','c');for(let s=0;s<3;s++)iconStar(x+29+s*16,y+34,SAVE.stars[id]>s,1)}
  else iconLock(x+45,y+22)}
 T('STARS '+totalStars()+'/90',W/2,342,1,'#fff','c');backBtn(()=>go('title'))}
function typeShort(sp){return{eat:'EAT '+goalOf(sp),gold:'GOLDEN PIES',score:'SCORE '+goalOf(sp),feast:'WASP FEAST'}[sp.type]}
function drawPre(){const sp=G.spec;drawBg(sp.park,G.t,offY());dim(.45);
 ttl(sp.mode==='daily'?'DAILY SNACK':sp.mode==='endless'?'PICNIC PANIC':'LEVEL '+(sp.id+1),18);
 panel(12,50,192,92,'#2a3560');wrap(objText(sp),30).forEach((l,i)=>T(l,W/2,60+i*11,1,'#fff','c'));
 T(PARKS[sp.park].name,W/2,86,1,'#a8f5a0','c');
 if(sp.mode!=='endless')T('3 STARS: NO CRASHES',W/2,100,1,'#ffd23c','c');
 if(sp.mode==='endless')T('BEST '+(SAVE.endless.top[0]?SAVE.endless.top[0].s:0),W/2,100,1,'#ffd23c','c');
 if(sp.mode==='daily')T(SAVE.daily.d===todayKey()&&SAVE.daily.done?'DONE TODAY - PLAY FOR FUN':'FIRST WIN TODAY: +60 COINS',W/2,122,1,'#a8f5a0','c');
 if(sp.mode==='level'&&(SAVE.fails[sp.id]||0)>0){const m=Math.min(3,SAVE.fails[sp.id]);T('KEEP AT IT! +'+m*5+' S'+(m>=2?', +1 HEART':'')+' BONUS',W/2,122,1,'#a8f5a0','c')}
 T('BRING A BOOSTER',W/2,152,1,'#fff','c');
 ['none','slow','ghost'].forEach((k,i)=>{const n=k==='none'?0:SAVE.boost[k];btn('b_'+k,10+i*66,164,62,30,k==='none'?'NONE':BOOSTERS[k].name,()=>{if(k!=='none'&&!n){Audio_.play('nope');toast('BUY BOOSTERS IN THE SNACK SHOP');return}G.boostSel=k;Audio_.play('click')},{col:G.boostSel===k?'green':'dark',sc:1,sub:k==='none'?'':'X'+n})});
 btn('golden',22,204,172,30,G.golden?'GOLDEN BASKET READY!':'GOLDEN BASKET',()=>{if(G.golden)return;watchRewarded('golden_basket',()=>{G.golden=true;Audio_.play('gold')})},{col:G.golden?'yellow':'orange',sc:1,sub:G.golden?'+50% POINTS THIS ROUND':'WATCH AD: +50% POINTS'});
 btn('start',38,250,140,32,'START',()=>startRun(),{col:'green',sc:3});
 backBtn(()=>go(sp.mode==='level'?'map':'title'))}
function wrap(s,n){const out=[];let cur='';for(const w of s.split(' ')){if((cur+' '+w).trim().length>n){out.push(cur.trim());cur=w}else cur+=' '+w}if(cur.trim())out.push(cur.trim());return out}
function drawResult(){const r=G.res,sp=G.spec;drawBg(sp.park,G.t,offY());dim(.5);
 const won=r.won;ttl(sp.mode==='endless'?'PICNIC OVER':won?'YUM! ALL DONE!':'OH NO...',20,won?'#ffd23c':'#ffb0a0');
 panel(16,52,184,150,'#2a3560');
 if(sp.mode!=='endless'){for(let s=0;s<3;s++)iconStar(76+s*32,76,r.stars>s&&G.t-r.t0>.4+s*.35,2)}
 T('SCORE '+r.score,W/2,98,2,'#fff','c');T('SNACKS '+r.eaten+'   PIES '+r.golds+'   LENGTH '+r.len,W/2,120,1,'#cfe0ff','c');
 if(r.rec)T('NEW BEST!',W/2,134,2,'#ffcf3a','c');
 iconCoin(76,160,2);T('+'+r.coins,92,155,2,'#ffe080');
 if(r.why==='time'&&!won)T('TIME UP! '+goalShort(sp),W/2,180,1,'#ffb0a0','c');
 if(r.why==='crash'&&!won&&sp.mode!=='endless')T('OUT OF HEARTS',W/2,180,1,'#ffb0a0','c');
 let y=212;
 if(r.canCont)btn('cont',22,y,172,28,r.why==='time'?'+15 SECONDS':'+1 HEART',()=>watchRewarded('continue',()=>resumeAfterContinue()),{col:'orange',sc:2,sub:'WATCH AN AD ('+((sp.mode==='endless'?1:2)-G.world.conts)+' LEFT)'}),y+=34;
 if(!r.doubled&&r.coins>0)btn('double',22,y,172,26,'DOUBLE COINS',()=>watchRewarded('double_coins',()=>{SAVE.coins+=r.coins;r.coins*=2;r.doubled=true;writeSave();Audio_.play('coin')}),{col:'yellow',sc:1,sub:'WATCH AN AD'}),y+=32;
 if(sp.mode==='level'&&won&&sp.id<29)btn('next',38,y,140,26,'NEXT LEVEL',()=>leaveResult(()=>openLevel(sp.id+1)),{col:'green'}),y+=31;
 btn('retry',38,y,140,26,'TRY AGAIN',()=>leaveResult(()=>{sp.mode==='level'?openLevel(sp.id):sp.mode==='daily'?openDaily():openEndless()}),{col:'blue'});y+=31;
 btn('menu',38,y,140,24,sp.mode==='level'?'MAP':'MENU',()=>leaveResult(()=>go(sp.mode==='level'?'map':'title')),{col:'grey'})}
function goalShort(sp){return sp.type==='gold'?'NEEDED '+goalOf(sp)+' PIES':sp.type==='score'?'NEEDED '+goalOf(sp)+' POINTS':'NEEDED '+goalOf(sp)+' SNACKS'}
function drawShop(){drawBg(0,G.t,offY());dim(.4);ttl('SNACK SHOP',12);coinsHud(W/2-34,334);
 ['upg','skin','boo'].forEach((k,i)=>btn('t_'+k,8+i*68,40,64,20,['UPGRADES','SKINS','BOOSTERS'][i],()=>{G.tab=k;Audio_.play('click')},{col:G.tab===k?'green':'dark',sc:1}));
 if(G.tab==='upg')UKEYS.forEach((k,i)=>{const u=UPG[k],lv=SAVE.gear[k],y=68+i*66;panel(10,y,196,60,'#2a3560');T(u.name,18,y+6,2,'#ffcf3a');T(u.desc,18,y+24,1,'#cfe0ff');
  for(let j=0;j<5;j++)R(18+j*12,y+36,10,6,j<lv?'#4fd05a':'#18204a');
  const max=lv>=5;btn('u_'+k,118,y+34,82,22,max?'MAX':String(u.cost[lv]),()=>buy(u.cost[lv],()=>{SAVE.gear[k]++}),{col:'yellow',dis:max,sc:1,icon:max?null:(x,yy)=>iconCoin(x,yy)})});
 if(G.tab==='skin')SKINS.forEach((h,i)=>{const x=10+(i%2)*100,y=68+Math.floor(i/2)*88;panel(x,y,96,82,h.id===SAVE.skin?'#3a6a3a':'#2a3560');wiggleSnake(x+72,y+24,6,G.t+i,h.id,1);T(h.name,x+48,y+42,1,'#fff','c');
  const own=SAVE.own[h.id];btn('h_'+h.id,x+8,y+56,80,20,h.id===SAVE.skin?'WEARING':own?'WEAR':String(h.cost),()=>{if(own){SAVE.skin=h.id;writeSave();Audio_.play('equip')}else buy(h.cost,()=>{SAVE.own[h.id]=1;SAVE.skin=h.id})},{col:own?'green':'yellow',sc:1,dis:h.id===SAVE.skin,icon:own?null:(xx,yy)=>iconCoin(xx,yy)})});
 if(G.tab==='boo')Object.keys(BOOSTERS).forEach((k,i)=>{const b=BOOSTERS[k],y=72+i*80;panel(10,y,196,70,'#2a3560');T(b.name,18,y+8,2,'#ffcf3a');T(b.desc,18,y+26,1,'#cfe0ff');T('YOU HAVE '+SAVE.boost[k],18,y+40,1,'#a8f5a0');
  btn('bb_'+k,118,y+38,82,24,String(b.cost),()=>buy(b.cost,()=>{SAVE.boost[k]++}),{col:'yellow',sc:1,icon:(x,yy)=>iconCoin(x,yy)})});
 backBtn(()=>go('title'))}
function buy(cost,fn){if(SAVE.coins<cost){Audio_.play('nope');toast('NOT ENOUGH COINS');return}SAVE.coins-=cost;fn();writeSave();Audio_.play('buy');spawn(16,W/2,200,{cols:['#ffcf3a','#ff8ac0','#fff'],s0:30,s1:60,l0:.4,l1:.4,sq:true,sz:3})}
function drawSettings(){drawBg(1,G.t,offY());dim(.45);ttl('SETTINGS',14);const s=SAVE.settings;let y=54;
 const tg=(id,l,k)=>{btn(id,28,y,160,26,l+(s[k]?' ON':' OFF'),()=>{s[k]=!s[k];writeSave();Audio_.apply();Audio_.play('click');if(k==='vib'&&s.vib)vibrate(30)},{col:s[k]?'green':'grey'});y+=32};
 tg('music','MUSIC','music');tg('sfx','SOUND FX','sfx');tg('vib','VIBRATION','vib');
 btn('keys',28,y,160,26,'CONTROLS',()=>{go('keys')},{col:'blue'});y+=32;
 btn('tut',28,y,160,26,'REPLAY TUTORIAL',()=>{SAVE.tutorial=false;SAVE.seen={};writeSave();Audio_.play('click');toast('TUTORIAL ON FOR LEVEL 1')},{col:'purple'});y+=32;
 btn('erase',28,y,160,26,'ERASE SAVE',()=>{G.conf={q:'ERASE ALL PROGRESS?',yes:()=>{store.del(SAVE_KEY);SAVE=defSave();writeSave();Audio_.apply();toast('SAVE ERASED');go('title')},no:()=>go('settings')};go('confirm')},{col:'red'});y+=36;
 T('V'+VER+'  MADE BY RETROGAMINGDAD',W/2,y,1,'#fff6d0','c');backBtn(()=>go(G.from==='pause'?'pause':'title'))}
function drawKeys(){drawBg(1,G.t,offY());dim(.55);ttl('CONTROLS',8);
 T('TAP AN ACTION, THEN PRESS A KEY',W/2,36,1,'#cfe0ff','c');
 KACT.forEach((a,i)=>{const x=6+(i%2)*104,y=48+Math.floor(i/2)*34;const w8=G.keyWait===a;
  btn('k_'+a,x,y,100,30,'',()=>{G.keyWait=a;Audio_.play('click')},{col:w8?'orange':'dark',sc:1});T(KNAME[a],x+50,y+6,1,'#fff','c');T(w8?'PRESS A KEY':keyLabel(SAVE.keys[a]),x+50,y+17,1,w8?'#fff':'#ffcf3a','c')});
 T('PAD: D-PAD OR STICK STEERS',W/2,226,1,'#a8f5a0','c');T('X BOOSTER, START PAUSE, B BACK',W/2,238,1,'#a8f5a0','c');
 T('TOUCH: SWIPE, OR TAP BESIDE',W/2,258,1,'#cfe0ff','c');T('THE SNAKE TO TURN THAT WAY',W/2,270,1,'#cfe0ff','c');
 btn('kreset',48,300,120,22,'RESET KEYS',()=>{SAVE.keys=Object.assign({},DEFKEYS);writeSave();Audio_.play('rebind')},{col:'grey',sc:1});
 backBtn(()=>{G.keyWait=null;go('settings')})}
function drawHow(){drawBg(0,G.t,offY());dim(.5);ttl('HOW TO PLAY',10);panel(10,40,196,296,'#2a3560');
 const pages=[[['STEER THE SNAKE TO THE SNACKS!','#ffcf3a'],['SWIPE, OR TAP BESIDE THE SNAKE','#fff'],['TO TURN THAT WAY. KEYS: ARROWS','#fff'],['OR WASD. PAD: D-PAD OR STICK.','#fff'],['',''],['EVERY SNACK MAKES YOU LONGER.','#a8f5a0'],['DO NOT HIT THE EDGE, A HEDGE','#ffb0a0'],['OR YOUR OWN TAIL!','#ffb0a0'],['',''],['EAT FAST FOR A STREAK: X2 AFTER','#a8f5a0'],['3 QUICK SNACKS, X3 AFTER 6.','#a8f5a0'],['',''],['SPEND COINS IN THE SNACK SHOP.','#ffe080'],['A CRASH COSTS A HEART AND','#ff9a8a'],['HALVES YOUR LENGTH!','#ff9a8a']],
  [['WHO IS WHO','#ffcf3a'],['APPLE: 1 POINT','#fff'],['SANDWICH: 2 POINTS, GROWS 2','#fff'],['CUPCAKE: 3 POINTS, GOES SOON','#ff8ac0'],['GOLDEN PIE: 5 POINTS + COINS','#ffcf3a'],['',''],['ANTS MARCH ACROSS THE GRASS.','#ffb0a0'],['WASPS FLY ZIGZAGS. A BITE OR','#ffb0a0'],['STING COSTS A HEART.','#ffb0a0'],['',''],['SLOW-MO AND GHOST BOOSTERS:','#a8f5a0'],['PRESS B (PAD X) OR THE BUTTON.','#a8f5a0'],['PANIC MODE: ENDLESS, 3 HEARTS.','#cfe0ff']]];
 pages[G.page].forEach((l,i)=>T(l[0],W/2,52+i*16,1,l[1]||'#fff','c'));
 if(G.page===1){drawSnack('apple',40,316,2,G.t);drawSnack('sandwich',80,316,2,G.t);drawSnack('cupcake',120,316,2,G.t);drawSnack('pie',160,316,2,G.t)}
 else wiggleSnake(150,318,8,G.t,SAVE.skin,1);
 btn('pg',140,342,64,22,G.page?'BACK':'NEXT',()=>{G.page=1-G.page;Audio_.play('click')},{col:'blue',sc:1});
 btn('back',12,342,64,22,'DONE',()=>{Audio_.play('back');go(G.from==='pause'?'pause':'title')},{col:'grey',sc:1})}
function drawConfirm(){dim(.7);panel(18,130,180,110,'#2a3560');T(G.conf.q,W/2,150,1,'#fff','c');T('THIS CANNOT BE UNDONE',W/2,164,1,'#ffb0a0','c');
 btn('no',28,196,74,28,'NO',()=>{Audio_.play('back');G.conf.no()},{col:'grey'});btn('yes',114,196,74,28,'YES',()=>{Audio_.play('click');G.conf.yes()},{col:'red'})}
function drawPause(){dim(.6);ttl('PAUSED',90);let y=140;
 btn('resume',38,y,140,28,'RESUME',()=>{Audio_.play('click');G.screen='play';G.count=Math.max(G.count,.9)},{col:'green'});y+=34;
 btn('phow',38,y,140,26,'HOW TO PLAY',()=>{G.page=0;G.from='pause';G.screen='how'},{col:'purple'});y+=32;
 btn('pset',38,y,140,26,'SETTINGS',()=>{G.from='pause';G.screen='settings'},{col:'grey'});y+=32;
 btn('quit',38,y,140,26,'QUIT ROUND',()=>{Audio_.play('back');quitRun()},{col:'red'});T('MADE BY RETROGAMINGDAD',W/2,312,1,'#fff6d0','c')}
function drawAd(){dim(.85);panel(28,140,160,100,'#18204a');T('ADVERTISEMENT',W/2,152,1,'#ffcf3a','c');T('(PLACEHOLDER OUTSIDE RUN)',W/2,166,1,'#cfe0ff','c');
 const left=Math.max(0,Math.ceil(G.ad.dur-G.ad.t));T(G.ad.kind==='interstitial'?'BACK IN '+left:'REWARD IN '+left,W/2,194,2,'#fff','c');bar(48,220,120,6,G.ad.t/G.ad.dur,'#ffcf3a')}

/* Snack Snake Picnic - game state, rounds, ads, input (touch / mouse / keyboard / gamepad), loop */
const G={screen:'title',t:0,world:null,spec:null,res:null,ad:null,focus:null,nav:false,banner:null,toastT:0,toastS:'',keyWait:null,conf:null,page:0,tab:'upg',gsel:0,lastAd:-1e9,boostSel:'none',golden:false,from:null,count:0,tipQ:[],hurry:false,buzzT:0,touch:null};
function go(s){G.screen=s;G.from=null;G.focus=null;if(s!=='play')Audio_.music(s==='map'?PARKS[G.gsel].music:'menu')}
function toast(s){G.toastS=s;G.toastT=1.8}
/* ---------- ads (RUN.world via SSAds bridge; placeholder elsewhere) ---------- */
const ADS=()=>window.SSAds||{isRunHost(){return false}};
function track(n,p){try{window.SSAnalytics&&window.SSAnalytics.recordCustomEvent(n,p||{})}catch(e){}}
async function watchRewarded(kind,cb){track('rewarded_request',{kind});const A=ADS();
 if(A.isRunHost&&A.isRunHost()){Audio_.suspend();let ok=false;try{ok=!!(await A.showRewarded({adDisplayId:kind,adDisplayName:{continue:'Keep Snacking',double_coins:'Double Coins',golden_basket:'Golden Basket'}[kind]||'Reward'}))}catch(e){ok=false}Audio_.resume();G.lastAd=G.t;SAVE.runsSinceAd=0;
  if(ok){cb();track('rewarded_done',{kind})}else toast('AD NOT AVAILABLE RIGHT NOW');return}
 G.ad={kind,t:0,dur:2,cb}}
function maybeInterstitial(next){if(SAVE.runsSinceAd>=3&&G.t-G.lastAd>=75){SAVE.runsSinceAd=0;G.lastAd=G.t;writeSave();track('interstitial',{at:'between_levels'});const A=ADS();
  if(A.isRunHost&&A.isRunHost()){Audio_.suspend();Promise.resolve(A.showInterstitial({adDisplayId:'between_levels',adDisplayName:'Between Levels'})).catch(()=>{}).then(()=>{Audio_.resume();next()});return}
  G.ad={kind:'interstitial',t:0,dur:1.5,cb:next};return}next()}
function leaveResult(next){maybeInterstitial(next)}
/* ---------- rounds ---------- */
function openLevel(id){G.spec=levelSpec(id);G.gsel=G.spec.park;G.golden=false;G.boostSel='none';go('pre')}
function openEndless(){G.spec=endlessSpec();G.golden=false;G.boostSel='none';go('pre')}
function openDaily(){G.spec=dailySpec(todayKey(),highPark());G.golden=false;G.boostSel='none';go('pre')}
function musicFor(sp){return sp.type==='feast'?'feast':PARKS[sp.park].music}
function startRun(){const sp=G.spec;const mercy=sp.mode==='level'?Math.min(3,SAVE.fails[sp.id]||0):0;
 G.world=newWorld(sp,{seed:sp.mode==='endless'?(Math.random()*1e9)|0:sp.seed+((SAVE.fails[sp.id]||0)*1009)+(G.retry=(G.retry||0)+1)*31,golden:G.golden,mercy});
 G.res=null;G.boostOn=G.boostSel!=='none'&&SAVE.boost[G.boostSel]>0?G.boostSel:null;G.golden=false;G.banner=null;G.tipQ=[];G.hurry=false;G.touch=null;
 G.count=1.6;G.screen='play';G.focus=null;G.tut=sp.mode==='level'&&sp.id===0&&!SAVE.tutorial?0:-1;
 if(sp.ants&&!SAVE.seen.ant){SAVE.seen.ant=1;G.tipQ.push('ANTS! STEER AROUND THEM')}
 if(sp.wasps&&!SAVE.seen.wasp){SAVE.seen.wasp=1;G.tipQ.push('WASPS FLY ZIGZAGS. KEEP AWAY!')}
 Audio_.music(musicFor(sp));Audio_.play('count');if(sp.type==='feast')setTimeout(()=>Audio_.play('feast'),300);track('round_start',{mode:sp.mode,id:sp.id})}
function steer(d){const w=G.world;if(!w||G.screen!=='play'||w.over)return;if(G.count>0){w.queue.length=0;turn(w,d);return}if(turn(w,d))Audio_.play('turn',.35)}
function useBooster(){const w=G.world;if(!w||!G.boostOn||G.count>0||w.over)return;const k=G.boostOn;if(SAVE.boost[k]<=0)return;SAVE.boost[k]--;writeSave();useBoost(w,k);G.boostOn=null;handleEv()}
function quitRun(){const sp=G.spec;G.world=null;go(sp.mode==='level'?'map':'title')}
function resumeAfterContinue(){if(continueRun(G.world)){G.screen='play';G.count=1.2;G.res=null;G.hurry=false;Audio_.music(musicFor(G.spec));Audio_.play('respawn');track('continue',{n:G.world.conts})}}
const TIPS={cupcake:'CUPCAKE! 3 POINTS, BUT IT GOES SOON',pie:'GOLDEN PIE! 5 POINTS + COINS',sandwich:'SANDWICH: 2 POINTS, GROWS 2'};
const cpx=(x,y)=>[x*CELL+6,FY+y*CELL+6];
function handleEv(){const w=G.world;if(!w)return;
 for(const e of w.ev){
  switch(e.e){
   case'food':if(TIPS[e.type]&&!SAVE.seen[e.type]){SAVE.seen[e.type]=1;G.tipQ.push(TIPS[e.type])}if(e.type==='pie')Audio_.play('spawn',.5);break;
   case'eat':{const[x,y]=cpx(e.x,e.y);const F=FOOD[e.type];Audio_.play(e.mult>=3?'chomp3':e.mult===2?'chomp2':'chomp',.9,1+Math.min(.3,e.streak*.02));
    if(F.gold)Audio_.play('gold',.7);else if(e.type==='cupcake')Audio_.play('cake',.7);vibrate(10);
    spawn(8,x,y,{cols:e.type==='pie'?['#ffcf3a','#fff0a0','#fff']:e.type==='cupcake'?['#ff8ac0','#fff','#4a8fe8']:['#fff','#ee3a3a','#ffcf3a'],s0:20,s1:50,l0:.2,l1:.25,sq:true,sz:2});floatText('+'+e.pts,x,y-10,F.gold?'#ffcf3a':'#fff');
    if(e.streak===4||e.streak===7){Audio_.play('streak');G.banner={s:'STREAK X'+e.mult+'!',t:1.1,c:'#ffcf3a'}}break}
   case'spoil':{const[x,y]=cpx(e.x,e.y);spawn(4,x,y,{cols:['#ffffff','#cfe0ff'],s0:10,s1:20,l0:.3,sq:true,sz:2});break}
   case'crash':{const[x,y]=cpx(e.x,e.y);Audio_.play(e.why==='sting'?'sting':'crash');if(w.hearts>0)setTimeout(()=>Audio_.play('heart',.8),250);vibrate(70);shake=5;flash=.5;flashCol=e.why==='sting'?'#ffcf3a':'#ee5a4a';
    spawn(18,x,y,{cols:['#ffcf3a','#ee5a4a','#fff',OUT],s0:30,s1:80,l0:.3,l1:.4,sq:true,sz:3});floatText(e.by==='ant'?'OUCH!':e.by==='wasp'?'STING!':e.why==='self'?'TANGLED!':'BONK!',x,y-12,'#ffb0a0');break}
   case'halved':if(e.to<e.from)G.banner={s:'CRASH! HALVED!',s2:'LENGTH '+e.from+' TO '+e.to+'   -1 HEART',t:1.8,c:'#ff9a8a',y:70};else G.banner={s:'CRASH! -1 HEART',t:1.5,c:'#ff9a8a',y:70};break;
   case'boost':Audio_.play(e.k==='slow'?'slow':'ghost');G.banner={s:e.k==='slow'?'SLOW-MO!':'GHOST MODE!',t:1.4,c:'#a8f5a0'};break;
   case'win':case'lose':break}}
 w.ev.length=0;if(w.over&&!G.res)finishRun()}
function finishRun(){const w=G.world,sp=w.sp;const stars=starsFor(w);let coins=coinsFor(w);let rec=false;
 Audio_.play(w.won||sp.mode==='endless'&&w.score>0?'win':'lose');if(w.why==='time')Audio_.play('timeup',.6);
 if(sp.mode==='level'){const old=SAVE.stars[sp.id];if(stars>old){coins+=15*(stars-old);if(old===0&&sp.id%10===9&&sp.id<29)setTimeout(()=>{toast('NEW PARK UNLOCKED!');Audio_.play('unlock')},900);SAVE.stars[sp.id]=stars}
  if(w.score>SAVE.best[sp.id]){rec=SAVE.best[sp.id]>0;SAVE.best[sp.id]=w.score}
  if(w.won){SAVE.fails[sp.id]=0;if(sp.id===0)SAVE.tutorial=true}else SAVE.fails[sp.id]=(SAVE.fails[sp.id]||0)+1}
 if(sp.mode==='endless'){const top=SAVE.endless.top;rec=!top.length||w.score>top[0].s;top.push({s:w.score,d:todayKey().slice(5)});top.sort((a,b)=>b.s-a.s);top.length=Math.min(5,top.length)}
 if(sp.mode==='daily'&&w.won){const k=todayKey();if(!(SAVE.daily.d===k&&SAVE.daily.done)){coins+=60;SAVE.daily={d:k,done:true,stars}}else SAVE.daily.stars=Math.max(SAVE.daily.stars,stars)}
 SAVE.coins+=coins;SAVE.total+=coins;SAVE.eaten+=w.eaten;SAVE.runsSinceAd++;writeSave();
 const canCont=!w.won&&(sp.mode!=='endless'&&w.conts<2||sp.mode==='endless'&&w.conts<1);
 G.res={won:w.won,why:w.why,score:w.score,stars,coins,eaten:w.eaten,golds:w.golds,len:w.body.length,rec,canCont,doubled:false,t0:G.t};
 track('round_end',{mode:sp.mode,id:sp.id,won:w.won,score:w.score,stars});
 setTimeout(()=>{if(G.res&&G.screen==='play'){G.screen='result';Audio_.music('menu')}},900)}
/* ---------- play view ---------- */
function nearestFood(w){const h=w.body[0];let best=null,bd=1e9;for(const f of w.foods){const d=Math.abs(f.x-h[0])+Math.abs(f.y-h[1]);if(d<bd){bd=d;best=f}}return best}
function playUpdate(dt){const w=G.world;if(!w)return;
 if(G.banner){G.banner.t-=dt;if(G.banner.t<=0)G.banner=null}
 if(!G.banner&&G.tipQ.length){G.banner={s:G.tipQ.shift(),t:2.2,c:'#ffffff'};Audio_.play('tip')}
 if(G.count>0){const before=Math.ceil(G.count/.5);G.count-=dt;if(G.count<=0){Audio_.play('go');G.banner={s:G.tut===0?'SWIPE OR TAP TO STEER!':'GO!',t:G.tut===0?2.6:.8,c:'#ffffff'}}else if(Math.ceil(G.count/.5)!==before)Audio_.play('count');return}
 if(w.over)return;
 // tutorial: half speed until the player has eaten 3 snacks
 if(G.tut>=0){if(w.eaten>=3&&G.tut===0){G.tut=1;G.banner={s:'YUM! EAT FAST FOR STREAKS!',t:2.4,c:'#a8f5a0'}}if(G.tut===0)w.slowT=Math.max(w.slowT,.1)}
 const sub=dt>1/30?2:1;for(let i=0;i<sub;i++)step(w,dt/sub);
 if(w.dur&&w.left<5&&!G.hurry){G.hurry=true;Audio_.play('hurry')}
 G.buzzT-=dt;if(G.buzzT<=0){const h=w.body[0];if(w.wasps.some(a=>Math.abs(a.x-h[0])+Math.abs(a.y-h[1])<=3)){Audio_.play('buzz',.4);G.buzzT=1.2}}
 handleEv()}
function drawPlay(){const w=G.world,sp=w.sp;const p=sp.mode==='endless'?Math.floor(w.t/45)%3:sp.park;
 cx.save();if(shake>0)cx.translate(Math.round((Math.random()-.5)*shake*2),Math.round((Math.random()-.5)*shake*2));
 drawBg(p,G.t,offY());drawField(p,G.t);
 for(const k of w.hedge){const[a,b]=k.split(',').map(Number);drawHedge(a,b,p)}
 for(const f of w.foods)drawFood(f,G.t,w.t);
 for(const a of w.ants)drawAnt(a,G.t);
 if(w.ghostT>0)cx.globalAlpha=.55+.25*Math.sin(G.t*12);drawSnake(w,G.t,SAVE.skin,w.inv>0&&w.freeze<=0);cx.globalAlpha=1;
 for(const a of w.wasps)drawWasp(a,G.t);
 if(w.golden){const h=w.body[0];if(Math.floor(G.t*4)%2)R(h[0]*CELL+5,FY+h[1]*CELL-3,2,2,'#ffcf3a')}
 drawParticles(0);cx.restore();
 // HUD
 panel(4,4,208,50,'#2a3560');T('SCORE',10,8,1,'#cfe0ff');T(String(w.score),10,18,2,'#fff');
 const mult=Math.min(3,1+Math.floor((w.streak-1)/3));if(w.streak>=4&&w.t-w.lastEat<4)T('X'+mult,72,18,2,'#ffcf3a');
 if(w.dur){iconClock(110,13);const left=Math.ceil(w.left);T(String(left),120,10,1,left<=5&&Math.floor(G.t*4)%2?'#ee5a4a':'#fff');bar(104,26,60,5,w.left/w.dur,left<=5?'#ee5a4a':'#4fd05a')}
 else{T('LENGTH '+w.body.length,104,10,1,'#fff')}
 for(let i=0;i<w.maxHearts;i++)iconHeart(108+i*11,40,i<w.hearts);
 btn('pause',186,10,22,22,'II',()=>{G.screen='pause';Audio_.play('pause')},{col:'grey',sc:1});
 let gl='';const g=goalOf(sp);if(sp.type==='eat'||sp.type==='feast')gl='SNACKS '+w.eaten+'/'+g;if(sp.type==='gold')gl='PIES '+w.golds+'/'+g;if(sp.type==='score')gl='GOAL '+g;if(sp.mode==='endless')gl='SNACKS '+w.eaten;
 T(gl,10,38,1,'#ffd23c');
 if(w.slowT>.2&&G.tut!==0)T('SLOW-MO '+Math.ceil(w.slowT),W/2,64,1,'#ffffff','c');if(w.ghostT>0)T('GHOST '+Math.ceil(w.ghostT),W/2,64,1,'#ffffff','c');
 if(G.boostOn)btn('boost',70,356,76,22,BOOSTERS[G.boostOn].name,()=>useBooster(),{col:'green',sc:1});
 if(G.count>0){T(String(Math.ceil(G.count/.5)),W/2,150,6,'#fff','c');const h=w.body[0],d=DIRS[w.dir];const x=h[0]*CELL+6+d[0]*14,y=FY+h[1]*CELL+6;R(x-1,y-1,3,3,'#fff')}
 if(G.banner){const b=G.banner;const sc=b.s.length*12>W-10?1:2;const by=b.y||96,bh=b.s2?36:24;panel(8,by,200,bh,'#18204a');T(b.s,W/2,by+(sc===2?5:8),sc,b.c,'c');if(b.s2)T(b.s2,W/2,by+25,1,'#cfe0ff','c')}
 if(G.tut===0&&G.count<=0){const f=nearestFood(w);if(f){const[x,y]=cpx(f.x,f.y);const b=Math.round(Math.sin(G.t*10)*2);R(x-1,y-18+b,3,7,'#fff');R(x-3,y-12+b,7,2,'#fff');R(x-2,y-10+b,5,2,'#fff')}}
 if(w.over&&!w.won&&sp.mode!=='endless')T(w.why==='time'?'TIME UP!':'OUT OF HEARTS!',W/2,180,2,'#fff','c');
 if(w.over&&w.won)T(sp.type==='feast'?'FEAST DONE!':'YUM!',W/2,180,3,'#ffcf3a','c')}
/* ---------- input ---------- */
function toLogical(e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/CSS,(e.clientY-r.top)/CSS-offY()]}
const playing=()=>G.screen==='play'&&G.world&&!G.world.over&&!G.ad;
function tapSteer(x,y){const w=G.world,h=w.body[0];const hx=h[0]*CELL+6,hy=FY+h[1]*CELL+6;const d=DIRS[w.queue.length?w.queue[w.queue.length-1]:w.dir];const dx=x-hx,dy=y-hy;
 if(d[0]!==0){if(Math.abs(dy)>=6)steer(dy<0?'up':'down')}else{if(Math.abs(dx)>=6)steer(dx<0?'left':'right')}}
function pdown(e){e.preventDefault();Audio_.init();Audio_.resume();G.nav=false;const[x,y]=toLogical(e);
 if(G.ad)return;
 if(playing()){const hb=hitAt(x,y);if(hb&&(hb.id==='pause'||hb.id==='boost')){UI.press={id:hb.id,in:true,h:hb};return}G.touch={x,y,sw:false,id:e.pointerId};return}
 const hb=hitAt(x,y);if(hb)UI.press={id:hb.id,in:true,h:hb}}
function pmove(e){const t=G.touch;if(!t||!playing())return;const[x,y]=toLogical(e);const dx=x-t.x,dy=y-t.y;if(Math.abs(dx)<9&&Math.abs(dy)<9)return;
 steer(Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down'));t.x=x;t.y=y;t.sw=true}
function pup(e){const t=G.touch;if(t){G.touch=null;if(!t.sw&&playing()){const[x,y]=toLogical(e);tapSteer(x,y)}return}
 if(!UI.press)return;const[x,y]=toLogical(e);const hb=hitAt(x,y);const p=UI.press;UI.press=null;if(hb&&hb.id===p.id&&hb.cb){if(hb.id!=='back'&&hb.id!=='pause')Audio_.play('click');hb.cb()}}
cv.addEventListener('pointerdown',pdown);addEventListener('pointermove',pmove);addEventListener('pointerup',pup);addEventListener('pointercancel',()=>{G.touch=null;UI.press=null});cv.addEventListener('contextmenu',e=>e.preventDefault());
function actionOf(code){for(const a of KACT)if(SAVE.keys[a]===code)return a;return null}
const DIRACT={up:'up',down:'down',left:'left',right:'right',up2:'up',down2:'down',left2:'left',right2:'right'};
function onKey(code){Audio_.init();Audio_.resume();G.nav=true;
 if(G.keyWait){if(code==='Escape'){G.keyWait=null;return}const a=G.keyWait,prev=SAVE.keys[a];for(const k of KACT)if(SAVE.keys[k]===code&&k!==a)SAVE.keys[k]=prev;SAVE.keys[a]=code;G.keyWait=null;writeSave();Audio_.play('rebind');return}
 const a=actionOf(code);
 if(G.ad)return;
 if(playing()){
  if(a&&DIRACT[a]){steer(DIRACT[a]);return}
  if(a==='boost'){useBooster();return}
  if(a==='pause'||code==='KeyP'||code==='Escape'){G.screen='pause';Audio_.play('pause');return}return}
 const da=a&&DIRACT[a];menuKey(da||(code==='Enter'||code==='Space'?'ok':code==='Escape'||code==='Backspace'||a==='pause'?'back':null))}
function menuKey(k){if(!k)return;const hs=UI.hits.filter(h=>h.cb||h.dis);if(!hs.length)return;let f=hs.find(h=>h.id===G.focus);
 if(k==='back'){if(G.screen==='play')return;const b=UI.hits.find(h=>h.id==='back'||h.id==='no'||h.id==='resume'||h.id==='menu');if(b&&b.cb){Audio_.play('back');b.cb()}return}
 if(k==='ok'){if(f&&f.cb){Audio_.play('click');f.cb()}else if(!f){G.focus=hs[0].id}return}
 if(!f){G.focus=hs[0].id;Audio_.play('tick',.5);return}
 const d={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[k];const fx=f.x+f.w/2,fy=f.y+f.h/2;let best=null,bs=1e9;
 for(const h of hs){if(h===f)continue;const dx=h.x+h.w/2-fx,dy=h.y+h.h/2-fy;const along=dx*d[0]+dy*d[1];if(along<=2)continue;const side=Math.abs(dx*d[1])+Math.abs(dy*d[0]);const s=along+side*2.5;if(s<bs){bs=s;best=h}}
 if(best){G.focus=best.id;Audio_.play('tick',.5)}}
addEventListener('keydown',e=>{if(e.repeat&&G.screen==='play')return;if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Tab'].includes(e.code)||G.keyWait)e.preventDefault();onKey(e.code)});
/* gamepad: d-pad / left stick steer, A ok, B back, X booster, Start pause */
const PADPREV={};let padRep=0;
function pollPad(dt){let pads=[];try{pads=navigator.getGamepads?navigator.getGamepads():[]}catch(e){}const p=pads&&Array.from(pads).find(x=>x&&x.connected);if(!p)return;
 const b=i=>!!(p.buttons[i]&&p.buttons[i].pressed);const ax=p.axes||[];
 const st={a:b(0),b:b(1),x:b(2),start:b(9),up:b(12)||ax[1]<-.55,down:b(13)||ax[1]>.55,left:b(14)||ax[0]<-.55,right:b(15)||ax[0]>.55};
 const edge=k=>st[k]&&!PADPREV[k];const any=Object.values(st).some(Boolean);if(any){G.nav=true;Audio_.init();Audio_.resume()}
 padRep-=dt;const dirs=['up','down','left','right'];let dirHit=null;for(const d of dirs)if(edge(d)){dirHit=d;padRep=.35}else if(st[d]&&padRep<=0){dirHit=d;padRep=.12}
 if(G.keyWait){Object.assign(PADPREV,st);return}
 if(playing()){for(const d of dirs)if(edge(d))steer(d);if(edge('x'))useBooster();if(edge('start')){G.screen='pause';Audio_.play('pause')}}
 else if(!G.ad){if(dirHit)menuKey(dirHit);if(edge('a'))menuKey('ok');if(edge('b'))menuKey('back');if(edge('start')&&G.screen==='pause')menuKey('back')}
 Object.assign(PADPREV,st)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(G.screen==='play'&&G.world&&!G.world.over)G.screen='pause';Audio_.suspend()}else Audio_.resume()});
/* ---------- loop ---------- */
function update(dt){G.t+=dt;stepParticles(dt);pollPad(dt);if(G.toastT>0)G.toastT-=dt;
 if(G.ad){G.ad.t+=dt;if(G.ad.t>=G.ad.dur){const a=G.ad;G.ad=null;G.lastAd=G.t;SAVE.runsSinceAd=0;writeSave();a.cb&&a.cb()}return}
 if(G.screen==='play')playUpdate(dt)}
function draw(){if(G.screen==='art')return;const oy=offY();cx.setTransform(1,0,0,1,0,0);R(0,0,W,H,'#1a3a1a');cx.setTransform(1,0,0,1,0,oy);UI.hits=[];UI.off=oy;
 switch(G.screen){case'title':drawTitle();break;case'map':drawMap();break;case'pre':drawPre();break;case'play':drawPlay();break;case'result':drawResult();break;case'shop':drawShop();break;
  case'settings':drawSettings();break;case'keys':drawKeys();break;case'how':drawHow();break;case'confirm':drawConfirm();break;case'pause':drawPlay();UI.hits=[];drawPause();break}
 if(G.screen!=='play'&&G.screen!=='title')drawParticles(0);
 if(G.nav&&G.focus){const f=UI.hits.find(h=>h.id===G.focus);if(f){const a=Math.floor(G.t*4)%2?'#ffffff':'#ffcf3a';R(f.x-3,f.y-3,f.w+6,2,a);R(f.x-3,f.y+f.h+1,f.w+6,2,a);R(f.x-3,f.y-3,2,f.h+6,a);R(f.x+f.w+1,f.y-3,2,f.h+6,a)}else G.focus=null}
 if(G.toastT>0){panel(20,300,176,20,'#18204a');T(G.toastS,W/2,306,1,'#fff','c')}
 if(flash>0){cx.globalAlpha=flash*.4;R(0,-oy,W,H,flashCol);cx.globalAlpha=1}
 if(G.ad){UI.hits=[];drawAd()}}
let last=performance.now();
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{update(dt);draw()}catch(e){console.error(e)}requestAnimationFrame(frame)}
const unlockAudio=()=>{Audio_.init();Audio_.resume()};
addEventListener('pointerup',unlockAudio,true);addEventListener('touchend',unlockAudio,true);
window.SSLifecycle={pause(){try{if(G.screen==='play'&&G.world&&!G.world.over)G.screen='pause';writeSave();Audio_.suspend()}catch(e){}},
 back(){if(G.ad)return true;const s=G.screen;if(s==='play'){G.screen='pause';Audio_.play('pause');return true}if(s==='title')return false;
  const b=UI.hits.find(h=>h.id==='back'||h.id==='no'||h.id==='resume'||h.id==='menu');if(b&&b.cb){Audio_.play('back');b.cb();return true}go('title');return true}};
async function cloudBoot(){let S=null;for(let i=0;i<48;i++){S=window.SSStorage;if(S)break;await new Promise(r=>setTimeout(r,250))}
 if(!S||!S.active)return;CLOUD.st='sync';let pend=null;try{const c=await S.cacheGet(CLOUD_KEY);if(c)pend=JSON.parse(c)}catch(e){}
 const waits=[0,2000,5000,15000,30000,60000];
 for(let a=0;a<waits.length;a++){if(waits[a])await new Promise(r=>setTimeout(r,waits[a]));
  let h=null;try{h=await S.hydrate([CLOUD_KEY])}catch(e){h=null}if(!h||!h.ok)continue;
  let cloud=null;try{if(h.values[CLOUD_KEY])cloud=JSON.parse(h.values[CLOUD_KEY])}catch(e){cloud=null}
  while(G.screen==='play'||G.screen==='pause'||G.ad)await new Promise(r=>setTimeout(r,500));
  let best=SAVE,bs=saveScore(SAVE),from='local';
  if(pend&&saveScore(pend)>bs){best=pend;bs=saveScore(pend);from='device'}
  if(cloud&&saveScore(cloud)>=bs){best=cloud;from='cloud'}
  if(from!=='local'){try{adoptSave(best);store.set(SAVE_KEY,JSON.stringify(SAVE));Audio_.apply();if(from==='cloud'&&G.screen==='title')toast('CLOUD SAVE LOADED')}catch(e){}}
  try{S.set(CLOUD_KEY,JSON.stringify(SAVE))}catch(e){}CLOUD.st='ready';try{S.enableWrites()}catch(e){}try{S.cacheRemove(CLOUD_KEY)}catch(e){}track('cloud_sync',{from});return}}
function boot(){loadSave();resize();addEventListener('resize',resize);Audio_.warm();Audio_.music('menu');requestAnimationFrame(frame);cloudBoot()}
boot();

})();
