(()=>{
/* Hedgehog Highway - base: canvas, bitmap font, text, particles, UI widgets (shared Retro Gaming Dad pixel kit) */
const cv=document.getElementById('c'),cx=cv.getContext('2d');
let H=384,CSS=1,CW=216,VW=216;
// portrait only: logical width 216, height 384..470 (taller phones get extra height); desktop shows the same column with side panels
function resize(){const sf=window.HHSafe||{top:0,right:0,bottom:0,left:0};const vw=innerWidth-(sf.left||0)-(sf.right||0),vh=innerHeight-(sf.top||0)-(sf.bottom||0),asp=vh/vw;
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

/* Hedgehog Highway - core data: zones, lanes, levels, upgrades, skins, save */
const W=216;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const todayKey=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const hashStr=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
/* play field: 13 x 15 cells of 16 px at (4,72) in the 384-tall layout. row 0 = burrows, 1-5 stream, 6 verge, 7-12 road, 13 verge, 14 start */
const COLS=13,ROWS=15,CELL=16,FX=4,FY=72,WRAP=COLS+6,START_ROW=14,START_X=6;
const BURROWS=[2,4,6,8,10];
const ZONES=[
 {name:'COUNTRY LANE',grass:['#6ad04a','#5cc040'],road:'#5a5a66',water:['#3a9ae8','#2a7ac8'],hedge:'#2f8a3a',sky:'#7ad0ff',music:'lane',boss:'TRACTOR RUSH'},
 {name:'MARKET TOWN',grass:['#8ac860','#7ab850'],road:'#4a4a58',water:['#3a8ad0','#2a6ab0'],hedge:'#7a4a2a',sky:'#9ad8f0',music:'town',boss:'MARKET DAY RUSH'},
 {name:'AUTUMN WOODS',grass:['#c8a050','#b89040'],road:'#5a4a48',water:['#4a8ac0','#3a6aa0'],hedge:'#8a3a1a',sky:'#ffb070',music:'woods',boss:'HARVEST RUSH'}];
const UPG={
 calm:{name:'CALM TRAFFIC',desc:'CARS AND LOGS 3% SLOWER',cost:[60,160,380,760,1400]},
 lucky:{name:'LUCKY PAWS',desc:'MORE GOLDEN APPLES',cost:[70,180,420,820,1500]},
 time:{name:'EXTRA TIME',desc:'+4 S PER ROUND',cost:[90,220,500,980,1700]},
 forager:{name:'FORAGER',desc:'+10% POINTS',cost:[80,200,460,900,1600]}};
const UKEYS=['calm','lucky','time','forager'];
const SKINS=[
 {id:'classic',name:'CLASSIC',cost:0,a:'#8a5a3a',b:'#c89a6a',hat:null},
 {id:'cap',name:'BASEBALL CAP',cost:150,a:'#8a5a3a',b:'#c89a6a',hat:'cap'},
 {id:'snowy',name:'SNOWY',cost:300,a:'#e0e4f0',b:'#ffffff',hat:null},
 {id:'punk',name:'PUNK',cost:450,a:'#9a6ae8',b:'#ffcf9a',hat:'mohawk'},
 {id:'crown',name:'ROYAL',cost:900,a:'#6a3a2a',b:'#c89a6a',hat:'crown'},
 {id:'gold',name:'GOLDEN',cost:1200,a:'#e0a820',b:'#fff0a0',hat:null}];
const BOOSTERS={slow:{name:'SLOW-MO',desc:'8 S OF SLOW TRAFFIC',cost:40},shield:{name:'BUBBLE',desc:'8 S: NOTHING CAN HURT YOU',cost:50}};
/* ---------- levels: 3 zones x 10 ---------- */
const LTYPE=['home','home','berry','score','home','berry','score','home','score','rush'];
function baseGear(p){return{calm:p,lucky:p,time:0,forager:0}}
function makeLanes(seed,d,p,o){o=o||{};const r=mulberry32(seed);const lanes=[];
 const nW=o.nWater!=null?o.nWater:5,nR=o.nRoad!=null?o.nRoad:6;
 for(let row=0;row<ROWS;row++){let L={row,type:'grass',v:0,objs:[]};
  if(row===0)L.type='home';
  else if(row>=1&&row<=5&&(6-row)<=nW){const dir=row%2?1:-1;const v=dir*lerp(.8,1.6,d)*(.8+r()*.4)*(row===1?.7:1);const objs=[];let pos=r()*2;const lily=p>=1&&row===2+(p>=2?0:1);
   while(pos<WRAP-1){const len=lily?2+Math.floor(r()*2):2+Math.floor(r()*3)+(d<.3||row===1?1:0);if(pos+len>WRAP)break;objs.push({o:pos,len,kind:lily?'lily':'log'});pos+=len+1+Math.floor(r()*(d<.3?2:3))}
   L={row,type:'water',v,objs,sink:r()}}
  else if(row>=7&&row<=12&&(row-6)<=nR){const dir=row%2?-1:1;const v=dir*lerp(1.1,2.4,d)*(.75+r()*.5)*(o.rush?1.15:1);const objs=[];let pos=r()*3;const big=(p>=1||o.rush)&&row===8;
   while(pos<WRAP-1){const len=big?3:(r()<.25+d*.3?2:1);if(pos+len>WRAP)break;objs.push({o:pos,len,kind:len===3?'bus':len===2?'truck':'car',c:Math.floor(r()*5)});pos+=len+Math.max(2.8,lerp(5.5,3,d)+r()*2.5)}
   L={row,type:'road',v,objs}}
  lanes.push(L)}
 if(o.fox){lanes[6].fox={v:lerp(1.1,1.8,d)}}
 return lanes}
function levelSpec(id){const p=Math.floor(id/10),i=id%10,d=id/29;const type=LTYPE[i];
 const nW=id<1?0:id<2?2:id<4?3:5,nR=id<1?3:id<3?4:6;
 return{id,mode:'level',zone:p,idx:i,type,seed:5000+id*7919,dur:type==='rush'?100:90,d,lanes:makeLanes(6000+id*31,d,p,{nWater:nW,nRoad:nR,fox:p>=1&&i>=4||p===2,rush:type==='rush'}),
  gold:type==='berry'?.2:.08,berries:type==='berry'?4:2}}
function endlessSpec(){return{id:-1,mode:'endless',zone:0,type:'endless',seed:(Math.random()*1e9)|0,dur:0,d:.2,lanes:null,gold:.08,berries:2}}
function dailySpec(key,maxP){const h=hashStr('hog'+key);const p=h%(maxP+1);const d=.25+((h>>>8)%50)/100;
 return{id:-2,mode:'daily',zone:p,type:'score',seed:h%1e9,dur:90,d,lanes:makeLanes(h%99991,d,p,{fox:p>=1}),gold:.08,berries:2,daily:key,dd:d}}
function goalOf(sp){if(sp.mode==='daily')return CAL.daily(sp.dd,sp.zone);return CAL.goal[sp.id]||5}
function objText(sp){switch(sp.type){case'home':return'GET '+goalOf(sp)+' HEDGEHOGS HOME';case'berry':return'PICK UP '+goalOf(sp)+' BERRIES';case'score':return'SCORE '+goalOf(sp)+' POINTS';
 case'rush':return ZONES[sp.zone].boss+': GET '+goalOf(sp)+' HOME IN FAST TRAFFIC';case'endless':return'3 HEARTS. TRAFFIC GETS FASTER EVERY CROSSING'}return''}
/* ---------- save ---------- */
const SAVE_KEY='hedgehogHighway.v1';
const store=(()=>{let mem={};try{const t='__hhw';localStorage.setItem(t,'1');localStorage.removeItem(t);return{get:k=>localStorage.getItem(k),set:(k,v)=>localStorage.setItem(k,v),del:k=>localStorage.removeItem(k)}}catch(e){return{get:k=>mem[k]||null,set:(k,v)=>{mem[k]=v},del:k=>{delete mem[k]}}}})();
const DEFKEYS={up:'ArrowUp',down:'ArrowDown',left:'ArrowLeft',right:'ArrowRight',up2:'KeyW',down2:'KeyS',left2:'KeyA',right2:'KeyD',boost:'KeyB',pause:'Escape'};
const KACT=['up','down','left','right','up2','down2','left2','right2','boost','pause'];
function defSave(){return{v:1,coins:30,total:0,homes:0,
 settings:{music:true,sfx:true,vib:true,pad:true},keys:Object.assign({},DEFKEYS),stars:new Array(30).fill(0),best:new Array(30).fill(0),
 gear:{calm:0,lucky:0,time:0,forager:0},boost:{slow:1,shield:1},own:{classic:1},skin:'classic',
 seen:{},tutorial:false,daily:{d:'',done:false,stars:0},endless:{top:[]},runsSinceAd:0,fails:{}}}
let SAVE=defSave();
function adoptSave(o){const d=defSave();const n=Object.assign(d,o);for(const k of['settings','keys','gear','boost','own','seen','daily','endless','fails'])n[k]=Object.assign(d[k],o[k]||{});
  for(const k of['stars','best']){if(!Array.isArray(n[k])||n[k].length!==30)n[k]=new Array(30).fill(0)}
  if(!Array.isArray(n.endless.top))n.endless.top=[];if(!SKINS.find(h=>h.id===n.skin))n.skin='classic';SAVE=n}
function loadSave(){try{const r=store.get(SAVE_KEY);if(r)adoptSave(JSON.parse(r))}catch(e){SAVE=defSave()}}
function writeSave(){try{const j=JSON.stringify(SAVE);store.set(SAVE_KEY,j);cloudPut(j)}catch(e){}}
/* ---------- RUN cloud save (RUN appStorage; keys must NOT contain periods) ---------- */
const VER='1.1.0';
const CLOUD_KEY='hedgehogHighway_v1';const CLOUD={st:'off'};
function saveScore(o){try{let s=(o&&+o.total)||0;const st=o&&o.stars;if(Array.isArray(st))for(const v of st)s+=(+v||0)*1000;return s}catch(e){return 0}}
function cloudPut(j){try{const S=window.HHStorage;if(!S||!S.active||CLOUD.st==='off')return;S.set(CLOUD_KEY,j);if(CLOUD.st!=='ready')S.cacheSet(CLOUD_KEY,j)}catch(e){}}
function zoneUnlocked(p){return p===0||SAVE.stars[p*10-1]>0}
function levelUnlocked(id){return id===0||SAVE.stars[id-1]>0}
function totalStars(){return SAVE.stars.reduce((a,b)=>a+b,0)}
function highZone(){let g=0;for(let i=1;i<3;i++)if(zoneUnlocked(i))g=i;return g}
function gearFor(sp,own){const o=own||SAVE.gear;if(sp.mode==='level'){const b=baseGear(sp.zone);const r={};for(const k of UKEYS)r[k]=Math.max(o[k]||0,b[k]);return r}return Object.assign({},o)}

/* generated by tools/calib.mjs - do not edit by hand */
const CAL={goal:[7,7,10,332,8,20,290,8,292,9,8,8,20,230,8,19,263,7,217,8,8,7,18,231,8,19,264,6,226,8],dly:[[382,347,344,292,414,281,340,347,370,246,339,248,285,323,262,126,320,354,227,347,339,239,250,322,278,350,127,342,349,346,192,309,299,262,326,341,255,251,313,246,242,343,247,142,283,288,286,221,335,322],[251,349,238,329,283,254,298,244,194,250,334,244,293,232,273,298,209,254,330,331,227,247,204,220,306,226,292,295,114,245,251,292,330,228,257,322,230,234,292,322,259,242,246,246,211,292,307,298,286,306],[346,364,343,326,282,261,320,246,322,250,337,256,297,198,248,243,296,225,270,318,305,258,280,203,263,161,338,239,203,293,209,243,266,158,218,323,247,234,286,226,236,311,252,260,242,266,235,126,313,310]],daily(d,g){const k=Math.round((d-.25)*100);return this.dly[g][k]||40}};

/* Hedgehog Highway - deterministic round simulation (no DOM; also run by node bots) */
function newWorld(sp,opt){opt=opt||{};const gear=opt.gear||gearFor(sp);const rng=mulberry32(opt.seed!=null?opt.seed:sp.seed);const mercy=Math.min(3,opt.mercy||0);
 const w={sp,gear,rng,mercy,t:0,dur:sp.dur?sp.dur+4*gear.time+5*mercy:0,left:0,score:0,homesN:0,berriesN:0,golds:0,crossings:0,
  hearts:3+(mercy>=2?1:0),maxHearts:3+(mercy>=2?1:0),row:START_ROW,x:START_X,best:START_ROW,cd:0,queue:null,face:'up',hopT:0,
  homes:[0,0,0,0,0],lanes:null,ph:[],foxPh:0,items:[],itemT:1.5,inv:0,freeze:0,slowT:0,shieldT:0,ev:[],over:false,won:false,why:'',conts:0,coinsGold:0,golden:!!opt.golden,think:null,hurry:HURRY};
 w.left=w.dur;setLanes(w,sp.lanes||makeLanes(w.rng()*1e9|0,.2,0,{fox:false}));return w}
function setLanes(w,lanes){w.lanes=lanes;w.ph=lanes.map(()=>w.rng()*WRAP);w.foxPh=w.rng()*24}
function speedF(w){return(1-.03*w.gear.calm)*(w.slowT>0?.5:1)}
function objsAt(w,L,dt){const ph=w.ph[L.row]+L.v*speedF(w)*(dt||0);return L.objs.map(o=>{let x=((o.o+ph)%WRAP+WRAP)%WRAP-3;return{x,len:o.len,kind:o.kind,c:o.c}})}
function lilyUp(w,L,dt){return((w.t+(dt||0))*.22+L.sink)%1<.74}
function foxX(w,dt){const L=w.lanes[6];if(!L.fox)return null;const p=((w.foxPh+L.fox.v*speedF(w)*(dt||0))%24+24)%24;return p<12?p:24-p}
/* is a hedgehog at (row,x) safe at time t+dt (x already moved by rides)? */
function hazardAt(w,row,x,dt){const L=w.lanes[row];if(!L)return null;const a=x+.3,b=x+.7,c=x+.5;
 if(L.type==='road'){for(const o of objsAt(w,L,dt))if(a<o.x+o.len-.05&&b>o.x+.05)return'squash';return null}
 if(L.type==='water'){if(x<-.45||x>COLS-.55)return'swept';const sink=L.objs[0]&&L.objs[0].kind==='lily'&&!lilyUp(w,L,dt);for(const o of objsAt(w,L,dt))if(c>=o.x-.18&&c<=o.x+o.len+.18)return sink?'splash':null;return'splash'}
 if(L.fox){const f=foxX(w,dt);if(f!=null&&a<f+.9&&b>f+.1)return'fox'}
 return null}
/* bot helper: how long can the hedgehog stay put (riding a log if on one)? */
function probe(w,row,x,T){const L=w.lanes[row];const vx=L.type==='water'?L.v*speedF(w):0;for(let s=0;s<=T+1e-6;s+=.05){if(hazardAt(w,row,x+vx*s,s))return s}return T}
function hop(w,dir){if(w.over||w.freeze>0)return false;if(w.cd>0){w.queue=dir;return false}
 let r=w.row,x=w.x;w.face=dir;
 if(dir==='up')r--;else if(dir==='down')r=Math.min(START_ROW,r+1);else x=clamp(x+(dir==='left'?-1:1),w.lanes[r].type==='water'?-.4:0,w.lanes[r].type==='water'?COLS-.6:COLS-1);
 if(r===0){const col=Math.round(w.x);const bi=BURROWS.indexOf(col);
  if(bi<0||Math.abs(w.x-col)>.45||w.homes[bi]){w.ev.push({e:'bump',x:w.x,row:1});w.cd=.15;return false}
  home(w,bi);return true}
 if(w.lanes[r].type!=='water')x=Math.round(clamp(x,0,COLS-1));
 w.row=r;w.x=x;w.cd=.15;w.hopT=.15;w.ev.push({e:'hop',dir});
 if(r<w.best){w.best=r;addPts(w,1)}
 for(let i=w.items.length-1;i>=0;i--){const it=w.items[i];if(it.row===r&&Math.abs(it.x-x)<.6){w.items.splice(i,1);pickup(w,it)}}
 return true}
function addPts(w,n){const p=Math.round(n*(1+.1*w.gear.forager)*(w.golden?1.5:1));w.score+=p;return p}
function pickup(w,it){if(it.gold){const p=addPts(w,8);w.golds++;w.coinsGold+=3;if(w.sp.type==='berry')w.berriesN++;w.ev.push({e:'gold',x:it.x,row:it.row,pts:p})}else{const p=addPts(w,3);w.berriesN++;w.ev.push({e:'berry',x:it.x,row:it.row,pts:p})}checkGoal(w)}
function home(w,bi){w.homes[bi]=1;w.homesN++;const tb=Math.max(0,Math.round(w.left?Math.min(10,w.left/9):5));const p=addPts(w,10+tb);w.ev.push({e:'home',bi,pts:p});
 if(w.homes.every(Boolean)){w.homes=[0,0,0,0,0];const b=addPts(w,20);w.ev.push({e:'allhome',pts:b})}
 w.crossings++;w.hurry=Math.max(15,HURRY-w.crossings*.5);respawn(w,false);
 if(w.sp.mode==='endless'){const d=Math.min(1.8,.2+w.crossings*.08);setLanes(w,makeLanes(w.rng()*1e9|0,d,w.crossings%3,{fox:w.crossings>=4}));w.ev.push({e:'newmap',zone:w.crossings%3})}
 checkGoal(w)}
function respawn(w,dead){w.row=START_ROW;w.x=START_X;w.best=START_ROW;w.queue=null;w.cd=dead?0:.2;w.face='up';if(dead){w.inv=1.5;w.freeze=.7}}
const HURRY=30;
function die(w,why){if(w.over)return;w.hearts--;w.ev.push({e:'die',why,x:w.x,row:w.row});if(w.hearts<=0){endRound(w,false,'crash');return}respawn(w,true)}
function spawnItem(w){const rows=[];for(const L of w.lanes)if(L.type==='grass'||L.type==='road')if(L.row>0&&L.row<START_ROW)rows.push(L.row);if(!rows.length)return;
 const near=w.sp.type==='berry'?rows.filter(r=>r<w.row&&r>=w.row-4):[];for(let k=0;k<20;k++){const pool=near.length&&w.rng()<.6?near:rows;const row=pool[Math.floor(w.rng()*pool.length)],x=Math.floor(w.rng()*COLS);if(w.items.some(i=>i.row===row&&i.x===x))continue;
  const gold=w.rng()<w.sp.gold*(1+.35*w.gear.lucky);w.items.push({row,x,gold,born:w.t,life:gold?9+1.5*w.gear.lucky:14});w.ev.push({e:'item',gold});return}}
function checkGoal(w){const sp=w.sp;if(sp.mode==='endless'||sp.cal)return;const g=goalOf(sp);
 if((sp.type==='home'||sp.type==='rush')&&w.homesN>=g)endRound(w,true,'goal');
 if(sp.type==='berry'&&w.berriesN>=g)endRound(w,true,'goal');
 if(sp.type==='score'&&w.score>=g)endRound(w,true,'goal')}
function step(w,dt){if(w.over)return;w.t+=dt;if(w.dur)w.left=Math.max(0,w.dur-w.t);w.inv=Math.max(0,w.inv-dt);w.slowT=Math.max(0,w.slowT-dt);w.shieldT=Math.max(0,w.shieldT-dt);w.hopT=Math.max(0,w.hopT-dt);
 if(w.sp.mode==='endless'&&!(w.freeze>0)){w.hurry-=dt;if(w.hurry<=0){w.hurry=HURRY;die(w,'hurry');if(w.over)return}}
 const sf=speedF(w);for(const L of w.lanes)w.ph[L.row]+=L.v*sf*dt;if(w.lanes[6].fox)w.foxPh+=w.lanes[6].fox.v*sf*dt;
 for(let i=w.items.length-1;i>=0;i--)if(w.t-w.items[i].born>w.items[i].life){w.items.splice(i,1)}
 w.itemT-=dt;if(w.itemT<=0){w.itemT=w.sp.type==='berry'?1:2.5;if(w.items.length<w.sp.berries)spawnItem(w)}
 if(w.freeze>0){w.freeze-=dt;return}
 const L=w.lanes[w.row];if(L.type==='water')w.x+=L.v*sf*dt;
 if(w.cd>0){w.cd-=dt;if(w.cd<=0&&w.queue){const q=w.queue;w.queue=null;hop(w,q)}}
 else if(w.think)w.think(w);
 if(w.over)return;
 const hz=hazardAt(w,w.row,w.x,0);if(hz&&w.inv<=0&&w.shieldT<=0)die(w,hz);
 else if(hz&&L.type==='water'&&(w.x<-.45||w.x>COLS-.55))die(w,'swept');
 if(!w.over&&w.dur&&w.t>=w.dur)endRound(w,false,'time')}
function endRound(w,won,why){if(w.over)return;w.over=true;w.won=won;w.why=why;w.ev.push({e:won?'win':'lose',why})}
function continueRun(w){if(w.conts>=(w.sp.mode==='endless'?1:2))return false;w.conts++;w.over=false;w.won=false;
 if(w.why==='time'&&w.dur){w.dur+=15;w.left=w.dur-w.t}if(w.why==='crash'){w.hearts=1;respawn(w,true)}w.why='';return true}
function useBoost(w,k){if(k==='slow')w.slowT=8;else if(k==='shield')w.shieldT=8;w.ev.push({e:'boost',k})}
function starsFor(w){if(!w.won||w.sp.mode==='endless')return 0;const lost=w.maxHearts-w.hearts;return lost<=0?3:lost===1?2:1}
function coinsFor(w){if(w.sp.mode==='endless')return Math.floor(w.score/2)+w.coinsGold;return Math.round(w.score*.5)+w.coinsGold+(w.won?25:0)}

/* Hedgehog Highway - runtime chiptune road-trip tunes (menu + one loop per zone + rush) + SFX. DSP is pure JS (Float32 buffers, also exported to WAV by node tools);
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
 menu:{name:'Hedgerow Hello',bpm:104,root:60,scale:SCALES.major,progs:[[0,3,4,0],[0,5,3,4],[3,4,0,5],[0,3,4,4]],swing:.3,duty:.25,drum:3,seed:9101,padWave:'tri',padV:.06,arpWave:'pulse',arpV:.04,leadWave:'tri',leadV:.16,vib:.014,bassSet:[5,4,5],bassV:.2,echo:.22,echoG:.25},
 lane:{name:'Country Lane Trot',bpm:126,root:62,scale:SCALES.major,progs:[[0,4,3,4],[0,3,4,0],[5,3,4,4],[0,4,5,3]],swing:.2,duty:.25,drum:1,seed:9202,leadWave:'pulse',leadV:.13,bassSet:[2,0,2],bassV:.22,arpV:.04,padV:.05,echo:.12,echoG:.2},
 town:{name:'Market Town Shuffle',bpm:118,root:59,scale:SCALES.mixo,progs:[[0,6,3,0],[0,3,6,4],[3,6,0,4],[0,6,4,3]],swing:.3,duty:.125,drum:2,seed:9303,leadWave:'pulse',leadV:.13,vib:.016,bassSet:[1,3,1],bassV:.21,arpV:.04,arpOct:24,echo:.2,echoG:.24},
 woods:{name:'Autumn Woods Wander',bpm:110,root:57,scale:SCALES.dorian,progs:[[0,3,0,4],[0,5,3,4],[5,3,0,4],[0,3,5,4]],swing:.22,duty:.25,drum:3,seed:9404,leadWave:'tri',leadV:.16,vib:.02,padWave:'sin',padV:.07,arpWave:'tri',arpV:.045,arpOct:24,bassSet:[0,5,2],bassV:.22,echo:.26,echoG:.28},
 rush:{name:'Rush Hour Scramble',bpm:140,root:55,scale:SCALES.minor,progs:[[0,5,3,4],[0,3,5,4],[5,3,4,4],[0,6,5,4]],swing:.06,duty:.25,drum:1,seed:9505,leadWave:'saw',leadV:.1,vib:.01,bassSet:[2,0,2],bassV:.24,padWave:'saw',padV:.04,arpV:.04,echo:.14,echoG:.2}};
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
 hop:(b)=>{vb(b,0,.05,420,.2,'pulse',{duty:.25,f1:700,r:.02})},
 hop2:(b)=>{vb(b,0,.05,480,.2,'pulse',{duty:.25,f1:820,r:.02})},
 bump:(b)=>{vb(b,0,.06,160,.3,'pulse',{duty:.5,f1:110,r:.02})},
 berry:(b)=>{nz(b,0,.04,.2,{dec:.02,lp:.5});vb(b,0,.06,660,.24,'pulse',{duty:.5,f1:990,r:.03});vb(b,.05,.09,1320,.2,'pulse',{duty:.25,r:.05})},
 berry2:(b)=>{nz(b,0,.04,.2,{dec:.02,lp:.5});vb(b,0,.06,784,.24,'pulse',{duty:.5,f1:1175,r:.03});vb(b,.05,.12,1568,.2,'pulse',{duty:.125,r:.07,sus:.4,dec:.05})},
 gold:(b)=>{arpn(b,[1047,1319,1568,2093],0,.05,.2,.24,{duty:.125,r:.15,sus:.5,dec:.1});nz(b,0,.3,.12,{dec:.12,hp:1})},
 squash:(b)=>{nz(b,0,.3,.5,{dec:.1,lp:.4});kick(b,0,.7);vb(b,0,.25,300,.3,'saw',{f1:70,r:.1})},
 splash:(b)=>{nz(b,0,.5,.5,{dec:.16,lp:.3,sweep:.5});vb(b,.02,.2,600,.15,'sin',{f1:200,r:.1})},
 swept:(b)=>{nz(b,0,.4,.35,{dec:.15,lp:.25});vb(b,0,.4,500,.2,'tri',{f1:150,vib:.06,vibf:9,r:.1})},
 fox:(b)=>{vb(b,0,.3,140,.28,'saw',{vib:.08,vibf:30,r:.1});nz(b,0,.25,.2,{dec:.1,lp:.3})},
 honk:(b)=>{vb(b,0,.22,370,.16,'pulse',{duty:.5,r:.04});vb(b,0,.22,466,.12,'pulse',{duty:.5,r:.04})},
 home:(b)=>{arpn(b,[523,659,784,1047],0,.06,.14,.26,{duty:.25,r:.08})},
 allhome:(b)=>{arpn(b,[523,659,784,1047,1319,1568,2093],0,.07,.18,.26,{duty:.125,r:.1,sus:.5,dec:.15});kick(b,0,.5)},
 bubble:(b)=>{vb(b,0,.4,300,.25,'sin',{f1:1200,vib:.05,vibf:12,r:.15});vb(b,.1,.3,600,.12,'sin',{f1:1800,r:.1})},
 pop:(b)=>{vb(b,0,.06,900,.25,'sin',{f1:200,r:.02});nz(b,0,.05,.2,{dec:.02,hp:1})},
 respawn:(b)=>{arpn(b,[392,523,659],0,.07,.12,.22,{duty:.5,r:.05})},
 newmap:(b)=>{vb(b,0,.4,196,.3,'saw',{f1:262,r:.15});arpn(b,[392,523,659,784],.2,.07,.14,.22,{duty:.25})},
 lily:(b)=>{vb(b,0,.12,500,.15,'sin',{f1:300,r:.06})}};
const SFX_LEN={buy:.9,star:.9,win:1.6,lose:1.2,unlock:.7,gold:.5,slow:.8,timeup:.9,heart:.45,squash:.5,splash:.6,swept:.55,fox:.45,home:.45,allhome:.8,bubble:.55,newmap:.7,respawn:.45,honk:.3};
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


/* Hedgehog Highway - pixel art drawn in code: zones, roads, streams, vehicles, logs, fox, berries, hedgehog skins, icons */
function grad(y0,y1,a,b,n){n=n||10;const h=(y1-y0)/n;for(let i=0;i<n;i++)R(0,y0+i*h,W,h+1,mix(a,b,i/(n-1)))}
const CARC=['#ee5a4a','#4a8fe8','#ffcf3a','#4fd05a','#ee6ac0'];
const cellX=x=>FX+x*CELL,rowY=r=>FY+r*CELL;
function drawBg(z,t){const Z=ZONES[z];grad(0,FY,Z.sky,mix(Z.sky,'#ffffff',.55),8);
 if(z===0){for(let i=0;i<5;i++){const x=i*56-10;R(x,48,70,24,'#5cc040');R(x+8,42,54,8,'#6ad04a');R(x+20,38,30,6,'#7ae05a')}for(let x=2;x<W;x+=10){R(x,56,2,14,'#f0e0c0');}R(0,59,W,2,'#d8c8a0');R(0,65,W,2,'#d8c8a0');
  const cx_=((t*8)%(W+40))-20;R(cx_,14,18,5,'#ffffff');R(cx_+4,11,10,4,'#ffffff')}
 else if(z===1){const roofs=['#c8602a','#a8452a','#d0803a','#8a4a3a'];for(let i=0;i<8;i++){const x=i*28-4,h=22+(i*7)%12;R(x,FY-h,26,h,i%2?'#e8d8b8':'#f0e4cc');R(x-1,FY-h-6,28,7,roofs[i%4]);R(x+5,FY-h+6,5,6,'#4a8ac0');R(x+16,FY-h+6,5,6,'#4a8ac0');R(x+5,FY-h+6,5,1,'#a8d0ff')}
  for(let i=0;i<10;i++)R(i*22+((t*4)|0)%22,6,1,1,'#ffffff')}
 else{for(let i=0;i<9;i++){const x=i*26-6;R(x+10,40,4,FY-40,'#6a3a1a');R(x,26,24,18,['#e0702a','#c8402a','#e8a030'][i%3]);R(x+3,22,18,6,['#f08a3a','#e0583a','#f0c040'][i%3])}
  for(let i=0;i<6;i++){const lx=(i*41+t*10)%W,ly=(i*23+t*14)%FY;R(lx,ly,2,2,'#e0702a')}}
 R(0,FY-2,W,2,OUT)}
function drawLaneBg(w,L,t){const Z=ZONES[w.sp.zone];const y=rowY(L.row);
 if(L.type==='home'){R(0,y,W,CELL,Z.hedge);R(0,y,W,3,mix(Z.hedge,'#ffffff',.25));for(let x=0;x<W;x+=6)R(x+(L.row%2)*3,y+5+(x%12?0:4),3,3,mix(Z.hedge,'#000000',.25));
  BURROWS.forEach((c,i)=>{const bx=cellX(c);R(bx+1,y+2,14,13,'#3a2a1a');R(bx+3,y+4,10,11,'#1a120a');R(bx+1,y+2,14,2,mix(Z.grass[0],'#000000',.2));if(w.homes[i])drawHog(bx+8,y+10,SAVE.skin,'down',0,t,1)})}
 else if(L.type==='water'){R(0,y,W,CELL,Z.water[L.row%2]);for(let x=0;x<W;x+=16){const o=((t*L.v*CELL*.6)|0)%16;R(((x+o)%W+W)%W,y+5+(x/16%2)*6,5,1,mix(Z.water[0],'#ffffff',.4))}}
 else if(L.type==='road'){R(0,y,W,CELL,Z.road);const nxt=w.lanes[L.row+1];if(nxt&&nxt.type==='road')for(let x=2;x<W;x+=16)R(x,y+CELL-1,8,1,'#e8e0b0');
  const prv=w.lanes[L.row-1];if(!prv||prv.type!=='road')R(0,y,W,1,'#9a9aa8');if(!nxt||nxt.type!=='road')R(0,y+CELL-1,W,1,'#9a9aa8')}
 else{for(let c=-1;c<=COLS;c++)R(FX+c*CELL,y,CELL,CELL,Z.grass[(c+L.row+20)%2]);if(L.row===6||L.row===13){for(let c=0;c<COLS;c+=3){const fx=cellX(c)+((L.row*7+c*5)%10);R(fx,y+4+(c%2)*6,2,2,['#ffffff','#ffcf3a','#ee6ac0'][c%3])}}}}
function drawLog(o,y,lily,sinking,t){const x=cellX(o.x),w=o.len*CELL;
 if(lily){for(let i=0;i<o.len;i++){const lx=x+i*CELL+1;if(sinking&&Math.floor(t*8)%2){R(lx+3,y+5,10,7,'#2a7a4a');continue}R(lx,y+2,14,12,OUT);R(lx+1,y+3,12,10,'#4fd05a');R(lx+7,y+3,2,5,Z_W(y));R(lx+3,y+5,3,2,'#a8f5a0');if(i===0)R(lx+9,y+9,3,3,'#ff8ac0')}return}
 R(x,y+2,w,12,OUT);R(x+1,y+3,w-2,10,'#9a6a3a');R(x+1,y+3,w-2,2,'#c8925a');R(x+1,y+11,w-2,2,'#6a4220');
 for(let i=6;i<w-4;i+=11)R(x+i,y+6,4,1,'#6a4220');R(x+1,y+4,3,8,'#e0b07a');R(x+2,y+6,1,4,'#9a6a3a');R(x+w-4,y+4,3,8,'#e0b07a')}
function Z_W(){return'#3a9ae8'}
function drawVehicle(o,y,dir,t){const x=cellX(o.x),w=o.len*CELL,col=CARC[o.c%5];const f=dir>0;
 if(o.kind==='car'){R(x+1,y+3,14,10,OUT);R(x+2,y+4,12,8,col);R(x+(f?8:3),y+5,5,6,'#a8d0ff');R(x+(f?9:4),y+5,2,6,'#e8f4ff');R(x+2,y+4,12,1,mix(col,'#ffffff',.4));
  R(x+3,y+2,3,2,OUT);R(x+10,y+2,3,2,OUT);R(x+3,y+12,3,2,OUT);R(x+10,y+12,3,2,OUT);R(x+(f?14:1),y+5,1,2,'#fff0a0');R(x+(f?14:1),y+9,1,2,'#fff0a0')}
 else if(o.kind==='truck'){R(x+1,y+2,w-2,12,OUT);const cab=f?x+w-11:x+2;R(x+2,y+3,w-4,10,'#e8e4dc');R(cab,y+3,9,10,col);R(f?cab+5:cab+1,y+4,3,8,'#a8d0ff');R(x+2,y+3,w-4,1,'#ffffff');
  R(f?x+4:x+12,y+6,12,1,'#b8b4ac');R(f?x+4:x+12,y+9,12,1,'#b8b4ac');R(x+(f?w-2:1),y+5,1,2,'#fff0a0');R(x+(f?w-2:1),y+9,1,2,'#fff0a0')}
 else{R(x+1,y+1,w-2,14,OUT);R(x+2,y+2,w-4,12,'#ffb020');R(x+2,y+2,w-4,2,'#ffd070');for(let i=6;i<w-6;i+=7)R(x+i,y+4,5,8,'#a8d0ff');R(x+2,y+10,w-4,1,'#c88010');R(x+(f?w-3:2),y+4,1,8,'#a8d0ff')}}
function drawFox(fx,y,dir,t){const x=cellX(fx),l=Math.floor(t*8)%2,f=dir>0;
 R(x+1,y+5,14,8,OUT);R(x+2,y+6,12,6,'#ee7a2a');R(x+2,y+10,12,2,'#ffffff');R(f?x+11:x+1,y+2,5,7,OUT);R(f?x+12:x+2,y+3,3,5,'#ee7a2a');R(f?x+13:x+2,y+2,1,2,'#3a1a0a');R(f?x+15:x,y+6,1,1,OUT);R(f?x+13:x+3,y+4,1,1,OUT);
 R(f?x-3:x+14,y+5+l,5,4,'#ee7a2a');R(f?x-3:x+17,y+5+l,2,4,'#ffffff');R(x+3,y+12+l,2,2,OUT);R(x+10,y+13-l,2,2,OUT)}
function drawItem(it,t,wt){const x=cellX(it.x)+8,y=rowY(it.row)+8+Math.round(Math.sin(t*4+it.x)*1);const left=it.life-(wt-it.born);if(left<2.5&&Math.floor(t*8)%2)return;
 if(it.gold)iconApple(x,y,t);else iconBerry(x,y)}
function iconBerry(x,y,s){s=s||1;const r=(a,b,w_,h_,c)=>R(x+a*s,y+b*s,w_*s,h_*s,c);r(-5,-3,10,8,OUT);r(-4,-2,4,4,'#c83a6a');r(0,-2,4,4,'#a82a5a');r(-2,1,4,4,'#c83a6a');r(-3,-1,1,1,'#ffb0d0');r(1,-1,1,1,'#ffb0d0');r(-1,2,1,1,'#ffb0d0');r(-1,-5,2,3,'#3f9a34');r(1,-5,3,1,'#4fd05a')}
function iconApple(x,y,t,s){s=s||1;const r=(a,b,w_,h_,c)=>R(x+a*s,y+b*s,w_*s,h_*s,c);r(-5,-4,10,9,OUT);r(-4,-3,8,7,'#ffcf3a');r(-5,-2,10,5,'#ffcf3a');r(-3,-2,2,2,'#fff0a0');r(-3,3,6,1,'#c9921f');r(0,-7,1,3,'#7a4a24');r(1,-7,3,2,'#4fd05a');
 if(t!=null&&Math.floor(t*6)%2){r(-8,-6,1,3,'#ffffff');r(-9,-5,3,1,'#ffffff');r(6,-7,1,3,'#ffffff');r(5,-6,3,1,'#ffffff')}}
/* hedgehog sprites: o outline, A spines, d dark spines, l spine tips, B face/belly, e eye, n nose */
const HOG_BM={
 side:['....o.o.o.......','...olololo......','..oAdAdAdAo.....','.oAdAdAdAdAo....','oAdAdAdAdAdoo...','oAAdAdAdAdoBBo..','odAdAdAdAoBBBBo.','oAdAdAdAAoBBeBBo','oAAdAdAAoBBBBBBn','.oAAAAAAoBBBBBo.','..ooBoooooBBoo..','...oBo...oBo....','...oo.....oo....'],
 up:['...o.o.o.o....','..olololololo.','.oAdAdAdAdAdo.','oAdAdAdAdAdAdo','oAAdAdAdAdAdAo','odAdAdAdAdAdAo','oAdAdAdAdAdAdo','oAAdAdAdAdAdAo','.oAAdAdAdAdAo.','..oAAAAAAAAo..','...oBooooBo...','...oo....oo...'],
 down:['...o.o.o.o....','..olololololo.','.oAdAdAdAdAdo.','oAdAoooooodAdo','oAdoBBBBBBodAo','oAoBBBBBBBBoAo','oAoBeBBBBeBoAo','oAoBBBBBBBBoAo','.oAoBBnnBBoAo.','..oAoBBBBoAo..','...ooBooBoo...','...oo....oo...']};
const hogCache=new Map();
function hogImg(skinId,face){const k=skinId+'|'+face;let c=hogCache.get(k);if(c)return c;const sk=SKINS.find(s=>s.id===skinId)||SKINS[0];
 const bm=HOG_BM[face==='left'||face==='right'?'side':face];const flip=face==='left';const w=bm[0].length,h=bm.length;
 c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
 const col={o:OUT,A:sk.a,d:mix(sk.a,'#000000',.32),l:mix(sk.a,'#ffffff',.45),B:sk.b,e:'#10101a',n:'#10101a'};
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const ch=bm[j][i];if(ch==='.'||!col[ch])continue;g.fillStyle=col[ch];g.fillRect(flip?w-1-i:i,j,1,1)}
 if(face==='down'||face==='right'||face==='left'){const ex=face==='down'?[4,9]:[flip?w-1-12:12];g.fillStyle='#ffffff';for(const x of ex)g.fillRect(x,face==='down'?6:7,1,1)}
 hogCache.set(k,c);return c}
/* hedgehog: (x,y) = centre; face up/down/left/right; sq = hop lift 0..1 */
function drawHog(x,y,skinId,face,sq,t,sc){const sk=SKINS.find(s=>s.id===skinId)||SKINS[0];sc=sc||1;const img=hogImg(skinId,face);const lift=Math.round((sq||0)*3);
 const w=img.width*sc,h=img.height*sc;const x0=Math.round(x-w/2),y0=Math.round(y-h/2-lift*sc);
 if(lift){cx.globalAlpha=.25;R(x-5*sc,y+5*sc,10*sc,2*sc,'#000000');cx.globalAlpha=1}
 cx.drawImage(img,x0,y0,w,h);
 const side=face==='left'||face==='right';const hx=side?(face==='right'?-2:2):0;const r=(a,b,w_,h_,c)=>R(x+(a+hx)*sc,y0+b*sc,w_*sc,h_*sc,c);
 if(sk.hat==='cap'){r(-5,-2,10,4,OUT);r(-4,-2,8,3,'#ee3a3a');r(face==='left'?-8:face==='right'?4:-3,1,5,2,'#ee3a3a')}
 else if(sk.hat==='mohawk'){for(let i=-2;i<=2;i++)r(i*2-1,-4+Math.abs(i),2,5-Math.abs(i),'#ff4da0')}
 else if(sk.hat==='crown'){r(-5,-3,10,5,OUT);r(-4,-2,8,3,'#ffcf3a');r(-4,-4,2,2,'#ffcf3a');r(-1,-4,2,2,'#ffcf3a');r(2,-4,2,2,'#ffcf3a');r(-1,-1,2,1,'#ee3a3a')}
 if(sk.id==='gold'&&t!=null&&Math.floor(t*6)%2)r(-3,4,1,1,'#ffffff')}
function drawWorld(w,t,o){o=o||{};const wt=w.t;
 for(const L of w.lanes)drawLaneBg(w,L,t);
 for(const L of w.lanes){const y=rowY(L.row);if(L.type==='water'){const lily=L.objs[0]&&L.objs[0].kind==='lily';const sinking=lily&&(!lilyUp(w,L)||!lilyUp(w,L,.6));for(const ob of S_objs(w,L))drawLog(ob,y,lily,sinking,t)}}
 for(const it of w.items)drawItem(it,t,wt);
 for(const L of w.lanes){const y=rowY(L.row);if(L.type==='road')for(const ob of S_objs(w,L))drawVehicle(ob,y,L.v,t);if(L.fox){const f=foxX(w);if(f!=null){const f2=foxX(w,.05);drawFox(f,y,f2>=f?1:-1,t)}}}
 if(!w.over||o.showHog){const blink=w.inv>0&&Math.floor(t*12)%2;if(!blink&&!(w.freeze>0)){const hx=cellX(w.x)+8,hy=rowY(w.row)+8;const sq=w.hopT>0?Math.sin(w.hopT/.15*Math.PI):0;drawHog(hx,hy,SAVE.skin,w.face,sq,t);
  if(w.shieldT>0){cx.globalAlpha=.45+.2*Math.sin(t*10);R(hx-10,hy-9,20,18,'#a8e0ff');cx.globalAlpha=1;R(hx-6,hy-8,3,2,'#ffffff')}}}
 // side fade so wrapped objects slide in nicely
 R(0,FY,FX,ROWS*CELL,OUT);R(FX+COLS*CELL,FY,W-FX-COLS*CELL,ROWS*CELL,OUT)}
function S_objs(w,L){return objsAt(w,L)}
function iconCoin(x,y,s){s=s||1;R(x-3*s,y-4*s,6*s,8*s,OUT);R(x-4*s,y-3*s,8*s,6*s,OUT);R(x-3*s,y-3*s,6*s,6*s,'#ffcf3a');R(x-2*s,y-2*s,2*s,2*s,'#fff0a0');R(x,y-2*s,1*s,4*s,'#c9921f')}
function iconClock(x,y){R(x-4,y-4,9,9,OUT);R(x-3,y-3,7,7,'#fff');R(x,y-2,1,3,OUT);R(x,y,2,1,OUT)}
function iconHome(x,y){R(x-5,y-1,11,7,OUT);R(x-4,y,9,5,'#3a2a1a');R(x-2,y+1,5,4,'#1a120a');R(x-6,y-3,13,3,'#3f9a34')}
function titleLogo(t){const b=Math.round(Math.sin(t*2)*2);T('HEDGEHOG',W/2,22+b,3,'#ffcf3a','c',{c:'#6a3a1a'});T('HIGHWAY',W/2,48+b,4,'#ffffff','c',{c:'#3a3a4a'})}
/* a little title scene: road strip with a car and a hedgehog trotting across */
function titleScene(t,y){R(0,y,W,30,'#5a5a66');R(0,y,W,1,'#9a9aa8');R(0,y+29,W,1,'#9a9aa8');for(let x=((t*30)|0)%16-16;x<W;x+=16)R(x,y+14,8,1,'#e8e0b0');
 const cx_=W+30-((t*70)%(W+80));drawVehicle({x:(cx_-FX)/CELL,len:1,kind:'car',c:0},y+7,-1,t);
 const hx=((t*22)%(W+40))-20;const sq=Math.abs(Math.sin(t*8));drawHog(hx,y+15,SAVE.skin,'right',sq*.6,t)}

/* Hedgehog Highway - menu screens (drawn in a 216x384 layout, centred vertically) */
const KNAME={up:'UP',down:'DOWN',left:'LEFT',right:'RIGHT',up2:'UP (ALT)',down2:'DOWN (ALT)',left2:'LEFT (ALT)',right2:'RIGHT (ALT)',boost:'BOOSTER',pause:'PAUSE'};
function keyLabel(code){if(!code)return'-';return code.replace(/^Key/,'').replace(/^Digit/,'').replace(/^Arrow/,'').replace(/^Numpad/,'NUM').replace('Escape','ESC').replace('Space','SPACE').replace('Enter','ENTER').replace('Backspace','BKSP').replace('Shift','SHIFT').replace('Control','CTRL').toUpperCase().slice(0,7)}
function coinsHud(x,y){x=x==null?W-74:x;y=y==null?6:y;panel(x,y,68,16,'#3a2a1a');iconCoin(x+10,y+8);T(String(SAVE.coins),x+62,y+5,1,'#ffe080','r')}
function drawTitle(){drawBg(0,G.t);R(0,FY,W,H,ZONES[0].grass[1]);for(let y=FY;y<H;y+=16)for(let x=0;x<W;x+=16)if(((x+y)/16)%2)R(x,y,16,16,ZONES[0].grass[0]);
 titleLogo(G.t);titleScene(G.t,104);
 let y=150;const b=(id,l,cb,o)=>{btn(id,38,y,140,24,l,cb,o);y+=29};
 b('play','PLAY',()=>go('map'),{col:'green'});b('endless','RUSH HOUR',()=>openEndless(),{col:'orange'});
 b('daily','DAILY TRIP',()=>openDaily(),{col:'blue'});b('shop','HEDGE SHOP',()=>go('shop'),{col:'yellow'});
 btn('how',38,y,68,22,'HOW TO',()=>{G.page=0;go('how')},{col:'purple',sc:1});btn('settings',110,y,68,22,'SETTINGS',()=>go('settings'),{col:'grey',sc:1});
 coinsHud(W/2-34,300);T('HOMES '+SAVE.homes,W/2,322,1,'#ffffff','c');T('MADE BY RETROGAMINGDAD',W/2,368,1,'#ffffff','c')}
function drawMap(){const g=G.gsel;drawBg(g,G.t);R(0,FY,W,H,ZONES[g].grass[1]);dim(.25);ttl(ZONES[g].name,10);
 for(let i=0;i<3;i++){const un=zoneUnlocked(i);btn('g'+i,8+i*68,36,64,20,un?'ZONE '+(i+1):'LOCKED',()=>{G.gsel=i;Audio_.play('click');Audio_.music(ZONES[i].music)},{col:i===g?'green':'dark',sc:1,dis:!un})}
 for(let i=0;i<10;i++){const id=g*10+i,un=zoneUnlocked(g)&&levelUnlocked(id);const x=14+(i%2)*98,y=66+Math.floor(i/2)*54;
  btn('lv'+id,x,y,90,46,'',()=>openLevel(id),{col:i===9?'red':'yellow',dis:!un});
  if(un){T((i===9?'RUSH ':'LEVEL ')+(id+1),x+45,y+6,1,'#fff','c');T(typeShort(levelSpec(id)),x+45,y+16,1,'#fff6d0','c');for(let s=0;s<3;s++)iconStar(x+29+s*16,y+34,SAVE.stars[id]>s,1)}
  else iconLock(x+45,y+22)}
 T('STARS '+totalStars()+'/90',W/2,342,1,'#fff','c');backBtn(()=>go('title'))}
function typeShort(sp){return{home:goalOf(sp)+' HOMES',berry:goalOf(sp)+' BERRIES',score:'SCORE '+goalOf(sp),rush:'RUSH HOUR'}[sp.type]}
function drawPre(){const sp=G.spec;drawBg(sp.zone,G.t);R(0,FY,W,H,ZONES[sp.zone].grass[1]);dim(.45);
 ttl(sp.mode==='daily'?'DAILY TRIP':sp.mode==='endless'?'RUSH HOUR':'LEVEL '+(sp.id+1),18);
 panel(12,50,192,92,'#2a3560');wrap(objText(sp),30).forEach((l,i)=>T(l,W/2,60+i*11,1,'#fff','c'));
 T(ZONES[sp.zone].name,W/2,86,1,'#a8f5a0','c');
 if(sp.mode!=='endless')T('3 STARS: NO BUMPS',W/2,100,1,'#ffd23c','c');
 if(sp.mode==='endless')T('BEST '+(SAVE.endless.top[0]?SAVE.endless.top[0].s:0),W/2,100,1,'#ffd23c','c');
 if(sp.mode==='daily')T(SAVE.daily.d===todayKey()&&SAVE.daily.done?'DONE TODAY - PLAY FOR FUN':'FIRST WIN TODAY: +60 COINS',W/2,122,1,'#a8f5a0','c');
 if(sp.mode==='level'&&(SAVE.fails[sp.id]||0)>0){const m=Math.min(3,SAVE.fails[sp.id]);T('KEEP AT IT! +'+m*5+' S'+(m>=2?', +1 HEART':'')+' BONUS',W/2,122,1,'#a8f5a0','c')}
 T('BRING A BOOSTER',W/2,152,1,'#fff','c');
 ['none','slow','shield'].forEach((k,i)=>{const n=k==='none'?0:SAVE.boost[k];btn('b_'+k,10+i*66,164,62,30,k==='none'?'NONE':BOOSTERS[k].name,()=>{if(k!=='none'&&!n){Audio_.play('nope');toast('BUY BOOSTERS IN THE HEDGE SHOP');return}G.boostSel=k;Audio_.play('click')},{col:G.boostSel===k?'green':'dark',sc:1,sub:k==='none'?'':'X'+n})});
 btn('golden',22,204,172,30,G.golden?'GOLDEN ACORN READY!':'GOLDEN ACORN',()=>{if(G.golden)return;watchRewarded('golden_acorn',()=>{G.golden=true;Audio_.play('gold')})},{col:G.golden?'yellow':'orange',sc:1,sub:G.golden?'+50% POINTS THIS ROUND':'WATCH AD: +50% POINTS'});
 btn('start',38,250,140,32,'START',()=>startRun(),{col:'green',sc:3});
 backBtn(()=>go(sp.mode==='level'?'map':'title'))}
function wrap(s,n){const out=[];let cur='';for(const w of s.split(' ')){if((cur+' '+w).trim().length>n){out.push(cur.trim());cur=w}else cur+=' '+w}if(cur.trim())out.push(cur.trim());return out}
function drawResult(){const r=G.res,sp=G.spec;drawBg(sp.zone,G.t);R(0,FY,W,H,ZONES[sp.zone].grass[1]);dim(.5);
 const won=r.won;ttl(sp.mode==='endless'?'RUSH OVER':won?'SAFE AND SOUND!':'OH NO...',20,won?'#ffd23c':'#ffb0a0');
 panel(16,52,184,150,'#2a3560');
 if(sp.mode!=='endless'){for(let s=0;s<3;s++)iconStar(76+s*32,76,r.stars>s&&G.t-r.t0>.4+s*.35,2)}
 T('SCORE '+r.score,W/2,98,2,'#fff','c');fitText('HOMES '+r.homes+'  BERRIES '+r.berries+'  APPLES '+r.golds,W/2,120,180,{pad:4,sc:1,col:'#cfe0ff'});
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
function goalShort(sp){return sp.type==='berry'?'NEEDED '+goalOf(sp)+' BERRIES':sp.type==='score'?'NEEDED '+goalOf(sp)+' POINTS':'NEEDED '+goalOf(sp)+' HOMES'}
function drawShop(){drawBg(0,G.t);R(0,FY,W,H,ZONES[0].grass[1]);dim(.4);ttl('HEDGE SHOP',12);coinsHud(W/2-34,334);
 ['upg','skin','boo'].forEach((k,i)=>btn('t_'+k,8+i*68,40,64,20,['UPGRADES','LOOKS','BOOSTERS'][i],()=>{G.tab=k;Audio_.play('click')},{col:G.tab===k?'green':'dark',sc:1}));
 if(G.tab==='upg')UKEYS.forEach((k,i)=>{const u=UPG[k],lv=SAVE.gear[k],y=68+i*66;panel(10,y,196,60,'#2a3560');T(u.name,18,y+6,2,'#ffcf3a');T(u.desc,18,y+24,1,'#cfe0ff');
  for(let j=0;j<5;j++)R(18+j*12,y+36,10,6,j<lv?'#4fd05a':'#18204a');
  const max=lv>=5;btn('u_'+k,118,y+34,82,22,max?'MAX':String(u.cost[lv]),()=>buy(u.cost[lv],()=>{SAVE.gear[k]++}),{col:'yellow',dis:max,sc:1,icon:max?null:(x,yy)=>iconCoin(x,yy)})});
 if(G.tab==='skin')SKINS.forEach((h,i)=>{const x=10+(i%2)*100,y=68+Math.floor(i/2)*88;panel(x,y,96,82,h.id===SAVE.skin?'#3a6a3a':'#2a3560');drawHog(x+48,y+24,h.id,'down',Math.abs(Math.sin(G.t*3+i))*.4,G.t,1.4);T(h.name,x+48,y+44,1,'#fff','c');
  const own=SAVE.own[h.id];btn('h_'+h.id,x+8,y+56,80,20,h.id===SAVE.skin?'WEARING':own?'WEAR':String(h.cost),()=>{if(own){SAVE.skin=h.id;writeSave();Audio_.play('equip')}else buy(h.cost,()=>{SAVE.own[h.id]=1;SAVE.skin=h.id})},{col:own?'green':'yellow',sc:1,dis:h.id===SAVE.skin,icon:own?null:(xx,yy)=>iconCoin(xx,yy)})});
 if(G.tab==='boo')Object.keys(BOOSTERS).forEach((k,i)=>{const b=BOOSTERS[k],y=72+i*80;panel(10,y,196,70,'#2a3560');T(b.name,18,y+8,2,'#ffcf3a');T(b.desc,18,y+26,1,'#cfe0ff');T('YOU HAVE '+SAVE.boost[k],18,y+40,1,'#a8f5a0');
  btn('bb_'+k,118,y+38,82,24,String(b.cost),()=>buy(b.cost,()=>{SAVE.boost[k]++}),{col:'yellow',sc:1,icon:(x,yy)=>iconCoin(x,yy)})});
 backBtn(()=>go('title'))}
function buy(cost,fn){if(SAVE.coins<cost){Audio_.play('nope');toast('NOT ENOUGH COINS');return}SAVE.coins-=cost;fn();writeSave();Audio_.play('buy');spawn(16,W/2,200,{cols:['#ffcf3a','#c83a6a','#fff'],s0:30,s1:60,l0:.4,l1:.4,sq:true,sz:3})}
function drawSettings(){drawBg(1,G.t);R(0,FY,W,H,ZONES[1].grass[1]);dim(.45);ttl('SETTINGS',14);const s=SAVE.settings;let y=54;
 const tg=(id,l,k)=>{btn(id,28,y,160,26,l+(s[k]?' ON':' OFF'),()=>{s[k]=!s[k];writeSave();Audio_.apply();Audio_.play('click');if(k==='vib'&&s.vib)vibrate(30)},{col:s[k]?'green':'grey'});y+=32};
 tg('music','MUSIC','music');tg('sfx','SOUND FX','sfx');tg('vib','VIBRATION','vib');tg('pad','TOUCH ARROWS','pad');
 btn('keys',28,y,160,26,'CONTROLS',()=>{go('keys')},{col:'blue'});y+=32;
 btn('tut',28,y,160,26,'REPLAY TUTORIAL',()=>{SAVE.tutorial=false;SAVE.seen={};writeSave();Audio_.play('click');toast('TUTORIAL ON FOR LEVEL 1')},{col:'purple'});y+=32;
 btn('erase',28,y,160,26,'ERASE SAVE',()=>{G.conf={q:'ERASE ALL PROGRESS?',yes:()=>{store.del(SAVE_KEY);SAVE=defSave();writeSave();Audio_.apply();toast('SAVE ERASED');go('title')},no:()=>go('settings')};go('confirm')},{col:'red'});y+=34;
 T('V'+VER+'  MADE BY RETROGAMINGDAD',W/2,y,1,'#fff6d0','c');backBtn(()=>go(G.from==='pause'?'pause':'title'))}
function drawKeys(){drawBg(1,G.t);R(0,FY,W,H,ZONES[1].grass[1]);dim(.55);ttl('CONTROLS',8);
 T('TAP AN ACTION, THEN PRESS A KEY',W/2,36,1,'#cfe0ff','c');
 KACT.forEach((a,i)=>{const x=6+(i%2)*104,y=48+Math.floor(i/2)*34;const w8=G.keyWait===a;
  btn('k_'+a,x,y,100,30,'',()=>{G.keyWait=a;Audio_.play('click')},{col:w8?'orange':'dark',sc:1});T(KNAME[a],x+50,y+6,1,'#fff','c');T(w8?'PRESS A KEY':keyLabel(SAVE.keys[a]),x+50,y+17,1,w8?'#fff':'#ffcf3a','c')});
 T('PAD: D-PAD OR STICK HOPS',W/2,226,1,'#a8f5a0','c');T('X BOOSTER, START PAUSE, B BACK',W/2,238,1,'#a8f5a0','c');
 T('TOUCH: SWIPE, TAP THE ARROWS,',W/2,258,1,'#cfe0ff','c');T('OR TAP AHEAD/BESIDE THE HEDGEHOG',W/2,270,1,'#cfe0ff','c');
 btn('kreset',48,300,120,22,'RESET KEYS',()=>{SAVE.keys=Object.assign({},DEFKEYS);writeSave();Audio_.play('rebind')},{col:'grey',sc:1});
 backBtn(()=>{G.keyWait=null;go('settings')})}
function drawHow(){drawBg(0,G.t);R(0,FY,W,H,ZONES[0].grass[1]);dim(.5);ttl('HOW TO PLAY',10);panel(10,40,196,296,'#2a3560');
 const pages=[[['HELP EACH HEDGEHOG GET HOME!','#ffcf3a'],['HOP ACROSS THE ROAD, THEN THE','#fff'],['STREAM, INTO A BURROW UP TOP.','#fff'],['',''],['SWIPE OR TAP THE ARROWS TO HOP.','#fff'],['KEYS: ARROWS OR WASD.','#fff'],['PAD: D-PAD OR STICK.','#fff'],['',''],['CARS SQUASH. WATER SPLASHES:','#ffb0a0'],['RIDE THE LOGS AND LILY PADS.','#ffb0a0'],['DO NOT DRIFT OFF THE EDGE!','#ffb0a0'],['',''],['FILL ALL 5 BURROWS FOR A BONUS.','#a8f5a0'],['A HIT COSTS A HEART AND SENDS','#ff9a8a'],['YOU BACK TO THE START ROW.','#ff9a8a']],
  [['GOOD TO KNOW','#ffcf3a'],['BERRY: 3 POINTS','#fff'],['GOLDEN APPLE: 8 POINTS + COINS','#ffcf3a'],['NEW ROW: 1 POINT','#fff'],['HOME: 10 + TIME BONUS','#fff'],['',''],['LILY PADS SINK NOW AND THEN.','#ffb0a0'],['THE FOX PROWLS THE VERGE.','#ffb0a0'],['',''],['SLOW-MO AND BUBBLE BOOSTERS:','#a8f5a0'],['PRESS B (PAD X) OR THE BUTTON.','#a8f5a0'],['RUSH HOUR: ENDLESS, 3 HEARTS.','#cfe0ff'],['30 S A CROSSING, KEEP MOVING!','#cfe0ff']]];
 pages[G.page].forEach((l,i)=>fitText(l[0],W/2,52+i*16,188,{pad:0,sc:1,col:l[1]||'#fff'}));
 if(G.page===1){iconBerry(50,316,2);iconApple(100,316,G.t,2);drawHog(155,316,SAVE.skin,'down',0,G.t,1.5)}
 else titleScene(G.t,302);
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

/* Hedgehog Highway - game state, rounds, ads, input (touch / mouse / keyboard / gamepad), loop */
const G={screen:'title',t:0,world:null,spec:null,res:null,ad:null,focus:null,nav:false,banner:null,toastT:0,toastS:'',keyWait:null,conf:null,page:0,tab:'upg',gsel:0,lastAd:-1e9,boostSel:'none',golden:false,from:null,count:0,tipQ:[],hurry:false,honkT:0,touch:null,hopN:0,mapZone:0};
function go(s){G.screen=s;G.from=null;G.focus=null;if(s!=='play')Audio_.music(s==='map'?ZONES[G.gsel].music:'menu')}
function toast(s){G.toastS=s;G.toastT=1.8}
/* ---------- ads (RUN.world via HHAds bridge; placeholder elsewhere) ---------- */
const ADS=()=>window.HHAds||{isRunHost(){return false}};
function track(n,p){try{window.HHAnalytics&&window.HHAnalytics.recordCustomEvent(n,p||{})}catch(e){}}
async function watchRewarded(kind,cb){track('rewarded_request',{kind});const A=ADS();
 if(A.isRunHost&&A.isRunHost()){Audio_.suspend();let ok=false;try{ok=!!(await A.showRewarded({adDisplayId:kind,adDisplayName:{continue:'Keep Hopping',double_coins:'Double Coins',golden_acorn:'Golden Acorn'}[kind]||'Reward'}))}catch(e){ok=false}Audio_.resume();G.lastAd=G.t;SAVE.runsSinceAd=0;
  if(ok){cb();track('rewarded_done',{kind})}else toast('AD NOT AVAILABLE RIGHT NOW');return}
 G.ad={kind,t:0,dur:2,cb}}
function maybeInterstitial(next){if(SAVE.runsSinceAd>=3&&G.t-G.lastAd>=75){SAVE.runsSinceAd=0;G.lastAd=G.t;writeSave();track('interstitial',{at:'between_levels'});const A=ADS();
  if(A.isRunHost&&A.isRunHost()){Audio_.suspend();Promise.resolve(A.showInterstitial({adDisplayId:'between_levels',adDisplayName:'Between Levels'})).catch(()=>{}).then(()=>{Audio_.resume();next()});return}
  G.ad={kind:'interstitial',t:0,dur:1.5,cb:next};return}next()}
function leaveResult(next){maybeInterstitial(next)}
/* ---------- rounds ---------- */
function openLevel(id){G.spec=levelSpec(id);G.gsel=G.spec.zone;G.golden=false;G.boostSel='none';go('pre')}
function openEndless(){G.spec=endlessSpec();G.golden=false;G.boostSel='none';go('pre')}
function openDaily(){G.spec=dailySpec(todayKey(),highZone());G.golden=false;G.boostSel='none';go('pre')}
function musicFor(sp){return sp.type==='rush'||sp.mode==='endless'?'rush':ZONES[sp.zone].music}
function startRun(){const sp=G.spec;const mercy=sp.mode==='level'?Math.min(3,SAVE.fails[sp.id]||0):0;
 G.world=newWorld(sp,{seed:sp.mode==='endless'?(Math.random()*1e9)|0:sp.seed+((SAVE.fails[sp.id]||0)*1009)+(G.retry=(G.retry||0)+1)*31,golden:G.golden,mercy});
 G.res=null;G.boostOn=G.boostSel!=='none'&&SAVE.boost[G.boostSel]>0?G.boostSel:null;G.golden=false;G.banner=null;G.tipQ=[];G.hurry=false;G.touch=null;G.mapZone=sp.zone;
 G.count=1.6;G.screen='play';G.focus=null;G.tut=sp.mode==='level'&&sp.id===0&&!SAVE.tutorial?0:-1;tipsFor(G.world);
 Audio_.music(musicFor(sp));Audio_.play('count');if(sp.type==='rush')setTimeout(()=>Audio_.play('newmap'),300);track('round_start',{mode:sp.mode,id:sp.id})}
function tipsFor(w){const has=t=>w.lanes.some(L=>L.type==='water'&&L.objs[0]&&L.objs[0].kind===t);
 if(has('log')&&!SAVE.seen.log){SAVE.seen.log=1;G.tipQ.push('RIDE THE LOGS ACROSS THE STREAM!')}
 if(has('lily')&&!SAVE.seen.lily){SAVE.seen.lily=1;G.tipQ.push('LILY PADS SINK NOW AND THEN!')}
 if(w.lanes[6].fox&&!SAVE.seen.fox){SAVE.seen.fox=1;G.tipQ.push('A FOX PROWLS THE VERGE!')}
 if(w.sp.type==='berry'&&!SAVE.seen.berry){SAVE.seen.berry=1;G.tipQ.push('BERRY DASH: GRAB BERRIES FAST!')}
 if(w.sp.mode==='endless'&&!SAVE.seen.rush){SAVE.seen.rush=1;G.tipQ.push('30 S PER CROSSING - KEEP MOVING!')}}
function hopCmd(d){const w=G.world;if(!w||G.screen!=='play'||w.over||G.count>0)return;hop(w,d);handleEv()}
function useBooster(){const w=G.world;if(!w||!G.boostOn||G.count>0||w.over)return;const k=G.boostOn;if(SAVE.boost[k]<=0)return;SAVE.boost[k]--;writeSave();useBoost(w,k);G.boostOn=null;handleEv()}
function quitRun(){const sp=G.spec;G.world=null;go(sp.mode==='level'?'map':'title')}
function resumeAfterContinue(){if(continueRun(G.world)){G.screen='play';G.count=1.2;G.res=null;G.hurry=false;Audio_.music(musicFor(G.spec));Audio_.play('respawn');track('continue',{n:G.world.conts})}}
const cpx=(x,row)=>[cellX(x)+8,rowY(row)+8];
const DIEMSG={squash:'SQUASHED!',splash:'SPLASH!',swept:'SWEPT AWAY!',fox:'FOX!',hurry:'TOO SLOW!'};
function handleEv(){const w=G.world;if(!w)return;
 for(const e of w.ev){
  switch(e.e){
   case'hop':G.hopN++;Audio_.play(G.hopN%2?'hop':'hop2',.6);{const L=w.lanes[w.row];if(L&&L.type==='water'&&L.objs[0]&&L.objs[0].kind==='lily')Audio_.play('lily',.5)}break;
   case'bump':Audio_.play('bump');{const[x,y]=cpx(e.x,1);floatText('NO ROOM!',x,y-12,'#ffb0a0')}break;
   case'item':if(e.gold)Audio_.play('pop',.5);break;
   case'berry':{const[x,y]=cpx(e.x,e.row);Audio_.play(w.berriesN%3?'berry':'berry2');vibrate(8);spawn(8,x,y,{cols:['#c83a6a','#ffb0d0','#fff'],s0:20,s1:50,l0:.2,l1:.25,sq:true,sz:2});floatText('+'+e.pts,x,y-10,'#fff');break}
   case'gold':{const[x,y]=cpx(e.x,e.row);Audio_.play('gold');vibrate(12);spawn(12,x,y,{cols:['#ffcf3a','#fff0a0','#fff'],s0:20,s1:60,l0:.3,l1:.3,sq:true,sz:2});floatText('+'+e.pts,x,y-10,'#ffcf3a');break}
   case'home':{const x=cellX(BURROWS[e.bi])+8,y=rowY(0)+8;Audio_.play('home');vibrate(20);spawn(14,x,y,{cols:['#a8f5a0','#ffcf3a','#fff'],s0:20,s1:60,l0:.3,l1:.4,sq:true,sz:2});floatText('+'+e.pts,x,y+14,'#a8f5a0');
    if(G.tut===0){G.tut=1;G.banner={s:'HOME! NOW FILL THE OTHERS!',t:2.4,c:'#a8f5a0'}}break}
   case'allhome':Audio_.play('allhome');G.banner={s:'ALL 5 HOME! +'+e.pts,t:1.6,c:'#ffcf3a'};flash=.3;flashCol='#ffcf3a';break;
   case'newmap':Audio_.play('newmap');G.banner={s:'CROSSING '+(w.crossings+1)+': '+ZONES[e.zone].name,t:1.3,c:'#ffffff'};G.mapZone=e.zone;break;
   case'die':{const[x,y]=cpx(e.x,e.row);Audio_.play(e.why==='squash'?'squash':e.why==='splash'?'splash':e.why==='swept'?'swept':e.why==='fox'?'fox':'timeup');if(w.hearts>0)setTimeout(()=>Audio_.play('heart',.8),250);
    vibrate(70);shake=5;flash=.5;flashCol=e.why==='splash'||e.why==='swept'?'#4a8fe8':'#ee5a4a';
    spawn(18,x,y,{cols:e.why==='splash'||e.why==='swept'?['#a8d0ff','#ffffff','#4a8fe8']:['#ffcf3a','#ee5a4a','#fff',OUT],s0:30,s1:80,l0:.3,l1:.4,sq:true,sz:3});floatText(DIEMSG[e.why]||'OUCH!',x,y-12,'#ffb0a0');if(w.hearts>0)G.banner={s:'OUCH! -1 HEART',s2:w.hearts+(w.hearts===1?' HEART':' HEARTS')+' LEFT. BACK TO START',t:1.5,c:'#ff9a8a',y:70};break}
   case'boost':Audio_.play(e.k==='slow'?'slow':'bubble');G.banner={s:e.k==='slow'?'SLOW-MO!':'BUBBLE!',t:1.4,c:'#a8f5a0'};break;
   case'win':case'lose':break}}
 w.ev.length=0;if(w.over&&!G.res)finishRun()}
function finishRun(){const w=G.world,sp=w.sp;const stars=starsFor(w);let coins=coinsFor(w);let rec=false;
 Audio_.play(w.won||sp.mode==='endless'&&w.score>0?'win':'lose');if(w.why==='time')Audio_.play('timeup',.6);
 if(sp.mode==='level'){const old=SAVE.stars[sp.id];if(stars>old){coins+=15*(stars-old);if(old===0&&sp.id%10===9&&sp.id<29)setTimeout(()=>{toast('NEW ZONE UNLOCKED!');Audio_.play('unlock')},900);SAVE.stars[sp.id]=stars}
  if(w.score>SAVE.best[sp.id]){rec=SAVE.best[sp.id]>0;SAVE.best[sp.id]=w.score}
  if(w.won){SAVE.fails[sp.id]=0;if(sp.id===0)SAVE.tutorial=true}else SAVE.fails[sp.id]=(SAVE.fails[sp.id]||0)+1}
 if(sp.mode==='endless'){const top=SAVE.endless.top;rec=!top.length||w.score>top[0].s;top.push({s:w.score,d:todayKey().slice(5)});top.sort((a,b)=>b.s-a.s);top.length=Math.min(5,top.length)}
 if(sp.mode==='daily'&&w.won){const k=todayKey();if(!(SAVE.daily.d===k&&SAVE.daily.done)){coins+=60;SAVE.daily={d:k,done:true,stars}}else SAVE.daily.stars=Math.max(SAVE.daily.stars,stars)}
 SAVE.coins+=coins;SAVE.total+=coins;SAVE.homes+=w.homesN;SAVE.runsSinceAd++;writeSave();
 const canCont=!w.won&&(sp.mode!=='endless'&&w.conts<2||sp.mode==='endless'&&w.conts<1);
 G.res={won:w.won,why:w.why,score:w.score,stars,coins,homes:w.homesN,berries:w.berriesN,golds:w.golds,rec,canCont,doubled:false,t0:G.t};
 track('round_end',{mode:sp.mode,id:sp.id,won:w.won,score:w.score,stars});
 setTimeout(()=>{if(G.res&&G.screen==='play'){G.screen='result';Audio_.music('menu')}},900)}
/* ---------- play view ---------- */
function playUpdate(dt){const w=G.world;if(!w)return;
 if(G.banner){G.banner.t-=dt;if(G.banner.t<=0)G.banner=null}
 if(!G.banner&&G.tipQ.length&&G.count<=0){G.banner={s:G.tipQ.shift(),t:2.2,c:'#ffffff'};Audio_.play('tip')}
 if(G.count>0){const before=Math.ceil(G.count/.5);G.count-=dt;if(G.count<=0){Audio_.play('go');G.banner={s:G.tut===0?'HOP UP TO A BURROW!':'GO!',t:G.tut===0?2.6:.8,c:'#ffffff'}}else if(Math.ceil(G.count/.5)!==before)Audio_.play('count');return}
 if(w.over)return;
 // tutorial: gentle traffic until the first hedgehog is home
 if(G.tut===0)w.slowT=Math.max(w.slowT,.1);
 const sub=dt>1/30?2:1;for(let i=0;i<sub;i++){step(w,dt/sub);if(w.over)break}
 if(w.dur&&w.left<5&&!G.hurry){G.hurry=true;Audio_.play('hurry')}
 if(w.sp.mode==='endless'&&w.hurry<5&&Math.ceil(w.hurry)!==G.lastHurry){G.lastHurry=Math.ceil(w.hurry);Audio_.play('tick',.6)}
 G.honkT-=dt;if(G.honkT<=0){const L=w.lanes[w.row-1];if(L&&L.type==='road'&&objsAt(w,L).some(o=>Math.abs(o.x+o.len/2-w.x-.5)<2)){Audio_.play('honk',.35);G.honkT=2.5}else G.honkT=.3}
 handleEv()}
const DPAD={up:[60,316,96,30],down:[60,350,96,28],left:[4,316,52,62],right:[160,316,52,62]};
function drawPlay(){const w=G.world,sp=w.sp;const z=sp.mode==='endless'?G.mapZone:sp.zone;
 cx.save();if(shake>0)cx.translate(Math.round((Math.random()-.5)*shake*2),Math.round((Math.random()-.5)*shake*2));
 drawBg(z,G.t);const ws=w.sp;w.sp=Object.assign({},ws,{zone:z});drawWorld(w,G.t);w.sp=ws;
 if(w.golden&&Math.floor(G.t*4)%2)R(cellX(w.x)+7,rowY(w.row)-4,2,2,'#ffcf3a');
 drawParticles(0);cx.restore();
 // HUD
 panel(4,4,208,62,'#2a3560');T('SCORE',10,8,1,'#cfe0ff');T(String(w.score),10,18,2,'#fff');
 if(w.dur){iconClock(110,13);const left=Math.ceil(w.left);T(String(left),120,10,1,left<=5&&Math.floor(G.t*4)%2?'#ee5a4a':'#fff');bar(104,24,70,5,w.left/w.dur,left<=5?'#ee5a4a':'#4fd05a')}
 else{iconClock(110,13);const h=Math.ceil(w.hurry);T('CROSS IN '+h,120,10,1,h<=5&&Math.floor(G.t*4)%2?'#ee5a4a':'#fff');bar(104,24,70,5,w.hurry/30,h<=5?'#ee5a4a':'#4fd05a')}
 for(let i=0;i<w.maxHearts;i++)iconHeart(108+i*11,40,i<w.hearts);
 btn('pause',186,8,22,22,'II',()=>{G.screen='pause';Audio_.play('pause')},{col:'grey',sc:1});
 let gl='';const g=goalOf(sp);if(sp.type==='home'||sp.type==='rush')gl='HOMES '+w.homesN+'/'+g;if(sp.type==='berry')gl='BERRIES '+w.berriesN+'/'+g;if(sp.type==='score')gl='GOAL '+g;if(sp.mode==='endless')gl='HOMES '+w.homesN;
 T(gl,10,38,1,'#ffd23c');for(let i=0;i<5;i++)R(10+i*9,50,7,6,w.homes[i]?'#4fd05a':'#18204a');
 if(w.slowT>.2&&G.tut!==0)T('SLOW-MO '+Math.ceil(w.slowT),70,50,1,'#ffffff');if(w.shieldT>0)T('BUBBLE '+Math.ceil(w.shieldT),70,50,1,'#a8e0ff');
 if(G.boostOn)btn('boost',150,40,56,22,BOOSTERS[G.boostOn].name,()=>useBooster(),{col:'green',sc:1});
 if(SAVE.settings.pad){for(const k in DPAD){const[x,y,bw,bh]=DPAD[k];const pr=UI.press&&UI.press.id==='dp_'+k;cx.globalAlpha=pr?.85:.55;R(x,y,bw,bh,pr?'#4a5a90':'#18204a');cx.globalAlpha=1;R(x,y,bw,1,'#4a5a90');
   const ax=x+bw/2,ay=y+bh/2;const a=k==='up'?[0,-1]:k==='down'?[0,1]:k==='left'?[-1,0]:[1,0];for(let i=0;i<5;i++){const s=5-i;R(ax+a[0]*(i-2)*2-(a[1]?s:0)/1,ay+a[1]*(i-2)*2-(a[0]?s:0),a[1]?s*2:2,a[0]?s*2:2,'#ffffff')}
   UI.hits.push({id:'dp_'+k,x,y,w:bw,h:bh,cb:()=>{}})}}
 else T('SWIPE OR TAP TO HOP',W/2,340,1,'#ffffff','c');
 if(G.count>0)T(String(Math.ceil(G.count/.5)),W/2,170,6,'#fff','c');
 if(G.banner){const b=G.banner;const sc=b.s.length*12>W-10?1:2;const by=b.y||96,bh=b.s2?36:24;panel(8,by,200,bh,'#18204a');T(b.s,W/2,by+(sc===2?5:8),sc,b.c,'c');if(b.s2)T(b.s2,W/2,by+25,1,'#cfe0ff','c')}
 if(G.tut===0&&G.count<=0){const x=cellX(w.x)+8,y=rowY(w.row);const b=Math.round(Math.sin(G.t*10)*2);R(x-1,y-14+b,3,8,'#fff');R(x-3,y-14+b,7,2,'#fff');R(x-2,y-16+b,5,2,'#fff')}
 if(w.over&&!w.won&&sp.mode!=='endless')T(w.why==='time'?'TIME UP!':'OUT OF HEARTS!',W/2,180,2,'#fff','c');
 if(w.over&&w.won)T(sp.type==='rush'?'RUSH SURVIVED!':'SAFE!',W/2,180,3,'#ffcf3a','c')}
/* ---------- input ---------- */
function toLogical(e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/CSS,(e.clientY-r.top)/CSS-offY()]}
const playing=()=>G.screen==='play'&&G.world&&!G.world.over&&!G.ad;
function tapHop(x,y){const w=G.world;const hx=cellX(w.x)+8,hy=rowY(w.row)+8;const dx=x-hx,dy=y-hy;if(Math.abs(dx)<6&&Math.abs(dy)<6)return;
 hopCmd(Math.abs(dy)>=Math.abs(dx)?(dy<0?'up':'down'):(dx<0?'left':'right'))}
function pdown(e){e.preventDefault();Audio_.init();Audio_.resume();G.nav=false;const[x,y]=toLogical(e);
 if(G.ad)return;
 if(playing()){const hb=hitAt(x,y);if(hb&&(hb.id==='pause'||hb.id==='boost')){UI.press={id:hb.id,in:true,h:hb};return}
  if(hb&&hb.id.startsWith('dp_')){UI.press={id:hb.id,in:true,h:hb,pad:true};hopCmd(hb.id.slice(3));return}
  G.touch={x,y,sw:false,id:e.pointerId};return}
 const hb=hitAt(x,y);if(hb)UI.press={id:hb.id,in:true,h:hb}}
function pmove(e){const t=G.touch;if(!t||!playing())return;const[x,y]=toLogical(e);const dx=x-t.x,dy=y-t.y;if(Math.abs(dx)<10&&Math.abs(dy)<10)return;
 if(t.sw)return;hopCmd(Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down'));t.sw=true}
function pup(e){const t=G.touch;if(t){G.touch=null;if(!t.sw&&playing()){const[x,y]=toLogical(e);tapHop(x,y)}return}
 if(!UI.press)return;const p=UI.press;UI.press=null;if(p.pad)return;const[x,y]=toLogical(e);const hb=hitAt(x,y);if(hb&&hb.id===p.id&&hb.cb){if(hb.id!=='back'&&hb.id!=='pause')Audio_.play('click');hb.cb()}}
cv.addEventListener('pointerdown',pdown);addEventListener('pointermove',pmove);addEventListener('pointerup',pup);addEventListener('pointercancel',()=>{G.touch=null;UI.press=null});cv.addEventListener('contextmenu',e=>e.preventDefault());
function actionOf(code){for(const a of KACT)if(SAVE.keys[a]===code)return a;return null}
const DIRACT={up:'up',down:'down',left:'left',right:'right',up2:'up',down2:'down',left2:'left',right2:'right'};
function onKey(code){Audio_.init();Audio_.resume();G.nav=true;
 if(G.keyWait){if(code==='Escape'){G.keyWait=null;return}const a=G.keyWait,prev=SAVE.keys[a];for(const k of KACT)if(SAVE.keys[k]===code&&k!==a)SAVE.keys[k]=prev;SAVE.keys[a]=code;G.keyWait=null;writeSave();Audio_.play('rebind');return}
 const a=actionOf(code);
 if(G.ad)return;
 if(playing()){
  if(a&&DIRACT[a]){hopCmd(DIRACT[a]);return}
  if(a==='boost'){useBooster();return}
  if(a==='pause'||code==='KeyP'||code==='Escape'){G.screen='pause';Audio_.play('pause');return}return}
 const da=a&&DIRACT[a];menuKey(da||(code==='Enter'||code==='Space'?'ok':code==='Escape'||code==='Backspace'||a==='pause'?'back':null))}
function menuKey(k){if(!k)return;const hs=UI.hits.filter(h=>(h.cb||h.dis)&&!h.id.startsWith('dp_'));if(!hs.length)return;let f=hs.find(h=>h.id===G.focus);
 if(k==='back'){if(G.screen==='play')return;const b=UI.hits.find(h=>h.id==='back'||h.id==='no'||h.id==='resume'||h.id==='menu');if(b&&b.cb){Audio_.play('back');b.cb()}return}
 if(k==='ok'){if(f&&f.cb){Audio_.play('click');f.cb()}else if(!f){G.focus=hs[0].id}return}
 if(!f){G.focus=hs[0].id;Audio_.play('tick',.5);return}
 const d={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[k];const fx=f.x+f.w/2,fy=f.y+f.h/2;let best=null,bs=1e9;
 for(const h of hs){if(h===f)continue;const dx=h.x+h.w/2-fx,dy=h.y+h.h/2-fy;const along=dx*d[0]+dy*d[1];if(along<=2)continue;const side=Math.abs(dx*d[1])+Math.abs(dy*d[0]);const s=along+side*2.5;if(s<bs){bs=s;best=h}}
 if(best){G.focus=best.id;Audio_.play('tick',.5)}}
addEventListener('keydown',e=>{if(e.repeat&&G.screen==='play')return;if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Tab'].includes(e.code)||G.keyWait)e.preventDefault();onKey(e.code)});
/* gamepad: d-pad / left stick hop (hold to keep hopping), A ok, B back, X booster, Start pause */
const PADPREV={};let padRep=0;
function pollPad(dt){let pads=[];try{pads=navigator.getGamepads?navigator.getGamepads():[]}catch(e){}const p=pads&&Array.from(pads).find(x=>x&&x.connected);if(!p)return;
 const b=i=>!!(p.buttons[i]&&p.buttons[i].pressed);const ax=p.axes||[];
 const st={a:b(0),b:b(1),x:b(2),start:b(9),up:b(12)||ax[1]<-.55,down:b(13)||ax[1]>.55,left:b(14)||ax[0]<-.55,right:b(15)||ax[0]>.55};
 const edge=k=>st[k]&&!PADPREV[k];const any=Object.values(st).some(Boolean);if(any){G.nav=true;Audio_.init();Audio_.resume()}
 padRep-=dt;const dirs=['up','down','left','right'];let dirHit=null;for(const d of dirs)if(edge(d)){dirHit=d;padRep=.35}else if(st[d]&&padRep<=0){dirHit=d;padRep=.2}
 if(G.keyWait){Object.assign(PADPREV,st);return}
 if(playing()){if(dirHit)hopCmd(dirHit);if(edge('x'))useBooster();if(edge('start')){G.screen='pause';Audio_.play('pause')}}
 else if(!G.ad){if(dirHit)menuKey(dirHit);if(edge('a'))menuKey('ok');if(edge('b'))menuKey('back');if(edge('start')&&G.screen==='pause')menuKey('back')}
 Object.assign(PADPREV,st)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(G.screen==='play'&&G.world&&!G.world.over)G.screen='pause';Audio_.suspend()}else Audio_.resume()});
/* ---------- loop ---------- */
function update(dt){G.t+=dt;stepParticles(dt);pollPad(dt);if(G.toastT>0)G.toastT-=dt;
 if(G.ad){G.ad.t+=dt;if(G.ad.t>=G.ad.dur){const a=G.ad;G.ad=null;G.lastAd=G.t;SAVE.runsSinceAd=0;writeSave();a.cb&&a.cb()}return}
 if(G.screen==='play')playUpdate(dt)}
function draw(){if(G.screen==='art')return;const oy=offY();const z=G.screen==='play'||G.screen==='pause'||G.screen==='pre'||G.screen==='result'?(G.spec?(G.spec.mode==='endless'?G.mapZone:G.spec.zone):0):G.screen==='map'?G.gsel:0;
 cx.setTransform(1,0,0,1,0,0);R(0,0,W,oy+1,ZONES[z].sky);R(0,oy+383,W,H,'#18204a');cx.setTransform(1,0,0,1,0,oy);UI.hits=[];UI.off=oy;if(oy>=10)T('MADE BY RETROGAMINGDAD',W/2,384+Math.floor((oy-7)/2),1,'#8fa0d8','c');
 switch(G.screen){case'title':drawTitle();break;case'map':drawMap();break;case'pre':drawPre();break;case'play':drawPlay();break;case'result':drawResult();break;case'shop':drawShop();break;
  case'settings':drawSettings();break;case'keys':drawKeys();break;case'how':drawHow();break;case'confirm':drawConfirm();break;case'pause':drawPlay();UI.hits=[];drawPause();break}
 if(G.screen!=='play'&&G.screen!=='title')drawParticles(0);
 if(G.nav&&G.focus){const f=UI.hits.find(h=>h.id===G.focus);if(f){const a=Math.floor(G.t*4)%2?'#ffffff':'#ffcf3a';R(f.x-3,f.y-3,f.w+6,2,a);R(f.x-3,f.y+f.h+1,f.w+6,2,a);R(f.x-3,f.y-3,2,f.h+6,a);R(f.x+f.w+1,f.y-3,2,f.h+6,a)}else G.focus=null}
 if(G.toastT>0){panel(20,286,176,20,'#18204a');T(G.toastS,W/2,292,1,'#fff','c')}
 if(flash>0){cx.globalAlpha=flash*.4;R(0,-oy,W,H,flashCol);cx.globalAlpha=1}
 if(G.ad){UI.hits=[];drawAd()}}
let last=performance.now();
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;try{update(dt);draw()}catch(e){console.error(e)}requestAnimationFrame(frame)}
const unlockAudio=()=>{Audio_.init();Audio_.resume()};
addEventListener('pointerup',unlockAudio,true);addEventListener('touchend',unlockAudio,true);
window.HHLifecycle={pause(){try{if(G.screen==='play'&&G.world&&!G.world.over)G.screen='pause';writeSave();Audio_.suspend()}catch(e){}},
 back(){if(G.ad)return true;const s=G.screen;if(s==='play'){G.screen='pause';Audio_.play('pause');return true}if(s==='title')return false;
  const b=UI.hits.find(h=>h.id==='back'||h.id==='no'||h.id==='resume'||h.id==='menu');if(b&&b.cb){Audio_.play('back');b.cb();return true}go('title');return true}};
async function cloudBoot(){let S=null;for(let i=0;i<48;i++){S=window.HHStorage;if(S)break;await new Promise(r=>setTimeout(r,250))}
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
