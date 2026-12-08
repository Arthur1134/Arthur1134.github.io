(()=>{
/* Retro Reel Fishing - base: canvas, bitmap font, text, particles, UI widgets (shared Retro Gaming Dad pixel kit) */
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
function wrapText(s,maxW,sc){if(String(s).includes('\n'))return String(s).toUpperCase().split('\n').flatMap(p=>wrapText(p,maxW,sc));const words=String(s).toUpperCase().split(/\s+/).filter(Boolean);const out=[];let cur='';
 for(const wd of words){const t=cur?cur+' '+wd:wd;if(cur&&tw(t,sc)>maxW){out.push(cur);cur=wd}else cur=t}if(cur)out.push(cur);return out.length?out:['']}
function fitLayout(s,maxW,o){o=o||{};const pad=o.pad==null?6:o.pad,avail=maxW-2*pad;const maxSc=o.sc||1,minSc=o.minSc||1,maxLines=o.maxLines||1;
 if(!String(s).includes('\n'))for(let sc=maxSc;sc>=minSc;sc--){if(tw(String(s).toUpperCase(),sc)<=avail)return{lines:[String(s).toUpperCase()],sc}}
 for(let sc=maxSc;sc>=minSc;sc--){const L=wrapText(s,avail,sc);if(L.length<=maxLines&&L.every(l=>tw(l,sc)<=avail))return{lines:L,sc}}
 let L=wrapText(s,avail,minSc);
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
const UI={hits:[],press:null,scroll:{},lastDown:null,ox:0,off:0};
const C={yellow:['#ffcf3a','#c9921f','#fff0a0'],green:['#4fd05a','#2b8f3a','#a8f5a0'],blue:['#4a8fe8','#2b5cb0','#a8d0ff'],red:['#ee5a4a','#a8352b','#ffb0a0'],orange:['#ff9a3a','#c9601f','#ffd0a0'],grey:['#7a86a8','#4a5478','#b8c2de'],pink:['#ee6ac0','#a83a8a','#ffb8ee'],dark:['#2a3560','#18204a','#4a5a90'],purple:['#9a6ae8','#5a3a9a','#d0b8ff']};
function panel(x,y,w,h,col){col=col||'#1a2552';TB('panel',x,y,w,h);R(x-1,y-1,w+2,h+2,OUT);R(x,y,w,h,col);R(x,y,w,1,mix(col,'#ffffff',.25));R(x,y+h-1,w,1,mix(col,'#000000',.3))}
/* button text: label (+ optional sub line) fitted inside the button. Tries the requested label scale, then smaller, then
   wrapping the sub (and label) onto 2 lines; the block is vertically centred in the button face (above the 3px bottom shade). */
/* button text: label (+ optional sub line) fitted inside the button.
   Candidates in preference order: label at requested scale + 1-line sub; + 2-line wrapped sub; smaller label scale...
   The first candidate whose lines all fit the width and whose block fits the button face (above the 3px bottom shade) wins. */
function fitBtnText(label,sub,x,y,w,h,sc0,ip,col,sh){
 const avail=w-10-(ip||0);let pick=null,fallback=null;
 outer:for(let lsc=sc0;lsc>=1;lsc--)for(let subL=1;subL<=2;subL++){
  const Ls=fitLayout(label,avail+10,{sc:lsc,minSc:lsc,pad:5,maxLines:sub?1:2});
  const Lt=sub?fitLayout(sub,w,{pad:5,maxLines:subL}):null;
  const okW=Ls.lines.every(l=>tw(l,Ls.sc)<=avail)&&(!Lt||Lt.lines.every((l,k)=>tw(l,Lt.sc)*(Lt.squash?Lt.squash[k]:1)<=w-10));
  const hL=Ls.lines.length*7*Ls.sc+(Ls.lines.length-1)*2,hT=Lt?Lt.lines.length*7+(Lt.lines.length-1)*1:0;
  const tot=hL+(Lt?2+hT:0);
  const c={Ls,Lt,hL,tot};
  if(!fallback||tot<fallback.tot)fallback=c;
  if(okW&&tot<=h-3){pick=c;break outer}}
 const{Ls,Lt,hL,tot}=pick||fallback;
 const ty=y+Math.floor((h-3-tot)/2);
 const lcx=x+(ip||0)/2+w/2;
 Ls.lines.forEach((ln,k)=>drawSq(ln,lcx,ty+k*(7*Ls.sc+2),Ls.sc,col,'c',sh,Ls.squash?Ls.squash[k]:1));
 if(Lt){const sy=ty+hL+2;Lt.lines.forEach((ln,k)=>drawSq(ln,x+w/2,sy+k*8,Lt.sc,col,'c',sh,Lt.squash?Lt.squash[k]:1))}}
function drawSq(s,x,y,sc,col,al,sh,q){if(q&&q<1){cx.save();cx.translate(Math.round(x),0);cx.scale(q,1);cx.translate(-Math.round(x),0)}
 T(s,x,y,sc,col,al,sh);if(q&&q<1)cx.restore()}
function btn(id,x,y,w,h,label,cb,o){o=o||{};const c=C[o.col||'yellow'];const pr=UI.press&&UI.press.id===id&&UI.press.in;const dis=!!o.dis;const oy=pr?1:0;
 x=Math.round(x);y=Math.round(y);
 R(x-1,y-1+oy,w+2,h+2,OUT);R(x,y+oy,w,h,dis?'#59607a':c[0]);R(x,y+oy,w,2,dis?'#7a829c':c[2]);R(x,y+h-3+oy,w,3,dis?'#434a62':c[1]);
 TB('btn',x,y,w,h,id);
 const bcol=dis?'#c0c6da':'#ffffff',bsh={c:dis?'#2d3348':c[1]};
 const ip=o.icon?14:0; // icon sits at the left inside the button
 fitBtnText(label,o.sub,x,y+oy,w,h,o.sc||2,ip,bcol,bsh);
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

/* Retro Reel Fishing - constants, places, fish, gear, levels, save */
const VERSION='1.0.1';
const W=216;            // logical width (216 x 384..470)
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
const fmt=n=>String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const todayKey=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};

/* ---------- world scale ---------- */
const YM=4;                 // px per metre of depth
const XMIN=10,XMAX=206;     // hook / fish lane
const STEER=110;            // hook steering px/s
const RARITY=[{n:'COMMON',c:'#d8e4f0',v:3},{n:'UNCOMMON',c:'#7dff9a',v:11},{n:'RARE',c:'#5ac8ff',v:42},{n:'EPIC',c:'#c890ff',v:150},{n:'LEGENDARY',c:'#ffd23c',v:800}];
const PM=[1,1.6,2.6,4,6.5];  // sale value multiplier per place

/* ---------- places ---------- */
const PLACES=[
 {id:'pond',name:'Farm Pond',short:'POND',depth:30,music:'pond',sky:['#7fd4ff','#d8f4ff'],sea:['#3fb8d8','#1a6a8a'],haz:{boot:.4,tire:.4,jelly:.1,mine:.1},boss:'OLD WHISKERS'},
 {id:'river',name:'River Rapids',short:'RIVER',depth:55,music:'river',sky:['#8fe0d8','#f0ffe0'],sea:['#4ab8a0','#1d6a5a'],haz:{boot:.3,tire:.3,jelly:.2,mine:.2},boss:'RIVER KING'},
 {id:'reef',name:'Coral Reef',short:'REEF',depth:90,music:'reef',sky:['#6ad0ff','#fff4c8'],sea:['#38d0d0','#1a78a8'],haz:{boot:.15,tire:.15,jelly:.5,mine:.2},boss:'CORAL QUEEN'},
 {id:'arctic',name:'Arctic Ice Hole',short:'ARCTIC',depth:140,music:'arctic',sky:['#b8e4ff','#f4fbff'],sea:['#7ad0f0','#2a5a9a'],haz:{boot:.15,tire:.15,jelly:.3,mine:.4},boss:'FROST NARWHAL'},
 {id:'abyss',name:'Deep Abyss',short:'ABYSS',depth:230,music:'abyss',sky:['#5a7ac8','#c8b8f0'],sea:['#2a5a9a','#0a1030'],haz:{boot:.1,tire:.1,jelly:.4,mine:.4},boss:'THE LEVIATHAN'}];
/* name, rarity, depth frac from..to, length px, shape, back colour, belly colour, pattern */
const FISH_SRC=[
 [['Bluegill',0,.05,.6,11,'fish','#4a8ad0','#f0c040','stripe'],['Pumpkinseed',0,.05,.5,11,'round','#e8943a','#f4d870','spots'],['Minnow',0,.03,.4,9,'long','#9ab8c8','#e8f0f4',''],['Yellow Perch',0,.15,.7,13,'fish','#6aa84a','#e8d060','bands'],['Sunfish',0,.1,.6,12,'round','#f08a3a','#ffe070','spots'],
  ['Crappie',1,.2,.8,15,'fish','#8a9a7a','#d8e4c8','dots'],['Largemouth Bass',1,.3,.9,20,'fish','#4a7a3a','#d8e0a0','stripe'],['Bullhead Catfish',1,.5,1,22,'long','#6a5a4a','#c8b898',''],
  ['Golden Carp',2,.3,1,26,'fish','#e8b030','#fff0a0','spots'],['Koi',2,.2,.9,25,'fish','#f8f0e8','#f06a3a','spots'],['Northern Pike',2,.5,1,31,'long','#5a8a4a','#e8e8a0','bands'],['Albino Gar',3,.6,1,34,'long','#f0e8d8','#fff8f0',''],
  ['Old Whiskers',4,.82,1,42,'long','#5a4a6a','#d8c8e8','bands']],
 [['Dace',0,.05,.5,9,'long','#9ab8d0','#f0f4f8',''],['Chub',0,.05,.6,12,'fish','#7a9a6a','#e0e8c0',''],['Gudgeon',0,.1,.7,10,'fish','#a89a6a','#f0e8c0','dots'],['Bleak',0,.05,.5,9,'long','#b8d0e0','#ffffff',''],['Stone Loach',0,.4,1,10,'long','#8a7a5a','#d8c8a0','spots'],
  ['Rainbow Trout',1,.2,.8,18,'fish','#7aa8a0','#f0a0b0','stripe'],['Brown Trout',1,.25,.9,19,'fish','#9a7a4a','#f0e0a0','spots'],['Grayling',1,.2,.8,17,'fish','#8a9ab8','#e8e8f4','bands'],['Atlantic Salmon',1,.4,1,25,'fish','#8aa0b8','#f0b8a0','spots'],
  ['Zander',2,.4,1,29,'long','#7a8a6a','#e8e0b0','bands'],['Sturgeon',2,.6,1,34,'long','#6a6a7a','#d8d8c8','dots'],['Taimen',3,.6,1,38,'long','#9a5a3a','#f0c8a0','spots'],
  ['River King',4,.82,1,44,'long','#d8a030','#fff0c0','bands']],
 [['Clownfish',0,.05,.5,10,'round','#ff8a2a','#fff0e0','bands'],['Damselfish',0,.05,.6,10,'round','#3a6af0','#a0d8ff',''],['Wrasse',0,.1,.7,12,'long','#3ac8a0','#f0f08a','stripe'],['Goby',0,.2,.8,9,'long','#f0e070','#ffffff','dots'],
  ['Butterflyfish',1,.2,.8,15,'flat','#ffe03a','#ffffff','bands'],['Angelfish',1,.25,.9,17,'flat','#4ab0f0','#ffe84a','stripe'],['Parrotfish',1,.3,.9,20,'fish','#3adab8','#ff7ab8','spots'],['Pufferfish',1,.3,1,18,'puffer','#e8c070','#fff4d0','dots'],
  ['Lionfish',2,.4,1,26,'fish','#e8503a','#ffe8d0','stripe'],['Moray Eel',2,.5,1,32,'long','#7a8a3a','#e8e870','spots'],['Hammerhead',3,.6,1,37,'shark','#7a8aa0','#e8f0f8',''],['Manta Ray',3,.7,1,38,'flat','#2a3a5a','#e8f0ff','spots'],
  ['Coral Queen',4,.82,1,44,'fish','#ff6ab8','#ffe86a','spots']],
 [['Smelt',0,.05,.5,9,'long','#a8c8e0','#f4faff',''],['Herring',0,.05,.6,11,'long','#6a8ab0','#e8f0f8',''],['Capelin',0,.1,.7,10,'long','#8aa8c0','#ffffff','dots'],['Sculpin',0,.4,1,11,'round','#7a6a8a','#c8b8d8','spots'],
  ['Arctic Char',1,.2,.8,18,'fish','#5a7a98','#ff9a6a','spots'],['Whitefish',1,.25,.9,19,'fish','#b8c8d8','#ffffff',''],['Atlantic Cod',1,.35,1,24,'fish','#8a9a6a','#e8e0b8','spots'],['Halibut',1,.5,1,28,'flat','#6a7a88','#e8f0f0','dots'],
  ['Wolffish',2,.5,1,30,'long','#6a7a9a','#c8d0e0','bands'],['Lumpfish',2,.4,1,22,'puffer','#7a98b8','#e8a86a','dots'],['Greenland Shark',3,.65,1,38,'shark','#6a7a8a','#c8d0d8',''],['Ice Sturgeon',3,.7,1,38,'long','#9ab8d8','#f4fbff','dots'],
  ['Frost Narwhal',4,.82,1,46,'shark','#b8d8f0','#ffffff','spots']],
 [['Lanternfish',0,.05,.5,10,'fish','#2a4a8a','#6af0f0','dots'],['Hatchetfish',0,.1,.6,10,'flat','#8a9ab8','#e8f0ff','dots'],['Bristlemouth',0,.2,.8,10,'long','#3a3a5a','#8ab0d0','dots'],['Cusk Eel',0,.4,1,12,'long','#6a4a6a','#c8a8c8',''],
  ['Viperfish',1,.3,.9,19,'long','#2a5a6a','#6af0c0','dots'],['Gulper Eel',1,.4,1,24,'long','#2a2a3a','#8a6ac8',''],['Fangtooth',1,.4,1,16,'fish','#3a3a4a','#a8a8c0','spots'],['Barreleye',1,.3,.9,15,'round','#4a6a8a','#a0f0e0','dots'],
  ['Anglerfish',2,.5,1,25,'puffer','#4a3a5a','#ffe84a','spots'],['Giant Oarfish',2,.55,1,40,'long','#c8d0e0','#ff5a5a','stripe'],['Frilled Shark',3,.65,1,36,'long','#7a5a4a','#c8a890',''],['Coelacanth',3,.7,1,32,'fish','#3a5aa8','#9ac8ff','spots'],
  ['Abyssal Leviathan',4,.85,1,48,'shark','#5a2a8a','#ff6aff','spots']]];
const FISH=[];FISH_SRC.forEach((lst,p)=>lst.forEach((f,i)=>{const[name,rar,d0,d1,len,shape,a,b,pat]=f;
 const val=Math.max(1,Math.round(RARITY[rar].v*PM[p]*(.75+(len-9)/55)));
 FISH.push({id:FISH.length,p,i,name,rar,d0,d1,len,h:Math.round(len*({fish:.5,round:.72,long:.3,flat:.7,puffer:.7,shark:.42})[shape]),shape,a,b,pat,val,big:rar>=2||len>=30,fight:[1,1.1,1.5,2.1,3.2][rar]})}));
const PFISH=PLACES.map((_,p)=>FISH.filter(f=>f.p===p));
const NFISH=FISH.length;
const rarName=f=>RARITY[f.rar].n;

/* ---------- gear ---------- */
const LINE=[30,55,90,140,230,320];            // metres of line
const HOOKS=[1,2,3,4,6];                      // fish per cast
const UPG={
 line:{name:'LINE LENGTH',max:5,cost:[100,310,850,2380,5950],desc:l=>LINE[l]+' M OF LINE'},
 hooks:{name:'HOOK COUNT',max:4,cost:[150,440,1190,3060],desc:l=>HOOKS[l]+' FISH PER CAST'},
 luck:{name:'LURE LUCK',max:5,cost:[170,510,1360,3400,7650],desc:l=>'RARE FISH X'+(1+l*.5).toFixed(1)},
 reel:{name:'REEL STRENGTH',max:5,cost:[140,410,1100,2890,6800],desc:l=>'REEL +'+(l*18)+'%'},
 boat:{name:'BOAT',max:4,cost:[260,850,2550,6800],desc:l=>'STEER +'+(l*10)+'% SALE +'+(l*8)+'%'}};
const UKEYS=['line','hooks','luck','reel','boat'];
const HATS=[{id:'none',name:'No Hat',price:0},{id:'cap',name:'Red Cap',price:100,c:'#e8503a'},{id:'straw',name:'Straw Hat',price:220,c:'#e8c070'},{id:'sailor',name:'Sailor Hat',price:380,c:'#f4f4ff'},{id:'pirate',name:'Pirate Hat',price:600,c:'#2a2a3a'},{id:'wizard',name:'Wizard Hat',price:900,c:'#7a4ad8'}];
const BOBBERS=[{id:'classic',name:'Classic',price:0,a:'#ee3a3a',b:'#ffffff'},{id:'duck',name:'Rubber Duck',price:80,a:'#ffd23c',b:'#ff8a2a'},{id:'star',name:'Star',price:180,a:'#ffe86a',b:'#ffffff'},{id:'heart',name:'Heart',price:320,a:'#ff6a9a',b:'#ffffff'},{id:'glow',name:'Glow Bulb',price:520,a:'#7aff9a',b:'#e8ffe8'},{id:'gold',name:'Gold',price:800,a:'#e8b030',b:'#fff0a0'}];
/* tournament rental gear: levels use the better of the player's gear and this */
const baseGear=p=>({line:p,hooks:Math.min(4,p+1),luck:p,reel:p,boat:0});
const gearStats=g=>({lineM:LINE[g.line],hooks:HOOKS[g.hooks],luck:g.luck,reel:g.reel,boat:g.boat});

/* ---------- 30 tournament levels: place p = id/6, r = id%6 ---------- */
const OBJ=['count','species','depth','value','multi','boss'];
function levelSpec(id){const p=Math.floor(id/6),r=id%6,obj=OBJ[r],bg=baseGear(p);const pl=PLACES[p];
 const sp={id,p,r,obj,mode:'level',place:p,seed:id*911+5,boss:r===5,gear:bg,casts:CAL.casts[id],goal:CAL.goal[id],n:0,target:-1};
 if(obj==='count')sp.n=3+p;
 if(obj==='species'){sp.target=PFISH[p][4].id;sp.n=p<2?2:3}
 if(obj==='depth')sp.n=Math.round(pl.depth*.8);
 if(obj==='multi')sp.n=Math.max(2,HOOKS[bg.hooks]-1+(p>=3?1:0));
 if(obj==='boss'){sp.target=PFISH[p][12].id;sp.n=1}
 return sp}
function objText(sp){switch(sp.obj){
 case'count':return'CATCH '+sp.n+' FISH';
 case'species':return'CATCH '+sp.n+' '+FISH[sp.target].name.toUpperCase();
 case'depth':return'REACH '+sp.n+' M DEEP';
 case'value':return'EARN '+fmt(sp.goal)+' COINS OF FISH';
 case'multi':return'LAND '+sp.n+' FISH IN ONE CAST';
 case'boss':return'CATCH '+FISH[sp.target].name.toUpperCase();
 case'endless':return'BIG CATCH: 10 CASTS';
 case'daily':return'SCORE '+fmt(sp.goal)+' COINS IN 5 CASTS'}return''}
const roomName=id=>PLACES[Math.floor(id/6)].short+' '+(id%6+1);
function endlessSpec(place,seed){return{id:-1,p:place,r:0,obj:'endless',mode:'endless',place,seed:seed||Math.floor(Math.random()*1e6)+1,gear:null,casts:10,goal:0,n:0,target:-1}}
function dailySpec(key,maxPlace){const h=hashStr('rrf'+key);const place=h%(Math.max(0,maxPlace)+1);
 return{id:-2,p:place,r:0,obj:'daily',mode:'daily',place,seed:h%100000+3,gear:baseGear(place),casts:5,goal:CAL.daily[place],n:0,target:-1}}
function starsFor(used,casts){const f=used/casts;return f<=.5?3:f<=.75?2:1}

/* ---------- save ---------- */
const SAVE_KEY='retroReelFishing.v1';
const store=(()=>{let mem={};try{const t='__rrf';localStorage.setItem(t,'1');localStorage.removeItem(t);return{get:k=>localStorage.getItem(k),set:(k,v)=>localStorage.setItem(k,v),del:k=>localStorage.removeItem(k)}}catch(e){return{get:k=>mem[k]||null,set:(k,v)=>{mem[k]=v},del:k=>{delete mem[k]}}}})();
function defSave(){return{v:1,cash:40,total:0,casts:0,sold:0,
 settings:{music:true,sfx:true,vib:true},stars:new Array(30).fill(0),best:new Array(30).fill(0),
 gear:{line:0,hooks:0,luck:0,reel:0,boat:0},own:{hat:{none:1},bobber:{classic:1}},eq:{hat:'none',bobber:'classic'},
 bucket:{},dex:{},kg:{},tutorial:false,daily:{d:'',done:false,stars:0},endless:{top:[]},runsSinceAd:0,golden:0,fails:{}}}
let SAVE=defSave();
function loadSave(){try{const r=store.get(SAVE_KEY);if(r){const o=JSON.parse(r);const d=defSave();
  SAVE=Object.assign(d,o);for(const k of['settings','gear','eq','daily','endless','bucket','dex','kg','fails'])SAVE[k]=Object.assign(d[k],o[k]||{});
  SAVE.own={hat:Object.assign({none:1},(o.own&&o.own.hat)||{}),bobber:Object.assign({classic:1},(o.own&&o.own.bobber)||{})};
  for(const k of['stars','best']){if(!Array.isArray(SAVE[k])||SAVE[k].length!==30)SAVE[k]=new Array(30).fill(0)}
  if(!Array.isArray(SAVE.endless.top))SAVE.endless.top=[]}}catch(e){SAVE=defSave()}}
function writeSave(){try{store.set(SAVE_KEY,JSON.stringify(SAVE))}catch(e){}}
function placeUnlocked(p){return p===0||SAVE.stars[p*6-1]>0}
function levelUnlocked(id){return id===0||SAVE.stars[id-1]>0}
function totalStars(){return SAVE.stars.reduce((a,b)=>a+b,0)}
function dexCount(){let n=0;for(const f of FISH)if(SAVE.dex[f.id])n++;return n}
function bucketValue(){let v=0;for(const k in SAVE.bucket)v+=SAVE.bucket[k]*FISH[k].val;return v}
function bucketCount(){let n=0;for(const k in SAVE.bucket)n+=SAVE.bucket[k];return n}

/* generated by tools/calib.mjs */
const CAL={"casts":[5,10,3,6,3,5,5,7,3,6,5,5,7,9,5,6,5,7,5,7,9,6,7,12,9,9,7,6,7,14],"goal":[100,100,100,66,100,100,100,100,100,167,100,100,100,100,100,476,100,100,100,100,100,773,100,100,100,100,100,932,100,100],"daily":[43,119,350,578,790]};

/* Retro Reel Fishing - fishing simulation (pure logic, no drawing): field generation, dive, rise, reel minigame, objectives */
const HAZR={jelly:8,mine:8,tire:9,boot:7};
const BASEW=[60,20,3,.45],LUCKM=[0,.3,.6,1];
const DIVE_LO=80,DIVE_HI=200,RISE_LO=55,RISE_HI=110;
function pickSpecies(r,place,luck){const L=PFISH[place];let tot=0;const ws=[];for(const f of L){const w=f.rar>=4?0:BASEW[f.rar]*(1+LUCKM[f.rar]*luck);ws.push(w);tot+=w}let x=r()*tot;for(let i=0;i<L.length;i++){x-=ws[i];if(x<=0)return L[i]}return L[0]}
function mkFish(r,f,y){const dir=r()<.5?-1:1;const sp=(10+r()*16+f.rar*5)*({long:1.3,shark:1.2,flat:.8,puffer:.7,round:.9,fish:1})[f.shape];return{id:f.id,x:XMIN+r()*(XMAX-XMIN),y:y!=null?y:lerp(f.d0,f.d1,r())*PLACES[f.p].depth*YM,vx:dir*sp,ph:r()*6.28,k:.85+r()*.4,caught:false,esc:false,slot:-1}}
function genField(w){const sp=w.sp,pl=PLACES[sp.place],D=pl.depth,r=mulberry32(w.seed*131+w.castNo*7919+17),g=w.g;
 const fish=[],haz=[];const nF=Math.round(10+D*.2);const lk=g.luck+(w.bonusLuck||0);
 for(let i=0;i<nF;i++)fish.push(mkFish(r,pickSpecies(r,sp.place,lk)));
 if(sp.target>=0&&sp.obj==='species'){for(let i=0;i<3;i++)fish.push(mkFish(r,FISH[sp.target]))}
 const legend=PFISH[sp.place][12];if(sp.obj==='boss'||r()<Math.min(.2,.01+.008*lk))fish.push(mkFish(r,legend,lerp(legend.d0,1,r())*D*YM*.99));
 const nH=Math.round(D*.09)+4,tw=pl.haz;
 for(let i=0;i<nH;i++){let t='boot',x=r(),acc=0;for(const k in tw){acc+=tw[k];if(x<=acc){t=k;break}}
  for(let tr=0;tr<8;tr++){const hz={t,x:XMIN+r()*(XMAX-XMIN),y:(8+r()*(D-9))*YM,r:HAZR[t],vx:t==='jelly'?(r()<.5?-1:1)*(14+r()*14):0,used:false,ph:r()*6.28};
   if(haz.every(o=>Math.abs(o.y-hz.y)>16||Math.abs(o.x-hz.x)>34)){haz.push(hz);break}}}
 w.fish=fish;w.haz=haz}
function newWorld(sp,gearOver,o){o=o||{};const base=sp.gear,pg=o.gear||SAVE.gear;
 const g0=gearOver||(base?{line:Math.max(base.line,pg.line),hooks:Math.max(base.hooks,pg.hooks),luck:Math.max(base.luck,pg.luck),reel:Math.max(base.reel,pg.reel),boat:Math.max(base.boat,pg.boat)}:pg);
 const gs=gearStats(g0);gs.steer=STEER*(1+.1*gs.boat);
 const w={sp,g:gs,seed:o.seed!=null?o.seed:sp.seed,castNo:0,used:0,casts:sp.casts+(o.bonusCasts||0),st:'idle',t:0,tx:W/2,hold:false,hook:{x:W/2,y:0,stun:0,slow:0,kickT:0,kickV:0},fish:[],haz:[],got:[],catches:[],
  totalValue:0,count:0,spCount:0,bestPx:0,over:null,res:null,conts:0,ev:[],bonusLuck:o.bonusLuck||0,reel:null,maxPx:0,diveV:0,riseV:0,score:0,lastCast:null,bossGot:false};
 return w}
function cast(w,power){if(w.st!=='idle'||w.over)return false;const pl=PLACES[w.sp.place];power=clamp(power,0,1);
 w.castNo++;w.used++;w.got=[];w.lastCast=null;const capM=Math.min(w.g.lineM,pl.depth-1);w.maxPx=capM*YM*(.3+.7*power);
 w.diveV=clamp(w.maxPx/5,DIVE_LO,DIVE_HI);w.riseV=clamp(w.maxPx/9,RISE_LO,RISE_HI);
 w.hook.x=W/2;w.hook.y=0;w.hook.stun=0;w.hook.slow=0;w.hook.kickT=0;w.tx=W/2;if(w.aimFor===w.castNo)w.aimFor=-1;else genField(w);w.st='dive';w.t=0;w.power=power;w.ev.push({t:'cast',power});w.ev.push({t:'splash',x:W/2});return true}
/* Aim phase preview: generate the field of the NEXT cast (castNo+1) without consuming it, so the fish and hazards shown
   while aiming are exactly the ones the cast gets. cast() reuses it when aimFor matches. */
function prepAim(w){if(!w||w.over||w.st!=='idle')return;if(w.aimFor===w.castNo+1)return;const c=w.castNo;w.castNo=c+1;genField(w);w.castNo=c;w.aimFor=c+1}
/* idle swimming while aiming (visual only, no RNG, same motion rules as step()) */
function aimSwim(w,dt){if(!w||w.st!=='idle')return;
 for(const f of w.fish){if(f.caught)continue;f.x+=f.vx*dt;f.ph+=dt;if(f.x<-16){f.x=-16;f.vx=Math.abs(f.vx)}else if(f.x>W+16){f.x=W+16;f.vx=-Math.abs(f.vx)}}
 for(const z of w.haz)if(z.t==='jelly'){z.x+=z.vx*dt;z.ph+=dt;if(z.x<XMIN-4){z.x=XMIN-4;z.vx=Math.abs(z.vx)}else if(z.x>XMAX+4){z.x=XMAX+4;z.vx=-Math.abs(z.vx)}}}
function targetFishId(w){const sp=w.sp;if(sp.obj==='species'&&sp.target>=0)return sp.target;if(sp.obj==='boss')return PFISH[sp.place][12].id;return -1}
function dropFish(w,f,all){f.caught=false;f.slot=-1;f.esc=true;f.vx*=1.6;w.ev.push({t:'lose',id:f.id,x:w.hook.x,y:w.hook.y})}
function hitHaz(w,hz){const h=w.hook,rising=w.st==='rise';hz.used=true;
 if(hz.t==='jelly'){w.ev.push({t:'zap',x:hz.x,y:hz.y});h.stun=.55;if(!rising)w.st='rise';else if(w.got.length){dropFish(w,w.got.pop())}}
 else if(hz.t==='mine'){w.ev.push({t:'boom',x:hz.x,y:hz.y});h.stun=.6;if(!rising)w.st='rise';else{while(w.got.length)dropFish(w,w.got.pop())}}
 else if(hz.t==='tire'){w.ev.push({t:'bounce',x:hz.x,y:hz.y});h.kickT=.28;h.kickV=(h.x<hz.x?-1:1)*170}
 else{w.ev.push({t:'boot',x:hz.x,y:hz.y});h.slow=.9}}
function startReel(w,f){w.st='reel';w.reel={f,prog:0,ten:.1,t:0,phase:'calm',pt:0,gap:.8+(w.seed*7+w.castNo*3+f.id)%7/10,n:0};w.ev.push({t:'reelStart',id:f.id,x:w.hook.x,y:w.hook.y})}
function stepReel(w,dt){const R=w.reel,f=R.f;R.t+=dt;R.pt+=dt;
 if(R.phase==='calm'&&R.pt>=R.gap){R.phase='warn';R.pt=0}else if(R.phase==='warn'&&R.pt>=.3){R.phase='red';R.pt=0;w.ev.push({t:'yank'})}else if(R.phase==='red'&&R.pt>=.7){R.phase='calm';R.pt=0;R.n++;R.gap=.8+((R.n*37+f.id*11+w.castNo)%9)/10}
 const rl=.4*(1+.18*w.g.reel)/FISH[f.id].fight,hold=w.hold;
 R.prog=clamp(R.prog+(hold?rl:-.04)*dt,0,1.2);
 R.ten=Math.max(0,R.ten+(hold?(R.phase==='red'?1.2:.12):-1)*dt);
 if(R.ten>=1){f.esc=true;f.vx*=1.8;w.st='rise';w.reel=null;w.ev.push({t:'reelFail',x:w.hook.x,y:w.hook.y,why:'snap'});return}
 if(R.t>28){f.esc=true;w.st='rise';w.reel=null;w.ev.push({t:'reelFail',x:w.hook.x,y:w.hook.y,why:'time'});return}
 if(R.prog>=1){f.caught=true;f.slot=w.got.length;w.got.push(f);w.st='rise';w.reel=null;w.ev.push({t:'reelWin',id:f.id,x:w.hook.x,y:w.hook.y})}}
function step(w,dt){if(w.st==='idle'||w.st==='end')return;w.t+=dt;const h=w.hook;
 for(const f of w.fish){if(f.caught)continue;f.x+=f.vx*dt;f.ph+=dt;if(f.x<-16){f.x=-16;f.vx=Math.abs(f.vx)}else if(f.x>W+16){f.x=W+16;f.vx=-Math.abs(f.vx)}}
 for(const z of w.haz)if(z.t==='jelly'){z.x+=z.vx*dt;z.ph+=dt;if(z.x<XMIN-4){z.x=XMIN-4;z.vx=Math.abs(z.vx)}else if(z.x>XMAX+4){z.x=XMAX+4;z.vx=-Math.abs(z.vx)}}
 if(w.st==='reel'){stepReel(w,dt);return}
 if(h.stun>0)h.stun=Math.max(0,h.stun-dt);else{const sp=w.g.steer*(h.slow>0?.6:1);h.x+=clamp(w.tx-h.x,-sp*dt,sp*dt)}
 if(h.kickT>0){h.kickT-=dt;h.x+=h.kickV*dt*(h.kickT/.28)}
 if(h.slow>0)h.slow-=dt;h.x=clamp(h.x,XMIN,XMAX);
 const mv=(w.st==='dive'?w.diveV:w.riseV)*(h.slow>0?.55:1);
 if(w.st==='dive'){h.y+=mv*dt;if(h.y>=w.maxPx){h.y=w.maxPx;w.st='rise';w.ev.push({t:'turn',y:h.y})}}
 else h.y-=mv*dt;
 if(h.y>w.bestPx)w.bestPx=h.y;
 for(const z of w.haz){if(z.used)continue;const dx=z.x-h.x,dy=z.y-h.y;if(dx*dx+dy*dy<(z.r+3)*(z.r+3)){hitHaz(w,z);if(w.st==='reel')return}}
 if(w.st==='rise'){const cap=w.g.hooks;
  for(const f of w.fish){if(f.caught||f.esc)continue;const F=FISH[f.id];if(w.got.length>=cap)break;
   if(Math.abs(f.x-h.x)<F.len*.5+4&&Math.abs(f.y-h.y)<F.h*.5+5){if(F.big){startReel(w,f);return}f.caught=true;f.slot=w.got.length;w.got.push(f);w.ev.push({t:'hook',id:f.id,x:h.x,y:h.y})}}
  for(let i=0;i<w.got.length;i++){const f=w.got[i];f.x=h.x+(i%2?9:-9)*(1+(i>>1)*.4)*(i?1:0);f.y=h.y+8+Math.floor((i+1)/2)*7}
  if(h.y<=0){h.y=0;endCast(w)}}}
function endCast(w){w.st='end';const sp=w.sp;let val=0;const list=[];
 for(const f of w.got){const F=FISH[f.id];const v=Math.max(1,Math.round(F.val*f.k));val+=v;list.push({id:f.id,k:f.k,val:v});w.catches.push({id:f.id,k:f.k,val:v});w.count++;if(sp.target>=0&&f.id===sp.target)w.spCount++;if(FISH[f.id].rar===4&&sp.target===f.id)w.bossGot=true}
 w.totalValue+=val;w.score=w.totalValue;w.lastCast={fish:list,value:val,depthM:Math.round(w.maxPx/YM),bestM:Math.round(w.bestPx/YM),n:list.length};w.ev.push({t:'surface',n:list.length});
 let won=false;
 switch(sp.obj){case'count':won=w.count>=sp.n;break;case'species':won=w.spCount>=sp.n;break;case'depth':won=w.bestPx/YM>=sp.n;break;case'value':won=w.totalValue>=sp.goal;break;case'multi':won=list.length>=sp.n;break;case'boss':won=w.bossGot;break}
 if(sp.mode==='level'){if(won)finish(w,true);else if(w.used>=w.casts)finish(w,false)}
 else if(w.used>=w.casts)finish(w,sp.mode==='daily'?w.score>=sp.goal:true)}
function finish(w,won){w.over=won?'won':'lost';const sp=w.sp;
 let stars=0;if(won){if(sp.mode==='level')stars=starsFor(w.used,sp.casts);else if(sp.mode==='daily')stars=w.score>=sp.goal*1.5?3:w.score>=sp.goal*1.25?2:1}
 w.res={won,stars,used:w.used,casts:w.casts,score:w.score,count:w.count,value:w.totalValue,reason:won?'':'out'};w.ev.push({t:won?'won':'lost'})}
function continueRun(w){if(w.over!=='lost'||w.conts>=2)return false;w.conts++;w.casts++;w.over=null;w.res=null;w.st='idle';return true}

/* Retro Reel Fishing - runtime chiptune island swing (dock + one loop per place) + SFX. DSP is pure JS (Float32 buffers, also exported to WAV by node tools);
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
 dock:{name:'Sunny Dock',bpm:104,root:60,scale:SCALES.major,progs:[[0,3,0,4],[0,5,3,4],[3,4,0,5],[0,3,4,0]],swing:.3,duty:.25,drum:3,seed:9101,padWave:'tri',padV:.06,arpWave:'pulse',arpV:.04,leadWave:'tri',leadV:.16,vib:.014,bassSet:[5,4,5],bassV:.2,echo:.22,echoG:.25},
 pond:{name:'Lazy Pond Afternoon',bpm:104,root:62,scale:SCALES.major,progs:[[0,4,5,3],[0,3,4,4],[5,3,0,4],[0,5,3,4]],swing:.32,duty:.25,drum:3,seed:9202,leadWave:'tri',leadV:.17,bassSet:[5,4,5],bassV:.2,arpV:.035,padV:.06,echo:.24,echoG:.28},
 river:{name:'Rapids Rock Steady',bpm:108,root:57,scale:SCALES.mixo,progs:[[0,3,4,3],[0,6,3,4],[3,3,0,4],[0,3,6,4]],swing:.3,duty:.25,drum:1,seed:9303,bassSet:[2,0,2],bassV:.22,leadV:.13,vib:.012,arpV:.04,echo:.18,echoG:.22},
 reef:{name:'Coral Calypso',bpm:100,root:64,scale:SCALES.lydian,progs:[[0,3,4,0],[0,5,3,4],[3,4,0,5],[0,4,5,3]],swing:.34,duty:.125,drum:2,seed:9404,leadWave:'pulse',leadV:.12,vib:.012,bassSet:[3,1,3],bassV:.2,arpV:.045,arpOct:24,padWave:'sin',padV:.06,echo:.26,echoG:.3},
 arctic:{name:'Frozen Pond Waltz',bpm:100,root:59,scale:SCALES.dorian,progs:[[0,3,0,4],[0,5,3,4],[5,3,0,4],[0,3,5,4]],swing:.22,duty:.5,drum:3,seed:9505,leadWave:'sin',leadV:.17,vib:.02,padWave:'sin',padV:.07,padUp:12,arpWave:'tri',arpV:.04,arpOct:24,bassSet:[3,1,3],bassV:.18,echo:.34,echoG:.38},
 abyss:{name:'Deep Blue Drift',bpm:104,root:55,scale:SCALES.minor,progs:[[0,5,3,4],[0,3,6,4],[5,3,0,4],[0,5,6,4]],swing:.28,duty:.25,drum:1,seed:9606,leadWave:'tri',leadV:.16,vib:.02,bassSet:[0,5,2],bassV:.23,padWave:'sin',padV:.08,arpV:.035,echo:.3,echoG:.34}};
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
 sell:(b)=>{[1318,1568,1760,2093,1760,2349].forEach((f,i)=>vb(b,i*.06,.1,f,.25,'pulse',{duty:.25,r:.04}));nz(b,0,.08,.18,{hp:1,dec:.03})},
 star:(b)=>{arpn(b,[659,784,988,1319,1568],0,.09,.2,.3,{duty:.125,r:.1,sus:.5,dec:.15})},
 tick:(b)=>{vb(b,0,.02,1800,.12,'pulse',{duty:.25,r:.01})},
 count:(b)=>{vb(b,0,.12,520,.3,'pulse',{duty:.5,r:.04})},
 charge:(b)=>{vb(b,0,.1,300,.18,'tri',{f1:340,r:.03})},
 cast:(b)=>{nz(b,0,.22,.3,{dec:.09,lp:.5,sweep:.5});vb(b,0,.2,500,.2,'sin',{f1:1400,r:.06})},
 splash:(b)=>{nz(b,0,.35,.5,{dec:.12,lp:.55});nz(b,.04,.25,.3,{dec:.1,hp:1});vb(b,0,.2,300,.25,'sin',{f1:90,r:.1})},
 surface:(b)=>{nz(b,0,.28,.38,{dec:.1,lp:.6});vb(b,0,.15,400,.2,'sin',{f1:900,r:.05})},
 bubble:(b)=>{vb(b,0,.08,500,.22,'sin',{f1:1100,r:.03});vb(b,.1,.07,700,.18,'sin',{f1:1300,r:.03})},
 hook:(b)=>{vb(b,0,.06,880,.28,'pulse',{duty:.25,r:.02});vb(b,.06,.12,1320,.28,'pulse',{duty:.25,r:.06})},
 catch:(b)=>{arpn(b,[523,659,784,1047],0,.07,.16,.3,{duty:.25,r:.08});vb(b,.28,.4,1568,.2,'sin',{r:.25})},
 newfish:(b)=>{arpn(b,[659,784,988,1319,1175,1568,1976],0,.07,.18,.28,{duty:.125,r:.1,sus:.5,dec:.15});vb(b,.5,.6,2093,.2,'sin',{r:.4,sus:.3,dec:.2})},
 stamp:(b)=>{kick(b,0,.7);nz(b,0,.12,.4,{dec:.04,lp:.7});vb(b,0,.1,220,.3,'saw',{f1:100,r:.04})},
 yank:(b)=>{vb(b,0,.14,900,.2,'saw',{f1:600,vib:.05,vibf:30,r:.04})},
 reeltick:(b)=>{vb(b,0,.025,1400,.14,'pulse',{duty:.125,r:.01})},
 reelwin:(b)=>{arpn(b,[392,523,659,784,1047],0,.06,.14,.3,{duty:.25,r:.08});nz(b,0,.15,.15,{dec:.06,hp:1})},
 snap:(b)=>{nz(b,0,.07,.5,{dec:.025,hp:1});vb(b,0,.2,1500,.25,'saw',{f1:200,r:.06})},
 zap:(b)=>{vb(b,0,.3,1200,.3,'saw',{f1:200,vib:.3,vibf:40,r:.08});nz(b,0,.2,.25,{dec:.08,hp:1})},
 boom:(b)=>{nz(b,0,.4,.6,{dec:.14,lp:.5});kick(b,0,.7);vb(b,0,.3,200,.3,'saw',{f1:50,r:.1})},
 boot:(b)=>{vb(b,0,.14,160,.4,'sin',{f1:80,r:.05});nz(b,0,.08,.25,{dec:.03,lp:.4})},
 bounce:(b)=>{vb(b,0,.22,300,.3,'sin',{f1:900,r:.06,vib:.1,vibf:18})},
 win:(b)=>{const n=[523,659,784,1047,0,784,1047,1319];const t=[0,.12,.24,.36,.5,.6,.72,.86];n.forEach((f,i)=>{if(!f)return;vb(b,t[i],i===7?.6:.12,f,.28,'pulse',{duty:.25,r:.08,vib:i===7?.02:0});vb(b,t[i],i===7?.6:.12,f/2,.18,'tri',{r:.08})})},
 lose:(b)=>{[392,370,349,330].forEach((f,i)=>vb(b,i*.22,i===3?.6:.2,f,.3,'pulse',{duty:.5,r:.08,vib:i===3?.02:0,vibf:6}))},
 boss:(b)=>{vb(b,0,.5,110,.4,'saw',{f1:70,vib:.05,vibf:5,r:.2});vb(b,.1,.5,165,.2,'tri',{f1:100,r:.2});arpn(b,[330,392,330,262],.3,.1,.14,.2,{duty:.5})},
 legend:(b)=>{arpn(b,[392,523,659,784,1047,1319,1568,2093],0,.08,.25,.28,{duty:.125,r:.15,sus:.5,dec:.2});vb(b,.7,.9,1047,.2,'sin',{f1:2093,r:.5})},
 unlock:(b)=>{arpn(b,[523,659,784,1047,1319,1568],0,.06,.16,.26,{duty:.125,r:.08})},
 gold:(b)=>{arpn(b,[1047,1319,1568,2093],0,.05,.2,.24,{duty:.125,r:.15,sus:.5,dec:.1});nz(b,0,.3,.12,{dec:.12,hp:1})},
 equip:(b)=>{vb(b,0,.06,700,.25,'pulse',{duty:.25,r:.02});vb(b,.06,.1,1050,.25,'pulse',{duty:.25,r:.04})},
 pick:(b)=>{vb(b,0,.05,880,.22,'pulse',{duty:.5,r:.02})},
 whoosh:(b)=>{nz(b,0,.3,.25,{dec:.12,lp:.2,sweep:.6})},
 wave:(b)=>{nz(b,0,.6,.14,{dec:.3,lp:.25,sweep:.15})},
 ding:(b)=>{vb(b,0,.4,1568,.25,'sin',{r:.3,sus:.2,dec:.1})},
 gulp:(b)=>{vb(b,0,.12,300,.3,'sin',{f1:700,r:.04});vb(b,.1,.1,500,.25,'sin',{f1:250,r:.04})}};
const SFX_LEN={click:.2,back:.2,buy:.9,nope:.4,pause:.2,coin:.4,sell:.5,star:.9,tick:.08,count:.2,charge:.15,cast:.4,splash:.5,surface:.4,bubble:.25,hook:.3,catch:.7,newfish:1.2,stamp:.3,yank:.2,reeltick:.06,reelwin:.6,snap:.4,zap:.4,boom:.7,boot:.25,bounce:.3,win:1.6,lose:1.2,boss:1,legend:1.8,unlock:.8,gold:.6,equip:.3,pick:.12,whoosh:.4,wave:.8,ding:.5,gulp:.3};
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


/* Retro Reel Fishing - pixel art: fish sprites, hazards, boat and angler, backgrounds, icons */
const SURF=74;
function hexRGB(c){const n=parseInt(c.slice(1),16);return[n>>16&255,n>>8&255,n&255]}
const FSP={},FSIL={};
function fishSprite(id){let s=FSP[id];if(s)return s;const F=FISH[id],len=F.len,hh=Math.max(5,F.h),tail=Math.round(len*.3),Wd=len+tail+4,Hd=hh+Math.round(hh*.55)+5;
 const c2=document.createElement('canvas');c2.width=Wd;c2.height=Hd;const g=c2.getContext('2d');const px=new Array(Wd*Hd).fill(null);const cy=Math.floor(Hd/2);
 const ex={fish:2,round:2,flat:2,puffer:2.2,long:3,shark:2.4}[F.shape],taper=F.shape==='long'||F.shape==='shark';
 const fin=mix(F.a,F.b,.5),dk=mix(F.a,'#000000',.32),lt=mix(F.b,'#ffffff',.5);
 const set=(x,y,c)=>{if(x>=0&&y>=0&&x<Wd&&y<Hd)px[y*Wd+x]=c};
 const top=new Array(Wd).fill(cy),bot=new Array(Wd).fill(cy);
 for(let x=0;x<Wd;x++){const u=(x-tail)/len;let hy=0;
  if(x>=tail&&x<tail+len){const a=len/2,dx=(x-tail-a+.5)/a;let b=hh/2;if(taper)b*=.45+.55*u;const t=1-Math.pow(Math.abs(dx),ex);hy=t>0?b*Math.pow(t,1/ex):0}
  else if(x<tail){const k=x/tail;hy=1.5+(hh*.42-1.5)*(1-k)}
  if(hy>=.5){top[x]=Math.round(cy-hy);bot[x]=Math.round(cy+hy-.01)}else{top[x]=cy+1;bot[x]=cy}
  for(let y=top[x];y<=bot[x];y++){if(top[x]>bot[x])break;const inBody=x>=tail;let c=inBody?F.a:fin;if(inBody&&y>cy+hh*.1)c=F.b;set(x,y,c)}}
 // fins
 if(F.shape!=='flat'){const f0=tail+Math.round(len*.36),f1=tail+Math.round(len*.64);for(let x=f0;x<=f1;x++){const k=1-Math.abs((x-(f0+f1)/2)/((f1-f0)/2));const fh=Math.round(hh*.3*k+(k>0?1:0));for(let y=1;y<=fh;y++)set(x-Math.round(y*.4),top[x]-y,fin)}}
 {const f0=tail+Math.round(len*.42),f1=tail+Math.round(len*.58);for(let x=f0;x<=f1;x++){const fh=Math.round(hh*.18)+1;for(let y=1;y<=fh;y++)set(x-Math.round(y*.5),bot[x]+y,fin)}}
 const r=mulberry32(id*77+3);
 for(let x=tail;x<tail+len;x++){const u=(x-tail)/len;for(let y=top[x];y<=bot[x];y++){const i=y*Wd+x;if(!px[i])continue;
  if(F.pat==='stripe'&&Math.abs(y-(cy-hh*.08))<.8&&u>.15&&u<.85)px[i]=dk;
  if(F.pat==='bands'&&((u>.26&&u<.33)||(u>.48&&u<.55)||(u>.68&&u<.73)))px[i]=dk}}
 if(F.pat==='spots'||F.pat==='dots'){const n=Math.round(len/2.6);for(let k=0;k<n;k++){const x=tail+Math.floor(r()*len*.8),y=Math.floor(lerp(top[Math.min(x,Wd-1)],bot[Math.min(x,Wd-1)],r()));const i=y*Wd+x;if(px[i]&&y<cy+hh*.2)px[i]=F.pat==='spots'?dk:lt}}
 const ex2=tail+Math.round(len*.82),ey=cy-Math.round(hh*.12);set(ex2,ey,'#ffffff');if(hh>9||len>16){set(ex2+1,ey,'#ffffff');set(ex2,ey+1,'#ffffff');set(ex2+1,ey+1,'#111111')}else set(ex2,ey,'#111111');
 if(len>13)set(tail+len-1,cy+Math.round(hh*.12),dk);
 const out=px.slice();for(let y=0;y<Hd;y++)for(let x=0;x<Wd;x++){if(px[y*Wd+x])continue;if((x>0&&px[y*Wd+x-1])||(x<Wd-1&&px[y*Wd+x+1])||(y>0&&px[(y-1)*Wd+x])||(y<Hd-1&&px[(y+1)*Wd+x]))out[y*Wd+x]=OUT}
 for(let y=0;y<Hd;y++)for(let x=0;x<Wd;x++){const c=out[y*Wd+x];if(c){g.fillStyle=c;g.fillRect(x,y,1,1)}}
 s={c:c2,w:Wd,h:Hd,cy};FSP[id]=s;return s}
function fishSil(id){let s=FSIL[id];if(s)return s;const b=fishSprite(id),c2=document.createElement('canvas');c2.width=b.w;c2.height=b.h;const g=c2.getContext('2d');g.drawImage(b.c,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#1c2a52';g.fillRect(0,0,b.w,b.h);s={c:c2,w:b.w,h:b.h,cy:b.cy};FSIL[id]=s;return s}
/* head faces right; dir<0 flips */
function drawFish(id,x,y,dir,sc,sil,wob){const s=sil?fishSil(id):fishSprite(id);sc=sc||1;cx.save();cx.translate(Math.round(x),Math.round(y+(wob||0)));cx.scale(dir<0?-sc:sc,sc);cx.drawImage(s.c,-Math.round(s.w/2),-s.cy);cx.restore()}
function sparkle(x,y,t,col){const k=Math.floor(t*6)%4;const o=[[0,0],[1,1],[0,1],[1,0]][k];R(x+o[0],y+o[1],1,1,col||'#fff')}

/* ---------- hazards ---------- */
function drawHaz(z,sy,t){const x=Math.round(z.x),y=Math.round(sy);
 if(z.t==='jelly'){const p=Math.floor(t*4+z.ph)%2;R(x-8,y-5,16,2,OUT);R(x-7,y-7,14,2,OUT);R(x-5,y-8,10,1,OUT);R(x-7,y-5,14,5,'#ff7ac8');R(x-5,y-7,10,2,'#ff7ac8');R(x-4,y-7,4,1,'#ffc0e8');R(x-3,y-3,2,2,'#ffffff');R(x+2,y-3,2,2,'#ffffff');
  for(let i=-6;i<=6;i+=3){const l=5+((i+6+p*3)%6);R(x+i,y,1,l,'#ffa0dc');R(x+i+(p?1:0),y+l,1,1,'#ffa0dc')}if(Math.floor(t*8)%2)R(x-6,y-9,1,1,'#ffff80')}
 else if(z.t==='mine'){R(x-8,y-3,16,6,OUT);R(x-6,y-6,12,12,OUT);R(x-3,y-8,6,16,OUT);R(x-5,y-5,10,10,'#4a5068');R(x-6,y-3,12,6,'#4a5068');R(x-4,y-5,3,3,'#8a92b0');
  for(const[dx,dy]of[[0,-9],[0,8],[-9,0],[8,0],[-7,-7],[6,-7],[-7,6],[6,6]])R(x+dx,y+dy,2,2,OUT);R(x-1,y-1,3,3,Math.floor(t*4)%2?'#ff4040':'#801818')}
 else if(z.t==='tire'){R(x-9,y-5,18,10,OUT);R(x-7,y-7,14,14,OUT);R(x-8,y-5,16,10,'#2a2a34');R(x-6,y-6,12,12,'#2a2a34');R(x-6,y-3,12,6,'#2a2a34');R(x-3,y-3,6,6,'#8ad0f0');R(x-3,y-3,6,2,'#bfe8ff');R(x-2,y-2,4,4,'#8ad0f0');R(x-8,y-4,2,2,'#4a4a58');R(x+5,y+2,2,2,'#4a4a58')}
 else{R(x-5,y-7,6,2,OUT);R(x-6,y-6,8,10,OUT);R(x-7,y+1,13,5,OUT);R(x-5,y-6,5,9,'#8a5a2a');R(x-6,y+2,11,3,'#6a3a1a');R(x-5,y+4,11,2,'#3a2a1a');R(x-4,y-6,5,2,'#a87a3a');R(x-2,y-4,2,1,'#e8e0c0');R(x-2,y-2,2,1,'#e8e0c0')}}

/* ---------- boat, angler, hats ---------- */
function drawHat(id,x,y){const H=HATS.find(h=>h.id===id);if(!H||id==='none')return;
 if(id==='cap'){R(x-4,y-3,8,3,OUT);R(x-3,y-4,6,3,H.c);R(x-1,y-1,8,2,OUT);R(x,y-1,6,1,mix(H.c,'#000',.2))}
 else if(id==='straw'){R(x-7,y-1,14,3,OUT);R(x-6,y-1,12,2,H.c);R(x-3,y-5,6,4,OUT);R(x-2,y-4,4,3,H.c);R(x-2,y-2,4,1,'#c04a2a')}
 else if(id==='sailor'){R(x-4,y-4,8,5,OUT);R(x-3,y-3,6,3,H.c);R(x-3,y-1,6,1,'#3a5ad0');R(x-4,y+1,8,1,OUT)}
 else if(id==='pirate'){R(x-7,y-4,14,5,OUT);R(x-6,y-3,12,3,H.c);R(x-4,y-5,8,2,OUT);R(x-3,y-4,6,2,H.c);R(x-1,y-3,2,2,'#fff');R(x-2,y-2,4,1,'#fff')}
 else if(id==='wizard'){R(x-6,y-1,12,3,OUT);R(x-5,y-1,10,2,H.c);R(x-3,y-5,6,4,OUT);R(x-2,y-6,4,5,H.c);R(x-1,y-9,3,4,OUT);R(x-1,y-8,2,3,H.c);R(x-2,y-2,5,1,'#ffd23c')}}
function drawBoat(x,y,t,hatId,tier){const b=Math.round(Math.sin(t*2)*1);y+=b;const wd=36+(tier||0)*2;
 R(x-wd/2-1,y-3,wd+2,9,OUT);R(x-wd/2,y-2,wd,7,'#d8602a');R(x-wd/2,y-2,wd,2,'#ff9a4a');R(x-wd/2+2,y+3,wd-4,2,'#8a3a1a');R(x-wd/2-3,y-4,4,3,OUT);R(x+wd/2-1,y-4,4,3,OUT);R(x-wd/2-2,y-3,3,2,'#ff9a4a');R(x+wd/2,y-3,3,2,'#ff9a4a');
 if((tier||0)>=2){R(x-wd/2+4,y-1,wd-8,1,'#ffe0a0')}
 if((tier||0)>=4){R(x+8,y-12,2,10,OUT);R(x+9,y-12,6,4,'#ff4a4a')}
 // angler
 const ax=x-7;R(ax-4,y-11,9,10,OUT);R(ax-3,y-10,7,8,'#3a8ad8');R(ax-3,y-10,7,2,'#6ab0f0');R(ax-4,y-17,8,7,OUT);R(ax-3,y-16,6,6,'#f4c8a0');R(ax-2,y-14,1,1,'#222');R(ax+1,y-14,1,1,'#222');R(ax-1,y-12,2,1,'#c0603a');
 drawHat(hatId||'none',ax,y-16);
 R(ax+3,y-8,5,2,'#3a8ad8');
 const rx=ax+5,ry=y-8,tx=x+20,ty=y-26;for(let i=0;i<=14;i++){const k=i/14;R(rx+k*(tx-rx),ry+k*(ty-ry),1,1,i>10?'#6a4a2a':'#8a5a2a')}
 return{tx,ty,hy:y}}
function drawLine(x1,y1,x2,y2,col){const n=Math.max(1,Math.ceil(Math.hypot(x2-x1,y2-y1)/2));cx.fillStyle=col||'#f4f4ff';for(let i=0;i<=n;i++){const k=i/n;cx.fillRect(Math.round(x1+(x2-x1)*k),Math.round(y1+(y2-y1)*k),1,1)}}
function drawLure(x,y,bobId,t,red){const B=BOBBERS.find(b=>b.id===bobId)||BOBBERS[0];
 R(x-3,y-4,7,7,OUT);R(x-2,y-5,5,9,OUT);R(x-2,y-4,5,4,B.a);R(x-2,y-1,5,3,B.b);R(x-1,y-4,1,2,mix(B.a,'#fff',.5));
 if(bobId==='duck'){R(x+2,y-3,2,1,'#ff8a2a');R(x-1,y-3,1,1,'#222')}if(bobId==='star'){R(x,y-6,1,1,'#fff')}if(bobId==='heart'){R(x-1,y-5,3,1,B.a)}if(bobId==='glow'&&Math.floor(t*5)%2)R(x-4,y-6,1,1,'#ffff90');if(bobId==='gold')sparkle(x+2,y-6,t,'#fff');
 R(x,y+3,1,3,OUT);R(x-1,y+5,3,2,OUT);R(x,y+3,1,2,'#d0d8e8');R(x-1,y+5,1,1,'#d0d8e8');R(x+1,y+4,1,1,'#d0d8e8')}

/* ---------- backgrounds ---------- */
function cloud(x,y,s,col){R(x,y+2*s,14*s,3*s,col);R(x+3*s,y,6*s,5*s,col);R(x+8*s,y+s,5*s,4*s,col)}
function drawSky(p,t,cam,hh){const pl=PLACES[p];const top=pl.sky[0],bot=pl.sky[1];const sh=SURF-cam;if(sh<=0)return;if(cam<0)R(0,0,W,-cam+1,top);
 for(let i=0;i<8;i++)R(0,i*Math.ceil(SURF/8)-cam,W,Math.ceil(SURF/8)+1,mix(top,bot,i/7));
 const o=-cam;
 // sun/moon sit in the right-hand sky between the title band (y 0..32) and the horizon strip (y 62..74)
 if(p<4){R(190,36+o,12,12,'#fff6b0');R(192,34+o,8,16,'#fff6b0');R(188,38+o,16,8,'#fff6b0');R(192,38+o,8,8,'#ffe060')}
 else{R(190,36+o,12,12,'#e8e0ff');R(194,36+o,8,12,'#5a7ac8');R(195,40+o,3,3,'#c8c0f0')}
 const cl=p===4?'#9aa8d8':'#ffffff';cloud(((t*3)%260)-30,16+o,1,cl);cloud(((t*2+110)%270)-30,34+o,1,cl);
 // far shore: a strip of land along the waterline so horizon features (barn, reeds, palms, ice) stand on ground
 drawShore(p,o,t)
 // horizon features
 if(p===0){R(8,46+o,22,17,'#b03a2a');R(8,44+o,22,2,'#802818');R(12,40+o,14,4,'#802818');R(16,52+o,6,11,'#4a2a1a');for(let i=0;i<5;i++){R(172+i*6,50+o,2,15,'#3a7a2a');R(171+i*6,48+o,4,3,'#6a4a2a')}}
 else if(p===1){for(let i=0;i<5;i++)R(i*46-10,56+o-(i%2)*8,60,30,'#5a9a5a');R(160,40+o,10,30,'#b8ecf0');R(162,44+o,2,26,'#f0ffff');R(166,46+o,2,24,'#f0ffff')}
 else if(p===2){R(20,58+o,70,8,'#e8d090');R(62,36+o,3,24,'#6a4a2a');R(52,34+o,24,3,'#2a9a4a');R(54,31+o,8,3,'#2a9a4a');R(66,31+o,8,3,'#2a9a4a');R(150,60+o,50,6,'#e8d090')}
 else if(p===3){R(0,60+o,216,14,'#e8f4ff');R(24,50+o,34,14,'#ffffff');R(30,44+o,22,8,'#ffffff');R(34,56+o,8,8,'#6a9ad0');R(110,56+o,60,8,'#d8ecff');R(170,50+o,30,14,'#ffffff')}
 else{R(0,64+o,216,10,'#2a3a7a');for(let i=0;i<4;i++)R(10+i*55,52+o,12,16,'#3a4a8a');R(0,70+o,216,4,'#4a5a9a')}
}
function drawShore(p,o,t){const y=62;
 if(p===0){ // farm pond: grassy bank
  R(0,y+o,W,SURF-y,'#6aae3a');R(0,y+o,W,2,'#8fd055');R(0,SURF-3+o,W,3,'#4a8a2a');
  for(let x=3;x<W;x+=11){R(x,y+4+o,1,3,'#4a8a2a');R(x+5,y+6+o,1,2,'#8fd055')}}
 else if(p===1){ // river: rocky green bank
  R(0,y+o,W,SURF-y,'#5c8a48');R(0,y+o,W,2,'#7fb060');R(0,SURF-3+o,W,3,'#3f6a34');
  for(let x=6;x<W;x+=17){R(x,y+5+o,4,2,'#8a8a80')}}
 else if(p===2){ // reef: sand bar
  R(0,y+o,W,SURF-y,'#e8d090');R(0,y+o,W,2,'#f6e4b0');R(0,SURF-3+o,W,3,'#c8a868')}
 else if(p===3){ // arctic: snow shelf
  R(0,y+o,W,SURF-y,'#e8f4ff');R(0,y+o,W,2,'#ffffff');R(0,SURF-3+o,W,3,'#b8d4f0')}
 else{ // abyss: dark rocky shore
  R(0,y+o,W,SURF-y,'#2a3a7a');R(0,y+o,W,2,'#4a5a9a');R(0,SURF-3+o,W,3,'#1a2552')}}
function seaCol(p,wy){const pl=PLACES[p],D=pl.depth*YM;return mix(pl.sea[0],pl.sea[1],clamp(wy/D,0,1))}
function drawSea(p,t,cam,hh,ds){const D=PLACES[p].depth*YM;const step=24;const y0=Math.floor(cam/step)*step;
 for(let wy=Math.max(0,y0);wy<cam+hh+step;wy+=step){const sy=SURF+wy-cam;if(sy+step<0)continue;R(0,Math.max(SURF-cam,sy),W,step+1,seaCol(p,wy))}
 // light rays
 if(cam<D*.5){cx.globalAlpha=.1*(1-cam/(D*.5+1));for(let i=0;i<4;i++){const x=20+i*52+Math.sin(t*.5+i)*8;cx.fillStyle='#fff';cx.beginPath();cx.moveTo(x,SURF-cam);cx.lineTo(x+14,SURF-cam);cx.lineTo(x+40,SURF-cam+200);cx.lineTo(x+16,SURF-cam+200);cx.fill()}cx.globalAlpha=1}
 // waves line
 if(cam<8){const wy=SURF-cam;for(let x=0;x<W;x+=4){const o=Math.round(Math.sin(t*3+x*.15)*1);R(x,wy-1+o,4,2,'#d8f4ff')}R(0,wy+1,W,1,mix(PLACES[p].sea[0],'#ffffff',.3))}
 // ambient bubbles
 cx.globalAlpha=.5;for(let i=0;i<16;i++){const x=(i*47+Math.sin(t*.8+i)*5+W)%W,y=((i*61+400-(t*14+i*17)%420+420)%420)+SURF;R(x,y,2,2,'#e8faff')}cx.globalAlpha=1;
 // seabed
 const by=SURF+D-cam;if(by<hh){R(0,by,W,hh-by+40,'#c8a868');R(0,by,W,3,'#e8cc8a');R(0,by+14,W,hh,'#a88848');
  for(let i=0;i<10;i++){const x=i*24+(i%3)*6;if(p===2){const c=['#ff6a8a','#ffa03a','#c85aff'][i%3];R(x,by-10-(i%4)*3,3,12+(i%4)*3,c);R(x-3,by-8-(i%4)*3,3,3,c);R(x+3,by-6,3,3,c)}else if(p===3){R(x,by-6-(i%3)*3,6,8,'#e8f4ff');R(x+1,by-8-(i%3)*3,3,3,'#fff')}else if(p===4){R(x,by-5,3,7,'#4a3a7a');if(i%2)R(x+3,by-9,2,2,Math.floor(t*3+i)%2?'#6af0f0':'#2a5a6a')}else{R(x,by-9-(i%3)*3,2,11,'#3a9a4a');R(x+2,by-6,2,8,'#2a7a3a');R(x-2,by-5,2,7,'#4aba5a')}}}
 if(p===4){cx.globalAlpha=clamp(cam/(D*.9),0,.6);R(0,0,W,hh,'#000010');cx.globalAlpha=1}}
function bgMenu(p,t,off){off=off||0;drawSky(p,t,-off,H);drawSea(p,t,-off,H);drawBoat(W/2,SURF+off,t,SAVE.eq.hat,SAVE.gear.boat)}

/* ---------- ui icons ---------- */
function iconCoin(x,y){R(x-4,y-3,9,7,OUT);R(x-3,y-4,7,9,OUT);R(x-3,y-3,7,7,'#ffd23c');R(x-2,y-4,5,9,'#ffd23c');R(x-2,y-2,2,3,'#fff6b0');R(x,y-2,1,5,'#c9921f')}
function iconFishMini(x,y,c){c=c||'#ffd23c';R(x-5,y-3,9,7,OUT);R(x-4,y-2,7,5,c);R(x+4,y-2,3,5,OUT);R(x+3,y-1,3,3,c);R(x-3,y-1,1,1,'#222')}
function iconUp(k,x,y){const o=OUT;
 if(k==='line'){R(x-1,y-6,2,12,'#e8f0ff');R(x-3,y+3,6,3,o);R(x-2,y+4,4,1,'#ff6a4a')}
 else if(k==='hooks'){R(x-3,y-5,2,8,'#d0d8e8');R(x-3,y+2,6,2,'#d0d8e8');R(x+2,y,2,3,'#d0d8e8');R(x-4,y-6,4,2,o)}
 else if(k==='luck'){R(x-2,y-6,4,12,o);R(x-1,y-5,2,10,'#7dff9a');R(x-5,y-2,10,4,o);R(x-4,y-1,8,2,'#7dff9a')}
 else if(k==='reel'){R(x-5,y-5,10,10,o);R(x-4,y-4,8,8,'#9aa6c8');R(x-2,y-2,4,4,o);R(x-1,y-1,2,2,'#ffd23c');R(x+4,y-6,3,3,o)}
 else{R(x-6,y-1,12,5,o);R(x-5,y,10,3,'#e8602a');R(x-1,y-7,2,7,o);R(x,y-6,5,3,'#fff')}}
function iconBook(x,y){R(x-5,y-5,10,10,OUT);R(x-4,y-4,8,8,'#4a8fe8');R(x-3,y-3,3,6,'#a8d0ff');R(x+1,y-3,3,6,'#fff')}
function iconTank(x,y){R(x-6,y-5,12,11,OUT);R(x-5,y-4,10,9,'#5ac8ff');R(x-3,y-1,4,2,'#ff9a3a');R(x+2,y-3,1,1,'#fff')}
function iconDock(x,y){R(x-6,y-1,12,3,OUT);R(x-5,y,10,1,'#c8904a');R(x-5,y+2,2,5,OUT);R(x+3,y+2,2,5,OUT);R(x-1,y-6,2,5,OUT);R(x,y-5,6,3,'#ffd23c')}
function titleLogo(y,t){const b=Math.round(Math.sin(t*2)*2);T('RETRO REEL',W/2,y+b,3,'#ffd23c','c',{c:'#7a3a1a'});T('FISHING',W/2,y+b+26,4,'#5ac8ff','c',{c:'#14407a'})}

/* Retro Reel Fishing - menus and screens */
const OY=()=>Math.floor((H-384)/2);
function hit(id,x,y,w,h,cb){UI.hits.push({id,x,y,w,h,cb})}
function sub(s,y,col){T(s,W/2,y,1,col||'#cfeaff','c',null)}
function cashBadge(){const s=fmt(SAVE.cash);const ww=tw(s,1)+22;panel(W-ww-4,4,ww,14,'#14407a');iconCoin(W-ww+3,11);T(s,W-8,8,1,'#fff','r',null)}
function chipTabs(labels,cur,onPick,y,locked){const n=labels.length,cw=Math.floor((W-12-(n-1)*3)/n);labels.forEach((l,i)=>btn('tab'+i,6+i*(cw+3),y,cw,16,l,()=>{Audio_.play('click');onPick(i)},{col:i===cur?'orange':(locked&&locked[i]?'grey':'blue'),sc:1}))}
function highPlace(){let p=0;for(let i=1;i<5;i++)if(placeUnlocked(i))p=i;return p}
function firstOpenLevel(){for(let i=0;i<30;i++)if(levelUnlocked(i)&&SAVE.stars[i]===0)return i;return 29}
function bestEndless(){const t=SAVE.endless.top;return t.length?t[0].s:0}

function scrTitle(){bgMenu(0,G.t,56);const t=G.t;titleLogo(34,t);
 drawFish(G.fishDemo,((t*18)%300)-40,168+Math.sin(t*2)*6,1,1.5);
 const y0=146;btn('play',28,y0,W-56,24,'PLAY',()=>{Audio_.play('click');G.place=Math.min(4,Math.floor(firstOpenLevel()/6));G.screen='map'},{col:'green',sc:2});
 btn('endless',28,y0+28,W-56,20,'BIG CATCH',()=>{Audio_.play('click');G.mode='endless';G.epl=Math.min(G.epl,highPlace());G.spec=endlessSpec(G.epl);G.screen='pre'},{col:'purple',sc:1,sub:'ENDLESS - BEST '+fmt(bestEndless())});
 btn('daily',28,y0+52,W-56,20,'DAILY CONTEST',()=>{Audio_.play('click');openDaily()},{col:'orange',sc:1,sub:SAVE.daily.d===todayKey()&&SAVE.daily.done?'DONE TODAY':'NEW WATERS EVERY DAY'});
 const hw=(W-56-4)/2;
 btn('dock',28,y0+78,hw,20,'DOCK',()=>{Audio_.play('click');G.tab=0;G.screen='dock'},{col:'blue',sc:1});
 btn('dex',32+hw,y0+78,hw,20,'FISHDEX',()=>{Audio_.play('click');G.dexP=0;G.dexSel=-1;G.screen='dex'},{col:'blue',sc:1});
 btn('aqua',28,y0+102,hw,20,'AQUARIUM',()=>{Audio_.play('click');G.screen='aqua'},{col:'blue',sc:1});
 btn('how',32+hw,y0+102,hw,20,'HOW TO PLAY',()=>{Audio_.play('click');G.how=0;G.screen='how'},{col:'grey',sc:1});
 btn('set',28,y0+126,W-56,18,'SETTINGS',()=>{Audio_.play('click');G.screen='settings'},{col:'grey',sc:1});
 cashBadge();T('STARS '+totalStars()+'/90',8,8,1,'#ffd23c','l',null);T('FISHDEX '+dexCount()+'/'+NFISH,8,20,1,'#7dff9a','l',null);
 T('MADE BY RETROGAMINGDAD',W/2,362,1,'#ffd23c','c',{c:'#7a3a1a'});T('V'+VERSION,W/2,372,1,'#a8d8ff','c',null)}

function scrMap(){const p=G.place;bgMenu(p,G.t);dim(.35);T('TOURNAMENT',8,6,2,'#ffd23c','l',{c:'#7a3a1a'});cashBadge();const P=PLACES[p],un=placeUnlocked(p);
 chipTabs(PLACES.map(f=>f.short.slice(0,6)),p,i=>{G.place=i},34,PLACES.map((_,i)=>!placeUnlocked(i)));
 T(P.name.toUpperCase(),W/2,56,2,'#fff','c',{c:'#14407a'});T(P.depth+' M DEEP',W/2,74,1,'#cfeaff','c',null);
 const names=['CATCH','SPECIES','DEEP','HAUL','COMBO','BOSS'];
 for(let i=0;i<6;i++){const id=p*6+i,x=8+(i%3)*68,y=96+(i/3|0)*74,ok=levelUnlocked(id)&&un,st=SAVE.stars[id],boss=i===5;
  const col=!ok?'grey':st>=3?'yellow':st>0?'green':boss?'red':'blue';
  btn('l'+id,x,y,64,66,'',()=>{if(ok){Audio_.play('click');openLevel(id)}else{Audio_.play('nope');toast(un?'WIN THE LEVEL BEFORE FIRST':'BEAT THE '+PLACES[p-1].short+' BOSS FIRST')}},{col,sc:1});
  T(String(i+1),x+32,y+6,2,ok?'#fff':'#c0c6da','c',{c:'#2d3348'});T(names[i],x+32,y+24,1,ok?'#fff':'#c0c6da','c',null);
  if(boss&&ok)drawFish(PFISH[p][12].id,x+32,y+42,1,.6);else if(!ok)iconLock(x+32,y+40);
  for(let k=0;k<3;k++)iconStar(x+14+k*18,y+57,st>k,1)}
 T(un?'BOSS: '+P.boss:'LOCKED',W/2,250,1,'#ffd08a','c',null);sub('FEWER CASTS = MORE STARS',264);
 const sc=SAVE.stars.slice(p*6,p*6+6).reduce((a,b)=>a+b,0);sub('PLACE STARS '+sc+'/18',278);
 backBtn(()=>{G.screen='title'})}
function openLevel(id){G.mode='level';G.spec=levelSpec(id);G.place=G.spec.place;G.screen='pre'}
function openDaily(){G.mode='daily';G.spec=dailySpec(todayKey(),highPlace());G.screen='pre'}
function progText(w){const sp=w.sp;switch(sp.obj){case'count':return'FISH '+Math.min(w.count,sp.n)+'/'+sp.n;case'species':return FISH[sp.target].name.toUpperCase()+' '+Math.min(w.spCount,sp.n)+'/'+sp.n;case'depth':return'BEST '+Math.round(w.bestPx/YM)+'/'+sp.n+' M';case'value':return'COINS '+fmt(w.totalValue)+'/'+fmt(sp.goal);case'multi':return'NEED '+sp.n+' IN ONE CAST';case'boss':return'FIND THE BOSS FISH';case'endless':return'COINS '+fmt(w.totalValue);case'daily':return'COINS '+fmt(w.totalValue)+'/'+fmt(sp.goal)}return''}
function scrPre(){const sp=G.spec;const p=sp.place;bgMenu(p,G.t);dim(.5);
 const title=sp.mode==='endless'?'BIG CATCH':sp.mode==='daily'?'DAILY CONTEST':roomName(sp.id);ttl(title,10);
 panel(10,42,W-20,176,'#14407a');
 T(PLACES[p].name.toUpperCase(),W/2,50,1,'#ffd23c','c',null);
 if(sp.mode==='endless'){T('10 CASTS - BIGGEST HAUL WINS',W/2,66,1,'#fff','c',null);
  btn('pl',16,80,22,18,'<',()=>{Audio_.play('click');let q=G.epl-1;if(q<0)q=highPlace();G.epl=q;G.spec=endlessSpec(q)},{col:'blue',sc:1});btn('pr',W-38,80,22,18,'>',()=>{Audio_.play('click');let q=G.epl+1;if(q>highPlace())q=0;G.epl=q;G.spec=endlessSpec(q)},{col:'blue',sc:1});
  T('CHANGE WATERS',W/2,85,1,'#cfeaff','c',null);
  T('TOP HAULS',W/2,108,1,'#ffd23c','c',null);const tp=SAVE.endless.top;for(let i=0;i<5;i++){T((i+1)+'. '+(tp[i]?fmt(tp[i].s):'---'),W/2-34,122+i*11,1,tp[i]?'#fff':'#6a8ab8','l',null);if(tp[i])T(tp[i].d,W/2+66,122+i*11,1,'#a8d8ff','r',null)}
  sub('USES YOUR OWN GEAR',184)}
 else{T(objText(sp),W/2,68,1,'#fff','c',null);
  if(sp.obj==='boss')drawFish(sp.target,W/2,108,1,1.4);else if(sp.obj==='species')drawFish(sp.target,W/2,108,1,1.6);else if(sp.mode==='daily'){drawFish(PFISH[p][6].id,W/2,108,1,1.4)}else drawFish(PFISH[p][(sp.id*5)%8].id,W/2,108,1,1.4);
  const mc=mercyFor(sp);T('YOU GET '+(sp.casts+mc)+' CASTS'+(mc?' (+'+mc+' MERCY)':''),W/2,140,1,'#cfeaff','c',null);
  if(sp.mode==='level')T('3 STARS: '+Math.floor(sp.casts*.5)+' CASTS OR LESS',W/2,152,1,'#ffd23c','c',null);
  const g=gearStats(sp.gear);const gearS=Math.min(g.lineM,PLACES[p].depth)+' M LINE, '+g.hooks+' HOOK'+(g.hooks>1?'S':'');
  // prefer balanced lines: whole line, else 'RENTAL GEAR:' / gear, else generic wrap
  let gl='RENTAL GEAR: '+gearS;if(tw(gl,1)>W-20-16)gl='RENTAL GEAR:\n'+gearS;
  const nl=fitText(gl,W/2,166,W-20,{col:'#a8d8ff',pad:8,maxLines:2});fitText('OR YOUR OWN GEAR IF BETTER',W/2,166+nl*9,W-20,{col:'#a8d8ff',pad:8,maxLines:2})}
 if(G.mode==='level')for(let k=0;k<3;k++)iconStar(W/2-14+k*14,204,SAVE.stars[sp.id]>k,1.5);
 if(G.mode==='daily')fitText(SAVE.daily.d===todayKey()&&SAVE.daily.done?'DONE TODAY ('+SAVE.daily.stars+' STARS) - PLAY FOR FUN':'FIRST WIN TODAY PAYS A BONUS',W/2,200,W-20,{col:'#ffd08a',pad:8,maxLines:2});
 btn('go',28,230,W-56,24,'START',()=>{Audio_.play('click');startRun()},{col:'green',sc:2});
 btn('gold',28,260,W-56,22,G.golden?'GOLDEN LURE ON':'GOLDEN LURE',async()=>{if(G.golden)return;if(await watchRewarded('golden_lure','Golden Lure')){G.golden=true;Audio_.play('gold');toast('RARE FISH BITE MORE')}},{col:G.golden?'yellow':'orange',sc:1,sub:G.golden?'LUCKY RUN!':'WATCH AD: MORE RARE FISH'});
 btn('pdock',28,288,W-56,18,'DOCK',()=>{Audio_.play('click');G.tab=0;G.back='pre';G.screen='dock'},{col:'blue',sc:1});
 backBtn(()=>{G.screen=G.mode==='level'?'map':'title'})}

function sellMult(){return 1+.08*SAVE.gear.boat}
function sellAll(mult){const n=bucketCount();if(!n)return;const tot=Math.round(bucketValue()*sellMult()*mult);SAVE.cash+=tot;SAVE.sold+=n;SAVE.bucket={};writeSave();Audio_.play('sell');setTimeout(()=>Audio_.play('coin'),200);vibrate(30);toast('SOLD '+n+' FISH FOR '+fmt(tot));G.sellFx=1}
function scrDock(){bgMenu(highPlace(),G.t);dim(.6);ttl('DOCK',8);cashBadge();chipTabs(['SELL','GEAR','STYLE'],G.tab,i=>{G.tab=i},30);
 if(G.tab===0){const n=bucketCount(),v=bucketValue();panel(8,52,W-16,196,'#14407a');T('YOUR BUCKET',W/2,58,1,'#ffd23c','c',null);
  const rows=Object.keys(SAVE.bucket).map(k=>+k).sort((a,b)=>FISH[b].val-FISH[a].val);
  if(!n){sub('EMPTY - GO CATCH SOME FISH!',120);drawFish(0,W/2,150,1,2)}
  rows.slice(0,7).forEach((id,i)=>{const y=72+i*17,F=FISH[id];drawFish(id,24,y+6,1,Math.min(1,22/F.len));const vs=fmt(F.val*SAVE.bucket[id]);fitText(F.name.toUpperCase(),42,y+2,146-tw('X'+SAVE.bucket[id],1)-6-42,{col:RARITY[F.rar].c,al:'l',pad:0,maxLines:1});T('X'+SAVE.bucket[id],146,y+2,1,'#fff','r',null);T(vs,W-16,y+2,1,'#fff','r',null);iconCoin(W-16-tw(vs,1)-6,y+6)});
  if(rows.length>7)T('+'+(rows.length-7)+' MORE KINDS',W/2,192,1,'#a8d8ff','c',null);
  T('FISH '+n+'   WORTH '+fmt(Math.round(v*sellMult())),W/2,210,1,'#fff','c',null);if(SAVE.gear.boat)T('BOAT BONUS +'+SAVE.gear.boat*8+'%',W/2,222,1,'#7dff9a','c',null);
  btn('sell',16,254,W-32,22,'SELL ALL',()=>{if(n)sellAll(1);else{Audio_.play('nope');toast('NOTHING TO SELL')}},{col:n?'green':'grey',sc:2});
  btn('dsell',16,280,W-32,20,'DOUBLE SALE',async()=>{if(!n){Audio_.play('nope');return}if(await watchRewarded('double_sale','Double Sale'))sellAll(2)},{col:n?'orange':'grey',sc:1,sub:'WATCH AN AD - X2 COINS'})}
 else if(G.tab===1){UKEYS.forEach((k,i)=>{const U=UPG[k],lv=SAVE.gear[k],y=52+i*52,mx=lv>=U.max,cost=mx?0:U.cost[lv];panel(8,y,W-16,48,'#14407a');iconUp(k,22,y+14);T(U.name,36,y+5,1,'#fff','l',null);
   for(let q=0;q<U.max;q++)R(36+q*9,y+16,7,4,q<lv?'#ffd23c':'#2a4a7a');T(U.desc(lv),12,y+30,1,'#cfeaff','l',null);if(!mx)T('NEXT: '+U.desc(lv+1),12,y+39,1,'#7dff9a','l',null);else T('MAX',12,y+39,1,'#ffd23c','l',null);
   btn('u'+k,W-68,y+6,56,20,mx?'MAX':fmt(cost),()=>{if(mx)return;if(SAVE.cash>=cost){SAVE.cash-=cost;SAVE.gear[k]++;writeSave();Audio_.play('buy');vibrate(30)}else{Audio_.play('nope');toast('NOT ENOUGH COINS')}},{col:mx?'grey':SAVE.cash>=cost?'green':'grey',sc:1,dis:mx,icon:mx?null:(x,y2)=>iconCoin(x,y2)})})}
 else{const chip=(kind,list,y0,label)=>{T(label,W/2,y0,1,'#ffd23c','c',null);list.forEach((it,i)=>{const x=8+(i%3)*68,y=y0+10+(i/3|0)*56,own=SAVE.own[kind][it.id],eq=SAVE.eq[kind]===it.id;panel(x,y,64,52,eq?'#2a6a3a':'#14407a');
    if(kind==='hat'){R(x+32-4,y+16,8,8,'#f4c8a0');R(x+32-3,y+17,2,2,'#222');if(it.id!=='none')drawHat(it.id,x+32,y+16);else T('-',x+32,y+8,1,'#a8d8ff','c',null)}else drawLure(x+32,y+14,it.id,G.t);
    btn(kind+it.id,x+4,y+30,56,18,eq?'IN USE':own?'USE':fmt(it.price),()=>{if(eq)return;if(own){SAVE.eq[kind]=it.id;writeSave();Audio_.play('equip')}else if(SAVE.cash>=it.price){SAVE.cash-=it.price;SAVE.own[kind][it.id]=1;SAVE.eq[kind]=it.id;writeSave();Audio_.play('buy')}else{Audio_.play('nope');toast('NOT ENOUGH COINS')}},{col:eq?'green':own?'blue':SAVE.cash>=it.price?'yellow':'grey',sc:1,icon:own?null:(x2,y2)=>iconCoin(x2-2,y2)})})};
  chip('hat',HATS,56,'HATS');chip('bobber',BOBBERS,186,'BOBBERS')}
 backBtn(()=>{const b=G.back;G.back=null;G.screen=b||'title'})}

function scrDex(){bgMenu(G.dexP,G.t);dim(.65);ttl('FISHDEX',4);T(dexCount()+'/'+NFISH+' FOUND',W/2,34,1,'#7dff9a','c',null);
 chipTabs(PLACES.map(f=>f.short.slice(0,6)),G.dexP,i=>{G.dexP=i;G.dexSel=-1},46);
 const L=PFISH[G.dexP];let have=0;L.forEach(f=>{if(SAVE.dex[f.id])have++});T(PLACES[G.dexP].name.toUpperCase()+' '+have+'/13',W/2,66,1,'#ffd23c','c',null);
 L.forEach((F,i)=>{const x=8+(i%4)*50,y=78+(i/4|0)*44,got=SAVE.dex[F.id];const sel=G.dexSel===F.id;panel(x,y,46,40,sel?'#2a6a9a':'#14407a');R(x,y+37,46,3,got?RARITY[F.rar].c:'#3a5a8a');
  drawFish(F.id,x+23,y+17,1,Math.min(1,36/F.len),!got);if(!got)T('?',x+23,y+11,1,'#6a8ab8','c',null);hit('d'+F.id,x,y,46,40,()=>{Audio_.play('pick');G.dexSel=F.id})});
 const F=G.dexSel>=0?FISH[G.dexSel]:null;panel(8,258,W-16,90,'#0e2c5a');
 if(F&&SAVE.dex[F.id]){const s=Math.min(2,44/F.len);drawFish(F.id,40,296,1,s);T(F.name.toUpperCase(),W/2+18,264,1,'#fff','c',null);T(RARITY[F.rar].n,W/2+18,276,1,RARITY[F.rar].c,'c',null);
  T('DEPTH '+Math.round(F.d0*PLACES[F.p].depth)+'-'+Math.round(F.d1*PLACES[F.p].depth)+' M',W/2+18,290,1,'#cfeaff','c',null);T('WORTH '+F.val+'  CAUGHT '+SAVE.dex[F.id],W/2+18,302,1,'#cfeaff','c',null);T('BEST SIZE '+Math.round(F.len*(SAVE.kg[F.id]||1)*.9)+' CM',W/2+18,314,1,'#ffd23c','c',null);
  if(F.rar===4)T('BOSS FISH',W/2+18,326,1,'#ff8aa0','c',null)}
 else if(F){T('???',W/2,278,2,'#6a8ab8','c',null);sub('CATCH IT TO FILL THE DEX',300,'#a8d8ff');sub('LIVES AT '+Math.round(F.d0*PLACES[F.p].depth)+'-'+Math.round(F.d1*PLACES[F.p].depth)+' M',314,'#a8d8ff');T(RARITY[F.rar].n,W/2,328,1,RARITY[F.rar].c,'c',null)}
 else{sub('TAP A FISH FOR DETAILS',290,'#a8d8ff');if(dexCount()>=NFISH)T('DEX COMPLETE!',W/2,314,2,'#ffd23c','c',{c:'#7a3a1a'})}
 backBtn(()=>{G.screen='title'})}

function scrAqua(){const t=G.t;const p=highPlace();R(0,0,W,384,'#1a6a8a');for(let i=0;i<12;i++)R(0,40+i*24,W,25,mix('#3fb8d8','#0e3a6a',i/11));
 for(let i=0;i<8;i++){const x=i*30+8;R(x,330-(i%3)*4,2,14+(i%3)*4,'#3a9a4a');R(x+3,334,2,10,'#2a7a3a')}R(0,344,W,40,'#c8a868');R(0,344,W,3,'#e8cc8a');
 R(0,34,W,3,'#d8f4ff');ttl('AQUARIUM',2);
 const ids=Object.keys(SAVE.dex).map(k=>+k).filter(i=>SAVE.dex[i]).sort((a,b)=>FISH[b].rar-FISH[a].rar||FISH[b].val-FISH[a].val).slice(0,16);
 ids.forEach((id,i)=>{const F=FISH[id],r=mulberry32(id*31+7);const sp=8+r()*14+F.rar*2,dir=r()<.5?-1:1,by=62+r()*236,ph=r()*400;const span=W+F.len*2+40;let x=((t*sp*dir+ph)%span+span)%span-F.len-20;if(dir<0)x=span-F.len*2-40-x;
  drawFish(id,x,by+Math.sin(t*1.5+id)*4,dir,F.len>30?.9:1.1);if(F.rar>=3)sparkle(x+4,by-8,t+id,RARITY[F.rar].c);hit('a'+id,x-F.len/2,by-10,F.len,20,()=>{toast(F.name.toUpperCase())})});
 cx.globalAlpha=.5;for(let i=0;i<14;i++)R((i*53+Math.sin(t+i)*6+W)%W,((i*77-t*16)%320+320)%320+40,2,2,'#e8faff');cx.globalAlpha=1;
 if(!ids.length){panel(20,150,W-40,50,'#14407a');sub('CATCH FISH TO FILL IT',162,'#fff');sub('RARE ONES SHINE!',176,'#ffd23c')}
 else T(ids.length+' KINDS SWIMMING',W/2,340-28,1,'#fff','c',null);
 backBtn(()=>{G.screen='title'})}

function toggle(id,y,label,on,cb){btn(id,28,y,W-56,20,label+(on?': ON':': OFF'),()=>{Audio_.play('click');cb()},{col:on?'green':'red',sc:1})}
function scrSettings(){bgMenu(0,G.t);dim(.6);ttl('SETTINGS',10);const s=SAVE.settings;
 toggle('sm',50,'MUSIC',s.music,()=>{s.music=!s.music;writeSave();Audio_.apply();if(s.music)Audio_.music(G.curMusic,true)});
 toggle('ss',76,'SFX',s.sfx,()=>{s.sfx=!s.sfx;writeSave();Audio_.apply()});
 toggle('sv',102,'VIBRATION',s.vib,()=>{s.vib=!s.vib;writeSave();vibrate(30)});
 btn('rt',28,132,W-56,20,'REPLAY TUTORIAL',()=>{SAVE.tutorial=false;writeSave();Audio_.play('click');G.mode='level';G.spec=levelSpec(0);G.place=0;G.screen='pre';toast('TUTORIAL ON IN POND 1')},{col:'blue',sc:1});
 btn('er',28,166,W-56,20,'ERASE SAVE',()=>{Audio_.play('click');G.screen='confirm'},{col:'red',sc:1});
 T('MADE BY RETROGAMINGDAD',W/2,230,1,'#ffd23c','c',null);T('V'+VERSION,W/2,244,1,'#a8d8ff','c',null);
 backBtn(()=>{G.screen=G.back||'title';G.back=null})}
function scrConfirm(){bgMenu(0,G.t);dim(.7);panel(18,110,W-36,110,'#3a1a2a');T('ERASE ALL PROGRESS?',W/2,122,1,'#fff','c',null);sub('LEVELS, FISHDEX, COINS',138);sub('AND GEAR ARE DELETED',150);
 btn('no',30,174,70,24,'NO',()=>{Audio_.play('back');G.screen='settings'},{col:'green',sc:2});
 btn('yes',W-100,174,70,24,'YES',()=>{store.del(SAVE_KEY);SAVE=defSave();writeSave();Audio_.apply();Audio_.play('click');G.screen='title';toast('SAVE ERASED')},{col:'red',sc:2})}
function scrHow(){bgMenu(0,G.t);dim(.65);ttl('HOW TO PLAY',8);
 if(G.how===0){const L=['HOLD TO CHARGE A CAST','RELEASE TO THROW THE LURE','DRAG LEFT AND RIGHT TO STEER','DODGE JELLYFISH MINES TIRES BOOTS','FISH ARE CAUGHT ON THE WAY UP','BIG FISH FIGHT: HOLD TO REEL','RELEASE WHEN THE LINE FLASHES RED','PC: MOUSE OR ARROWS AND SPACE'];
  L.forEach((s,i)=>T(s,W/2,40+i*17,1,i%2?'#cfeaff':'#fff','c',null));
  T('3 STARS FOR FEW CASTS',W/2,190,1,'#ffd23c','c',null);for(let k=0;k<3;k++)iconStar(W/2-16+k*16,212,1,2)}
 else{const L=[['jelly','JELLYFISH: ZAPS AND STUNS'],['mine','MINE: BOOM, SENDS YOU UP'],['tire','TIRE: BOUNCES YOU SIDEWAYS'],['boot','OLD BOOT: SLOWS YOU DOWN']];
  L.forEach((q,i)=>{drawHaz({t:q[0],x:26,ph:0,r:8},64+i*30,G.t);T(q[1],46,60+i*30,1,'#fff','l',null)});
  sub('SELL FISH AT THE DOCK',190,'#ffd23c');sub('BUY GEAR AND FILL THE FISHDEX',204);sub('EACH PLACE HAS A BOSS FISH',218)}
 btn('hp',W/2-76,384-54,70,18,G.how?'PAGE 1':'PAGE 2',()=>{Audio_.play('click');G.how=1-G.how},{col:'blue',sc:1});
 btn('hb',W/2+6,384-54,70,18,'BACK',()=>{Audio_.play('back');G.screen='title'},{col:'grey',sc:1})}
function scrPause(){dim(.7);panel(26,100,W-52,140,'#14407a');ttl('PAUSED',108);
 btn('resume',38,138,W-76,22,'RESUME',()=>{Audio_.play('click');G.screen='play'},{col:'green',sc:1});
 const s=SAVE.settings,half=(W-88)/2;
 btn('pm',38,164,half,18,'MUSIC '+(s.music?'ON':'OFF'),()=>{s.music=!s.music;writeSave();Audio_.apply();if(s.music)Audio_.music(G.curMusic,true)},{col:s.music?'green':'red',sc:1});
 btn('ps',50+half,164,half,18,'SFX '+(s.sfx?'ON':'OFF'),()=>{s.sfx=!s.sfx;writeSave();Audio_.apply()},{col:s.sfx?'green':'red',sc:1});
 btn('restart',38,186,W-76,20,'RESTART',()=>{Audio_.play('click');startRun()},{col:'blue',sc:1});
 btn('quit',38,210,W-76,20,'QUIT',()=>{Audio_.play('back');quitRun()},{col:'red',sc:1})}

function scrSum(){const w=G.world,s=G.sum;dim(.55);const n=s.fish.length;const rows=Math.min(n,6);
 // vertical flow layout: header (2 lines) -> fish rows / no-bites block -> totals (2 lines) -> next button. Every block starts below the previous one.
 const top=50,headH=30,rowH=24,noneH=40,totH=26;
 const bodyH=n?rows*rowH+(n>6?10:0):noneH;
 const ph=8+headH+bodyH+8+totH+6;panel(10,top,W-20,ph,'#14407a');
 T('CAST '+w.used+' OF '+w.casts,W/2,top+6,1,'#ffd23c','c',null);T('REACHED '+s.depthM+' M',W/2,top+18,1,'#cfeaff','c',null);
 let y=top+8+headH;
 if(!n){T('NO BITES!',W/2,y+4,2,'#ff8aa0','c',null);fitText('TRY STEERING UNDER THE FISH',W/2,y+24,W-20,{col:'#cfeaff',pad:8,maxLines:1});y+=noneH}
 s.fish.slice(0,6).forEach((f,i)=>{const ry=y+i*rowH,F=FISH[f.id];panel(14,ry,W-28,22,'#0e2c5a');drawFish(f.id,34,ry+11,1,Math.min(.8,26/F.len));
  const valS=fmt(f.val),valW=tw(valS,1)+14;const nameMax=W-40-valW-52;
  fitText(F.name.toUpperCase(),52,ry+3,nameMax+12,{col:RARITY[F.rar].c,al:'l',pad:0,maxLines:1});iconCoin(W-40,ry+11);T(valS,W-30,ry+7,1,'#fff','r',null);
  if(!s.isNew[i])T(RARITY[F.rar].n,52,ry+13,1,'#6a8ab8','l',null);
  else{ // NEW FISH stamp on the second line, kept left of the coin column
   const k=clamp((G.t-s.t0-i*.25)*5,0,1);if(k>0){const sc2=1+(1-k)*.6;cx.save();cx.translate(76,ry+16);cx.rotate(-.08);cx.scale(sc2,1);R(-24,-5,48,10,'#c8203a');R(-23,-4,46,8,'#ff4a5a');T('NEW FISH',0,-3,1,'#fff','c',null);cx.restore();if(k>=1&&!s['st'+i]){s['st'+i]=1;Audio_.play('stamp');shake=Math.max(shake,2)}}}});
 if(n)y+=rows*rowH;
 if(n>6){T('+'+(n-6)+' MORE',W/2,y,1,'#a8d8ff','c',null);y+=10}
 y+=8;T('CAST VALUE '+fmt(s.value),W/2,y,1,'#fff','c',null);fitText(progText(w),W/2,y+12,W-20,{col:'#7dff9a',pad:8,maxLines:1});
 btn('next',28,top+ph+6,W-56,22,w.over?'FINISH':'NEXT CAST',()=>{nextCast()},{col:'green',sc:2})}
function scrResult(){const r=G.res,sp=G.spec,w=G.world;dim(.72);const win=r.won;panel(14,50,W-28,262,'#14407a');
 if(G.mode==='endless'){ttl('BIG CATCH',58,'#c8a8ff');T('HAUL VALUE',W/2,90,1,'#cfeaff','c',null);T(fmt(r.score),W/2,102,3,'#fff','c',{c:'#14407a'});
  const rank=G.endRank;T(rank===0?'NEW BEST!':rank>0&&rank<5?'RANK '+(rank+1):'NOT IN THE TOP 5',W/2,132,1,rank===0?'#ffd23c':'#cfeaff','c',null);
  T('TOP HAULS',W/2,146,1,'#ffd23c','c',null);const tp=SAVE.endless.top;
  // 5 entries in two columns (1-3 left, 4-5 right) so they end above the bucket line at y=196
  for(let i=0;i<5;i++){const cx0=i<3?W/2-78:W/2+8,cy0=158+(i%3)*11;T((i+1)+'.',cx0,cy0,1,tp[i]?'#fff':'#6a8ab8','l',null);T(tp[i]?fmt(tp[i].s):'---',cx0+62,cy0,1,tp[i]?'#fff':'#6a8ab8','r',null)}}
 else{ttl(win?(G.mode==='daily'?'CONTEST WON':'LEVEL CLEARED'):'OUT OF CASTS',58,win?'#ffd23c':'#ff8aa0');
  if(win)for(let k=0;k<3;k++)iconStar(W/2-24+k*24,100,r.stars>k&&G.t-G.resT>.25*k,3);else drawFish(0,W/2,100,1,2);
  T('CASTS USED '+r.used+'/'+sp.casts,W/2,128,1,'#cfeaff','c',null);T('FISH CAUGHT '+r.count+'   VALUE '+fmt(r.value),W/2,140,1,'#fff','c',null);
  if(G.resCash){iconCoin(W/2-24,162);T('+'+fmt(G.resCash),W/2-12,158,2,'#ffd23c','l',{c:'#7a3a1a'});sub('BONUS COINS',178,'#a8d8ff')}
  if(!win)sub(progText(w),178,'#ffd08a')}
 T('BUCKET '+bucketCount()+' FISH = '+fmt(Math.round(bucketValue()*sellMult()))+' COINS',W/2,196,1,'#7dff9a','c',null);
 let y=208;
 if(!win&&G.mode!=='endless'&&w&&w.conts<2){btn('cont',24,y,W-48,20,'EXTRA CAST',async()=>{if(await watchRewarded('second_cast','Extra Cast')){continueRun(w);G.screen='play';G.phase='aim';G.res=null;Audio_.play('gold');banner('EXTRA CAST!','#7dff9a',1.2)}},{col:'orange',sc:1,sub:'WATCH AN AD ('+(2-w.conts)+' LEFT)'});y+=24}
 else if(G.mode==='endless'&&false){}
 const hw=(W-52)/2;btn('sellb',24,y,W-48,18,'SELL AT DOCK',()=>afterRun(()=>{G.tab=0;G.back=null;G.screen='dock'}),{col:'blue',sc:1});y+=22;
 if(G.mode==='endless'){btn('again',24,y,hw,20,'AGAIN',()=>afterRun(()=>{G.spec=endlessSpec(G.epl);startRun()}),{col:'green',sc:1});btn('home',28+hw,y,hw,20,'TITLE',()=>afterRun(()=>{G.screen='title'}),{col:'grey',sc:1})}
 else{const nxt=G.mode==='level'&&win&&sp.id<29&&levelUnlocked(sp.id+1);
  if(nxt)btn('next',24,y,W-48,20,'NEXT LEVEL',()=>afterRun(()=>{G.spec=levelSpec(sp.id+1);G.place=G.spec.place;G.screen='pre'}),{col:'green',sc:1});else btn('retry',24,y,W-48,20,'TRY AGAIN',()=>afterRun(()=>startRun()),{col:win?'blue':'green',sc:1});
  y+=24;btn('retry2',24,y,hw,18,nxt?'RETRY':'AGAIN',()=>afterRun(()=>startRun()),{col:'blue',sc:1});btn('map',28+hw,y,hw,18,G.mode==='level'?'MAP':'TITLE',()=>afterRun(()=>{G.screen=G.mode==='level'?'map':'title'}),{col:'grey',sc:1})}}
function scrAd(){if(!G.ad)return;cx.save();cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=.92;R(0,0,W,H,'#06142a');cx.globalAlpha=1;cx.translate(0,OY());const a=G.ad;T('AD PREVIEW',W/2,172,2,'#7ee8ff','c');T(a.name.toUpperCase(),W/2,194,1,'#fff','c');T('PLACEHOLDER - REAL ADS RUN IN THE RUN APP',W/2,208,1,'#a8d8ff','c',null);bar(W/2-50,226,100,6,a.t/a.dur,'#7ee8ff');cx.restore()}

/* Retro Reel Fishing - game flow, ads, input, effects, HUD, tutorial and main loop */
const G={screen:'title',t:0,keys:{},ptr:{down:false},world:null,spec:null,mode:'level',place:0,bgp:0,epl:0,tab:0,dexP:0,dexSel:-1,how:0,res:null,resT:0,resCash:0,phase:'aim',sum:null,golden:false,attempt:0,
 charging:false,chargeT:0,cam:0,acc:0,ad:null,lastAdAt:-1e9,curMusic:null,banner:null,bannerT:0,tut:null,toastT:0,toastS:'',audioStarted:false,back:null,touchSeen:false,endRank:-1,fishDemo:6,bubT:0,tickT:0,chT:0,endT:0};
const adsApi=()=>window.RFAds||{isRunHost(){return false},async isRewardedReady(){return false},async showRewarded(){return false},async showInterstitial(){return false}};
const anl=(n,p)=>{try{window.RFAnalytics&&window.RFAnalytics.recordCustomEvent(n,p||{})}catch(e){}};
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
 if(!adDue())return;SAVE.runsSinceAd=0;writeSave();G.lastAdAt=performance.now();anl('interstitial_between_casts_levels');
 try{const A=adsApi();if(A.isRunHost()){await A.showInterstitial({adDisplayId:'between_casts_levels',adDisplayName:'Between Casts and Levels'})}else await adPlaceholder('Between Casts',1.4)}catch(e){}}
function afterRun(next){maybeInterstitial().then(()=>{Audio_.play('click');next()})}

/* ---------- run flow ---------- */
function mercyFor(sp){return sp.mode==='level'?Math.min(3,SAVE.fails[sp.id]||0):0}
function startRun(){const sp=G.spec;G.attempt++;const seed=sp.mode==='endless'?sp.seed:sp.seed+G.attempt*1009;
 G.world=newWorld(sp,null,{seed,bonusLuck:G.golden?3:0,bonusCasts:mercyFor(sp),gear:SAVE.gear});G.golden=false;PT.length=0;G.res=null;G.sum=null;G.phase='aim';G.charging=false;G.chargeT=0;G.cam=0;G.acc=0;G.banner=null;G.endT=0;G.resCash=0;
 G.tut=(!SAVE.tutorial&&G.mode==='level'&&sp.id===0)?{step:0}:null;G.screen='play';setMusic(PLACES[sp.place].music);
 if(sp.boss){banner('BOSS LEVEL: '+PLACES[sp.place].boss,'#ff8aa0',1.6);Audio_.play('boss')}
 anl('run_start',{mode:G.mode,id:sp.id});try{window.RFAnalytics&&window.RFAnalytics.trackFunnelStep(2,'run_start','rf_funnel',1)}catch(e){}}
function quitRun(){G.world=null;G.screen=G.mode==='level'?'map':'title';G.charging=false;setMusic('dock')}
function pauseGame(){if(G.screen==='play'&&G.world&&!G.ad){G.screen='pause';G.charging=false;Audio_.play('pause')}}
function onCastEnd(){const w=G.world,lc=w.lastCast;SAVE.casts++;const isNew=[];let anyLeg=false;
 for(const f of lc.fish){const nw=!SAVE.dex[f.id];isNew.push(nw);SAVE.dex[f.id]=(SAVE.dex[f.id]||0)+1;SAVE.bucket[f.id]=(SAVE.bucket[f.id]||0)+1;SAVE.kg[f.id]=Math.max(SAVE.kg[f.id]||0,Math.round(f.k*100)/100);if(FISH[f.id].rar===4)anyLeg=true}
 writeSave();G.sum={fish:lc.fish,isNew,depthM:lc.bestM,value:lc.value,t0:G.t};G.phase='sum';
 if(lc.n>0)setTimeout(()=>Audio_.play(anyLeg?'legend':isNew.some(x=>x)?'newfish':'catch'),250);
 if(w.over&&w.over==='won')setTimeout(()=>Audio_.play('star'),600);
 if(G.tut){G.tut.step=Math.max(G.tut.step,4)}}
function nextCast(){const w=G.world;Audio_.play('click');if(w.over){finishRun();return}
 maybeInterstitial().then(()=>{w.st='idle';G.phase='aim';G.sum=null;G.charging=false;G.chT=0})}
function finishRun(){const w=G.world,sp=G.spec,r=w.res;G.res=r;G.resT=G.t;let bonus=0;const today=todayKey();
 if(G.mode==='endless'){const top=SAVE.endless.top;top.push({s:r.score,d:today.slice(5)});top.sort((a,b)=>b.s-a.s);G.endRank=top.findIndex(q=>q.s===r.score);SAVE.endless.top=top.slice(0,5)}
 else if(r.won){if(G.mode==='level'){const old=SAVE.stars[sp.id];bonus=Math.max(0,r.stars-old)*12*(sp.place+1)+(old===0?25*(sp.place+1):0);if(r.stars>old)SAVE.stars[sp.id]=r.stars;delete SAVE.fails[sp.id];SAVE.best[sp.id]=Math.max(SAVE.best[sp.id],r.score)}
  if(G.mode==='daily'&&!(SAVE.daily.d===today&&SAVE.daily.done)){bonus=40*(sp.place+1)+20*r.stars;SAVE.daily={d:today,done:true,stars:r.stars}}}
 if(G.mode==='level'&&!r.won)SAVE.fails[sp.id]=(SAVE.fails[sp.id]||0)+1;
 G.resCash=bonus;SAVE.cash+=bonus;SAVE.total+=bonus;SAVE.runsSinceAd++;SAVE.tutorial=true;writeSave();
 G.screen='result';G.tut=null;G.phase='aim';Audio_.play(r.won?'win':'lose');if(r.won)vibrate(60);
 anl('run_end',{mode:G.mode,id:sp.id,won:r.won,stars:r.stars,used:w.used})}

/* ---------- events -> sound, particles, juice ---------- */
const SPL={a0:-3.0,a1:2.86,s0:25,s1:50,g:200,l0:.35,l1:.3,cols:['#ffffff','#d8f4ff','#8adcf0'],sz:2};
function handleEv(w){for(const e of w.ev){switch(e.t){
 case'cast':Audio_.play('cast');G.bubT=0;break;
 case'splash':Audio_.play('splash');spawn(16,e.x,0,SPL);break;
 case'turn':Audio_.play('bubble');spawn(6,w.hook.x,w.hook.y,{s0:6,s1:14,a0:-3.1,a1:3,vy:-20,l0:.5,l1:.4,col:'#e8faff',sz:2});break;
 case'hook':Audio_.play('hook');vibrate(15);spawn(8,e.x,e.y,{s0:20,s1:30,l0:.3,l1:.2,cols:['#ffd23c','#fff'],sz:2,sq:true});floatText('+'+FISH[e.id].val,e.x,e.y-8,'#ffd23c');break;
 case'zap':Audio_.play('zap');vibrate(60);shake=4;flashCol='#fff8a0';flash=.5;spawn(14,e.x,e.y,{s0:30,s1:50,l0:.25,l1:.2,cols:['#ffff80','#fff'],sz:2,sq:true});break;
 case'boom':Audio_.play('boom');vibrate(100);shake=7;flashCol='#ff9a3a';flash=.7;spawn(24,e.x,e.y,{s0:40,s1:80,l0:.3,l1:.3,cols:['#ff9a3a','#ffd23c','#4a5068'],sz:3,sq:true});break;
 case'bounce':Audio_.play('bounce');shake=2;break;
 case'boot':Audio_.play('boot');spawn(6,e.x,e.y,{s0:10,s1:20,l0:.3,l1:.2,col:'#8a5a2a',sz:2});break;
 case'reelStart':Audio_.play('yank');banner('BIG FISH! HOLD TO REEL','#ffd23c',1.4);shake=3;break;
 case'yank':Audio_.play('yank');vibrate(25);shake=2;break;
 case'reelWin':Audio_.play('reelwin');vibrate(50);spawn(18,e.x,e.y,{s0:30,s1:60,l0:.4,l1:.3,cols:['#ffd23c','#fff','#7dff9a'],sz:2,sq:true});floatText('+'+FISH[e.id].val,e.x,e.y-10,'#ffd23c');break;
 case'reelFail':Audio_.play(e.why==='snap'?'snap':'nope');vibrate(80);banner(e.why==='snap'?'LINE SNAPPED!':'IT GOT AWAY!','#ff8aa0',1.1);break;
 case'lose':Audio_.play('nope');floatText('LOST',e.x,e.y,'#ff8aa0');break;
 case'surface':Audio_.play('surface');spawn(12,w.hook.x,0,SPL);break}}
 w.ev.length=0}

/* ---------- input ---------- */
const toGame=ev=>{const r=cv.getBoundingClientRect();return[(ev.clientX-r.left)/CSS,(ev.clientY-r.top)/CSS]};
const hitG=(gx,gy)=>hitAt(gx,gy-UI.off);
function canCast(){return G.screen==='play'&&G.world&&G.phase==='aim'&&!G.ad&&G.world.st==='idle'}
function chargeStart(){if(!canCast()||G.charging)return;G.charging=true;G.chargeT=0;G.chT=0}
function chargeRelease(){if(!G.charging)return;G.charging=false;const w=G.world;if(!canCast())return;const p=clamp(.1+G.chargeT/1.0,.1,1);if(cast(w,p)){G.phase='run';G.acc=0;if(G.tut&&G.tut.step===0)G.tut.step=1}}
function steerTo(gx){const w=G.world;if(w&&G.phase==='run')w.tx=clamp(gx,XMIN,XMAX)}
function pDown(ev){Audio_.init();Audio_.resume();if(Audio_.ready&&!G.audioStarted){G.audioStarted=true;Audio_.prerender(['dock',PLACES[0].music]);Audio_.music(G.curMusic||'dock',true)}
 if(ev.pointerType==='touch')G.touchSeen=true;
 const[gx,gy]=toGame(ev);if(G.ad)return;
 const P=G.ptr;P.down=true;P.id=ev.pointerId;try{cv.setPointerCapture(ev.pointerId)}catch(e){}
 const h=hitG(gx,gy);UI.press=h?{id:h.id,in:true,h}:null;
 if(!h&&G.screen==='play'){steerTo(gx);chargeStart()}}
function pMove(ev){const[gx,gy]=toGame(ev);const P=G.ptr;if(!P.down||ev.pointerId!==P.id)return;
 if(G.screen==='play'&&!UI.press)steerTo(gx);
 if(UI.press){const h=UI.press.h;const yy=gy-UI.off;UI.press.in=gx>=h.x&&gx<h.x+h.w&&yy>=h.y&&yy<h.y+h.h}}
function pUp(ev){const P=G.ptr;if(!P.down||(ev&&ev.pointerId!==P.id))return;P.down=false;
 const pr=UI.press;UI.press=null;if(G.charging){chargeRelease();return}
 if(pr&&pr.in&&pr.h.cb)pr.h.cb()}
cv.addEventListener('pointerdown',e=>{e.preventDefault();pDown(e)});
cv.addEventListener('pointermove',e=>{e.preventDefault();pMove(e)});
cv.addEventListener('pointerup',e=>{e.preventDefault();pUp(e)});
cv.addEventListener('pointercancel',()=>{if(G.ptr.down){G.charging=false;G.ptr.down=false;UI.press=null}});
cv.addEventListener('contextmenu',e=>e.preventDefault());
const isHoldKey=(c,k)=>c==='Space'||k===' '||c==='ArrowDown'||c==='KeyS'||c==='KeyZ';
addEventListener('keydown',e=>{Audio_.init();Audio_.resume();if(Audio_.ready&&!G.audioStarted){G.audioStarted=true;Audio_.prerender(['dock',PLACES[0].music]);Audio_.music(G.curMusic||'dock',true)}
 const c=e.code,k=(e.key||'').toLowerCase();
 if(c==='ArrowLeft'||c==='KeyA'||k==='arrowleft')G.keys.L=true;if(c==='ArrowRight'||c==='KeyD'||k==='arrowright')G.keys.R=true;
 if(G.screen==='play'&&!G.ad){
  if(isHoldKey(c,k)){e.preventDefault();if(!e.repeat){G.keys.H=true;if(G.phase==='aim')chargeStart();else if(G.phase==='sum'&&(c==='Space'||c==='Enter')&&G.sum&&G.t-G.sum.t0>.6)nextCast()}return}
  if(c==='Enter'&&G.phase==='sum'&&G.sum&&G.t-G.sum.t0>.6){nextCast();return}
  if(c==='ArrowLeft'||c==='ArrowRight'||c==='ArrowUp')e.preventDefault()}
 if(c==='Escape'||c==='KeyP'||k==='p'||k==='escape'){if(G.ad)return;if(G.screen==='play')pauseGame();else if(G.screen==='pause'){G.screen='play'}}
 if((c==='Enter')&&!G.ad&&G.screen==='title'){G.place=Math.min(4,Math.floor(firstOpenLevel()/6));G.screen='map';Audio_.play('click')}});
addEventListener('keyup',e=>{const c=e.code,k=(e.key||'').toLowerCase();if(c==='ArrowLeft'||c==='KeyA'||k==='arrowleft')G.keys.L=false;if(c==='ArrowRight'||c==='KeyD'||k==='arrowright')G.keys.R=false;
 if(isHoldKey(c,k)){G.keys.H=false;if(G.charging&&!G.ptr.down)chargeRelease()}});
addEventListener('blur',()=>{G.keys={};G.charging=false;if(G.screen==='play')pauseGame();Audio_.suspend()});
addEventListener('focus',()=>{Audio_.resume()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){G.keys={};G.charging=false;if(G.screen==='play')pauseGame();Audio_.suspend()}else Audio_.resume()});
addEventListener('resize',resize);

/* ---------- play ---------- */
function playUpdate(dt){const w=G.world;if(!w)return;stepParticles(dt);if(G.bannerT>0){G.bannerT-=dt;if(G.bannerT<=0)G.banner=null}
 if(G.phase==='aim'){prepAim(w);aimSwim(w,dt);if(G.charging){G.chargeT+=dt;G.chT+=dt;if(G.chT>.14){G.chT=0;Audio_.play('charge',.5,.8+Math.min(1,G.chargeT)*.9)}}G.cam+= (0-G.cam)*Math.min(1,dt*8)}
 else if(G.phase==='run'){
  if(G.keys.L)w.tx=clamp(w.tx-STEER*1.2*dt,XMIN,XMAX);if(G.keys.R)w.tx=clamp(w.tx+STEER*1.2*dt,XMIN,XMAX);
  w.hold=!!(G.ptr.down&&!UI.press)||!!G.keys.H;
  G.acc+=dt;let n=0;while(G.acc>=1/60&&n++<8){G.acc-=1/60;step(w,1/60);handleEv(w);if(w.st==='end')break}
  const h=w.hook;if(w.st==='dive'||w.st==='rise'){G.bubT-=dt;if(G.bubT<=0){G.bubT=.18;spawn(1,h.x,h.y-4,{s0:2,s1:6,a0:-3.1,a1:3,vy:-16,l0:.6,l1:.5,col:'#e8faff',sz:2})}}
  if(w.st==='reel'&&w.hold){G.tickT-=dt;if(G.tickT<=0){G.tickT=.11;Audio_.play('reeltick',.6)}}
  if(G.tut){const st=G.tut.step;if(st===1&&w.st==='rise')G.tut.step=2;if(w.st==='reel')G.tut.step=3}
  const D=PLACES[w.sp.place].depth*YM;const tg=clamp(h.y-(H*.42-SURF),0,Math.max(0,D+30-(H-SURF)));G.cam+=(tg-G.cam)*Math.min(1,dt*9);
  if(w.st==='end'){G.endT=0;onCastEnd()}}
 else{G.cam+=(0-G.cam)*Math.min(1,dt*8)}}
/* target-fish highlight: pulsing ring + small arrow marker above the level's target species */
function drawTargetGlow(f,sy,t,aiming){const F=FISH[f.id];const rw=Math.max(12,F.len*f.k*.6+6),rh=Math.max(8,F.h*f.k*.6+5);
 const pulse=.55+.35*Math.sin(t*5);cx.globalAlpha=pulse;
 for(let a=0;a<16;a++){const an=a/16*6.283;R(f.x+Math.cos(an)*rw-1,sy+Math.sin(an)*rh-1,2,2,a%2?'#fff27a':'#ffd23c')}
 cx.globalAlpha=1;
 const ay=sy-rh-6+Math.round(Math.sin(t*4)*1.5);R(f.x-3,ay-3,7,3,'#ffd23c');R(f.x-2,ay,5,1,'#ffd23c');R(f.x-1,ay+1,3,1,'#ffd23c');R(f.x,ay+2,1,1,'#ffd23c');
 R(f.x-4,ay-4,9,1,OUT);R(f.x-4,ay-3,1,3,OUT);R(f.x+4,ay-3,1,3,OUT)}
function drawPlay(){const w=G.world;if(!w)return;const p=w.sp.place,t=G.t,cam=G.cam;const sxo=shake>0?Math.round((Math.random()-.5)*shake):0,syo=shake>0?Math.round((Math.random()-.5)*shake):0;
 cx.setTransform(1,0,0,1,sxo,syo);drawSky(p,t,cam,H);drawSea(p,t,cam,H);const h=w.hook;
 for(const z of w.haz){const sy=SURF+z.y-cam;if(sy<-20||sy>H+20)continue;drawHaz(z,sy,t)}
 const reeling=w.st==='reel'?w.reel.f:null;
 const tid=targetFishId(w),aiming=w.st==='idle';
 for(const f of w.fish){if(f===reeling)continue;const sy=SURF+f.y-cam;if(sy<-30||sy>H+30)continue;const F=FISH[f.id];
  if(f.id===tid&&!f.caught&&!f.esc)drawTargetGlow(f,sy,t,aiming);
  if(f.esc)cx.globalAlpha=.6;drawFish(f.id,f.x,sy,f.vx<0?-1:1,f.k*(F.len>36?.95:1),false,Math.sin(f.ph*6)*1.2);cx.globalAlpha=1;if(F.rar>=3&&!f.caught)sparkle(f.x-4,sy-F.h/2-3,t+f.id,RARITY[F.rar].c)}
 const bo=drawBoat(W/2,SURF-cam,t,SAVE.eq.hat,SAVE.gear.boat);
 const hx=h.x,hy=SURF+h.y-cam+(w.st==='idle'||w.st==='end'?3:0);
 drawLine(bo.tx,bo.ty,hx,hy);
 if(reeling){const j=Math.sin(t*50)*1.2;drawFish(reeling.id,hx+j,hy+10,-1,reeling.k,false,Math.sin(t*14)*2)}
 drawLure(Math.round(hx),Math.round(hy),SAVE.eq.bobber,t);
 drawParticles(cam-SURF);
 cx.setTransform(1,0,0,1,0,0);
 if(flash>0){cx.globalAlpha=flash*.6;R(0,0,W,H,flashCol);cx.globalAlpha=1}
 // HUD
 if(G.phase!=='sum'||true){R(0,0,W,24,'#0a1e3a');cx.globalAlpha=1;R(0,24,W,1,'#14407a');
  T('CAST '+Math.min(w.casts,w.used+(w.st==='idle'?1:0))+'/'+w.casts,6,4,1,'#fff','l',null);
  fitText(w.sp.mode==='level'?objText(w.sp):w.sp.mode==='daily'?'DAILY CONTEST':'BIG CATCH',6,14,(tid>=0?W-48:W-26)-6,{col:'#ffd23c',al:'l',pad:0,maxLines:1});
  btn('pause',W-22,4,16,16,'II',()=>{pauseGame()},{col:'grey',sc:1});
  if(tid>=0){const tg=FISH[tid];cx.globalAlpha=.35+.25*Math.sin(t*5);R(W-45,3,20,18,'#ffd23c');cx.globalAlpha=1;R(W-44,4,18,16,'#14407a');
   drawFish(tid,W-35,12,1,Math.min(.7,15/tg.len));R(W-46,2,3,3,'#fff27a');R(W-27,2,3,3,'#fff27a');R(W-46,19,3,3,'#fff27a');R(W-27,19,3,3,'#fff27a')}
  iconCoin(W-34,31);T(fmt(w.totalValue),W-42,27,1,'#fff','r',null)}
 if(w.st==='dive'||w.st==='rise'){T(Math.round(h.y/YM)+' M',W-6,40,1,'#fff','r',{c:'#14407a'});T('HOOKS '+w.got.length+'/'+w.g.hooks,6,30,1,'#cfeaff','l',null)}
 if(G.phase==='aim'&&!G.ad){const by=H-64;
  if(G.charging){const pw=clamp(.1+G.chargeT/1.0,.1,1),capM=Math.min(w.g.lineM,PLACES[p].depth-1),m=Math.round(capM*(.3+.7*pw));panel(28,by-6,W-56,40,'#0a1e3a');bar(40,by+6,W-80,8,pw,pw>.95?'#ffd23c':'#4fd05a');T('RELEASE TO CAST  '+m+' M',W/2,by+20,1,'#fff','c',null)}
  else{const a=Math.floor(t*2)%2;T('HOLD TO CHARGE A CAST',W/2,by+8,1,a?'#ffffff':'#ffd23c','c',{c:'#14407a'});T('LINE '+Math.min(w.g.lineM,PLACES[p].depth)+' M   HOOKS '+w.g.hooks,W/2,by+22,1,'#cfeaff','c',null)}}
 if(w.st==='reel'){const R2=w.reel,F=FISH[R2.f.id],red=R2.phase==='red',warn=R2.phase==='warn';
  if(red){cx.globalAlpha=.28+.1*Math.sin(t*40);R(0,0,W,H,'#ff2030');cx.globalAlpha=1}
  const by=H-100;panel(14,by,W-28,78,'#0a1e3a');T(F.name.toUpperCase(),W/2,by+5,1,RARITY[F.rar].c,'c',null);
  T(red?'RELEASE!':warn?'READY...':w.hold?'REELING':'HOLD TO REEL',W/2,by+16,red?3:2,red?'#ff4a5a':warn?'#ffd23c':'#7dff9a','c',{c:'#14407a'});
  T('TENSION',20,by+44,1,'#cfeaff','l',null);bar(70,by+43,W-100,7,R2.ten,R2.ten>.7?'#ff4a5a':'#ffd23c');T('PROGRESS',20,by+58,1,'#cfeaff','l',null);bar(70,by+57,W-100,7,R2.prog,'#4fd05a')}
 if(G.tut&&G.phase!=='sum'){const L=[['HOLD TO CAST - RELEASE TO THROW','THE LONGER YOU HOLD THE DEEPER'],['DRAG LEFT AND RIGHT TO STEER','DODGE JELLYFISH AND MINES'],['FISH ARE CAUGHT ON THE WAY UP','STEER INTO THEM'],['BIG FISH: HOLD TO REEL','RELEASE WHEN THE LINE FLASHES RED']][Math.min(3,G.tut.step)];
  if(G.tut.step<4){panel(10,30,W-20,26,'#0a1e3a');T(L[0],W/2,34,1,'#ffd23c','c',null);T(L[1],W/2,45,1,'#fff','c',null)}}
 if(G.banner){const a=clamp(G.bannerT*3,0,1);cx.globalAlpha=a;T(G.banner.s,W/2,H*.3,G.banner.s.length>16?1:2,G.banner.col,'c',{c:'#14407a'});cx.globalAlpha=1}
 if(G.phase==='sum'&&G.sum){UI.hits=[];cx.setTransform(1,0,0,1,0,OY());UI.off=OY();scrSum();cx.setTransform(1,0,0,1,0,0)}
 cx.setTransform(1,0,0,1,0,0)}
function update(dt){
 if(G.toastT>0)G.toastT-=dt;
 if(G.ad){G.ad.t+=dt;if(G.ad.t>=G.ad.dur){const r=G.ad.resolve;G.ad=null;r(true)}return}
 if(G.screen==='play')playUpdate(dt);
 else if(G.screen==='pause'){}
 else{stepParticles(dt);if(G.screen!=='result'&&G.curMusic!=='dock'&&!G.world)setMusic('dock');if(G.screen==='title'||G.screen==='map'||G.screen==='dock')G.bgp=highPlace()}}
function draw(){UI.hits=[];UI.off=0;cx.setTransform(1,0,0,1,0,0);
 if(G.screen==='play'){drawPlay();UI.off=G.phase==='sum'?OY():0}
 else if(G.screen==='pause'){drawPlay();UI.hits=[];cx.setTransform(1,0,0,1,0,OY());UI.off=OY();scrPause()}
 else if(G.screen==='result'){drawPlay();UI.hits=[];cx.setTransform(1,0,0,1,0,OY());UI.off=OY();scrResult()}
 else{cx.setTransform(1,0,0,1,0,OY());UI.off=OY();switch(G.screen){case'title':scrTitle();break;case'map':scrMap();break;case'pre':scrPre();break;case'dock':scrDock();break;case'dex':scrDex();break;case'aqua':scrAqua();break;case'settings':scrSettings();break;case'confirm':scrConfirm();break;case'how':scrHow();break}
  drawParticles(0)}
 cx.setTransform(1,0,0,1,0,OY());
 if(G.toastT>0){const a=clamp(G.toastT*3,0,1);cx.globalAlpha=a;const s=G.toastS;const ww=tw(s,1)+14;panel(W/2-ww/2,330,ww,14,'#0a1e3a');T(s,W/2,333,1,'#fff','c',null);cx.globalAlpha=1}
 if(G.ad){UI.hits=[];scrAd()}cx.setTransform(1,0,0,1,0,0)}
let last=0;
function frame(ts){requestAnimationFrame(frame);const dt=Math.min(.05,Math.max(0,(ts-last)/1000));last=ts;G.t+=dt;update(dt);draw()}
function boot(){loadSave();writeSave();resize();G.curMusic='dock';G.bgp=highPlace();G.epl=highPlace();try{window.RFAnalytics&&window.RFAnalytics.trackFunnelStep(1,'boot','rf_funnel',1)}catch(e){}
 setTimeout(resize,50);requestAnimationFrame(t=>{last=t;frame(t)})}
boot();

})();
