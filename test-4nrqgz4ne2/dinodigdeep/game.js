(()=>{
/* Dino Dig Deep - base: canvas, bitmap font, text, particles, UI widgets (shared Retro Gaming Dad pixel kit) */
const cv=document.getElementById('c'),cx=cv.getContext('2d');
let H=384,CSS=1,CW=216;
/* safe-area insets (notch / home bar) in logical px: viewport-fit=cover lets the canvas run under them, so floating buttons keep clear of them */
const SAFE={t:0,r:0,b:0,l:0,el:null};
function readSafe(){if(!SAFE.el){const e=document.createElement('div');e.style.cssText='position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';document.body.appendChild(e);SAFE.el=e}
 const cs=getComputedStyle(SAFE.el);SAFE.t=parseFloat(cs.paddingTop)||0;SAFE.r=parseFloat(cs.paddingRight)||0;SAFE.b=parseFloat(cs.paddingBottom)||0;SAFE.l=parseFloat(cs.paddingLeft)||0}
const safeB=()=>Math.max(0,SAFE.b/(CSS||1)),safeR=()=>Math.max(0,SAFE.r/(CSS||1));
function resize(){const vw=innerWidth,vh=innerHeight,asp=vh/vw,full=384/216;
 H=asp>=full?clamp(Math.round(W*asp),384,470):384;
 const cw=Math.min(vw,vh*W/H),ch=cw*H/W;CSS=cw/W;CW=cw;
 cv.width=W;cv.height=H;cv.style.width=cw+'px';cv.style.height=ch+'px';cv.style.left=((vw-cw)/2)+'px';cv.style.top=((vh-ch)/2)+'px';
 const wide=vw-cw>260;document.body.classList.toggle('wide',wide);
 readSafe();cx.imageSmoothingEnabled=false;if(typeof G!=='undefined'&&G.world)G.world.viewH=H}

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
const UI={hits:[],press:null,scroll:{},lastDown:null};
const C={yellow:['#ffcf3a','#c9921f','#fff0a0'],green:['#4fd05a','#2b8f3a','#a8f5a0'],blue:['#4a8fe8','#2b5cb0','#a8d0ff'],red:['#ee5a4a','#a8352b','#ffb0a0'],orange:['#ff9a3a','#c9601f','#ffd0a0'],grey:['#7a86a8','#4a5478','#b8c2de'],pink:['#ee6ac0','#a83a8a','#ffb8ee'],dark:['#2a3560','#18204a','#4a5a90']};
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
 UI.hits.push({id,x,y,w,h,cb:dis?null:cb,dis})}
function hitAt(gx,gy){for(let i=UI.hits.length-1;i>=0;i--){const h=UI.hits[i];if(gx>=h.x&&gx<h.x+h.w&&gy>=h.y&&gy<h.y+h.h)return h}return null}
function iconBone(x,y,s){R(x-4,y-2,8,4,OUT);R(x-3,y-1,6,2,'#fff6e8');R(x-5,y-3,3,3,OUT);R(x-4,y-2,2,2,'#fff6e8');R(x-5,y,3,3,OUT);R(x-4,y,2,2,'#fff6e8');R(x+2,y-3,3,3,OUT);R(x+2,y-2,2,2,'#fff6e8');R(x+2,y,3,3,OUT);R(x+2,y,2,2,'#fff6e8')}
function iconHeart(x,y,on){const c=on?'#ff4d6a':'#3a2a4a';R(x-4,y-3,9,3,OUT);R(x-3,y-4,3,5,OUT);R(x+1,y-4,3,5,OUT);R(x-3,y-3,3,2,c);R(x+1,y-3,3,2,c);R(x-3,y-1,7,2,c);R(x-2,y+1,5,1,c);R(x-1,y+2,3,1,c);R(x-1,y+3,1,1,OUT);if(on)R(x-3,y-3,1,1,'#ffb0bd')}
const STAR_BM=['...#...','..###..','#######','.#####.','..###..','.##.##.','.#...#.'];
function drawBM(rows,x,y,col,sc){for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++)if(rows[j][i]==='#')R(x+i*sc,y+j*sc,sc,sc,col)}
function iconStar(x,y,on,s){s=Math.max(1,Math.round(s||1));const c=on?'#ffd23c':'#3a3f6a',o=on?'#a8651a':'#222644',x0=x-Math.floor(3.5*s),y0=y-Math.floor(3.5*s);
 for(const[dx,dy]of[[-1,0],[1,0],[0,-1],[0,1],[1,1],[-1,-1],[1,-1],[-1,1]])drawBM(STAR_BM,x0+dx*s,y0+dy*s,o,s);drawBM(STAR_BM,x0,y0,c,s);if(on)R(x0+3*s,y0+2*s,s,s,'#fff7c2')}
function iconLock(x,y){R(x-4,y-1,9,7,OUT);R(x-3,y,7,5,'#b8c2de');R(x-3,y-5,2,5,'#b8c2de');R(x+2,y-5,2,5,'#b8c2de');R(x-3,y-6,7,2,'#b8c2de');R(x,y+2,1,2,OUT)}
function iconRocket(x,y){R(x-2,y-6,5,10,OUT);R(x-1,y-5,3,8,'#fff');R(x-1,y-7,3,2,'#ee5a4a');R(x-4,y+1,2,4,'#ee5a4a');R(x+3,y+1,2,4,'#ee5a4a');R(x-1,y+4,3,2,'#ffb13c')}
function iconPlay(x,y){R(x-3,y-4,2,8,'#fff');R(x-1,y-3,2,6,'#fff');R(x+1,y-2,2,4,'#fff');R(x+3,y-1,1,2,'#fff')}
function bar(x,y,w,h,f,col,bg){R(x-1,y-1,w+2,h+2,OUT);R(x,y,w,h,bg||'#222a50');if(f>0)R(x,y,Math.max(1,Math.round(w*clamp(f,0,1))),h,col||'#4fd05a')}
function dim(a){cx.globalAlpha=a==null?.55:a;R(0,0,W,H,'#0a0f2a');cx.globalAlpha=1}
function ttl(s,y,col){T(s,W/2,y,3,col||'#ffd23c','c',{c:'#7a3a1a'})}
function backBtn(cb,label){btn('back',W/2-40,H-34-Math.round(safeB()),80,26,label||'BACK',()=>{Audio_.play('back');cb()},{col:'grey',sc:2})}
const offY=()=>Math.max(0,(H-384)/2);

/* Dino Dig Deep - constants, biomes, items, dinos, shop catalog, daily digs, save */
const VERSION='1.0.1';
const W=216;            // internal pixel width (216x384 x5 = 1080x1920)
const TS=12,COLS=18;    // tile size and columns (18 x 12 = 216)
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
const fmt=n=>String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g,',');

/* ---------- tiles ---------- */
const EMPTY=0,DIRT=1,ROCK=2,GRANITE=3,BEDROCK=4,GEM=5,BONE=6,BOULDER=7,LAVA=8,WATER=9,BATT=10,RELIC=11,TNTBOX=12;
const SOLID=t=>t===DIRT||t===ROCK||t===GRANITE||t===BEDROCK||t===GEM||t===BONE||t===BOULDER||t===BATT||t===RELIC||t===TNTBOX;

/* ---------- biomes (d0 = first metre of the layer) ---------- */
const BIOMES=[
 {id:'topsoil',name:'Topsoil',d0:0,hard:1,cost:1,pal:['#8a5a32','#a06a3c','#6e4426','#3a2214'],wall:'#3a2618',sky:'#7cc8ff'},
 {id:'clay',name:'Clay',d0:40,hard:1.25,cost:1.2,pal:['#b8603a','#cc7448','#94482a','#4a2216'],wall:'#432019',sky:'#7cc8ff'},
 {id:'lime',name:'Limestone',d0:90,hard:1.5,cost:1.4,pal:['#c8bc98','#ddd2ae','#a49a78','#4a4436'],wall:'#3a3628',sky:'#7cc8ff'},
 {id:'crystal',name:'Crystal Caves',d0:150,hard:1.8,cost:1.7,pal:['#5a4a8a','#6e5ca4','#44366e','#1e1638'],wall:'#1c1530',sky:'#7cc8ff'},
 {id:'magma',name:'Magma Core',d0:220,hard:2.1,cost:2,pal:['#5a2a24','#74342a','#42201a','#1a0c0a'],wall:'#200c0a',sky:'#7cc8ff'}];
function biomeAt(d){let b=0;for(let i=0;i<BIOMES.length;i++)if(d>=BIOMES[i].d0)b=i;return b}

/* ---------- loot ---------- */
const ITEMS=[ // gem kinds (aux of a GEM tile). v = coin value, lo/hi = depth band
 {id:'coin',name:'Coin Stash',v:5,lo:0,hi:9999,col:'#ffd23c'},
 {id:'amber',name:'Amber',v:8,lo:0,hi:90,col:'#ffa63a'},
 {id:'emerald',name:'Emerald',v:15,lo:25,hi:170,col:'#3ee07a'},
 {id:'sapphire',name:'Sapphire',v:25,lo:80,hi:230,col:'#3a8cff'},
 {id:'amethyst',name:'Amethyst',v:40,lo:140,hi:9999,col:'#c06aff'},
 {id:'ruby',name:'Ruby',v:60,lo:180,hi:9999,col:'#ff3a5a'},
 {id:'diamond',name:'Diamond',v:100,lo:220,hi:9999,col:'#bff6ff'}];
const itemValue=(k,d)=>k===0?5+Math.floor(d/20):ITEMS[k].v;
const DINOS=[
 {id:'raptor',name:'Raptor',bones:5,lo:5,hi:45,vis:6},
 {id:'stego',name:'Stego',bones:5,lo:30,hi:95,vis:8},
 {id:'trike',name:'Triceratops',bones:6,lo:60,hi:140,vis:10},
 {id:'ptero',name:'Pterodactyl',bones:6,lo:90,hi:165,vis:12},
 {id:'ankylo',name:'Ankylosaurus',bones:6,lo:120,hi:200,vis:14},
 {id:'bronto',name:'Brontosaurus',bones:7,lo:150,hi:230,vis:16},
 {id:'trex',name:'T-Rex',bones:7,lo:185,hi:270,vis:20},
 {id:'robo',name:'Robo-Rex',bones:8,lo:225,hi:99999,vis:30,secret:true}];
const BONE_NAMES=['SKULL','JAW','NECK','RIBS','HIP','LEG','TAIL','CLAW'];
const MUSEUM_RATE=.5;          // coins per visitor per minute
const MUSEUM_CAP_MIN=120;      // offline earnings cap (minutes)

/* ---------- shop catalog ---------- */
const PAINTS=[
 {id:'classic',name:'Classic Yellow',price:0,c:['#ffcf3a','#c9921f','#fff0a0']},
 {id:'red',name:'Fire Red',price:250,c:['#ee4a3a','#a8302b','#ffa898']},
 {id:'blue',name:'Ocean Blue',price:400,c:['#3a8ce8','#2456a8','#a8d4ff']},
 {id:'camo',name:'Jungle Camo',price:600,c:['#5a9a3a','#3a6a24','#9ad86a']},
 {id:'chrome',name:'Chrome',price:1000,c:['#c8d4e0','#7a8898','#ffffff']},
 {id:'galaxy',name:'Galaxy',price:1800,c:['#6a3ac8','#3a1a7a','#ff8af0']}];
const HATS=[
 {id:'none',name:'No Hat',price:0},
 {id:'hard',name:'Hard Hat',price:150},
 {id:'cowboy',name:'Cowboy Hat',price:300},
 {id:'prop',name:'Propeller Cap',price:500},
 {id:'party',name:'Party Hat',price:700},
 {id:'dino',name:'Dino Hood',price:1100},
 {id:'crown',name:'Gold Crown',price:2000}];
const UPGRADES=[
 {id:'drill',name:'Drill Power',desc:'LV2 rock, LV4 granite',costs:[80,200,450,900,1600],max:5},
 {id:'battery',name:'Battery',desc:'+40 battery per LV',costs:[60,160,380,800,1400],max:5},
 {id:'cargo',name:'Cargo Bay',desc:'+6 gem slots per LV',costs:[50,130,300,650,1200],max:5},
 {id:'lamp',name:'Lamp',desc:'See further in dark',costs:[70,200,480,1000],max:4},
 {id:'tnt',name:'Dynamite',desc:'+1 stick per dive',costs:[90,240,520,1000],max:4}];
const STATS=up=>({batMax:100+40*(up.battery||0),cargo:12+6*(up.cargo||0),lamp:3.2+.8*(up.lamp||0),tnt:1+(up.tnt||0),drill:up.drill||0,
 drillF:1/(1+.3*(up.drill||0)),costF:1-.06*(up.drill||0)});

/* ---------- daily digs ---------- */
const MISSIONS=[
 {id:'d60',text:'Dig down to 60 m',goal:60,type:'max',stat:'depth',reward:120},
 {id:'bone2',text:'Find 2 fossil bones today',goal:2,type:'sum',stat:'bones',reward:150},
 {id:'gem25',text:'Collect 25 gems today',goal:25,type:'sum',stat:'gems',reward:130},
 {id:'haul300',text:'Sell a 300 coin haul',goal:300,type:'max',stat:'haul',reward:150},
 {id:'tnt2',text:'Use 2 dynamite today',goal:2,type:'sum',stat:'tnt',reward:110},
 {id:'mole3',text:'Bonk 3 grumpy moles',goal:3,type:'sum',stat:'moles',reward:120},
 {id:'site2',text:'Finish 2 Dig Sites today',goal:2,type:'sum',stat:'sites',reward:160},
 {id:'dive3',text:'Make 3 dives today',goal:3,type:'sum',stat:'dives',reward:100},
 {id:'tile200',text:'Dig 200 tiles today',goal:200,type:'sum',stat:'tiles',reward:120},
 {id:'safe2',text:'Return to the surface 2 times',goal:2,type:'sum',stat:'returns',reward:120}];
function todayKey(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function missionFor(key){return MISSIONS[hashStr('ddd'+key)%MISSIONS.length]}

/* ---------- save ---------- */
const SAVE_KEY='dinoDigDeep.v1';
const store=(()=>{let mem={};try{const t='__ddd';localStorage.setItem(t,'1');localStorage.removeItem(t);return{get:k=>localStorage.getItem(k),set:(k,v)=>localStorage.setItem(k,v),del:k=>localStorage.removeItem(k)}}catch(e){return{get:k=>mem[k]||null,set:(k,v)=>{mem[k]=v},del:k=>{delete mem[k]}}}})();
function defSave(){const bones={};for(const d of DINOS)bones[d.id]=0;return{v:1,coins:0,totalCoins:0,bestDepth:0,dives:0,records:[],
 settings:{music:true,sfx:true,vib:true},own:{paint:{classic:1},hat:{none:1}},eq:{paint:'classic',hat:'none'},
 up:{drill:0,battery:0,cargo:0,lamp:0,tnt:0},stars:[],bones,museum:{t:0,bank:0},tutorial:false,daily:{d:'',prog:0,claimed:false},runsSinceAd:0}}
let SAVE=defSave();
function loadSave(){try{const r=store.get(SAVE_KEY);if(r){const o=JSON.parse(r);const d=defSave();
  SAVE=Object.assign(d,o);for(const k of['settings','own','eq','up','daily','bones','museum'])SAVE[k]=Object.assign(d[k],o[k]||{});
  for(const k of['paint','hat'])SAVE.own[k]=Object.assign({},defSave().own[k],SAVE.own[k]||{});if(!Array.isArray(SAVE.stars))SAVE.stars=[];if(!Array.isArray(SAVE.records))SAVE.records=[]}}catch(e){SAVE=defSave()}
 const k=todayKey();if(SAVE.daily.d!==k)SAVE.daily={d:k,prog:0,claimed:false}}
function writeSave(){try{store.set(SAVE_KEY,JSON.stringify(SAVE))}catch(e){}}
/* bones are a bitmask per dino */
const boneCount=m=>{let n=0;while(m){n+=m&1;m>>=1}return n};
const dinoDone=(bones,i)=>boneCount(bones[DINOS[i].id]||0)>=DINOS[i].bones;
function needDinos(bones){const r=[];for(let i=0;i<DINOS.length;i++)if(!dinoDone(bones,i))r.push(i);return r}
function museumVisitors(bones){let v=0;for(let i=0;i<DINOS.length;i++)if(dinoDone(bones,i))v+=DINOS[i].vis;return v}

/* Dino Dig Deep - 25 Dig Site levels and world generation parameters */
// type: depth (reach goal m), gems (collect goal gems within time s), fossil (dig up the golden fossil at fx,fd and bring it back to the lift),
//       coins (bring a haul worth goal coins back to the lift). start = depth of the lift. par = seconds for the 2nd star. 3rd star = no hazard hits.
const LEVELS=[
 {name:'First Dig',type:'depth',start:0,goal:15,par:15},
 {name:'Shiny Things',type:'gems',start:0,goal:8,time:90,par:30,gemX:1.8},
 {name:'Raptor Claw',type:'fossil',start:0,fx:4,fd:20,par:35},
 {name:'Mole Hill',type:'depth',start:0,goal:35,par:30,moles:2.2},
 {name:'Pocket Change',type:'coins',start:0,goal:110,par:55,gemX:1.4},
 {name:'Clay Day',type:'depth',start:40,goal:70,par:30},
 {name:'Wet Feet',type:'gems',start:40,goal:12,time:100,par:45,gemX:1.8,water:2},
 {name:'Stego Plate',type:'fossil',start:40,fx:14,fd:64,par:40},
 {name:'Boulder Alley',type:'depth',start:40,goal:80,par:35,boulders:2.5},
 {name:'Clay Cash',type:'coins',start:40,goal:180,par:60,gemX:1.4},
 {name:'Limelight',type:'depth',start:90,goal:122,par:30},
 {name:'Bat Cave',type:'gems',start:90,goal:14,time:105,par:50,gemX:1.8,caves:2.5},
 {name:'Three Horns',type:'fossil',start:90,fx:3,fd:116,par:40},
 {name:'Hot Spot',type:'depth',start:90,goal:130,par:35,lava:2.5},
 {name:'Sapphire Run',type:'coins',start:90,goal:300,par:60,gemX:1.4},
 {name:'Crystal Clear',type:'gems',start:150,goal:16,time:110,par:45,gemX:1.9},
 {name:'Wing Bone',type:'fossil',start:150,fx:15,fd:178,par:50},
 {name:'Glow Down',type:'depth',start:150,goal:188,par:35,caves:1.8},
 {name:'Echo Caves',type:'gems',start:150,goal:18,time:115,par:80,gemX:1.8,caves:2.5,boulders:1.8},
 {name:'Gem Vault',type:'coins',start:150,goal:520,par:85,gemX:1.5},
 {name:'Into the Heat',type:'depth',start:220,goal:250,par:35},
 {name:'Lava Lamp',type:'gems',start:220,goal:16,time:115,par:35,gemX:1.8,lava:1.6},
 {name:'Rex Tooth',type:'fossil',start:220,fx:2,fd:246,par:45},
 {name:'Meltdown',type:'depth',start:220,goal:258,par:40,lava:2,boulders:1.6},
 {name:'Core Legend',type:'fossil',start:220,fx:16,fd:262,par:65,caves:1.6}];
const NLEVELS=LEVELS.length;
function levelParams(n){const L=Object.assign({gemX:1,moles:1,water:1,boulders:1,lava:1,caves:1},LEVELS[n-1]);L.n=n;L.biome=biomeAt(L.start);L.seed=5000+n*271;
 L.rows=L.start+(L.type==='depth'?L.goal-L.start+30:L.type==='fossil'?L.fd-L.start+24:60);return L}
function levelGoalText(L){return L.type==='depth'?'REACH '+L.goal+' M':L.type==='gems'?'GET '+L.goal+' GEMS IN '+L.time+'S':L.type==='fossil'?'RECOVER THE GOLDEN FOSSIL':'BRING BACK '+L.goal+' COINS'}

/* generation densities by depth (per cell unless noted) */
function genParams(d,o){const b=biomeAt(d),f=o||{};
 return{b,
  rock:[.035,.06,.08,.085,.09][b],granite:[0,0,.012,.025,.035][b],
  gem:.05*(f.gemX||1)*(1+d/400),batt:.0035,tntbox:.0018,
  bone:.0068*(d>=185?1.6:1),
  lava:(d<115?0:d<220?.0035:.009+Math.min(.006,(d-220)/8000))*(f.lava||1),
  water:(d<35?0:d<150?.005:.003)*(f.water||1),
  boulder:(d<25?0:.009)*(f.boulders||1),
  cave:(d<85?0:.012)*(f.caves||1),   // chance per row to carve a cave
  mole:(d<4||d>150?0:.05)*(f.moles||1), // chance per row
  bat:.55}}                          // chance a cave gets a bat

/* Dino Dig Deep - deterministic dig simulation (pure: no DOM, testable in node) */
const PH={moveT:.13,waterT:.26,drillT:.3,moveB:.12,drillB:.55,drain:.45,chunk:20,lavaDmg:15,boulderDmg:25,moleDmg:10,batDmg:8,lavaTick:.5};
const DIRS=[[0,0],[0,-1],[0,1],[-1,0],[1,0]]; // 0 none,1 up,2 down,3 left,4 right
function newWorld(o){
 o=o||{};const level=o.level||0,L=level?levelParams(level):null;const st=STATS(o.up||{});
 const s=L?L.start:0,seed=L?L.seed:(o.seed||1);
 const w={mode:L?'level':'endless',level,L,seed,s,y0:s-1,exitAll:s===0,rowsMax:L?L.rows:1200,rows:[],aux:[],seen:[],gen:0,
  st,bat:st.batMax,batMax:st.batMax,cargo:ITEMS.map(()=>0),cargoN:0,cargoMax:L&&L.type==='gems'?Math.max(st.cargo,L.goal+12):L&&L.type==='coins'?Math.max(st.cargo,24):st.cargo,haul:0,tnt:st.tnt+(o.bonusTnt?1:0),
  bmask:Object.assign({},o.bones||{}),need:o.need||needDinos(o.bones||{}),found:[],hasRelic:false,
  robot:{x:9,y:s-1,px:9,py:s-1,act:null,face:2,stun:0,lavaT:0},
  bombs:[],moles:[],bats:[],wob:new Map(),physT:0,tick:0,t:0,state:'play',doneT:0,maxDepth:Math.max(0,s),left:false,
  timeLeft:L&&L.type==='gems'?L.time:0,revives:0,tutorial:!!o.tutorial,
  stats:{tiles:0,gems:0,bones:0,moles:0,tnt:0,hits:0,returns:0},ev:[],rnd:mulberry32(seed*7+3)};
 ensureRows(w,s+40);seeAround(w);return w}
/* ---------- grid ---------- */
function rowOf(w,y){const i=y-w.y0;if(i<0||y>w.rowsMax)return null;if(i>=w.rows.length)ensureRows(w,y+10);return w.rows[i]||null}
function tile(w,x,y){if(x<0||x>=COLS)return BEDROCK;const r=rowOf(w,y);return r?r[x]:BEDROCK}
function setT(w,x,y,t,a){const r=rowOf(w,y);if(!r)return;r[x]=t;if(a!=null)w.aux[y-w.y0][x]=a}
function auxOf(w,x,y){const i=y-w.y0;return w.aux[i]?w.aux[i][x]:0}
function seenOf(w,x,y){const i=y-w.y0;return w.seen[i]?w.seen[i][x]:0}
function ensureRows(w,y){while(w.y0+w.rows.length<=Math.min(y,w.rowsMax))genChunk(w)}
function genChunk(w){
 const c=w.gen++;
 if(c===0){const r=new Uint8Array(COLS);for(let x=0;x<COLS;x++)r[x]=w.exitAll||x===9?EMPTY:BEDROCK;w.rows.push(r);w.aux.push(new Uint8Array(COLS));w.seen.push(new Uint8Array(COLS).fill(1))}
 const yA=w.y0+w.rows.length,n=Math.min(PH.chunk,w.rowsMax-yA+1);if(n<=0)return;
 const rnd=mulberry32((hashStr('c'+w.seed+':'+yA)>>>0)+11);const T=[],A=[];
 for(let j=0;j<n;j++){T.push(new Uint8Array(COLS).fill(DIRT));A.push(new Uint8Array(COLS))}
 const f=w.L||{};const get=(x,j)=>j>=0&&j<n&&x>=0&&x<COLS?T[j][x]:-1;
 const near=(x,j,r)=>{const sx=x-9,sy=yA+j-w.s;return Math.abs(sx)<=r&&sy>=0&&sy<=r+1&&true};
 for(let j=0;j<n;j++){const d=yA+j,p=genParams(d,f),row=T[j];
  for(let x=0;x<COLS;x++){const nb=(get(x,j-1)===ROCK||get(x-1,j)===ROCK)?5:1;
   if(rnd()<p.rock*nb)row[x]=ROCK;else if(rnd()<p.granite*((get(x,j-1)===GRANITE||get(x-1,j)===GRANITE)?5:1))row[x]=GRANITE}
  if(rnd()<p.cave){let cx=2+Math.floor(rnd()*14),cj=j,cells=8+Math.floor(rnd()*12),cl=[];
   for(let k=0;k<cells;k++){if(get(cx,cj)>=0){T[cj][cx]=EMPTY;cl.push([cx,cj])}const m=Math.floor(rnd()*4);cx=clamp(cx+(m===0?1:m===1?-1:0),1,16);cj=clamp(cj+(m===2?1:m===3&&rnd()<.4?-1:0),0,n-1)}
   if(cl.length&&rnd()<p.bat&&d>=85){const q=cl[Math.floor(rnd()*cl.length)];w.bats.push({x:q[0],y:yA+q[1],mt:rnd(),cd:0})}}}
 // fluid pockets and boulders
 for(let j=0;j<n;j++){const d=yA+j,p=genParams(d,f);
  for(let x=0;x<COLS;x++){if(T[j][x]!==DIRT)continue;
   if(rnd()<p.water||rnd()<p.lava){const fl=rnd()<p.water/(p.water+p.lava+1e-9)?WATER:LAVA;let cx=x,cj=j;const k=3+Math.floor(rnd()*4);
    for(let q=0;q<k;q++){if(get(cx,cj)===DIRT)T[cj][cx]=fl;if(rnd()<.6)cx=clamp(cx+(rnd()<.5?1:-1),0,COLS-1);else cj=Math.min(n-1,cj+1)}}
   else if(rnd()<p.boulder&&j<n-1&&(T[j+1][x]===DIRT||T[j+1][x]===ROCK))T[j][x]=BOULDER}}
 // loot
 for(let j=0;j<n;j++){const d=yA+j,p=genParams(d,f);
  const gk=[];ITEMS.forEach((it,k)=>{if(d>=it.lo&&d<=it.hi)gk.push(k)});
  const bd=w.need.filter(i=>d>=DINOS[i].lo&&d<=DINOS[i].hi);
  for(let x=0;x<COLS;x++){if(T[j][x]!==DIRT)continue;const r=rnd();
   if(r<p.gem){let k=gk.length>1&&rnd()<.75?gk[1+Math.floor(rnd()*(gk.length-1))]:0;T[j][x]=GEM;A[j][x]=k}
   else if(r<p.gem+p.bone&&bd.length&&w.mode==='endless'){T[j][x]=BONE;A[j][x]=bd[Math.floor(rnd()*bd.length)]}
   else if(r<p.gem+p.bone+p.batt)T[j][x]=BATT;
   else if(r<p.gem+p.bone+p.batt+p.tntbox)T[j][x]=TNTBOX}
  if(rnd()<p.mole){const x=Math.floor(rnd()*COLS);if(T[j][x]===DIRT&&!near(x,j,3))w.moles.push({x,y:d,dir:rnd()<.5?1:-1,mt:rnd()*.5,stun:0,cd:0})}}
 // keep the lift area safe
 for(let j=0;j<n;j++){const d=yA+j;if(d-w.s>4)break;for(let x=6;x<=12;x++){const t=T[j][x];if(t===LAVA||t===WATER||t===BOULDER)T[j][x]=DIRT;if(d-w.s<2&&(t===ROCK||t===GRANITE))T[j][x]=DIRT}}
 if(w.tutorial&&c===0){const put=(x,dd,t,a)=>{const j=dd-yA;if(j>=0&&j<n){T[j][x]=t;A[j][x]=a||0}};
  for(let j=0;j<n;j++)for(let x=0;x<COLS;x++){const t=T[j][x];if(t===LAVA||t===WATER||t===BOULDER||t===ROCK||t===GRANITE)T[j][x]=DIRT}
  w.moles=w.moles.filter(m=>m.y>yA+n);put(9,2,GEM,1);put(10,4,GEM,0);put(9,6,GEM,1);put(8,9,w.need.includes(0)?BONE:GEM,w.need.includes(0)?0:1);put(10,12,BATT)}
 if(w.L&&w.L.type==='fossil'){const j=w.L.fd-yA;if(j>=0&&j<n){for(let dj=-1;dj<=1;dj++)for(let dx=-1;dx<=1;dx++){const x=w.L.fx+dx,jj=j+dj;if(x>=0&&x<COLS&&jj>=0&&jj<n){const t=T[jj][x];if(t===LAVA||t===WATER||t===BOULDER)T[jj][x]=DIRT}}T[j][w.L.fx]=RELIC}}
 for(let j=0;j<n;j++){if(yA+j===w.rowsMax)T[j].fill(BEDROCK);w.rows.push(T[j]);w.aux.push(A[j]);w.seen.push(new Uint8Array(COLS))}}
/* ---------- helpers ---------- */
const depthOf=w=>Math.max(0,w.robot.y);
function seeAround(w){const r=w.robot,R=w.st.lamp;for(let dy=-Math.ceil(R);dy<=Math.ceil(R);dy++){const y=r.y+dy;const i=y-w.y0;if(i<0)continue;rowOf(w,y);const s=w.seen[i];if(!s)continue;for(let dx=-Math.ceil(R);dx<=Math.ceil(R);dx++){const x=r.x+dx;if(x>=0&&x<COLS&&dx*dx+dy*dy<=R*R)s[x]=1}}}
function moleAt(w,x,y){for(const m of w.moles)if(m.x===x&&m.y===y)return m;return null}
function batAt(w,x,y){for(const b of w.bats)if(b.x===x&&b.y===y)return b;return null}
function isExit(w,x,y){return y===w.y0&&(w.exitAll||x===9)}
// cost of entering a tile: {t seconds, b battery} or null if blocked (used by the robot and by the test bots)
function tileCost(w,x,y,t){if(t==null)t=tile(w,x,y);const st=w.st,B=BIOMES[biomeAt(Math.max(0,y))];
 if(isExit(w,x,y))return{t:PH.moveT,b:PH.moveB};
 switch(t){case EMPTY:return{t:PH.moveT,b:PH.moveB};case WATER:return{t:PH.waterT,b:PH.moveB*2};case LAVA:return{t:PH.moveT,b:PH.moveB+PH.lavaDmg,lava:1};
  case DIRT:case GEM:case BONE:case BATT:case RELIC:case TNTBOX:return{t:PH.drillT*B.hard*st.drillF,b:PH.drillB*B.cost*st.costF};
  case ROCK:return st.drill>=2?{t:PH.drillT*B.hard*st.drillF*2.6,b:PH.drillB*B.cost*st.costF*1.8}:null;
  case GRANITE:return st.drill>=4?{t:PH.drillT*B.hard*st.drillF*3.2,b:PH.drillB*B.cost*st.costF*2.2}:null;
  case BOULDER:return st.drill>=3?{t:PH.drillT*B.hard*st.drillF*2.5,b:PH.drillB*B.cost*st.costF*1.6}:null;
  default:return null}}
function hurt(w,dmg,k,stun){w.bat=Math.max(0,w.bat-dmg);w.stats.hits++;w.robot.stun=Math.max(w.robot.stun,stun||0);w.ev.push({t:'hurt',k,x:w.robot.x,y:w.robot.y,dmg})}
function collect(w,x,y,t){const d=Math.max(0,y);
 if(t===GEM){const k=auxOf(w,x,y);if(w.cargoN<w.cargoMax){w.cargo[k]++;w.cargoN++;const v=itemValue(k,d);w.haul+=v;if(k>0)w.stats.gems++;w.ev.push({t:'gem',k,v,x,y})}else w.ev.push({t:'full',x,y})}
 else if(t===BONE){const di=auxOf(w,x,y),D=DINOS[di];const m=w.bmask[D.id]||0;let p=-1;for(let i=0;i<D.bones;i++)if(!(m&(1<<i))){p=i;break}
  if(p<0){w.haul+=30;w.ev.push({t:'gem',k:0,v:30,x,y});return}
  w.bmask[D.id]=m|(1<<p);w.found.push({d:di,p});w.stats.bones++;const done=boneCount(w.bmask[D.id])>=D.bones;w.ev.push({t:'bone',d:di,p,x,y,done})}
 else if(t===BATT){w.bat=Math.min(w.batMax,w.bat+30);w.ev.push({t:'batt',x,y})}
 else if(t===TNTBOX){w.tnt++;w.ev.push({t:'tntpick',x,y})}
 else if(t===RELIC){w.hasRelic=true;w.ev.push({t:'relic',x,y})}}
/* ---------- step ---------- */
function step(w,inp,dt){
 if(w.state==='complete'){w.doneT+=dt;return}
 if(w.state!=='play')return;
 w.t+=dt;const r=w.robot;
 if(w.timeLeft>0){w.timeLeft-=dt;if(w.timeLeft<=0){w.timeLeft=0;w.state='fail';w.failWhy='time';w.ev.push({t:'timeup'});return}}
 if(r.y>w.y0)w.bat-=PH.drain*dt;
 if(r.stun>0)r.stun-=dt;
 // dynamite
 if(inp.tnt&&w.tnt>0&&!w.bombs.length&&r.y>w.y0){w.tnt--;w.stats.tnt++;w.bombs.push({x:r.x,y:r.y,t:1.2});w.ev.push({t:'fuse',x:r.x,y:r.y})}
 for(let i=w.bombs.length-1;i>=0;i--){const b=w.bombs[i];b.t-=dt;if(b.t<=0){w.bombs.splice(i,1);explode(w,b.x,b.y)}}
 // robot action
 if(r.act){const a=r.act;a.t+=dt;const k=Math.min(1,a.t/a.dur);
  if(a.k==='bump'){const s=Math.sin(k*Math.PI)*.18;r.px=r.x+a.dx*s;r.py=r.y+a.dy*s}
  else{const m=a.k==='drill'?clamp((k-.55)/.45,0,1):k;r.px=r.x+(a.tx-r.x)*m;r.py=r.y+(a.ty-r.y)*m;if(a.k==='drill'&&!a.sp&&k>.2){a.sp=1;w.ev.push({t:'digging',x:a.tx,y:a.ty,tt:a.tt})}}
  if(a.t>=a.dur){r.act=null;finishAct(w,a)}}
 if(!r.act&&r.stun<=0&&w.state==='play'){const dir=inp.dir||inp.once||0;if(dir){inp.once=0;startAct(w,dir)}}
 if(!r.act){r.px=r.x;r.py=r.y}
 // standing in lava
 if(tile(w,r.x,r.y)===LAVA){r.lavaT-=dt;if(r.lavaT<=0){r.lavaT=PH.lavaTick;hurt(w,5,'lava',.1)}}else r.lavaT=0;
 // world
 w.physT+=dt;while(w.physT>=.1){w.physT-=.1;physTick(w)}
 stepCritters(w,dt);
 if(r.y>w.y0)w.left=true;
 if(w.bat<=0&&w.state==='play'){w.bat=0;w.state='out';w.ev.push({t:'empty'})}
 checkGoal(w)}
function startAct(w,dir){const r=w.robot,[dx,dy]=DIRS[dir];r.face=dir;const tx=r.x+dx,ty=r.y+dy;
 if(tx<0||tx>=COLS){r.act={k:'bump',dx,dy,t:0,dur:.2};return}
 const m=moleAt(w,tx,ty);if(m){if(m.stun<=0){m.stun=4;m.dir=dx>0?1:dx<0?-1:-m.dir;w.stats.moles++;w.haul+=3;w.ev.push({t:'bonk',x:tx,y:ty})}r.act={k:'bump',dx,dy,t:0,dur:.25};return}
 const b=batAt(w,tx,ty);if(b){b.cd=2;const fx=b.x+dx,fy=b.y+dy;if(tile(w,fx,fy)===EMPTY&&!batAt(w,fx,fy)){b.x=fx;b.y=fy}w.ev.push({t:'swat',x:tx,y:ty});r.act={k:'bump',dx,dy,t:0,dur:.25};return}
 const t=tile(w,tx,ty);const c=tileCost(w,tx,ty,t);
 if(!c){r.act={k:'bump',dx,dy,t:0,dur:.25};w.ev.push({t:'clink',x:tx,y:ty,tt:t});return}
 const drill=SOLID(t);w.bat-=c.b-(c.lava?PH.lavaDmg:0);
 r.act={k:drill?'drill':'move',tx,ty,tt:t,t:0,dur:c.t,dx,dy,fx:r.x,fy:r.y}}
function finishAct(w,a){const r=w.robot;if(a.k==='bump')return;
 const t=tile(w,a.tx,a.ty);
 if(a.k==='drill'){if(!SOLID(t)){/* changed meanwhile */}else{setT(w,a.tx,a.ty,EMPTY);w.stats.tiles++;collect(w,a.tx,a.ty,t);w.ev.push({t:'dug',x:a.tx,y:a.ty,tt:t})}}
 else if(SOLID(t)){return}
 r.x=a.tx;r.y=a.ty;r.px=r.x;r.py=r.y;
 if(r.y>w.maxDepth)w.maxDepth=r.y;
 seeAround(w);ensureRows(w,r.y+40);
 if(tile(w,r.x,r.y)===LAVA){hurt(w,PH.lavaDmg,'lava',.3);r.lavaT=PH.lavaTick;const ok=!SOLID(tile(w,a.fx,a.fy));if(ok){r.x=a.fx;r.y=a.fy;r.px=r.x;r.py=r.y}}
 if(isExit(w,r.x,r.y)&&w.left){w.stats.returns++;
  if(w.mode==='endless'){w.state='surface';w.ev.push({t:'surface'})}
  else{const L=w.L;if((L.type==='fossil'&&w.hasRelic)||(L.type==='coins'&&w.haul>=L.goal)){w.state='complete';w.ev.push({t:'complete'})}else w.ev.push({t:'notyet'})}}}
function checkGoal(w){if(w.mode!=='level'||w.state!=='play')return;const L=w.L;
 if(L.type==='depth'&&w.robot.y>=L.goal&&!w.robot.act){w.state='complete';w.ev.push({t:'complete'})}
 else if(L.type==='gems'&&w.stats.gems>=L.goal){w.state='complete';w.ev.push({t:'complete'})}}
function explode(w,bx,by){w.ev.push({t:'boom',x:bx,y:by});
 for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){if(dx*dx+dy*dy>5)continue;const x=bx+dx,y=by+dy;if(x<0||x>=COLS||y<=w.y0)continue;const t=tile(w,x,y);
  if(t===DIRT||t===ROCK||t===GRANITE||t===BOULDER){setT(w,x,y,EMPTY);w.stats.tiles++}
  else if(t===GEM||t===BONE||t===BATT||t===TNTBOX||t===RELIC){setT(w,x,y,EMPTY);w.stats.tiles++;collect(w,x,y,t)}
  else if(t===LAVA||t===WATER){if(Math.abs(dx)+Math.abs(dy)<=1)setT(w,x,y,EMPTY)}}
 for(const m of w.moles)if(Math.abs(m.x-bx)<=2&&Math.abs(m.y-by)<=2){m.stun=5}
 for(let i=w.bats.length-1;i>=0;i--){const b=w.bats[i];if(Math.abs(b.x-bx)<=2&&Math.abs(b.y-by)<=2){w.bats.splice(i,1);w.ev.push({t:'batdown',x:b.x,y:b.y})}}
 for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const x=bx+dx,y=by+dy;if(x>=0&&x<COLS&&y>w.y0){const i=y-w.y0;if(w.seen[i])w.seen[i][x]=1}}}
function physTick(w){
 w.tick++;const r=w.robot,y1=Math.min(r.y+30,w.y0+w.rows.length-1),yA=Math.max(w.y0+1,r.y-30);const moved=new Set();const lavaTurn=w.tick%6===0;
 for(let y=y1;y>=yA;y--){const row=rowOf(w,y);if(!row)continue;
  for(let x=0;x<COLS;x++){const t=row[x],id=y*COLS+x;if(moved.has(id))continue;
   if(t===BOULDER){const bt=tile(w,x,y+1);const robotBelow=r.x===x&&r.y===y+1;
    if(bt===EMPTY||bt===WATER||robotBelow){let wb=w.wob.get(id);if(wb===undefined){wb=.7;w.wob.set(id,wb);w.ev.push({t:'wobble',x,y});continue}
     wb-=.1;w.wob.set(id,wb);if(wb>0)continue;w.wob.delete(id);
     if(robotBelow){setT(w,x,y,EMPTY);hurt(w,PH.boulderDmg,'boulder',.8);w.ev.push({t:'crush',x,y:y+1});continue}
     setT(w,x,y,bt===WATER?WATER:EMPTY);setT(w,x,y+1,BOULDER);w.wob.set((y+1)*COLS+x,0);moved.add((y+1)*COLS+x)}
    else if(w.wob.has(id)){if(w.wob.get(id)<=0)w.ev.push({t:'thud',x,y});w.wob.delete(id)}}
   else if(t===WATER||(t===LAVA&&lavaTurn)){const other=t===WATER?LAVA:WATER;const bt=tile(w,x,y+1);
    if(bt===EMPTY){setT(w,x,y,EMPTY);setT(w,x,y+1,t);moved.add((y+1)*COLS+x);continue}
    if(bt===other){setT(w,x,y,EMPTY);setT(w,x,y+1,ROCK);w.ev.push({t:'steam',x,y:y+1});continue}
    const sd=w.rnd()<.5?1:-1;for(const dx of[sd,-sd]){const nx=x+dx;const nt=tile(w,nx,y);
     if(nt===other){setT(w,x,y,EMPTY);setT(w,nx,y,ROCK);w.ev.push({t:'steam',x:nx,y});break}
     if(nt===EMPTY&&(tile(w,nx,y+1)===EMPTY||w.rnd()<.3)){setT(w,x,y,EMPTY);setT(w,nx,y,t);moved.add(y*COLS+nx);break}}}}}}
function stepCritters(w,dt){const r=w.robot;
 for(const m of w.moles){if(Math.abs(m.y-r.y)>25)continue;if(m.cd>0)m.cd-=dt;if(m.stun>0){m.stun-=dt;continue}
  m.mt-=dt;if(m.mt>0)continue;m.mt=.55;const nx=m.x+m.dir;
  if(nx===r.x&&m.y===r.y){if(m.cd<=0){hurt(w,PH.moleDmg,'mole',.3);m.cd=1.5;w.ev.push({t:'bite',x:nx,y:m.y})}m.dir=-m.dir;continue}
  const t=tile(w,nx,m.y);if(nx<0||nx>=COLS||(t!==DIRT&&t!==EMPTY)||moleAt(w,nx,m.y)){m.dir=-m.dir;continue}
  if(t===DIRT)setT(w,nx,m.y,EMPTY);m.x=nx}
 for(const b of w.bats){if(Math.abs(b.y-r.y)>25)continue;if(b.cd>0)b.cd-=dt;b.mt-=dt;if(b.mt>0)continue;b.mt=.34;
  const opts=[];for(let d=1;d<=4;d++){const nx=b.x+DIRS[d][0],ny=b.y+DIRS[d][1];const t=tile(w,nx,ny);if((t===EMPTY||(nx===r.x&&ny===r.y))&&!batAt(w,nx,ny))opts.push([nx,ny])}
  if(!opts.length)continue;const dist=(p)=>Math.abs(p[0]-r.x)+Math.abs(p[1]-r.y);const near=Math.abs(b.x-r.x)+Math.abs(b.y-r.y)<=6;
  let p;if(near&&b.cd<=0){opts.sort((a,c)=>dist(a)-dist(c));p=opts[0]}else if(b.cd>0){opts.sort((a,c)=>dist(c)-dist(a));p=opts[0]}else p=opts[Math.floor(w.rnd()*opts.length)];
  if(p[0]===r.x&&p[1]===r.y){if(b.cd<=0){hurt(w,PH.batDmg,'bat',.2);b.cd=2.2;w.ev.push({t:'batbite',x:p[0],y:p[1]})}continue}
  b.x=p[0];b.y=p[1]}}
function revive(w){w.bat=Math.max(40,w.batMax*.5);w.state='play';w.revives++;w.robot.stun=0;w.ev.push({t:'revive'})}
// end-of-dive summary. auto-return (battery out in endless) keeps bones but loses 30% of the gems and coins
function finishInfo(w){const L=w.L;const auto=w.mode==='endless'&&w.state!=='surface';const keep=auto?.7:1;
 const haul=Math.floor(w.haul*keep);const win=w.state==='complete';
 const info={haul,lost:w.haul-haul,auto,depth:w.maxDepth,bones:w.found.slice(),win,time:w.t,hits:w.stats.hits};
 if(L){info.goal=win;info.par=win&&w.t<=L.par;info.clean=win&&w.stats.hits===0;info.stars=win?1+(info.par?1:0)+(info.clean?1:0):0}
 return info}

/* Dino Dig Deep - runtime chiptune (one loop per layer + museum) + SFX. DSP is pure JS (Float32 buffers, also exported to WAV by node tools);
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
const TRACKS={
 menu:{name:'Museum Stroll',bpm:96,root:60,scale:SCALES.major,progs:[[0,3,4,0],[0,5,3,4],[3,4,2,5],[0,3,4,4]],swing:.22,duty:.5,drum:3,seed:1011,padWave:'sin',padV:.08,padVib:.01,padUp:12,arpWave:'tri',arpV:.04,leadV:.13,vib:.016,bassSet:[5,4,5],bassV:.2,echo:.24,echoG:.22},
 topsoil:{name:'Topsoil Trot',bpm:124,root:62,scale:SCALES.major,progs:[[0,4,5,3],[0,3,4,4],[5,3,0,4],[0,4,3,4]],swing:.1,duty:.25,drum:1,seed:2022,bassSet:[0,5,0],bassV:.22,leadV:.14,vib:.01,arpV:.04},
 clay:{name:'Clay Shuffle',bpm:112,root:57,scale:SCALES.mixo,progs:[[0,6,3,0],[0,3,6,4],[3,3,0,4],[0,6,3,4]],swing:.3,duty:.5,drum:3,seed:3033,bassSet:[4,6,4],bassV:.23,leadV:.13,vib:.02,arpV:.035,arpWave:'tri'},
 lime:{name:'Limestone Echoes',bpm:104,root:55,scale:SCALES.dorian,progs:[[0,3,0,4],[0,6,3,4],[5,3,0,4],[0,3,6,4]],duty:.125,drum:2,seed:4044,leadWave:'tri',leadV:.15,vib:.02,echo:.3,echoG:.4,padV:.07,padWave:'sin',arpV:.045,bassSet:[3,1,3],span:14},
 crystal:{name:'Crystal Caverns',bpm:100,root:64,scale:SCALES.lydian,progs:[[0,1,4,0],[0,5,1,4],[3,1,0,4],[0,1,5,4]],duty:.25,drum:2,seed:5055,leadWave:'sin',leadV:.16,vib:.025,echo:.34,echoG:.45,padV:.08,padWave:'sin',padUp:12,arpV:.05,arpOct:24,arpWave:'pulse',bassSet:[1,3,1]},
 magma:{name:'Magma Stomp',bpm:138,root:52,scale:SCALES.phryg,progs:[[0,1,0,6],[0,5,1,0],[3,1,0,6],[0,1,6,6]],swing:.05,duty:.25,drum:1,seed:6066,leadWave:'saw',leadV:.1,vib:.012,bassSet:[2,6,2],bassV:.25,arpV:.04,echo:.18,echoG:.25}};
for(const k in TRACKS){TRACKS[k].plan=planFor(k);TRACKS[k].bars=36}
function renderTrack(name){const sp=TRACKS[name];const g=composeGen(sp,sp.seed);let r;do{r=g.next()}while(!r.done);return r.value}
function trackSeconds(name){const sp=TRACKS[name];return sp.bars*4*60/sp.bpm}

/* ---------- sound effects ---------- */
const SFXD={
 dig:(b)=>{nz(b,0,.09,.45,{dec:.03,lp:.35});nz(b,.04,.06,.25,{dec:.02,lp:.5,seed:9});vb(b,0,.05,140,.3,'sin',{f1:80,r:.02})},
 dighard:(b)=>{nz(b,0,.12,.4,{dec:.04,lp:.8});vb(b,0,.08,900,.18,'pulse',{duty:.25,f1:600,r:.02});vb(b,.05,.06,1200,.12,'pulse',{duty:.125,r:.02})},
 clink:(b)=>{vb(b,0,.12,1800,.3,'pulse',{duty:.125,r:.08,sus:.3,dec:.05});vb(b,0,.15,2600,.15,'sin',{r:.1,sus:.2,dec:.05});nz(b,0,.03,.2,{hp:1,dec:.01})},
 gem:(b)=>{[1568,2093,2637,3136].forEach((f,i)=>vb(b,i*.045,.14,f,.22,'pulse',{duty:.125,r:.1,sus:.4,dec:.08}))},
 coin:(b)=>{vb(b,0,.06,1318,.28,'pulse',{duty:.25,r:.02});vb(b,.06,.22,1760,.28,'pulse',{duty:.25,r:.14,sus:.4,dec:.1})},
 bone:(b)=>{vb(b,0,.08,392,.3,'tri',{r:.03});vb(b,.08,.08,523,.3,'tri',{r:.03});vb(b,.16,.25,784,.3,'tri',{r:.15})},
 fanfare:(b)=>{const n=[523,659,784,1047,0,784,1047,1319];const t=[0,.12,.24,.36,.5,.6,.72,.86];n.forEach((f,i)=>{if(!f)return;vb(b,t[i],i===7?.6:.12,f,.28,'pulse',{duty:.25,r:.08,vib:i===7?.02:0});vb(b,t[i],i===7?.6:.12,f/2,.18,'tri',{r:.08})})},
 batt:(b)=>{[440,554,659,880].forEach((f,i)=>vb(b,i*.06,.12,f,.25,'tri',{r:.06}));vb(b,.24,.3,1760,.12,'sin',{r:.2,sus:.3,dec:.1})},
 tntpick:(b)=>{vb(b,0,.08,600,.25,'pulse',{duty:.5,r:.02});vb(b,.08,.12,900,.25,'pulse',{duty:.5,r:.06})},
 fuse:(b)=>{nz(b,0,1.1,.22,{dec:2,hp:1});for(let i=0;i<8;i++)nz(b,i*.13,.03,.25,{hp:1,dec:.01,seed:i*31})},
 boom:(b)=>{nz(b,0,1.1,.9,{dec:.35,lp:.12,sweep:-.08});kick(b,0,.9);nz(b,0,.3,.4,{dec:.08,lp:.6})},
 lava:(b)=>{nz(b,0,.6,.4,{dec:.25,hp:1});vb(b,0,.4,180,.25,'saw',{f1:90,r:.1,vib:.1,vibf:18})},
 splash:(b)=>{nz(b,0,.35,.4,{dec:.12,lp:.5,sweep:.3});vb(b,.02,.12,600,.15,'sin',{f1:1200,r:.05})},
 rumble:(b)=>{nz(b,0,.7,.45,{dec:.5,lp:.06});vb(b,0,.7,55,.35,'sin',{vib:.15,vibf:11,r:.1})},
 crash:(b)=>{nz(b,0,.6,.8,{dec:.18,lp:.25});kick(b,0,.8);nz(b,.05,.25,.4,{dec:.06,lp:.8,seed:5})},
 thud:(b)=>{kick(b,0,.6);nz(b,0,.15,.3,{dec:.05,lp:.2})},
 squeak:(b)=>{vb(b,0,.12,1400,.25,'pulse',{duty:.25,f1:1900,r:.03});vb(b,.12,.12,1700,.22,'pulse',{duty:.25,f1:1200,r:.04})},
 bonk:(b)=>{vb(b,0,.14,520,.4,'sin',{f1:180,r:.04});vb(b,.02,.08,1600,.12,'pulse',{duty:.25,r:.03})},
 bat:(b)=>{for(let i=0;i<3;i++)vb(b,i*.07,.06,2400+i*300,.15,'pulse',{duty:.125,f1:3200,r:.02})},
 hurt:(b)=>{vb(b,0,.18,330,.4,'saw',{f1:110,r:.04});nz(b,0,.1,.3,{dec:.04,lp:.6})},
 low:(b)=>{vb(b,0,.1,880,.25,'pulse',{duty:.5,r:.02});vb(b,.16,.1,880,.25,'pulse',{duty:.5,r:.02})},
 empty:(b)=>{[660,520,390,260].forEach((f,i)=>vb(b,i*.14,.16,f,.3,'pulse',{duty:.5,r:.05}));vb(b,.56,.5,130,.3,'tri',{f1:65,r:.2})},
 surface:(b)=>{vb(b,0,.5,1047,.25,'sin',{r:.4,sus:.3,dec:.2});vb(b,.18,.6,1319,.25,'sin',{r:.45,sus:.3,dec:.2})},
 sell:(b)=>{nz(b,0,.05,.3,{hp:1,dec:.02});vb(b,.04,.06,2093,.25,'pulse',{duty:.25,r:.02});vb(b,.1,.5,2637,.25,'sin',{r:.4,sus:.2,dec:.15});[1047,1319,1568].forEach((f,i)=>vb(b,.18+i*.05,.1,f,.2,'pulse',{duty:.25,r:.06}))},
 museum:(b)=>{nz(b,0,1.1,.3,{dec:.6,lp:.5});[523,659,784,1047].forEach((f,i)=>vb(b,.1+i*.1,.3,f,.22,'tri',{r:.2}))},
 layer:(b)=>{[392,523,659,784,1047].forEach((f,i)=>vb(b,i*.07,.14,f,.24,'pulse',{duty:.25,r:.08}))},
 full:(b)=>{vb(b,0,.1,300,.35,'pulse',{duty:.5,r:.02});vb(b,.12,.14,240,.35,'pulse',{duty:.5,r:.04})},
 steam:(b)=>{nz(b,0,.5,.35,{dec:.2,hp:1})},
 click:(b)=>{vb(b,0,.04,660,.3,'pulse',{duty:.5,r:.01})},
 back:(b)=>{vb(b,0,.05,420,.3,'pulse',{duty:.5,r:.015})},
 buy:(b)=>{nz(b,0,.06,.3,{hp:1,dec:.02});[523,659,784,1047].forEach((f,i)=>vb(b,.03+i*.07,.14,f,.3,'pulse',{duty:.25,r:.08}));vb(b,.33,.4,2093,.2,'sin',{r:.3,sus:.2,dec:.1})},
 star:(b)=>{[659,784,988,1319,1568].forEach((f,i)=>vb(b,i*.09,.2,f,.3,'pulse',{duty:.125,r:.1,sus:.5,dec:.15}))},
 win:(b)=>{const n=[523,659,784,1047,784,1047,1319];const t=[0,.11,.22,.33,.5,.61,.75];n.forEach((f,i)=>{vb(b,t[i],i===6?.5:.14,f,.3,'pulse',{duty:.25,r:.08});vb(b,t[i],i===6?.5:.14,f/2,.2,'tri',{r:.08})})},
 lose:(b)=>{[392,370,349,330].forEach((f,i)=>vb(b,i*.22,i===3?.6:.2,f,.3,'pulse',{duty:.5,r:.08,vib:i===3?.02:0,vibf:6}))},
 jingle:(b)=>{[659,659,784,988,988,1319].forEach((f,i)=>vb(b,i*.09,.12,f,.3,'pulse',{duty:.25,r:.06}))},
 pause:(b)=>{vb(b,0,.08,500,.3,'pulse',{duty:.5,f1:350,r:.02})},
 revive:(b)=>{[523,784,1047,1568].forEach((f,i)=>vb(b,i*.06,.14,f,.26,'tri',{r:.08}))},
 nope:(b)=>{vb(b,0,.07,120,.45,'pulse',{duty:.5,r:.01});vb(b,.1,.1,95,.45,'pulse',{duty:.5,r:.02})}};
const SFX_LEN={dig:.2,dighard:.25,clink:.3,gem:.4,coin:.4,bone:.5,fanfare:1.6,batt:.6,tntpick:.3,fuse:1.2,boom:1.3,lava:.7,splash:.45,rumble:.8,crash:.8,thud:.3,squeak:.3,bonk:.25,bat:.3,hurt:.3,low:.35,empty:1.2,surface:1,sell:.8,museum:1.3,layer:.6,full:.35,steam:.6,click:.2,back:.2,buy:.9,star:.9,win:1.5,lose:1.2,jingle:.8,pause:.2,revive:.5,nope:.4};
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
 want_(n){if(this.tracks[n]||this.jobs[n])return;this.jobs[n]=composeGen(TRACKS[n],TRACKS[n].seed);this.order.push(n);this.pump()},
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


/* Dino Dig Deep - pixel art: tiles (5 biomes), robot, critters, surface, museum skeletons */
const hh=(x,y,s)=>{let h=Math.imul(x*374761393+y*668265263+(s||0)*2147483647,1274126177);h=(h^(h>>>13))>>>0;return h};
const ROCKC=['#7a7884','#9a98a6','#56545f','#2e2c36'],GRANC=['#4a4458','#686078','#342e40','#1c1824'];
function drawTileBG(bi,x,y,px,py){const B=BIOMES[bi];R(px,py,TS,TS,B.wall);const h=hh(x,y,7);if(h%5===0)R(px+(h>>3)%10,py+(h>>7)%10,2,1,mix(B.wall,'#000',.3));if(h%7===1)R(px+(h>>5)%10,py+(h>>9)%10,1,2,mix(B.wall,'#fff',.08))}
function drawDirt(bi,x,y,px,py,open){const P=BIOMES[bi].pal;R(px,py,TS,TS,P[0]);const h=hh(x,y,1);
 for(let i=0;i<4;i++){const q=hh(x,y,i+3);R(px+q%11,py+(q>>4)%11,(q>>9)%2+1,1,i%2?P[1]:P[2])}
 if(bi===3&&h%4===0){R(px+(h>>3)%9+1,py+(h>>6)%8+1,2,2,'#c8a8ff');R(px+(h>>3)%9+1,py+(h>>6)%8+1,1,1,'#fff')}
 if(bi===4&&h%5===0){R(px+(h>>3)%9+1,py+(h>>6)%9+1,2,1,'#ff7a3a')}
 if(open&1)R(px,py,TS,1,P[1]);if(open&2)R(px,py+TS-1,TS,1,P[3]);if(open&4)R(px,py,1,TS,mix(P[0],'#000',.2));if(open&8)R(px+TS-1,py,1,TS,mix(P[0],'#000',.2))}
function drawStone(C,x,y,px,py,open){R(px,py,TS,TS,C[0]);const h=hh(x,y,2);R(px+1+h%4,py+2+(h>>3)%4,4,3,C[1]);R(px+6+(h>>5)%3,py+6+(h>>7)%3,4,3,C[1]);R(px+2+(h>>9)%6,py+(h>>11)%9+2,1,3,C[2]);R(px+(h>>13)%8+2,py+9,3,1,C[2]);
 if(C===GRANC){R(px+(h>>4)%9+1,py+(h>>8)%9+1,1,1,'#e89ac0');R(px+(h>>6)%9+1,py+(h>>10)%9+1,1,1,'#e89ac0')}
 if(open&1)R(px,py,TS,1,C[1]);if(open&2)R(px,py+TS-1,TS,1,C[3])}
function drawGem(k,px,py,t,small){const c=ITEMS[k].col,dk=mix(c,'#000',.4),lt=mix(c,'#fff',.55);const cx_=px+6,cy_=py+6;
 if(k===0){R(cx_-4,cy_+1,9,3,OUT);R(cx_-3,cy_+1,7,2,'#ffd23c');R(cx_-3,cy_-2,6,3,OUT);R(cx_-2,cy_-2,4,2,'#ffe27a');R(cx_-1,cy_-2,1,1,'#fff7c2');R(cx_-3,cy_+1,1,1,'#fff7c2');return}
 R(cx_-3,cy_-4,7,1,OUT);R(cx_-4,cy_-3,9,4,OUT);R(cx_-3,cy_+1,7,2,OUT);R(cx_-1,cy_+3,3,1,OUT);R(cx_,cy_+4,1,1,OUT);
 R(cx_-3,cy_-3,7,3,c);R(cx_-2,cy_,5,2,c);R(cx_-1,cy_+2,3,1,dk);R(cx_-2,cy_-3,2,1,lt);R(cx_-3,cy_-2,1,1,lt);R(cx_+1,cy_-1,2,2,dk);
 if(!small){const s=(t*2+px*.13+py*.07)%3;if(s<.3){R(cx_+2,cy_-6,1,3,'#fff');R(cx_+1,cy_-5,3,1,'#fff')}}}
function drawBoneSpr(px,py,col){const c=col||'#fff6e8';R(px+2,py+5,8,3,OUT);R(px+1,py+3,3,3,OUT);R(px+1,py+7,3,3,OUT);R(px+8,py+3,3,3,OUT);R(px+8,py+7,3,3,OUT);
 R(px+3,py+6,6,1,c);R(px+2,py+4,1,1,c);R(px+2,py+8,1,1,c);R(px+9,py+4,1,1,c);R(px+9,py+8,1,1,c);R(px+3,py+6,6,1,c)}
function drawTile(w,t,x,y,px,py,tm){
 const y0=Math.max(0,y),bi=biomeAt(y0);
 const op=(tile(w,x,y-1)===EMPTY?1:0)|(tile(w,x,y+1)===EMPTY?2:0)|(tile(w,x-1,y)===EMPTY?4:0)|(tile(w,x+1,y)===EMPTY?8:0);
 switch(t){
  case EMPTY:drawTileBG(bi,x,y,px,py);break;
  case DIRT:drawDirt(bi,x,y,px,py,op);break;
  case ROCK:drawStone(ROCKC,x,y,px,py,op);break;
  case GRANITE:drawStone(GRANC,x,y,px,py,op);break;
  case BEDROCK:R(px,py,TS,TS,'#1a1418');for(let i=0;i<TS;i+=4)R(px+i,py+((i+x*3)%TS),2,2,'#2c242c');break;
  case GEM:drawDirt(bi,x,y,px,py,op);drawGem(auxOf(w,x,y),px,py,tm);break;
  case BONE:drawDirt(bi,x,y,px,py,op);drawBoneSpr(px,py);break;
  case RELIC:drawDirt(bi,x,y,px,py,op);{const a=.5+.5*Math.sin(tm*5);cx.globalAlpha=.35+.3*a;R(px-1,py-1,TS+2,TS+2,'#ffd23c');cx.globalAlpha=1}drawBoneSpr(px,py,'#ffd23c');break;
  case BATT:drawDirt(bi,x,y,px,py,op);R(px+3,py+2,6,9,OUT);R(px+5,py+1,2,1,OUT);R(px+4,py+3,4,7,'#2a3a2a');R(px+4,py+6,4,4,'#4fd05a');R(px+4,py+3,4,1,'#a8f5a0');break;
  case TNTBOX:drawDirt(bi,x,y,px,py,op);R(px+2,py+3,8,7,OUT);R(px+3,py+4,6,5,'#ee4a3a');R(px+3,py+6,6,1,'#ffd23c');R(px+5,py+1,1,2,'#c9d3dd');break;
  case BOULDER:drawTileBG(bi,x,y,px,py);{let ox=0;const wb=w.wob.get(y*COLS+x);if(wb!==undefined&&wb>0)ox=Math.round(Math.sin(tm*40))*1;
   R(px+2+ox,py+1,8,10,OUT);R(px+1+ox,py+2,10,8,OUT);R(px+2+ox,py+2,8,8,'#8a8478');R(px+3+ox,py+3,4,3,'#aaa498');R(px+6+ox,py+7,3,2,'#625e54');R(px+3+ox,py+2,5,1,'#bcb6aa')}break;
  case LAVA:{const top=tile(w,x,y-1)!==LAVA;R(px,py,TS,TS,'#e8401a');const s=hh(x,y,4);for(let i=0;i<3;i++){const ph=(tm*1.5+i*.33+s%7*.1)%1;R(px+((s>>(i*3))%9)+1,py+TS-2-Math.floor(ph*10),2,2,'#ffb13c')}
   if(top){R(px,py,TS,2,'#ffe25a');R(px+Math.floor((tm*6+x*5)%10),py+1,3,1,'#fff6a0')}break}
  case WATER:{const top=tile(w,x,y-1)!==WATER;R(px,py,TS,TS,'#2a6ad8');R(px,py+TS-3,TS,3,'#2458b8');if(top){R(px,py,TS,2,'#7ec8ff');R(px+Math.floor((tm*4+x*3)%10),py,3,1,'#ffffff')}if(hh(x,y,9)%3===0)R(px+(hh(x,y,9)>>3)%9,py+5,2,1,'#5a9aff');break}}}
/* ---------- robot ---------- */
function drawHat(id,x,y,t){ // x centre, y = top of the robot
 switch(id){
  case'hard':R(x-6,y-3,12,4,OUT);R(x-5,y-2,10,3,'#ffcf3a');R(x-7,y,14,2,OUT);R(x-6,y,12,1,'#ffcf3a');R(x-1,y-4,3,2,OUT);R(x-1,y-3,2,1,'#fff27a');break;
  case'cowboy':R(x-8,y-1,16,3,OUT);R(x-7,y,14,1,'#a86a3a');R(x-4,y-6,9,6,OUT);R(x-3,y-5,7,5,'#c8843a');R(x-3,y-2,7,1,'#5a2a1a');break;
  case'prop':R(x-5,y-3,10,4,OUT);R(x-4,y-2,8,3,'#4a8fe8');R(x-2,y-2,2,3,'#ee5a4a');R(x+2,y-2,2,3,'#ffd23c');R(x,y-6,1,3,OUT);{const s=Math.floor(t*12)%2;R(x-(s?5:3),y-7,s?11:7,1,'#c9d3dd')}break;
  case'party':R(x-1,y-9,3,2,'#ffd23c');R(x-2,y-7,5,2,OUT);R(x-3,y-5,7,3,OUT);R(x-4,y-2,9,2,OUT);R(x-1,y-7,3,2,'#ee6ac0');R(x-2,y-5,5,3,'#4fd05a');R(x-3,y-2,7,2,'#ee6ac0');break;
  case'dino':R(x-6,y-4,12,6,OUT);R(x-5,y-3,10,5,'#4fd05a');R(x-4,y-6,2,2,'#2b8f3a');R(x-1,y-7,2,3,'#2b8f3a');R(x+2,y-6,2,2,'#2b8f3a');R(x-3,y-2,2,2,'#fff');R(x+2,y-2,2,2,'#fff');R(x-2,y-1,1,1,OUT);R(x+3,y-1,1,1,OUT);break;
  case'crown':R(x-5,y-5,11,6,OUT);R(x-4,y-3,9,3,'#ffd23c');R(x-4,y-5,2,2,'#ffd23c');R(x-1,y-6,3,3,'#ffd23c');R(x+3,y-5,2,2,'#ffd23c');R(x,y-2,1,1,'#ee4a3a');break}}
function drawRobot(px,py,o){ // px,py top-left of the 12x12 cell
 o=o||{};const P=(PAINTS.find(p=>p.id===(o.paint||'classic'))||PAINTS[0]).c,face=o.face||2,t=o.t||0;const x=Math.round(px),y=Math.round(py);
 const hurt=o.hurt&&Math.floor(t*20)%2;const body=hurt?'#ffffff':P[0];
 // drill
 const spin=Math.floor(t*(o.drilling?30:6))%2;
 if(face===2){R(x+3,y+10,6,2,OUT);R(x+4,y+12,4,2,OUT);R(x+5,y+14,2,1,OUT);R(x+4,y+10,4,2,spin?'#c9d3dd':'#8a94a8');R(x+5,y+12,2,2,spin?'#8a94a8':'#c9d3dd')}
 else if(face===1){R(x+3,y-2,6,2,OUT);R(x+4,y-4,4,2,OUT);R(x+5,y-5,2,1,OUT);R(x+4,y-2,4,2,spin?'#c9d3dd':'#8a94a8');R(x+5,y-4,2,2,spin?'#8a94a8':'#c9d3dd')}
 else{const d=face===4?1:-1,bx=face===4?x+11:x-3;R(bx,y+3,4,6,OUT);R(bx+(d>0?3:-1),y+4,2,4,OUT);R(bx+(d>0?5:-2),y+5,1,2,OUT);R(bx+(d>0?0:1),y+4,3,4,spin?'#c9d3dd':'#8a94a8');R(bx+(d>0?3:-1),y+5,2,2,spin?'#8a94a8':'#c9d3dd')}
 // tracks
 R(x,y+8,12,4,OUT);R(x+1,y+9,10,2,'#3a3a48');for(let i=0;i<5;i++)R(x+1+((i*2+Math.floor(t*10))%10),y+9,1,2,'#6a6a78');
 // body
 R(x,y+1,12,8,OUT);R(x+1,y+2,10,6,body);R(x+1,y+2,10,1,P[2]);R(x+1,y+7,10,1,P[1]);
 // window + eyes
 R(x+3,y+3,6,3,OUT);R(x+4,y+3,4,2,'#7ee8ff');const ex=face===3?-1:face===4?1:0;const blink=Math.floor(t*2.3)%9===0;
 if(!blink){R(x+4+ex+(ex<0?1:0),y+3+(face===2?1:0),1,1,OUT);R(x+6+ex,y+3+(face===2?1:0),1,1,OUT)}
 // antenna light
 R(x+9,y-1,1,2,OUT);R(x+9,y-2,1,1,(o.low&&Math.floor(t*6)%2)?'#ff3b3b':'#7dff9a');
 if(o.hat&&o.hat!=='none')drawHat(o.hat,x+6,y+1,t)}
function drawMole(px,py,m,t){const x=Math.round(px),y=Math.round(py),st=m.stun>0;const f=m.dir>0?1:-1;
 R(x+1,y+3,10,8,OUT);R(x+2,y+4,8,6,'#7a5a46');R(x+3,y+4,6,1,'#9a7a62');R(x+(f>0?9:0),y+5,3,3,OUT);R(x+(f>0?10:1),y+6,1,1,'#ff8aa8');
 if(st){R(x+4,y+5,1,1,OUT);R(x+7,y+5,1,1,OUT);const a=t*6;for(let i=0;i<3;i++)R(x+6+Math.round(Math.cos(a+i*2.1)*5),y+1+Math.round(Math.sin(a+i*2.1)*2),1,1,'#ffe45a')}
 else{R(x+4,y+5,2,1,OUT);R(x+7,y+5,2,1,OUT);R(x+4,y+4,2,1,'#3a2216');R(x+7,y+4,2,1,'#3a2216');R(x+5,y+8,3,1,OUT)}
 R(x+2,y+10,2,1,'#ffb0a0');R(x+8,y+10,2,1,'#ffb0a0')}
function drawBat(px,py,b,t){const x=Math.round(px),y=Math.round(py+Math.sin(t*8+px)*1.5);const fl=Math.floor(t*10+px)%2;
 R(x+4,y+4,4,4,OUT);R(x+5,y+5,2,2,'#6a3a8a');
 if(fl){R(x,y+3,4,2,OUT);R(x+8,y+3,4,2,OUT);R(x+1,y+3,3,1,'#8a5ab0');R(x+8,y+3,3,1,'#8a5ab0')}else{R(x,y+6,4,2,OUT);R(x+8,y+6,4,2,OUT);R(x+1,y+6,3,1,'#8a5ab0');R(x+8,y+6,3,1,'#8a5ab0')}
 R(x+5,y+5,1,1,b.cd>0?'#fff':'#ff3b3b');R(x+6,y+5,1,1,b.cd>0?'#fff':'#ff3b3b')}
function drawBomb(px,py,b,t){const x=Math.round(px),y=Math.round(py);R(x+3,y+2,6,9,OUT);R(x+4,y+3,4,7,'#ee4a3a');R(x+4,y+5,4,1,'#ffd23c');R(x+5,y,1,2,'#c9d3dd');if(Math.floor(t*14)%2){R(x+4,y-2,3,2,'#ffe45a');R(x+5,y-3,1,1,'#fff')}}
/* ---------- surface (endless) and lift (levels) ---------- */
function drawSurface(sy,t){ // sy = screen y of the top of row y0 (the surface row)
 const top=sy-80;R(0,top,W,80+TS,'#7cc8ff');R(0,top+40,W,40,'#9ad8ff');
 const cl=(x,y,s)=>{R(x,y+2,18*s,5*s,'#fff');R(x+4*s,y,8*s,4*s,'#fff')};cl(((t*4)%260)-40,top+12,1);cl(((t*3+130)%260)-40,top+26,1);
 R(160,top+8,14,14,'#ffe27a');R(162,top+10,10,10,'#fff6c2');
 // museum building
 const by=sy+TS-1;R(6,by-42,64,42,OUT);R(7,by-41,62,41,'#e6dcc8');R(4,by-48,70,8,OUT);R(5,by-47,68,6,'#c8bca8');R(10,by-62,56,15,OUT);R(11,by-61,54,13,'#c8bca8');R(11,by-48,54,1,'#a89c88');TB('panel',11,by-61,54,13,'sign');
 for(let i=0;i<4;i++){R(12+i*15,by-38,6,34,'#fff6e8');R(12+i*15,by-38,1,34,'#c8bca8')}T('MUSEUM',38,by-58,1,'#7a3a1a','c',null);R(32,by-16,12,16,'#7a4a2a');
 // sell truck
 R(142,by-18,48,14,OUT);R(143,by-17,34,12,'#ee5a4a');TB('panel',143,by-17,34,12,'sell');R(177,by-14,12,9,'#ffd23c');R(179,by-13,6,4,'#7ee8ff');T('SELL',160,by-14,1,'#fff','c',null);
 for(const wx of[152,182]){R(wx-3,by-6,7,6,OUT);R(wx-2,by-5,5,4,'#4a4a58')}
 R(0,sy+TS-2,W,2,'#4fd05a');for(let x=0;x<W;x+=6)R(x+(hh(x,1)%3),sy+TS-4,1,2,'#3aa048')}
function drawLift(px,sy,t){ // lift pad at the lift cell (levels)
 R(px+1,sy-200,1,200+TS,'#5a5a68');R(px+10,sy-200,1,200+TS,'#5a5a68');R(px,sy+TS-3,TS,3,OUT);R(px+1,sy+TS-3,TS-2,2,'#ffd23c');
 const a=Math.floor(t*3)%2;R(px+5,sy+2,2,2,a?'#7dff9a':'#2b8f3a')}
/* ---------- museum skeletons ---------- */
// each dino is drawn from 8 parts (only the first `bones` exist). found parts are bone white, missing parts a dim outline
const DSHAPE={
 raptor:{len:22,neck:5,head:6,legs:2,tail:12,arms:1},
 stego:{len:28,neck:3,head:5,legs:4,tail:14,plates:1},
 trike:{len:28,neck:2,head:9,legs:4,tail:10,horns:1},
 ptero:{len:14,neck:6,head:9,legs:2,tail:3,wings:1},
 ankylo:{len:30,neck:2,head:6,legs:4,tail:14,club:1},
 bronto:{len:30,neck:18,head:5,legs:4,tail:20},
 trex:{len:24,neck:4,head:11,legs:2,tail:16,arms:1},
 robo:{len:26,neck:5,head:11,legs:2,tail:16,arms:1}};
function dinoParts(id,x,y){ // x,y = hip point (feet below). returns 8 arrays of rects [x,y,w,h]
 const s=DSHAPE[id],P=[[],[],[],[],[],[],[],[]];const quad=s.legs===4;const bodyY=y-(quad?14:18);const bx0=x-s.len/2,bx1=x+s.len/2;
 // neck from body front going up-forward
 const nx0=bx1,ny0=bodyY;let hx=nx0+Math.round(s.neck*.6),hy=ny0-Math.round(s.neck*.9);
 for(let i=1;i<=Math.max(2,Math.round(s.neck/2.5));i++){const f=i/Math.max(2,Math.round(s.neck/2.5));P[2].push([Math.round(nx0+(hx-nx0)*f)-1,Math.round(ny0+(hy-ny0)*f)-1,3,3])}
 P[0].push([hx-1,hy-Math.round(s.head*.55),s.head,Math.round(s.head*.55)]);P[0].push([hx+Math.round(s.head*.5),hy-Math.round(s.head*.4),2,2]);
 if(s.horns){P[0].push([hx+s.head-2,hy-s.head+1,2,4]);P[0].push([hx+2,hy-s.head-1,2,3]);P[0].push([hx-3,hy-s.head+1,3,6])}
 if(s.wings)P[0].push([hx-4,hy-s.head+1,4,2]);
 P[1].push([hx,hy,s.head-1,2]);for(let i=0;i<s.head-2;i+=2)P[1].push([hx+1+i,hy-1,1,1]);
 // spine + ribs
 P[3].push([bx0,bodyY,s.len,2]);for(let i=2;i<s.len-2;i+=3)P[3].push([bx0+i,bodyY+2,1,quad?7:6]);
 if(s.plates)for(let i=2;i<s.len-4;i+=4)P[3].push([bx0+i,bodyY-3-(i%8?1:0),3,3]);
 // hip
 P[4].push([bx0-1,bodyY+1,6,4]);if(s.wings){P[4].push([x-2,bodyY-12,2,12]);P[4].push([x-14,bodyY-12,14,2]);P[4].push([x,bodyY-12,14,2]);P[4].push([x-14,bodyY-10,1,6]);P[4].push([x+13,bodyY-10,1,6])}
 // legs
 const legL=quad?12:16;const lx=[bx0+2];if(quad)lx.push(bx1-4);else lx.push(bx0+6);
 for(const l of lx){P[5].push([l,bodyY+3,2,legL]);P[5].push([l-1,bodyY+3+legL,4,1])}
 // tail
 const tl=s.tail;for(let i=1;i<=Math.round(tl/3);i++){const f=i/Math.round(tl/3);P[6].push([Math.round(bx0-tl*f)-1,Math.round(bodyY+tl*f*.3),3,2])}if(s.club)P[6].push([bx0-tl-4,bodyY+Math.round(tl*.3)-1,4,4]);
 // arms / claws
 if(s.arms){P[7].push([bx1-2,bodyY+3,1,5]);P[7].push([bx1-2,bodyY+8,3,1])}else{P[7].push([lx[0]-2,bodyY+3+legL,2,1]);P[7].push([lx[1]+2,bodyY+3+legL,2,1])}
 return P}
function drawSkeleton(di,mask,x,y,t,sc){const D=DINOS[di];const P=dinoParts(D.id,0,0);sc=sc||1;const robo=D.id==='robo';
 cx.save();cx.translate(Math.round(x),Math.round(y));cx.scale(sc,sc);
 for(let p=0;p<D.bones;p++){const on=!!(mask&(1<<p));const col=on?(robo?'#c9d3dd':'#fff6e8'):'#00000000';
  for(const r of P[p]){if(on){R(r[0]-1,r[1]-1,r[2]+2,r[3]+2,OUT)}}
  for(const r of P[p]){if(on)R(r[0],r[1],r[2],r[3],col);else{cx.globalAlpha=.28;R(r[0],r[1],r[2],r[3],'#c8b8a0');cx.globalAlpha=1}}}
 if(robo&&boneCount(mask)>=D.bones){const s=DSHAPE.robo;const hx=s.len/2+Math.round(s.neck*.6)+Math.round(s.head*.5),hy=-18-Math.round(s.neck*.9)-Math.round(s.head*.4);R(hx,hy,2,2,Math.floor(t*4)%2?'#ff3b3b':'#ffd23c')}
 cx.restore()}
/* ---------- menu background: a cutaway of the layers ---------- */
function bgMenu(){const t=G.t;R(0,0,W,H,'#7cc8ff');R(0,0,W,40,'#6ab8f0');
 const cl=(x,y)=>{R(x,y+2,22,6,'#fff');R(x+5,y,10,4,'#fff')};cl(((t*4)%260)-40,14);cl(((t*3+130)%260)-40,30);
 const g=Math.round(H*.30);let y=g;const bands=[16,14,14,14,H];for(let i=0;i<5;i++){const P=BIOMES[i].pal;const hgt=i<4?Math.round((H-g)*[.2,.2,.2,.18][i]):H-y;R(0,y,W,hgt,P[0]);
  for(let k=0;k<40;k++){const q=hh(k,i,5);R(q%W,y+(q>>8)%Math.max(1,hgt-2),2+(q>>4)%3,1,k%2?P[1]:P[2])}
  if(i===3)for(let k=0;k<10;k++){const q=hh(k,i,8);const px=q%W,py=y+(q>>8)%Math.max(1,hgt-6);R(px,py,3,4,'#c8a8ff');R(px,py,1,2,'#fff')}
  if(i===4){for(let k=0;k<8;k++){const q=hh(k,9,3);R(q%W,y+(q>>8)%Math.max(1,hgt-4),6,2,'#ff6a2a')}}
  R(0,y,W,1,mix(P[0],'#000',.3));y+=hgt}
 R(0,g-3,W,3,'#4fd05a');R(0,g,W,1,'#2b8f3a')}

/* Dino Dig Deep - menu screens (immediate-mode pixel UI) */
function iconCoin(x,y){R(x-4,y-4,9,9,OUT);R(x-3,y-3,7,7,'#ffd23c');R(x-3,y-3,7,1,'#fff7c2');R(x-1,y-2,3,5,'#c9921f');R(x,y-1,1,3,'#ffe27a')}
function iconBatt(x,y,f){R(x-6,y-3,12,7,OUT);R(x+6,y-1,2,3,OUT);R(x-5,y-2,10,5,'#2a2a38');const c=f>.5?'#4fd05a':f>.25?'#ffcf3a':'#ee4a3a';R(x-5,y-2,Math.max(0,Math.round(10*f)),5,c)}
function iconTnt(x,y){R(x-3,y-4,6,9,OUT);R(x-2,y-3,4,7,'#ee4a3a');R(x-2,y-1,4,1,'#ffd23c');R(x,y-6,1,2,'#c9d3dd')}
function iconCargo(x,y){R(x-5,y-3,10,7,OUT);R(x-4,y-2,8,5,'#a86a3a');R(x-4,y-2,8,1,'#c8843a');R(x-1,y-1,2,2,'#ffd23c')}
const BIOME_COL=['#a06a3c','#cc7448','#b8ac88','#6e5ca4','#c8402a'];
function scrTitle(){
 bgMenu();const oy=offY(),t=G.t;
 T('DINO',W/2,8+oy*.3,5,'#ffd23c','c',{c:'#a8501f'});T('DIG DEEP',W/2,46+oy*.3,3,'#ffffff','c',{c:'#7a3a1a'});
 const gy=Math.round(H*.30);drawRobot(W/2-6,gy-14+Math.round(Math.sin(t*3)),{paint:SAVE.eq.paint,hat:SAVE.eq.hat,face:4,t});drawBoneSpr(W/2+12,gy+16+Math.round(Math.sin(t*2)*1));drawGem(4,W/2-34,gy+30,t);drawGem(2,W/2+40,gy+44,t);
 const y0=Math.max(gy+64,148+oy);
 btn('endless',20,y0,W-40,28,'DEEP DIVE',()=>openPrerun('endless',0),{col:'yellow',sc:2,icon:iconPlay});
 btn('chal',20,y0+34,W-40,26,'DIG SITES',()=>{Audio_.play('click');G.screen='levels'},{col:'green',sc:2});
 const half=(W-48)/2;
 btn('museum',20,y0+66,half,24,'MUSEUM',()=>{Audio_.play('click');openMuseum()},{col:'orange',sc:1});
 if(museumBank()>=1){const bx=20+half-4,by2=y0+66;R(bx-1,by2-3,9,9,OUT);R(bx,by2-2,7,7,'#ff3b3b');T('!',bx+4,by2-1,1,'#fff','c',null)}
 btn('shop',28+half,y0+66,half,24,'SHOP',()=>{Audio_.play('click');G.screen='shop'},{col:'blue',sc:1});
 btn('daily',20,y0+94,half,20,'DAILY DIG',()=>{Audio_.play('click');G.screen='daily'},{col:'pink',sc:1});
 if(dailyReady()){const bx=20+half-4,by2=y0+94;R(bx-1,by2-3,9,9,OUT);R(bx,by2-2,7,7,'#ff3b3b');T('!',bx+4,by2-1,1,'#fff','c',null)}
 btn('recs',28+half,y0+94,half,20,'RECORDS',()=>{Audio_.play('click');G.screen='records'},{col:'pink',sc:1});
 btn('set',20,y0+118,half,20,'SETTINGS',()=>{Audio_.play('click');G.screen='settings'},{col:'grey',sc:1});
 btn('how',28+half,y0+118,half,20,'HOW TO PLAY',()=>{Audio_.play('click');G.screen='how'},{col:'grey',sc:1});
 R(0,H-40,W,40,'#1a0c0a');iconCoin(12,H-31);T(fmt(SAVE.coins),20,H-34,1,'#fff7c2','l');T('BEST '+fmt(SAVE.bestDepth)+' M',W-8,H-34,1,'#ffffff','r');
 T('MADE BY RETROGAMINGDAD',W/2,H-19,1,'#ffd23c','c',{c:'#7a3a1a'});T('V'+VERSION,W/2,H-9,1,'#e6eef5','c',{c:'#7a3a1a'})}
function dailyReady(){const m=missionFor(SAVE.daily.d);return SAVE.daily.prog>=m.goal&&!SAVE.daily.claimed}
function openPrerun(mode,level){Audio_.play('click');G.pre={mode,level,tnt:false};G.screen='prerun'}
function scrPrerun(){bgMenu();dim(.55);const oy=offY();const pr=G.pre;const L=pr.level?levelParams(pr.level):null;
 const y=60+oy;panel(14,y,W-28,L?196:166,'#2a1a14');
 if(L){T('DIG SITE '+pr.level,W/2,y+8,2,'#ffd23c','c');T(L.name,W/2,y+26,1,'#fff','c');T(BIOMES[L.biome].name.toUpperCase()+'  LIFT AT '+L.start+' M',W/2,y+38,1,'#bfe8ff','c');
  const st=SAVE.stars[pr.level-1]||0;for(let i=0;i<3;i++)iconStar(W/2-18+i*18,y+58,i<st,1.4);
  T('* '+levelGoalText(L),22,y+76,1,'#fff','l');T('* BEAT '+L.par+' SECONDS',22,y+88,1,'#fff','l');T('* NO HAZARD HITS',22,y+100,1,'#fff','l');
  const ex=[];if(L.moles>1)ex.push('MOLES');if(L.water>1)ex.push('WATER');if(L.boulders>1)ex.push('BOULDERS');if(L.caves>1)ex.push('BATS');if(L.lava>1||L.biome===4)ex.push('LAVA');if(L.type==='fossil'||L.type==='coins')ex.push('RETURN TO LIFT');
  if(ex.length)T(ex.join(', '),W/2,y+112,1,'#ffb13c','c',null);
  const u=Math.floor((pr.level-1)/5);if(u>0&&((SAVE.up.drill||0)<u||(SAVE.up.battery||0)<u)&&Math.floor(G.t*2)%2)T('TIP: DRILL + BATTERY LV'+u+' HELP',W/2,y+121,1,'#7ee8ff','c',null)}
 else{T('DEEP DIVE',W/2,y+8,3,'#ffd23c','c');T('DIG, GRAB LOOT, COME BACK UP',W/2,y+34,1,'#fff','c');T('BEST '+fmt(SAVE.bestDepth)+' M',W/2,y+48,1,'#bfe8ff','c');
  const s=STATS(SAVE.up);iconBatt(36,y+68,1);T(String(s.batMax),46,y+65,1,'#fff','l');iconCargo(92,y+68);T(String(s.cargo),100,y+65,1,'#fff','l');iconTnt(150,y+68);T(String(s.tnt+(pr.tnt?1:0)),157,y+65,1,'#fff','l');
  const nd=needDinos(SAVE.bones).length;T(nd?nd+' DINOS STILL MISSING BONES':'MUSEUM COMPLETE!',W/2,y+82,1,'#ffd08a','c')}
 const ry=y+(L?128:98);
 if(!pr.tnt)btn('rs',22,ry,W-44,28,'FREE DYNAMITE',()=>{watchRewarded('free_dynamite','Free Dynamite').then(ok=>{if(ok){pr.tnt=true;Audio_.play('tntpick');toast('+1 DYNAMITE FOR THIS DIVE')}else toast('NO AD READY, TRY AGAIN')})},{col:'orange',sc:1,sub:'WATCH AN AD: +1 STICK',icon:iconTnt});
 else{panel(22,ry,W-44,28,'#3a2418');iconTnt(36,ry+14);T('+1 DYNAMITE READY!',W/2+6,ry+10,1,'#7dff9a','c',null)}
 btn('go',22,ry+34,W-44,26,'START DIGGING!',()=>startRun(pr.mode,pr.level,{tnt:pr.tnt}),{col:'green',sc:1});
 backBtn(()=>{G.screen=pr.level?'levels':'title'})}
function scrLevels(){bgMenu();dim(.55);const oy=offY()*.6;
 const tot=SAVE.stars.reduce((a,b)=>a+(b||0),0);
 T('DIG SITES',W/2,8,2,'#ffd23c','c',{c:'#7a3a1a'});iconStar(W/2-24,32,1,1);T(tot+'/'+NLEVELS*3,W/2-14,29,1,'#fff','l');
 const cw=38,gap=4,x0=(W-(5*cw+4*gap))/2,y0=46+oy,ch=H>=420?50:46,rowGap=H>=420?8:6;
 for(let n=1;n<=NLEVELS;n++){const i=n-1,col=i%5,row=Math.floor(i/5),x=x0+col*(cw+gap),y=y0+row*(ch+rowGap);const b=row;
  const unl=n===1||(SAVE.stars[n-2]||0)>=1,st=SAVE.stars[i]||0;const c=BIOME_COL[b];
  R(x-1,y-1,cw+2,ch+2,OUT);R(x,y,cw,ch,unl?c:'#5a5068');R(x,y,cw,2,unl?mix(c,'#fff',.45):'#6a6078');R(x,y+ch-3,cw,3,unl?mix(c,'#000',.35):'#3a3048');
  if(unl){T(n,x+cw/2,y+6,2,'#fff','c',{c:mix(c,'#000',.5)});const tp=LEVELS[i].type;const ic={depth:'v',gems:'*',fossil:'B',coins:'$'}[tp];
   if(tp==='gems')drawGem(2,x+cw/2-6,y+20,G.t,true);else if(tp==='fossil')drawBoneSpr(x+cw/2-6,y+19,'#ffd23c');else if(tp==='coins')iconCoin(x+cw/2,y+26);else{R(x+cw/2-1,y+21,3,6,'#fff');R(x+cw/2-3,y+25,7,2,'#fff');R(x+cw/2-1,y+27,3,2,'#fff')}
   for(let s=0;s<3;s++)iconStar(x+8+s*11,y+ch-10,s<st,.9)}else iconLock(x+cw/2,y+ch/2-2);
  UI.hits.push({id:'lv'+n,x,y,w:cw,h:ch,cb:unl?()=>openPrerun('level',n):()=>{Audio_.play('nope');toast('FINISH SITE '+(n-1)+' FIRST')}})}
 const ly=y0+5*(ch+rowGap)+2;{const names=['SOIL','CLAY','LIME','CRYSTAL','MAGMA'];let lx=8;names.forEach((s,i)=>{R(lx,ly,6,6,BIOME_COL[i]);T(s,lx+8,ly,1,'#fff','l',null);lx+=8+tw(s,1)+6})}
 backBtn(()=>{G.screen='title'})}
/* ---- shop ---- */
const SHOP_TABS=['PAINT','HATS','UPGRADE'];
function scrShop(){const tab=G.shopTab|0;bgMenu();dim(.55);
 T('SHOP',10,8,3,'#ffd23c','l',{c:'#7a3a1a'});{const bs=fmt(SAVE.coins);T(bs,W-8,12,2,'#fff7c2','r');iconCoin(W-8-tw(bs,2)-8,15)}
 const t=G.t;cx.save();cx.translate(W/2-12,40);cx.scale(2,2);drawRobot(0,0,{paint:G.pvPaint||SAVE.eq.paint,hat:G.pvHat||SAVE.eq.hat,face:4,t});cx.restore();
 const tw_=(W-8)/3;for(let i=0;i<3;i++){const on=i===tab;btn('tab'+i,4+i*tw_,78,tw_-2,16,SHOP_TABS[i],()=>{Audio_.play('click');G.shopTab=i;UI.scroll.shop=0;G.pvPaint=G.pvHat=null},{col:on?'yellow':'dark',sc:1})}
 const ly=98,lh=H-ly-36;G.listRect={x:0,y:ly,w:W,h:lh};
 const items=tab===2?UPGRADES:tab===0?PAINTS:HATS;const rh=tab===2?44:34;const total=items.length*rh;const maxS=Math.max(0,total-lh);let sy=clamp(UI.scroll.shop||0,0,maxS);UI.scroll.shop=sy;G.listMax=maxS;
 cx.save();cx.beginPath();cx.rect(0,ly,W,lh);cx.clip();
 for(let i=0;i<items.length;i++){const it=items[i],y=ly+i*rh-sy;if(y>ly+lh||y+rh<ly)continue;
  panel(6,y+1,W-12,rh-3,'#2a1a14');
  if(tab===2){const lv=SAVE.up[it.id]||0,max=it.max;T(it.name,12,y+6,1,'#fff','l');T(it.desc,12,y+16,1,'#ffd08a','l');
   for(let k=0;k<max;k++){R(12+k*10,y+28,8,6,OUT);R(13+k*10,y+29,6,4,k<lv?'#4fd05a':'#4a4060')}
   const full=lv>=max,cost=it.costs[lv];const can=!full&&SAVE.coins>=cost;
   btn('up'+it.id,W-76,y+7,64,rh-15,full?'MAX':fmt(cost),()=>buyUpgrade(it),{col:full?'grey':can?'green':'red',sc:1,dis:full,icon:full?null:iconCoin})}
  else{const slot=tab===0?'paint':'hat',own=!!SAVE.own[slot][it.id],eq=SAVE.eq[slot]===it.id;
   drawRobot(16,y+10,{paint:slot==='paint'?it.id:SAVE.eq.paint,hat:slot==='hat'?it.id:'none',face:4,t:G.t});
   T(it.name,44,y+7,1,'#fff','l');T(own?(eq?'IN USE':'OWNED'):'',44,y+19,1,eq?'#7dff9a':'#ffd08a','l');
   const can=SAVE.coins>=it.price;
   if(!own)btn('b'+slot+it.id,W-78,y+6,66,rh-13,fmt(it.price),()=>{buyItem(slot,it)},{col:can?'green':'red',sc:1,icon:iconCoin});
   else btn('e'+slot+it.id,W-78,y+6,66,rh-13,eq?'ON':'USE',()=>{equipItem(slot,it)},{col:eq?'grey':'blue',sc:1,dis:eq});
   UI.hits.unshift({id:'pv'+slot+it.id,x:6,y:Math.max(ly,y+1),w:W-90,h:rh-3,cb:()=>{if(slot==='paint')G.pvPaint=it.id;else G.pvHat=it.id;Audio_.play('click')}})}}
 cx.restore();
 if(maxS>0){const bh=Math.max(10,lh*lh/total);R(W-3,ly+(lh-bh)*(sy/maxS),2,bh,'#ffd08a')}
 backBtn(()=>{G.screen='title';G.pvPaint=G.pvHat=null})}
function buyItem(slot,it){if(SAVE.coins<it.price){Audio_.play('nope');toast('NOT ENOUGH COINS');return}SAVE.coins-=it.price;SAVE.own[slot][it.id]=1;SAVE.eq[slot]=it.id;writeSave();Audio_.play('buy');vibrate(25);toast('NEW '+it.name.toUpperCase()+'!')}
function equipItem(slot,it){SAVE.eq[slot]=it.id;writeSave();Audio_.play('click')}
function buyUpgrade(it){const lv=SAVE.up[it.id]||0;if(lv>=it.max)return;const c=it.costs[lv];if(SAVE.coins<c){Audio_.play('nope');toast('NOT ENOUGH COINS');return}SAVE.coins-=c;SAVE.up[it.id]=lv+1;writeSave();Audio_.play('buy');vibrate(25);toast(it.name.toUpperCase()+' LV '+(lv+1))}
/* ---- museum ---- */
function museumAccrue(){const now=Date.now(),m=SAVE.museum;const v=museumVisitors(SAVE.bones);if(!m.t||!isFinite(m.t)){m.t=now;return}
 // clock guard: if the device clock went backwards, keep the old timestamp (no negative or doubled time); a stamp more than a day ahead is reset without credit
 if(now<m.t){if(m.t-now>86400000)m.t=now;return}
 const dm=(now-m.t)/60000;m.t=now;if(v<=0)return;const cap=v*MUSEUM_RATE*MUSEUM_CAP_MIN;m.bank=Math.min((m.bank||0)+v*MUSEUM_RATE*dm,cap)}
/* the bank keeps its fraction; only whole coins can be collected, never rounded up */
function museumBank(){return Math.floor(SAVE.museum.bank||0)}
function museumNextCoinSecs(){const v=museumVisitors(SAVE.bones);if(v<=0)return null;const frac=(SAVE.museum.bank||0)-Math.floor(SAVE.museum.bank||0);return Math.ceil((1-frac)/(v*MUSEUM_RATE/60))}
function museumCollect(){museumAccrue();const b=museumBank();if(b<=0)return 0;SAVE.coins+=b;SAVE.totalCoins+=b;SAVE.museum.bank-=b;SAVE.museum.t=Date.now();writeSave();return b}
function openMuseum(){museumAccrue();writeSave();G.screen='museum';setMusic('menu')}
function scrMuseum(){const t=G.t,sb=Math.round(safeB());R(0,0,W,H,'#e6dcc8');for(let x=0;x<W;x+=24)R(x,0,2,H,'#d8ccb4');R(0,H-64-sb,W,64+sb,'#a8743a');for(let x=0;x<W;x+=16)R(x,H-64-sb,1,64+sb,'#8a5a2a');
 T('MUSEUM',W/2,6,3,'#7a3a1a','c',{c:'#e6c89a'});const v=museumVisitors(SAVE.bones),done=DINOS.filter((d,i)=>dinoDone(SAVE.bones,i)).length;
 T(done+'/8 ON DISPLAY  '+v+' VISITORS',W/2,30,1,'#5a2a1a','c',null);
 const cw=(W-18)/2,ch=Math.min(62,Math.floor((H-156-sb)/4));
 for(let i=0;i<8;i++){const D=DINOS[i],x=6+(i%2)*(cw+6),y=42+Math.floor(i/2)*(ch+4);const m=SAVE.bones[D.id]||0,n=boneCount(m),dn=n>=D.bones;
  R(x-1,y-1,cw+2,ch+2,OUT);R(x,y,cw,ch,dn?'#2a4a5a':'#3a3040');R(x,y,cw,1,dn?'#4a7a8a':'#5a5060');
  const known=!D.secret||n>0;
  if(known){const sc=ch>=58?1:1;drawSkeleton(i,m,x+cw/2-4,y+ch-14,t,sc)}else{T('?',x+cw/2,y+ch/2-12,3,'#6a6078','c',null)}
  R(x,y+ch-11,cw,11,'#1a1418');TB('panel',x,y+ch-11,cw,11,'label');{const cnt=n+'/'+D.bones,cwid=tw(cnt,1);fitText(known?D.name.toUpperCase():'???',x+3,y+ch-9,cw-6-cwid-5,{al:'l',pad:0,sc:1,col:dn?'#ffd23c':'#ffffff'});T(cnt,x+cw-3,y+ch-9,1,dn?'#7dff9a':'#bfe8ff','r',null)}
  if(dn){R(x+cw-12,y+3,9,9,'#ffd23c');R(x+cw-10,y+7,2,1,OUT);R(x+cw-9,y+8,1,1,OUT);R(x+cw-8,y+5,2,3,OUT)}}
 // visitors walking
 for(let k=0;k<Math.min(8,Math.ceil(v/10));k++){const px=((t*12*(k%2?1:-1)+k*53)%(W+20)+W+20)%(W+20)-10,py=H-56-sb+(k%3)*4;R(px,py,4,8,OUT);R(px+1,py+1,2,6,['#ee5a4a','#4a8fe8','#4fd05a','#ffcf3a'][k%4]);R(px,py-4,4,4,OUT);R(px+1,py-3,2,2,'#ffd0a8')}
 const bank=museumBank(),rate=v*MUSEUM_RATE;
 panel(14,H-88-sb,W-28,20,'#2a1a14');fitText(rate?('EARNS '+fmt(rate*60)+' COINS / HOUR'):'FINISH A SKELETON TO OPEN!',W/2,H-82-sb,W-28,{pad:4,sc:1,col:'#ffd08a'});
 const ns=museumNextCoinSecs(),clabel=bank>0?'COLLECT '+fmt(bank):ns!=null?'NEXT COIN IN '+Math.floor(ns/60)+':'+String(ns%60).padStart(2,'0'):'NOTHING YET';
 btn('collect',30,H-62-sb,W-60,22,clabel,()=>{const b=museumCollect();if(b<=0)return;Audio_.play('sell');vibrate(25);toast('+'+fmt(b)+' COINS');spawn(20,W/2,H-50-sb,{cols:['#ffd23c','#fff7c2'],s0:30,s1:50,l0:.5,sq:true,sz:3})},{col:bank>0?'green':'grey',sc:1,dis:bank<=0,icon:bank>0?iconCoin:null});
 drawParticles(0);backBtn(()=>{G.screen='title'})}
function scrDaily(){bgMenu();dim(.6);const oy=offY();const m=missionFor(SAVE.daily.d);const d=SAVE.daily;
 ttl('DAILY DIG',14);const y=70+oy;panel(14,y,W-28,150,'#2a1a14');
 T("TODAY'S DIG",W/2,y+10,1,'#ffd08a','c');
 const words=m.text.toUpperCase().split(' ');let lines=[],cur='';for(const w_ of words){if((cur+' '+w_).trim().length>22){lines.push(cur.trim());cur=w_}else cur+=' '+w_}lines.push(cur.trim());
 lines.forEach((l,i)=>T(l,W/2,y+26+i*12,1,'#fff','c'));
 const py=y+68;bar(24,py,W-48,10,d.prog/m.goal,'#4fd05a');T(Math.min(d.prog,m.goal)+' / '+m.goal,W/2,py+14,1,'#fff','c');
 iconCoin(W/2-26,y+101);T('+'+m.reward,W/2-18,y+95,2,'#fff7c2','l');
 if(d.claimed)T('CLAIMED! COME BACK TOMORROW',W/2,y+126,1,'#7dff9a','c');
 else btn('claim',W/2-50,y+116,100,26,d.prog>=m.goal?'CLAIM':'KEEP DIGGING',()=>claimDaily(),{col:d.prog>=m.goal?'green':'grey',sc:d.prog>=m.goal?2:1,dis:d.prog<m.goal});
 backBtn(()=>{G.screen='title'})}
function claimDaily(){const m=missionFor(SAVE.daily.d);if(SAVE.daily.prog<m.goal||SAVE.daily.claimed)return;SAVE.daily.claimed=true;SAVE.coins+=m.reward;SAVE.totalCoins+=m.reward;writeSave();Audio_.play('sell');Audio_.play('jingle');vibrate(30);toast('+'+m.reward+' COINS!')}
function scrRecords(){bgMenu();dim(.62);const oy=offY();ttl('RECORDS',12);T('DEEPEST DIVES ON THIS DEVICE',W/2,40,1,'#ffd08a','c');
 const y=56+oy;panel(14,y,W-28,10*18+12,'#2a1a14');const rs=SAVE.records;
 for(let i=0;i<10;i++){const r=rs[i],yy=y+8+i*18;const c=i===0?'#ffd23c':i===1?'#e6eef5':i===2?'#e8a060':'#bfe8ff';T((i+1)+'.',34,yy,1,c,'r',null);
  if(r){T(fmt(r.d)+' M',40,yy,2,c,'l',null);T(r.date,W-22,yy+4,1,'#ffd08a','r',null);const bi=biomeAt(r.d);R(W-90,yy+3,6,6,BIOME_COL[bi])}else T('---',40,yy,1,'#6a6078','l',null)}
 T('DIVES '+SAVE.dives+'   COINS EARNED '+fmt(SAVE.totalCoins),W/2,y+10*18+20,1,'#fff','c',null);
 backBtn(()=>{G.screen='title'})}
function scrSettings(){bgMenu();dim(.6);const oy=offY();ttl('SETTINGS',14);const s=SAVE.settings;
 const row=(id,label,key,y)=>{const on=s[key];panel(16,y,W-32,28,'#2a1a14');T(label,26,y+10,1,'#fff','l');btn(id,W-78,y+4,56,20,on?'ON':'OFF',()=>{s[key]=!s[key];writeSave();Audio_.apply();if(key==='music'&&s.music)Audio_.music(G.curMusic,true);Audio_.play('click');if(key==='vib'&&s.vib)vibrate(30)},{col:on?'green':'red',sc:1})};
 row('t1','MUSIC','music',70+oy);row('t2','SOUND FX','sfx',104+oy);row('t3','VIBRATION','vib',138+oy);
 btn('tut',28,176+oy,W-56,22,'REPLAY TUTORIAL',()=>{SAVE.tutorial=false;writeSave();Audio_.play('click');toast('TUTORIAL ON FOR NEXT DIVE')},{col:'blue',sc:1});
 btn('reset',28,206+oy,W-56,22,'ERASE SAVE',()=>{G.confirm={text:'ERASE ALL PROGRESS?',yes:()=>{store.del(SAVE_KEY);SAVE=defSave();loadSave();SAVE.museum.t=Date.now();writeSave();G.screen='title';toast('SAVE ERASED')}};G.screen='confirm'},{col:'red',sc:1});
 T('MADE BY RETROGAMINGDAD',W/2,H-62,1,'#ffd23c','c');T('V'+VERSION,W/2,H-50,1,'#e6eef5','c');
 backBtn(()=>{G.screen='title'})}
function scrConfirm(){bgMenu();dim(.7);const y=120+offY();panel(18,y,W-36,100,'#2a1a14');T(G.confirm.text,W/2,y+16,1,'#fff','c');T('THIS CANNOT BE UNDONE',W/2,y+30,1,'#ffb0a0','c');
 btn('cy',28,y+52,70,26,'YES',()=>{G.confirm.yes()},{col:'red',sc:2});btn('cn',W-98,y+52,70,26,'NO',()=>{G.screen='settings'},{col:'grey',sc:2})}
function scrHow(){bgMenu();dim(.72);ttl('HOW TO PLAY',8,'#ffd23c');const y=32;
 const rows=[['DIG','HOLD, DRAG OR SWIPE / ARROWS'],['BATTERY','DIGGING USES POWER'],['GO UP','SELL YOUR HAUL AT THE TOP'],['TNT','BLASTS ROCK  (SPACE)']];
 rows.forEach((r,i)=>{const yy=y+i*29;panel(8,yy,W-16,27,'#2a1a14');T(r[0],14,yy+3,2,'#ffd23c','l');T(r[1],14,yy+18,1,'#fff','l',null)});
 const ty=y+122;T('LOOT',W/2,ty,1,'#ffd08a','c');
 [[1,'GEMS'],[0,'COINS']].forEach((g,i)=>{drawGem(g[0],14+i*70,ty+8,G.t,true);T(g[1],30+i*70,ty+12,1,'#fff','l',null)});drawBoneSpr(154,ty+8);T('BONES',170,ty+12,1,'#fff','l',null);
 const hy=ty+30;T('HAZARDS',W/2,hy,1,'#ffd08a','c');
 const hz=[['ROCK',()=>drawStone(ROCKC,0,0,10,hy+10,0)],['LAVA',()=>{R(10+52,hy+10,12,12,'#e8401a');R(62,hy+10,12,2,'#ffe25a')}],['BOULDER',()=>{R(118,hy+11,10,10,OUT);R(119,hy+12,8,8,'#8a8478')}],['WATER',()=>{R(166,hy+10,12,12,'#2a6ad8');R(166,hy+10,12,2,'#7ec8ff')}]];
 hz.forEach((h,i)=>{h[1]();T(h[0],16+i*52,hy+26,1,'#fff','c',null)});
 drawMole(40,hy+40,{dir:1,stun:0},G.t);T('MOLE',72,hy+43,1,'#fff','l',null);drawBat(120,hy+40,{cd:0},G.t);T('BAT',140,hy+43,1,'#fff','l',null);
 T('BONES BUILD DINO SKELETONS',W/2,hy+62,1,'#7dff9a','c',null);T('FOR YOUR MUSEUM. VISITORS PAY!',W/2,hy+74,1,'#7dff9a','c',null);
 if(H>=420)T('NO POWER = WINCH UP, -30% GEMS',W/2,hy+90,1,'#ffb0a0','c',null);
 backBtn(()=>{G.screen='title'})}
function scrPause(){drawWorldFrame();dim(.6);const y=100+offY();panel(20,y,W-40,168,'#2a1a14');T('PAUSED',W/2,y+10,3,'#ffd23c','c');
 btn('rs2',34,y+42,W-68,24,'RESUME',()=>{Audio_.play('click');resumeGame()},{col:'green',sc:2});
 btn('rt',34,y+72,W-68,22,'RESTART',()=>{Audio_.play('click');restartRun()},{col:'blue',sc:1});
 const s=SAVE.settings,half=(W-80)/2;
 btn('pm',34,y+100,half,20,'MUSIC '+(s.music?'ON':'OFF'),()=>{s.music=!s.music;writeSave();Audio_.apply()},{col:s.music?'green':'red',sc:1});
 btn('ps',46+half,y+100,half,20,'SFX '+(s.sfx?'ON':'OFF'),()=>{s.sfx=!s.sfx;writeSave();Audio_.apply()},{col:s.sfx?'green':'red',sc:1});
 btn('pq',34,y+128,W-68,22,'QUIT TO MENU',()=>{Audio_.play('back');quitToMenu()},{col:'red',sc:1})}
function scrContinue(){drawWorldFrame();dim(.65);const y=90+offY();const w=G.world;panel(14,y,W-28,190,'#2a1a14');
 T('OUT OF',W/2,y+8,3,'#ff6a5a','c',{c:'#4a1a1a'});T('POWER!',W/2,y+32,3,'#ff6a5a','c',{c:'#4a1a1a'});T(depthOf(w)+' M DOWN',W/2,y+58,1,'#fff','c');
 T(w.mode==='endless'?'RECHARGE, OR GET WINCHED UP?':'RECHARGE AND KEEP DIGGING?',W/2,y+72,1,'#ffd08a','c');
 btn('cont',22,y+86,W-44,34,'RECHARGE',()=>{watchRewarded('battery_refill','Battery Refill').then(ok=>{if(ok)doContinue();else toast('NO AD READY, TRY AGAIN')})},{col:'green',sc:2,sub:'WATCH AN AD: +50% BATTERY',icon:iconPlay});
 btn('nothx',22,y+130,W-44,26,w.mode==='endless'?'WINCH ME UP (-30% GEMS)':'GIVE UP',()=>{Audio_.play('back');finishRun()},{col:'grey',sc:1});
 T(w.revives+'/2 RECHARGES USED',W/2,y+168,1,'#ffd08a','c',null)}
function scrResult(){const r=G.res;bgMenu();dim(.62);const y=14+offY();
 if(r.level){T(r.win?'SITE CLEARED!':r.why==='time'?'TIME UP!':r.why==='lift'?'BACK AT THE LIFT':'OUT OF POWER',W/2,y,2,r.win?'#7dff9a':'#ff8a7a','c');T('SITE '+r.level+' '+levelParams(r.level).name.toUpperCase(),W/2,y+20,1,'#ffd08a','c')}
 else T(r.auto?'WINCHED UP!':'BACK ON TOP!',W/2,y,2,r.auto?'#ff8a7a':'#ffd23c','c',{c:'#7a3a1a'});
 const ph=r.level?150:150;panel(10,y+32,W-20,ph,'#2a1a14');
 T(r.depth+' M',W/2,y+40,3,'#ffffff','c',{c:'#a8501f'});
 if(r.level){for(let i=0;i<3;i++){const on=(r.stars||0)>i,pop=clamp((G.t-r.t0-.25*i)*4,0,1);iconStar(W/2-24+i*24,y+76,on&&pop>=1,2)}
  const L=levelParams(r.level);const C=[[levelGoalText(L),r.info.goal],['UNDER '+L.par+' SECONDS ('+Math.round(r.info.time)+')',r.info.par],['NO HAZARD HITS ('+r.info.hits+')',r.info.clean]];C.forEach((l,i)=>T((l[1]?'+ ':'- ')+l[0],18,y+96+i*11,1,l[1]?'#7dff9a':'#ffd08a','l',null))}
 else{if(r.isBest)T('NEW RECORD!',W/2,y+66,2,Math.floor(G.t*4)%2?'#ffd23c':'#ffffff','c',{c:'#7a3a1a'});else T('BEST '+fmt(SAVE.bestDepth)+' M',W/2,y+68,1,'#bfe8ff','c');
  // loot list
  let lx=18,ly=y+86;for(let k=0;k<ITEMS.length;k++){const n=r.cargo[k];if(!n)continue;drawGem(k,lx,ly,G.t,true);T('X'+n,lx+13,ly+3,1,'#fff','l',null);lx+=36;if(lx>W-40){lx=18;ly+=14}}
  if(r.lost>0)fitText('LOST '+r.lost+' COINS OF GEMS IN THE WINCH',W/2,y+112,W-34,{pad:6,sc:1,maxLines:2,col:'#ff8a7a'})}
 if(r.bones.length){const names=[...new Set(r.bones.map(b=>DINOS[b.d].name.toUpperCase()))];drawBoneSpr(16,y+124);T(r.bones.length+' BONE'+(r.bones.length>1?'S':'')+': '+names.slice(0,2).join(', ')+(names.length>2?'...':''),30,y+127,1,'#fff6e8','l',null)}
 if(r.newDino)T(r.newDino+' COMPLETE!',W/2,y+140,1,Math.floor(G.t*4)%2?'#7dff9a':'#ffd23c','c',null);
 iconCoin(W/2-30,y+164);T('+'+fmt(r.doubled?r.coins*2-r.bonus:r.coins),W/2-22,y+160,2,'#fff7c2','l');
 if(r.dailyMsg)T(r.dailyMsg,W/2,y+186,1,'#7dff9a','c');
 let by2=y+196;const bw=W-36;
 if(!r.doubled&&r.haul>0)btn('dbl',18,by2,bw,24,'DOUBLE HAUL',()=>{watchRewarded('double_haul','Double Haul').then(ok=>{if(ok){SAVE.coins+=r.haul;SAVE.totalCoins+=r.haul;r.doubled=true;writeSave();Audio_.play('sell');vibrate(25);spawn(20,W/2,H/2,{cols:['#ffd23c','#fff7c2'],s0:30,s1:50,l0:.5,sq:true,sz:3})}else toast('NO AD READY, TRY AGAIN')})},{col:'yellow',sc:1,sub:'WATCH AN AD',icon:iconCoin});
 else by2-=28;
 const nxt=r.level&&r.win&&r.level<NLEVELS;
 btn('again',18,by2+28,nxt?(bw-4)/2:bw,24,nxt?'NEXT SITE':r.level?'RETRY':'DIVE AGAIN',()=>{afterRun(()=>{if(nxt)openPrerun('level',r.level+1);else openPrerun(r.level?'level':'endless',r.level||0)})},{col:'green',sc:1});
 if(nxt)btn('retry',22+(bw-4)/2,by2+28,(bw-4)/2,24,'RETRY',()=>{afterRun(()=>openPrerun('level',r.level))},{col:'blue',sc:1});
 btn('mus',18,by2+56,(bw-4)/2,22,'MUSEUM',()=>{afterRun(()=>openMuseum())},{col:'orange',sc:1});
 btn('men',22+(bw-4)/2,by2+56,(bw-4)/2,22,'MENU',()=>{afterRun(()=>{G.screen=r.level?'levels':'title'})},{col:'grey',sc:1});
 drawParticles(0);T('MADE BY RETROGAMINGDAD',W/2,H-10,1,'#ffd23c','c',null)}
function scrAd(){if(!G.ad)return;dim(.92);const a=G.ad;T('AD PREVIEW',W/2,H/2-30,2,'#7ee8ff','c');T(a.name.toUpperCase(),W/2,H/2-8,1,'#fff','c');T('PLACEHOLDER - REAL ADS RUN IN THE RUN APP',W/2,H/2+8,1,'#ffd08a','c',null);bar(W/2-50,H/2+26,100,6,a.t/a.dur,'#7ee8ff')}

/* Dino Dig Deep - game flow, input, ads, world drawing, HUD and main loop */
const G={screen:'title',world:null,mode:'endless',level:0,t:0,input:{dir:0,once:0,tnt:false},keys:[],ptr:{down:false},hitstop:0,res:null,pre:null,
 shopTab:0,ad:null,lastAdAt:-1e9,curMusic:null,banner:null,tut:null,toastT:0,toastS:'',camY:0,lastBiome:0,lowWarn:false,inWater:false,accT:0,hurtT:0};
const adsApi=()=>window.DDAds||{isRunHost(){return false},async isRewardedReady(){return false},async showRewarded(){return false},async showInterstitial(){return false}};
const anl=(n,p)=>{try{window.DDAnalytics&&window.DDAnalytics.recordCustomEvent(n,p||{})}catch(e){}};
function toast(s){G.toastS=s;G.toastT=1.8}

/* ---------- ads ---------- */
function adPlaceholder(name,dur){return new Promise(res=>{G.ad={name,t:0,dur:dur||1.8,resolve:res}})}
async function watchRewarded(id,name){
 if(G.ad)return false;anl('rewarded_'+id+'_request');let ok=false;
 try{const A=adsApi();if(A.isRunHost()){ok=!!(await A.showRewarded({adDisplayId:id,adDisplayName:name}))}else ok=await adPlaceholder(name,1.8)}catch(e){ok=false}
 if(ok){G.lastAdAt=performance.now();anl('rewarded_'+id)}return ok}
function adDue(){return SAVE.runsSinceAd>=3&&performance.now()-G.lastAdAt>75000}
async function maybeInterstitial(){
 if(!adDue())return;SAVE.runsSinceAd=0;writeSave();G.lastAdAt=performance.now();anl('interstitial_between_dives');
 try{const A=adsApi();if(A.isRunHost()){await A.showInterstitial({adDisplayId:'between_dives',adDisplayName:'Between Dives'})}else await adPlaceholder('Between Dives',1.4)}catch(e){}}
function afterRun(next){maybeInterstitial().then(()=>{Audio_.play('click');next()})}

/* ---------- run flow ---------- */
function startRun(mode,level,o){
 o=o||{};Audio_.init();Audio_.resume();Audio_.play('click');G.ad=null;
 G.mode=mode;G.level=level;G.lastOpts=o;
 const seed=Math.floor(Math.random()*2e9)+1;
 G.tutOn=mode==='endless'&&!SAVE.tutorial;G.tut={step:0,t:0,hint:null};
 G.world=newWorld({level:mode==='level'?level:0,seed,up:SAVE.up,bones:SAVE.bones,tutorial:G.tutOn,bonusTnt:!!o.tnt});
 const w=G.world;PT.length=0;shake=0;flash=0;G.screen='play';G.input={dir:0,once:0,tnt:false};G.ptr.down=false;G.hitstop=0;G.lowWarn=false;G.inWater=false;G.hurtT=0;
 G.camY=camTarget(w);G.lastBiome=biomeAt(Math.max(0,w.s));
 G.banner=mode==='level'?{t:2.4,text:'SITE '+level+': '+levelParams(level).name.toUpperCase()}:{t:2,text:'DEEP DIVE!'};
 if(o.tnt)anl('free_dynamite_used');
 anl('run_start',{mode,level});musicForWorld(true)}
function restartRun(){startRun(G.mode,G.level,{})}
function quitToMenu(){G.screen=G.mode==='level'?'levels':'title';G.world=null;setMusic('menu')}
function pauseGame(){if(G.screen==='play'&&G.world&&G.world.state==='play'&&!G.ad){G.screen='pause';G.ptr.down=false;G.input.dir=0;Audio_.play('pause')}}
function resumeGame(){G.screen='play';G.ptr.down=false;G.input={dir:0,once:0,tnt:false}}
function doContinue(){const w=G.world;revive(w);G.screen='play';G.ptr.down=false;G.input={dir:0,once:0,tnt:false};G.lowWarn=false;Audio_.play('revive');
 spawn(18,w.robot.x*TS+6,w.robot.y*TS+6,{cols:['#7dff9a','#ffffff'],s0:30,s1:60,l0:.5,sq:true,sz:2});toast('BATTERY RECHARGED!');anl('battery_refill_used')}
function updateDaily(st){const m=missionFor(SAVE.daily.d),d=SAVE.daily;if(d.claimed)return;const v=st[m.stat]||0;if(m.type==='sum')d.prog=Math.min(m.goal,d.prog+v);else d.prog=Math.min(m.goal,Math.max(d.prog,v))}
function finishRun(){
 const w=G.world;museumAccrue();const inf=finishInfo(w);const win=inf.win;
 const r={depth:inf.depth,haul:inf.haul,lost:inf.lost,auto:inf.auto,cargo:w.cargo.slice(),bones:inf.bones,win,level:w.level,why:w.state==='fail'?w.failWhy:'out',doubled:false,t0:G.t,info:inf,bonus:0};
 if(w.level){r.stars=inf.stars;const old=SAVE.stars[w.level-1]||0;if(inf.stars>old){r.bonus=(inf.stars-old)*20;SAVE.stars[w.level-1]=inf.stars}}
 r.coins=r.haul+r.bonus;SAVE.coins+=r.coins;SAVE.totalCoins+=r.coins;SAVE.dives++;SAVE.runsSinceAd++;
 // bones go to the museum
 const before=DINOS.map((d,i)=>dinoDone(SAVE.bones,i));for(const b of inf.bones){const id=DINOS[b.d].id;SAVE.bones[id]=(SAVE.bones[id]||0)|(1<<b.p)}
 const nd=DINOS.filter((d,i)=>!before[i]&&dinoDone(SAVE.bones,i));if(nd.length)r.newDino=nd[0].name.toUpperCase();
 if(!w.level){if(inf.depth>SAVE.bestDepth){r.isBest=SAVE.bestDepth>0||inf.depth>=10;SAVE.bestDepth=inf.depth}
  if(inf.depth>0){SAVE.records.push({d:inf.depth,date:todayKey()});SAVE.records.sort((a,b)=>b.d-a.d);SAVE.records=SAVE.records.slice(0,10)}}
 if(G.tutOn){SAVE.tutorial=true;G.tutOn=false}
 const before2=SAVE.daily.prog;const s=w.stats;
 updateDaily({depth:inf.depth,bones:inf.bones.length,gems:s.gems,haul:inf.haul,tnt:s.tnt,moles:s.moles,sites:win&&w.level?1:0,dives:1,tiles:s.tiles,returns:w.state==='surface'||win?1:0});
 const md=missionFor(SAVE.daily.d);if(!SAVE.daily.claimed&&SAVE.daily.prog>=md.goal&&before2<md.goal)r.dailyMsg='DAILY DIG DONE! CLAIM IT';
 writeSave();anl(w.level?'level_end':'dive_end',{depth:inf.depth,haul:inf.haul,win,level:w.level,bones:inf.bones.length});
 G.res=r;G.screen='result';setMusic('menu');
 if(r.coins>0)setTimeout(()=>Audio_.play('sell'),150);Audio_.play(w.level?(win?'win':'lose'):(r.auto?'lose':'jingle'));if(r.newDino)setTimeout(()=>Audio_.play('museum'),600)}

/* ---------- audio helpers ---------- */
function setMusic(n){G.curMusic=n;Audio_.music(n)}
function musicForWorld(force){const w=G.world;if(!w)return;const n=BIOMES[biomeAt(Math.max(0,w.robot.y))].id;if(G.curMusic!==n||force)setMusic(n)}

/* ---------- events -> sfx / juice ---------- */
const wc=v=>v*TS+6; // tile -> world pixel centre
function dirtCols(y){const P=BIOMES[biomeAt(Math.max(0,y))].pal;return[P[0],P[1],P[2]]}
function onEvents(w){
 for(const e of w.ev){const x=wc(e.x||0),y=wc(e.y||0);
  switch(e.t){
   case'digging':Audio_.play(e.tt===ROCK||e.tt===GRANITE||e.tt===BOULDER?'dighard':'dig',.55,.9+Math.random()*.2);spawn(4,x,y,{s0:10,s1:25,l0:.2,l1:.2,cols:dirtCols(e.y),sz:2,sq:true,g:80});break;
   case'dug':{const hard=e.tt===ROCK||e.tt===GRANITE||e.tt===BOULDER;spawn(hard?10:7,x,y,{s0:15,s1:40,l0:.3,l1:.3,cols:hard?ROCKC.slice(0,3):dirtCols(e.y),sz:2,sq:true,g:160});if(hard){shake=Math.max(shake,.35);vibrate(10)}break}
   case'gem':Audio_.play(e.k===0?'coin':'gem',.8,1+Math.min(.4,e.k*.05));floatText('+'+e.v,x,y-8,e.k===0?'#ffd23c':'#bfe8ff');spawn(10,x,y,{s0:20,s1:40,l0:.35,l1:.25,cols:['#ffffff',ITEMS[e.k].col],sz:2,sq:true});break;
   case'full':Audio_.play('full');floatText('CARGO FULL!',x,y-10,'#ff8a7a');break;
   case'bone':{const D=DINOS[e.d];Audio_.play('bone');setTimeout(()=>Audio_.play('fanfare'),180);vibrate(60);G.hitstop=.3;shake=.6;
    G.banner={t:2.4,text:(D.secret&&boneCount(SAVE.bones[D.id]||0)===0?'??? ':D.name.toUpperCase()+' ')+BONE_NAMES[e.p]+'!'};
    for(let i=0;i<3;i++)spawn(12,x,y,{a0:3.6,a1:2.2,s0:40,s1:80,l0:.6,l1:.5,cols:['#fff6e8','#ffd23c','#ff8af0','#7ee8ff'],sq:true,sz:2,g:140});
    if(e.done)setTimeout(()=>{G.banner={t:2.6,text:D.name.toUpperCase()+' COMPLETE!'};Audio_.play('museum')},1400);break}
   case'batt':Audio_.play('batt');floatText('+30 POWER',x,y-8,'#7dff9a');spawn(10,x,y,{s0:20,s1:40,l0:.3,l1:.2,cols:['#7dff9a','#ffffff'],sz:2,sq:true});break;
   case'tntpick':Audio_.play('tntpick');floatText('+1 TNT',x,y-8,'#ffb13c');break;
   case'relic':Audio_.play('bone');setTimeout(()=>Audio_.play('fanfare'),180);vibrate(60);G.hitstop=.3;G.banner={t:2.6,text:'FOSSIL FOUND! TO THE LIFT'};
    for(let i=0;i<3;i++)spawn(12,x,y,{a0:3.6,a1:2.2,s0:40,s1:80,l0:.6,l1:.5,cols:['#ffd23c','#fff7c2','#ffffff'],sq:true,sz:2,g:140});break;
   case'hurt':Audio_.play(e.k==='lava'?'lava':'hurt',.9);if(e.k!=='lava'||e.dmg>5){vibrate(70);flash=.45;flashCol='#ff3b3b';shake=Math.max(shake,.7)}G.hurtT=.5;floatText('-'+e.dmg,x,y-10,'#ff8a7a');
    if(e.k==='lava')spawn(6,x,y,{a0:3.8,a1:1.6,s0:20,s1:40,l0:.3,l1:.3,cols:['#ffb13c','#ffe25a','#e8401a'],sz:2,sq:true,g:60});break;
   case'clink':Audio_.play('clink',.7);spawn(4,x,y,{s0:20,s1:30,l0:.15,l1:.1,col:'#ffffff',sz:1});if(!G.clinkT||G.t-G.clinkT>2){G.clinkT=G.t;floatText(e.tt===BEDROCK?'BEDROCK':e.tt===GRANITE?'NEED DRILL LV4':e.tt===BOULDER?'NEED DRILL LV3':'NEED DRILL LV2',x,y-10,'#ffd08a')}break;
   case'bonk':Audio_.play('bonk');floatText('BONK! +3',x,y-10,'#ffe45a');shake=.3;break;
   case'swat':Audio_.play('bat',.7);break;
   case'fuse':Audio_.play('fuse');break;
   case'boom':Audio_.play('boom');vibrate(120);shake=1.2;flash=.5;flashCol='#ffe25a';
    spawn(30,x,y,{s0:40,s1:90,l0:.4,l1:.4,cols:['#ffe25a','#ffb13c','#ee4a3a','#ffffff'],sz:3,sq:true});spawn(20,x,y,{s0:20,s1:60,l0:.5,l1:.5,cols:dirtCols(e.y),sz:2,sq:true,g:140});break;
   case'batdown':Audio_.play('squeak');floatText('POOF!',x,y-8,'#c8a8ff');break;
   case'wobble':if(Math.abs(e.y-w.robot.y)<10)Audio_.play('rumble',.5);break;
   case'crush':Audio_.play('crash');break;
   case'thud':if(Math.abs(e.y-w.robot.y)<10){Audio_.play('thud',.7);shake=Math.max(shake,.4)}break;
   case'steam':if(Math.abs(e.y-w.robot.y)<12)Audio_.play('steam',.6);spawn(10,x,y,{a0:4.2,a1:1,s0:10,s1:25,vy:-14,l0:.6,l1:.5,cols:['#ffffff','#d0d8e0'],sz:2,sq:true});break;
   case'bite':Audio_.play('squeak');break;
   case'batbite':Audio_.play('bat');break;
   case'empty':Audio_.play('empty');vibrate(150);break;
   case'surface':Audio_.play('surface');break;
   case'notyet':{Audio_.play('nope');const L=w.L;toast(L.type==='fossil'?'FIND THE GOLDEN FOSSIL FIRST!':'NEED '+(L.goal-w.haul)+' MORE COINS!');break}
   case'complete':Audio_.play('star');vibrate(60);G.banner={t:2,text:'SITE CLEARED!'};for(let i=0;i<3;i++)spawn(14,wc(w.robot.x),wc(w.robot.y),{a0:3.6,a1:2.2,s0:40,s1:90,l0:.7,l1:.5,cols:['#ffd23c','#7dff9a','#ff8af0','#7ee8ff'],sq:true,sz:2,g:140});break;
   case'timeup':Audio_.play('lose');break;
   case'revive':break}}
 w.ev.length=0}

/* ---------- input ---------- */
function toGame(ev){const r=cv.getBoundingClientRect();return[(ev.clientX-r.left)/CSS,(ev.clientY-r.top)/CSS]}
const PAUSE_R={x:W-24,y:3,w:21,h:21};
const tntR=()=>({x:W-14-36-Math.round(safeR()),y:H-18-36-Math.round(safeB()),w:36,h:36});
const inR=(gx,gy,r,p)=>gx>=r.x-p&&gx<r.x+r.w+p&&gy>=r.y-p&&gy<r.y+r.h+p;
function dirOf(dx,dy,min){if(Math.abs(dx)<min&&Math.abs(dy)<min)return 0;return Math.abs(dx)>Math.abs(dy)?(dx>0?4:3):(dy>0?2:1)}
function robotScreen(){const w=G.world,r=w.robot;return[r.px*TS+6,r.py*TS+6-G.camY]}
function pDown(ev){
 Audio_.init();Audio_.resume();if(Audio_.ready&&!G.audioStarted){G.audioStarted=true;Audio_.prerender(['menu','topsoil']);Audio_.music(G.curMusic||'menu',true)}
 const[gx,gy]=toGame(ev);const P=G.ptr;P.down=true;P.sx=gx;P.sy=gy;P.ax=gx;P.ay=gy;P.cx=gx;P.cy=gy;P.t0=performance.now();P.moved=0;P.id=ev.pointerId;P.drag=false;P.play=false;P.holdDir=0;P.used=false;
 try{cv.setPointerCapture(ev.pointerId)}catch(e){}
 if(G.ad)return;
 if(G.screen==='play'){const w=G.world;
  if(inR(gx,gy,PAUSE_R,3)&&w.state==='play'){P.down=false;pauseGame();return}
  if(inR(gx,gy,tntR(),3)){P.down=false;if(w.tnt>0&&!w.bombs.length&&w.robot.y>w.y0)G.input.tnt=true;else Audio_.play('nope');return}
  P.play=true;return}
 const h=hitAt(gx,gy);UI.press=h?{id:h.id,in:true,h}:null;P.scrollY0=UI.scroll.shop||0;P.inList=G.screen==='shop'&&G.listRect&&gy>=G.listRect.y&&gy<G.listRect.y+G.listRect.h}
function pMove(ev){
 const P=G.ptr;if(!P.down||ev.pointerId!==P.id)return;const[gx,gy]=toGame(ev);P.cx=gx;P.cy=gy;P.moved=Math.max(P.moved,Math.abs(gx-P.sx)+Math.abs(gy-P.sy));
 if(P.play){const dx=gx-P.ax,dy=gy-P.ay,d=Math.hypot(dx,dy);if(d>10)P.drag=true;if(d>22){P.ax=gx-dx/d*22;P.ay=gy-dy/d*22}return}
 if(P.inList&&P.moved>5){UI.scroll.shop=(P.scrollY0||0)-(gy-P.sy);if(UI.press)UI.press.in=false;return}
 if(UI.press){const h=UI.press.h;UI.press.in=gx>=h.x&&gx<h.x+h.w&&gy>=h.y&&gy<h.y+h.h}}
function pUp(ev){
 const P=G.ptr;if(!P.down||(ev&&ev.pointerId!==P.id))return;P.down=false;
 if(P.play){P.play=false;const dt=performance.now()-P.t0;
  if(G.screen==='play'&&dt<260&&!P.used){let d=0;if(P.moved>12)d=dirOf(P.cx-P.sx,P.cy-P.sy,6);else{const[rx,ry]=robotScreen();d=dirOf(P.cx-rx,P.cy-ry,7)}if(d)G.input.once=d}
  return}
 const pr=UI.press;UI.press=null;if(pr&&pr.in&&pr.h.cb&&!(P.inList&&P.moved>5)){pr.h.cb()}}
function pointerDir(){const P=G.ptr;if(!P.down||!P.play)return 0;
 if(P.drag)return dirOf(P.cx-P.ax,P.cy-P.ay,4);
 if(P.holdDir)return P.holdDir;if(performance.now()-P.t0<130)return 0;const[rx,ry]=robotScreen();P.holdDir=dirOf(P.cx-rx,P.cy-ry,8);return P.holdDir}
cv.addEventListener('pointerdown',e=>{e.preventDefault();pDown(e)});
cv.addEventListener('pointermove',e=>{e.preventDefault();pMove(e)});
cv.addEventListener('pointerup',e=>{e.preventDefault();pUp(e)});
cv.addEventListener('pointercancel',e=>{pUp(e)});
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('wheel',e=>{if(G.screen==='shop'){UI.scroll.shop=(UI.scroll.shop||0)+e.deltaY*.5;e.preventDefault()}},{passive:false});
const KEYDIR={ArrowUp:1,KeyW:1,ArrowDown:2,KeyS:2,ArrowLeft:3,KeyA:3,ArrowRight:4,KeyD:4};
const KEYLET={arrowup:1,w:1,arrowdown:2,s:2,arrowleft:3,a:3,arrowright:4,d:4}; // fallback for keyboards/browsers without e.code
addEventListener('keydown',e=>{
 Audio_.init();Audio_.resume();const kd=KEYDIR[e.code]||KEYLET[(e.key||'').toLowerCase()];
 if(kd){e.preventDefault();if(e.repeat)return;G.keys=G.keys.filter(k=>k!==kd);G.keys.push(kd);if(G.screen==='play')G.input.once=kd;return}
 if(e.repeat)return;
 if(e.code==='Space'||e.code==='Enter'||e.code==='KeyE'){
  if(G.screen==='play'){if(e.code!=='Enter')G.input.tnt=true}else if(G.screen==='title')openPrerun('endless',0);else if(G.screen==='prerun')startRun(G.pre.mode,G.pre.level,{tnt:G.pre.tnt});
  e.preventDefault()}
 else if(e.code==='Escape'||e.code==='KeyP'||e.key==='p'||e.key==='P'){
  if(G.ad)return;
  if(G.screen==='play')pauseGame();else if(G.screen==='pause')resumeGame();
  else if(G.screen==='prerun')G.screen=G.pre.level?'levels':'title';else if(['levels','shop','daily','settings','how','confirm','museum','records'].includes(G.screen))G.screen=G.screen==='confirm'?'settings':'title'}});
addEventListener('keyup',e=>{const kd=KEYDIR[e.code]||KEYLET[(e.key||'').toLowerCase()];if(kd)G.keys=G.keys.filter(k=>k!==kd)});
addEventListener('blur',()=>{G.keys=[];pauseGame()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){G.keys=[];pauseGame();Audio_.suspend()}else Audio_.resume()});
addEventListener('resize',resize);

/* ---------- world drawing ---------- */
function camTarget(w){const r=w.robot;const t=r.py*TS+6-H*.42;return Math.max(t,w.y0*TS-(w.exitAll?110:60))}
function drawWorldFrame(){
 const w=G.world;if(!w){bgMenu();return}
 const t=G.t,sx=shake>0?Math.round((Math.random()-.5)*4*shake):0,sy0=shake>0?Math.round((Math.random()-.5)*4*shake):0;
 const cam=Math.round(G.camY)+sy0;const r=w.robot;
 cx.save();cx.translate(sx,0);
 R(0,0,W,H,'#0c0809');
 const ty0=Math.floor(cam/TS),ty1=Math.floor((cam+H)/TS);
 for(let y=ty0;y<=ty1;y++){const py=y*TS-cam;
  if(y<w.y0){continue}
  for(let x=0;x<COLS;x++){const px=x*TS;
   if(y===w.y0){if(isExit(w,x,y))drawTileBG(biomeAt(Math.max(0,y)),x,y,px,py);else drawTile(w,BEDROCK,x,y,px,py,t);continue}
   if(!seenOf(w,x,y)){const P=BIOMES[biomeAt(Math.max(0,y))].pal;R(px,py,TS,TS,mix(P[2],'#000000',.62));if(hh(x,y,3)%3===0)R(px+(hh(x,y,3)>>4)%10,py+(hh(x,y,3)>>8)%10,2,1,mix(P[1],'#000000',.6));continue}
   drawTile(w,tile(w,x,y),x,y,px,py,t)}}
 // above ground / lift shaft
 const sy=w.y0*TS-cam;
 if(w.exitAll){if(sy>-TS)drawSurface(sy,t)}
 else if(sy>-TS){for(let y=Math.max(ty0,w.y0-12);y<w.y0;y++){const py=y*TS-cam;for(let x=0;x<COLS;x++){if(x===9)drawTileBG(biomeAt(Math.max(0,y)),x,y,x*TS,py);else drawDirt(biomeAt(Math.max(0,y)),x,y,x*TS,py,0)}}
  cx.globalAlpha=.5;R(0,0,W,Math.max(0,sy),'#000');cx.globalAlpha=1;drawLift(9*TS,sy,t);T('LIFT',9*TS+6,sy-10,1,'#ffd23c','c')}
 // best-depth marker (endless)
 if(w.mode==='endless'&&SAVE.bestDepth>=10){const by=SAVE.bestDepth*TS+TS-cam;if(by>0&&by<H){for(let i=0;i<W;i+=10)R(i,by,6,1,'#ffe45a');T('BEST '+SAVE.bestDepth+' M',4,by-9,1,'#ffe45a','l')}}
 // critters + bombs
 for(const m of w.moles)if(m.y*TS-cam>-TS&&m.y*TS-cam<H&&seenOf(w,m.x,m.y))drawMole(m.x*TS,m.y*TS-cam,m,t);
 for(const b of w.bats)if(b.y*TS-cam>-TS&&b.y*TS-cam<H&&seenOf(w,b.x,b.y))drawBat(b.x*TS,b.y*TS-cam,b,t);
 for(const b of w.bombs)drawBomb(b.x*TS,b.y*TS-cam,b,t);
 // robot
 const low=w.bat<w.batMax*.2;const drilling=r.act&&r.act.k==='drill';
 const jx=drilling?Math.round((Math.random()-.5)*1.2):0;
 drawRobot(r.px*TS+jx,r.py*TS-cam,{paint:SAVE.eq.paint,hat:SAVE.eq.hat,face:r.face,t,drilling,hurt:G.hurtT>0,low});
 if(w.hasRelic){drawBoneSpr(r.px*TS,r.py*TS-cam-14,'#ffd23c')}
 // darkness: lamp light around the robot, deeper = darker
 const dep=Math.max(0,r.y),amb=clamp(dep/60,0,1)*.5;
 if(amb>.02){const rx=r.px*TS+6,ry=r.py*TS+6-cam,rad=w.st.lamp*TS;const g=cx.createRadialGradient(rx,ry,rad*.8,rx,ry,rad*1.9);g.addColorStop(0,'rgba(6,3,4,0)');g.addColorStop(1,'rgba(6,3,4,'+amb.toFixed(3)+')');cx.fillStyle=g;cx.fillRect(-4,0,W+8,H)}
 drawParticles(cam);
 cx.restore();
 if(flash>0){cx.globalAlpha=Math.min(.35,flash*.4);R(0,0,W,H,flashCol);cx.globalAlpha=1}}
function goalLine(w){const L=w.L;if(!L)return null;
 switch(L.type){
  case'depth':return{txt:'REACH '+L.goal+' M',f:clamp((w.maxDepth-L.start)/(L.goal-L.start),0,1)};
  case'gems':return{txt:'GEMS '+w.stats.gems+'/'+L.goal,f:w.stats.gems/L.goal,time:w.timeLeft};
  case'fossil':{if(w.hasRelic)return{txt:'BACK TO THE LIFT!',f:1,flash:true};const d=L.fd-w.robot.y,dx=L.fx-w.robot.x;
   return{txt:'FOSSIL '+(d>0?d+' M DOWN':d<0?(-d)+' M UP':'THIS ROW')+(Math.abs(dx)>1?(dx>0?' >':' <'):''),f:0}}
  case'coins':return{txt:(w.haul>=L.goal?'BACK TO THE LIFT! ':'HAUL ')+w.haul+'/'+L.goal,f:w.haul/L.goal,flash:w.haul>=L.goal}}}
function drawHUD(){
 const w=G.world,t=G.t,r=w.robot;
 cx.globalAlpha=.78;R(0,0,W,28,'#140a08');cx.globalAlpha=1;R(0,28,W,1,'#3a2418');
 const bf=w.bat/w.batMax;const bc=bf>.5?'#4fd05a':bf>.25?'#ffcf3a':'#ee4a3a';
 iconBatt(9,8,1);bar(20,5,46,7,bf,(bf<.2&&Math.floor(t*6)%2)?'#ffffff':bc,'#2a2a38');T(Math.ceil(w.bat)+'/'+w.batMax,20,16,1,bf<.25?'#ff8a7a':'#e6eef5','l',null);
 T(depthOf(w)+' M',W/2+4,3,2,'#ffffff','c',{c:'#7a3a1a'});T(BIOMES[biomeAt(depthOf(w))].name.toUpperCase(),W/2+4,19,1,BIOME_COL[biomeAt(depthOf(w))],'c',null);
 iconCargo(W-72,8);fitText(w.cargoN+'/'+w.cargoMax,W-65,5,PAUSE_R.x-4-(W-65),{al:'l',pad:0,sc:1,col:w.cargoN>=w.cargoMax?'#ff8a7a':'#fff'});
 iconCoin(W-72,20);fitText(fmt(w.haul),W-65,17,PAUSE_R.x-4-(W-65),{al:'l',pad:0,sc:1,col:'#fff7c2'});TB('btn',PAUSE_R.x-1,PAUSE_R.y-1,PAUSE_R.w+2,PAUSE_R.h+2,'pause');
 R(PAUSE_R.x-1,PAUSE_R.y-1,PAUSE_R.w+2,PAUSE_R.h+2,OUT);R(PAUSE_R.x,PAUSE_R.y,PAUSE_R.w,PAUSE_R.h,'#c8343a');R(PAUSE_R.x,PAUSE_R.y,PAUSE_R.w,2,'#ff8a8a');R(PAUSE_R.x+6,PAUSE_R.y+5,3,11,'#fff');R(PAUSE_R.x+12,PAUSE_R.y+5,3,11,'#fff');
 const gl=goalLine(w);if(gl){const y=31;cx.globalAlpha=.75;R(0,y,W,13,'#140a08');cx.globalAlpha=1;const c=gl.flash&&Math.floor(t*4)%2?'#7dff9a':'#ffd23c';T(gl.txt,6,y+3,1,c,'l',null);
  if(gl.time!=null){const s=Math.ceil(gl.time);T(Math.floor(s/60)+':'+String(s%60).padStart(2,'0'),W-6,y+3,1,s<=10&&Math.floor(t*4)%2?'#ff6a5a':'#ffffff','r',null)}
  else if(gl.f>0&&!gl.flash)bar(W-56,y+4,50,4,gl.f,'#4fd05a')}
 // bones found this dive
 if(w.found.length){const y=gl?47:32;{const bs='X'+w.found.length,bw=18+tw(bs,1)+3;cx.globalAlpha=.8;R(2,y-2,bw,13,'#140a08');cx.globalAlpha=1;TB('panel',2,y-2,bw,13,'bonechip');drawBoneSpr(4,y);T(bs,18,y+3,1,'#fff6e8','l',null)}}
 // TNT button
 const tr=tntR(),can=w.tnt>0&&!w.bombs.length&&r.y>w.y0;R(tr.x-1,tr.y-1,tr.w+2,tr.h+2,OUT);R(tr.x,tr.y,tr.w,tr.h,can?'#ee4a3a':'#5a3a3a');R(tr.x,tr.y,tr.w,2,can?'#ffa898':'#7a5a5a');R(tr.x,tr.y+tr.h-3,tr.w,3,can?'#a8302b':'#3a2424');TB('btn',tr.x,tr.y,tr.w,tr.h,'tnt');
 // dynamite icon centred on the button face (the face is the button minus its 3px bottom shade); the count sits on its own badge on the top-right corner
 cx.save();cx.translate(tr.x+tr.w/2,tr.y+Math.round((tr.h-3)/2)+1);cx.scale(2,2);iconTnt(0,0);cx.restore();
 {const cs='X'+w.tnt,bw=tw(cs,1)+8,bx=tr.x+tr.w-bw+3,by=tr.y-5;R(bx-1,by-1,bw+2,11,OUT);R(bx,by,bw,9,can?'#2a1a14':'#3a2a2a');TB('panel',bx,by,bw,9,'badge');T(cs,bx+bw/2,by+1,1,can?'#fff':'#c0a8a8','c',null)}
 // low battery warning
 const need=depthOf(w)*.21+6;if(w.mode==='endless'&&r.y>3&&w.bat<need&&w.state==='play'){if(!G.lowWarn){G.lowWarn=true;Audio_.play('low');vibrate(80)}if(Math.floor(t*3)%2)T('LOW BATTERY! HEAD UP!',W/2,62,1,'#ff6a5a','c',{c:'#140a08'})}else if(w.bat>need+12)G.lowWarn=false;
 if(w.cargoN>=w.cargoMax&&w.mode==='endless'&&w.state==='play'&&Math.floor(t*2)%2)T('CARGO FULL! GO SELL IT',W/2,74,1,'#ffd08a','c',{c:'#140a08'});
 if(G.banner){const b=G.banner,a=clamp(Math.min(b.t,2.2-b.t)*3,0,1);const ty=104;cx.globalAlpha=a*.65;R(0,ty-5,W,22,'#140a08');cx.globalAlpha=a;T(b.text,W/2,ty+1,b.text.length>17?1:2,'#ffd23c','c',{c:'#7a3a1a'});cx.globalAlpha=1}
 if(G.toastT>0){const a=clamp(G.toastT*3,0,1);cx.globalAlpha=a;const s=G.toastS;const ww=tw(s,1)+14;panel(W/2-ww/2,tntR().y-18,ww,14,'#2a1020');T(s,W/2,tntR().y-15,1,'#fff','c',null);cx.globalAlpha=1}
 if(G.tutOn&&G.tut.hint){const h=G.tut.hint,y=tntR().y-24-(h.length*12+10);panel(12,y,W-24,h.length*12+10,'#2a1a14');h.forEach((l,i)=>T(l,W/2,y+6+i*12,1,i===0?'#ffd23c':'#fff','c',null));
  if(G.tut.arrow){const[rx,ry]=robotScreen();const a=Math.floor(t*4)%2;const d=G.tut.arrow;if(d===2){R(rx-1,ry+10+a*2,3,6,'#7dff9a');R(rx-3,ry+14+a*2,7,2,'#7dff9a');R(rx-1,ry+16+a*2,3,2,'#7dff9a')}else{R(rx-1,ry-26-a*2,3,6,'#7dff9a');R(rx-3,ry-26-a*2,7,2,'#7dff9a');R(rx-1,ry-28-a*2,3,2,'#7dff9a')}}}}

/* ---------- update ---------- */
function tutorialStep(w,dt){const TU=G.tut;TU.t+=dt;const r=w.robot;
 if(TU.step===0){TU.hint=['HOLD BELOW THE ROBOT','OR PRESS DOWN TO DIG'];TU.arrow=2;if(r.y>=2){TU.step=1;TU.t=0}}
 else if(TU.step===1){TU.hint=['DIG INTO GEMS AND COINS','TO FILL YOUR CARGO'];TU.arrow=0;if(w.cargoN>=2||TU.t>8){TU.step=2;TU.t=0}}
 else if(TU.step===2){TU.hint=['BONES BUILD DINOS FOR','YOUR MUSEUM. KEEP DIGGING!'];if(r.y>=11||TU.t>8){TU.step=3;TU.t=0}}
 else if(TU.step===3){TU.hint=['DIGGING USES BATTERY.','GO BACK UP TO SELL!'];TU.arrow=1;if(TU.t>5){TU.step=4;TU.t=0}}
 else if(TU.step===4){TU.hint=w.bat<w.batMax*.5?['HEAD UP THE SHAFT','BEFORE THE BATTERY DIES']:null;TU.arrow=w.bat<w.batMax*.5?1:0}}
function playUpdate(dt){
 const w=G.world;
 if(G.banner){G.banner.t-=dt;if(G.banner.t<=0)G.banner=null}
 if(G.hurtT>0)G.hurtT-=dt;
 if(G.hitstop>0){G.hitstop-=dt;stepParticles(dt);return}
 if(G.tutOn&&w.state==='play')tutorialStep(w,dt);
 const kd=G.keys.length?G.keys[G.keys.length-1]:0;const pd=pointerDir();if(pd)G.ptr.used=true;G.input.dir=kd||pd;
 step(w,G.input,dt);G.input.tnt=false;
 onEvents(w);stepParticles(dt);
 G.camY+=(camTarget(w)-G.camY)*Math.min(1,dt*8);
 // layer change
 const b=biomeAt(depthOf(w));if(b!==G.lastBiome){if(b>G.lastBiome){G.banner={t:2.2,text:BIOMES[b].name.toUpperCase()+' '+BIOMES[b].d0+' M'};Audio_.play('layer')}G.lastBiome=b;musicForWorld()}
 const inW=tile(w,w.robot.x,w.robot.y)===WATER;if(inW&&!G.inWater){Audio_.play('splash');spawn(8,wc(w.robot.x),wc(w.robot.y),{a0:3.6,a1:2.2,s0:20,s1:40,l0:.3,l1:.3,cols:['#7ec8ff','#ffffff'],sz:2,sq:true,g:120})}G.inWater=inW;
 if(w.state==='out'&&G.screen==='play'){if(w.revives<2)G.screen='continue';else finishRun()}
 else if(w.state==='surface'||w.state==='fail'){G.endT=(G.endT||0)+dt;if(G.endT>.6){G.endT=0;finishRun()}}
 else if(w.state==='complete'&&w.doneT>1.3&&G.screen==='play')finishRun()}
function update(dt){
 if(G.toastT>0)G.toastT-=dt;
 G.accT+=dt;if(G.accT>2){G.accT=0;museumAccrue();if(G.screen!=='play')writeSave()}
 if(G.ad){G.ad.t+=dt;if(G.ad.t>=G.ad.dur){const r=G.ad.resolve;G.ad=null;r(true)}return}
 if(G.screen==='play')playUpdate(dt);
 else if(G.screen==='continue'||G.screen==='pause'){}
 else{stepParticles(dt);if(G.curMusic!=='menu'&&!G.world)setMusic('menu')}}
function draw(){
 UI.hits=[];
 if(G.screen==='play'){drawWorldFrame();drawHUD()}
 else switch(G.screen){
  case'title':scrTitle();break;case'prerun':scrPrerun();break;case'levels':scrLevels();break;case'shop':scrShop();break;case'daily':scrDaily();break;case'museum':scrMuseum();break;case'records':scrRecords();break;
  case'settings':scrSettings();break;case'confirm':scrConfirm();break;case'how':scrHow();break;case'pause':scrPause();break;case'continue':scrContinue();break;case'result':scrResult();break}
 if(G.toastT>0&&G.screen!=='play'){const a=clamp(G.toastT*3,0,1);cx.globalAlpha=a;const s=G.toastS;const ww=tw(s,1)+14;panel(W/2-ww/2,H-52,ww,14,'#2a1020');T(s,W/2,H-49,1,'#fff','c',null);cx.globalAlpha=1}
 if(G.ad){UI.hits=[];scrAd()}}
let last=0;
function frame(ts){requestAnimationFrame(frame);const dt=Math.min(.034,Math.max(0,(ts-last)/1000));last=ts;G.t+=dt;update(dt);draw()}
function boot(){loadSave();museumAccrue();writeSave();resize();G.curMusic='menu';try{window.DDAnalytics&&window.DDAnalytics.trackFunnelStep(1,'boot','ddd_funnel',1)}catch(e){}
 setTimeout(resize,50);requestAnimationFrame(t=>{last=t;frame(t)})}
boot();

})();
