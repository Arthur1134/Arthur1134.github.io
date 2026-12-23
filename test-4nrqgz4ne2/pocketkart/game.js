(()=>{
/* Pocket Kart Grand Prix - base: canvas, bitmap font, text, particles, UI widgets (shared Retro Gaming Dad pixel kit) */
const cv=document.getElementById('c'),cx=cv.getContext('2d');
let H=384,CSS=1,CW=216,VW=216;
// portrait: 216 x 384..470. landscape (desktop): same height, wider view (up to 400 px) for the race; menus stay in a centred 216 column
function resize(){const vw=innerWidth,vh=innerHeight,asp=vh/vw,full=384/216;
 H=asp>=full?clamp(Math.round(W*asp),384,470):384;VW=asp>=full?W:clamp(Math.round(H*vw/vh),W,400);
 const cw=Math.min(vw,vh*VW/H),ch=cw*H/VW;CSS=cw/VW;CW=cw;
 cv.width=VW;cv.height=H;cv.style.width=cw+'px';cv.style.height=ch+'px';cv.style.left=((vw-cw)/2)+'px';cv.style.top=((vh-ch)/2)+'px';
 const side=(vw-cw)/2;const wide=side>130;document.body.classList.toggle('wide',wide);document.body.style.setProperty('--sw',Math.max(0,side-16)+'px');
 cx.imageSmoothingEnabled=false;UI.ox=Math.floor((VW-W)/2)}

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
const UI={hits:[],press:null,scroll:{},lastDown:null,ox:0};
const C={yellow:['#ffcf3a','#c9921f','#fff0a0'],green:['#4fd05a','#2b8f3a','#a8f5a0'],blue:['#4a8fe8','#2b5cb0','#a8d0ff'],red:['#ee5a4a','#a8352b','#ffb0a0'],orange:['#ff9a3a','#c9601f','#ffd0a0'],grey:['#7a86a8','#4a5478','#b8c2de'],pink:['#ee6ac0','#a83a8a','#ffb8ee'],dark:['#2a3560','#18204a','#4a5a90']};
function panel(x,y,w,h,col){col=col||'#1a2552';TB('panel',x,y,w,h);R(x-1,y-1,w+2,h+2,OUT);R(x,y,w,h,col);R(x,y,w,1,mix(col,'#ffffff',.25));R(x,y+h-1,w,1,mix(col,'#000000',.3))}
/* button text: label (+ optional sub line) fitted inside the button.
   Candidates in preference order: label at requested scale + 1-line sub; + 2-line wrapped sub; smaller label scale...
   The first candidate whose lines all fit the width and whose block fits the button face (above the 3px bottom shade) wins. */
function fitBtnText(label,sub,x,y,w,h,sc0,ip,col,sh){
 const avail=w-10-(ip||0);let pick=null,fallback=null;
 outer:for(let lsc=sc0;lsc>=1;lsc--)for(let subL=1;subL<=2;subL++){
  const Ls=fitLayout(label,avail+10,{sc:lsc,minSc:lsc,pad:5,maxLines:sub?1:2});
  const Lt=sub?fitLayout(sub,w-(ip||0),{pad:5,maxLines:subL}):null;
  const okW=Ls.lines.every(l=>tw(l,Ls.sc)<=avail)&&(!Lt||Lt.lines.every((l,k)=>tw(l,Lt.sc)*(Lt.squash?Lt.squash[k]:1)<=w-10-(ip||0)));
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
 fitBtnText(label,o.sub,x,y+oy,w,h,o.sc||2,o.icon?14:0,dis?'#c0c6da':'#ffffff',{c:dis?'#2d3348':c[1]});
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
function dim(a){cx.globalAlpha=a==null?.55:a;R(-UI.ox,0,VW,H,'#0a0f2a');cx.globalAlpha=1}
function ttl(s,y,col){T(s,W/2,y,3,col||'#ffd23c','c',{c:'#7a3a1a'})}
function backBtn(cb,label){const bw=label&&label.length>5?104:80;btn('back',W/2-bw/2,H-30,bw,22,label||'BACK',()=>{Audio_.play('back');cb()},{col:'grey',sc:2})}
const offY=()=>Math.max(0,(H-384)/2);

/* Pocket Kart Grand Prix - constants, karts, items, cosmetics, upgrades, cups, daily challenge, save */
const VERSION='1.0.4';
const W=216;            // menu column width (216x384 x5 = 1080x1920)
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
const fmt=n=>String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const angDiff=(a,b)=>{let d=b-a;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return d};
function fmtTime(t){if(t==null||!isFinite(t))return'--:--.--';const m=Math.floor(t/60),s=t-m*60;return m+':'+(s<10?'0':'')+s.toFixed(2)}

/* ---------- racers: spd = top speed, acc = acceleration, hand = steering, wt = bump weight ---------- */
const KARTS=[
 {id:'dad',name:'Retro Dad',short:'DAD',body:'#ee5a4a',trim:'#ffd23c',skin:'#f2c29a',hair:'#6b4026',spd:1,acc:1,hand:1,wt:1,price:0,blurb:'Good all-rounder'},
 {id:'robot',name:'Bolt-Bot',short:'BOT',body:'#7a86a8',trim:'#3ee0e0',skin:'#b8c2de',hair:'#3ee0e0',spd:1.035,acc:.9,hand:.95,wt:1.25,price:250,blurb:'Fast, heavy steer'},
 {id:'cat',name:'Whiskers',short:'CAT',body:'#ff9a3a',trim:'#fff0d8',skin:'#ffb36a',hair:'#ff9a3a',spd:.975,acc:1.12,hand:1.08,wt:.8,price:250,blurb:'Quick, sharp turns'},
 {id:'dino',name:'Rex Racer',short:'DINO',body:'#4fd05a',trim:'#ffd23c',skin:'#6ee07a',hair:'#2b8f3a',spd:1.025,acc:.93,hand:.96,wt:1.35,price:400,blurb:'Heavy and fast'},
 {id:'alien',name:'Zib Zorp',short:'ZIB',body:'#c06aff',trim:'#8affb0',skin:'#8affb0',hair:'#5a2a90',spd:1,acc:1.06,hand:1.05,wt:.9,price:500,blurb:'Light and nimble'},
 {id:'granny',name:'Turbo Gran',short:'GRAN',body:'#ee6ac0',trim:'#fff',skin:'#f2c29a',hair:'#e8e8f0',spd:.985,acc:1.09,hand:1.07,wt:.95,price:600,blurb:'Grips the corners'},
 {id:'ninja',name:'Shadow',short:'NINJA',body:'#2a3560',trim:'#ff3a5a',skin:'#f2c29a',hair:'#18204a',spd:1.02,acc:1.03,hand:1.03,wt:1,price:900,blurb:'Great at it all'},
 {id:'chef',name:'Chef Pepe',short:'CHEF',body:'#fff6e8',trim:'#ee5a4a',skin:'#f2c29a',hair:'#3a2418',spd:1.04,acc:.95,hand:.98,wt:1.15,price:900,blurb:'Top speed pizza'}];
const KI={};KARTS.forEach((k,i)=>KI[k.id]=i);

/* ---------- physics base (px, s) ---------- */
const PHYS={vmax:120,acc:78,turn:2.7,grip:11,driftGrip:2.6,offF:.55,brake:150,coast:40,boost:1.35,boostAcc:240};
const DRIFT_LV=[.45,.9,1.4];         // drift charge for blue, orange, pink (charge grows faster when steering into the drift)
const DRIFT_BOOST=[.45,.8,1.2];       // boost seconds for each level
const DRIFT_COL=['#4ab8ff','#ff9a3a','#ff5ad0'];

/* ---------- items ---------- */
const ITEMS=[
 {id:'bolt',name:'Bouncy Bolt',col:'#ffd23c',tip:'Fires forward and bounces off walls'},
 {id:'oil',name:'Oil Slick',col:'#3a3a5a',tip:'Drop it behind you'},
 {id:'turbo',name:'Turbo Can',col:'#ff5a3a',tip:'Instant speed boost'},
 {id:'shield',name:'Shield Bubble',col:'#4ab8ff',tip:'Blocks one hit'},
 {id:'duck',name:'Homing Duck',col:'#ffe04a',tip:'Chases the kart ahead'},
 {id:'magnet',name:'Magnet',col:'#ee5a4a',tip:'Pulls you toward the kart ahead'}];
const IT={};ITEMS.forEach((t,i)=>IT[t.id]=i);
// weights by race position band (front .. back) for bolt,oil,turbo,shield,duck,magnet
const ITEM_W=[[30,35,5,25,3,2],[25,18,14,15,16,12],[18,10,24,10,20,18],[10,4,32,6,24,24]];
function rollItem(place,n,luck,rnd){const f=n>1?place/(n-1):0;let band=Math.min(3,Math.floor(f*4));band=Math.min(3,band+(luck>0&&rnd()<luck*.12?1:0));
 const w=ITEM_W[band];let tot=0;for(const x of w)tot+=x;let r=rnd()*tot;for(let i=0;i<w.length;i++){r-=w[i];if(r<0)return i}return 2}

/* ---------- cosmetics ---------- */
const PAINTS=[
 {id:'classic',name:'Classic',price:0},
 {id:'flame',name:'Hot Rod',price:150,body:'#e8302a',trim:'#ffb13c'},
 {id:'ocean',name:'Ocean',price:150,body:'#2b7ad8',trim:'#a8f0ff'},
 {id:'mint',name:'Mint',price:200,body:'#3ec8a0',trim:'#fff6e8'},
 {id:'midnight',name:'Midnight',price:250,body:'#30305a',trim:'#ffd23c'},
 {id:'gold',name:'Gold Rush',price:600,body:'#f0b82a',trim:'#fff0a0'},
 {id:'rainbow',name:'Rainbow',price:900,body:'rainbow',trim:'#ffffff'}];
const HATS=[
 {id:'none',name:'No Hat',price:0},
 {id:'cap',name:'Racing Cap',price:100},
 {id:'prop',name:'Propeller',price:200},
 {id:'cowboy',name:'Cowboy',price:250},
 {id:'party',name:'Party Hat',price:250},
 {id:'viking',name:'Viking',price:400},
 {id:'crown',name:'Crown',price:800}];

/* ---------- upgrades (levels 0..4) ---------- */
const UPG=[
 {id:'engine',name:'Engine',desc:'Top speed +2.5%',cost:[150,350,700,1200]},
 {id:'hand',name:'Handling',desc:'Steering +6%',cost:[120,300,600,1000]},
 {id:'turbo',name:'Turbo',desc:'Boosts last longer',cost:[120,300,600,1000]},
 {id:'luck',name:'Item Luck',desc:'Better item boxes',cost:[100,250,500,900]}];
const UPMAX=4;

/* ---------- cups (ai = rival pace) ---------- */
const CUPS=[
 {id:'backyard',name:'Backyard Cup',short:'BACKYARD',ai:.88,col:'#4fd05a',music:'backyard'},
 {id:'neon',name:'Neon City Cup',short:'NEON CITY',ai:.935,col:'#ee6ac0',music:'neon'},
 {id:'desert',name:'Desert Canyon Cup',short:'DESERT',ai:.97,col:'#ff9a3a',music:'desert'},
 {id:'moon',name:'Moon Base Cup',short:'MOON BASE',ai:1.0,col:'#a8d0ff',music:'moon'}];
const LAPS=3;
const POINTS=[10,8,6,5,4,3,2,1];
const PRIZE=[120,90,70,50,40,30,20,15];   // coins per race by place
const CUP_PRIZE=[0,150,250,400];          // bonus by trophy (none, bronze, silver, gold)
// friendly rivals: every cup attempt without a trophy makes that cup's rivals 1.5% slower (max 6%); a trophy resets it
function cupPace(c,tries){return CUPS[c].ai*(1-Math.min(.06,.015*(tries||0)))}
const TROPHY=['','BRONZE','SILVER','GOLD'];
const TROPHY_COL=['#59607a','#d08a4a','#c8d4e8','#ffd23c'];
function trophyFor(place){return place===0?3:place===1?2:place===2?1:0}

/* ---------- daily challenge ---------- */
const MISSIONS=[
 {id:'win1',text:'Win a race',goal:1,stat:'wins',reward:150},
 {id:'pod3',text:'Finish on the podium 3 times',goal:3,stat:'podiums',reward:150},
 {id:'pink3',text:'Fire 3 pink mini-turbos',goal:3,stat:'pinks',reward:140},
 {id:'mt15',text:'Fire 15 mini-turbos',goal:15,stat:'turbos',reward:120},
 {id:'hit4',text:'Hit rivals with items 4 times',goal:4,stat:'hits',reward:140},
 {id:'box12',text:'Grab 12 item boxes',goal:12,stat:'boxes',reward:110},
 {id:'race4',text:'Finish 4 races',goal:4,stat:'races',reward:110},
 {id:'tt2',text:'Drive 2 time trials',goal:2,stat:'tts',reward:120},
 {id:'pass20',text:'Overtake 20 rivals',goal:20,stat:'passes',reward:130}];
function todayKey(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function missionFor(key){return MISSIONS[hashStr('pkgp'+key)%MISSIONS.length]}

/* ---------- save ---------- */
/* ---------- save ---------- */
/* 1.0.4: RUN.world cloud save. The save key used to be 'pocketKartGP.v1'; RUN appStorage rejects any key with a "." in it,
   so the save key is now 'pocketKartGP_v1' (no dots). Old local saves under 'pocketKartGP.v1' are still read and
   copied over. Inside RUN the save lives in RUN appStorage (window.PKStorage); everywhere else it stays in localStorage.
   If the cloud cannot be read, the game plays on the local copy and never writes defaults over the cloud save. */
const SAVE_KEY='pocketKartGP_v1';
const LEGACY_SAVE_KEY='pocketKartGP.v1';
const LOCAL=(()=>{try{const ls=window.localStorage,t='__pkgp';ls.setItem(t,'1');ls.removeItem(t);return ls}catch(e){return null}})();
const MEM={};
let CLOUD=null,STORE_MODE='local',CLOUD_BLOCKED=false;
const localGet=k=>{if(LOCAL){try{return LOCAL.getItem(k)}catch(e){return null}}return k in MEM?MEM[k]:null};
const localSet=(k,v)=>{v=String(v);if(LOCAL){try{LOCAL.setItem(k,v);return}catch(e){}}MEM[k]=v};
const localDel=k=>{if(LOCAL){try{LOCAL.removeItem(k)}catch(e){}}delete MEM[k]};
/* local copy: new key first, then the old dotted key (migrated on the next write) */
function localRead(){const n=localGet(SAVE_KEY);if(n!=null)return n;return localGet(LEGACY_SAVE_KEY)}
const store={
 get:k=>{if(CLOUD)return Object.prototype.hasOwnProperty.call(CLOUD,k)?CLOUD[k]:null;return k===SAVE_KEY?localRead():localGet(k)},
 set:(k,v)=>{v=String(v);localSet(k,v);if(CLOUD){CLOUD[k]=v;const S=window.PKStorage;if(S&&!CLOUD_BLOCKED)S.set(k,v)}},
 del:k=>{localDel(k);if(k===SAVE_KEY)localDel(LEGACY_SAVE_KEY);if(CLOUD){delete CLOUD[k];const S=window.PKStorage;if(S){if(CLOUD_BLOCKED){CLOUD_BLOCKED=false;if(S.enableWrites)S.enableWrites()}S.remove(k)}}}};
const sleepMs=ms=>new Promise(z=>setTimeout(z,ms));
function parseSave(r){try{if(!r)return null;const o=JSON.parse(r);return o&&typeof o==='object'?o:null}catch(e){return null}}
function saveScore(o){return (o.totalCoins||0)+(o.races||0)*10}
/* Merge cloud + local progress: base is the save with more play, then keep the best of everything that only grows. */
function mergeSaves(a,b){const base=saveScore(a)>=saveScore(b)?a:b,o=base===a?b:a,m=JSON.parse(JSON.stringify(base));
 for(const k of['coins','totalCoins','races','wins'])m[k]=Math.max(a[k]||0,b[k]||0);
 for(const k of['cups','stars']){const x=Array.isArray(a[k])?a[k]:[],y=Array.isArray(b[k])?b[k]:[];m[k]=[0,1,2,3].map(i=>Math.max(x[i]||0,y[i]||0))}
 for(const k of['kart','paint','hat']){m.own=m.own||{};m.own[k]=Object.assign({},(o.own||{})[k]||{},(base.own||{})[k]||{})}
 m.up=Object.assign({},m.up||{});for(const k of['engine','hand','turbo','luck'])m.up[k]=Math.max((a.up||{})[k]||0,(b.up||{})[k]||0);
 m.tt=Object.assign({},a.tt||{});for(const id in (b.tt||{})){const x=m.tt[id],y=b.tt[id];if(!x||(y&&y.lap<x.lap))m.tt[id]=y}
 m.tutorial=!!(a.tutorial||b.tutorial);
 if(a.dailyBest&&b.dailyBest&&a.dailyBest.d===b.dailyBest.d)m.dailyBest={d:a.dailyBest.d,lap:Math.min(a.dailyBest.lap||1e9,b.dailyBest.lap||1e9)};
 else if(b.dailyBest&&(!a.dailyBest||b.dailyBest.d>(a.dailyBest.d||'')))m.dailyBest=Object.assign({},b.dailyBest);
 if(a.daily&&b.daily&&a.daily.d===b.daily.d)m.daily={d:a.daily.d,prog:Math.max(a.daily.prog||0,b.daily.prog||0),claimed:!!(a.daily.claimed||b.daily.claimed)};
 return m}
function pickSave(cv,lv){const a=parseSave(cv),b=parseSave(lv);
 if(cv!=null&&!a)return cv; /* unreadable cloud copy: leave it alone */
 if(a&&b)return cv===lv?cv:JSON.stringify(mergeSaves(a,b));
 if(a)return cv;if(b)return lv;return cv!=null?cv:lv}
async function readCloud(S){let r={ok:false};for(let i=0;i<3;i++){try{r=await S.hydrate([SAVE_KEY])}catch(e){r={ok:false}}if(r&&r.ok)return r;await sleepMs(500*(i+1))}return r||{ok:false}}
async function backgroundCloudSync(){const S=window.PKStorage;for(let i=0;i<60;i++){await sleepMs(2000);if(!CLOUD||!CLOUD_BLOCKED)return;
  let r=null;try{r=await S.hydrate([SAVE_KEY])}catch(e){}if(!r||!r.ok)continue;
  const cv=r.values[SAVE_KEY]!=null?r.values[SAVE_KEY]:null,L=Object.prototype.hasOwnProperty.call(CLOUD,SAVE_KEY)?CLOUD[SAVE_KEY]:null;
  const out=pickSave(cv,L);CLOUD_BLOCKED=false;if(S.enableWrites)S.enableWrites();
  if(out!=null){CLOUD[SAVE_KEY]=out;if(out!==cv)S.set(SAVE_KEY,out)}STORE_MODE='cloud';
  if(out!=null&&out!==L){loadSave()}return}}
/* Called once at boot, after the RUN bridge has loaded (or timed out). */
async function initCloudSave(){const S=window.PKStorage;if(!S||!S.active){STORE_MODE='local';return}
 const r=await readCloud(S),L=localRead();
 if(!r.ok){CLOUD={};if(L!=null)CLOUD[SAVE_KEY]=L;CLOUD_BLOCKED=true;STORE_MODE='cloud-offline';backgroundCloudSync();return}
 const cv=r.values[SAVE_KEY]!=null?r.values[SAVE_KEY]:null;const out=pickSave(cv,L);
 CLOUD={};if(out!=null)CLOUD[SAVE_KEY]=out;CLOUD_BLOCKED=false;if(S.enableWrites)S.enableWrites();
 if(out!=null&&out!==cv&&!(cv!=null&&!parseSave(cv)))S.set(SAVE_KEY,out);
 STORE_MODE=cv==null&&L!=null?'cloud-migrated':'cloud'}
function defSave(){return{v:1,coins:0,totalCoins:0,races:0,wins:0,
 settings:{music:true,sfx:true,vib:true,remind:false},dailyBest:{d:'',lap:1e9},own:{kart:{dad:1},paint:{classic:1},hat:{none:1}},eq:{kart:'dad',paint:'classic',hat:'none'},
 up:{engine:0,hand:0,turbo:0,luck:0},cups:[0,0,0,0],stars:[0,0,0,0],tries:[0,0,0,0],tt:{},tutorial:false,daily:{d:'',prog:0,claimed:false},runsSinceAd:0,
 keys:defKeys()}}
/* 1.0.2 keyboard bindings (changeable in SETTINGS > CONTROLS). Each action has two slots. */
const KACT=['left','right','brake','drift','item','pause'];
const KNAME={left:'STEER LEFT',right:'STEER RIGHT',brake:'BRAKE',drift:'DRIFT',item:'USE ITEM',pause:'PAUSE'};
function defKeys(){return{left:['ArrowLeft','KeyA'],right:['ArrowRight','KeyD'],brake:['ArrowDown','KeyS'],drift:['Space',''],item:['KeyE','ShiftLeft'],pause:['Escape','KeyP']}}
function keyLabel(code){if(!code)return'-';const m={ArrowLeft:'LEFT',ArrowRight:'RIGHT',ArrowUp:'UP',ArrowDown:'DOWN',Space:'SPACE',Escape:'ESC',Enter:'ENTER',ShiftLeft:'L SHIFT',ShiftRight:'R SHIFT',ControlLeft:'L CTRL',ControlRight:'R CTRL',AltLeft:'L ALT',AltRight:'R ALT',Tab:'TAB',Backspace:'BKSP'};
 if(m[code])return m[code];if(code.startsWith('Key'))return code.slice(3);if(code.startsWith('Digit'))return code.slice(5);if(code.startsWith('Numpad'))return 'NUM '+code.slice(6);return code.toUpperCase()}
let SAVE=defSave();
function loadSave(){try{const r=store.get(SAVE_KEY);if(r){const o=JSON.parse(r);const d=defSave();
  SAVE=Object.assign(d,o);  for(const k of['settings','own','eq','up','daily','keys'])SAVE[k]=Object.assign(d[k],o[k]||{});
  for(const a of KACT)if(!Array.isArray(SAVE.keys[a])||SAVE.keys[a].length!==2)SAVE.keys[a]=defKeys()[a];
  for(const k of['kart','paint','hat'])SAVE.own[k]=Object.assign({},defSave().own[k],SAVE.own[k]||{});
  for(const k of['cups','stars','tries'])if(!Array.isArray(SAVE[k])||SAVE[k].length!==4)SAVE[k]=[0,0,0,0];
  if(!SAVE.tt||typeof SAVE.tt!=='object')SAVE.tt={};if(KI[SAVE.eq.kart]==null||!SAVE.own.kart[SAVE.eq.kart])SAVE.eq.kart='dad'}}catch(e){SAVE=defSave()}
 const k=todayKey();if(SAVE.daily.d!==k)SAVE.daily={d:k,prog:0,claimed:false}}
function writeSave(){try{store.set(SAVE_KEY,JSON.stringify(SAVE))}catch(e){}}
const cupUnlocked=i=>i===0||SAVE.cups[i-1]>0;
/* stars per cup: 1 for finishing, +1 for podium overall, +1 for gold */
function starsFor(trophy){return trophy>=3?3:trophy>=1?2:1}
function kartStats(id,up){const k=KARTS[KI[id]];up=up||{engine:0,hand:0,turbo:0,luck:0};
 return{spd:k.spd*(1+.025*up.engine),acc:k.acc*(1+.05*up.engine),hand:k.hand*(1+.06*up.hand),turbo:1+.1*up.turbo,luck:up.luck,wt:k.wt}}

/* Pocket Kart Grand Prix - 16 courses: seeded closed centerlines (radial harmonics), validated for clearance and curvature */
const THEMES=[
 {id:'backyard',road:'#8a8f9a',road2:'#7d828e',edge:'#ffffff',edge2:'#ee5a4a',off:'#5cc04a',off2:'#4aa83e',wall:'#a8703a',wall2:'#7a4c26',bg:'#3e9a3a',bg2:'#358a32',line:'#ffffff',grip:1},
 {id:'neon',road:'#3a3560',road2:'#332e56',edge:'#ff5ad0',edge2:'#3ee0e0',off:'#2a2448',off2:'#241f3e',wall:'#ff5ad0',wall2:'#9a2a80',bg:'#12102a',bg2:'#181538',line:'#3ee0e0',grip:1},
 {id:'desert',road:'#c8a070',road2:'#b89060',edge:'#fff0d0',edge2:'#c8502a',off:'#e8c890',off2:'#dcb878',wall:'#a8502a',wall2:'#7a3618',bg:'#e0b070',bg2:'#d4a462',line:'#fff6e8',grip:.95},
 {id:'moon',road:'#6a7088',road2:'#626880',edge:'#a8d0ff',edge2:'#ffffff',off:'#9aa0b8',off2:'#8a90a8',wall:'#c8d4e8',wall2:'#7a86a8',bg:'#20243a',bg2:'#262a44',line:'#a8d0ff',grip:.72}];
const COURSE_NAMES=[
 ['Sprinkler Loop','Sandbox Speedway','Garden Gnome GP','Treehouse Twist'],
 ['Arcade Avenue','Billboard Blvd','Subway Sprint','Skyline Spiral'],
 ['Cactus Canyon','Dusty Mesa','Rattlesnake Ridge','Tumbleweed Turns'],
 ['Crater Circuit','Lunar Loop','Rocket Yard','Starlight Station']];
const HW=[31,29,28,28],BAND=12,WALLT=7,STEP=4;
// chosen by tools/trackgen.mjs: each seed gives a valid course (no overlap, no too-tight bends, 1650-2600 px)
const COURSE_SEEDS=[[2,103,334,744],[1001,1101,1202,1354],[2002,2101,2201,2310],[3004,3102,3205,3309]];
function courseShape(c,seed){const r=mulberry32(hashStr('pk-course'+c+'-'+seed));
 const rx=220+r()*90,ry=300+r()*110,rot=(r()-.5)*.5,dir=r()<.5?1:-1;const H_=[];
 H_.push([2,.08+r()*.16,r()*6.283]);H_.push([3,.05+r()*(.12+c*.02),r()*6.283]);H_.push([4,.03+r()*(.08+c*.015),r()*6.283]);
 H_.push([5,r()*(.04+c*.012),r()*6.283]);if(c>=1)H_.push([6,r()*(.02+.012*c),r()*6.283]);
 return{rx,ry,rot,dir,H:H_}}
function buildCourse(c,n,seed){const sh=courseShape(c,seed);const hw=HW[c];const raw=[];const N=1440;let minR=9;
 for(let i=0;i<N;i++){const th=sh.dir*i/N*6.2832;let rr=1;for(const[k,a,p]of sh.H)rr+=a*Math.cos(k*th+p);minR=Math.min(minR,rr);
  const x=sh.rx*rr*Math.cos(th),y=sh.ry*rr*Math.sin(th);raw.push([x*Math.cos(sh.rot)-y*Math.sin(sh.rot),x*Math.sin(sh.rot)+y*Math.cos(sh.rot)])}
 // resample to STEP spacing
 let tot=0;const cum=[0];for(let i=0;i<N;i++){const a=raw[i],b=raw[(i+1)%N];tot+=Math.hypot(b[0]-a[0],b[1]-a[1]);cum.push(tot)}
 const M=Math.round(tot/STEP),pts=[];let j=0;for(let i=0;i<M;i++){const s=i*tot/M;while(cum[j+1]<s)j++;const a=raw[j],b=raw[(j+1)%N],t=(s-cum[j])/(cum[j+1]-cum[j]||1);pts.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}
 const L=pts.length,step=tot/M;
 const tan=[],nor=[],curv=[];for(let i=0;i<L;i++){const a=pts[(i-1+L)%L],b=pts[(i+1)%L];const d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;tan.push([(b[0]-a[0])/d,(b[1]-a[1])/d])}
 for(let i=0;i<L;i++){nor.push([-tan[i][1],tan[i][0]]);const a=tan[(i-2+L)%L],b=tan[(i+2)%L];curv.push(Math.atan2(a[0]*b[1]-a[1]*b[0],a[0]*b[0]+a[1]*b[1])/(4*step))}
 // smoothed |curvature| over the next ~70 px for AI speed planning
 const look=Math.round(70/step),cA=[];for(let i=0;i<L;i++){let m=0;for(let k=0;k<look;k++)m=Math.max(m,Math.abs(curv[(i+k)%L]));cA.push(m)}
 // start on the straightest stretch
 let best=0,bs=1e9;for(let i=0;i<L;i++){let s=0;for(let k=-15;k<=15;k++)s+=Math.abs(curv[(i+k+L)%L]);if(s<bs){bs=s;best=i}}
 const rot=(a)=>a.slice(best).concat(a.slice(0,best));
 const P=rot(pts),Tn=rot(tan),Nn=rot(nor),K=rot(curv),KA=rot(cA);
 let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const p of P){x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1])}
 const pad=hw+BAND+WALLT+70;const ox=-x0+pad,oy=-y0+pad;for(const p of P){p[0]+=ox;p[1]+=oy}
 const co={c,n,id:c*4+n,name:COURSE_NAMES[c][n],theme:THEMES[c],hw,band:BAND,wallt:WALLT,step,L,len:L*step,pts:P,tan:Tn,nor:Nn,curv:K,cA:KA,w:Math.ceil(x1-x0+2*pad),h:Math.ceil(y1-y0+2*pad),minR,seed};
 // item box rows and boost pads
 const r=mulberry32(hashStr('pk-feat'+c+'-'+n));
 co.boxes=[];for(const f of [.3,.68].concat(c>=2?[.88]:[])){const i=Math.round(f*L);for(const l of[-.6,-.2,.2,.6])co.boxes.push({i,lat:l*hw})}
 co.pads=[];const nPads=c===1||c===3?3:2;const used=[];
 for(let t=0;t<200&&co.pads.length<nPads;t++){const i=Math.floor(.12*L+r()*.76*L);let ok=true;for(let k=-8;k<=8;k++)if(Math.abs(K[(i+k)%L])>.006)ok=false;
  for(const u of used)if(Math.abs(u-i)<L*.15)ok=false;for(const b of co.boxes)if(Math.abs(b.i-i)<16)ok=false;
  if(ok){used.push(i);co.pads.push({i,lat:(r()-.5)*hw*.9})}}
 return co}
// validation: wall bands of different parts of the course never touch, and no bend tighter than the road
function validateCourse(co){const L=co.L,P=co.pts,need=2*(co.hw+co.band+co.wallt)+14,sep=Math.ceil((need*1.8)/co.step);let minClear=1e9,minRad=1e9;
 for(let i=0;i<L;i+=2)for(let j=i+sep;j<L;j+=2){if(L-(j-i)<sep)continue;const d=Math.hypot(P[i][0]-P[j][0],P[i][1]-P[j][1]);if(d<minClear)minClear=d}
 for(let i=0;i<L;i++){const k=Math.abs(co.curv[i]);if(k>0)minRad=Math.min(minRad,1/k)}
 const ok=minClear>=need&&minRad>=co.hw+co.band+4&&co.minR>.4&&co.len>=1650&&co.len<=2600&&co.pads.length>=2;
 return{ok,minClear:Math.round(minClear),need,minRad:Math.round(minRad),len:Math.round(co.len)}}
const COURSES=[];function getCourse(id){if(!COURSES[id]){const c=id>>2,n=id&3;COURSES[id]=buildCourse(c,n,COURSE_SEEDS[c][n])}return COURSES[id]}
/* nearest centerline index (local search from a hint), lateral offset */
function nearestIdx(co,x,y,hint){const L=co.L,P=co.pts;let bi=hint,bd=1e18;
 if(hint==null||hint<0){for(let i=0;i<L;i+=3){const d=(P[i][0]-x)**2+(P[i][1]-y)**2;if(d<bd){bd=d;bi=i}}hint=bi}
 for(let k=-14;k<=14;k++){const i=((hint+k)%L+L)%L;const d=(P[i][0]-x)**2+(P[i][1]-y)**2;if(d<bd){bd=d;bi=i}}return bi}
function lateral(co,i,x,y){const p=co.pts[i],n=co.nor[i];return(x-p[0])*n[0]+(y-p[1])*n[1]}

/* Pocket Kart Grand Prix - race simulation (pure, deterministic for a seed + inputs, fixed 60 Hz steps) */
const DT=1/60,KR=4.5;
const KB=7.2; // 1.0.3 kart body radius for kart-vs-kart bumps (sprites are 18 px long, 14 px wide)
const HAZ_R=12; // 1.0.3 oil slick hit radius: slick is ~14x10 px, kart body reaches ~7-9 px from its centre
function newRace(o){const co=getCourse(o.course);const rnd=mulberry32(o.seed||1);const L=co.L;
 const w={co,rnd,mode:o.mode||'cup',laps:o.laps||LAPS,t:-3,karts:[],proj:[],haz:[],boxT:co.boxes.map(()=>0),ev:[],over:false,pfin:-1,endT:0,aiPace:o.aiPace||1,player:-1,ghost:null};
 const n=o.racers.length;
 o.racers.forEach((r,slot)=>{const back=16+Math.floor(slot/2)*20;const i0=(L-Math.round(back/co.step))%L;const lat=(slot%2?.42:-.42)*co.hw*(n===1?0:1);
  const p=co.pts[i0],nn=co.nor[i0],tg=co.tan[i0];const a=Math.atan2(tg[1],tg[0]);
  const st=kartStats(r.kart,r.up);
  const k={i:slot,kart:r.kart,paint:r.paint||'classic',hat:r.hat||'none',isP:!!r.isPlayer,st,x:p[0]+nn[0]*lat,y:p[1]+nn[1]*lat,a,mv:a,v:0,steer:0,
   drift:0,dch:0,dlv:-1,hop:0,boost:0,boostF:1,spin:0,spinDir:1,shield:0,item:-1,itemN:0,roll:0,magnet:0,padCd:0,
   idx:i0,prog:i0-L,maxLap:-1,lap:0,finished:false,ft:0,place:slot,lapStart:0,lapTimes:[],stuckT:0,stuckRef:i0-L,resp:0,wallT:0,wrong:0,wrongBack:0,autoTurn:0,autoT:0,edgeT:0,steerIn:0,off:false,
   skill:r.skill||1,ai:{lane:(rnd()-.5)*.6,laneT:rnd()*3,hold:0,noise:0,nT:0,q:[],dr:false},
   mts:0,pinks:0,hits:0,boxes:0,passes:0,bestLap:1e9,rec:[],recT:0};
  if(k.isP)w.player=slot;w.karts.push(k)});
 if(w.mode==='tt'){const k=w.karts[w.player];k.item=IT.turbo;k.itemN=3}
 if(o.freeItem!=null&&o.freeItem>=0&&w.player>=0){const k=w.karts[w.player];k.item=o.freeItem;k.itemN=1}
 w.turboStart=!!o.turboStart;return w}
function evt(w,t,k,o){w.ev.push(Object.assign({t,k},o||{}))}
function kartAhead(w,k){let best=null,bd=1e9;for(const o of w.karts){if(o===k||o.finished)continue;const d=o.prog-k.prog;if(d>0&&d<bd){bd=d;best=o}}return best?{k:best,d:bd*w.co.step}:null}
function kartBehind(w,k){let best=null,bd=1e9;for(const o of w.karts){if(o===k||o.finished)continue;const d=k.prog-o.prog;if(d>0&&d<bd){bd=d;best=o}}return best?{k:best,d:bd*w.co.step}:null}
function hitKart(w,k,by,kind){if(k.spin>0||k.finished)return;if(k.shield>0){k.shield=0;evt(w,'shieldpop',k.i);return}
 k.spin=.95;k.spinDir=w.rnd()<.5?-1:1;k.v*=.45;k.drift=0;k.dch=0;k.dlv=-1;k.boost=0;evt(w,'hit',k.i,{kind,by:by&&by!==k?by.i:-1});if(by&&by!==k)by.hits++}
function useItem(w,k){if(k.item<0||k.roll>0||k.spin>0)return;const id=ITEMS[k.item].id;const ca=Math.cos(k.a),sa=Math.sin(k.a);
 if(id==='bolt')w.proj.push({t:'bolt',x:k.x+ca*10,y:k.y+sa*10,vx:ca*235,vy:sa*235,life:4,owner:k.i,safe:.25,idx:k.idx,b:0});
 else if(id==='oil')w.haz.push({t:'oil',x:k.x-ca*13,y:k.y-sa*13,life:25,owner:k.i,safe:.5});
 else if(id==='turbo'){k.boost=Math.max(k.boost,1.35*k.st.turbo);k.boostF=1.07}
 else if(id==='shield')k.shield=10;
 else if(id==='duck'){const ah=kartAhead(w,k);w.proj.push({t:'duck',s:k.prog*w.co.step+10,lat:lateral(w.co,k.idx,k.x,k.y),x:k.x,y:k.y,life:9,owner:k.i,safe:.3,tgt:ah?ah.k.i:-1,a:k.a})}
 else if(id==='magnet')k.magnet=3.5;
 evt(w,'use',k.i,{item:id});k.itemN--;if(k.itemN<=0){k.item=-1;k.itemN=0}}
function posAtS(co,s){const L=co.L,f=((s/co.step)%L+L)%L,i=Math.floor(f),t=f-i,a=co.pts[i],b=co.pts[(i+1)%L];return{i,x:a[0]+(b[0]-a[0])*t,y:a[1]+(b[1]-a[1])*t}}
/* AI / bot driving. o.noise>0 = human-like bot (reaction delay + wobble) */
function aiInput(w,k,o){o=o||{};const co=w.co,L=co.L,ai=k.ai;const inp={steer:0,drift:false,brake:false,item:false};
 ai.laneT-=DT;if(ai.laneT<=0){ai.laneT=1.5+w.rnd()*2.5;ai.lane=(w.rnd()-.5)*.7}
 const la=Math.max(4,Math.round((16+k.v*.38)/co.step));const j=(k.idx+la)%L;const cv=co.curv[(k.idx+la+6)%L];
 let lane=ai.lane*co.hw-Math.sign(cv)*Math.min(1,Math.abs(cv)*80)*.35*co.hw;
 for(const h of w.haz){const dx=h.x-co.pts[j][0],dy=h.y-co.pts[j][1];if(dx*dx+dy*dy<900){const hl=lateral(co,j,h.x,h.y);lane=hl>0?hl-16:hl+16}}
 lane=clamp(lane,-co.hw*.8,co.hw*.8);
 const tx=co.pts[j][0]+co.nor[j][0]*lane,ty=co.pts[j][1]+co.nor[j][1]*lane;let d=angDiff(k.a,Math.atan2(ty-k.y,tx-k.x));
 if(o.noise){ai.nT-=DT;if(ai.nT<=0){ai.nT=.25+w.rnd()*.5;ai.noise=(w.rnd()-.5)*o.noise}d+=ai.noise*.25}
 inp.steer=clamp(d*2.6,-1,1);
 const c=co.cA[k.idx],tr=PHYS.turn*k.st.hand*co.theme.grip**.5;const vlim=c>0?tr/c*1.12:999;
 if(k.v>vlim&&!k.drift&&k.boost<=0)inp.brake=true;
 // drift on sustained bends, release when the road straightens
 const cs=co.curv[(k.idx+Math.round(20/co.step))%L];
 if(!k.drift){if(Math.abs(cs)>1/120&&c>1/120&&k.v>70&&!k.off&&Math.abs(d)>.12&&Math.sign(cs)===Math.sign(inp.steer)&&!o.noDrift)inp.drift=true}
 else{inp.drift=Math.abs(cs)>1/320&&Math.sign(cs)===k.drift&&Math.abs(d)<1.1}
 // items
 if(k.item>=0&&k.roll<=0){ai.hold+=DT;const id=ITEMS[k.item].id;const ah=kartAhead(w,k),bh=kartBehind(w,k);
  if((id==='bolt'||id==='duck')&&(ah&&ah.d<170&&Math.abs(d)<.3||ai.hold>7))inp.item=true;
  else if(id==='oil'&&(bh&&bh.d<110||ai.hold>7))inp.item=true;
  else if(id==='turbo'&&(c<1/200&&ai.hold>.6||ai.hold>5))inp.item=true;
  else if(id==='shield'&&ai.hold>1)inp.item=true;
  else if(id==='magnet'&&(ah&&ah.d<160||ai.hold>6))inp.item=true;
  if(inp.item)ai.hold=0}
 if(o.delay){ai.q.push(inp);if(ai.q.length>o.delay)return ai.q.shift();return{steer:0,drift:false,brake:false,item:false}}
 return inp}
function stepRace(w,pin,botOpts){const co=w.co,L=co.L,karts=w.karts;w.ev.length=0;w.t+=DT;
 if(w.t<0){for(const k of karts){k.v=0}return}
 if(w.t>=0&&w.t-DT<0){evt(w,'go',-1);if(w.turboStart&&w.player>=0){const k=w.karts[w.player];k.boost=1.6;k.boostF=1.05;evt(w,'turbo',k.i)}}
 const P=w.player>=0?karts[w.player]:null;
 for(const k of karts){
  let inp;if(k.isP&&!k.finished&&!botOpts)inp=pin||{steer:0,drift:false,brake:false,item:false};else inp=aiInput(w,k,k.isP?botOpts||{}:{});
  if(k.isP&&k.finished)inp=aiInput(w,k,{});
  if(inp.item)useItem(w,k);
  // pace: rivals scale to the cup and rubber-band toward the player
  let pace=1;if(!k.isP&&w.mode!=='tt'){pace=w.aiPace*k.skill;if(P&&!P.finished){const g=(P.prog-k.prog)*co.step;pace*=g>0?1+clamp(g/650,0,1)*.1:1-clamp(-g/650,0,1)*.1}}
  let top=PHYS.vmax*k.st.spd*pace;const lat=lateral(co,k.idx,k.x,k.y);k.off=Math.abs(lat)>co.hw;
  if(k.off)top*=k.boost>0?.85:PHYS.offF;
  if(k.boost>0){top*=PHYS.boost*k.boostF;k.boost-=DT;if(k.boost<=0)k.boostF=1}
  let ah=null;if(k.magnet>0){k.magnet-=DT;ah=kartAhead(w,k);top*=ah&&ah.d<170?1.17:1.05}
  if(k.shield>0)k.shield-=DT;if(k.padCd>0)k.padCd-=DT;if(k.hop>0)k.hop-=DT;
  if(k.roll>0){k.roll-=DT;if(k.roll<=0){k.item=rollItem(k.place,karts.length,k.st.luck,w.rnd);k.itemN=1;evt(w,'gotitem',k.i,{item:k.item})}}
  if(k.spin>0){k.spin-=DT;k.v=Math.max(0,k.v-k.v*2.2*DT);k.a+=k.spinDir*10*DT;if(k.spin<=0){const tg=co.tan[k.idx];k.a=k.mv=Math.atan2(tg[1],tg[0])}}
  else{
   const tgt=inp.brake?0:top;
   if(k.v<tgt)k.v=Math.min(tgt,k.v+(k.boost>0?PHYS.boostAcc:PHYS.acc*k.st.acc*(1-.55*k.v/(top+1)))*DT);
   else k.v=Math.max(tgt,k.v-(inp.brake?PHYS.brake:PHYS.coast+(k.off?110:0))*DT);
   const sf=clamp(.35+k.v/40,0,1)*(k.v>2?1:0),tr=PHYS.turn*k.st.hand*sf*(k.isP?1:1);let grip=PHYS.grip*co.theme.grip;
   let steer=clamp(inp.steer,-1,1);
   if(k.isP&&!botOpts){ // 1.0.2: digital (key/d-pad/screen-side) steer is a little gentler at race speed; analog stick/drag unchanged
    if(inp.dig)steer*=1-(1-ASSIST.digSpeed)*clamp((k.v-30)/80,0,1);
   }
   k.steer=steer;k.steerIn=clamp(inp.steer,-1,1);
   if(inp.drift&&!k.drift&&Math.abs(steer)>.25&&k.v>50){k.drift=Math.sign(steer);k.dch=0;k.dlv=-1;k.hop=.15;evt(w,'hop',k.i)}
   if(k.drift){
    if(!inp.drift||k.v<30){const lv=k.dlv;k.drift=0;if(lv>=0){k.boost=Math.max(k.boost,DRIFT_BOOST[lv]*k.st.turbo);k.boostF=1+lv*.03;k.mts++;if(lv===2)k.pinks++;evt(w,'mt',k.i,{lv})}k.dch=0;k.dlv=-1}
    else{const m=clamp(steer*k.drift,-1,1);k.a+=k.drift*(.62+.5*m)*tr*DT;grip=PHYS.driftGrip*(.8+.2*co.theme.grip);k.v=Math.max(0,k.v-k.v*.06*DT);
     k.dch+=DT*(.8+.6*Math.max(0,m));const nl=k.dch>=DRIFT_LV[2]?2:k.dch>=DRIFT_LV[1]?1:k.dch>=DRIFT_LV[0]?0:-1;if(nl!==k.dlv){k.dlv=nl;evt(w,'dlv',k.i,{lv:nl})}}}
   if(!k.drift)k.a+=steer*tr*DT;
   if(ah&&ah.d<170){const tgA=Math.atan2(ah.k.y-k.y,ah.k.x-k.x);k.a+=clamp(angDiff(k.a,tgA),-.5,.5)*1.2*DT}
   let sl=angDiff(k.mv,k.a);k.mv+=sl*Math.min(1,grip*DT);sl=angDiff(k.mv,k.a);if(Math.abs(sl)>.8)k.mv=k.a-Math.sign(sl)*.8}
  k.x+=Math.cos(k.mv)*k.v*DT;k.y+=Math.sin(k.mv)*k.v*DT}
 // kart vs kart bumps
 for(let a=0;a<karts.length;a++)for(let b=a+1;b<karts.length;b++){const A=karts[a],B=karts[b];const dx=B.x-A.x,dy=B.y-A.y,d2=dx*dx+dy*dy,md=KB*2; // 1.0.3: body-sized collision (was KR*2 = 9 px, far smaller than the 18x14 px kart sprites)
  if(d2<md*md&&d2>1e-6){const d=Math.sqrt(d2),nx=dx/d,ny=dy/d,ov=md-d,wa=A.st.wt,wb=B.st.wt,ta=wb/(wa+wb),tb=wa/(wa+wb);
   A.x-=nx*ov*ta;A.y-=ny*ov*ta;B.x+=nx*ov*tb;B.y+=ny*ov*tb;
   const rv=(Math.cos(B.mv)*B.v-Math.cos(A.mv)*A.v)*nx+(Math.sin(B.mv)*B.v-Math.sin(A.mv)*A.v)*ny;
   if(rv<-20){A.v*=1-.12*ta;B.v*=1-.12*tb;if(A.isP||B.isP)evt(w,'bump',A.isP?A.i:B.i)}}}
 // track walls, progress, laps, boxes, pads
 for(const k of karts){const i=nearestIdx(co,k.x,k.y,k.idx);let di=i-k.idx;if(di>L/2)di-=L;if(di<-L/2)di+=L;k.idx=i;k.prog+=di;
  const n=co.nor[i],p=co.pts[i];let lat=(k.x-p[0])*n[0]+(k.y-p[1])*n[1];const lim=co.hw+co.band-KR;
  if(Math.abs(lat)>lim){const sg=Math.sign(lat);k.x-=n[0]*(lat-sg*lim);k.y-=n[1]*(lat-sg*lim);
   let vx=Math.cos(k.mv)*k.v,vy=Math.sin(k.mv)*k.v;const vn=(vx*n[0]+vy*n[1])*sg;
   if(vn>0){vx-=n[0]*sg*vn*1.25;vy-=n[1]*sg*vn*1.25;const nv=Math.hypot(vx,vy);k.v=nv*(1-clamp(vn/k.v||0,0,1)*.35);k.mv=Math.atan2(vy,vx);
    if(vn>28&&k.wallT<=0){evt(w,'wall',k.i,{imp:vn});k.wallT=.3;if(vn>70&&k.drift){k.drift=0;k.dch=0;k.dlv=-1}}}
   const tg=co.tan[i],into=(Math.cos(k.a)*n[0]+Math.sin(k.a)*n[1])*sg;if(into>.15){const ta=Math.atan2(tg[1],tg[0]);const fwd=((k.isP&&!botOpts)||Math.cos(angDiff(k.a,ta))>=-.2)?ta:ta+Math.PI;k.a+=angDiff(k.a,fwd)*Math.min(1,3.5*DT);if(!k.drift)k.mv+=angDiff(k.mv,k.a)*Math.min(1,3*DT)}}
  if(k.wallT>0)k.wallT-=DT;
  // wrong way
  const tA=Math.atan2(co.tan[i][1],co.tan[i][0]);const fa=Math.cos(angDiff(k.a,tA));const fm=Math.cos(angDiff(k.mv,tA));
  k.wrong=(fa<-.3||fm<-.3)&&k.v>10?k.wrong+DT:0;
  if(k.isP){const back=fa<-.5||fm<-.5;k.wrongBack=back&&k.spin<=0&&!k.finished?k.wrongBack+DT:0}
  if(k.isP&&!botOpts&&k.spin<=0&&!k.finished)playerAssist(w,k);
  // laps
  const lapNow=Math.floor(k.prog/L);if(lapNow>k.maxLap){k.maxLap=lapNow;if(lapNow>=1&&!k.finished){const lt=w.t-k.lapStart;k.lapTimes.push(lt);k.lapStart=w.t;if(lt<k.bestLap)k.bestLap=lt;
    evt(w,'lap',k.i,{lap:lapNow,time:lt});if(lapNow>=w.laps){k.finished=true;k.ft=w.t;evt(w,'finish',k.i)}}k.lap=Math.max(0,Math.min(w.laps-1,lapNow))}
  // stuck guard: if a kart makes no progress for 3.5 s it is put back on the road
  if(k.spin<=0&&!k.finished){if(k.prog>k.stuckRef+3){k.stuckRef=k.prog;k.stuckT=0}else{k.stuckT+=DT;if(k.stuckT>3.5)respawn(w,k)}}
  if(k.finished&&k.prog>k.stuckRef+3){k.stuckRef=k.prog;k.stuckT=0}
  // item boxes
  if(w.mode!=='tt')co.boxes.forEach((b,bi)=>{if(w.boxT[bi]>0)return;const bp=co.pts[b.i],bn=co.nor[b.i];const bx=bp[0]+bn[0]*b.lat,by=bp[1]+bn[1]*b.lat;
   if((k.x-bx)**2+(k.y-by)**2<100){w.boxT[bi]=2.2;evt(w,'box',k.i,{x:bx,y:by});if(k.item<0&&k.roll<=0){k.roll=k.isP?1:.6;k.boxes++}}});
  // boost pads
  if(k.padCd<=0)for(const pd of co.pads){let dd=k.idx-pd.i;if(dd>L/2)dd-=L;if(dd<-L/2)dd+=L;if(dd>=-2&&dd<=3&&Math.abs(lateral(co,k.idx,k.x,k.y)-pd.lat)<11){k.boost=Math.max(k.boost,.75*k.st.turbo);k.padCd=.6;evt(w,'pad',k.i)}}
  // ghost recording for the player
  if(k.isP){k.recT+=DT;if(k.recT>=.1-1e-9){k.recT-=.1;k.rec.push([Math.round(k.x),Math.round(k.y),Math.round(((k.a%6.2832)+6.2832)%6.2832*20)])}}}
 for(let bi=0;bi<w.boxT.length;bi++)if(w.boxT[bi]>0)w.boxT[bi]-=DT;
 // projectiles
 for(let pi=w.proj.length-1;pi>=0;pi--){const p=w.proj[pi];p.life-=DT;p.safe-=DT;
  if(p.t==='bolt'){p.x+=p.vx*DT;p.y+=p.vy*DT;p.idx=nearestIdx(co,p.x,p.y,p.idx);{const tg=co.tan[p.idx],sp=Math.hypot(p.vx,p.vy),va=Math.atan2(p.vy,p.vx);let ta=Math.atan2(tg[1],tg[0]);if(Math.cos(angDiff(va,ta))<0)ta+=Math.PI;const na=va+clamp(angDiff(va,ta),-1.4*DT,1.4*DT);p.vx=Math.cos(na)*sp;p.vy=Math.sin(na)*sp}const n=co.nor[p.idx],q=co.pts[p.idx];const lat=(p.x-q[0])*n[0]+(p.y-q[1])*n[1],lim=co.hw+co.band-2;
   if(Math.abs(lat)>lim){const sg=Math.sign(lat);p.x-=n[0]*(lat-sg*lim);p.y-=n[1]*(lat-sg*lim);const vn=p.vx*n[0]+p.vy*n[1];p.vx-=2*vn*n[0];p.vy-=2*vn*n[1];p.b++;evt(w,'bounce',-1,{x:p.x,y:p.y});if(p.b>6)p.life=0}}
  else{const tg=p.tgt>=0?karts[p.tgt]:null;p.s+=215*DT;let want=0;if(tg&&!tg.finished){const gap=tg.prog*co.step-p.s;if(gap<90&&gap>-30)want=lateral(co,tg.idx,tg.x,tg.y)}
   p.lat+=clamp(want-p.lat,-130*DT,130*DT);const q=posAtS(co,p.s);const n=co.nor[q.i];const nx=q.x+n[0]*p.lat,ny=q.y+n[1]*p.lat;p.a=Math.atan2(ny-p.y,nx-p.x);p.x=nx;p.y=ny}
  for(const k of karts){if(k.finished||(k.i===p.owner&&p.safe>0))continue;if((k.x-p.x)**2+(k.y-p.y)**2<(KR+5)**2){hitKart(w,k,karts[p.owner],p.t);p.life=0;evt(w,'pophit',k.i,{x:p.x,y:p.y});break}}
  if(p.life<=0)w.proj.splice(pi,1)}
 for(let hi=w.haz.length-1;hi>=0;hi--){const h=w.haz[hi];h.life-=DT;h.safe-=DT;
  for(const k of karts){if(k.finished||(k.i===h.owner&&h.safe>0))continue;if((k.x-h.x)**2+(k.y-h.y)**2<HAZ_R*HAZ_R){hitKart(w,k,karts[h.owner],'oil');h.life=0;evt(w,'oilpop',k.i,{x:h.x,y:h.y});break} /* 1.0.3: hits any kart (AI included) whose body touches the slick */}
  if(h.life<=0)w.haz.splice(hi,1)}
 // places
 const prevP=P?P.place:0;const ord=karts.slice().sort((a,b)=>a.finished&&b.finished?a.ft-b.ft:a.finished?-1:b.finished?1:b.prog-a.prog);ord.forEach((k,r)=>k.place=r);
 if(P&&!P.finished&&w.t>2&&P.place<prevP){P.passes+=prevP-P.place;evt(w,'pass',P.i)}
 // race end: player finished (+3.5 s), or everyone finished, or time trial laps done
 if(P&&P.finished&&w.pfin<0){w.pfin=w.t;let close=false;for(const k of karts)if(k!==P&&(k.finished&&w.t-k.ft<.45||!k.finished&&(P.prog-k.prog)*co.step<26))close=true;if(close)evt(w,'photo',P.i)}
 if(!w.over&&(P?P.finished&&w.t-w.pfin>3.5||karts.every(k=>k.finished):karts.every(k=>k.finished))){w.over=true;finalizeRace(w)}}
/* ---- 1.0.2 steering help (player only; AI rivals are untouched) ----
   The camera is fixed (north-up) and the kart always drives forward, so a held Left/Right (key, d-pad, stick or screen side)
   keeps rotating the kart: in 1.0.1 about 0.6-0.8 s of full steer turned it more than 90 degrees off the track and the wall
   then kept it pointed backwards until the 3.5 s stuck respawn. Now:
   - speed-sensitive digital steering: full steer turns a little slower at race speed (analog stick/drag steer is unchanged)
   - steering assist: the player's nose stays inside a cone around the track direction (soft from 66 deg, hard limit 80 deg);
     past the soft edge the steering that pushes further out fades and the nose is eased back toward the track
   - auto turn-around: if the kart does end up backwards (for example after an item spin) for 0.6 s, it is swung round to the
     track direction by itself */
const ASSIST={soft:66*Math.PI/180,hard:80*Math.PI/180,pull:3.2,digSpeed:.8,autoT:.6,autoTurn:7.5,autoMax:8.5};
function trackAngle(co,i){const tg=co.tan[i];return Math.atan2(tg[1],tg[0])}
function playerAssist(w,k){const co=w.co,ta=trackAngle(co,k.idx);const dev=angDiff(ta,k.a),mdev=angDiff(ta,k.mv);
 // auto turn-around: backwards for autoT -> swing the kart round to the track direction
 if(k.autoTurn>0){const lim=ASSIST.autoTurn*DT;k.a+=clamp(dev,-lim,lim);k.mv+=angDiff(k.mv,k.a)*Math.min(1,10*DT);
  if(Math.abs(dev)<.12&&Math.abs(angDiff(ta,k.mv))<.3||k.autoT>ASSIST.autoMax){k.autoTurn=0;k.autoT=0;k.wrongBack=0;evt(w,'turned',k.i)}else k.autoT+=DT;return}
 if(k.wrongBack>=ASSIST.autoT){k.autoTurn=1;k.autoT=0;k.drift=0;k.dch=0;k.dlv=-1;evt(w,'turnaround',k.i);return}
 // "steering the wrong way": at the edge of the cone while still holding steer further away from the track
 const out=k.steerIn||0;let pushing=false;
 if(out*dev>.3){if(k.holdOutT==null)k.holdOutT=0;k.holdOutT+=DT;k.holdOutDev0=k.holdOutT<=DT?dev:k.holdOutDev0;
  // holding steer away from the track for 0.5 s with the nose well off the track (45 deg+), and it stopped turning further (the assist holds it)
  if(k.holdOutT>.5&&Math.abs(dev)>45*Math.PI/180&&Math.abs(dev)<Math.abs(k.holdOutDev0)+6*Math.PI/180)pushing=true;
  if(k.holdOutT>.5)k.holdOutDev0=dev}else k.holdOutT=0;
 k.edgeT=pushing?k.edgeT+DT:Math.max(0,k.edgeT-DT*3);
 // steering cone on the nose
 const ad=Math.abs(dev);
 if(ad>ASSIST.soft){const f=clamp((ad-ASSIST.soft)/(ASSIST.hard-ASSIST.soft),0,1);
  k.a-=Math.sign(dev)*(ad-ASSIST.soft)*Math.min(1,ASSIST.pull*f*DT+(f>=1?.35:0))}
 const d2=angDiff(ta,k.a);if(Math.abs(d2)>ASSIST.hard)k.a-=d2-Math.sign(d2)*ASSIST.hard;
 // travel direction: never let the kart slide backwards along the track (wall bounces)
 const md=angDiff(ta,k.mv);if(Math.abs(md)>ASSIST.hard&&k.v>1)k.mv-=md-Math.sign(md)*ASSIST.hard}
function respawn(w,k){const co=w.co,i=(k.idx+2)%co.L,p=co.pts[i],tg=co.tan[i];k.x=p[0];k.y=p[1];k.a=k.mv=Math.atan2(tg[1],tg[0]);k.v=20;k.drift=0;k.dch=0;k.dlv=-1;k.idx=i;k.stuckT=0;k.stuckRef=k.prog;k.resp++;evt(w,'respawn',k.i)}
function finalizeRace(w){const co=w.co;for(const k of w.karts)if(!k.finished){const rem=(w.laps*co.L-k.prog)*co.step;k.est=w.t+rem/Math.max(60,PHYS.vmax*.9)}
 const ord=w.karts.slice().sort((a,b)=>(a.finished?a.ft:a.est)-(b.finished?b.ft:b.est));ord.forEach((k,r)=>k.place=r);w.order=ord.map(k=>k.i)}

/* Pocket Kart Grand Prix - runtime chiptune (one loop per cup + menu) + SFX. DSP is pure JS (Float32 buffers, also exported to WAV by node tools);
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
 menu:{name:'Pit Lane Shuffle',bpm:116,root:60,scale:SCALES.major,progs:[[0,5,3,4],[0,3,4,0],[5,3,0,4],[0,5,3,4]],swing:.18,duty:.25,drum:3,seed:7101,padWave:'tri',padV:.06,arpWave:'pulse',arpV:.04,leadV:.14,vib:.014,bassSet:[5,4,5],bassV:.21,echo:.2,echoG:.2},
 backyard:{name:'Backyard Dash',bpm:132,root:62,scale:SCALES.major,progs:[[0,4,5,3],[0,3,4,4],[5,3,0,4],[0,4,3,4]],swing:.08,duty:.25,drum:1,seed:7202,bassSet:[0,5,2],bassV:.22,leadV:.14,vib:.01,arpV:.04},
 neon:{name:'Neon Nightrun',bpm:140,root:57,scale:SCALES.minor,progs:[[0,5,6,4],[0,3,6,4],[5,6,0,4],[0,5,3,6]],duty:.125,drum:1,seed:7303,leadWave:'saw',leadV:.1,vib:.012,bassSet:[2,0,2],bassV:.24,arpV:.05,arpOct:24,echo:.21,echoG:.3,padWave:'saw',padV:.035},
 desert:{name:'Canyon Cruise',bpm:124,root:55,scale:SCALES.mixo,progs:[[0,6,3,0],[0,3,6,4],[3,3,0,4],[0,6,3,4]],swing:.22,duty:.5,drum:3,seed:7404,bassSet:[4,6,4],bassV:.23,leadV:.13,vib:.02,arpV:.035,arpWave:'tri',echo:.28,echoG:.22},
 moon:{name:'Low Gravity GP',bpm:120,root:64,scale:SCALES.lydian,progs:[[0,1,4,0],[0,5,1,4],[3,1,0,4],[0,1,5,4]],duty:.25,drum:2,seed:7505,leadWave:'tri',leadV:.16,vib:.025,echo:.32,echoG:.4,padV:.07,padWave:'sin',padUp:12,arpV:.05,arpOct:24,bassSet:[1,3,1]}};
for(const k in MUS){MUS[k].plan=planFor(k);MUS[k].bars=36}
function renderTrack(name){const sp=MUS[name];const g=composeGen(sp,sp.seed);let r;do{r=g.next()}while(!r.done);return r.value}
function trackSeconds(name){const sp=MUS[name];return sp.bars*4*60/sp.bpm}

/* ---------- sound effects ---------- */
const SFXD={
 click:(b)=>{vb(b,0,.04,660,.3,'pulse',{duty:.5,r:.01})},
 back:(b)=>{vb(b,0,.05,420,.3,'pulse',{duty:.5,r:.015})},
 buy:(b)=>{nz(b,0,.06,.3,{hp:1,dec:.02});[523,659,784,1047].forEach((f,i)=>vb(b,.03+i*.07,.14,f,.3,'pulse',{duty:.25,r:.08}));vb(b,.33,.4,2093,.2,'sin',{r:.3,sus:.2,dec:.1})},
 nope:(b)=>{vb(b,0,.07,120,.45,'pulse',{duty:.5,r:.01});vb(b,.1,.1,95,.45,'pulse',{duty:.5,r:.02})},
 pause:(b)=>{vb(b,0,.08,500,.3,'pulse',{duty:.5,f1:350,r:.02})},
 coin:(b)=>{vb(b,0,.06,1318,.28,'pulse',{duty:.25,r:.02});vb(b,.06,.22,1760,.28,'pulse',{duty:.25,r:.14,sus:.4,dec:.1})},
 star:(b)=>{[659,784,988,1319,1568].forEach((f,i)=>vb(b,i*.09,.2,f,.3,'pulse',{duty:.125,r:.1,sus:.5,dec:.15}))},
 count:(b)=>{vb(b,0,.22,440,.4,'pulse',{duty:.5,r:.06})},
 go:(b)=>{vb(b,0,.5,880,.4,'pulse',{duty:.5,r:.2,sus:.6,dec:.2});vb(b,0,.5,1320,.15,'pulse',{duty:.25,r:.2})},
 hop:(b)=>{vb(b,0,.08,300,.3,'pulse',{duty:.5,f1:620,r:.02})},
 skid:(b)=>{nz(b,0,.35,.32,{dec:.2,hp:1});nz(b,0,.35,.2,{dec:.2,lp:.3,seed:7})},
 spark1:(b)=>{vb(b,0,.12,1200,.25,'pulse',{duty:.125,f1:1600,r:.04})},
 spark2:(b)=>{vb(b,0,.07,1400,.25,'pulse',{duty:.125,r:.02});vb(b,.07,.12,1900,.25,'pulse',{duty:.125,r:.05})},
 spark3:(b)=>{[1600,2100,2700].forEach((f,i)=>vb(b,i*.05,.1,f,.25,'pulse',{duty:.125,r:.04}))},
 mt:(b)=>{nz(b,0,.5,.45,{dec:.25,lp:.4,sweep:.4});vb(b,0,.45,180,.3,'saw',{f1:520,r:.15})},
 pad:(b)=>{vb(b,0,.35,330,.28,'pulse',{duty:.25,f1:1320,r:.1});nz(b,0,.3,.25,{dec:.15,hp:1})},
 box:(b)=>{nz(b,0,.08,.3,{hp:1,dec:.03});[784,988,1175].forEach((f,i)=>vb(b,.02+i*.05,.08,f,.25,'pulse',{duty:.25,r:.04}))},
 roll:(b)=>{vb(b,0,.03,1500,.18,'pulse',{duty:.25,r:.01})},
 gotitem:(b)=>{vb(b,0,.08,988,.3,'pulse',{duty:.25,r:.03});vb(b,.08,.18,1319,.3,'pulse',{duty:.25,r:.1})},
 bolt:(b)=>{vb(b,0,.25,1800,.3,'saw',{f1:300,r:.05});nz(b,0,.1,.25,{hp:1,dec:.04})},
 bounce:(b)=>{vb(b,0,.08,900,.22,'pulse',{duty:.25,f1:1400,r:.03})},
 oil:(b)=>{nz(b,0,.3,.35,{dec:.12,lp:.2});vb(b,0,.2,160,.3,'sin',{f1:70,r:.08})},
 turbo:(b)=>{nz(b,0,.8,.5,{dec:.4,lp:.5,sweep:.3});vb(b,0,.7,120,.32,'saw',{f1:700,r:.2});vb(b,.1,.6,240,.12,'pulse',{duty:.25,f1:1000,r:.2})},
 shield:(b)=>{[523,784,1047,1568].forEach((f,i)=>vb(b,i*.05,.3,f,.18,'sin',{r:.2,vib:.03,vibf:9}))},
 shieldpop:(b)=>{nz(b,0,.2,.4,{dec:.06,hp:1});vb(b,0,.2,1500,.25,'sin',{f1:400,r:.05})},
 duck:(b)=>{vb(b,0,.09,700,.35,'saw',{f1:480,r:.03,fm:.3,fmf:40});vb(b,.11,.12,640,.35,'saw',{f1:420,r:.04,fm:.3,fmf:40})},
 magnet:(b)=>{vb(b,0,.6,220,.25,'pulse',{duty:.5,vib:.08,vibf:14,r:.2});vb(b,0,.6,330,.12,'sin',{vib:.08,vibf:14,r:.2})},
 hit:(b)=>{nz(b,0,.25,.6,{dec:.08,lp:.6});kick(b,0,.6);[900,700,520,400].forEach((f,i)=>vb(b,.05+i*.08,.08,f,.22,'pulse',{duty:.5,r:.02}))},
 bump:(b)=>{kick(b,0,.5);nz(b,0,.08,.3,{dec:.03,lp:.5})},
 wall:(b)=>{nz(b,0,.2,.5,{dec:.06,lp:.3});kick(b,0,.6)},
 lap:(b)=>{[784,988,1175,1568].forEach((f,i)=>vb(b,i*.07,.12,f,.28,'pulse',{duty:.25,r:.06}))},
 finallap:(b)=>{const n=[659,784,988,1319,988,1319];n.forEach((f,i)=>vb(b,i*.1,.12,f,.3,'pulse',{duty:.25,r:.06}));vb(b,.6,.5,1568,.25,'pulse',{duty:.25,r:.3})},
 finish:(b)=>{const n=[523,659,784,1047,784,1047,1319];const t=[0,.11,.22,.33,.5,.61,.75];n.forEach((f,i)=>{vb(b,t[i],i===6?.5:.14,f,.3,'pulse',{duty:.25,r:.08});vb(b,t[i],i===6?.5:.14,f/2,.2,'tri',{r:.08})})},
 lose:(b)=>{[392,370,349,330].forEach((f,i)=>vb(b,i*.22,i===3?.6:.2,f,.3,'pulse',{duty:.5,r:.08,vib:i===3?.02:0,vibf:6}))},
 fanfare:(b)=>{const n=[523,659,784,1047,0,784,1047,1319];const t=[0,.12,.24,.36,.5,.6,.72,.86];n.forEach((f,i)=>{if(!f)return;vb(b,t[i],i===7?.6:.12,f,.28,'pulse',{duty:.25,r:.08,vib:i===7?.02:0});vb(b,t[i],i===7?.6:.12,f/2,.18,'tri',{r:.08})})},
 photo:(b)=>{nz(b,0,.05,.5,{hp:1,dec:.02});nz(b,.09,.06,.4,{hp:1,dec:.02,seed:3});vb(b,.2,.5,1760,.15,'sin',{r:.3})},
 wrong:(b)=>{vb(b,0,.15,330,.3,'pulse',{duty:.5,r:.02});vb(b,.2,.15,262,.3,'pulse',{duty:.5,r:.02})},
 respawn:(b)=>{[523,784,1047].forEach((f,i)=>vb(b,i*.06,.12,f,.24,'tri',{r:.06}))},
 pass:(b)=>{vb(b,0,.06,1047,.18,'pulse',{duty:.25,r:.02});vb(b,.05,.08,1319,.18,'pulse',{duty:.25,r:.03})},
 jingle:(b)=>{[659,659,784,988,988,1319].forEach((f,i)=>vb(b,i*.09,.12,f,.3,'pulse',{duty:.25,r:.06}))},
 unlock:(b)=>{[523,659,784,1047,1319,1568].forEach((f,i)=>vb(b,i*.06,.16,f,.26,'pulse',{duty:.125,r:.08}))}};
const SFX_LEN={click:.2,back:.2,buy:.9,nope:.4,pause:.2,coin:.4,star:.9,count:.35,go:.8,hop:.15,skid:.4,spark1:.2,spark2:.25,spark3:.3,mt:.7,pad:.5,box:.3,roll:.06,gotitem:.35,bolt:.35,bounce:.15,oil:.4,turbo:1,shield:.6,shieldpop:.3,duck:.3,magnet:.85,hit:.6,bump:.3,wall:.35,lap:.5,finallap:1.2,finish:1.4,lose:1.2,fanfare:1.6,photo:.8,wrong:.4,respawn:.35,pass:.2,jingle:.8,unlock:.8};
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
const vibrate=ms=>{try{if(!SAVE.settings.vib)return;if(typeof runHaptic==='function'&&runHaptic(ms))return;if(navigator.vibrate)navigator.vibrate(ms)}catch(e){}};


/* Pocket Kart Grand Prix - rendering: course prerender (crisp pixel masks), kart sprites (32 headings), portraits, items, HUD bits */
const hh=(x,y,s)=>{let h=Math.imul(x*374761393+y*668265263+(s||0)*2147483647,1274126177);h=(h^(h>>>13))>>>0;return h};
const mkCanvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const rgb=c=>{const p=parseInt(c.slice(1),16);return[p>>16&255,p>>8&255,p&255]};
function strokeMask(co,width,dash,off){const c=mkCanvas(co.w,co.h),g=c.getContext('2d');g.lineJoin='round';g.lineCap='round';g.lineWidth=width;g.strokeStyle='#fff';
 if(dash){g.setLineDash(dash);g.lineDashOffset=off||0}g.beginPath();const P=co.pts;g.moveTo(P[0][0],P[0][1]);for(let i=1;i<=P.length;i++){const p=P[i%P.length];g.lineTo(p[0],p[1])}g.closePath();g.stroke();
 const d=g.getImageData(0,0,co.w,co.h).data,m=new Uint8Array(co.w*co.h);for(let i=0;i<m.length;i++)m[i]=d[i*4+3]>=128?1:0;return m}
const courseCache={},patCache={};
function bgPattern(th){if(patCache[th.id])return patCache[th.id];const c=mkCanvas(32,32),g=c.getContext('2d');g.fillStyle=th.bg;g.fillRect(0,0,32,32);g.fillStyle=th.bg2;g.fillRect(16,0,16,16);g.fillRect(0,16,16,16);return patCache[th.id]=cx.createPattern(c,'repeat')}
function courseImage(co){if(courseCache[co.id])return courseCache[co.id];const th=co.theme,Wd=co.w,Hd=co.h;
 const cv2=mkCanvas(Wd,Hd),g=cv2.getContext('2d');const img=g.createImageData(Wd,Hd),D=img.data;
 const mWall=strokeMask(co,2*(co.hw+co.band+co.wallt)),mOff=strokeMask(co,2*(co.hw+co.band)),mCurb=strokeMask(co,2*co.hw+6),mRoad=strokeMask(co,2*co.hw),mDash=strokeMask(co,2*co.hw+6,[8,8]),mShade=strokeMask(co,2*(co.hw+co.band)+4);
 const C=k=>rgb(th[k]);const cBg=C('bg'),cBg2=C('bg2'),cOff=C('off'),cOff2=C('off2'),cWall=C('wall'),cWall2=C('wall2'),cRoad=C('road'),cRoad2=C('road2'),cE=C('edge'),cE2=C('edge2');
 for(let y=0;y<Hd;y++)for(let x=0;x<Wd;x++){const i=y*Wd+x,h=hh(x,y,co.id);let c;
  if(mRoad[i])c=(h%9===0)?cRoad2:cRoad;else if(mCurb[i])c=mDash[i]?cE2:cE;else if(mOff[i])c=(h%5===0)?cOff2:cOff;
  else if(mWall[i])c=mShade[i]?cWall2:((((x>>2)+(y>>2))&1)?cWall:cWall2);else c=(((x>>4)+(y>>4))&1)?cBg2:cBg;
  if(!mWall[i]&&!mRoad[i]&&h%23===0)c=[c[0]*.9,c[1]*.9,c[2]*.9];
  D[i*4]=c[0];D[i*4+1]=c[1];D[i*4+2]=c[2];D[i*4+3]=255}
 // boost pads: crisp chevrons written straight into the pixels
 for(const pd of co.pads){const p=co.pts[pd.i],nn=co.nor[pd.i],tg=co.tan[pd.i];const px=p[0]+nn[0]*pd.lat,py=p[1]+nn[1]*pd.lat;
  for(let y=Math.floor(py-13);y<=py+13;y++)for(let x=Math.floor(px-13);x<=px+13;x++){if(x<0||y<0||x>=Wd||y>=Hd)continue;const dx=x+.5-px,dy=y+.5-py,u=dx*tg[0]+dy*tg[1],v=dx*nn[0]+dy*nn[1];
   if(Math.abs(u)>9.5||Math.abs(v)>8.5)continue;let c;if(Math.abs(u)>8.5||Math.abs(v)>7.5)c=[43,27,47];else{const q=((u-Math.abs(v)*.9)%7+7)%7;c=q<3?[255,240,120]:[255,122,42]}
   const i=(y*Wd+x)*4;D[i]=c[0];D[i+1]=c[1];D[i+2]=c[2]}}
 g.putImageData(img,0,0);
 // props outside the walls
 const r=mulberry32(hashStr('props'+co.id));const far=co.hw+co.band+co.wallt+12;
 const okAt=(x,y,m)=>{for(let i=0;i<co.L;i+=2){const p=co.pts[i];if((p[0]-x)**2+(p[1]-y)**2<(far+m)**2)return false}return true};
 const n=Math.round(Wd*Hd/5200);for(let t=0;t<n;t++){const x=Math.round(r()*Wd),y=Math.round(r()*Hd),k=r();if(!okAt(x,y,10))continue;drawProp(g,th.id,x,y,k)}
 // start/finish checker
 const p0=co.pts[0],n0=co.nor[0],t0=co.tan[0];for(let l=-co.hw;l<co.hw;l+=3)for(let a=0;a<2;a++){const x=p0[0]+n0[0]*l+t0[0]*(a*3-3),y=p0[1]+n0[1]*l+t0[1]*(a*3-3);g.fillStyle=((Math.floor((l+co.hw)/3)+a)&1)?'#ffffff':'#1a1a24';g.fillRect(Math.round(x)-1,Math.round(y)-1,3,3)}
 // centre dashes
 g.fillStyle=th.line;g.globalAlpha=.35;for(let i=0;i<co.L;i+=6){const p=co.pts[i];g.fillRect(Math.round(p[0])-1,Math.round(p[1])-1,2,2)}g.globalAlpha=1;
 courseCache[co.id]=cv2;return cv2}
function drawProp(g,th,x,y,k){const F=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};
 if(th==='backyard'){if(k<.45){F('#2b6a2a',-7,-7,14,14);F('#3e9a3a',-6,-8,12,13);F('#5cc04a',-4,-7,6,5);F('#7ae06a',-3,-6,2,2)}
  else if(k<.7){for(let i=0;i<5;i++){const c=['#ff5a7a','#ffd23c','#ffffff','#c06aff'][(i+Math.floor(k*40))%4];F(c,(i*5)%11-5,(i*7)%9-4,3,3);F('#ffd23c',(i*5)%11-4,(i*7)%9-3,1,1)}}
  else if(k<.85){F('#7a5a3a',-8,-6,16,12);F('#a8803a',-7,-5,14,10);F('#c8a060',-6,-4,5,3)}else{F('#2b1b2f',-3,-5,7,9);F('#ee5a4a',-2,-6,5,4);F('#4ab8ff',-2,-2,5,5);F('#f2c29a',-1,-3,3,2)}}
 else if(th==='neon'){if(k<.6){const w_=14+Math.floor(k*30)%10,h_=14+Math.floor(k*70)%14;F('#0a0818',-w_/2+2,-h_/2+2,w_,h_);F('#2a2450',-w_/2,-h_/2,w_,h_);for(let a=-w_/2+2;a<w_/2-2;a+=4)for(let b=-h_/2+2;b<h_/2-2;b+=4)if(hh(a+x,b+y,3)%3)F(hh(a,b,x)%2?'#ffd23c':'#3ee0e0',a,b,2,2)}
  else{F('#ff5ad0',-6,-1,12,2);F('#3ee0e0',-1,-6,2,12)}}
 else if(th==='desert'){if(k<.45){F('#2b8f3a',-1,-7,3,14);F('#2b8f3a',-5,-3,2,6);F('#2b8f3a',4,-5,2,6);F('#2b8f3a',-4,1,4,2);F('#2b8f3a',2,-1,3,2);F('#4fd05a',0,-6,1,11)}
  else if(k<.8){F('#7a3618',-6,-4,13,9);F('#a8502a',-5,-5,11,8);F('#c8703a',-4,-5,5,3)}else{F('#c8a070',-4,-4,8,8);F('#a88050',-3,-3,6,6);F('#c8a070',-2,-2,4,4)}}
 else{if(k<.55){const s=4+Math.floor(k*20)%6;g.fillStyle='#181c30';g.beginPath();g.arc(x,y,s+2,0,7);g.fill();g.fillStyle='#2e3450';g.beginPath();g.arc(x+1,y+1,s,0,7);g.fill()}
  else if(k<.8){for(let i=0;i<3;i++)F('#ffffff',(i*7)%13-6,(i*5)%11-5,1,1);F('#fff6a0',3,3,1,1)}else{F('#c8d4e8',-6,-3,12,6);F('#a8d0ff',-4,-6,8,4);F('#3ee0e0',-1,-8,2,3);F('#7a86a8',-6,2,12,1)}}}

/* ---------- kart sprites: base drawn facing +x on a 22x22 grid, rotated by nearest sampling into 32 headings ---------- */
const KS=22,NDIR=32;const spriteCache={};
function paintCols(kid,paint){const k=KARTS[KI[kid]];const p=PAINTS.find(q=>q.id===paint)||PAINTS[0];return p.body?{body:p.body,trim:p.trim}:{body:k.body,trim:k.trim}}
function baseKart(kid,paint,hat){const c=mkCanvas(KS,KS),g=c.getContext('2d');const k=KARTS[KI[kid]];const pc=paintCols(kid,paint);
 const F=(col,x,y,w,h)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};const bodyAt=(x,y)=>pc.body==='rainbow'?['#ee5a4a','#ffb13c','#ffd23c','#4fd05a','#4a8fe8','#c06aff'][(x+y)%6]:pc.body;
 // wheels
 F('#1a1a24',4,4,5,3);F('#1a1a24',4,15,5,3);F('#1a1a24',14,5,4,2);F('#1a1a24',14,15,4,2);F('#4a4a5a',5,4,3,1);F('#4a4a5a',5,17,3,1);
 // body outline + fill
 F(OUT,3,6,16,10);F(OUT,18,8,2,6);for(let y=7;y<15;y++)for(let x=4;x<18;x++)F(bodyAt(x,y),x,y,1,1);F(bodyAt(18,9),18,9,1,4);
 F(pc.trim,15,8,3,6);F(pc.trim,4,10,13,2);F(mix(pc.body==='rainbow'?'#ffffff':pc.body,'#000000',.3),4,14,14,1);
 F('#2b2b3a',2,8,2,6);F('#ff7a2a',2,9,1,1);F('#ff7a2a',2,12,1,1); // exhaust/bumper
 // driver head (top view) at x 7..12
 const hx=9,hy=11;const head=(col)=>{F(OUT,hx-3,hy-3,7,6);F(col,hx-2,hy-2,5,4);F(col,hx-3,hy-2,1,4);F(col,hx+3,hy-2,1,4)};
 if(kid==='robot'){F(OUT,hx-3,hy-3,7,6);F(k.skin,hx-2,hy-2,5,4);F(k.hair,hx+2,hy-1,1,2);F('#ffd23c',hx,hy-4,1,2)}
 else if(kid==='cat'){head(k.hair);F(k.hair,hx-1,hy-4,2,1);F(k.hair,hx-1,hy+3,2,1);F('#ffd8b0',hx+2,hy-1,1,2)}
 else if(kid==='dino'){head(k.skin);F('#ffd23c',hx-3,hy-1,1,1);F('#ffd23c',hx-4,hy,1,1);F(k.skin,hx+3,hy-1,2,2)}
 else if(kid==='alien'){head(k.skin);F(k.skin,hx,hy-5,1,2);F(k.skin,hx,hy+3,1,2);F('#ff5ad0',hx,hy-6,1,1);F('#ff5ad0',hx,hy+5,1,1)}
 else if(kid==='granny'){head(k.hair);F('#c8c8d8',hx-4,hy-1,2,2)}
 else if(kid==='ninja'){head(k.hair);F(k.trim,hx-2,hy-2,1,4);F(k.trim,hx-5,hy-2,2,1);F(k.trim,hx-5,hy+1,2,1)}
 else if(kid==='chef'){F(OUT,hx-4,hy-4,8,8);F('#ffffff',hx-3,hy-3,6,6);F('#e8e8f0',hx-2,hy-2,4,4)}
 else{head(k.hair);F('#ee5a4a',hx-2,hy-2,4,4);F('#ee5a4a',hx+2,hy-1,2,2)} // dad: red cap with brim forward
 // hats (top view) override
 if(hat&&hat!=='none'){const H_=hat;
  if(H_==='cap'){F('#4a8fe8',hx-2,hy-2,4,4);F('#4a8fe8',hx+2,hy-1,2,2)}
  else if(H_==='prop'){F('#ffd23c',hx-1,hy-1,2,2);F('#ee5a4a',hx-4,hy,8,1);F('#4a8fe8',hx,hy-4,1,8)}
  else if(H_==='cowboy'){F(OUT,hx-4,hy-4,8,8);F('#a8703a',hx-3,hy-3,6,6);F('#7a4c26',hx-1,hy-1,3,2)}
  else if(H_==='party'){F('#ee6ac0',hx-2,hy-2,4,4);F('#ffd23c',hx-1,hy-1,2,2);F('#fff',hx,hy-1,1,1)}
  else if(H_==='viking'){F('#a8b0c8',hx-2,hy-2,4,4);F('#fff6e8',hx-1,hy-4,2,2);F('#fff6e8',hx-1,hy+2,2,2)}
  else if(H_==='crown'){F('#ffd23c',hx-2,hy-2,4,4);F('#ff3a5a',hx,hy-1,1,1);F('#c9921f',hx-2,hy-2,4,1)}}
 return c}
function kartSprite(kid,paint,hat,dir){const key=kid+'|'+paint+'|'+hat;let arr=spriteCache[key];if(!arr){arr=spriteCache[key]=[];arr.base=baseKart(kid,paint,hat);arr.bd=arr.base.getContext('2d').getImageData(0,0,KS,KS).data}
 if(arr[dir])return arr[dir];const c=mkCanvas(KS,KS),g=c.getContext('2d'),img=g.createImageData(KS,KS),D=img.data,S=arr.bd;const a=dir/NDIR*6.2832,ca=Math.cos(a),sa=Math.sin(a),m=KS/2;
 for(let y=0;y<KS;y++)for(let x=0;x<KS;x++){const dx=x+.5-m,dy=y+.5-m;const sx=Math.floor(dx*ca+dy*sa+m),sy=Math.floor(-dx*sa+dy*ca+m);if(sx<0||sy<0||sx>=KS||sy>=KS)continue;const si=(sy*KS+sx)*4,di=(y*KS+x)*4;
  if(S[si+3]>0){D[di]=S[si];D[di+1]=S[si+1];D[di+2]=S[si+2];D[di+3]=255}}
 g.putImageData(img,0,0);arr[dir]=c;return c}
const dirOf=a=>((Math.round(a/6.2832*NDIR)%NDIR)+NDIR)%NDIR;

/* ---------- front portraits (menus), s = pixel scale ---------- */
function portrait(kid,x,y,s,paint,hat){s=s||2;const k=KARTS[KI[kid]];const pc=paintCols(kid,paint||'classic');const P=(c,a,b,w,h)=>R(x+a*s,y+b*s,w*s,h*s,c);
 // kart front
 const body=pc.body==='rainbow'?'#ee5a4a':pc.body;P(OUT,1,17,22,8);P(body,2,18,20,6);P(pc.trim,2,20,20,2);P('#1a1a24',0,21,4,5);P('#1a1a24',20,21,4,5);P('#ffd23c',4,19,3,2);P('#ffd23c',17,19,3,2);
 if(pc.body==='rainbow')['#ee5a4a','#ffb13c','#ffd23c','#4fd05a','#4a8fe8','#c06aff'].forEach((c,i)=>P(c,2+i*3,18,3,2));
 // head
 const face=(sk)=>{P(OUT,6,5,12,12);P(sk,7,6,10,10)};const eyes=(c)=>{P(c||'#1a1a24',9,10,2,2);P(c||'#1a1a24',13,10,2,2);P('#fff',9,10,1,1);P('#fff',13,10,1,1)};
 if(kid==='dad'){face(k.skin);eyes();P(k.hair,7,13,10,3);P(k.skin,9,13,6,1);P('#c8584a',10,14,4,1);P(OUT,6,3,12,4);P('#ee5a4a',7,3,10,3);P('#ee5a4a',13,6,7,1);P('#fff',10,4,3,1)}
 else if(kid==='robot'){P(OUT,6,5,12,12);P(k.skin,7,6,10,10);P('#2a3560',8,9,8,3);P(k.trim,9,10,2,1);P(k.trim,13,10,2,1);P('#7a86a8',9,14,6,1);P(OUT,11,2,2,3);P('#ffd23c',11,1,2,2)}
 else if(kid==='cat'){face(k.skin);P(OUT,6,3,4,4);P(OUT,14,3,4,4);P(k.skin,7,4,2,3);P(k.skin,15,4,2,3);P('#ffd8b0',7,12,10,4);eyes('#2b8f3a');P('#ee6ac0',11,12,2,1);P(OUT,5,13,3,1);P(OUT,16,13,3,1)}
 else if(kid==='dino'){P(OUT,5,4,14,13);P(k.skin,6,5,12,11);eyes();P('#2b8f3a',6,13,12,1);P('#fff',8,14,1,1);P('#fff',15,14,1,1);P('#ffd23c',8,3,2,2);P('#ffd23c',11,2,2,3);P('#ffd23c',14,3,2,2)}
 else if(kid==='alien'){P(OUT,5,6,14,11);P(k.skin,6,7,12,9);P('#1a1a24',8,9,3,3);P('#1a1a24',13,9,3,3);P('#fff',8,9,1,1);P('#fff',13,9,1,1);P(OUT,8,2,1,5);P(OUT,15,2,1,5);P('#ff5ad0',7,1,3,2);P('#ff5ad0',14,1,3,2);P('#2b8f3a',10,14,4,1)}
 else if(kid==='granny'){face(k.skin);P(k.hair,6,4,12,4);P(k.hair,9,1,6,4);P(OUT,8,9,8,1);P('#a8d0ff',8,10,3,2);P('#a8d0ff',13,10,3,2);P(OUT,11,10,2,1);P('#c8584a',10,14,4,1);P('#ee6ac0',6,13,2,1);P('#ee6ac0',16,13,2,1)}
 else if(kid==='ninja'){P(OUT,6,5,12,12);P(k.hair,7,6,10,10);P(k.skin,8,9,8,3);eyes();P(k.trim,7,7,10,2);P(k.trim,17,8,3,1);P(k.trim,18,9,2,1)}
 else if(kid==='chef'){face(k.skin);eyes();P(k.hair,8,13,3,1);P(k.hair,13,13,3,1);P('#c8584a',11,14,2,1);P(OUT,5,0,14,7);P('#fff',6,1,12,5);P('#fff',5,5,14,2);P('#e8e8f0',8,2,3,2)}
 if(hat&&hat!=='none')drawHatFront(hat,x+12*s,y+5*s,s)}
function drawHatFront(id,cxp,top,s){const P=(c,a,b,w,h)=>R(cxp+a*s,top+b*s,w*s,h*s,c);
 if(id==='cap'){P(OUT,-6,-3,12,4);P('#4a8fe8',-5,-3,10,3);P('#4a8fe8',0,0,7,1)}
 else if(id==='prop'){P('#ee5a4a',-4,-3,8,3);P('#4a8fe8',-1,-3,2,3);P(OUT,0,-5,1,2);P('#ffd23c',-5,-6,11,1)}
 else if(id==='cowboy'){P(OUT,-9,-2,18,2);P('#a8703a',-8,-2,16,1);P('#a8703a',-5,-6,10,4);P('#7a4c26',-5,-3,10,1)}
 else if(id==='party'){P('#ee6ac0',-3,-4,6,3);P('#ee6ac0',-2,-7,4,3);P('#ffd23c',-1,-9,2,2);P('#fff',-2,-3,1,1);P('#fff',1,-6,1,1)}
 else if(id==='viking'){P('#a8b0c8',-5,-4,10,4);P('#fff6e8',-8,-6,3,2);P('#fff6e8',5,-6,3,2);P('#fff6e8',-8,-8,2,2);P('#fff6e8',6,-8,2,2)}
 else if(id==='crown'){P('#ffd23c',-5,-3,10,3);P('#ffd23c',-5,-6,2,3);P('#ffd23c',-1,-6,2,3);P('#ffd23c',3,-6,2,3);P('#ff3a5a',-1,-2,2,1)}}

/* ---------- items ---------- */
function drawItemIcon(id,x,y,s){s=s||1;const P=(c,a,b,w,h)=>R(x+a*s,y+b*s,w*s,h*s,c);
 if(id==='bolt'){P(OUT,-2,-7,6,3);P(OUT,-4,-4,7,3);P(OUT,-2,-1,6,3);P(OUT,-4,2,5,4);P('#ffd23c',-1,-6,4,2);P('#ffd23c',-3,-3,5,2);P('#ffd23c',-1,0,4,2);P('#ffd23c',-3,3,3,2);P('#fff6a0',0,-6,1,1)}
 else if(id==='oil'){P(OUT,-5,0,11,6);P(OUT,-3,-5,7,6);P('#3a3a5a',-4,1,9,4);P('#3a3a5a',-2,-4,5,5);P('#7a7aa8',-1,-3,1,2);P('#5a5a8a',-3,2,2,1)}
 else if(id==='turbo'){P(OUT,-4,-5,9,12);P('#ee5a4a',-3,-4,7,10);P('#ffd23c',-3,-1,7,3);P('#c8d4e8',-1,-7,3,3);P('#ff9a3a',-2,7,5,2)}
 else if(id==='shield'){P('#4ab8ff',-5,-3,1,6);P('#4ab8ff',5,-3,1,6);P('#4ab8ff',-3,-5,6,1);P('#4ab8ff',-3,5,6,1);P('#4ab8ff',-4,-4,1,1);P('#4ab8ff',4,-4,1,1);P('#4ab8ff',-4,4,1,1);P('#4ab8ff',4,4,1,1);P('#a8e0ff',-2,-3,2,1)}
 else if(id==='duck'){P(OUT,-5,-2,10,7);P('#ffe04a',-4,-1,8,5);P(OUT,0,-6,6,5);P('#ffe04a',1,-5,4,4);P('#ff9a3a',5,-4,2,2);P(OUT,3,-4,1,1)}
 else if(id==='magnet'){P(OUT,-5,-5,4,10);P(OUT,2,-5,4,10);P(OUT,-5,2,11,4);P('#ee5a4a',-4,-4,2,7);P('#ee5a4a',3,-4,2,7);P('#ee5a4a',-4,3,9,2);P('#e8e8f0',-4,-4,2,2);P('#e8e8f0',3,-4,2,2)}}
function drawItemBox(x,y,t){const c=['#ee5a4a','#ffb13c','#ffd23c','#4fd05a','#4a8fe8','#c06aff'][Math.floor(t*6+x*.1)%6];const b=Math.round(Math.sin(t*4+x)*1);
 R(x-5,y-5+b,11,11,OUT);R(x-4,y-4+b,9,9,c);R(x-3,y-3+b,7,7,mix(c,'#ffffff',.45));T('?',x-2,y-3+b,1,OUT,null,null)}

/* ---------- menu background: scrolling checker road ---------- */
function bgMenu(){const t=G.t;cx.save();cx.translate(-UI.ox,0);const th=G.menuTheme!=null?THEMES[G.menuTheme]:THEMES[0];
 R(0,0,VW,H,th.bg);for(let y=-16;y<H+16;y+=16)for(let x=0;x<VW;x+=16)if(((x>>4)+((y+Math.floor(t*30))>>4))&1)R(x,y+(t*30%16),16,16,th.bg2);
 const rx=Math.round(VW/2-34);R(rx-8,0,84,H,th.off);R(rx-3,0,74,H,th.edge);for(let y=-12;y<H;y+=12)R(rx-3,y+(t*120%12),74,6,th.edge2);R(rx,0,68,H,th.road);
 for(let y=-24;y<H;y+=24)R(rx+33,y+(t*120%24),2,12,th.line);cx.restore()}

/* ---------- 1.0.4 RUN.world features: capabilities.ads gate, leaderboards, share challenges, haptics,
   daily reminder, RUN gamepad, lifecycle pause. All no-ops outside a real RUN host (itch / local / Pages). ---------- */
const RUNF=()=>window.PKRun||null;
function onRun(){try{const R=RUNF();return !!(R&&R.hosted&&R.hosted())}catch(e){return false}}
/* Rewarded-ad buttons: never in the itch build (PK_NO_ADS). Inside RUN only when capabilities.ads is true
   (Steam / RUN web report false, so the buttons hide there). Outside RUN the local ad preview stays as before. */
function adsOn(){if(window.PK_NO_ADS)return false;try{if(onRun()){const A=window.PKAds;return !!(A&&A.adsAvailable&&A.adsAvailable())}}catch(e){return false}return true}
/* haptics: RUN haptics inside RUN (phones), navigator.vibrate elsewhere */
function runHaptic(ms){try{const R=RUNF();if(!R||!onRun()||!R.haptic)return false;const m=Array.isArray(ms)?Math.max(...ms):ms;return !!R.haptic(m>=55?'heavy':m>=30?'medium':'light')}catch(e){return false}}
/* leaderboards: one 'highest' board. Grand Prix = cup points (0-40). Time Trial / Daily = best lap as 600000 - ms (lower time = higher score). */
const LB_TIME_BASE=600000;
const lbTimeScore=sec=>Math.max(1,Math.min(LB_TIME_BASE-1,LB_TIME_BASE-Math.round(sec*1000)));
const lbScoreTime=s=>(LB_TIME_BASE-s)/1000;
const LB_MODES=[['grandprix','CUP PTS'],['timetrial','LAP TIME'],['daily','DAILY']];
const LB={view:'grandprix',data:null,loading:false,back:'title',err:false};
let CHALLENGE=null;
function lbFmt(mode,s){return mode==='grandprix'?s+' PTS':fmtTime(lbScoreTime(s))}
async function lbSubmit(mode,score,dur,meta){const R=RUNF();if(!R||!onRun()||!(score>0))return null;
 try{const r=await R.lbSubmit({score:Math.round(score),duration:Math.max(1,Math.min(7200,Math.round(dur||60))),mode,metadata:Object.assign({v:VERSION},meta||{})});
  if(r&&r.accepted&&r.rank)return r.rank;return null}catch(e){return null}}
async function lbLoad(){const R=RUNF();LB.loading=true;LB.err=false;LB.data=null;const v=LB.view;
 if(!R||!onRun()){LB.loading=false;LB.err=true;return}
 let d=null;try{d=await R.lbPodium({mode:v,period:v==='daily'?'daily':'alltime',topCount:10,contextAhead:1,contextBehind:1})}catch(e){d=null}
 if(LB.view!==v)return;LB.loading=false;LB.data=d;LB.err=!d}
function openRanks(view,back){LB.view=view||'grandprix';LB.back=back||'title';G.screen='ranks';lbLoad()}
/* called at the end of every race / cup */
function dailyBestToday(){const k=todayKey();if(!SAVE.dailyBest||SAVE.dailyBest.d!==k){SAVE.dailyBest={d:k,lap:1e9}}return SAVE.dailyBest}
/* any finished race (cup or time trial) can set today's best lap for the Daily board */
function runDailyLap(best,dur,track){if(!(best>0&&best<600))return;const d=dailyBestToday();if(best<d.lap-1e-6){SAVE.dailyBest={d:d.d,lap:best};writeSave();if(onRun())lbSubmit('daily',lbTimeScore(best),dur,{track})}}
function runRaceEndTT(r){runDailyLap(r.best,r.total,r.id);if(!onRun())return;const best=r.best;if(!(best>0&&best<600))return;
 lbSubmit('timetrial',lbTimeScore(best),r.total,{track:r.id}).then(rank=>{if(rank&&G.res===r){r.rank=rank}})}
function runCupEnd(p){if(!onRun())return;const pts=p.pts||0;lbSubmit('grandprix',pts,240,{cup:p.c,trophy:p.trophy}).then(rank=>{if(rank&&G.pod===p){p.rankNo=rank}})}
/* share links: "beat my score" / "beat my time" */
function shareOn(){try{const R=RUNF();return !!(R&&onRun()&&R.shareAvailable())}catch(e){return false}}
async function shareChallenge(kind,o){const R=RUNF();if(!shareOn())return;let params,title,slug;
 if(kind==='tt'){params={challengeType:'tt',track:String(o.id),timeToBeat:String(Math.round(o.best*1000))};title='Beat my lap of '+fmtTime(o.best)+' on '+o.name+' in Pocket Kart Grand Prix!';slug='beat-my-time'}
 else if(kind==='daily'){params={challengeType:'daily',timeToBeat:String(Math.round(o.lap*1000)),day:todayKey()};title='Beat my best lap of '+fmtTime(o.lap)+' today in Pocket Kart Grand Prix!';slug='daily-challenge'}
 else{params={challengeType:'cup',cup:String(o.c),scoreToBeat:String(o.pts||0)};title='I scored '+(o.pts||0)+' points in the '+CUPS[o.c].name+' in Pocket Kart Grand Prix. Beat that!';slug='beat-my-score'}
 let r=null;try{r=await R.share({shareParams:params,metadata:{title,description:'Pocket Kart Grand Prix by Retro Gaming Dad. Drift, boost and race!'},slug})}catch(e){r=null}
 if(r&&r.shareUrl){toast('CHALLENGE LINK READY!');anl('share_challenge',{kind})}else toast('COULD NOT MAKE A LINK')}
async function runIntentBoot(){const R=RUNF();if(!R||!onRun())return;let it=null;try{it=await R.launchIntent()}catch(e){}
 const p=it&&it.params;if(!it||!p)return;
 if(it.kind==='share'||it.kind==='notification'||p.challengeType||p.pk_open){
  if(p.challengeType==='tt'||p.challengeType==='daily'||p.challengeType==='cup'){CHALLENGE={kind:p.challengeType,track:parseInt(p.track,10),cup:parseInt(p.cup,10),time:parseInt(p.timeToBeat,10)||0,score:parseInt(p.scoreToBeat,10)||0};anl('challenge_open',{kind:p.challengeType})}
  else if(p.pk_open==='daily'){G.screen='daily'}
  if(it.kind==='notification')G.screen='daily'}}
function challengeText(){const c=CHALLENGE;if(!c)return'';
 if(c.kind==='tt'){const co=getCourse(Math.max(0,Math.min(15,c.track||0)));return 'BEAT '+fmtTime(c.time/1000)+' ON '+co.name}
 if(c.kind==='daily')return 'BEAT A '+fmtTime(c.time/1000)+' LAP TODAY';
 return 'BEAT '+c.score+' PTS IN THE '+(CUPS[c.cup]||CUPS[0]).short+' CUP'}
function startChallenge(){const c=CHALLENGE;if(!c)return;Audio_.play('click');
 if(c.kind==='cup'){const cu=Math.max(0,Math.min(3,c.cup||0));if(cupUnlocked(cu))openCup(cu);else{toast('UNLOCK THIS CUP FIRST');G.screen='cups'}return}
 if(c.kind==='tt'){const id=Math.max(0,Math.min(15,c.track||0));if(cupUnlocked(id>>2))startTT(id);else{toast('UNLOCK THIS TRACK FIRST');G.screen='ttsel'}return}
 G.screen='ttsel'}
/* daily reminder (opt-in, RUN notifications; on RUN web it lands in the bell inbox) */
const REMIND_ID='pocketkart-daily';
function remindOn(){try{const R=RUNF();return !!(R&&onRun()&&R.notifyAvailable())}catch(e){return false}}
async function scheduleReminder(){const R=RUNF();if(!SAVE.settings.remind||!remindOn())return;
 const d=new Date(),t=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1,17,0,0);const delay=Math.max(60,Math.min(7*86400-60,Math.round((t-d)/1000)));
 try{await R.notifSchedule({channels:['local'],title:"Today's Pocket Kart challenge is ready!",body:'A new Daily Challenge and fresh lap times are waiting. Come race!',delaySeconds:delay,notificationId:REMIND_ID,payload:{pk_open:'daily'}})}catch(e){}}
async function toggleReminder(){const R=RUNF();if(!remindOn())return;Audio_.play('click');
 if(SAVE.settings.remind){SAVE.settings.remind=false;writeSave();try{await R.notifCancel(REMIND_ID)}catch(e){}toast('DAILY REMINDER OFF');return}
 let st='unknown';try{st=await R.notifPermission();if(st==='askable'||st==='quiet')await R.notifRequest()}catch(e){}
 SAVE.settings.remind=true;writeSave();await scheduleReminder();
 toast(st==='blocked'?'ALLOW NOTIFICATIONS IN RUN SETTINGS':'DAILY REMINDER ON - 5 PM TOMORROW')}
function runPauseHook(){const R=RUNF();if(!R||!onRun()||!R.onPause)return;try{R.onPause(()=>{if(G.screen==='play')pauseGame();try{writeSave()}catch(e){}})}catch(e){}}

/* Pocket Kart Grand Prix - menu screens (immediate-mode pixel UI, drawn in a centred 216 px column) */
function iconCoin(x,y){R(x-4,y-4,9,9,OUT);R(x-3,y-3,7,7,'#ffd23c');R(x-3,y-3,7,1,'#fff7c2');R(x-1,y-2,3,5,'#c9921f');R(x,y-1,1,3,'#ffe27a')}
function iconTrophy(x,y,lv,s){s=s||1;const c=TROPHY_COL[lv||0],d=mix(c,'#000000',.35),P=(a,b,w,h,col)=>R(x+a*s,y+b*s,w*s,h*s,col);
 P(-5,-6,11,2,OUT);P(-5,-5,11,6,OUT);P(-4,-5,9,5,c);P(-7,-4,3,3,OUT);P(5,-4,3,3,OUT);P(-6,-3,1,1,c);P(6,-3,1,1,c);P(-2,1,5,2,OUT);P(-1,1,3,2,d);P(-3,3,7,3,OUT);P(-2,3,5,2,d);P(-3,-4,2,2,mix(c,'#ffffff',.5))}
function hit(id,x,y,w,h,cb){UI.hits.push({id,x:x+UI.ox,y,w,h,cb})}
function wrapText(s,n){const words=String(s).toUpperCase().split(' ');const lines=[];let cur='';for(const w_ of words){if((cur+' '+w_).trim().length>n){lines.push(cur.trim());cur=w_}else cur+=' '+w_}lines.push(cur.trim());return lines}
const trackLenLabel=co=>Math.round(co.len/5/10)*10+' M'; // 1.0.3: ~5 px per metre, rounded to 10 m
const ordinal=n=>n+(n===1?'ST':n===2?'ND':n===3?'RD':'TH');
function redDot(x,y){R(x-1,y-3,9,9,OUT);R(x,y-2,7,7,'#ff3b3b');T('!',x+4,y-1,1,'#fff','c',null)}
function dailyReady(){const m=missionFor(SAVE.daily.d);return SAVE.daily.prog>=m.goal&&!SAVE.daily.claimed}

function scrTitle(){bgMenu();const oy=offY(),t=G.t;
 T('POCKET KART',W/2,10+oy*.3,3,'#ffd23c','c',{c:'#c8343a'});T('GRAND PRIX',W/2,36+oy*.3,3,'#ffffff','c',{c:'#2b5cb0'});
 const ky=Math.round(78+oy*.5);for(let i=0;i<3;i++){const id=i===1?SAVE.eq.kart:KARTS[(KI[SAVE.eq.kart]+i*3+1)%8].id;const x=W/2-60+i*44+Math.round(Math.sin(t*2+i)*2);portrait(id,x,ky+(i===1?0:8),i===1?2:1.5,i===1?SAVE.eq.paint:'classic',i===1?SAVE.eq.hat:'none')}
 const y0=Math.max(ky+64,150+oy);const half=(W-48)/2;
 btn('gp',20,y0,W-40,30,'GRAND PRIX',()=>{Audio_.play('click');G.screen='cups'},{col:'yellow',sc:2,icon:iconPlay});
 btn('tt',20,y0+36,half,24,'TIME TRIAL',()=>{Audio_.play('click');G.screen='ttsel'},{col:'blue',sc:1});
 btn('gar',28+half,y0+36,half,24,'GARAGE',()=>{Audio_.play('click');openGarage('title')},{col:'orange',sc:1});
 btn('daily',20,y0+66,half,22,'DAILY',()=>{Audio_.play('click');G.screen='daily'},{col:'pink',sc:1});if(dailyReady())redDot(20+half-6,y0+66);
 btn('how',28+half,y0+66,half,22,'HOW TO PLAY',()=>{Audio_.play('click');G.screen='how'},{col:'green',sc:1});
 if(onRun()){btn('set',20,y0+94,half,20,'SETTINGS',()=>{Audio_.play('click');G.screen='settings'},{col:'grey',sc:1});
  btn('ranks',28+half,y0+94,half,20,'RANKS',()=>{Audio_.play('click');openRanks('grandprix','title')},{col:'blue',sc:1})}
 else btn('set',20,y0+94,W-40,20,'SETTINGS',()=>{Audio_.play('click');G.screen='settings'},{col:'grey',sc:1});
 if(CHALLENGE&&onRun()){const cy=Math.min(y0+120,H-68);btn('chal',20,cy,W-40,24,"FRIEND'S CHALLENGE!",()=>startChallenge(),{col:'pink',sc:1,sub:challengeText()})}
 R(-UI.ox,H-40,VW,40,'#0a0f2a');iconCoin(12,H-31);T(fmt(SAVE.coins),20,H-34,1,'#fff7c2','l');
 let tr=0;for(const v of SAVE.cups)tr+=v;iconStar(W-58,H-31,true,1);T(tr+'/12',W-50,H-34,1,'#fff','l');
 T('MADE BY RETROGAMINGDAD',W/2,H-19,1,'#ffd23c','c',{c:'#7a3a1a'});T('V'+VERSION,W/2,H-9,1,'#e6eef5','c',{c:'#2b5cb0'})}

/* ---- cups ---- */
function scrCups(){bgMenu();dim(.5);const oy=offY()*.6;ttl('GRAND PRIX',10);T('4 RACES PER CUP. GOLD = 1ST PLACE',W/2,36,1,'#ffd08a','c');
 const ch=H>=420?66:60;for(let c=0;c<4;c++){const y=50+oy+c*(ch+6),cu=CUPS[c],unl=cupUnlocked(c),tr=SAVE.cups[c];
  R(13,y-1,W-26,ch+2,OUT);R(14,y,W-28,ch,unl?mix(THEMES[c].bg,'#000000',.15):'#3a3f5a');R(14,y,W-28,2,unl?cu.col:'#59607a');
  if(unl){T(cu.name,58,y+8,1,'#fff','l');iconTrophy(34,y+ch/2,tr,2);for(let s=0;s<3;s++)iconStar(64+s*14,y+28,s<tr,1);
   T(tr?TROPHY[tr]+' TROPHY':'NOT WON YET',58,y+42,1,tr?TROPHY_COL[tr]:'#c0c6da','l',null)}
  else{iconLock(34,y+ch/2);T(cu.name,58,y+12,1,'#c0c6da','l');T('WIN A TROPHY IN',58,y+28,1,'#ffd08a','l',null);T(CUPS[c-1].short+' TO UNLOCK',58,y+38,1,'#ffd08a','l',null)}
  hit('cup'+c,14,y,W-28,ch,unl?()=>openCup(c):()=>{Audio_.play('nope');toast('GET A TROPHY IN '+CUPS[c-1].short+' FIRST')})}
 backBtn(()=>{G.screen='title'})}
function openCup(c){Audio_.play('click');const rivals=KARTS.map(k=>k.id).filter(id=>id!==SAVE.eq.kart);
 G.cup={c,race:0,pts:new Array(8).fill(0),lineup:null,rivals,results:[]};G.pre={freeItem:-1};G.menuTheme=c;G.screen='prerace'}
function lineup(){const cu=G.cup;const r=[];let ai=0;for(let slot=0;slot<8;slot++){if(slot===4)r.push({kart:SAVE.eq.kart,isPlayer:true,up:SAVE.up,paint:SAVE.eq.paint,hat:SAVE.eq.hat});else{r.push({kart:cu.rivals[ai],skill:1-ai*.012});ai++}}return r}
function scrPrerace(){bgMenu();dim(.55);const oy=offY()*.7;const cu=G.cup,c=cu.c,n=cu.race,co=getCourse(c*4+n);
 T(CUPS[c].name,W/2,8,2,CUPS[c].col,'c',{c:'#10163a'});T('RACE '+(n+1)+' OF 4',W/2,28,1,'#fff','c');
 const y=42+oy;panel(10,y,W-20,96,'#1a2552');T(co.name,W/2,y+6,2,'#ffd23c','c');drawMiniMap(co,W/2-36,y+22,72,52,null);T(LAPS+' LAPS   '+trackLenLabel(co),W/2,y+80,1,'#a8d0ff','c',null); // 1.0.3: player-facing length in metres, never raw PX
 // standings so far
 const sy=y+102;if(n>0){const ord=standings();standingsPanel(ord,sy-3);
}
 else{portrait(SAVE.eq.kart,18,sy,1.5,SAVE.eq.paint,SAVE.eq.hat);T(KARTS[KI[SAVE.eq.kart]].name,60,sy+6,1,'#fff','l');statBars(60,sy+18,SAVE.eq.kart,SAVE.up,true);
  btn('chg',W-66,sy+2,54,16,'CHANGE',()=>{Audio_.play('click');openGarage('prerace')},{col:'orange',sc:1})}
 const by=Math.max(sy+(n>0?92:60),H-112);
 if(!adsOn()){}else if(!(G.pre.freeItem>=0))btn('free',18,by,W-36,30,'FREE ITEM',()=>{watchRewarded('free_item','Free Item At Start').then(ok=>{if(ok){G.pre.freeItem=[IT.turbo,IT.duck,IT.shield,IT.bolt][Math.floor(Math.random()*4)];Audio_.play('gotitem');toast('YOU START WITH A '+ITEMS[G.pre.freeItem].name.toUpperCase())}else toast('NO AD READY, TRY AGAIN')})},{col:'pink',sc:1,sub:'WATCH AN AD: ITEM AT START',icon:iconPlay});
 else{panel(18,by,W-36,30,'#2a1a40');drawItemIcon(ITEMS[G.pre.freeItem].id,36,by+15,1);T(ITEMS[G.pre.freeItem].name+' READY!',W/2+8,by+11,1,'#7dff9a','c',null)}
 btn('go',18,by+36,W-36,30,'START RACE!',()=>startCupRace({}),{col:'green',sc:2});
 backBtn(()=>{if(n>0){G.confirm={text:'QUIT THIS CUP?',sub:'CUP PROGRESS IS LOST',back:'prerace',yes:()=>{G.cup=null;G.screen='cups'}};G.screen='confirm'}else{G.cup=null;G.screen='cups'}},n>0?'QUIT CUP':'BACK')}
function standings(){const cu=G.cup;return cu.pts.map((p,i)=>({i,pts:p,kart:i===4?SAVE.eq.kart:cu.rivals[i<4?i:i-1],last:cu.lastPlace?cu.lastPlace[i]:i})).sort((a,b)=>b.pts-a.pts||a.last-b.last)}
/* one racer-name rule for standings, results and podium: the player is always YOU (highlighted), everyone else uses the full kart name */
function racerName(kid,isP){return isP?'YOU':KARTS[KI[kid]].name.toUpperCase()}
function racerSwatch(x,y,kid,isP,paint){const kb=KARTS[KI[kid]];const pc=paint?paintCols(kid,paint):null;R(x,y,7,7,OUT);R(x+1,y+1,5,5,isP&&pc?(pc.body==='rainbow'?'#ffd23c':pc.body):kb.body)}
function standingsPanel(ord,y){const rh=9,h=13+ord.length*rh+3;panel(10,y,W-20,h,'#1a2552');T('STANDINGS',W/2,y+4,1,'#ffd08a','c',null);
 ord.forEach((o,i)=>{const isP=o.i===4,yy=y+15+i*rh;if(isP)R(11,yy-1,W-22,rh,'#2b5cb0');
  T((i+1)+'.',16,yy,1,'#fff','l',null);racerSwatch(28,yy,o.kart,isP,isP?SAVE.eq.paint:null);
  T(racerName(o.kart,isP),40,yy,1,isP?'#ffd23c':'#fff','l',null);T(o.pts+' PTS',W-16,yy,1,isP?'#ffd23c':'#c8d4e8','r',null)})}
function statBars(x,y,kid,up,small){const s=kartStats(kid,up);const rows=[['SPD',(s.spd-.94)/.2],['ACC',(s.acc-.86)/.5],['HND',(s.hand-.9)/.45],['WT',(s.wt-.7)/.7]];
 rows.forEach((r,i)=>{T(r[0],x,y+i*9,1,'#a8d0ff','l',null);bar(x+22,y+i*9+1,small?60:80,5,clamp(r[1],.05,1),['#ee5a4a','#ffd23c','#4fd05a','#4a8fe8'][i])})}
function drawMiniMap(co,x,y,w,h,w_){const sc=Math.min(w/co.w,h/co.h);const ox=x+(w-co.w*sc)/2,oy=y+(h-co.h*sc)/2;
 for(let i=0;i<co.L;i+=2){const p=co.pts[i];R(ox+p[0]*sc-1,oy+p[1]*sc-1,3,3,OUT)}for(let i=0;i<co.L;i+=2){const p=co.pts[i];R(ox+p[0]*sc,oy+p[1]*sc,1,1,'#e8ecff')}
 const p0=co.pts[0];R(ox+p0[0]*sc-1,oy+p0[1]*sc-1,3,3,'#ffd23c');
 if(w_)for(const k of w_.karts.slice().sort((a,b)=>a.isP-b.isP)){R(ox+k.x*sc-1,oy+k.y*sc-1,3,3,k.isP?'#ffffff':paintCols(k.kart,k.paint).body==='rainbow'?'#ee5a4a':KARTS[KI[k.kart]].body);if(k.isP)R(ox+k.x*sc-2,oy+k.y*sc-2,5,1,'#ffd23c')}}

/* ---- race result ---- */
function scrRaceResult(){drawRaceFrame();cx.save();cx.translate(UI.ox,0);dim(.66);const r=G.res,w=G.world,oy=offY()*.5;
 T(r.place===0?'YOU WIN!':ordinal(r.place+1)+' PLACE',W/2,8+oy,3,r.place===0?'#ffd23c':r.place<3?'#fff':'#ffb0a0','c',{c:'#10163a'});
 const y=40+oy;panel(10,y,W-20,8*13+8,'#1a2552');
 w.order.forEach((ki,i)=>{const k=w.karts[ki],yy=y+5+i*13,isP=k.isP;if(isP)R(11,yy-2,W-22,12,'#2b5cb0');T((i+1)+'.',16,yy,1,'#fff','l',null);
  racerSwatch(30,yy,k.kart,isP,isP?k.paint:null);T(racerName(k.kart,isP),42,yy,1,isP?'#ffd23c':'#fff','l',null);T(k.finished?fmtTime(k.ft):fmtTime(k.est||0),W-62,yy,1,k.finished?'#a8d0ff':'#7a86a8','r',null);T('+'+POINTS[i],W-18,yy,1,'#7dff9a','r',null)});
 const by=y+8*13+14;iconCoin(20,by+4);T('+'+fmt(r.prize*(r.doubled?2:1)),28,by,1,'#fff7c2','l');{const pz='+'+fmt(r.prize*(r.doubled?2:1));if(r.best)fitText('BEST LAP '+fmtTime(r.best),W-14,by,W-14-(28+tw(pz,1)+8),{al:'r',pad:0,sc:1,col:'#a8d0ff'})}
 let yb=by+14;const last=G.cup.race>=3;
 if(adsOn()){if(!r.doubled)btn('dbl',14,yb,W-28,28,'DOUBLE PRIZE',()=>{watchRewarded('double_prize','Double Prize').then(ok=>{if(ok&&!r.doubled){r.doubled=true;SAVE.coins+=r.prize;SAVE.totalCoins+=r.prize;writeSave();Audio_.play('coin');toast('+'+r.prize+' COINS')}else if(!ok)toast('NO AD READY, TRY AGAIN')})},{col:'yellow',sc:1,sub:'WATCH AN AD: +'+r.prize+' COINS',icon:iconPlay});
 else{panel(14,yb,W-28,28,'#2a1a40');T('PRIZE DOUBLED!',W/2,yb+10,1,'#7dff9a','c',null)}}
 if(adsOn()){yb+=34;if(r.place>0&&!r.retried)btn('rtry',14,yb,W-28,28,'RETRY RACE',()=>{watchRewarded('turbo_start_retry','Retry With Turbo Start').then(ok=>{if(ok)retryRace();else toast('NO AD READY, TRY AGAIN')})},{col:'blue',sc:1,sub:'WATCH AN AD: TURBO START',icon:iconPlay});
 }
 btn('next',14,H-38,W-28,28,last?'CUP RESULTS':'NEXT RACE',()=>afterRun(()=>{if(last)finishCup();else{G.cup.race++;G.pre={freeItem:-1};G.world=null;G.screen='prerace';setMusic('menu')}}),{col:'green',sc:2});cx.restore()}
function podLabel(o,cxm,y,w){if(o.i===4){R(cxm-14,y,28,9,'#2b5cb0');T('YOU',cxm,y+1,1,'#ffd23c','c',null)}else fitText(racerName(o.kart,false),cxm,y,w,{pad:2,sc:1,maxLines:2,pitch:8,col:'#2b1b2f',sh:null})}
function scrPodium(){bgMenu();dim(.45);const p=G.pod,oy=offY()*.6,t=G.t;T(CUPS[p.c].name,W/2,10,2,CUPS[p.c].col,'c',{c:'#10163a'});
 const top=p.ord.slice(0,3);const px=[W/2-80,W/2-24,W/2+32],ph=[48,64,40],pi=[1,0,2];const base=170+oy;
 pi.forEach((r,j)=>{const o=top[r];if(!o)return;const x=px[j],hgt=ph[j];R(x-1,base-hgt-1,54,hgt+1,OUT);R(x,base-hgt,52,hgt,['#ffd23c','#c8d4e8','#d08a4a'][r]);T(String(r+1),x+26,base-hgt+6,2,'#fff','c',{c:'#7a3a1a'});podLabel(o,x+26,base-hgt+23,52);
  portrait(o.kart,x+12,base-hgt-30+Math.round(Math.sin(t*4+j)*(r===0?2:0)),1.15,o.i===4?SAVE.eq.paint:'classic',o.i===4?SAVE.eq.hat:'none')});
 const y=base+10;panel(14,y,W-28,H-y-46,'#1a2552');
 if(p.trophy){iconTrophy(W/2,y+20,p.trophy,3);T(TROPHY[p.trophy]+' TROPHY!',W/2,y+40,2,TROPHY_COL[p.trophy],'c');for(let s=0;s<3;s++)iconStar(W/2-18+s*18,y+62,s<p.trophy,1.4)}
 else{T('NO TROPHY THIS TIME',W/2,y+16,1,'#ffb0a0','c');T('FINISH IN THE TOP 3 OVERALL',W/2,y+30,1,'#fff','c',null);T('TIP: UPGRADE IN THE GARAGE',W/2,y+44,1,'#7ee8ff','c',null)}
 T('YOU: '+ordinal(p.rank+1)+' WITH '+p.pts+' PTS',W/2,y+76,1,'#fff','c',null);if(p.bonus){iconCoin(W/2-34,y+92);T('CUP BONUS +'+p.bonus,W/2-26,y+88,1,'#fff7c2','l',null)}
 if(p.unlocked)T(CUPS[p.c+1].short+' CUP UNLOCKED!',W/2,y+102,1,'#7dff9a','c',null);
 if(shareOn()){btn('ok',14,H-38,92,28,'CONTINUE',()=>{Audio_.play('click');G.cup=null;G.world=null;G.screen='cups';setMusic('menu')},{col:'green',sc:2});
  btn('share',110,H-38,92,28,'BEAT MY SCORE',()=>shareChallenge('cup',p),{col:'pink',sc:1})}
 else btn('ok',W/2-60,H-38,120,28,'CONTINUE',()=>{Audio_.play('click');G.cup=null;G.world=null;G.screen='cups';setMusic('menu')},{col:'green',sc:2});
 if(p.rankNo)T('RUN RANK #'+p.rankNo,W/2,H-50,1,'#7ee8ff','c',null)}

/* ---- garage ---- */
const GTABS=['KARTS','PAINT','HATS','UPGRADE'];
function openGarage(back){G.garageBack=back;G.gTab=G.gTab||0;UI.scroll.shop=0;G.screen='garage'}
function scrGarage(){const tab=G.gTab|0;bgMenu();dim(.55);T('GARAGE',8,8,2,'#ffd23c','l',{c:'#7a3a1a'});{const bs=fmt(SAVE.coins);T(bs,W-8,10,1,'#fff7c2','r');iconCoin(W-8-tw(bs,1)-8,13)}
 const pk=G.pvKart||SAVE.eq.kart,pp=G.pvPaint||SAVE.eq.paint,ph=G.pvHat||SAVE.eq.hat;
 portrait(pk,10,26,2,pp,ph);const spr=kartSprite(pk,pp,ph,dirOf(-G.t*1.5));cx.save();cx.translate(80,30);cx.scale(2,2);cx.drawImage(spr,0,0);cx.restore();
 T(KARTS[KI[pk]].name,130,30,1,'#fff','l');statBars(130,42,pk,SAVE.up,true);
 const tw_=(W-8)/4;for(let i=0;i<4;i++){const on=i===tab;btn('tab'+i,4+i*tw_,84,tw_-2,16,GTABS[i],()=>{Audio_.play('click');G.gTab=i;UI.scroll.shop=0;G.pvKart=G.pvPaint=G.pvHat=null},{col:on?'yellow':'dark',sc:1})}
 const ly=104,lh=H-ly-36;G.listRect={x:0,y:ly,w:W,h:lh};
 const items=tab===0?KARTS:tab===1?PAINTS:tab===2?HATS:UPG;const rh=tab===3?40:30;const total=items.length*rh;const maxS=Math.max(0,total-lh);const sy=clamp(UI.scroll.shop||0,0,maxS);UI.scroll.shop=sy;
 cx.save();cx.beginPath();cx.rect(0,ly,W,lh);cx.clip();
 for(let i=0;i<items.length;i++){const it=items[i],y=ly+i*rh-sy;if(y>ly+lh||y+rh<ly)continue;panel(6,y+1,W-12,rh-3,'#1a2552');
  if(tab===3){const lv=SAVE.up[it.id]||0;T(it.name,12,y+5,1,'#fff','l');T(it.desc,12,y+15,1,'#ffd08a','l',null);for(let k=0;k<UPMAX;k++){R(12+k*10,y+26,8,6,OUT);R(13+k*10,y+27,6,4,k<lv?'#4fd05a':'#3a3f6a')}
   const full=lv>=UPMAX,cost=it.cost[lv];const can=!full&&SAVE.coins>=cost;
   if(y+5>=ly&&y+rh-10<=ly+lh)btn('up'+it.id,W-76,y+6,64,rh-14,full?'MAX':fmt(cost),()=>buyUpgrade(it),{col:full?'grey':can?'green':'red',sc:1,dis:full,icon:full?null:iconCoin});continue}
  const kind=tab===0?'kart':tab===1?'paint':'hat';const owned=!!SAVE.own[kind][it.id],eq=SAVE.eq[kind]===it.id;
  if(tab===0){portrait(it.id,10,y+3,.95,'classic','none');T(it.name,40,y+6,1,'#fff','l');T(it.blurb,40,y+16,1,'#a8d0ff','l',null)}
  else if(tab===1){const c=paintCols(pk,it.id);if(c.body==='rainbow')['#ee5a4a','#ffd23c','#4fd05a','#4a8fe8'].forEach((q,j)=>R(12+j*4,y+8,4,12,q));else{R(11,y+7,18,14,OUT);R(12,y+8,16,12,c.body);R(12,y+13,16,3,c.trim)}T(it.name,36,y+11,1,'#fff','l')}
  else{R(10,y+4,22,22,'#26305e');if(it.id!=='none')drawHatFront(it.id,21,y+19,1);T(it.name,36,y+11,1,'#fff','l')}
  const lbl=eq?'ON':owned?'USE':fmt(it.price);const col=eq?'grey':owned?'blue':SAVE.coins>=it.price?'green':'red';
  if(y+4>=ly&&y+rh-8<=ly+lh)btn('it'+it.id,W-66,y+5,54,rh-12,lbl,()=>buyOrEquip(kind,it),{col,sc:1,dis:eq,icon:!owned&&!eq?iconCoin:null});
  if(y>=ly&&y+rh<=ly+lh)hit('pv'+it.id,6,y+1,W-80,rh-3,()=>{if(kind==='kart')G.pvKart=it.id;else if(kind==='paint')G.pvPaint=it.id;else G.pvHat=it.id;Audio_.play('click')})}
 cx.restore();if(maxS>0){const f=sy/maxS;R(W-4,ly+f*(lh-20),2,20,'#a8d0ff')}
 backBtn(()=>{G.pvKart=G.pvPaint=G.pvHat=null;if(G.garageBack==='prerace'){G.cup.rivals=KARTS.map(k=>k.id).filter(id=>id!==SAVE.eq.kart);G.screen='prerace'}else G.screen='title'})}
function buyOrEquip(kind,it){if(SAVE.own[kind][it.id]){SAVE.eq[kind]=it.id;writeSave();Audio_.play('click');G.pvKart=G.pvPaint=G.pvHat=null;return}
 if(SAVE.coins<it.price){Audio_.play('nope');toast('NEED '+fmt(it.price-SAVE.coins)+' MORE COINS');return}
 SAVE.coins-=it.price;SAVE.own[kind][it.id]=1;SAVE.eq[kind]=it.id;writeSave();Audio_.play('buy');vibrate(25);G.pvKart=G.pvPaint=G.pvHat=null;toast(it.name.toUpperCase()+' UNLOCKED!')}
function buyUpgrade(it){const lv=SAVE.up[it.id]||0;if(lv>=UPMAX)return;const c=it.cost[lv];if(SAVE.coins<c){Audio_.play('nope');toast('NEED '+fmt(c-SAVE.coins)+' MORE COINS');return}
 SAVE.coins-=c;SAVE.up[it.id]=lv+1;writeSave();Audio_.play('buy');vibrate(25);toast(it.name.toUpperCase()+' LEVEL '+(lv+1))}

/* ---- time trial ---- */
function scrTTSel(){bgMenu();dim(.55);const oy=offY()*.5;ttl('TIME TRIAL',8);T('3 LAPS + 3 TURBOS VS YOUR GHOST',W/2,32,1,'#ffd08a','c',null);
 const cw=50,ch=H>=420?74:68,gx=(W-4*cw-3*2)/2;
 for(let c=0;c<4;c++){const y=44+oy+c*(ch+4);const unl=cupUnlocked(c);T(CUPS[c].short,6,y,1,CUPS[c].col,'l',null);
  for(let n=0;n<4;n++){const id=c*4+n,x=gx+n*(cw+2),yy=y+9;R(x-1,yy-1,cw+2,ch-9,OUT);R(x,yy,cw,ch-11,unl?mix(THEMES[c].bg,'#000000',.1):'#3a3f5a');
   if(unl){const co=getCourse(id);drawMiniMap(co,x+3,yy+2,cw-6,ch-42,null);const rec=SAVE.tt[id];T(rec?fmtTime(rec.lap).replace(/^0:/,''):'--',x+cw/2,yy+ch-38,1,rec?'#ffd23c':'#c0c6da','c',null);const nl=fitLayout(co.name,cw-2,{maxLines:2,pad:2});fitText(co.name,x+cw/2,yy+ch-12-(nl.lines.length-1)*8-7,cw-2,{maxLines:2,pitch:8,col:'#fff',pad:2})/* 1.0.3: full track name on up to 2 lines (was first word cut to 8 chars) */}
   else iconLock(x+cw/2,yy+(ch-11)/2);
   hit('tt'+id,x,yy,cw,ch-11,unl?()=>startTT(id):()=>{Audio_.play('nope');toast('UNLOCK THE '+CUPS[c].short+' CUP FIRST')})}}
 T('TIMES SHOWN ARE YOUR BEST LAPS',W/2,H-44,1,'#a8d0ff','c',null);backBtn(()=>{G.screen='title'})}
function scrTTResult(){drawRaceFrame();cx.save();cx.translate(UI.ox,0);dim(.66);const r=G.res,oy=offY();const y=(shareOn()?70:80)+oy;panel(14,y,W-28,shareOn()?196:170,'#1a2552');
 T('TIME TRIAL',W/2,y+8,2,'#ffd23c','c');T(r.name,W/2,y+28,1,'#fff','c');T('TOTAL '+fmtTime(r.total),W/2,y+46,2,r.newTotal?'#7dff9a':'#fff','c');
 r.laps.forEach((l,i)=>T('LAP '+(i+1)+'  '+fmtTime(l),W/2,y+70+i*11,1,l===r.best?'#ffd23c':'#a8d0ff','c',null));
 if(r.newLap&&Math.floor(G.t*3)%2)T('NEW BEST LAP! GHOST SAVED',W/2,y+108,1,'#7dff9a','c',null);else if(!r.newLap)T('RECORD '+fmtTime(r.rec),W/2,y+108,1,'#ffd08a','c',null);
 iconCoin(W/2-20,y+126);T('+'+r.prize,W/2-12,y+122,1,'#fff7c2','l');
 btn('again',22,y+138,(W-56)/2,24,'RETRY',()=>afterRun(()=>startTT(r.id)),{col:'green',sc:1});btn('ttb',34+(W-56)/2,y+138,(W-56)/2,24,'TRACKS',()=>afterRun(()=>{G.world=null;G.screen='ttsel';setMusic('menu')}),{col:'grey',sc:1});
 if(shareOn())btn('share',22,y+166,W-44,24,'BEAT MY TIME',()=>shareChallenge('tt',r),{col:'pink',sc:1});
cx.restore()}

/* ---- daily / settings / how / confirm / pause / ad ---- */
function scrDaily(){bgMenu();dim(.6);const oy=offY();const m=missionFor(SAVE.daily.d);const d=SAVE.daily;
 ttl('DAILY',14);const y=70+oy;panel(14,y,W-28,150,'#1a2552');T("TODAY'S CHALLENGE",W/2,y+10,1,'#ffd08a','c');
 wrapText(m.text,22).forEach((l,i)=>T(l,W/2,y+26+i*12,1,'#fff','c'));
 const py=y+68;bar(24,py,W-48,10,d.prog/m.goal,'#4fd05a');T(Math.min(d.prog,m.goal)+' / '+m.goal,W/2,py+14,1,'#fff','c');
 iconCoin(W/2-26,y+101);T('+'+m.reward,W/2-18,y+95,2,'#fff7c2','l');
 if(d.claimed)T('CLAIMED! NEW ONE TOMORROW',W/2,y+126,1,'#7dff9a','c');
 else btn('claim',W/2-50,y+116,100,26,d.prog>=m.goal?'CLAIM':'GO RACE!',()=>{if(d.prog>=m.goal)claimDaily();else{Audio_.play('click');G.screen='cups'}},{col:d.prog>=m.goal?'green':'blue',sc:d.prog>=m.goal?2:1});
 backBtn(()=>{G.screen='title'})}
function claimDaily(){const m=missionFor(SAVE.daily.d);if(SAVE.daily.prog<m.goal||SAVE.daily.claimed)return;SAVE.daily.claimed=true;SAVE.coins+=m.reward;SAVE.totalCoins+=m.reward;writeSave();Audio_.play('coin');Audio_.play('jingle');vibrate(30);toast('+'+m.reward+' COINS!')}
function scrSettings(){bgMenu();dim(.6);const oy=offY();ttl('SETTINGS',14);const s=SAVE.settings;
 const row=(id,label,key,y)=>{const on=s[key];panel(16,y,W-32,28,'#1a2552');T(label,26,y+10,1,'#fff','l');btn(id,W-78,y+4,56,20,on?'ON':'OFF',()=>{s[key]=!s[key];writeSave();Audio_.apply();if(key==='music'&&s.music)Audio_.music(G.curMusic,true);Audio_.play('click');if(key==='vib'&&s.vib)vibrate(30)},{col:on?'green':'red',sc:1})};
 row('t1','MUSIC','music',70+oy);row('t2','SOUND FX','sfx',104+oy);row('t3','VIBRATION','vib',138+oy);
 btn('tut',28,176+oy,W-56,22,'REPLAY TUTORIAL',()=>{SAVE.tutorial=false;writeSave();Audio_.play('click');toast('TUTORIAL ON FOR NEXT RACE')},{col:'blue',sc:1});
 btn('ctrl',28,206+oy,W-56,22,'CONTROLS',()=>{Audio_.play('click');G.keyWait=null;G.screen='controls'},{col:'blue',sc:1});
 if(remindOn())btn('remind',28,266+oy,W-56,22,'DAILY REMINDER '+(s.remind?'ON':'OFF'),()=>toggleReminder(),{col:s.remind?'green':'grey',sc:1});
 btn('reset',28,236+oy,W-56,22,'ERASE SAVE',()=>{G.confirm={text:'ERASE ALL PROGRESS?',sub:'THIS CANNOT BE UNDONE',back:'settings',yes:()=>{store.del(SAVE_KEY);SAVE=defSave();loadSave();writeSave();G.screen='title';toast('SAVE ERASED')}};G.screen='confirm'},{col:'red',sc:1});
 T('MADE BY RETROGAMINGDAD',W/2,H-62,1,'#ffd23c','c');T('V'+VERSION,W/2,H-50,1,'#e6eef5','c');backBtn(()=>{G.screen='title'})}
function scrControls(){bgMenu();dim(.66);const oy=offY();ttl('CONTROLS',10);
 T(G.keyWait?'PRESS THE NEW KEY (ESC CANCELS)':'PICK A KEY TO CHANGE IT',W/2,34+oy*.5,1,G.keyWait?'#ffd23c':'#cfe0ff','c');
 KACT.forEach((a,i)=>{const y=50+oy*.5+i*31;panel(8,y,W-16,28,'#1a2552');T(KNAME[a],14,y+10,1,'#fff','l');
  for(let s2=0;s2<2;s2++){const x=92+s2*58,wait=G.keyWait&&G.keyWait.a===a&&G.keyWait.s===s2;
   btn('kb_'+a+'_'+s2,x,y+4,54,20,wait?'...':keyLabel(SAVE.keys[a][s2]),()=>{G.keyWait=wait?null:{a,s:s2};Audio_.play('click')},{col:wait?'orange':'dark',sc:1})}});
 const py=50+oy*.5+KACT.length*31+4;
 fitText('CONTROLLER: STICK OR D-PAD STEERS',W/2,py,W-12,{pad:0,sc:1,col:'#a8f5a0'});fitText('A DRIFT, X ITEM, START PAUSE',W/2,py+11,W-12,{pad:0,sc:1,col:'#a8f5a0'});
 fitText('MENUS: A SELECTS, B BACK',W/2,py+22,W-12,{pad:0,sc:1,col:'#a8f5a0'});fitText('TOUCH: HOLD LEFT / RIGHT SIDE',W/2,py+35,W-12,{pad:0,sc:1,col:'#cfe0ff'});
 btn('kreset',28,py+49,W-56,20,'RESET KEYS',()=>{SAVE.keys=defKeys();G.keyWait=null;writeSave();Audio_.play('click');toast('KEYS RESET')},{col:'grey',sc:1});
 backBtn(()=>{G.keyWait=null;G.screen='settings'})}
function scrConfirm(){bgMenu();dim(.7);const y=120+offY();panel(18,y,W-36,100,'#1a2552');T(G.confirm.text,W/2,y+16,1,'#fff','c');T(G.confirm.sub||'',W/2,y+30,1,'#ffb0a0','c');
 btn('cy',28,y+52,70,26,'YES',()=>{Audio_.play('click');G.confirm.yes()},{col:'red',sc:2});btn('cn',W-98,y+52,70,26,'NO',()=>{Audio_.play('back');G.screen=G.confirm.back||'settings'},{col:'grey',sc:2})}
function scrHow(){bgMenu();dim(.72);ttl('HOW TO PLAY',8);const y=32;const touch=G.touchSeen;
 const rows=[['STEER',touch?'HOLD LEFT OR RIGHT SIDE':'ARROWS / A D  (DOWN = BRAKE)'],['DRIFT',touch?'TAP, THEN HOLD WHILE TURNING':'HOLD SPACE WHILE TURNING'],['TURBO','LET GO: BLUE, ORANGE, PINK'],['ITEMS',touch?'TAP ITEM BOX OR SWIPE UP':'E, SHIFT OR X TO USE']];
 rows.forEach((r,i)=>{const yy=y+i*29;panel(8,yy,W-16,27,'#1a2552');T(r[0],14,yy+3,2,'#ffd23c','l');T(r[1],14,yy+18,1,'#fff','l',null)});
 const ty=y+122;T('ITEMS',W/2,ty,1,'#ffd08a','c');ITEMS.forEach((it,i)=>{const x=20+(i%3)*66,yy=ty+18+Math.floor(i/3)*24;drawItemIcon(it.id,x,yy,1);T(it.name.split(' ').pop(),x+10,yy-3,1,'#fff','l',null)});
 const hy=ty+66;DRIFT_COL.forEach((c,i)=>{R(30+i*58,hy,10,6,c);T(['SHORT','LONG','MEGA'][i],44+i*58,hy,1,'#fff','l',null)});
 T('BOOST PADS AND ? BOXES ON TRACK',W/2,hy+16,1,'#7dff9a','c',null);T('4 RACES PER CUP. TOP 3 WIN A TROPHY',W/2,hy+28,1,'#7dff9a','c',null);
 if(H>=420)T('COINS BUY KARTS, HATS AND UPGRADES',W/2,hy+42,1,'#ffd08a','c',null);backBtn(()=>{G.screen='title'})}
function scrPause(){drawRaceFrame();cx.save();cx.translate(UI.ox,0);dim(.6);const y=100+offY();panel(20,y,W-40,168,'#1a2552');T('PAUSED',W/2,y+10,3,'#ffd23c','c');
 btn('rs2',34,y+42,W-68,24,'RESUME',()=>{Audio_.play('click');resumeGame()},{col:'green',sc:2});
 btn('rt',34,y+72,W-68,22,'RESTART RACE',()=>{Audio_.play('click');restartRace()},{col:'blue',sc:1});
 const s=SAVE.settings,half=(W-80)/2;
 btn('pm',34,y+100,half,20,'MUSIC '+(s.music?'ON':'OFF'),()=>{s.music=!s.music;writeSave();Audio_.apply();if(s.music)Audio_.music(G.curMusic,true)},{col:s.music?'green':'red',sc:1});
 btn('ps',46+half,y+100,half,20,'SFX '+(s.sfx?'ON':'OFF'),()=>{s.sfx=!s.sfx;writeSave();Audio_.apply()},{col:s.sfx?'green':'red',sc:1});
 btn('pq',34,y+128,W-68,22,G.world&&G.world.mode==='tt'?'QUIT TIME TRIAL':'QUIT CUP',()=>{Audio_.play('back');quitToMenu()},{col:'red',sc:1});cx.restore()}
function scrAd(){if(!G.ad)return;cx.save();cx.setTransform(1,0,0,1,UI.ox,0);dim(.92);const a=G.ad;T('AD PREVIEW',W/2,H/2-30,2,'#7ee8ff','c');T(a.name.toUpperCase(),W/2,H/2-8,1,'#fff','c');fitText('PLACEHOLDER - REAL ADS RUN IN THE RUN APP',W/2,H/2+6,W-8,{maxLines:2,pitch:10,col:'#ffd08a',pad:4}); /* 1.0.3: wraps to 2 lines so it fits the 216 px screen */ bar(W/2-50,H/2+30,100,6,a.t/a.dur,'#7ee8ff');cx.restore()}

/* ---- 1.0.4 RUN leaderboards ---- */
function scrRanks(){bgMenu();dim(.6);ttl('LEADERBOARDS',8);
 const tw3=(W-32-8)/3;LB_MODES.forEach((m,i)=>btn('lbm'+i,16+i*(tw3+4),30,tw3,18,m[1],()=>{if(LB.view!==m[0]){LB.view=m[0];Audio_.play('click');lbLoad()}},{col:LB.view===m[0]?'yellow':'grey',sc:1}));
 T(LB.view==='grandprix'?'CUP POINTS - ALL TIME':LB.view==='daily'?"TODAY'S BEST LAP (RESETS MIDNIGHT UTC)":'BEST LAP - ALL TIME',W/2,54,1,'#ffd08a','c',null);
 const top0=66,bot=H-58;panel(12,top0,W-24,bot-top0,'#1a2552');
 const d=LB.data;
 if(LB.loading)T('LOADING...',W/2,top0+40,1,'#cfe0ff','c',null);
 else if(LB.err||!d)fitText('The leaderboard could not be read right now. Try again in a little while.',W/2,top0+36,W-40,{maxLines:3,col:'#fff'});
 else{const top=(d.context&&d.context.topEntries)||d.entries||[];const me=d.context&&d.context.playerEntry;let y=top0+8;
  if(!top.length)fitText('No times yet. Be the first on the board!',W/2,top0+36,W-40,{maxLines:2,col:'#fff'});
  top.slice(0,10).forEach((e,i)=>{const mine=!!(me&&e.profileId===me.profileId);if(mine)R(15,y-3,W-30,12,'#3a4a90');
   T('#'+(e.rank||i+1),20,y,1,'#ffd23c','l',null);T(String(e.username||'PLAYER').toUpperCase().slice(0,12),44,y,1,mine?'#ffd23c':'#fff','l',null);T(lbFmt(LB.view,e.score||0),W-20,y,1,'#a8f5a0','r',null);y+=15});
  if(me&&!top.slice(0,10).some(e=>e.profileId===me.profileId)){y+=4;R(15,y-3,W-30,12,'#3a4a90');T('#'+(me.rank||'?'),20,y,1,'#ffd23c','l',null);T('YOU',44,y,1,'#ffd23c','l',null);T(lbFmt(LB.view,me.score||0),W-20,y,1,'#a8f5a0','r',null)}}
 btn('lbr',W-84,H-30,72,22,'REFRESH',()=>{Audio_.play('click');lbLoad()},{col:'blue',sc:1});
 btn('back',12,H-30,72,22,'BACK',()=>{Audio_.play('back');G.screen=LB.back==='ranks'?'title':LB.back},{col:'grey',sc:2})}

/* Pocket Kart Grand Prix - game flow, ads, input, camera, race drawing, HUD, tutorial and main loop */
const G={screen:'title',world:null,t:0,keys:{},ptr:{down:false},touches:new Map(),lastTapUp:-1e9,itemReq:false,steer:0,acc:0,slowT:0,camX:0,camY:0,
 cup:null,pre:{freeItem:-1},res:null,pod:null,ad:null,lastAdAt:-1e9,curMusic:null,banner:null,bannerT:0,tut:null,toastT:0,toastS:'',accT:0,endT:0,ghost:null,botOpts:null,menuTheme:0,focus:null,navFocus:false,keyWait:null,touchSeen:false,retried:false,cdLast:9};
const adsApi=()=>window.PKAds||{isRunHost(){return false},async isRewardedReady(){return false},async showRewarded(){return false},async showInterstitial(){return false}};
const anl=(n,p)=>{try{window.PKAnalytics&&window.PKAnalytics.recordCustomEvent(n,p||{})}catch(e){}};
function toast(s){G.toastS=s;G.toastT=1.8}
function banner(s,col,t){G.banner={s,col:col||'#ffd23c'};G.bannerT=t||1.4}

/* ---------- ads ---------- */
const ADS_ON=!window.PK_NO_ADS; /* 1.0.4: the itch.io build sets window.PK_NO_ADS so it has no ads at all */
function adPlaceholder(name,dur){return new Promise(res=>{G.ad={name,t:0,dur:dur||1.8,resolve:res}})}
async function watchRewarded(id,name){
 if(!ADS_ON)return false;if(G.ad)return false;anl('rewarded_'+id+'_request');let ok=false;
 try{const A=adsApi();if(A.isRunHost()){ok=!!(await A.showRewarded({adDisplayId:id,adDisplayName:name}))}else ok=await adPlaceholder(name,1.8)}catch(e){ok=false}
 if(ok){G.lastAdAt=performance.now();anl('rewarded_'+id)}return ok}
function adDue(){return SAVE.runsSinceAd>=3&&performance.now()-G.lastAdAt>75000}
async function maybeInterstitial(){
 if(!ADS_ON)return;if(onRun()&&!adsOn())return; /* 1.0.4: no interstitials where RUN reports capabilities.ads false */if(!adDue())return;SAVE.runsSinceAd=0;writeSave();G.lastAdAt=performance.now();anl('interstitial_between_races');
 try{const A=adsApi();if(A.isRunHost()){await A.showInterstitial({adDisplayId:'between_races',adDisplayName:'Between Races'})}else await adPlaceholder('Between Races',1.4)}catch(e){}}
function afterRun(next){maybeInterstitial().then(()=>{Audio_.play('click');next()})}

/* ---------- race flow ---------- */
function resetRaceState(){G.acc=0;G.slowT=0;G.endT=0;G.steer=0;G.itemReq=false;G.touches.clear();G.banner=null;G.cdLast=9;PT.length=0;G.hintT=6}
function startCupRace(o){const cu=G.cup,c=cu.c;resetRaceState();G.retried=!!o.retried;
 const tutorial=!SAVE.tutorial;const seed=(Date.now()&0xffffff)^(c*977+cu.race*131);
 G.world=newRace({course:c*4+cu.race,mode:'cup',racers:lineup(),seed,aiPace:cupPace(c,SAVE.tries[c])*(tutorial?.96:1),turboStart:!!o.turboStart,freeItem:G.pre.freeItem});G.pre.freeItem=-1;
 G.tut=tutorial?{step:0,t:0,st:0}:null;G.ghost=null;G.screen='play';setMusic(CUPS[c].music);anl('race_start',{cup:c,race:cu.race});
 try{window.PKAnalytics&&window.PKAnalytics.trackFunnelStep(2,'race_start','pk_funnel',1)}catch(e){}
 snapCam()}
function startTT(id){resetRaceState();G.ttId=id;G.cup=null;const c=id>>2;
 G.world=newRace({course:id,mode:'tt',laps:3,racers:[{kart:SAVE.eq.kart,isPlayer:true,up:SAVE.up,paint:SAVE.eq.paint,hat:SAVE.eq.hat}],seed:id+1});
 const rec=SAVE.tt[id];G.ghost=rec&&rec.g?decodeGhost(rec.g):null;G.ttBest={lap:rec?rec.lap:1e9,g:null};G.recStart=0;G.tut=null;G.screen='play';G.menuTheme=c;setMusic(CUPS[c].music);snapCam()}
function restartRace(){if(G.world&&G.world.mode==='tt')startTT(G.ttId);else startCupRace({})}
function retryRace(){const r=G.res,cu=G.cup,w=G.world;const back=r.prize*(r.doubled?2:1);SAVE.coins=Math.max(0,SAVE.coins-back);SAVE.totalCoins=Math.max(0,SAVE.totalCoins-back);
 w.order.forEach((ki,i)=>cu.pts[ki]-=POINTS[i]);writeSave();Audio_.play('turbo');startCupRace({turboStart:true,retried:true})}
function quitToMenu(){const tt=G.world&&G.world.mode==='tt';G.world=null;G.cup=null;G.screen=tt?'ttsel':'cups';setMusic('menu')}
function pauseGame(){if(G.screen==='play'&&G.world&&!G.world.over&&!G.ad){G.screen='pause';G.touches.clear();G.keys={};Audio_.play('pause')}}
function resumeGame(){G.screen='play';G.touches.clear();G.keys={};G.itemReq=false}
function updateDaily(st){const m=missionFor(SAVE.daily.d),d=SAVE.daily;if(d.claimed)return;d.prog=Math.min(m.goal,d.prog+(st[m.stat]||0))}
function raceOver(){const w=G.world,P=w.karts[w.player];
 if(w.mode==='tt'){const id=G.ttId,rec=SAVE.tt[id];const best=Math.min(...P.lapTimes);const newLap=!rec||best<rec.lap-1e-6,newTotal=!rec||!rec.total||P.ft<rec.total;
  let bi=P.lapTimes.indexOf(best),st=0;for(let i=0;i<bi;i++)st+=P.lapTimes[i];const lapG=encodeGhost(P.rec.slice(Math.round(st/.1),Math.round((st+best)/.1)));
  const nr={lap:newLap?best:rec.lap,total:newTotal?P.ft:rec.total,g:newLap?lapG:(rec?rec.g:'')};SAVE.tt[id]=nr;
  const prize=25+(newLap&&rec?25:0);SAVE.coins+=prize;SAVE.totalCoins+=prize;SAVE.races++;SAVE.runsSinceAd++;updateDaily({tts:1,turbos:P.mts,pinks:P.pinks});writeSave();
  G.res={id,name:w.co.name,total:P.ft,laps:P.lapTimes.slice(),best,newLap,newTotal,rec:nr.lap,prize};G.screen='ttres';runRaceEndTT(G.res);Audio_.play(newLap?'fanfare':'finish');return}
 const cu=G.cup,pl=P.place;const prize=PRIZE[pl];SAVE.coins+=prize;SAVE.totalCoins+=prize;SAVE.races++;if(pl===0)SAVE.wins++;SAVE.runsSinceAd++;
 cu.lastPlace=new Array(8);w.order.forEach((ki,i)=>{cu.pts[ki]+=POINTS[i];cu.lastPlace[ki]=i});
 updateDaily({races:1,wins:pl===0?1:0,podiums:pl<3?1:0,pinks:P.pinks,turbos:P.mts,hits:P.hits,boxes:P.boxes,passes:P.passes});writeSave();
 G.res={place:pl,prize,doubled:false,retried:G.retried,best:P.bestLap<1e8?P.bestLap:0};G.screen='result';runDailyLap(P.bestLap,P.ft,G.cup?G.cup.c*4+G.cup.race:0);anl('race_end',{cup:cu.c,race:cu.race,place:pl+1})}
function finishCup(){const cu=G.cup,c=cu.c;const ord=standings();const rank=ord.findIndex(o=>o.i===4);const trophy=rank<3?3-rank:0;const prev=SAVE.cups[c];
 const bonus=CUP_PRIZE[trophy];SAVE.coins+=bonus;SAVE.totalCoins+=bonus;SAVE.cups[c]=Math.max(prev,trophy);SAVE.tries[c]=trophy?0:Math.min(4,(SAVE.tries[c]||0)+1);SAVE.stars[c]=Math.max(SAVE.stars[c]||0,trophy);writeSave();
 G.pod={c,ord,rank,trophy,bonus,pts:cu.pts[4],unlocked:prev===0&&trophy>0&&c<3};G.screen='podium';G.world=null;setMusic('menu');Audio_.play(trophy?'fanfare':'lose');if(trophy)vibrate(60);anl('cup_end',{cup:c,trophy});runCupEnd(G.pod)}
function setMusic(n){G.curMusic=n;Audio_.music(n)}
/* ghost: 6 base-36 chars per 0.1 s sample (x, y, heading) */
function encodeGhost(a){return a.map(s=>s.map(v=>clamp(v,0,1295).toString(36).padStart(2,'0')).join('')).join('')}
function decodeGhost(s){const r=[];for(let i=0;i+6<=s.length;i+=6)r.push([parseInt(s.substr(i,2),36),parseInt(s.substr(i+2,2),36),parseInt(s.substr(i+4,2),36)]);return r}

/* ---------- events -> sound, particles, juice ---------- */
function near(w,x,y){return Math.abs(x-G.camX)<VW*.7&&Math.abs(y-G.camY)<H*.7}
function onEvents(w){const P=w.player>=0?w.karts[w.player]:null;
 for(const e of w.ev){const k=e.k>=0?w.karts[e.k]:null,isP=k&&k.isP;
  switch(e.t){
   case'go':Audio_.play('go');banner('GO!','#7dff9a',.8);vibrate(30);break;
   case'hop':if(isP)Audio_.play('hop',.6);break;
   case'dlv':if(isP&&e.lv>=0){Audio_.play('spark'+(e.lv+1),.7);vibrate(8)}break;
   case'mt':if(isP){Audio_.play('mt');vibrate(15);spawn(10+e.lv*6,k.x-Math.cos(k.a)*8,k.y-Math.sin(k.a)*8,{cols:[DRIFT_COL[e.lv],'#fff'],s0:20,s1:50,l0:.2,l1:.3,sz:2,sq:1})}else if(near(w,k.x,k.y))Audio_.play('mt',.25);break;
   case'pad':if(isP){Audio_.play('pad');shake=Math.max(shake,1.5)}break;
   case'box':if(near(w,e.x,e.y)){Audio_.play('box',isP?1:.35);spawn(10,e.x,e.y,{cols:['#ee5a4a','#ffd23c','#4fd05a','#4a8fe8','#c06aff'],s0:20,s1:40,l0:.25,l1:.3,sz:2,sq:1})}break;
   case'gotitem':if(isP)Audio_.play('gotitem');break;
   case'use':if(isP||near(w,k.x,k.y))Audio_.play(e.item==='magnet'?'magnet':e.item,isP?1:.4);if(isP&&e.item==='turbo'){shake=Math.max(shake,2);vibrate(20)}break;
   case'turbo':if(isP){Audio_.play('turbo');banner('TURBO START!','#ff9a3a',1)}break;
   case'bounce':if(near(w,e.x,e.y))Audio_.play('bounce',.4);break;
   case'hit':if(isP){Audio_.play('hit');shake=6;flash=.5;flashCol='#ffffff';vibrate(70)}else if(near(w,k.x,k.y))Audio_.play('hit',.35);spawn(12,k.x,k.y,{cols:['#ffd23c','#ffffff','#ff9a3a'],s0:30,s1:50,l0:.3,l1:.3,sz:2,sq:1});
    if(P&&e.by===P.i&&!isP){floatText('HIT!',k.x,k.y-12,'#7dff9a')}break;
   case'pophit':break;
   case'shieldpop':if(isP||near(w,k.x,k.y))Audio_.play('shieldpop',isP?1:.4);spawn(10,k.x,k.y,{col:'#a8e0ff',s0:30,s1:30,l0:.2,l1:.2,sz:2,sq:1});break;
   case'bump':Audio_.play('bump',.6);shake=Math.max(shake,2);vibrate(15);break;
   case'wall':if(isP){Audio_.play('wall',clamp(e.imp/80,.3,1));shake=Math.max(shake,clamp(e.imp/20,1.5,5));vibrate(25);spawn(6,k.x,k.y,{cols:['#ffd23c','#ffffff'],s0:20,s1:40,l0:.15,l1:.2,sz:1})}break;
   case'lap':if(isP&&!k.finished){if(e.lap===w.laps-1){banner('FINAL LAP!','#ff5ad0',1.6);Audio_.play('finallap')}else{banner('LAP '+(e.lap+1),'#ffd23c',1.1);Audio_.play('lap')}}
    if(isP&&w.mode==='tt'){const samples=k.rec.slice(G.recStart);G.recStart=k.rec.length;if(e.time<G.ttBest.lap){G.ttBest={lap:e.time,g:encodeGhost(samples)};G.ghost=samples.map(s=>s.slice());if(e.lap<w.laps)banner('NEW BEST LAP!','#7dff9a',1.2)}}
    break;
   case'finish':if(isP){const pl=k.place;banner(w.mode==='tt'?'FINISH!':ordinal(pl+1)+'!',pl===0?'#ffd23c':'#ffffff',3);Audio_.play(pl<3||w.mode==='tt'?'finish':'lose');vibrate(50)}break;
   case'photo':G.slowT=1.6;flash=.8;flashCol='#ffffff';Audio_.play('photo');banner('PHOTO FINISH!','#ffffff',1.8);break;
   case'pass':Audio_.play('pass',.5);break;
   case'respawn':if(isP)Audio_.play('respawn');break;
   case'turnaround':if(isP)Audio_.play('respawn',.7);break}}}

/* ---------- input ---------- */
function toGame(ev){const r=cv.getBoundingClientRect();return[(ev.clientX-r.left)/CSS,(ev.clientY-r.top)/CSS]}
const PAUSE_R=()=>({x:VW-25,y:3,w:22,h:22});
const ITEM_R=()=>({x:4,y:4,w:34,h:34});
const inR=(gx,gy,r,p)=>gx>=r.x-p&&gx<r.x+r.w+p&&gy>=r.y-p&&gy<r.y+r.h+p;
function pDown(ev){
 G.navFocus=false;
 Audio_.init();Audio_.resume();if(Audio_.ready&&!G.audioStarted){G.audioStarted=true;Audio_.prerender(['menu','backyard']);Audio_.music(G.curMusic||'menu',true)}
 if(ev.pointerType==='touch')G.touchSeen=true;
 const[gx,gy]=toGame(ev);if(G.ad)return;
 if(G.screen==='play'){const w=G.world;ev.preventDefault();
  if(inR(gx,gy,PAUSE_R(),4)){pauseGame();return}
  if(inR(gx,gy,ITEM_R(),4)){G.itemReq=true;return}
  const now=performance.now();const drift=now-G.lastTapUp<350||G.touches.size>=1;
  G.touches.set(ev.pointerId,{x0:gx,y0:gy,x:gx,y:gy,t0:now,drift,drag:false});try{cv.setPointerCapture(ev.pointerId)}catch(e){}return}
 const P=G.ptr;P.down=true;P.sx=gx;P.sy=gy;P.moved=0;P.id=ev.pointerId;try{cv.setPointerCapture(ev.pointerId)}catch(e){}
 const h=hitAt(gx,gy);UI.press=h?{id:h.id,in:true,h}:null;P.scrollY0=UI.scroll.shop||0;P.inList=G.screen==='garage'&&G.listRect&&gy>=G.listRect.y&&gy<G.listRect.y+G.listRect.h}
function pMove(ev){const[gx,gy]=toGame(ev);
 const t=G.touches.get(ev.pointerId);if(t){t.x=gx;t.y=gy;if(Math.abs(gx-t.x0)>10)t.drag=true;return}
 const P=G.ptr;if(!P.down||ev.pointerId!==P.id)return;P.moved=Math.max(P.moved,Math.abs(gx-P.sx)+Math.abs(gy-P.sy));
 if(P.inList&&P.moved>5){UI.scroll.shop=(P.scrollY0||0)-(gy-P.sy);if(UI.press)UI.press.in=false;return}
 if(UI.press){const h=UI.press.h;UI.press.in=gx>=h.x&&gx<h.x+h.w&&gy>=h.y&&gy<h.y+h.h}}
function pUp(ev){const t=G.touches.get(ev.pointerId);
 if(t){G.touches.delete(ev.pointerId);const dur=performance.now()-t.t0,dx=t.x-t.x0,dy=t.y-t.y0;
  if(dur<350&&dy<-34&&Math.abs(dy)>Math.abs(dx)*1.2)G.itemReq=true;else if(dur<220&&Math.abs(dx)+Math.abs(dy)<12)G.lastTapUp=performance.now();return}
 const P=G.ptr;if(!P.down||(ev&&ev.pointerId!==P.id))return;P.down=false;
 const pr=UI.press;UI.press=null;if(pr&&pr.in&&pr.h.cb&&!(P.inList&&P.moved>5)){pr.h.cb()}}
function touchInput(){let steer=0,drift=false,first=null;for(const t of G.touches.values()){if(!first||t.t0<first.t0)first=t;if(t.drift)drift=true}
 if(first){if(first.drag)steer=clamp((first.x-first.x0)/26,-1,1);else steer=first.x<VW/2?-1:1}return{steer,drift,active:!!first,drag:!!(first&&first.drag)}}
cv.addEventListener('pointerdown',e=>{e.preventDefault();pDown(e)});
cv.addEventListener('pointermove',e=>{e.preventDefault();pMove(e)});
cv.addEventListener('pointerup',e=>{e.preventDefault();pUp(e)});
cv.addEventListener('pointercancel',e=>{pUp(e)});
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('wheel',e=>{if(G.screen==='garage'){UI.scroll.shop=(UI.scroll.shop||0)+e.deltaY*.5;e.preventDefault()}},{passive:false});
/* ---------- keyboard (1.0.2: bindings are changeable in SETTINGS > CONTROLS; defaults = the 1.0.1 keys) ---------- */
const KEYLET={arrowleft:'ArrowLeft',arrowright:'ArrowRight',arrowup:'ArrowUp',arrowdown:'ArrowDown',arrowLeft:'ArrowLeft',' ':'Space',escape:'Escape'};
function codeOf(e){if(e.code)return e.code;const k=e.key||'';if(KEYLET[k])return KEYLET[k];if(KEYLET[k.toLowerCase()])return KEYLET[k.toLowerCase()];
 if(k.length===1&&/[a-z]/i.test(k))return 'Key'+k.toUpperCase();if(k.length===1&&/[0-9]/.test(k))return 'Digit'+k;return k}
function keyActs(code){const r=[];for(const a of KACT)if(SAVE.keys[a]&&SAVE.keys[a].includes(code))r.push(a);return r}
const ACTKEY={left:'L',right:'R',brake:'B',drift:'D'};
function bindKey(code){ // assign a pressed key to the slot waiting in the CONTROLS screen; a key moves if it was used elsewhere
 const kw=G.keyWait;G.keyWait=null;if(!kw)return;const prev=SAVE.keys[kw.a][kw.s];
 for(const a of KACT)for(let s2=0;s2<2;s2++)if(SAVE.keys[a][s2]===code&&!(a===kw.a&&s2===kw.s))SAVE.keys[a][s2]=prev;
 SAVE.keys[kw.a][kw.s]=code;writeSave();Audio_.play('click')}
addEventListener('keydown',e=>{Audio_.init();Audio_.resume();if(Audio_.ready&&!G.audioStarted){G.audioStarted=true;Audio_.prerender(['menu','backyard']);Audio_.music(G.curMusic||'menu',true)}
 const code=codeOf(e);
 if(G.keyWait&&G.screen==='controls'){e.preventDefault();if(code!=='Escape')bindKey(code);else G.keyWait=null;return}
 const acts=keyActs(code);const k=acts.map(a=>ACTKEY[a]).find(Boolean);
 if(k){e.preventDefault();G.keys[k]=true;if(G.screen==='play'||e.repeat)return}
 const legacyItem=!acts.length&&(code==='KeyX'||code==='ShiftRight')&&!KACT.some(a=>SAVE.keys[a].includes(code));
 if(acts.includes('item')||legacyItem){if(G.screen==='play'){if(!e.repeat)G.itemReq=true;e.preventDefault();return}}
 if(e.repeat)return;
 if(acts.includes('pause')||(!acts.length&&(code==='Escape'||code==='KeyP')&&!KACT.some(a=>SAVE.keys[a].includes(code)))){e.preventDefault();if(G.ad)return;
  if(G.screen==='play')pauseGame();else if(G.screen==='pause')resumeGame();
  else if(['cups','garage','ttsel','daily','settings','how','controls'].includes(G.screen)){G.screen=G.screen==='garage'&&G.garageBack==='prerace'?'prerace':G.screen==='controls'?'settings':'title'}else if(G.screen==='confirm')G.screen=G.confirm.back||'settings';return}
 if(G.screen==='play')return;
 // menu navigation with the bound steer / drift keys (and Enter)
 const nav=acts.includes('left')?'left':acts.includes('right')?'right':acts.includes('brake')?'down':(code==='ArrowUp'||code==='KeyW')&&!acts.length?'up':null;
 if(nav){e.preventDefault();menuNav(nav);return}
 if((code==='Enter'||acts.includes('drift'))&&!G.ad){e.preventDefault();menuNav('ok')}});
addEventListener('keyup',e=>{const code=codeOf(e);for(const a of keyActs(code))if(ACTKEY[a])G.keys[ACTKEY[a]]=false});
/* ---------- gamepad (1.0.2): left stick (analog) or d-pad steers, A / right trigger drift, X / B / left trigger item,
   Y or down brake, Start pause. In menus: d-pad / stick moves the highlight, A selects, B goes back ---------- */
const PAD={steer:0,dig:false,drift:false,brake:false,item:false,connected:false,prev:{},rep:0};
function readPad(){let pads=[];try{pads=navigator.getGamepads?navigator.getGamepads():[]}catch(e){}const p=pads&&Array.from(pads).find(x=>x&&x.connected);if(p)return p;try{const R=window.PKRun;if(R&&R.pad)return R.pad()}catch(e){}return null} /* 1.0.4: RUN gamepad API fallback (Steam Deck / phone controllers inside RUN) */
function pollPad(dt){const p=readPad();PAD.connected=!!p;if(!p){PAD.steer=0;PAD.drift=false;PAD.brake=false;PAD.item=false;return}
 const b=i=>!!(p.buttons[i]&&p.buttons[i].pressed);const ax=(p.axes&&p.axes[0])||0;
 const dl=b(14),dr=b(15);let st=0,dig=false;
 if(dl||dr){st=(dr?1:0)-(dl?1:0);dig=true}else if(Math.abs(ax)>.18){st=clamp((ax-Math.sign(ax)*.18)/.77,-1,1)}
 PAD.steer=st;PAD.dig=dig;PAD.drift=b(0)||b(7);PAD.itemEdge=b(2)||b(6);PAD.brake=b(3)||b(13); // item: X / left trigger; B is Back in menus
 const cur={a:b(0),b:b(1),x:b(2),start:b(9),up:b(12)||((p.axes&&p.axes[1])||0)<-.55,down:b(13)||((p.axes&&p.axes[1])||0)>.55,left:dl||ax<-.55,right:dr||ax>.55,item:PAD.itemEdge};
 const edge=k=>cur[k]&&!PAD.prev[k];
 if(Object.values(cur).some(Boolean)){Audio_.init();Audio_.resume()}
 if(G.keyWait){PAD.prev=cur;return}
 if(G.screen==='play'){if(edge('x')||edge('item'))G.itemReq=true;if(edge('start'))pauseGame()}
 else if(!G.ad){
  PAD.rep-=dt;let dir=null;for(const d of['up','down','left','right']){if(edge(d)){dir=d;PAD.rep=.38}else if(cur[d]&&PAD.rep<=0){dir=d;PAD.rep=.16}}
  if(dir&&G.screen!=='play')menuNav(dir);
  if(edge('a')){if(G.screen==='pause')menuNav('ok');else menuNav('ok')}
  if(edge('b'))menuNav('back');
  if(edge('start')&&G.screen==='pause')resumeGame()}
 PAD.prev=cur}
/* menu focus: moves a highlight between the buttons on the current screen */
function menuButtons(){return UI.hits.filter(h=>h.cb&&!h.dis&&h.id!=='dp')}
function menuNav(k){if(G.ad)return;G.navFocus=true;const hs=menuButtons();
 if(k==='back'){const b=hs.find(h=>h.id==='back'||h.id==='no'||h.id==='resume'||h.id==='menu');
  if(G.screen==='pause'){resumeGame();return}
  if(b){b.cb();return}
  if(['cups','garage','ttsel','daily','settings','how','controls'].includes(G.screen)){G.screen=G.screen==='garage'&&G.garageBack==='prerace'?'prerace':G.screen==='controls'?'settings':'title'}return}
 if(!hs.length)return;
 let f=hs.find(h=>h.id===G.focus);
 if(k==='ok'){if(!f){ // no highlight yet: use the natural main action of the screen
   const pref={title:'gp',prerace:'go',result:'next',podium:'ok',pause:'rs2',ttres:'again'}[G.screen];const m=pref&&hs.find(h=>h.id===pref);
   if(m){m.cb();return}G.focus=hs[0].id;return}
  f.cb();return}
 if(!f){G.focus=hs[0].id;Audio_.play('click',.35);return}
 const d={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[k];if(!d)return;const fx=f.x+f.w/2,fy=f.y+f.h/2;let best=null,bs=1e9;
 for(const h of hs){if(h===f)continue;const dx=h.x+h.w/2-fx,dy=h.y+h.h/2-fy;const along=dx*d[0]+dy*d[1];if(along<=2)continue;const side=Math.abs(dx*d[1])+Math.abs(dy*d[0]);const sc=along+side*2.5;if(sc<bs){bs=sc;best=h}}
 if(best){G.focus=best.id;Audio_.play('click',.35)}}
addEventListener('blur',()=>{G.keys={};pauseGame()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){G.keys={};pauseGame();Audio_.suspend()}else Audio_.resume()});
addEventListener('resize',resize);

/* ---------- camera + race drawing ---------- */
function camTarget(){const w=G.world,k=w.karts[Math.max(0,w.player)];const la=VW>W+40?34:44;return[k.x+Math.cos(k.mv)*Math.min(la,k.v*.4),k.y+Math.sin(k.mv)*Math.min(la,k.v*.4)]}
function snapCam(){const[x,y]=camTarget();G.camX=x;G.camY=y}
function drawRaceFrame(){const w=G.world;if(!w)return;const co=w.co,th=co.theme;cx.setTransform(1,0,0,1,0,0);
 const sx=Math.round(shake>0?(Math.random()-.5)*shake*2:0),sy=Math.round(shake>0?(Math.random()-.5)*shake*2:0);
 const ox=Math.round(VW/2-G.camX)+sx,oy=Math.round(H*.52-G.camY)+sy;
 G.rox=ox;G.roy=oy;
 cx.save();cx.translate(ox,oy);cx.fillStyle=bgPattern(th);cx.fillRect(-ox,-oy,VW,H);cx.restore();cx.drawImage(courseImage(co),ox,oy);
 const t=G.t;
 co.boxes.forEach((b,bi)=>{if(w.mode==='tt')return;const p=co.pts[b.i],n=co.nor[b.i];const x=p[0]+n[0]*b.lat+ox,y=p[1]+n[1]*b.lat+oy;if(x<-10||y<-10||x>VW+10||y>H+10)return;
  if(w.boxT[bi]<=0)drawItemBox(Math.round(x),Math.round(y),t);else if(w.boxT[bi]<.4){R(x-2,y-2,4,4,'#ffffff')}});
 for(const h of w.haz){const x=Math.round(h.x+ox),y=Math.round(h.y+oy);R(x-7,y-4,14,8,'#1a1a2a');R(x-5,y-5,10,10,'#1a1a2a');R(x-6,y-3,12,6,'#3a3a5a');R(x-3,y-2,3,1,'#7a7aa8')}
 // ghost
 if(G.ghost&&w.mode==='tt'&&w.t>0){const P=w.karts[w.player];const gt=(w.t-P.lapStart)/.1;const i=Math.floor(gt);if(i>=0&&i<G.ghost.length-1&&!P.finished){const a=G.ghost[i],b=G.ghost[i+1],f=gt-i;const gx=a[0]+(b[0]-a[0])*f,gy=a[1]+(b[1]-a[1])*f;
  cx.globalAlpha=.45;cx.drawImage(kartSprite(SAVE.eq.kart,SAVE.eq.paint,SAVE.eq.hat,dirOf(a[2]/20)),Math.round(gx+ox-KS/2),Math.round(gy+oy-KS/2));cx.globalAlpha=1;T('GHOST',Math.round(gx+ox),Math.round(gy+oy-16),1,'#a8e0ff','c',null)}}
 const ks=w.karts.slice().sort((a,b)=>a.y-b.y);
 for(const k of ks){const x=Math.round(k.x+ox),y=Math.round(k.y+oy);if(x<-20||y<-20||x>VW+20||y>H+20)continue;const hop=k.hop>0?Math.round(Math.sin((1-k.hop/.15)*Math.PI)*3):0;
  cx.globalAlpha=.3;R(x-6,y-3,12,7,'#000000');cx.globalAlpha=1;
  if(k.boost>0){const bx=x-Math.cos(k.a)*10,by=y-Math.sin(k.a)*10;const f=Math.floor(t*30)%2;R(bx-2-f,by-2-f,4+f*2,4+f*2,'#ff9a3a');R(bx-1,by-1,2,2,'#ffff9a')}
  cx.drawImage(kartSprite(k.kart,k.paint,k.hat,dirOf(k.a)),x-KS/2,y-KS/2-hop);
  if(k.drift&&k.dlv>=0){const c=DRIFT_COL[k.dlv];for(const s of[-1,1]){const wx=x-Math.cos(k.a)*6+Math.cos(k.a+1.57)*5*s,wy=y-Math.sin(k.a)*6+Math.sin(k.a+1.57)*5*s;if(Math.random()<.7)R(wx-1+(Math.random()*3|0)-1,wy-1+(Math.random()*3|0)-1,2,2,Math.random()<.3?'#ffffff':c)}}
  if(k.shield>0&&(k.shield>2||Math.floor(t*8)%2)){cx.strokeStyle='#a8e0ff';cx.lineWidth=1;cx.beginPath();cx.arc(x+.5,y+.5,11,0,7);cx.stroke();R(x-6,y-8,2,2,'#ffffff')}
  if(k.magnet>0&&Math.floor(t*10)%2){R(x-1,y-14,3,3,'#ee5a4a')}
  if(k.spin>0){for(let i=0;i<3;i++){const a=t*8+i*2.1;R(x+Math.cos(a)*8,y-12+Math.sin(a)*3,2,2,'#ffd23c')}}
  if(k.isP&&w.mode!=='tt'){R(x-2,y-18-hop,5,1,'#ffd23c');R(x-1,y-17-hop,3,1,'#ffd23c');R(x,y-16-hop,1,1,'#ffd23c')}}
 for(const p of w.proj){const x=Math.round(p.x+ox),y=Math.round(p.y+oy);if(p.t==='bolt'){const f=Math.floor(t*20)%2;R(x-3,y-3,6,6,OUT);R(x-2,y-2,4,4,f?'#ffd23c':'#fff6a0')}else drawItemIcon('duck',x,y,1)}
 cx.save();cx.translate(ox,oy);drawParticles(0);cx.restore();
 if(flash>0){cx.globalAlpha=clamp(flash,0,1)*.6;R(0,0,VW,H,flashCol);cx.globalAlpha=1}}
function drawTrackArrow(x,y,a,col){cx.save();cx.translate(Math.round(x),Math.round(y));cx.rotate(a);
 // pixel arrow pointing +x (then rotated to the track direction): shaft + head, dark outline
 const px=(pts,c)=>{cx.fillStyle=c;cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath();cx.fill()};
 const shape=[[-11,-2],[3,-2],[3,-6],[12,0],[3,6],[3,2],[-11,2]];
 cx.save();cx.translate(1,1);px(shape,OUT);cx.restore();px(shape,col);cx.restore()}
function drawHUD(){const w=G.world,P=w.karts[w.player],t=G.t;
 // item slot
 const ir=ITEM_R();R(ir.x-1,ir.y-1,ir.w+2,ir.h+2,OUT);R(ir.x,ir.y,ir.w,ir.h,'#1a2552');R(ir.x+1,ir.y+1,ir.w-2,ir.h-2,'#26305e');
 if(P.roll>0)drawItemIcon(ITEMS[Math.floor(t*14)%6].id,ir.x+17,ir.y+18,2);else if(P.item>=0){drawItemIcon(ITEMS[P.item].id,ir.x+17,ir.y+18,2);if(P.itemN>1)T('X'+P.itemN,ir.x+ir.w-2,ir.y+ir.h-8,1,'#fff','r')}
 // lap + time
 T('LAP '+Math.min(w.laps,P.lap+1)+'/'+w.laps,VW/2,6,2,'#fff','c');T(fmtTime(Math.max(0,P.finished?P.ft:w.t)),VW/2,24,1,'#ffd23c','c');
 // pause
 const pr=PAUSE_R();R(pr.x-1,pr.y-1,pr.w+2,pr.h+2,OUT);R(pr.x,pr.y,pr.w,pr.h,'#26305e');R(pr.x+7,pr.y+6,3,10,'#fff');R(pr.x+13,pr.y+6,3,10,'#fff');
 // mini map
 const mw=VW>W+40?70:50,mh=VW>W+40?70:62;drawMiniMap(w.co,VW-mw-4,30,mw,mh,w);
 // position
 if(w.mode!=='tt'){const pl=P.place+1;const big=String(pl);T(big,8,H-34,4,pl===1?'#ffd23c':pl<=3?'#ffffff':'#ffb0a0','l',{c:'#10163a'});T(ordinal(pl).slice(-2)+'/8',8+tw(big,4)+6,H-20,1,'#fff','l')/* 1.0.3: clear gap after the big position digit (its 2 px shadow used to touch the suffix) */}
 else if(G.ghost){T('GHOST '+fmtTime(SAVE.tt[G.ttId]?SAVE.tt[G.ttId].lap:0),8,H-14,1,'#a8e0ff','l')}
 // drift charge meter
 if(P.drift){const f=clamp(P.dch/DRIFT_LV[2],0,1);const c=P.dlv>=0?DRIFT_COL[P.dlv]:'#7a86a8';bar(VW/2-30,H-12,60,4,f,c)}
 // countdown
 if(w.t<0){const n=Math.ceil(-w.t);T(String(n),VW/2,H*.32,6,'#ffffff','c',{c:'#c8343a'})}
 if(G.bannerT>0&&G.banner){const a=clamp(G.bannerT*3,0,1);cx.globalAlpha=a;T(G.banner.s,VW/2,H*.27,G.banner.s.length>10?2:3,G.banner.col,'c',{c:'#10163a'});cx.globalAlpha=1}
 // 1.0.2 wrong-way warning: appears quickly (0.3 s) with an arrow toward the track direction (screen = world, camera is north-up)
 const wrongShow=(P.wrong>.3||P.autoTurn>0||P.edgeT>.3)&&!P.finished&&w.t>0;
 if(wrongShow){const ta=Math.atan2(w.co.tan[P.idx][1],w.co.tan[P.idx][0]);const blink=Math.floor(t*4)%2;
  const wy=Math.round(H*.36);const pw=Math.min(VW-16,132);panel(VW/2-pw/2,wy-6,pw,40,blink?'#5a1020':'#3a0c18');
  T('WRONG WAY!',VW/2,wy,2,'#ff5a5a','c',{c:'#10163a'});
  drawTrackArrow(VW/2,wy+24,ta,blink?'#ffffff':'#ffd23c');
  // arrow above the kart, pointing along the track
  const kx=Math.round(P.x+G.rox),ky=Math.round(P.y+G.roy);drawTrackArrow(kx+Math.round(Math.cos(ta)*30),ky+Math.round(Math.sin(ta)*30),ta,'#ffd23c')}
 // phone steering hint
 if(G.touchSeen&&G.hintT>0&&w.t<6){cx.globalAlpha=.35;T('<',22,H-60,3,'#fff','c');T('>',VW-22,H-60,3,'#fff','c');cx.globalAlpha=1}
 if(G.tut)drawTutorial()}
/* ---------- tutorial ---------- */
const TUT=[['STEER: HOLD THE LEFT OR','RIGHT SIDE OF THE SCREEN','STEER: ARROWS OR A / D'],['DRIFT: TAP, THEN HOLD','WHILE TURNING','DRIFT: HOLD SPACE WHILE TURNING'],['KEEP DRIFTING FOR SPARKS,','LET GO FOR A MINI-TURBO!','LET GO FOR A MINI-TURBO!'],['DRIVE THROUGH THE','? BOXES FOR AN ITEM','DRIVE THROUGH ? BOXES'],['USE IT: TAP THE ITEM BOX','(TOP LEFT) OR SWIPE UP','USE IT: PRESS E OR SHIFT']];
function tutorialStep(w,dt){const TU=G.tut;if(!TU)return;const P=w.karts[w.player];TU.t+=dt;if(w.t<0)return;
 const s=TU.step;if(s===0){if(Math.abs(G.steer)>.5)TU.st+=dt;if(TU.st>1||TU.t>7)next()}
 else if(s===1){if(P.dlv>=0||TU.t>12)next()}else if(s===2){if(P.mts>0||TU.t>10)next()}else if(s===3){if(P.item>=0||P.roll>0||TU.t>16)next()}else if(s===4){if((P.item<0&&P.roll<=0)||TU.t>12)next()}
 function next(){TU.step++;TU.t=0;TU.st=0;Audio_.play('star',.5);if(TU.step>=TUT.length){G.tut=null;SAVE.tutorial=true;writeSave();toast('TUTORIAL DONE! WIN THE CUP!')}}}
function drawTutorial(){const TU=G.tut;if(!TU||G.world.t<0)return;const m=TUT[TU.step];const lines=G.touchSeen?[m[0],m[1]]:[m[2]];const y=Math.round(H*.62);
 const ww=Math.max(...lines.map(l=>tw(l,1)))+16;panel(VW/2-ww/2,y,ww,lines.length*11+8,'#1a2552');lines.forEach((l,i)=>T(l,VW/2,y+5+i*11,1,i===0?'#ffd23c':'#fff','c',null))}

/* ---------- update ---------- */
function playUpdate(dt){const w=G.world;
 // inputs
 const ti=touchInput();let tgt=0,dig=false;if(G.keys.L)tgt-=1;if(G.keys.R)tgt+=1;if(tgt)dig=true;let drift=!!G.keys.D;
 const padSteer=PAD.steer;if(padSteer){tgt=padSteer;dig=PAD.dig}if(PAD.drift)drift=true;
 if(ti.active){tgt=ti.steer;drift=drift||ti.drift;G.hintT-=dt;dig=!ti.drag}
 if(ti.active&&ti.drag||padSteer&&!PAD.dig)G.steer=tgt;else G.steer+=clamp(tgt-G.steer,-dt*9,dt*9);
 const pin={steer:G.steer,drift,brake:!!G.keys.B||PAD.brake,item:false,dig};
 if(G.slowT>0)G.slowT-=dt;const scale=G.slowT>0?.3:1;
 const cdPrev=Math.ceil(-w.t);
 G.acc+=dt*scale;let n=0;while(G.acc>=DT&&n<5){G.acc-=DT;n++;if(G.itemReq){pin.item=true;G.itemReq=false}else pin.item=false;
  stepRace(w,pin,G.botOpts);onEvents(w);if(w.over)break}
 if(n>=5)G.acc=0;
 const cd=Math.ceil(-w.t);if(w.t<0&&cd!==G.cdLast&&cd>=1&&cd<=3){G.cdLast=cd;Audio_.play('count')}
 tutorialStep(w,dt);
 const[cx_,cy_]=camTarget();const f=Math.min(1,dt*7);G.camX+=(cx_-G.camX)*f;G.camY+=(cy_-G.camY)*f;
 // drift smoke for the player
 const P=w.karts[w.player];if(P.drift&&P.dlv<0&&Math.random()<.5)spawn(1,P.x-Math.cos(P.a)*7,P.y-Math.sin(P.a)*7,{col:'#d8dce8',s0:5,s1:10,l0:.2,l1:.2,sz:2,sq:1});
 if(P.off&&P.v>40&&Math.random()<.4)spawn(1,P.x,P.y,{col:w.co.theme.off2,s0:5,s1:10,l0:.2,l1:.2,sz:2,sq:1});
 stepParticles(dt*scale);if(G.bannerT>0)G.bannerT-=dt;
 if(w.over){G.endT+=dt;if(G.endT>.9)raceOver()}}
function update(dt){
 pollPad(dt);
 if(G.toastT>0)G.toastT-=dt;
 if(G.ad){G.ad.t+=dt;if(G.ad.t>=G.ad.dur){const r=G.ad.resolve;G.ad=null;r(true)}return}
 if(G.screen==='play')playUpdate(dt);
 else if(G.screen==='pause'||G.screen==='result'||G.screen==='ttres'){if(G.screen!=='pause')stepParticles(dt)}
 else{stepParticles(dt);if(G.curMusic!=='menu'&&!G.world)setMusic('menu');if(!G.cup&&!['ttsel'].includes(G.screen))G.menuTheme=0}}
function draw(){UI.hits=[];cx.setTransform(1,0,0,1,0,0);
 if(G.screen==='play'){drawRaceFrame();drawHUD()}
 else if(G.screen==='pause')scrPause();else if(G.screen==='result')scrRaceResult();else if(G.screen==='ttres')scrTTResult();
 else{cx.setTransform(1,0,0,1,UI.ox,0);switch(G.screen){
  case'title':scrTitle();break;case'cups':scrCups();break;case'prerace':scrPrerace();break;case'podium':scrPodium();break;case'garage':scrGarage();break;case'ttsel':scrTTSel();break;
  case'daily':scrDaily();break;case'settings':scrSettings();break;case'controls':scrControls();break;case'confirm':scrConfirm();break;case'how':scrHow();break;case'ranks':scrRanks();break}
  drawParticles(0)}
 cx.setTransform(1,0,0,1,UI.ox,0);
 if(G.toastT>0){const a=clamp(G.toastT*3,0,1);cx.globalAlpha=a;const s=G.toastS;const ww=tw(s,1)+14;panel(W/2-ww/2,H-52,ww,14,'#10163a');T(s,W/2,H-49,1,'#fff','c',null);cx.globalAlpha=1}
 if(G.navFocus&&G.focus&&G.screen!=='play'){const f=UI.hits.find(h=>h.id===G.focus);if(f){const a=Math.floor(G.t*4)%2?'#ffffff':'#ffd23c';cx.setTransform(1,0,0,1,0,0);
   R(f.x-3,f.y-3,f.w+6,2,a);R(f.x-3,f.y+f.h+1,f.w+6,2,a);R(f.x-3,f.y-3,2,f.h+6,a);R(f.x+f.w+1,f.y-3,2,f.h+6,a)}else G.focus=null}
 if(G.ad){UI.hits=[];scrAd()}cx.setTransform(1,0,0,1,0,0)}
let last=0;
function frame(ts){requestAnimationFrame(frame);const dt=Math.min(.05,Math.max(0,(ts-last)/1000));last=ts;G.t+=dt;update(dt);draw()}
async function boot(){try{if(window.PKReady)await Promise.race([window.PKReady,sleepMs(6000)])}catch(e){}
 try{await initCloudSave()}catch(e){}
 try{runPauseHook()}catch(e){}
 loadSave();writeSave();resize();G.curMusic='menu';try{window.PKAnalytics&&window.PKAnalytics.trackFunnelStep(1,'boot','pk_funnel',1)}catch(e){}
 setTimeout(resize,50);requestAnimationFrame(t=>{last=t;frame(t)});try{runIntentBoot()}catch(e){}}
boot();

})();
