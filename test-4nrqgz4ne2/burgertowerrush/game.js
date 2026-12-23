(()=>{
/* Burger Tower Rush - base: canvas, bitmap font, text, particles, UI widgets (shared Retro Gaming Dad pixel kit) */
const cv=document.getElementById('c'),cx=cv.getContext('2d');
let H=384,CSS=1,CW=216;
function resize(){const vw=innerWidth,vh=innerHeight,asp=vh/vw,full=384/216;
 H=asp>=full?clamp(Math.round(W*asp),384,470):384;
 const cw=Math.min(vw,vh*W/H),ch=cw*H/W;CSS=cw/W;CW=cw;
 cv.width=W;cv.height=H;cv.style.width=cw+'px';cv.style.height=ch+'px';cv.style.left=((vw-cw)/2)+'px';cv.style.top=((vh-ch)/2)+'px';
 const wide=vw-cw>260;document.body.classList.toggle('wide',wide);
 cx.imageSmoothingEnabled=false;if(typeof G!=='undefined'&&G.world)G.world.viewH=H}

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
function ttl(s,y,col){fitText(s,W/2,y,W-6,{sc:3,pad:0,col:col||'#ffd23c',sh:{c:'#7a3a1a'}})}
function backBtn(cb,label){btn('back',W/2-40,H-30,80,22,label||'BACK',()=>{Audio_.play('back');cb()},{col:'grey',sc:2})}
const offY=()=>Math.max(0,(H-384)/2);

/* Burger Tower Rush - constants, shop catalog, daily specials, save */
const VERSION='1.0.5';
const W=216;            // internal pixel width (216x384 x5 = 1080x1920)
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
const fmt=n=>String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g,',');

/* ---------- ingredients (h = layer height in px) ---------- */
const ING={
 bun:{name:'Bun',h:9},patty:{name:'Patty',h:6},cheese:{name:'Cheese',h:3},lettuce:{name:'Lettuce',h:4},tomato:{name:'Tomato',h:4},
 onion:{name:'Onion',h:3},pickles:{name:'Pickles',h:3},bacon:{name:'Bacon',h:3},egg:{name:'Egg',h:5},fish:{name:'Fish',h:6}};
const FILLINGS=['patty','cheese','lettuce','tomato','onion','pickles','bacon','egg'];

/* ---------- shop catalog ---------- */
const HATS=[
 {id:'toque',name:'Chef Toque',price:0},
 {id:'paper',name:'Paper Cap',price:120},
 {id:'cowboy',name:'Grill Cowboy',price:260},
 {id:'beret',name:'Fancy Beret',price:400},
 {id:'pirate',name:'Pirate Cook',price:650},
 {id:'party',name:'Party Hat',price:850},
 {id:'astro',name:'Astro Helmet',price:1200},
 {id:'crown',name:'Burger Crown',price:2000}];
const PLATES=[
 {id:'white',name:'Diner White',price:0},
 {id:'blue',name:'Blue Rim',price:150},
 {id:'check',name:'Checkerboard',price:300},
 {id:'wood',name:'Wood Board',price:450},
 {id:'neon',name:'Neon Saucer',price:800},
 {id:'gold',name:'Gold Platter',price:1500}];
const THEMES=[
 {id:'chrome',name:'50s Chrome',price:0},
 {id:'beach',name:'Beach Shack',price:700},
 {id:'space',name:'Space Diner',price:1400}];
const UPGRADES=[
 {id:'slow',name:'Slow-Mo Spatula',desc:'Ingredients move slower',costs:[150,350,700],max:3},
 {id:'wide',name:'Wider Bun',desc:'Every burger starts wider',costs:[120,300,600],max:3},
 {id:'tip',name:'Tip Jar',desc:'+10% tips per level',costs:[200,400,700,1100],max:4}];
const SLOW_F=l=>1-.07*l;          // speed factor
const WIDE_ADD=l=>8*l;            // px added to the bun
const TIP_F=l=>1+.1*l;

/* ---------- daily specials ---------- */
const MISSIONS=[
 {id:'serve8',text:'Serve 8 burgers today',goal:8,type:'sum',stat:'served',reward:120},
 {id:'perf20',text:'Land 20 perfect drops today',goal:20,type:'sum',stat:'perfects',reward:140},
 {id:'combo6',text:'Hit a x6 perfect combo',goal:6,type:'max',stat:'combo',reward:150},
 {id:'h150',text:'Build a 150 cm tower in Endless',goal:150,type:'max',stat:'cm',reward:150},
 {id:'tips150',text:'Earn 150 tips today',goal:150,type:'sum',stat:'tips',reward:130},
 {id:'cat1',text:'Serve the cat a fish burger',goal:1,type:'sum',stat:'cats',reward:120},
 {id:'kid1',text:'Serve a kid a giant tower',goal:1,type:'sum',stat:'kids',reward:140},
 {id:'shift2',text:'Finish 2 Diner Shifts today',goal:2,type:'sum',stat:'shifts',reward:180},
 {id:'clean5',text:'Serve 5 burgers with 3 stars',goal:5,type:'sum',stat:'clean',reward:140},
 {id:'runs4',text:'Play 4 runs today',goal:4,type:'sum',stat:'runs',reward:100}];
function todayKey(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function missionFor(key){return MISSIONS[hashStr('btr'+key)%MISSIONS.length]}

/* ---------- save ---------- */
const SAVE_KEY='burgerTowerRush_v1'; // dot-free: RUN.world appStorage rejects keys containing a period
const LEGACY_SAVE_KEY='burgerTowerRush.v1'; // v1.0.0-1.0.3 key, read from localStorage only (never sent to appStorage)
const store=(()=>{let mem={};try{const t='__btr';localStorage.setItem(t,'1');localStorage.removeItem(t);return{get:k=>localStorage.getItem(k),set:(k,v)=>localStorage.setItem(k,v),del:k=>localStorage.removeItem(k)}}catch(e){return{get:k=>mem[k]||null,set:(k,v)=>{mem[k]=v},del:k=>{delete mem[k]}}}})();
function defSave(){return{v:1,tips:0,totalTips:0,best:0,runs:0,served:0,
 settings:{music:true,sfx:true,vib:true,remind:false},own:{hat:{toque:1},plate:{white:1},theme:{chrome:1}},eq:{hat:'toque',plate:'white',theme:'chrome'},
 up:{slow:0,wide:0,tip:0},stars:[],tutorial:false,daily:{d:'',prog:0,claimed:false},runsSinceAd:0}}
let SAVE=defSave();
function migrateLegacySave(){ // copy an old dotted-key save into the new key once, if the new key is still empty
 try{if(store.get(SAVE_KEY)==null){const o=store.get(LEGACY_SAVE_KEY);if(o!=null){JSON.parse(o);store.set(SAVE_KEY,o)}}}catch(e){}}
function loadSave(){migrateLegacySave();try{const r=store.get(SAVE_KEY);if(r){const o=JSON.parse(r);const d=defSave();
  SAVE=Object.assign(d,o);for(const k of['settings','own','eq','up','daily'])SAVE[k]=Object.assign(d[k],o[k]||{});
  for(const k of['hat','plate','theme'])SAVE.own[k]=Object.assign({},defSave().own[k],SAVE.own[k]||{});if(!Array.isArray(SAVE.stars))SAVE.stars=[]}}catch(e){SAVE=defSave()}
 const k=todayKey();if(SAVE.daily.d!==k)SAVE.daily={d:k,prog:0,claimed:false}}
function writeSave(){SAVE.ts=Date.now();try{store.set(SAVE_KEY,JSON.stringify(SAVE))}catch(e){}cloudPut()}
/* ---------- v1.0.5: RUN.world cloud save (RUN appStorage; keys must NOT contain periods) ----------
   Cloud key = SAVE_KEY 'burgerTowerRush_v1' (dot-free). The old 'burgerTowerRush.v1' key is only ever read
   from localStorage by migrateLegacySave() and is never sent to appStorage.
   Outside RUN (desktop, itch, local file) window.BTStorage is missing/inactive and everything stays local. */
const CLOUD={st:'off',from:''};
function cloudPut(){try{const st=window.BTStorage;if(!st||!st.active||CLOUD.st==='off')return;const j=JSON.stringify(SAVE);st.set(SAVE_KEY,j);if(CLOUD.st!=='ready')st.cacheSet(SAVE_KEY,j)}catch(e){}}
function normSave(o){const d=defSave();const n=Object.assign(d,o||{});
 for(const k of['settings','own','eq','up','daily'])n[k]=Object.assign({},d[k],(o&&o[k])||{});
 for(const k of['hat','plate','theme'])n.own[k]=Object.assign({},defSave().own[k],n.own[k]||{});
 if(!Array.isArray(n.stars))n.stars=[];return n}
function saveScore(o){try{o=normSave(o);let owned=0;for(const s of['hat','plate','theme'])owned+=Object.values(o.own[s]).filter(Boolean).length;
 let up=0;for(const k in o.up)up+=+o.up[k]||0;return o.stars.reduce((a,b)=>a+(+b||0),0)*1e6+(o.best||0)*100+(o.totalTips||0)+owned*50+up*50+(o.runs||0)}catch(e){return 0}}
/* Merge two copies so nothing earned is lost: best-of for progress, unlocks and upgrades (union / max),
   tips balance + settings + equipped items from the most recently written copy. An ERASE SAVE stamps rt;
   the newest erase wins outright so an erase sticks across devices. */
function mergeSaves(a,b){a=normSave(a);b=normSave(b);if((a.rt||0)!==(b.rt||0))return (a.rt||0)>(b.rt||0)?a:b;
 const newer=(a.ts||0)!==(b.ts||0)?((a.ts||0)>(b.ts||0)?a:b):(saveScore(a)>=saveScore(b)?a:b); /* no timestamps (older saves): take the more progressed copy */const n=normSave(newer);
 n.best=Math.max(a.best||0,b.best||0);n.runs=Math.max(a.runs||0,b.runs||0);n.served=Math.max(a.served||0,b.served||0);n.totalTips=Math.max(a.totalTips||0,b.totalTips||0);
 n.tutorial=!!(a.tutorial||b.tutorial);n.runsSinceAd=Math.max(a.runsSinceAd||0,b.runsSinceAd||0);
 const L=Math.max(a.stars.length,b.stars.length);n.stars=[];for(let i=0;i<L;i++)n.stars[i]=Math.max(a.stars[i]||0,b.stars[i]||0);
 for(const s of['hat','plate','theme']){n.own[s]={};for(const src of[a.own[s],b.own[s]])for(const k in src)if(src[k])n.own[s][k]=1}
 n.up={};for(const src of[a.up,b.up])for(const k in src)n.up[k]=Math.max(+n.up[k]||0,+src[k]||0);
 if(a.daily.d===b.daily.d)n.daily={d:a.daily.d,prog:Math.max(a.daily.prog||0,b.daily.prog||0),claimed:!!(a.daily.claimed||b.daily.claimed)};
 n.ts=Math.max(a.ts||0,b.ts||0);n.rt=Math.max(a.rt||0,b.rt||0);return n}
function busyForMerge(){return ['play','continue','pause','lesson'].includes(G.screen)||!!G.ad}
async function cloudBoot(){let st=null;for(let i=0;i<48;i++){st=window.BTStorage;if(st)break;await new Promise(r=>setTimeout(r,250))}
 if(!st||!st.active)return;CLOUD.st='sync';let pend=null;try{const pc=await st.cacheGet(SAVE_KEY);if(pc)pend=JSON.parse(pc)}catch(e){}
 const waits=[0,2000,5000,15000,30000,60000];
 for(let a=0;a<waits.length;a++){if(waits[a])await new Promise(r=>setTimeout(r,waits[a]));
  let h=null;try{h=await st.hydrate([SAVE_KEY])}catch(e){h=null}if(!h||!h.ok)continue;
  let cloud=null;try{if(h.values[SAVE_KEY])cloud=JSON.parse(h.values[SAVE_KEY])}catch(e){cloud=null}
  while(busyForMerge())await new Promise(r=>setTimeout(r,500));
  let m=SAVE,from='local';
  if(pend&&pend.v===1){m=mergeSaves(m,pend);from='device'}
  if(cloud&&cloud.v===1){if(saveScore(cloud)>saveScore(m)||(cloud.rt||0)>(m.rt||0))from='cloud';m=mergeSaves(m,cloud)}
  const changed=JSON.stringify(normSave(m))!==JSON.stringify(normSave(SAVE));
  if(changed){SAVE=normSave(m);const k=todayKey();if(SAVE.daily.d!==k)SAVE.daily={d:k,prog:0,claimed:false};
   try{store.set(SAVE_KEY,JSON.stringify(SAVE))}catch(e){}try{Audio_.apply()}catch(e){}
   if(from==='cloud'&&G.screen!=='play')toast('CLOUD SAVE LOADED')}
  CLOUD.from=from;try{st.set(SAVE_KEY,JSON.stringify(SAVE))}catch(e){}CLOUD.st='ready';try{st.enableWrites()}catch(e){}try{st.cacheRemove(SAVE_KEY)}catch(e){}
  anl('cloud_sync',{from});return}
 CLOUD.st='offline'; /* cloud unreadable: keep playing on the local save and never write to the cloud this session */
}

/* Burger Tower Rush - Diner Shift levels (30) and Endless difficulty */
const SHIFTS=[{name:'Breakfast',from:1},{name:'Lunch Crowd',from:9},{name:'Dinner Date',from:17},{name:'Midnight Shift',from:24}];
const shiftOf=n=>n<=8?0:n<=16?1:n<=23?2:3;
const LEVEL_NAMES=['First Flip','Lettuce Learn','Tomato Time','Onion Rings','Double Up','Pickle Party','Short Order','Breakfast Rush',
 'Bacon Bits','Swing Shift','Kid Rush','Egg-cellent','Robot Critic','Lunch Line','Here Kitty','Lunch Rush',
 'Date Night','Giant Appetite','Steady Hands','Critic Returns','Fish Friday','Swing Time','Dinner Rush',
 'Night Owl','Tower of Power','Graveyard Grill','Critic Supreme','Cat Burglar','Midnight Rush','Burger Legend'];
function poolFor(n){const p=['patty','cheese'];if(n>=2)p.push('lettuce');if(n>=3)p.push('tomato');if(n>=4)p.push('onion');if(n>=6)p.push('pickles');if(n>=9)p.push('bacon');if(n>=12)p.push('egg');return p}
const KID_AT=[11,18,25,30],CRITIC_AT=[13,20,27,30],CAT_AT=[15,21,28,30],RUSH_AT=[8,16,23,29,30];
function levelParams(n){
 const d=(n-1)/29;
 const P={n,name:LEVEL_NAMES[n-1],shift:shiftOf(n),speed:Math.round(52+90*d),narrow:Math.round(d*20),pD:n<3?0:+(.15+.33*d).toFixed(2),
  swing:n>=10&&(n%3===1||n>=24)?(n>=24?.5:1):0,orders:Math.min(8,2+Math.floor(n/5)),fMin:1+Math.floor(n/9),fMax:Math.min(7,2+Math.floor(n/5)),
  pool:poolFor(n),rushFrom:99,specials:{},seed:7000+n*173};
 if(n===1){P.fMin=1;P.fMax=2}
 if(RUSH_AT.includes(n))P.rushFrom=Math.floor(P.orders/2);
 if(n>=24&&!RUSH_AT.includes(n))P.rushFrom=P.orders-1;
 // special customers: put them in the middle of the shift
 let slot=1;const put=k=>{P.specials[Math.min(P.orders-1,slot)]=k;slot+=2};
 if(KID_AT.includes(n))put('kid');if(CRITIC_AT.includes(n))put('critic');if(CAT_AT.includes(n))put('cat');
 P.orderList=makeOrders(P,mulberry32(P.seed));
 // tip goal: every order at 3 stars plus about 35% perfect drops
 let g=0;for(const o of P.orderList)g+=orderBaseTip(o)+Math.round(.5*o.items.length);P.tipGoal=Math.round(g);
 return P}
function makeOrder(r,pool,fMin,fMax,cust){
 let items=[];
 if(cust==='cat'){const k=2+Math.floor(r()*2);for(let i=0;i<k;i++)items.push('fish')}
 else{const f=cust==='kid'?8+Math.floor(r()*4):fMin+Math.floor(r()*(fMax-fMin+1));
  items.push('patty');for(let i=1;i<f;i++){let k;do{k=pool[Math.floor(r()*pool.length)]}while(k===items[items.length-1]&&pool.length>1);items.push(k)}
  if(items.length>2&&r()<.5){const i=1+Math.floor(r()*(items.length-1));const t=items[0];items[0]=items[i];items[i]=t}}
 items.push('bun');return{cust:cust||'regular',items,face:Math.floor(r()*6)}}
function makeOrders(P,r){const out=[];for(let i=0;i<P.orders;i++)out.push(makeOrder(r,P.pool,P.fMin,P.fMax,P.specials[i]||'regular'));return out}
function orderBaseTip(o){const f=o.items.length-1;return Math.round((3+2*f)*(o.cust==='kid'?2:o.cust==='cat'?1.5:o.cust==='critic'?2:1))}
function endlessParams(s){ // s = orders served so far
 const pool=poolFor(Math.min(30,3+s*2));
 return{speed:Math.min(190,54+s*4),pD:s<1?0:Math.min(.5,.12+s*.03),swing:s>=5?.4:0,fMin:1+Math.min(3,Math.floor(s/5)),fMax:Math.min(7,2+Math.floor(s/2)),pool,
  special:s>=6&&s%4===2?['kid','critic','cat'][Math.floor(s/4)%3]:null,rush:s>=7&&(s%8===7||s%8===0)}}

/* Burger Tower Rush - pure deterministic stacking simulation (no DOM). Heights z grow upward from the plate (px). */
const PH={g:1100,hover:46,tol:3,grow:2,minW:4,spawnT:.22,plateH:3,baseW:80};
function newWorld(o){
 const level=o.level||0,P=level?levelParams(level):null,up=o.up||{slow:0,wide:0,tip:0};
 const w={level,P,seed:o.seed||1,rnd:mulberry32((o.seed||1)>>>0),t:0,state:'play',ev:[],layers:[],cur:null,spawnT:.35,
  baseW:PH.baseW+WIDE_ADD(up.wide||0),speedF:SLOW_F(up.slow||0),tipF:TIP_F(up.tip||0),up,
  served:0,order:null,orderIdx:0,tips:0,combo:0,maxCombo:0,revives:0,slowDrops:o.slowStart?10:0,rush:false,ok3:true,dropDir:1,
  stats:{served:0,perfects:0,drops:0,wrong:0,cats:0,kids:0,clean:0,combo:0},camZ:0,topZ:0,doneT:0,tutorial:!!o.tutorial,lastLand:null};
 const bw0=P?w.baseW-P.narrow:w.baseW;addLayer(w,'plate',W/2,bw0+14,PH.plateH);addLayer(w,'bun',W/2,bw0,ING.bun.h,{bottom:true});
 nextOrder(w);return w}
function addLayer(w,k,x,wd,h,o){const z0=w.topZ;const L=Object.assign({k,x,w:wd,z0,h,t:w.t},o||{});w.layers.push(L);w.topZ=z0+h;return L}
function topLayer(w){return w.layers[w.layers.length-1]}
function curParams(w){
 if(w.P){const P=w.P;return{speed:P.speed,pD:P.pD,swing:P.swing,pool:P.pool}}
 const E=endlessParams(w.served);return{speed:E.speed,pD:E.pD,swing:E.swing,pool:E.pool}}
function nextOrder(w){
 let o;
 if(w.P){if(w.orderIdx>=w.P.orderList.length){w.order=null;return}const src=w.P.orderList[w.orderIdx];o={cust:src.cust,items:src.items.slice(),face:src.face};w.rush=w.orderIdx>=w.P.rushFrom}
 else{const E=endlessParams(w.served);o=makeOrder(w.rnd,E.pool,E.fMin,E.fMax,E.special||'regular');w.rush=E.rush}
 if(w.tutorial&&w.served===0){o={cust:'regular',items:['patty','cheese','bun'],face:0}}
 o.idx=0;o.stars=3;o.perfects=0;o.drops=0;o.tip=0;w.order=o;w.ev.push({t:'order',cust:o.cust,rush:w.rush});
 w.swingMode=(()=>{const p=curParams(w);return p.swing>=1?true:p.swing>0?w.rnd()<p.swing:false})()}
function needed(w){return w.order?w.order.items[w.order.idx]:null}
function pickIng(w,first){
 const need=needed(w),p=curParams(w);const c=w.cur;
 let decoy=false;
 if(!(w.tutorial&&w.served===0)&&p.pD>0&&c&&c.since<1&&!first)decoy=w.rnd()<p.pD;
 else if(first&&p.pD>0&&!(w.tutorial&&w.served===0))decoy=w.rnd()<p.pD*.5;
 if(w.tutorial&&w.served===1&&!w.tutDecoyDone){decoy=true;w.tutDecoyDone=true}
 if(!decoy){if(c)c.since=0;return need}
 const opts=(need==='fish'?['patty','cheese','lettuce']:need==='bun'?p.pool:p.pool.concat(['bun'])).filter(k=>k!==need);
 if(c)c.since=(c.since||0)+1;return opts[Math.floor(w.rnd()*opts.length)]}
function spawnPiece(w){
 const top=topLayer(w),p=curParams(w);const cw=Math.max(PH.minW,top.w);
 w.dropDir=-w.dropDir;const minX=cw/2+4,maxX=W-cw/2-4;
 const c={state:'move',w:cw,x:w.dropDir>0?minX:maxX,dir:w.dropDir,z:w.topZ+PH.hover,vz:0,since:1,ph:0,swing:w.swingMode,minX,maxX,cxs:W/2,amp:Math.max(10,(maxX-minX)/2),hookZ:w.topZ+PH.hover+60};
 if(c.swing){c.ph=w.dropDir>0?-Math.PI/2:Math.PI/2;c.x=c.cxs+c.amp*Math.sin(c.ph)}
 w.cur=c;c.k=pickIng(w,true);c.since=c.k===needed(w)?0:1;w.ev.push({t:'spawn'})}
function speedNow(w){const p=curParams(w);return p.speed*w.speedF*(w.rush?1.3:1)*(w.slowDrops>0?.6:1)*(w.tutorial&&w.served===0?.6:1)}
function step(w,inp,dt){
 w.t+=dt;if(w.state!=='play'){if(w.state==='complete')w.doneT+=dt;camStep(w,dt);return}
 if(!w.cur){w.spawnT-=dt;if(w.spawnT<=0)spawnPiece(w);camStep(w,dt);return}
 const c=w.cur;
 if(c.state==='move'){
  const sp=speedNow(w);
  if(c.swing){const om=sp*1.15/c.amp;const prevCos=Math.cos(c.ph);c.ph+=om*dt;c.x=c.cxs+c.amp*Math.sin(c.ph);if(Math.sign(Math.cos(c.ph))!==Math.sign(prevCos)){c.k=pickIng(w);w.ev.push({t:'swap',x:c.x,z:c.z})}c.vx=c.amp*om*Math.cos(c.ph)}
  else{c.x+=c.dir*sp*dt;if(c.x>c.maxX){c.x=c.maxX-(c.x-c.maxX);c.dir=-1;c.k=pickIng(w);w.ev.push({t:'swap',x:c.x,z:c.z})}else if(c.x<c.minX){c.x=c.minX+(c.minX-c.x);c.dir=1;c.k=pickIng(w);w.ev.push({t:'swap',x:c.x,z:c.z})}c.vx=c.dir*sp}
  if(inp&&inp.drop){c.state='fall';c.vz=0;w.ev.push({t:'drop',x:c.x})}}
 else{c.vz+=PH.g*dt;c.z-=c.vz*dt;if(c.z<=w.topZ)land(w)}
 camStep(w,dt)}
function camStep(w,dt){const tgt=Math.max(0,w.topZ-120);w.camZ+=(tgt-w.camZ)*Math.min(1,dt*4)}
function land(w){
 const c=w.cur,top=topLayer(w),o=w.order;w.cur=null;w.spawnT=PH.spawnT;w.stats.drops++;o.drops++;
 const L=Math.max(c.x-c.w/2,top.x-top.w/2),Rr=Math.min(c.x+c.w/2,top.x+top.w/2),ov=Rr-L,dx=c.x-top.x;
 const h=ING[c.k].h;
 if(ov<PH.minW){w.state='over';w.combo=0;w.ev.push({t:'miss',x:c.x,z:w.topZ,w:c.w,k:c.k});return}
 let perfect=Math.abs(dx)<=PH.tol,nx,nw;
 if(perfect){w.combo++;w.maxCombo=Math.max(w.maxCombo,w.combo);w.stats.combo=Math.max(w.stats.combo,w.combo);w.stats.perfects++;o.perfects++;
  nx=top.x;nw=Math.min(w.baseW,c.w+PH.grow+(w.combo>=3?2:0));w.ev.push({t:'perfect',x:nx,z:w.topZ,combo:w.combo})}
 else{w.combo=0;nx=(L+Rr)/2;nw=ov;const side=dx>0?1:-1;const cutW=c.w-ov;w.ev.push({t:'trim',x:side>0?Rr+cutW/2:L-cutW/2,w:cutW,z:w.topZ,k:c.k,side})}
 if(w.slowDrops>0)w.slowDrops--;
 const lay=addLayer(w,c.k,nx,nw,h,{perfect});w.lastLand={x:nx,z:lay.z0,t:w.t};
 const need=needed(w);
 if(c.k===need){o.idx++;w.ev.push({t:'land',x:nx,z:lay.z0,k:c.k,perfect})}
 else{o.stars=Math.max(0,o.stars-1);w.ok3=false;w.stats.wrong++;w.ev.push({t:'wrong',x:nx,z:lay.z0,k:c.k,need})}
 if(o.cust==='critic'&&!perfect&&c.k===need){o.stars=Math.max(0,o.stars-1);w.ok3=false;w.ev.push({t:'critic',x:nx,z:lay.z0})}
 if(o.idx>=o.items.length)serve(w)}
function serve(w){
 const o=w.order;const base=orderBaseTip(o);
 let tip=Math.round(base*o.stars/3)+o.perfects+(w.combo>=3?Math.min(w.combo,10):0);
 if(w.rush)tip*=2;tip=Math.round(tip*w.tipF);o.tip=tip;w.tips+=tip;w.served++;w.stats.served++;
 if(o.cust==='cat')w.stats.cats++;if(o.cust==='kid')w.stats.kids++;if(o.stars===3)w.stats.clean++;
 w.ev.push({t:'serve',tip,stars:o.stars,cust:o.cust,z:w.topZ});
 if(w.P){w.orderIdx++;if(w.orderIdx>=w.P.orderList.length){w.state='complete';w.ev.push({t:'complete'});return}}
 // a fresh plate + bottom bun for the next burger, centred over the tower
 const top=topLayer(w);const bw=w.P?w.baseW-w.P.narrow:Math.max(36,Math.round(w.baseW-w.served*1.2));const x=clamp(top.x,bw/2+8,W-bw/2-8);
 addLayer(w,'plate',x,bw+14,PH.plateH,{fresh:true});addLayer(w,'bun',x,bw,ING.bun.h,{bottom:true,fresh:true});
 nextOrder(w)}
function revive(w){
 w.revives++;w.state='play';w.cur=null;w.spawnT=.6;w.combo=0;const top=topLayer(w);
 if(top.w<w.baseW*.6){top.w=Math.round(w.baseW*.6);top.x=clamp(top.x,top.w/2+6,W-top.w/2-6)}
 w.slowDrops=Math.max(w.slowDrops,4);w.ev.push({t:'revive'})}
function heightCm(w){return Math.round(w.topZ*.5)}
function finishInfo(w){return{served:w.state==='complete',tips:w.P?w.tips>=w.P.tipGoal:false,clean:w.ok3&&w.state==='complete'}}

/* Burger Tower Rush - runtime chiptune (doo-wop, jukebox shuffle, surf) + SFX. DSP is pure JS (Float32 buffers, also exported to WAV by node tools);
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
 menu:{name:'Jukebox Doo-Wop',bpm:100,root:60,scale:SCALES.major,progs:[[0,5,3,4],[0,5,1,4],[3,4,0,5],[0,5,3,4]],swing:.34,duty:.5,drum:3,seed:111,padWave:'sin',padV:.085,padVib:.012,padUp:12,arpWave:'tri',arpV:.04,leadV:.13,vib:.018,bassSet:[5,4,5],bassV:.22,echo:.21,echoG:.2},
 chrome:{name:'Chrome Shuffle',bpm:132,root:55,scale:SCALES.mixo,progs:[[0,0,3,0],[4,3,0,4],[0,3,0,4],[3,3,0,4]],swing:.3,duty:.25,drum:1,seed:222,bassSet:[4,4,4],bassV:.24,leadV:.14,vib:.01,arpV:.035},
 beach:{name:'Beach Shack Surf',bpm:120,root:57,scale:SCALES.minor,progs:[[0,6,5,4],[0,3,6,4],[5,6,0,4],[0,6,3,4]],duty:.5,drum:1,seed:333,leadWave:'saw',leadV:.1,vib:.03,echo:.25,echoG:.42,bassSet:[6,0,2],bassV:.22,arpV:.04},
 space:{name:'Orbit Diner',bpm:112,root:52,scale:SCALES.dorian,progs:[[0,3,0,4],[0,6,3,4],[5,3,0,4],[0,3,6,4]],duty:.125,drum:2,seed:444,leadWave:'saw',leadV:.09,vib:.02,echo:.32,echoG:.45,padV:.07,padWave:'sin',arpV:.05,bassSet:[1,2,6],span:14},
 rush:{name:'Rush Hour Stomp',bpm:144,root:58,scale:SCALES.mixo,progs:[[0,3,4,0],[0,6,3,4],[3,4,0,0],[0,3,4,4]],swing:.12,duty:.25,drum:1,seed:555,bassSet:[2,4,2],bassV:.24,leadV:.14,vib:.012,arpV:.045,arpOct:24}};
for(const k in TRACKS){TRACKS[k].plan=planFor(k);TRACKS[k].bars=36}
function renderTrack(name){const sp=TRACKS[name];const g=composeGen(sp,sp.seed);let r;do{r=g.next()}while(!r.done);return r.value}
function trackSeconds(name){const sp=TRACKS[name];return sp.bars*4*60/sp.bpm}

/* ---------- sound effects ---------- */
const SFXD={
 drop:(b)=>{vb(b,0,.16,700,.25,'tri',{f1:260,r:.03});nz(b,0,.12,.12,{lp:.25,sweep:-.2})},
 plop:(b)=>{vb(b,0,.08,300,.45,'sin',{f1:140,r:.03});nz(b,0,.04,.2,{lp:.35})},
 sizzle:(b)=>{nz(b,0,.55,.35,{dec:.3,hp:1});nz(b,.02,.4,.2,{dec:.2,lp:.9});vb(b,0,.07,220,.4,'sin',{f1:110,r:.02})},
 squish:(b)=>{vb(b,0,.12,520,.35,'tri',{f1:240,vib:.06,vibf:30,r:.03});nz(b,0,.06,.15,{lp:.4})},
 crunch:(b)=>{nz(b,0,.09,.5,{dec:.03,lp:.7});nz(b,.05,.08,.35,{dec:.03,lp:.6,seed:77});vb(b,0,.05,900,.12,'pulse',{duty:.25,f1:500})},
 perfect:(b)=>{vb(b,0,.08,1318,.32,'pulse',{duty:.25,r:.04});vb(b,.06,.22,1760,.3,'pulse',{duty:.125,r:.15,sus:.5,dec:.12})},
 trim:(b)=>{nz(b,0,.07,.55,{dec:.025,hp:1});vb(b,0,.08,240,.4,'saw',{f1:90,r:.02})},
 miss:(b)=>{vb(b,0,.5,500,.35,'tri',{f1:90,r:.05});nz(b,.42,.5,.6,{dec:.18,hp:1});[2200,2900,3500].forEach((f,i)=>vb(b,.42+i*.03,.25,f,.12,'sin',{r:.15,sus:.2,dec:.08}))},
 wrong:(b)=>{vb(b,0,.14,155,.4,'saw',{r:.02});vb(b,.17,.22,130,.4,'saw',{r:.04})},
 critic:(b)=>{[880,660,440].forEach((f,i)=>vb(b,i*.08,.07,f,.25,'pulse',{duty:.5,r:.01}))},
 serve:(b)=>{vb(b,0,.7,2093,.28,'sin',{r:.5,sus:.15,dec:.25});vb(b,0,.7,3136,.12,'sin',{r:.4,sus:.1,dec:.15});vb(b,.22,.7,2093,.28,'sin',{r:.5,sus:.15,dec:.25})},
 tip:(b)=>{nz(b,0,.05,.25,{hp:1,dec:.02});[1568,2093,2637].forEach((f,i)=>vb(b,.04+i*.05,.12,f,.22,'pulse',{duty:.25,r:.08}))},
 swap:(b)=>{vb(b,0,.07,600,.22,'sin',{f1:1000,r:.03});nz(b,0,.05,.1,{hp:1,dec:.02})},
 meow:(b)=>{vb(b,0,.42,620,.35,'saw',{f1:880,vib:.03,vibf:7,r:.12,a:.04});vb(b,.18,.25,880,.2,'pulse',{duty:.25,f1:520,r:.1})},
 yay:(b)=>{vb(b,0,.3,700,.3,'pulse',{duty:.25,f1:1100,vib:.04,vibf:12,r:.08});vb(b,.25,.3,900,.3,'pulse',{duty:.25,f1:1300,r:.1})},
 rush:(b)=>{for(let i=0;i<4;i++){vb(b,i*.18,.09,988,.3,'pulse',{duty:.5,r:.01});vb(b,i*.18+.09,.09,740,.3,'pulse',{duty:.5,r:.01})}},
 click:(b)=>{vb(b,0,.04,660,.3,'pulse',{duty:.5,r:.01})},
 back:(b)=>{vb(b,0,.05,420,.3,'pulse',{duty:.5,r:.015})},
 buy:(b)=>{nz(b,0,.06,.3,{hp:1,dec:.02});[523,659,784,1047].forEach((f,i)=>vb(b,.03+i*.07,.14,f,.3,'pulse',{duty:.25,r:.08}));vb(b,.33,.4,2093,.2,'sin',{r:.3,sus:.2,dec:.1})},
 star:(b)=>{[659,784,988,1319,1568].forEach((f,i)=>vb(b,i*.09,.2,f,.3,'pulse',{duty:.125,r:.1,sus:.5,dec:.15}))},
 win:(b)=>{const n=[523,659,784,1047,784,1047,1319];const t=[0,.11,.22,.33,.5,.61,.75];n.forEach((f,i)=>{vb(b,t[i],i===6?.5:.14,f,.3,'pulse',{duty:.25,r:.08});vb(b,t[i],i===6?.5:.14,f/2,.2,'tri',{r:.08})})},
 lose:(b)=>{[392,370,349,330].forEach((f,i)=>vb(b,i*.22,i===3?.6:.2,f,.3,'pulse',{duty:.5,r:.08,vib:i===3?.02:0,vibf:6}))},
 jingle:(b)=>{[659,659,784,988,988,1319].forEach((f,i)=>vb(b,i*.09,.12,f,.3,'pulse',{duty:.25,r:.06}))},
 pause:(b)=>{vb(b,0,.08,500,.3,'pulse',{duty:.5,f1:350,r:.02})},
 revive:(b)=>{[523,784,1047,1568].forEach((f,i)=>vb(b,i*.06,.14,f,.26,'tri',{r:.08}))},
 nope:(b)=>{vb(b,0,.07,120,.45,'pulse',{duty:.5,r:.01});vb(b,.1,.1,95,.45,'pulse',{duty:.5,r:.02})},
 order:(b)=>{vb(b,0,.05,1200,.2,'pulse',{duty:.25,r:.01});nz(b,.03,.12,.15,{dec:.05,lp:.5})}};
const SFX_LEN={drop:.25,plop:.2,sizzle:.7,squish:.25,crunch:.25,perfect:.4,trim:.2,miss:1.2,wrong:.5,critic:.35,serve:1.1,tip:.35,swap:.15,meow:.7,yay:.7,rush:.9,click:.2,back:.2,buy:.9,star:.9,win:1.5,lose:1.2,jingle:.8,pause:.2,revive:.5,nope:.4,order:.25};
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
const vibrate=ms=>{try{if(typeof runHaptic==='function'&&runHosted()){runHaptic(ms);return}if(SAVE.settings.vib&&navigator.vibrate)navigator.vibrate(ms)}catch(e){}};


/* Burger Tower Rush - pixel art: diner backgrounds (3 themes), counter, ingredients, plates, chef, customers */
const SHIFT_SKY=[['#8fd3ff','#ffe9a8'],['#5fb8ff','#bfe8ff'],['#ff8a5c','#ffd08a'],['#141a44','#3a2a6a']];
let baseY=320;
const zToY=(z,camZ)=>baseY-(z-camZ);
function px(x,y,c){R(x,y,1,1,c)}
function rectO(x,y,w,h,fill,o){R(x-1,y-1,w+2,h+2,o||OUT);R(x,y,w,h,fill)}

/* ---------- background ---------- */
function drawBG(camZ,t,theme,shift){
 baseY=H-58;
 const th=theme||'chrome',par=camZ*.35;
 const sky=SHIFT_SKY[shift==null?1:shift];
 if(th==='space'){R(0,0,W,H,'#1c2140');for(let y=Math.floor(-par%24)-24;y<H;y+=24){R(0,y,W,1,'#262c52');for(let x=6;x<W;x+=36){px(x,y+3,'#4a5488');px(x+30,y+3,'#4a5488')}}}
 else if(th==='beach'){R(0,0,W,H,'#c98a4e');for(let y=Math.floor(-par%10)-10;y<H;y+=10){R(0,y,W,1,'#a86c38');R(0,y+1,W,1,'#d99a5e')}for(let y=Math.floor(-par%10)-10,i=0;y<H;y+=10,i++){const o=(i*37)%W;R(o,y+1,1,9,'#a86c38')}}
 else{R(0,0,W,H,'#f4e9d8');for(let y=Math.floor(-par%16)-16;y<H;y+=16)for(let x=0;x<W;x+=16){if(((x+y+Math.floor(par/16)*16)/16)%2===0)R(x,y,16,16,'#efe1cc')}}
 // repeating wall props every 170px of height
 const seg=170;const i0=Math.floor((camZ*.35-60)/seg)-1;
 for(let i=i0;i<i0+5;i++){const y=baseY-110-i*seg+camZ*.35;if(y<-90||y>H)continue;const k=((i%3)+3)%3;
  if(k===0)drawWindow(W/2-44,y-50,88,56,th,sky,t);
  else if(k===1){if(!MENU_SCREENS.includes(G.screen))drawNeon(i%2?24:W-96,y-36,th,t,i)}
  else drawPoster(i%2?W-62:18,y-50,th,t,i)}
 // wainscot near the floor (scrolls with the world)
 const wy=baseY+camZ-26;
 if(wy<H){if(th==='space'){R(0,wy,W,H,'#2f3660');R(0,wy,W,3,'#6a7ab8');for(let x=0;x<W;x+=24)R(x+10,wy+12,4,4,(Math.floor(t*2+x)%3===0)?'#7ee8ff':'#3a86c8')}
  else if(th==='beach'){R(0,wy,W,H,'#7a5230');for(let x=0;x<W;x+=8){R(x,wy,1,H,'#5e3c22');R(x+1,wy,1,H,'#94663e')}}
  else{R(0,wy,W,H,'#d8343a');R(0,wy,W,3,'#c9d3dd');R(0,wy,W,1,'#ffffff');R(0,wy+10,W,2,'#ffffff')}}
 drawCounter(camZ,th,t)}
function drawWindow(x,y,w,h,th,sky,t){
 x=Math.round(x);y=Math.round(y);
 const fr=th==='space'?'#8a94c8':th==='beach'?'#6a4426':'#c9d3dd';
 if(th==='space'){ // porthole
  cx.fillStyle=OUT;cx.beginPath();cx.arc(x+w/2,y+h/2,h/2+3,0,6.283);cx.fill();cx.fillStyle=fr;cx.beginPath();cx.arc(x+w/2,y+h/2,h/2+2,0,6.283);cx.fill();
  cx.fillStyle='#070a1e';cx.beginPath();cx.arc(x+w/2,y+h/2,h/2-1,0,6.283);cx.fill();
  for(let i=0;i<14;i++){const sx=x+w/2-22+((i*29)%44),sy=y+h/2-22+((i*17)%44);if(Math.hypot(sx-x-w/2,sy-y-h/2)<h/2-3)px(sx,sy,i%4?'#fff':'#ffd23c')}
  R(x+w/2+4,y+h/2-8,10,10,'#e2634a');R(x+w/2+6,y+h/2-6,3,3,'#ff9a7a');R(x+w/2-2,y+h/2-4,22,1,'#ffd08a');return}
 R(x-2,y-2,w+4,h+4,OUT);R(x-1,y-1,w+2,h+2,fr);
 for(let j=0;j<h;j++)R(x,y+j,w,1,mix(sky[0],sky[1],j/h));
 if(th==='beach'){R(x,y+h-16,w,16,'#2e9fd8');R(x,y+h-16,w,1,'#bff0ff');for(let i=0;i<5;i++){const wx=x+((i*23+Math.floor(t*8))%w);R(wx,y+h-12+(i%3)*3,6,1,'#bff0ff')}R(x+w-22,y+8,12,12,'#ffe45a');R(x,y+h-5,w,5,'#ffe0a0');R(x+10,y+h-30,2,26,'#7a5230');R(x+4,y+h-32,14,3,'#3aa84a');R(x+2,y+h-30,4,2,'#3aa84a');R(x+16,y+h-30,4,2,'#3aa84a')}
 else{R(x,y+h-14,w,14,'#8a8fa8');for(let i=0;i<6;i++){const bx=x+i*16,bh=10+((i*7)%12);R(bx,y+h-bh,12,bh,'#6a6f8a');if((i+Math.floor(t))%3)px(bx+4,y+h-bh+3,'#ffe45a')}
  const cx_=x+((Math.floor(t*10))%(w+20))-10;R(cx_,y+h-6,10,4,'#e2402f');R(cx_+2,y+h-9,6,3,'#bfe8ff')}
 R(x+w/2-1,y,2,h,fr);R(x,y+h/2-1,w,2,fr)}
/* menu screens keep the wall clear so the neon sign never sits behind headings and logos */
const MENU_SCREENS=['title','prerun','levels','shop','daily','settings','confirm','how','result','lesson','continue','pause'];
function drawNeon(x,y,th,t,i){x=Math.round(x);y=Math.round(y);const on=Math.floor(t*1.5+i)%5!==0;
 const word=th==='space'?'EAT':th==='beach'?'SURF':i%2?'EAT':'OPEN';const col=th==='space'?'#7ee8ff':th==='beach'?'#ffd23c':i%2?'#ff5aa5':'#7ee8ff';
 const w=tw(word,2)+10;R(x-1,y-1,w+2,22,OUT);R(x,y,w,20,'#2a2040');if(on){cx.globalAlpha=.25;R(x-3,y-3,w+6,26,col);cx.globalAlpha=1}
 T(word,x+5,y+4,2,on?col:mix(col,'#2a2040',.6),'l',null)}
function drawPoster(x,y,th,t,i){x=Math.round(x);y=Math.round(y);
 if(th==='chrome'&&i%2){ // jukebox
  R(x-1,y-1,40,54,OUT);R(x,y+10,38,42,'#c8343a');cx.fillStyle='#ffb13c';cx.fillRect(x,y,38,14);R(x+3,y+3,32,10,'#ffe45a');
  for(let k=0;k<4;k++)R(x+5+k*8,y+18,5,14,['#ff5aa5','#7ee8ff','#ffe45a','#7dff9a'][(k+Math.floor(t*4))%4]);R(x+4,y+36,30,10,'#2b1b2f');R(x+6,y+38,26,6,'#c9d3dd');return}
 const fr=th==='space'?'#8a94c8':th==='beach'?'#6a4426':'#2b5cb0';
 R(x-1,y-1,46,48,OUT);R(x,y,44,46,fr);R(x+3,y+3,38,40,th==='space'?'#10142e':'#fff6e0');
 drawIng('bun',x+22,y+36,26,{top:true,t});drawIng('patty',x+22,y+27,26,{t});drawIng('cheese',x+22,y+21,26,{t});drawIng('bun',x+22,y+18,26,{t,bottomBun:true});
 T(th==='space'?'1.99':'$1',x+22,y+5,1,th==='space'?'#7ee8ff':'#c8343a','c',null)}
function drawCounter(camZ,th,t){
 const y=baseY+camZ;if(y>H+4)return;
 const top=th==='space'?'#9aa6d8':th==='beach'?'#e0b070':'#e6eef5',front=th==='space'?'#3a4478':th==='beach'?'#b07a40':'#c8343a';
 R(0,y,W,3,OUT);R(0,y+1,W,5,top);R(0,y+1,W,1,'#ffffff');R(0,y+6,W,H,front);
 if(th==='chrome'){R(0,y+12,W,3,'#e6eef5');R(0,y+13,W,1,'#ffffff');for(let x=0;x<W;x+=24)R(x+8,y+22,8,H,'#b02a30')}
 else if(th==='beach'){for(let x=0;x<W;x+=6)R(x,y+6,1,H,'#8a5a2a')}
 else{for(let x=0;x<W;x+=18)R(x+4,y+14,10,2,(Math.floor(t*3+x/18)%4)?'#3a86c8':'#7ee8ff')}}

/* ---------- ingredients ---------- */
const ICOL={bun:['#e8a050','#b8702e','#ffd08a'],patty:['#6b3a22','#4a2414','#8e5432'],cheese:['#ffc83a','#d89a1a','#fff0a0'],lettuce:['#4fbf3a','#2e8a26','#9ef07a'],
 tomato:['#e2402f','#a82a20','#ff8a6a'],onion:['#efe0f4','#a87ab8','#ffffff'],pickles:['#7aa83a','#4a7a22','#b8e070'],bacon:['#c8553a','#8a2e20','#f4b8a0'],egg:['#fffaf0','#d8cfc0','#ffffff'],fish:['#e8a03a','#b06a1e','#ffd08a']};
function drawIng(k,x,yb,w,o){ // x centre, yb = screen y of the bottom edge
 o=o||{};w=Math.max(2,Math.round(w));const h=k==='plate'?3:ING[k].h,x0=Math.round(x-w/2),y0=Math.round(yb-h);const c=ICOL[k];
 if(k==='plate'){drawPlate(x0,y0,w,o.plate||SAVE.eq.plate,o.t||0);return}
 switch(k){
  case'bun':
   if(o.top){const r=Math.min(3,Math.floor(w/6));R(x0-1,y0+r-1,w+2,h-r+2,OUT);R(x0+r-1,y0-1,w-2*r+2,r+1,OUT);R(x0,y0+r,w,h-r,c[0]);R(x0+r,y0,w-2*r,r,c[0]);R(x0+1,y0+r,w-2,1,c[2]);R(x0,y0+h-2,w,2,c[1]);
    for(let i=3;i<w-3;i+=5)px(x0+i,y0+r+1+((i/5)%2),'#fff6e0')}
   else{R(x0-1,y0-1,w+2,h+2,OUT);R(x0,y0,w,h,c[0]);R(x0,y0,w,2,'#ffe0b0');R(x0,y0+h-3,w,3,c[1]);if(w>4){px(x0,y0+h-1,OUT);px(x0+w-1,y0+h-1,OUT)}}
   break;
  case'patty':R(x0-1,y0-1,w+2,h+2,OUT);R(x0,y0,w,h,c[0]);R(x0,y0,w,1,c[2]);R(x0,y0+h-1,w,1,c[1]);for(let i=2;i<w-2;i+=7){R(x0+i,y0+2,3,1,c[1]);px(x0+i+3,y0+3,c[1])}for(let i=4;i<w-2;i+=9)px(x0+i,y0+1,'#a86a42');break;
  case'cheese':R(x0-1,y0-1,w+2,h+2,OUT);R(x0,y0,w,h,c[0]);R(x0,y0,w,1,c[2]);for(let i=3;i<w-3;i+=8){R(x0+i-1,y0+h,4,2,OUT);R(x0+i,y0+h,2,2,c[0]);R(x0+i,y0+h+2,2,1,OUT)}break;
  case'lettuce':R(x0-2,y0,w+4,h,OUT);R(x0-1,y0+1,w+2,h-2,c[0]);for(let i=-1;i<w+1;i+=3){px(x0+i,y0,c[2]);px(x0+i+1,y0+h-1,c[1])}R(x0-1,y0-1,w+2,1,OUT);for(let i=0;i<w;i+=6)px(x0+i,y0+1,c[2]);break;
  case'tomato':R(x0-1,y0-1,w+2,h+2,OUT);R(x0,y0,w,h,c[0]);R(x0,y0,w,1,c[2]);for(let i=2;i<w-2;i+=6){px(x0+i,y0+2,'#ffd08a');px(x0+i+2,y0+1,'#ffd08a');R(x0+i+4,y0,1,h,c[1])}break;
  case'onion':R(x0-1,y0-1,w+2,h+2,OUT);R(x0,y0,w,h,c[0]);for(let i=0;i<w;i+=7){R(x0+i,y0,1,h,c[1]);R(x0+i+3,y0+1,2,1,c[1])}R(x0,y0,w,1,c[2]);break;
  case'pickles':R(x0-1,y0-1,w+2,h+2,OUT);R(x0,y0,w,h,c[1]);for(let i=1;i<w-1;i+=6){R(x0+i,y0,4,h,c[0]);px(x0+i+1,y0+1,c[2]);px(x0+i+3,y0+1,c[2])}break;
  case'bacon':R(x0-1,y0-1,w+2,h+2,OUT);R(x0,y0,w,h,c[0]);for(let i=0;i<w;i++){const s=(i+Math.floor(i/4))%4;if(s<2)px(x0+i,y0+1,c[2]);if(s===2)px(x0+i,y0,c[1])}break;
  case'egg':R(x0-1,y0-1,w+2,h+2,OUT);R(x0,y0,w,h,c[0]);R(x0,y0+h-1,w,1,c[1]);{const yw=Math.min(10,Math.max(2,w-6));R(Math.round(x-yw/2),y0+1,yw,3,'#ffb81a');R(Math.round(x-yw/2)+1,y0,Math.max(1,yw-2),1,'#ffb81a');px(Math.round(x-yw/2)+1,y0+1,'#ffe45a')}break;
  case'fish':R(x0-1,y0-1,w+2,h+2,OUT);R(x0,y0,w,h,c[0]);R(x0,y0,w,1,c[2]);R(x0,y0+h-1,w,1,c[1]);for(let i=1;i<w-1;i+=4)px(x0+i,y0+2+(i%3),c[1]);break}
}
function drawPlate(x0,y0,w,skin,t){
 const S={white:['#ffffff','#c8d0e0'],blue:['#ffffff','#3a6ad8'],check:['#ffffff','#e2402f'],wood:['#c98a4e','#8a5a2a'],neon:['#3a2a6a','#ff5aa5'],gold:['#ffe45a','#c9921f']}[skin]||['#ffffff','#c8d0e0'];
 R(x0-1,y0-1,w+2,5,OUT);R(x0,y0,w,3,S[0]);R(x0,y0+2,w,1,S[1]);R(x0+2,y0+3,w-4,1,OUT);
 if(skin==='check')for(let i=0;i<w;i+=4)R(x0+i,y0,2,1,S[1]);else if(skin==='neon'){R(x0,y0,w,1,(Math.floor(t*4)%2)?'#7ee8ff':'#ff5aa5')}else if(skin==='gold')for(let i=2;i<w;i+=7)px(x0+i,y0,'#fff7c2');else R(x0,y0,w,1,mix(S[0],'#ffffff',.5))}

/* ---------- chef ---------- */
function drawChef(x,y,o){ // x centre, y feet
 o=o||{};const t=o.t||0,mood=o.mood||'idle';x=Math.round(x);y=Math.round(y);
 const bob=mood==='happy'?Math.round(Math.abs(Math.sin(t*10))*2):0;y-=bob;
 // body
 R(x-8,y-14,16,14,OUT);R(x-7,y-13,14,12,'#ffffff');R(x-7,y-13,14,1,'#ffffff');R(x-1,y-12,2,10,'#d8dce8');px(x-4,y-10,'#c8343a');px(x-4,y-7,'#c8343a');
 R(x-6,y-2,5,2,OUT);R(x+1,y-2,5,2,OUT);
 // apron
 R(x-5,y-8,10,7,'#e2e6f0');R(x-5,y-8,10,1,'#c8cde0');
 // head
 R(x-6,y-24,12,11,OUT);R(x-5,y-23,10,9,'#f2c08a');R(x-5,y-23,10,1,'#ffd8a8');
 const blink=(t%3.2)<.12;if(blink){R(x-3,y-19,2,1,OUT);R(x+1,y-19,2,1,OUT)}else{R(x-3,y-20,2,2,OUT);R(x+1,y-20,2,2,OUT)}
 R(x-3,y-17,6,1,'#7a3a1a'); // moustache
 if(mood==='happy'){R(x-2,y-16,4,1,OUT);px(x-2,y-17,OUT);px(x+1,y-17,OUT)}else if(mood==='sad'){R(x-1,y-15,2,1,OUT);px(x-2,y-14,OUT);px(x+1,y-14,OUT)}else R(x-1,y-15,2,1,OUT);
 R(x-6,y-18,1,2,'#ff9a8a');R(x+5,y-18,1,2,'#ff9a8a');
 // arms + spatula
 R(x-10,y-12,3,7,OUT);R(x-9,y-11,2,5,'#ffffff');R(x+7,y-13,3,6,OUT);R(x+8,y-12,2,4,'#ffffff');R(x+9,y-20,1,8,'#7a5230');R(x+7,y-23,5,4,OUT);R(x+8,y-22,3,2,'#c9d3dd');
 drawHat(o.hat||'toque',x,y-24,t)}
function drawHat(h,x,y,t){ // y = top of head
 switch(h){
  case'toque':R(x-6,y-3,12,4,OUT);R(x-5,y-2,10,2,'#ffffff');R(x-7,y-11,14,9,OUT);R(x-6,y-10,12,7,'#ffffff');R(x-4,y-12,8,3,OUT);R(x-3,y-11,6,2,'#ffffff');R(x-6,y-10,12,1,'#ffffff');R(x+2,y-9,2,5,'#e6e9f2');break;
  case'paper':R(x-7,y-5,14,6,OUT);R(x-6,y-4,12,4,'#ffffff');R(x-6,y-2,12,1,'#c8343a');R(x-4,y-7,8,3,OUT);R(x-3,y-6,6,2,'#ffffff');break;
  case'cowboy':R(x-10,y-2,20,3,OUT);R(x-9,y-1,18,1,'#a8693a');R(x-5,y-8,10,7,OUT);R(x-4,y-7,8,5,'#a8693a');R(x-4,y-3,8,1,'#5a2a1a');break;
  case'beret':R(x-7,y-5,14,5,OUT);R(x-6,y-4,12,3,'#c8343a');R(x-1,y-7,2,2,OUT);R(x-6,y-4,4,1,'#ff6a6a');break;
  case'pirate':R(x-8,y-6,16,7,OUT);R(x-7,y-5,14,5,'#2a2a3a');R(x-2,y-4,4,3,'#ffffff');px(x-1,y-3,OUT);px(x+1,y-3,OUT);R(x-9,y-2,18,2,OUT);break;
  case'party':R(x-4,y-3,8,3,OUT);R(x-3,y-11,6,9,OUT);R(x-2,y-10,4,8,'#ff5aa5');R(x-1,y-12,2,2,OUT);px(x,y-13,'#ffe45a');R(x-2,y-7,4,1,'#ffe45a');R(x-2,y-4,4,1,'#7ee8ff');break;
  case'astro':cx.globalAlpha=.35;R(x-8,y-4,16,16,'#bfe8ff');cx.globalAlpha=1;R(x-9,y-5,18,1,OUT);R(x-9,y-5,1,18,OUT);R(x+8,y-5,1,18,OUT);R(x-6,y-3,3,2,'#ffffff');R(x-1,y-8,2,3,OUT);px(x-1,y-9,Math.floor(t*4)%2?'#ff5a5a':'#ffe45a');break;
  case'crown':R(x-7,y-5,14,6,OUT);R(x-6,y-4,12,4,'#ffd23c');R(x-6,y-8,2,4,OUT);R(x-1,y-9,2,5,OUT);R(x+4,y-8,2,4,OUT);px(x-5,y-7,'#ffd23c');px(x,y-8,'#ffd23c');px(x+5,y-7,'#ffd23c');px(x-3,y-3,'#ff4d6a');px(x+2,y-3,'#7ee8ff');R(x-6,y-1,12,1,'#c9921f');break}}

/* ---------- customers (16x16 portraits) ---------- */
const SKIN=['#f2c08a','#d8955a','#8a5a3a','#f8d8b8','#b87a4a','#6a3a24'],HAIR=['#5a2a1a','#1a1a2a','#e8c040','#c84a2a','#3a2a1a','#8a8a9a'];
function drawCustomer(cust,face,x,y,t,mood){ // x,y top-left of a 18x18 box
 x=Math.round(x);y=Math.round(y);mood=mood||0;
 R(x-1,y-1,20,20,OUT);R(x,y,18,18,'#bfe8ff');
 if(cust==='cat'){R(x+2,y+4,14,13,OUT);R(x+3,y+5,12,11,'#ff9a3a');R(x+2,y+1,4,4,OUT);R(x+3,y+2,2,3,'#ff9a3a');R(x+12,y+1,4,4,OUT);R(x+13,y+2,2,3,'#ff9a3a');
  R(x+5,y+8,2,2,OUT);R(x+11,y+8,2,2,OUT);px(x+9,y+11,'#ff5aa5');R(x+8,y+12,3,1,OUT);R(x+3,y+10,3,1,'#ffffff');R(x+12,y+10,3,1,'#ffffff');R(x+6,y+5,1,2,'#c8601f');R(x+11,y+5,1,2,'#c8601f');return}
 if(cust==='critic'){R(x+3,y+3,12,13,OUT);R(x+4,y+4,10,11,'#a8b0c8');R(x+4,y+4,10,1,'#d8dce8');R(x+8,y,2,3,OUT);px(x+9,y-1,Math.floor(t*3)%2?'#ff4d4d':'#ffe45a');
  R(x+5,y+7,3,3,OUT);px(x+6,y+8,'#7ee8ff');R(x+10,y+6,4,4,'#ffd23c');R(x+11,y+7,2,2,OUT);px(x+12,y+8,'#7ee8ff');R(x+5,y+12,8,1,OUT);if(mood<0)px(x+5,y+11,OUT);return}
 const kid=cust==='kid';const s=SKIN[face%6],hcol=HAIR[(face*5)%6];
 const hx=x+(kid?4:3),hy=y+(kid?6:4),hw=kid?10:12,hh=kid?10:12;
 R(hx-1,hy-1,hw+2,hh+2,OUT);R(hx,hy,hw,hh,s);R(hx,hy,hw,3,hcol);if(!kid&&face%2)R(hx-1,hy+3,2,6,hcol);
 R(hx+2,hy+5,2,2,OUT);R(hx+hw-4,hy+5,2,2,OUT);
 if(mood>0){R(hx+3,hy+8,hw-6,1,OUT);px(hx+2,hy+7,OUT);px(hx+hw-3,hy+7,OUT)}else if(mood<0){R(hx+3,hy+9,hw-6,1,OUT);px(hx+2,hy+10,OUT);px(hx+hw-3,hy+10,OUT)}else R(hx+4,hy+8,hw-8,1,OUT);
 if(kid){R(hx-1,hy-3,hw+2,3,OUT);R(hx,hy-2,hw,2,'#3a86c8');R(hx+3,hy-5,4,1,'#ff4d4d');px(hx+5,hy-4,OUT)}
 if(!kid&&face===3){R(hx+1,hy+4,4,3,OUT);R(hx+hw-5,hy+4,4,3,OUT);R(hx+5,hy+5,2,1,OUT)}}
function drawIngIcon(k,x,y,w){w=w||12;if(k==='bun')drawIng('bun',x,y+5,w,{top:true});else drawIng(k,x,y+Math.min(5,ING[k].h)+1,w)}

/* Burger Tower Rush v1.0.2 - step-by-step tutorial ("lesson" screen): 8 short illustrated steps with highlights, arrows, a step counter and Back / Next / Skip.
   Shown automatically before a new player's first run (after OPEN THE GRILL!), and any time from Settings > REPLAY TUTORIAL or How to Play > STEP-BY-STEP TUTORIAL.
   The pictures are illustrations only; nothing here touches the simulation or the balance. */
const LESSON_N=8;
const LESSON_TITLES=['YOUR GOAL','CONTROLS','DROP IT','LINE IT UP','READ THE TICKET','SERVE + TIPS','WATCH OUT','SPECIALS'];
const LESSON_TEXT=[
 ['STACK INGREDIENTS ON THE BURGER.','EACH BURGER SERVED = 1 ORDER.','ENDLESS: TALLEST TOWER WINS.','SHIFTS: SERVE EVERY ORDER.'],
 ['TAP OR CLICK ANYWHERE TO DROP.','KEYS: SPACE, DOWN, ENTER OR S.','PAUSE: TOP RIGHT, OR ESC / P'],
 ['A PIECE MOVES ACROSS THE TOP.','TAP WHEN IT IS OVER THE BURGER.'],
 ['OVERHANG GETS CHOPPED OFF,','SO THE STACK GETS NARROWER.','A PERFECT DROP PUTS WIDTH BACK','AND BUILDS A COMBO.'],
 ['THE TICKET SHOWS THE ORDER.','DROP THE HIGHLIGHTED INGREDIENT.','A WRONG ITEM: CUSTOMER -1 STAR.','LATER, WRONG ITEMS CAN SHOW UP!'],
 ['THE TOP BUN SERVES THE ORDER','AND PAYS TIPS. PERFECT DROPS AND','COMBOS OF 3+ ADD EXTRA TIPS.'],
 ['A DROP THAT MISSES THE TOWER','TIPS IT, AND THE RUN ENDS.','WATCH AN AD TO CONTINUE (2 MAX).'],
 ['KID: WANTS A GIANT TOWER.','CRITIC: WANTS PERFECT DROPS.','CAT: ONLY WANTS FISH.','RUSH HOUR: FASTER, TIPS X2.','DAILY: A NEW TASK EACH DAY.']];

function openLesson(ret){G.lesson={step:0,t:0,ret:ret||'title'};G.screen='lesson';G.ptr.down=false;UI.press=null;Audio_.play('click')}
function lessonNext(){const L=G.lesson;if(!L)return;if(L.step<LESSON_N-1){L.step++;L.t=0;Audio_.play('click')}else lessonEnd(false)}
function lessonBack(){const L=G.lesson;if(!L)return;if(L.step>0){L.step--;L.t=0;Audio_.play('back')}else lessonEnd(true)}
function lessonEnd(backedOut){
 const L=G.lesson;if(!L)return;const ret=L.ret;G.lesson=null;G.ptr.down=false;UI.press=null;
 if(!backedOut){SAVE.tutorial=true;writeSave()}
 Audio_.play(backedOut?'back':'jingle');
 if(ret&&ret.kind==='run'){if(backedOut)G.screen='prerun';else startRun(ret.mode,ret.level,Object.assign({},ret.o,{lessonOk:true}))}
 else G.screen=typeof ret==='string'?ret:'title'}

/* ---- little drawing helpers (outlines, arrows, highlights) ---- */
function lFrame(x,y,w,h,c){x=Math.round(x);y=Math.round(y);R(x,y,w,2,c);R(x,y+h-2,w,2,c);R(x,y,2,h,c);R(x+w-2,y,2,h,c)}
function lHighlight(x,y,w,h,col){col=col||'#ffe45a';const a=.55+.45*Math.sin(G.t*6);cx.globalAlpha=.16*a;R(x,y,w,h,col);cx.globalAlpha=1;lFrame(x-1,y-1,w+2,h+2,OUT);lFrame(x,y,w,h,col)}
function lArrow(x,y,dir){ // a chunky pixel arrow whose TIP is at (x,y); dir 'd','u','l','r'. Bobs gently toward its tip.
 const b=Math.round((Math.sin(G.t*5)+1)*1.3),dx={l:-1,r:1,u:0,d:0}[dir],dy={u:-1,d:1,l:0,r:0}[dir];
 x=Math.round(x+dx*b);y=Math.round(y+dy*b);
 const row=(i,half,col)=>{const px_=x-dx*i,py_=y-dy*i; // i px behind the tip
  if(dx===0)R(px_-half,py_,half*2+1,1,col);else R(px_,py_-half,1,half*2+1,col)};
 for(const[o,col]of[[1,OUT],[0,'#ffe45a']]){
  for(let i=0;i<=6;i++)row(i,i+o,col);                 // head: 1px at the tip, widening backwards
  for(let i=7;i<=15;i++)row(i,2+o,col)}}               // shaft
function lStack(x,yb,list,w){let y=yb;const out=[];for(const it of list){const h=it.k==='plate'?3:ING[it.k].h;const ww=it.w||w;drawIng(it.k,x+(it.dx||0),y,ww,{top:it.top,t:G.t});out.push({k:it.k,x:x+(it.dx||0),yb:y,yt:y-h,w:ww});y-=h}out.top=y;return out}
function lRail(x,ry,piece,pw,swing){if(swing){R(x+20-3,ry-22,7,4,OUT);R(x+20-2,ry-21,5,2,'#c9d3dd');cx.strokeStyle=OUT;cx.lineWidth=1;cx.beginPath();cx.moveTo(x+20.5,ry-18);cx.lineTo(Math.round(x)+.5,ry+8);cx.stroke()}
 else{R(0,ry,W,2,'#8a94a8');R(0,ry,W,1,'#e6eef5');R(Math.round(x)-3,ry-1,7,4,OUT);R(Math.round(x)-2,ry,5,2,'#ffd23c');R(Math.round(x),ry+3,1,7,OUT)}
 const yb=ry+10+ING[piece].h;drawIng(piece,x,yb,pw,{top:piece==='bun',t:G.t});return yb}
function lGuide(x,y0,y1){cx.globalAlpha=.45;for(let y=y0;y<y1;y+=4)R(Math.round(x),y,1,2,'#ffffff');cx.globalAlpha=1}
function lTap(x,y){const p=(G.t*1.2)%1;cx.globalAlpha=(1-p)*.9;const r=4+p*10;lFrame(x-r,y-r,2*r,2*r,'#ffffff');cx.globalAlpha=1;
 drawBM(['..##.....','..##.....','..##.....','..##.##..','.#######.','#########','#########','.#######.','..#####..'],x-3,y+2,OUT,1);
 drawBM(['...#.....','...#.....','...#.....','...#.....','..###.#..','.#######.','.#######.','..#####..','...###...'],x-3,y+2,'#fff6e0',1)}
function lTicket(x,y,w,items,idx,cust,stars){panel(x,y,w,26,cust==='cat'?'#ffe8d0':cust==='kid'?'#e0f0ff':cust==='critic'?'#e6e6f0':'#fff6e0');
 drawCustomer(cust||'regular',0,x+4,y+4,G.t,0);const n=items.length,sp=Math.min(18,Math.floor((w-52)/n));
 for(let i=0;i<n;i++){const ix=x+28+i*sp+sp/2,k=items[i];if(i===idx){R(Math.round(ix-sp/2),y+3,sp,16,'#ffd23c');R(Math.round(ix-sp/2),y+3,sp,1,'#fff7c2')}
  cx.globalAlpha=i<idx?.35:1;drawIngIcon(k,ix,y+(sp>=16?5:6),Math.max(6,sp-4));cx.globalAlpha=1}
 for(let i=0;i<3;i++)iconStar(x+w-30+i*10,y+20,i<(stars==null?3:stars),1);
 return{x:x+28+idx*sp,y:y+3,w:sp,h:16}}
function lKey(x,y,w,label){R(x-1,y-1,w+2,17,OUT);R(x,y,w,15,'#4a1a2a');R(x,y,w,1,'#9a4a5a');R(x,y+13,w,2,'#2a0e18');fitText(label,x+w/2,y+4,w,{pad:2,col:'#fff'})}
function lPauseIcon(x,y){R(x-1,y-1,23,23,OUT);R(x,y,21,21,'#c8343a');R(x,y,21,2,'#ff8a8a');R(x+6,y+5,3,11,'#fff');R(x+12,y+5,3,11,'#fff')}

/* ---- the 8 step pictures. Picture area: x 6..210, y top..bot. Each picture is a block of fixed height, centred vertically. ---- */
const lMid=(top,bot,h)=>Math.round(top+Math.max(0,(bot-top-h)/2));
function lFloor(x,y,w){R(x-w/2-8,y,w+16,2,OUT);R(x-w/2-7,y+1,w+14,1,'#e6eef5')}
function lPicGoal(top,bot){const t=G.t,y0=lMid(top,bot,176)+44;
 panel(8,y0,96,32,'#2a2040');T('ENDLESS TOWER',56,y0+4,1,'#ffd23c','c',null);T('TALLEST TOWER',56,y0+14,1,'#fff','c',null);T('= BEST IN CM',56,y0+23,1,'#fff','c',null);
 panel(112,y0,96,32,'#2a2040');T('DINER SHIFTS',160,y0+4,1,'#7dff9a','c',null);T('30 LEVELS',160,y0+14,1,'#fff','c',null);T('1-3 STARS EACH',160,y0+23,1,'#fff','c',null);
 const fy=y0+124;lFloor(W/2+10,fy,150);
 lStack(W/2+22,fy,[{k:'plate'},{k:'bun'},{k:'patty'},{k:'cheese'},{k:'lettuce'},{k:'tomato'},{k:'patty'},{k:'cheese'},{k:'onion'},{k:'bun',top:true}],64);
 drawChef(W/2-40,fy,{t,hat:SAVE.eq.hat,mood:'happy'});
 const hTop=fy-51;lHighlight(W/2-16,hTop,76,fy-hTop+2);lArrow(W/2+22,hTop-3,'d');
 const rx=W-16;R(rx,hTop,1,fy-hTop,'#ffe45a');for(let y=hTop;y<=fy;y+=8)R(rx-3,y,7,1,'#ffe45a');T('CM',rx,hTop-10,1,'#ffe45a','c',null)}
function lPicControls(top,bot){const y0=lMid(top,bot,160);
 // touch / click
 panel(8,y0,200,46,'#2a2040');lTap(34,y0+20);
 T('TOUCH: TAP ANYWHERE',62,y0+10,1,'#ffd23c','l',null);T('MOUSE: CLICK ANYWHERE',62,y0+22,1,'#fff','l',null);T('TO DROP THE PIECE',62,y0+33,1,'#fff','l',null);
 lHighlight(13,y0+5,42,36);
 // keyboard
 const ky=y0+56;panel(8,ky,200,44,'#2a2040');T('KEYBOARD: DROP',16,ky+5,1,'#ffd23c','l',null);
 lKey(16,ky+20,46,'SPACE');lKey(68,ky+20,24,'');{const kx=80,kyy=ky+23;R(kx-1,kyy,3,5,'#fff');R(kx-4,kyy+5,9,1,'#fff');R(kx-3,kyy+6,7,1,'#fff');R(kx-2,kyy+7,5,1,'#fff');R(kx-1,kyy+8,3,1,'#fff')}
 lKey(98,ky+20,46,'ENTER');lKey(150,ky+20,24,'S');
 lHighlight(12,ky+16,166,24);
 // pause
 const qy=ky+54;panel(8,qy,200,40,'#2a2040');lPauseIcon(20,qy+9);T('PAUSE: THIS BUTTON,',52,qy+10,1,'#ffd23c','l',null);T('OR ESC / P',52,qy+22,1,'#fff','l',null);
 lHighlight(15,qy+4,31,31)}
function lPicDrop(top,bot){const t=G.t,y0=lMid(top,bot,124);
 const px_=W/2+Math.sin(t*1.3)*52;
 const ry=y0+6,pyb=lRail(px_,ry,'patty',56);
 const fy=y0+120;lFloor(W/2,fy,90);const st=lStack(W/2,fy,[{k:'plate'},{k:'bun'},{k:'cheese'},{k:'lettuce'}],64);
 lGuide(px_,pyb+2,st.top-1);
 lHighlight(W/2-34,st.top-2,68,fy-st.top+2,'#7dff9a');
 lArrow(W/2,st.top-6,'d');
 lTap(W-28,y0+84)}
function lPicAlign(top,bot){const t=G.t,y0=lMid(top,bot,150);
 const fy=y0+112,lx=58,rx=158;lFloor(lx,fy,70);lFloor(rx,fy,70);
 // left: sloppy - the new cheese landed shifted to the right; the part past the patty's edge is chopped off and falls
 lStack(lx,fy,[{k:'plate'},{k:'bun',w:60},{k:'patty',w:60}],60);
 const topP=fy-18,ch=ING.cheese.h;          // top of the patty
 const cL=lx-24,keepR=lx+18,cR=lx+36;       // cheese spans cL..cR; the patty's right edge is keepR
 R(cL-1,topP-ch-1,keepR-cL+1,ch+2,OUT);R(cL,topP-ch,keepR-cL,ch,'#ffc83a');R(cL,topP-ch,keepR-cL,1,'#fff0a0');
 const bob=Math.round(Math.sin(t*3)*1.5),fx=keepR+4,fyb=topP+1+bob;   // the chopped overhang, just cut off
 R(fx-1,fyb-ch-1,cR-keepR+2,ch+2,OUT);R(fx,fyb-ch,cR-keepR,ch,'#ffc83a');R(fx,fyb-ch,cR-keepR,1,'#fff0a0');
 lHighlight(keepR-1,topP-ch-3,cR-keepR+3,ch+6,'#ff8a7a');lArrow((keepR+cR)/2,topP-ch-6,'d');
 T('SLOPPY',lx,fy+8,1,'#ff8a7a','c',null);T('CHOPPED!',lx,fy+18,1,'#ff8a7a','c',null);
 // right: perfect - lined up, grows back, combo
 lStack(rx,fy,[{k:'plate'},{k:'bun',w:60},{k:'patty',w:60},{k:'cheese',w:62},{k:'lettuce',w:62}],60);
 T('PERFECT!',rx,fy+8,1,'#7dff9a','c',null);T('COMBO X3',rx,fy+18,1,'#7dff9a','c',null);
 lHighlight(rx-33,fy-25,66,24,'#7dff9a');lArrow(rx,fy-29,'d')}
function lPicTicket(top,bot){const t=G.t,y0=lMid(top,bot,160);
 const hi=lTicket(10,y0+18,W-20,['bun','patty','cheese','lettuce','bun'],2,'regular',3);
 lHighlight(hi.x-2,hi.y-2,hi.w+4,hi.h+4);lArrow(hi.x+hi.w/2,y0+15,'d');
 T('NEXT INGREDIENT',hi.x+hi.w/2,y0+50,1,'#ffe45a','c',null);
 const ry=y0+72,ax=64+Math.sin(t*1.1)*22;
 const ybA=lRail(ax,ry,'cheese',44);
 const dx0=W-46,dyb=ry+10+ING.tomato.h;drawIng('tomato',dx0,dyb,44,{t});
 cx.globalAlpha=.6+.4*Math.abs(Math.sin(t*5));T('X',dx0,ry-14,2,'#ff4d4d','c');cx.globalAlpha=1;
 lHighlight(ax-25,ybA-ING.cheese.h-2,50,ING.cheese.h+4,'#7dff9a');lHighlight(dx0-25,dyb-ING.tomato.h-2,50,ING.tomato.h+4,'#ff6a5a');
 T('ON THE TICKET',64,ry+34,1,'#7dff9a','c',null);T('DECOY',W-12,ry+34,1,'#ff8a7a','r',null);
 const fy=y0+156;lFloor(W/2,fy,90);const st=lStack(W/2,fy,[{k:'plate'},{k:'bun'},{k:'patty'}],64);lGuide(ax,ybA+2,st.top-1)}
function lPicServe(top,bot){const t=G.t,y0=lMid(top,bot,164);
 const hi=lTicket(10,y0+18,W-20,['bun','patty','cheese','bun'],3,'regular',3);
 lHighlight(hi.x-2,hi.y-2,hi.w+4,hi.h+4);lArrow(hi.x+hi.w/2,y0+15,'d');
 const ry=y0+74,px_=W/2+Math.sin(t*1.2)*36;const yb=lRail(px_,ry,'bun',60);
 const fy=y0+146;lFloor(W/2,fy,90);const st=lStack(W/2,fy,[{k:'plate'},{k:'bun'},{k:'patty'},{k:'cheese'}],64);
 lGuide(px_,yb+2,st.top-1);
 T('TOP BUN',W-12,yb-6,1,'#ffe45a','r',null);
 iconTip(W/2-34,y0+160);T('+TIPS',W/2-26,y0+156,1,'#fff7c2','l',null);T('ORDER UP!',W/2+12,y0+156,1,'#7dff9a','l',null)}
function lPicMiss(top,bot){const t=G.t,y0=lMid(top,bot,150);
 const ry=y0+6;R(0,ry,W,2,'#8a94a8');R(0,ry,W,1,'#e6eef5');
 const fy=y0+146;lFloor(70,fy,90);
 // the tower leans as it tips
 cx.save();cx.translate(70,fy);cx.rotate(-.22-Math.sin(t*2)*.03);cx.translate(-70,-fy);
 lStack(70,fy,[{k:'plate'},{k:'bun'},{k:'cheese'},{k:'lettuce'},{k:'patty'}],60);cx.restore();
 // the missed patty falls straight down beside the tower, nowhere near it
 const fall=(t*.6)%1.4,my=ry+44+Math.min(fall,1.15)*56;drawIng('patty',W-44,my,52,{t});
 lHighlight(W-74,my-ING.patty.h-4,60,ING.patty.h+8,'#ff8a7a');T('MISSED!',W-44,my+8,1,'#ff8a7a','c',null);
 const wy=y0+40;panel(10,wy,88,32,'#4a1a1a');T('OOPS!',54,wy+4,2,'#ff6a5a','c');T('TOWER TIPPED',54,wy+21,1,'#ffd08a','c',null);
 lArrow(104,wy+16,'l')}
function lPicSpecials(top,bot){const t=G.t,y0=lMid(top,bot,160);
 const rows=[['kid','KID: GIANT TOWER, MORE TIPS'],['critic','CRITIC: PERFECT DROPS ONLY'],['cat','CAT: ONLY WANTS FISH']];
 rows.forEach((r,i)=>{const y=y0+i*32;panel(8,y,200,29,'#2a2040');drawCustomer(r[0],1,14,y+5,t,0);fitText(r[1],40,y+11,164,{al:'l',pad:0,col:'#fff'})});
 const y=y0+3*32;const a=Math.floor(t*4)%2;R(8,y,200,26,OUT);R(9,y+1,198,24,a?'#ff4d4d':'#c9601f');T('RUSH HOUR: FASTER, TIPS X2',108,y+9,1,'#fff','c',null);
 const y2=y+32;panel(8,y2,200,26,'#2a2040');iconTip(22,y2+13);fitText('DAILY: NEW TASK EACH DAY',34,y2+10,170,{al:'l',pad:0,col:'#ffe45a'})}

/* ---- the screen ---- */
function scrLesson(){
 const L=G.lesson||(G.lesson={step:0,t:0,ret:'title'});L.t+=0;
 bgMenu();dim(.35);
 // header: title + skip + step counter
 const last=L.step===LESSON_N-1;
 fitText('HOW TO PLAY',8,7,120,{al:'l',pad:0,sc:1,col:'#ffd23c'});
 btn('lskip',W-50,3,44,16,'SKIP',()=>lessonEnd(false),{col:'grey',sc:1});
 const cc='STEP '+(L.step+1)+' / '+LESSON_N;T(cc,W/2,7,1,'#fff','c',{c:'#7a3a1a'});
 // progress dots
 const dw=10,dx0=W/2-(LESSON_N*dw)/2+dw/2;for(let i=0;i<LESSON_N;i++){const x=dx0+i*dw;R(x-3,19,7,5,OUT);R(x-2,20,5,3,i<L.step?'#7dff9a':i===L.step?'#ffe45a':'#5a5068')}
 // layout: picture panel, text panel, nav
 const navY=H-28,textH=62,textY=navY-6-textH,picTop=28,picBot=textY-6;
 panel(6,picTop,W-12,picBot-picTop,'#1e1830');
 cx.save();cx.beginPath();cx.rect(7,picTop+1,W-14,picBot-picTop-2);cx.clip();
 [lPicGoal,lPicControls,lPicDrop,lPicAlign,lPicTicket,lPicServe,lPicMiss,lPicSpecials][L.step](picTop+2,picBot-2);
 cx.restore();
 panel(6,textY,W-12,textH,'#2a1020');
 fitText(LESSON_TITLES[L.step],W/2,textY+5,W-24,{sc:2,pad:2,col:'#ffd23c'});
 const lines=LESSON_TEXT[L.step];lines.forEach((l,i)=>fitText(l,W/2,textY+22+i*8,W-20,{pad:2,col:'#fff'}));
 const bw=(W-12-6-44)/2;
 btn('lback',6,navY,bw,24,L.step===0?'BACK':'< BACK',()=>lessonBack(),{col:'blue',sc:1});
 btn('lnext',12+bw,navY,bw+44,24,last?(L.ret&&L.ret.kind==='run'?"LET'S COOK!":'DONE'):'NEXT >',()=>lessonNext(),{col:'green',sc:2})}

/* Burger Tower Rush - menu screens (immediate-mode pixel UI) */
function iconTip(x,y){R(x-4,y-4,9,9,OUT);R(x-3,y-3,7,7,'#ffd23c');R(x-3,y-3,7,1,'#fff7c2');R(x,y-2,1,5,'#a8651a');R(x-1,y-2,3,1,'#a8651a');R(x-1,y,3,1,'#a8651a');R(x-1,y+2,3,1,'#a8651a')}
function iconClock(x,y){R(x-4,y-4,9,9,OUT);R(x-3,y-3,7,7,'#bfe8ff');R(x,y-2,1,3,OUT);R(x,y,2,1,OUT)}
const CUST_NAME={regular:'REGULAR',kid:'KID: GIANT TOWER!',critic:'ROBOT CRITIC: PERFECTS!',cat:'CAT: FISH ONLY!'};
function bgMenu(){const t=G.t;drawBG(0,t,SAVE.eq.theme,1)}
function menuBurger(x,yb,w,t,hat){ // decorative burger tower used on the title / shop
 const stack=['plate','bun','patty','cheese','lettuce','tomato','patty','cheese','onion','bun'];let y=yb;
 stack.forEach((k,i)=>{const h=k==='plate'?3:ING[k].h;const wob=Math.round(Math.sin(t*2+i*.7)*Math.min(2,i*.3));drawIng(k,x+wob,y,k==='plate'?w+14:w,{top:i===stack.length-1,t});y-=h})}
function scrTitle(){
 bgMenu();dim(.1);const oy=offY(),t=G.t;
 T('BURGER',W/2,10+oy*.4,5,'#ffd23c','c',{c:'#a83f31'});T('TOWER RUSH',W/2,48+oy*.4,3,'#ffffff','c',{c:'#c8343a'});
 const by=168+oy*.8;menuBurger(W/2+18,by,64,t);drawChef(W/2-42,by+2,{t,hat:SAVE.eq.hat,mood:'happy'});
 const y0=180+oy;
 btn('endless',20,y0,W-40,28,'ENDLESS TOWER',()=>openPrerun('endless',0),{col:'yellow',sc:2,icon:iconPlay});
 btn('chal',20,y0+34,W-40,28,'DINER SHIFTS',()=>{Audio_.play('click');G.screen='levels'},{col:'green',sc:2});
 const half=(W-48)/2;
 btn('shop',20,y0+68,half,24,'SHOP',()=>{Audio_.play('click');G.screen='shop'},{col:'blue',sc:2});
 btn('daily',28+half,y0+68,half,24,'DAILY',()=>{Audio_.play('click');G.screen='daily'},{col:'orange',sc:2});
 if(dailyReady()){const bx=28+half+half-4,by2=y0+68;R(bx-1,by2-3,9,9,OUT);R(bx,by2-2,7,7,'#ff3b3b');T('!',bx+4,by2-1,1,'#fff','c',null)}
 btn('set',20,y0+98,half,20,'SETTINGS',()=>{Audio_.play('click');G.screen='settings'},{col:'grey',sc:1});
 btn('how',28+half,y0+98,half,20,'HOW TO PLAY',()=>{Audio_.play('click');G.screen='how'},{col:'grey',sc:1});
 iconTip(12,H-31);T(fmt(SAVE.tips),20,H-34,1,'#fff7c2','l');T('BEST '+fmt(SAVE.best)+' CM',W-8,H-34,1,'#ffffff','r');
 T('MADE BY RETROGAMINGDAD',W/2,H-19,1,'#ffd23c','c',{c:'#7a3a1a'});T('V'+VERSION,W/2,H-8,1,'#e6eef5','c',{c:'#7a3a1a'})}
function dailyReady(){const m=missionFor(SAVE.daily.d);return SAVE.daily.prog>=m.goal&&!SAVE.daily.claimed}
function openPrerun(mode,level){Audio_.play('click');G.pre={mode,level};G.screen='prerun'}
function scrPrerun(){bgMenu();dim(.5);const oy=offY();const pr=G.pre;const L=pr.level?levelParams(pr.level):null;
 const y=70+oy;panel(14,y,W-28,L?204:170);
 if(L){T('SHIFT '+pr.level,W/2,y+8,2,'#ffd23c','c');T(L.name,W/2,y+26,1,'#fff','c');T(SHIFTS[L.shift].name.toUpperCase()+'  '+L.orders+' ORDERS',W/2,y+38,1,'#bfe8ff','c');
  const st=SAVE.stars[pr.level-1]||0;for(let i=0;i<3;i++)iconStar(W/2-18+i*18,y+58,i<st,1.4);
  T('* SERVE ALL '+L.orders+' ORDERS',22,y+76,1,'#fff','l');T('* EARN '+L.tipGoal+' TIPS',22,y+88,1,'#fff','l');T('* KEEP EVERY CUSTOMER 3 STARS',22,y+100,1,'#fff','l');
  const sp=Object.values(L.specials);let ex=[];if(sp.includes('kid'))ex.push('KID');if(sp.includes('critic'))ex.push('CRITIC');if(sp.includes('cat'))ex.push('CAT');if(L.rushFrom<99)ex.push('RUSH HOUR');if(L.swing)ex.push('SWING');
  if(ex.length)T('TODAY: '+ex.join(', '),W/2,y+114,1,'#ffb13c','c')}
 else{T('ENDLESS',W/2,y+8,3,'#ffd23c','c');T('STACK THE TALLEST TOWER',W/2,y+36,1,'#fff','c');T('BEST '+fmt(SAVE.best)+' CM',W/2,y+50,1,'#bfe8ff','c');
  const ks=['patty','cheese','lettuce','tomato','bacon','egg'];ks.forEach((k,i)=>drawIngIcon(k,32+i*30,y+66,20))}
 const ry=y+(L?132:98);
 if(rewardedShown())btn('rs',22,ry,W-44,28,'SLOW-MO START',()=>{watchRewarded('slowmo_start','Free Slow-Mo Start').then(ok=>{if(ok)startRun(pr.mode,pr.level,{slowStart:true});else toast('NO AD READY, TRY AGAIN')})},{col:'orange',sc:1,sub:'WATCH AD: 10 SLOW DROPS',icon:iconClock});
 btn('go',22,ry+(rewardedShown()?34:0),W-44,26,'OPEN THE GRILL!',()=>startRun(pr.mode,pr.level,{}),{col:'green',sc:1});
 backBtn(()=>{G.screen=pr.level?'levels':'title'})}
function scrLevels(){bgMenu();dim(.55);const oy=offY()*.6;
 const tot=SAVE.stars.reduce((a,b)=>a+(b||0),0);
 T('DINER SHIFTS',W/2,8,2,'#ffd23c','c',{c:'#7a3a1a'});iconStar(W/2-24,32,1,1);T(tot+'/90',W/2-14,29,1,'#fff','l');
 const cw=38,gap=4,x0=(W-(5*cw+4*gap))/2,y0=44+oy,ch=H>=420?46:42,rowGap=H>=420?6:4;
 const cols=['#ffb13c','#3a9ae8','#e2634a','#6a4ac8'];
 for(let n=1;n<=30;n++){const i=n-1,col=i%5,row=Math.floor(i/5),x=x0+col*(cw+gap),y=y0+row*(ch+rowGap);const b=shiftOf(n);
  const unl=n===1||(SAVE.stars[n-2]||0)>=1,st=SAVE.stars[i]||0;
  R(x-1,y-1,cw+2,ch+2,OUT);R(x,y,cw,ch,unl?cols[b]:'#5a5068');R(x,y,cw,2,unl?mix(cols[b],'#fff',.45):'#6a6078');R(x,y+ch-3,cw,3,unl?mix(cols[b],'#000',.35):'#3a3048');
  if(unl){T(n,x+cw/2,y+6,2,'#fff','c',{c:mix(cols[b],'#000',.5)});for(let s=0;s<3;s++)iconStar(x+8+s*11,y+ch-11,s<st,.9)}else iconLock(x+cw/2,y+ch/2-2);
  UI.hits.push({id:'lv'+n,x,y,w:cw,h:ch,cb:unl?()=>openPrerun('level',n):()=>{Audio_.play('nope');toast('FINISH SHIFT '+(n-1)+' FIRST')}})}
 const ly=y0+6*(ch+rowGap)+2;{let lx=20;['MORNING','LUNCH','DINNER','LATE'].forEach((s,i)=>{R(lx,ly,6,6,cols[i]);T(s,lx+8,ly,1,'#fff','l',null);lx+=8+tw(s,1)+10})}
 backBtn(()=>{G.screen='title'})}
/* ---- shop ---- */
const SHOP_TABS=['HATS','PLATES','DINERS','UPGRADE'];
const shopList=tab=>tab===0?HATS:tab===1?PLATES:THEMES,slotOf=tab=>tab===0?'hat':tab===1?'plate':'theme';
function scrShop(){const tab=G.shopTab|0;drawBG(0,G.t,tab===2&&G.pvTheme?G.pvTheme:SAVE.eq.theme,1);dim(.5);
 T('SHOP',10,8,3,'#ffd23c','l',{c:'#7a3a1a'});{const bs=fmt(SAVE.tips);T(bs,W-8,12,2,'#fff7c2','r');iconTip(W-8-tw(bs,2)-8,15)}
 const t=G.t;drawChef(W/2-24,72,{t,hat:G.pvHat||SAVE.eq.hat,mood:'happy'});
 drawIng('plate',W/2+22,72,44,{plate:G.pvPlate||SAVE.eq.plate,t});drawIng('bun',W/2+22,69,30,{});drawIng('patty',W/2+22,60,30,{});drawIng('cheese',W/2+22,54,30,{});drawIng('bun',W/2+22,51,30,{top:true});
 const tw_=(W-8)/4;for(let i=0;i<4;i++){const on=i===tab;btn('tab'+i,4+i*tw_,78,tw_-2,16,SHOP_TABS[i],()=>{Audio_.play('click');G.shopTab=i;UI.scroll.shop=0;G.pvHat=G.pvPlate=G.pvTheme=null},{col:on?'yellow':'dark',sc:1})}
 const ly=98,lh=H-ly-36;G.listRect={x:0,y:ly,w:W,h:lh};
 const items=tab===3?UPGRADES:shopList(tab);const rh=tab===3?44:34;const total=items.length*rh;const maxS=Math.max(0,total-lh);let sy=clamp(UI.scroll.shop||0,0,maxS);UI.scroll.shop=sy;G.listMax=maxS;
 cx.save();cx.beginPath();cx.rect(0,ly,W,lh);cx.clip();
 for(let i=0;i<items.length;i++){const it=items[i],y=ly+i*rh-sy;if(y>ly+lh||y+rh<ly)continue;
  panel(6,y+1,W-12,rh-3,'#2a2040');
  if(tab===3){const lv=SAVE.up[it.id]||0,max=it.max;T(it.name,12,y+4,1,'#fff','l');fitText(it.desc,12,y+14,134,{al:'l',pad:0,sc:1,maxLines:2,col:'#ffd08a'});
   for(let k=0;k<max;k++){R(12+k*10,y+33,8,6,OUT);R(13+k*10,y+34,6,4,k<lv?'#4fd05a':'#4a4060')}
   const full=lv>=max,cost=it.costs[lv];const can=!full&&SAVE.tips>=cost;
   btn('up'+it.id,W-66,y+7,54,rh-15,full?'MAX':fmt(cost),()=>buyUpgrade(it),{col:full?'grey':can?'green':'red',sc:1,dis:full,icon:full?null:iconTip})}
  else{const slot=slotOf(tab),own=!!SAVE.own[slot][it.id],eq=SAVE.eq[slot]===it.id;
   if(slot==='hat'){cx.save();cx.beginPath();cx.rect(8,Math.max(ly,y+2),32,rh-5);cx.clip();cx.translate(23,y+rh-6);cx.scale(2,2);drawHat(it.id,0,0,G.t);cx.restore()}
   else if(slot==='plate')drawIng('plate',23,y+rh/2+2,26,{plate:it.id,t:G.t});
   else{const c={chrome:['#f4e9d8','#d8343a'],beach:['#c98a4e','#2e9fd8'],space:['#1c2140','#7ee8ff']}[it.id];R(10,y+5,26,rh-11,OUT);R(11,y+6,24,rh-13,c[0]);R(11,y+rh-12,24,5,c[1])}
   T(it.name,44,y+7,1,'#fff','l');T(own?(eq?'IN USE':'OWNED'):'',44,y+19,1,eq?'#7dff9a':'#ffd08a','l');
   const can=SAVE.tips>=it.price;
   if(!own)btn('b'+slot+it.id,W-78,y+6,66,rh-13,fmt(it.price),()=>{buyItem(slot,it)},{col:can?'green':'red',sc:1,icon:iconTip});
   else btn('e'+slot+it.id,W-78,y+6,66,rh-13,eq?'ON':'USE',()=>{equipItem(slot,it)},{col:eq?'grey':'blue',sc:1,dis:eq});
   UI.hits.unshift({id:'pv'+slot+it.id,x:6,y:Math.max(ly,y+1),w:W-90,h:rh-3,cb:()=>{if(slot==='hat')G.pvHat=it.id;else if(slot==='plate')G.pvPlate=it.id;else G.pvTheme=it.id;Audio_.play('click')}})}}
 cx.restore();
 if(maxS>0){const bh=Math.max(10,lh*lh/total);R(W-3,ly+(lh-bh)*(sy/maxS),2,bh,'#ffd08a')}
 backBtn(()=>{G.screen='title';G.pvHat=G.pvPlate=G.pvTheme=null})}
function buyItem(slot,it){if(SAVE.tips<it.price){Audio_.play('nope');toast('NOT ENOUGH TIPS');return}SAVE.tips-=it.price;SAVE.own[slot][it.id]=1;SAVE.eq[slot]=it.id;writeSave();Audio_.play('buy');vibrate(25);toast('NEW '+it.name.toUpperCase()+'!')}
function equipItem(slot,it){SAVE.eq[slot]=it.id;writeSave();Audio_.play('click')}
function buyUpgrade(it){const lv=SAVE.up[it.id]||0;if(lv>=it.max)return;const c=it.costs[lv];if(SAVE.tips<c){Audio_.play('nope');toast('NOT ENOUGH TIPS');return}SAVE.tips-=c;SAVE.up[it.id]=lv+1;writeSave();Audio_.play('buy');vibrate(25);toast(it.name.toUpperCase()+' LV '+(lv+1))}
function scrDaily(){bgMenu();dim(.6);const oy=offY();const m=missionFor(SAVE.daily.d);const d=SAVE.daily;
 ttl('DAILY SPECIAL',14);const y=70+oy;panel(14,y,W-28,150,'#2a2040');
 T("TODAY'S SPECIAL",W/2,y+10,1,'#ffd08a','c');
 const words=m.text.toUpperCase().split(' ');let lines=[],cur='';for(const w_ of words){if((cur+' '+w_).trim().length>22){lines.push(cur.trim());cur=w_}else cur+=' '+w_}lines.push(cur.trim());
 lines.forEach((l,i)=>T(l,W/2,y+26+i*12,1,'#fff','c'));
 const py=y+68;bar(24,py,W-48,10,d.prog/m.goal,'#4fd05a');T(Math.min(d.prog,m.goal)+' / '+m.goal,W/2,py+14,1,'#fff','c');
 iconTip(W/2-26,y+101);T('+'+m.reward,W/2-18,y+95,2,'#fff7c2','l');
 if(d.claimed)T('CLAIMED! COME BACK TOMORROW',W/2,y+126,1,'#7dff9a','c');
 else btn('claim',W/2-50,y+116,100,26,d.prog>=m.goal?'CLAIM':'KEEP COOKING',()=>claimDaily(),{col:d.prog>=m.goal?'green':'grey',sc:d.prog>=m.goal?2:1,dis:d.prog<m.goal});
 if(runHosted())btn('dlb',W/2-60,y+156,120,20,'LEADERBOARD',()=>openRanks('endless','daily'),{col:'blue',sc:1});
 backBtn(()=>{G.screen='title'})}
function claimDaily(){const m=missionFor(SAVE.daily.d);if(SAVE.daily.prog<m.goal||SAVE.daily.claimed)return;SAVE.daily.claimed=true;SAVE.tips+=m.reward;SAVE.totalTips+=m.reward;writeSave();Audio_.play('tip');Audio_.play('jingle');vibrate(30);toast('+'+m.reward+' TIPS!')}
function scrSettings(){bgMenu();dim(.6);const oy=offY();ttl('SETTINGS',14);const s=SAVE.settings;
 const row=(id,label,key,y)=>{const on=s[key];panel(16,y,W-32,28,'#2a2040');T(label,26,y+10,1,'#fff','l');btn(id,W-78,y+4,56,20,on?'ON':'OFF',()=>{s[key]=!s[key];writeSave();Audio_.apply();if(key==='music'&&s.music)Audio_.music(G.curMusic,true);Audio_.play('click');if(key==='vib'&&s.vib)vibrate(30)},{col:on?'green':'red',sc:1})};
 row('t1','MUSIC','music',70+oy);row('t2','SOUND FX','sfx',104+oy);row('t3','VIBRATION','vib',138+oy);
 let sy3=172+oy;
 if(runHosted()){const on=!!s.remind;panel(16,sy3,W-32,28,'#2a2040');T('DAILY REMINDER',26,sy3+10,1,'#fff','l');btn('trem',W-78,sy3+4,56,20,on?'ON':'OFF',()=>{Audio_.play('click');toggleReminder()},{col:on?'green':'red',sc:1});sy3+=34}
 btn('keys',28,sy3,W-56,22,'KEYBOARD + CONTROLLER',()=>{Audio_.play('click');G.rebinding=null;G.screen='keys'},{col:'blue',sc:1});sy3+=28;
 btn('tut',28,sy3,W-56,22,'REPLAY TUTORIAL',()=>openLesson('settings'),{col:'blue',sc:1});sy3+=30;
 btn('reset',28,sy3,W-56,22,'ERASE SAVE',()=>{G.confirm={text:'ERASE ALL PROGRESS?',yes:()=>{store.del(SAVE_KEY);store.del(LEGACY_SAVE_KEY);SAVE=defSave();loadSave();SAVE.rt=Date.now();writeSave();G.screen='title';toast('SAVE ERASED')}};G.screen='confirm'},{col:'red',sc:1});
 T('MADE BY RETROGAMINGDAD',W/2,H-62,1,'#ffd23c','c');T('V'+VERSION,W/2,H-50,1,'#e6eef5','c');
 backBtn(()=>{G.screen='title'})}
function scrConfirm(){bgMenu();dim(.7);const y=120+offY();panel(18,y,W-36,100,'#2a2040');T(G.confirm.text,W/2,y+16,1,'#fff','c');T('THIS CANNOT BE UNDONE',W/2,y+30,1,'#ffb0a0','c');
 btn('cy',28,y+52,70,26,'YES',()=>{G.confirm.yes()},{col:'red',sc:2});btn('cn',W-98,y+52,70,26,'NO',()=>{G.screen='settings'},{col:'grey',sc:2})}
function scrHow(){bgMenu();dim(.66);ttl('HOW TO PLAY',8,'#ffd23c');const y=34;
 const rows=[['TAP','DROP THE INGREDIENT'],['LINE UP','OVERHANG GETS CHOPPED OFF'],['PERFECT','RESTORES WIDTH + COMBO'],['TICKET','DROP ONLY WHAT IS ORDERED']];
 rows.forEach((r,i)=>{const yy=y+i*31;panel(8,yy,W-16,29,'#2a2040');T(r[0],14,yy+3,2,'#ffd23c','l');T(r[1],14,yy+19,1,'#fff','l',null)});
 T('INGREDIENTS',W/2,y+128,1,'#ffd08a','c');
 const ks=['bun','patty','cheese','lettuce','tomato','onion','pickles','bacon','egg','fish'];ks.forEach((k,i)=>{const x=24+(i%5)*42,yy=y+150+Math.floor(i/5)*26;drawIng(k,x,yy,26,{top:k==='bun'});T(ING[k].name,x,yy+4,1,'#fff','c',null)});
 T('SPECIAL CUSTOMERS',W/2,y+198,1,'#ffd08a','c');
 [['kid','GIANT'],['critic','PERFECT'],['cat','FISH']].forEach((c,i)=>{const x=10+i*70;drawCustomer(c[0],1,x,y+210,G.t,1);T(c[1],x+22,y+216,1,'#fff','l',null)});
 T('WRONG ITEM = -1 STAR. MISS = OOPS!',W/2,y+236,1,'#fff','c');
 if(H>=420)T('TOP BUN SERVES THE ORDER',W/2,y+250,1,'#bfe8ff','c');
 btn('howtut',28,H-56,W-56,22,'STEP-BY-STEP TUTORIAL',()=>openLesson('how'),{col:'blue',sc:1});
 backBtn(()=>{G.screen='title'})}
function scrPause(){drawWorldFrame();dim(.6);const y=100+offY();panel(20,y,W-40,168,'#2a2040');T('PAUSED',W/2,y+10,3,'#ffd23c','c');
 btn('rs2',34,y+42,W-68,24,'RESUME',()=>{Audio_.play('click');resumeGame()},{col:'green',sc:2});
 btn('rt',34,y+72,W-68,22,'RESTART',()=>{Audio_.play('click');restartRun()},{col:'blue',sc:1});
 const s=SAVE.settings,half=(W-80)/2;
 btn('pm',34,y+100,half,20,'MUSIC '+(s.music?'ON':'OFF'),()=>{s.music=!s.music;writeSave();Audio_.apply()},{col:s.music?'green':'red',sc:1});
 btn('ps',46+half,y+100,half,20,'SFX '+(s.sfx?'ON':'OFF'),()=>{s.sfx=!s.sfx;writeSave();Audio_.apply()},{col:s.sfx?'green':'red',sc:1});
 btn('pq',34,y+128,W-68,22,'QUIT TO MENU',()=>{Audio_.play('back');quitToMenu()},{col:'red',sc:1})}
function scrContinue(){drawWorldFrame();dim(.65);const y=96+offY();const w=G.world;panel(14,y,W-28,184,'#2a2040');
 T('OOPS!',W/2,y+10,4,'#ff6a5a','c',{c:'#4a1a1a'});T(heightCm(w)+' CM',W/2,y+46,2,'#fff','c');
 fitText('TOWER TIPPED! KEEP COOKING?',W/2,y+66,W-28,{pad:4,sc:1,col:'#ffd08a'});
 if(rewardedShown())btn('cont',22,y+82,W-44,34,'CONTINUE',()=>{watchRewarded('continue_run','Continue Run').then(ok=>{if(ok)doContinue();else toast('NO AD READY, TRY AGAIN')})},{col:'green',sc:2,sub:'WATCH AN AD',icon:iconPlay});
 btn('nothx',22,y+126,W-44,26,'NO THANKS',()=>{Audio_.play('back');finishRun()},{col:'grey',sc:1});
 T(w.revives+'/2 CONTINUES USED',W/2,y+162,1,'#ffd08a','c',null)}
function scrResult(){const r=G.res;drawBG(0,G.t,SAVE.eq.theme,r.shift);dim(.6);const y=22+offY();
 if(r.level){T(r.win?'SHIFT DONE!':'SHIFT OVER',W/2,y,2,r.win?'#7dff9a':'#ff8a7a','c');T('SHIFT '+r.level+' '+levelParams(r.level).name.toUpperCase(),W/2,y+20,1,'#ffd08a','c')}
 else T('CLOSING TIME',W/2,y,2,'#ffd23c','c',{c:'#7a3a1a'});
 panel(14,y+34,W-28,r.level?142:102,'#2a2040');
 T(r.cm+' CM',W/2,y+42,3,'#ffffff','c',{c:'#c8343a'});T(r.served+(r.level?'/'+levelParams(r.level).orders:'')+' BURGERS SERVED',W/2,y+68,1,'#bfe8ff','c');
 if(r.level){for(let i=0;i<3;i++){const on=(r.stars||0)>i,pop=clamp((G.t-r.t0-.25*i)*4,0,1);iconStar(W/2-24+i*24,y+92,on&&pop>=1,2)}
  const L=[['SERVED ALL ORDERS',r.info.served],['TIP GOAL '+levelParams(r.level).tipGoal,r.info.tips],['EVERY CUSTOMER 3 STARS',r.info.clean]];L.forEach((l,i)=>T((l[1]?'+ ':'- ')+l[0],24,y+112+i*11,1,l[1]?'#7dff9a':'#ffd08a','l',null))}
 else{if(r.isBest)T('NEW BEST!',W/2,y+82,2,Math.floor(G.t*4)%2?'#ffd23c':'#ffffff','c',{c:'#7a3a1a'});else T('BEST '+fmt(SAVE.best)+' CM',W/2,y+84,1,'#bfe8ff','c')}
 {const ts='+'+fmt(r.doubled?r.tips*2:r.tips)+' TIPS',tsc=tw(ts,2)+8>W-36?1:2,gw=8+tw(ts,tsc),gx=Math.round(W/2-gw/2),ty=y+(r.level?157:102)+(tsc===1?4:0);iconTip(gx,ty+3);T(ts,gx+8,ty,tsc,'#fff7c2','l')}
 if(r.dailyMsg)T(r.dailyMsg,W/2,y+(r.level?180:124),1,'#7dff9a','c');
 let by2=y+(r.level?192:140);const bw=W-36;
 if(!r.doubled&&r.tips>0&&rewardedShown())btn('dbl',18,by2,bw,24,'DOUBLE TIPS',()=>{watchRewarded('double_tips','Double Tips').then(ok=>{if(ok){SAVE.tips+=r.tips;SAVE.totalTips+=r.tips;r.doubled=true;writeSave();Audio_.play('buy');vibrate(25);spawn(20,W/2,H/2,{cols:['#ffd23c','#fff7c2'],s0:30,s1:50,l0:.5,sq:true,sz:3})}else toast('NO AD READY, TRY AGAIN')})},{col:'yellow',sc:1,sub:'WATCH AN AD',icon:iconTip});
 else by2-=28;
 if(!rewardedShown()&&by2===y+(r.level?192:140))by2-=28;
 const nxt=r.level&&r.win&&r.level<30;
 btn('again',18,by2+28,nxt?(bw-4)/2:bw,24,nxt?'NEXT SHIFT':'PLAY AGAIN',()=>{afterRun(()=>{if(nxt)startRun('level',r.level+1,{});else startRun(r.level?'level':'endless',r.level||0,{})})},{col:'green',sc:1});
 if(nxt)btn('retry',22+(bw-4)/2,by2+28,(bw-4)/2,24,'RETRY',()=>{afterRun(()=>startRun('level',r.level,{}))},{col:'blue',sc:1});
 if(rewardedShown()){btn('rs3',18,by2+56,(bw-4)/2,22,'SLOW-MO START',()=>{watchRewarded('slowmo_start','Free Slow-Mo Start').then(ok=>{if(ok)startRun(r.level?'level':'endless',nxt?r.level+1:r.level||0,{slowStart:true});else toast('NO AD READY, TRY AGAIN')})},{col:'orange',sc:1});
  btn('men',22+(bw-4)/2,by2+56,(bw-4)/2,22,'MENU',()=>{afterRun(()=>{G.screen=r.level?'levels':'title'})},{col:'grey',sc:1})}
 else btn('men',18,by2+56,bw,22,'MENU',()=>{afterRun(()=>{G.screen=r.level?'levels':'title'})},{col:'grey',sc:1});
 if(runHosted()){const ry3=by2+82; /* v1.0.5 RUN: beat-my-score challenge link + leaderboard */
  btn('chal',18,ry3,(bw-4)/2,22,'CHALLENGE',()=>shareChallenge(),{col:'orange',sc:1,sub:'BEAT MY SCORE'});
  btn('ranks',22+(bw-4)/2,ry3,(bw-4)/2,22,'LEADERBOARD',()=>openRanks(r.level?'shifts':'endless','result'),{col:'blue',sc:1})}
 if(r.rank)T('LEADERBOARD RANK #'+r.rank,W/2,by2+(runHosted()?108:82),1,'#7dff9a','c',null);
 if(G.challenge){const cs=G.challenge.mode==='shifts'?lbScoreShifts():r.cm;if(G.challenge.mode==='shifts'||!r.level)T(cs>G.challenge.score?'CHALLENGE BEATEN!':'CHALLENGE: BEAT '+G.challenge.score+(G.challenge.mode==='shifts'?' STARS':' CM'),W/2,by2+(runHosted()?118:92),1,cs>G.challenge.score?'#7dff9a':'#ffd08a','c',null)}
 T('MADE BY RETROGAMINGDAD',W/2,H-10,1,'#ffd23c','c',null)}
function scrAd(){if(!G.ad)return;dim(.92);const a=G.ad;T('AD PREVIEW',W/2,H/2-30,2,'#7ee8ff','c');T(a.name.toUpperCase(),W/2,H/2-8,1,'#fff','c');T('PLACEHOLDER - REAL ADS RUN IN THE RUN APP',W/2,H/2+8,1,'#ffd08a','c',null);bar(W/2-50,H/2+26,100,6,a.t/a.dur,'#7ee8ff')}

/* Burger Tower Rush - game flow, input, ads, world drawing, HUD and main loop */
const G={screen:'title',world:null,mode:'endless',level:0,t:0,input:{drop:false},keys:{},ptr:{down:false},hitstop:0,res:null,pre:null,
 shopTab:0,lesson:null,ad:null,lastAdAt:-1e9,curMusic:null,banner:null,tut:null,toastT:0,toastS:'',attempt:0,deb:[],chefMood:'idle',chefT:0,custMood:0,custT:0,comboT:0};
const adsApi=()=>window.BTAds||{isRunHost(){return false},async isRewardedReady(){return false},async showRewarded(){return false},async showInterstitial(){return false}};
const anl=(n,p)=>{try{window.BTAnalytics&&window.BTAnalytics.recordCustomEvent(n,p||{})}catch(e){}};
function toast(s){G.toastS=s;G.toastT=1.8}

/* ---------- ads ---------- */
function adPlaceholder(name,dur){return new Promise(res=>{G.ad={name,t:0,dur:dur||1.8,resolve:res}})}
async function watchRewarded(id,name){
 if(G.ad)return false;if(!rewardedShown())return false;anl('rewarded_'+id+'_request');let ok=false;
 try{const A=adsApi();if(A.isRunHost()){ok=!!(await A.showRewarded({adDisplayId:id,adDisplayName:name}))}else ok=await adPlaceholder(name,1.8)}catch(e){ok=false}
 if(ok){G.lastAdAt=performance.now();anl('rewarded_'+id)}return ok}
function adDue(){return SAVE.runsSinceAd>=3&&performance.now()-G.lastAdAt>75000}
async function maybeInterstitial(){
 if(!adDue())return;if(!interstitialAllowed())return;SAVE.runsSinceAd=0;writeSave();G.lastAdAt=performance.now();anl('interstitial_between_runs');
 try{const A=adsApi();if(A.isRunHost()){await A.showInterstitial({adDisplayId:'between_runs',adDisplayName:'Between Runs'})}else await adPlaceholder('Between Runs',1.4)}catch(e){}}
function afterRun(next){maybeInterstitial().then(()=>{Audio_.play('click');next()})}

/* ---------- run flow ---------- */
function startRun(mode,level,o){
 o=o||{};
 // v1.0.2: a new player sees the step-by-step tutorial once, right before the first run starts (nothing about the run is set up yet)
 if(!SAVE.tutorial&&!o.lessonOk&&!G.ad){Audio_.init();Audio_.resume();openLesson({kind:'run',mode,level,o});return}
 Audio_.init();Audio_.resume();Audio_.play('click');G.ad=null;
 G.mode=mode;G.level=level;G.attempt++;
 const seed=mode==='level'?level*977+G.attempt:(Math.floor(Math.random()*2e9)+1);
 G.tutOn=!SAVE.tutorial;G.tut={step:0,t:0};
 G.world=newWorld({level:mode==='level'?level:0,seed,up:SAVE.up,slowStart:!!o.slowStart,tutorial:G.tutOn});
 PT.length=0;G.deb.length=0;shake=0;flash=0;G.screen='play';G.input.drop=false;G.ptr.down=false;G.hitstop=0;G.comboT=0;
 G.banner=mode==='level'?{t:2.4,text:'SHIFT '+level+': '+levelParams(level).name}:{t:2,text:'ENDLESS TOWER'};
 if(o.slowStart)anl('slowmo_start_used');
 anl('run_start',{mode,level});musicForWorld()}
function restartRun(){startRun(G.mode,G.level,{})}
function quitToMenu(){G.screen=G.mode==='level'?'levels':'title';G.world=null;setMusic('menu')}
function pauseGame(){if(G.screen==='play'&&G.world&&G.world.state==='play'&&!G.ad){G.screen='pause';G.ptr.down=false;Audio_.play('pause')}}
function resumeGame(){G.screen='play';G.ptr.down=false;G.input.drop=false}
function doContinue(){revive(G.world);G.screen='play';G.ptr.down=false;G.input.drop=false;Audio_.play('revive');const w=G.world,top=topLayer(w);spawn(18,top.x,baseY-w.topZ,{cols:['#fff','#ffd23c'],s0:30,s1:60,l0:.5,sq:true,sz:2});toast('BACK ON THE GRILL!')}
function updateDaily(st){const m=missionFor(SAVE.daily.d),d=SAVE.daily;if(d.claimed)return;const v=st[m.stat]||0;if(m.type==='sum')d.prog=Math.min(m.goal,d.prog+v);else d.prog=Math.min(m.goal,Math.max(d.prog,v))}
function finishRun(){
 const w=G.world,win=w.state==='complete';const cm=heightCm(w);
 const r={cm,tips:w.tips,served:w.served,win,level:w.P?w.level:0,doubled:false,t0:G.t,info:w.P?finishInfo(w):null,shift:w.P?w.P.shift:1};
 SAVE.tips+=w.tips;SAVE.totalTips+=w.tips;SAVE.runs++;SAVE.served+=w.served;SAVE.runsSinceAd++;
 if(!w.P){if(cm>SAVE.best){SAVE.best=cm;r.isBest=cm>=10}}
 else if(win){const inf=r.info;const st=1+(inf.tips?1:0)+(inf.clean?1:0);r.stars=st;SAVE.stars[w.level-1]=Math.max(SAVE.stars[w.level-1]||0,st)}
 const before=SAVE.daily.prog;const s=w.stats;
 updateDaily({served:s.served,perfects:s.perfects,combo:s.combo,cm:w.P?0:cm,tips:w.tips,cats:s.cats,kids:s.kids,shifts:win&&w.P?1:0,clean:s.clean,runs:1});
 const md=missionFor(SAVE.daily.d);if(!SAVE.daily.claimed&&SAVE.daily.prog>=md.goal&&before<md.goal)r.dailyMsg='DAILY SPECIAL DONE! CLAIM IT';
 writeSave();anl(w.P?'level_end':'run_end',{cm,tips:w.tips,served:w.served,win,level:r.level});
 r.durMs=(w.t||0)*1000;G.res=r;G.screen='result';lbSubmitRun(r);setMusic('menu');Audio_.play(win?'win':'lose')}

/* ---------- audio helpers ---------- */
function setMusic(n){G.curMusic=n;Audio_.music(n)}
function musicForWorld(){const w=G.world;if(!w)return;const n=w.rush?'rush':SAVE.eq.theme;if(G.curMusic!==n)setMusic(n)}

/* ---------- events -> sfx / juice ---------- */
const zy=z=>baseY-z; // particle space: screen y when camZ = 0
function onEvents(w){
 for(const e of w.ev){
  switch(e.t){
   case'drop':Audio_.play('drop',.6);break;
   case'swap':Audio_.play('swap',.35);spawn(6,e.x,zy(e.z)-3,{s0:10,s1:25,l0:.25,l1:.15,col:'#ffffff',sz:2,sq:true});break;
   case'land':{const k=e.k;Audio_.play(k==='patty'||k==='bacon'||k==='egg'||k==='fish'?'sizzle':k==='cheese'||k==='tomato'?'squish':k==='lettuce'||k==='pickles'||k==='onion'?'crunch':'plop',.7);
    spawn(5,e.x,zy(e.z),{a0:3.4,a1:2.6,s0:15,s1:30,l0:.25,l1:.2,col:'#fff6e0',sz:1,g:80});
    if(k==='patty'||k==='bacon'||k==='fish'||k==='egg'){spawn(8,e.x,zy(e.z)-4,{a0:4.2,a1:1,s0:10,s1:20,vy:-14,l0:.6,l1:.5,cols:['#ffffff','#e6e6e6','#d0d0d8'],sz:2,sq:true,sx:24});spawn(6,e.x,zy(e.z)-3,{a0:3.6,a1:2.2,s0:30,s1:50,l0:.25,l1:.2,cols:['#ffb13c','#ffe45a'],sz:1,g:120,sx:20})}
    G.chefMood='happy';G.chefT=.5;break}
   case'perfect':{const c=e.combo;Audio_.play('perfect',.8,1+Math.min(.6,(c-1)*.06));vibrate(12);spawn(14,e.x,zy(e.z),{s0:30,s1:50,l0:.35,l1:.25,cols:['#ffffff','#ffe45a','#7ee8ff'],sz:2,sq:true});
    floatText(c>1?'PERFECT x'+c:'PERFECT!',e.x,zy(e.z)-14,c>=3?'#7dff9a':'#ffe45a');shake=Math.min(1,.15+c*.05);G.comboT=1;break}
   case'trim':Audio_.play('trim',.6);G.deb.push({k:e.k,x:e.x,w:e.w,z:e.z,vx:e.side*(30+Math.random()*30),vz:40,rot:0,vr:e.side*(3+Math.random()*4)});G.chefMood='idle';break;
   case'wrong':Audio_.play('wrong');vibrate(50);shake=.6;flash=.4;flashCol='#ff3b3b';floatText('WRONG! -1 STAR',e.x,zy(e.z)-14,'#ff8a7a');G.custMood=-1;G.custT=1.2;G.chefMood='sad';G.chefT=.8;break;
   case'critic':Audio_.play('critic');floatText('NOT PERFECT -1',e.x,zy(e.z)-24,'#ffb0a0');G.custMood=-1;G.custT=1;break;
   case'serve':{Audio_.play('serve');setTimeout(()=>Audio_.play('tip'),220);vibrate(40);shake=.5;const x=topLayer(w).x;
    if(e.cust==='cat')Audio_.play('meow');else if(e.cust==='kid')Audio_.play('yay');
    floatText('+'+e.tip+' TIPS',x,zy(e.z)-20,'#ffe45a');floatText(e.stars===3?'ORDER UP! ***':'ORDER UP!',x,zy(e.z)-32,'#ffffff');
    for(let i=0;i<3;i++)spawn(12,x,zy(e.z)-10,{a0:3.8,a1:1.6,s0:40,s1:70,l0:.6,l1:.4,cols:['#ffd23c','#fff7c2','#ff5aa5','#7ee8ff'],sq:true,sz:2,g:120});
    G.custMood=1;G.custT=1.2;G.chefMood='happy';G.chefT=1;break}
   case'order':{if(e.cust!=='regular'){G.banner={t:2.2,text:e.cust==='kid'?'KID WANTS A GIANT TOWER!':e.cust==='critic'?'ROBOT CRITIC IS HERE!':'A CAT WANTS FISH!'};Audio_.play(e.cust==='cat'?'meow':e.cust==='kid'?'yay':'critic',.8)}else Audio_.play('order',.5);
    if(e.rush&&!G.wasRush){G.banner={t:2.4,text:'RUSH HOUR! TIPS X2'};Audio_.play('rush')}G.wasRush=e.rush;musicForWorld();break}
   case'miss':{Audio_.play('miss');vibrate(120);shake=1;flash=.5;flashCol='#ff3b3b';G.deb.push({k:e.k,x:e.x,w:e.w,z:e.z,vx:(e.x<W/2?-1:1)*40,vz:20,rot:0,vr:(e.x<W/2?-1:1)*6});G.chefMood='sad';G.chefT=2;break}
   case'complete':Audio_.play('win');vibrate(60);break;
   case'revive':break}}
 w.ev.length=0}

/* ---------- input ---------- */
function toGame(ev){const r=cv.getBoundingClientRect();return[(ev.clientX-r.left)/CSS,(ev.clientY-r.top)/CSS]}
const PAUSE_R={x:W-24,y:3,w:21,h:21};
function tapDrop(){const w=G.world;if(G.screen==='play'&&w&&w.state==='play'&&w.cur&&w.cur.state==='move')G.input.drop=true}
function pDown(ev){
 Audio_.init();Audio_.resume();if(Audio_.ready&&!G.audioStarted){G.audioStarted=true;Audio_.prerender(['menu',SAVE.eq.theme]);Audio_.music(G.curMusic||'menu',true)}
 const[gx,gy]=toGame(ev);const P=G.ptr;P.down=true;P.sx=gx;P.sy=gy;P.t0=performance.now();P.moved=0;P.id=ev.pointerId;
 try{cv.setPointerCapture(ev.pointerId)}catch(e){}
 if(G.ad)return;
 if(G.screen==='play'){P.down=false;
  if(gx>=PAUSE_R.x-2&&gx<PAUSE_R.x+PAUSE_R.w+2&&gy>=PAUSE_R.y-2&&gy<PAUSE_R.y+PAUSE_R.h+2&&G.world.state==='play'){pauseGame();return}
  tapDrop();return}
 const h=hitAt(gx,gy);UI.press=h?{id:h.id,in:true,h}:null;P.scrollY0=UI.scroll.shop||0;P.inList=G.screen==='shop'&&G.listRect&&gy>=G.listRect.y&&gy<G.listRect.y+G.listRect.h}
function pMove(ev){
 const P=G.ptr;if(!P.down||ev.pointerId!==P.id)return;const[gx,gy]=toGame(ev);P.moved=Math.max(P.moved,Math.abs(gx-P.sx)+Math.abs(gy-P.sy));
 if(P.inList&&P.moved>5){UI.scroll.shop=(P.scrollY0||0)-(gy-P.sy);if(UI.press)UI.press.in=false;return}
 if(UI.press){const h=UI.press.h;UI.press.in=gx>=h.x&&gx<h.x+h.w&&gy>=h.y&&gy<h.y+h.h}}
function pUp(ev){
 const P=G.ptr;if(!P.down||(ev&&ev.pointerId!==P.id))return;P.down=false;
 const pr=UI.press;UI.press=null;if(pr&&pr.in&&pr.h.cb&&!(P.inList&&P.moved>5)&&!(G.screen==='lesson'&&P.moved>28)){pr.h.cb()}}
cv.addEventListener('pointerdown',e=>{e.preventDefault();pDown(e)});
cv.addEventListener('pointermove',e=>{e.preventDefault();pMove(e)});
cv.addEventListener('pointerup',e=>{e.preventDefault();pUp(e)});
// v1.0.2 tutorial: swipe left = next step, swipe right = previous step (touch)
cv.addEventListener('pointerup',e=>{const P=G.ptr;if(G.screen!=='lesson'||!G.lesson||P.sx==null)return;const[gx]=toGame(e);const dx=gx-P.sx;
 if(P.moved>28&&Math.abs(dx)>28){if(hitAt(P.sx,P.sy))return;if(dx<0)lessonNext();else lessonBack()}});
cv.addEventListener('pointercancel',e=>{pUp(e)});
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('wheel',e=>{if(G.screen==='shop'){UI.scroll.shop=(UI.scroll.shop||0)+e.deltaY*.5;e.preventDefault()}},{passive:false});
addEventListener('keydown',e=>{
 if(e.repeat)return;Audio_.init();Audio_.resume();
 if(keyAction(e.code))e.preventDefault()});
addEventListener('blur',()=>{pauseGame()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){pauseGame();Audio_.suspend()}else Audio_.resume()});
addEventListener('resize',resize);

/* ---------- world drawing ---------- */
function drawLayer(L,camZ,t,isTop,ord){
 const yb=zToY(L.z0,camZ);if(yb<-12||yb-L.h>H+8)return;
 let w_=L.w;const age=t-L.t;if(age<.16){const s=1-age/.16;w_=L.w*(1+.18*s)}
 drawIng(L.k,L.x,Math.round(yb+(age<.16?1:0)),w_,{top:L.k==='bun'&&!L.bottom,t:G.t})}
function drawWorldFrame(){
 const w=G.world;if(!w){bgMenu();return}
 const t=G.t,sx=shake>0?Math.round((Math.random()-.5)*4*shake):0,sy0=shake>0?Math.round((Math.random()-.5)*4*shake):0;
 const camZ=Math.round(w.camZ)+sy0;
 cx.save();cx.translate(sx,0);
 drawBG(camZ,t,SAVE.eq.theme,w.P?w.P.shift:1);
 if(!w.P&&SAVE.best>=20){const by=zToY(SAVE.best*2,camZ);if(by>30&&by<H){for(let i=0;i<W;i+=10)R(i,by,6,1,'#ffe45a');T('BEST '+SAVE.best+' CM',4,by-9,1,'#ffe45a','l')}}
 // layers (only the visible ones)
 for(let i=0;i<w.layers.length;i++){const L=w.layers[i];if(L.z0+L.h<camZ-80)continue;drawLayer(L,camZ,w.t,i===w.layers.length-1)}
 // moving piece
 const c=w.cur;
 if(c){const yb=zToY(c.z,camZ),k=c.k;
  if(c.state==='move'){
   const top=topLayer(w);const ty=zToY(w.topZ,camZ);
   // drop guide
   cx.globalAlpha=.35;for(let y=yb+2;y<ty-2;y+=4)R(Math.round(c.x),y,1,2,'#ffffff');cx.globalAlpha=1;
   if(G.tutOn&&G.tut.step===0){const a=.5+.5*Math.sin(t*8);cx.globalAlpha=a;R(top.x-top.w/2-2,ty-14,2,10,'#7dff9a');R(top.x+top.w/2,ty-14,2,10,'#7dff9a');cx.globalAlpha=1}
   if(c.swing){const hx=c.cxs,hy=zToY(c.hookZ,camZ);R(hx-3,hy-2,7,4,OUT);R(hx-2,hy-1,5,2,'#c9d3dd');cx.strokeStyle=OUT;cx.lineWidth=1;cx.beginPath();cx.moveTo(hx+.5,hy+2);cx.lineTo(Math.round(c.x)+.5,yb-ING[k].h-2);cx.stroke()}
   else{const ry=yb-ING[k].h-10;R(0,ry,W,2,'#8a94a8');R(0,ry,W,1,'#e6eef5');R(Math.round(c.x)-3,ry-1,7,4,OUT);R(Math.round(c.x)-2,ry,5,2,'#ffd23c');R(Math.round(c.x),ry+3,1,7,OUT)}}
  drawIng(k,c.x,Math.round(yb),c.w,{top:k==='bun',t});
  if(c.state==='move'&&k!==needed(w)){cx.globalAlpha=.5+.5*Math.sin(t*10);T('X',Math.round(c.x),Math.round(yb)-ING[k].h-8,1,'#ff4d4d','c');cx.globalAlpha=1}}
 // debris
 for(const d of G.deb){const y=zToY(d.z,camZ);if(y>H+20)continue;cx.save();cx.translate(Math.round(d.x),Math.round(y));cx.rotate(d.rot);drawIng(d.k,0,0,d.w,{top:d.k==='bun'});cx.restore()}
 drawParticles(-camZ);
 cx.restore();
 if(flash>0){cx.globalAlpha=Math.min(.35,flash*.4);R(0,0,W,H,flashCol);cx.globalAlpha=1}}
function drawTicket(w){
 const o=w.order;if(!o)return;const y=31;const n=o.items.length;const sp=Math.min(18,Math.floor((W-40)/n));
 panel(3,y,W-6,38,o.cust==='regular'?'#fff6e0':o.cust==='kid'?'#e0f0ff':o.cust==='critic'?'#e6e6f0':'#ffe8d0');
 drawCustomer(o.cust,o.face,7,y+3,G.t,G.custT>0?G.custMood:0);
 for(let i=0;i<n;i++){const x=34+i*sp+sp/2,k=o.items[i];
  if(i===o.idx){R(Math.round(x-sp/2),y+3,sp,15,'#ffd23c');R(Math.round(x-sp/2),y+3,sp,1,'#fff7c2')}
  cx.globalAlpha=i<o.idx?.35:1;drawIngIcon(k,x,y+(sp>=16?5:6),Math.max(6,sp-4));cx.globalAlpha=1;if(i<o.idx){R(Math.round(x)-2,y+9,5,1,'#2e8a26');R(Math.round(x)+2,y+6,1,3,'#2e8a26')}}
 T(CUST_NAME[o.cust],34,y+24,1,o.cust==='regular'?'#7a3a1a':'#c8343a','l',null);
 for(let i=0;i<3;i++)iconStar(W-36+i*10,y+27,i<o.stars,1)}
function drawHUD(){
 const w=G.world,t=G.t;
 // top-left coin counter = bank balance + tips earned so far this run (banked at the result screen)
 const coinS=fmt(SAVE.tips+(w.tips||0));let coinSc=1;while(coinSc>0.5&&18+tw(coinS,coinSc)>W/2-34)coinSc-=.5;
 iconTip(10,12);T(coinS,18,coinSc<1?10:9,coinSc,'#fff7c2','l');
 T(heightCm(w)+' CM',W/2,5,2,'#ffffff','c',{c:'#7a3a1a'});
 if(w.P){T('ORDER '+Math.min(w.P.orders,w.served+1)+'/'+w.P.orders,W/2,22,1,'#ffd08a','c',{c:'#3a1a10'})}
 R(PAUSE_R.x-1,PAUSE_R.y-1,PAUSE_R.w+2,PAUSE_R.h+2,OUT);R(PAUSE_R.x,PAUSE_R.y,PAUSE_R.w,PAUSE_R.h,'#c8343a');R(PAUSE_R.x,PAUSE_R.y,PAUSE_R.w,2,'#ff8a8a');R(PAUSE_R.x+6,PAUSE_R.y+5,3,11,'#fff');R(PAUSE_R.x+12,PAUSE_R.y+5,3,11,'#fff');
 drawTicket(w);
 if(w.rush){const a=Math.floor(t*4)%2;R(4,73,54,12,OUT);R(5,74,52,10,a?'#ff4d4d':'#ffb13c');T('RUSH X2',31,76,1,'#fff','c',null)}
 if(w.slowDrops>0){iconClock(W-62,79);T('SLOW-MO '+w.slowDrops,W-55,76,1,'#bfe8ff','l',{c:'#10163a'})}
 if(w.combo>=2){const s=w.combo>=5?2:1;T('COMBO X'+w.combo,W/2,90,s,w.combo>=5?'#7dff9a':'#ffe45a','c',{c:'#3a1a10'})}
 drawChef(18,H-4,{t,hat:SAVE.eq.hat,mood:G.chefT>0?G.chefMood:'idle'});
 if(G.banner){const b=G.banner,a=clamp(Math.min(b.t,2.2-b.t)*3,0,1);const ty=124;cx.globalAlpha=a*.6;R(0,ty-5,W,24,'#2a1020');cx.globalAlpha=a;T(b.text,W/2,ty+1,b.text.length>17?1:2,'#ffd23c','c',{c:'#7a3a1a'});cx.globalAlpha=1}
 if(G.toastT>0){const a=clamp(G.toastT*3,0,1);cx.globalAlpha=a;const s=G.toastS;const ww=tw(s,1)+14;panel(W/2-ww/2,H-48,ww,14,'#2a1020');T(s,W/2,H-45,1,'#fff','c',null);cx.globalAlpha=1}
 if(G.tutOn&&G.tut.hint){const h=G.tut.hint,y=88;panel(12,y,W-24,h.length*12+10,'#2a1020');h.forEach((l,i)=>T(l,W/2,y+6+i*12,1,i===0?'#ffd23c':'#fff','c',null))}}

/* ---------- update ---------- */
function playUpdate(dt){
 const w=G.world,TU=G.tut;
 if(G.banner){G.banner.t-=dt;if(G.banner.t<=0)G.banner=null}
 if(G.chefT>0)G.chefT-=dt;if(G.custT>0)G.custT-=dt;
 for(let i=G.deb.length-1;i>=0;i--){const d=G.deb[i];d.vz-=420*dt;d.z+=d.vz*dt;d.x+=d.vx*dt;d.rot+=d.vr*dt;if(d.z<w.camZ-H)G.deb.splice(i,1)}
 if(G.hitstop>0){G.hitstop-=dt;stepParticles(dt);return}
 if(G.tutOn&&w.state==='play'){TU.t+=dt;
  if(TU.step===0){TU.hint=['TAP TO DROP IT','WHEN IT IS OVER THE BUN'];if(w.stats.drops>=1){TU.step=1;TU.t=0}}
  else if(TU.step===1){TU.hint=['OVERHANG GETS CHOPPED!','LINE UP FOR A PERFECT'];if(TU.t>4||w.served>=1){TU.step=2;TU.t=0}}
  else if(TU.step===2){const c=w.cur;if(w.served>=1&&c&&c.k!==needed(w)){TU.hint=['WRONG INGREDIENT!','WAIT FOR THE ONE ON THE TICKET'];TU.sawDecoy=true}else if(TU.sawDecoy)TU.hint=['GOOD! NOW DROP IT','TICKET = WHAT TO DROP'];else TU.hint=w.served>=1?['CHECK THE TICKET','AT THE TOP']:['TOP BUN SERVES','THE ORDER'];
   if(w.served>=2){TU.step=3;TU.hint=null;SAVE.tutorial=true;writeSave();G.tutOn=false;toast('TUTORIAL DONE!')}}}
 step(w,G.input,dt);G.input.drop=false;
 onEvents(w);stepParticles(dt);
 if(w.state==='over'&&G.screen==='play'){if(w.revives<2&&continueOffered()){G.screen='continue'}else finishRun()}
 if(w.state==='complete'&&w.doneT>1.4&&G.screen==='play')finishRun()}
function update(dt){
 pollPad(dt);
 if(G.toastT>0)G.toastT-=dt;
 if(G.ad){G.ad.t+=dt;if(G.ad.t>=G.ad.dur){const r=G.ad.resolve;G.ad=null;r(true)}return}
 if(G.screen==='play')playUpdate(dt);
 else if(G.screen==='continue'||G.screen==='pause'){}
 else{stepParticles(dt);if(G.curMusic!=='menu'&&['title','levels','shop','daily','settings','how','prerun','confirm','result','lesson'].includes(G.screen)&&!G.world)setMusic('menu')}}
function draw(){
 UI.hits=[];
 if(G.screen==='play'){drawWorldFrame();drawHUD()}
 else switch(G.screen){
  case'title':scrTitle();break;case'prerun':scrPrerun();break;case'levels':scrLevels();break;case'shop':scrShop();break;case'daily':scrDaily();break;
  case'settings':scrSettings();break;case'confirm':scrConfirm();break;case'how':scrHow();break;case'lesson':scrLesson();break;case'pause':scrPause();break;case'continue':scrContinue();break;case'result':scrResult();break}
 if(G.toastT>0&&G.screen!=='play'){const a=clamp(G.toastT*3,0,1);cx.globalAlpha=a;const s=G.toastS;const ww=tw(s,1)+14;panel(W/2-ww/2,H-52,ww,14,'#2a1020');T(s,W/2,H-49,1,'#fff','c',null);cx.globalAlpha=1}
 if(G.screen==='keys')scrKeys();else if(G.screen==='ranks')scrRanks();
 drawPadFocus();
 if(G.ad){UI.hits=[];scrAd()}}
let last=0;
function frame(ts){requestAnimationFrame(frame);const dt=Math.min(.034,Math.max(0,(ts-last)/1000));last=ts;G.t+=dt;update(dt);draw()}
function boot(){loadSave();cloudBoot();resize();G.curMusic='menu';try{window.BTAnalytics&&window.BTAnalytics.trackFunnelStep(1,'boot','btr_funnel',1)}catch(e){}
 setTimeout(resize,50);requestAnimationFrame(t=>{last=t;frame(t)});intentBoot()}
boot();


/* ---------- v1.0.5 RUN.world features: ads gating (capabilities.ads), leaderboards, beat-my-score share,
   RUN haptics, daily reminder, controller + keyboard menu navigation, rebindable keys ----------
   Everything RUN-only is hidden unless window.BTRun says we are inside a real RUN host. */
function btrRun(){try{return window.BTRun||null}catch(e){return null}};
function runHosted(){try{const R=btrRun();return !!(R&&R.hosted())}catch(e){return false}}
/* rewarded-ad buttons: shown outside RUN (local preview in the RUN build) and inside RUN only when capabilities.ads is true (Steam hides them) */
function rewardedShown(){if(!runHosted())return true;try{return !!btrRun().adsAvailable()}catch(e){return false}}
function continueOffered(){return rewardedShown()}
function interstitialAllowed(){if(!runHosted())return true;try{const R=btrRun();return R.adsAvailable?R.adsAvailable():true}catch(e){return true}}

/* ---------- haptics: RUN haptics API inside RUN, navigator.vibrate elsewhere ---------- */
const HAPMAP={12:'light',25:'medium',30:'medium',40:'medium',50:'warning',60:'success',120:'heavy'};
let hapT=0;
function runHaptic(ms){try{if(!SAVE.settings.vib)return;const R=btrRun();if(!R||!R.hapticsAvailable())return;const st=HAPMAP[ms]||(ms>=100?'heavy':ms>=40?'medium':'light');const now=performance.now();if(now-hapT<90)return;hapT=now;R.haptic(st)}catch(e){}}

/* ---------- leaderboards ---------- */
const LB={mode:'endless',period:'alltime',loading:false,err:false,data:null,ret:'title',seq:0};
function lbScoreEndless(cm){return Math.max(0,Math.min(100000,Math.round(cm||0)))}
function lbScoreShifts(){return SAVE.stars.reduce((a,b)=>a+(b||0),0)}
async function lbSubmitRun(r){
 const R=btrRun();if(!R||!R.hosted())return;
 try{await R.ready}catch(e){}
 const dur=Math.max(1,Math.round((r.durMs||0)/1000));
 try{
  if(!r.level){const sc=lbScoreEndless(r.cm);if(sc>=1){const a=await R.lbSubmit({score:sc,duration:dur,mode:'endless',period:'alltime',metadata:{v:VERSION}});
    const b=await R.lbSubmit({score:sc,duration:dur,mode:'endless',period:'daily',metadata:{v:VERSION}});const got=(a&&a.rank)||(b&&b.rank);if(got&&G.res===r){r.rank=got}anl('lb_submit',{mode:'endless',score:sc})}}
  const st=lbScoreShifts();if(st>=1){await R.lbSubmit({score:st,duration:dur,mode:'shifts',period:'alltime',metadata:{v:VERSION}});anl('lb_submit',{mode:'shifts',score:st})}
 }catch(e){}}
async function openRanks(mode,ret){LB.mode=mode||LB.mode;LB.ret=ret||'title';G.screen='ranks';LB.loading=true;LB.err=false;LB.data=null;const seq=++LB.seq;
 const R=btrRun();let res=null;try{if(R&&R.hosted()){await R.ready;res=await R.lbPage({mode:LB.mode,period:LB.period,limit:10})}}catch(e){res=null}
 if(seq!==LB.seq)return;LB.loading=false;if(!res)LB.err=true;else LB.data=res}
function scrRanks(){bgMenu();dim(.62);ttl('LEADERBOARD',8);
 const ty=40;const half=(W-44)/2;
 btn('lbm1',20,ty,half,18,'ENDLESS',()=>{Audio_.play('click');LB.period=LB.period;openRanks('endless',LB.ret)},{col:LB.mode==='endless'?'yellow':'grey',sc:1});
 btn('lbm2',24+half,ty,half,18,'SHIFTS',()=>{Audio_.play('click');openRanks('shifts',LB.ret)},{col:LB.mode==='shifts'?'yellow':'grey',sc:1});
 if(LB.mode==='endless'){
  btn('lbp1',20,ty+22,half,16,'ALL TIME',()=>{Audio_.play('click');LB.period='alltime';openRanks('endless',LB.ret)},{col:LB.period==='alltime'?'blue':'dark',sc:1});
  btn('lbp2',24+half,ty+22,half,16,'TODAY',()=>{Audio_.play('click');LB.period='daily';openRanks('endless',LB.ret)},{col:LB.period==='daily'?'blue':'dark',sc:1})}
 const y0=ty+(LB.mode==='endless'?44:26);const y1=H-36;panel(12,y0,W-24,y1-y0,'#2a2040');
 const unit=LB.mode==='endless'?' CM':' STARS';
 if(LB.loading)T('LOADING...',W/2,y0+20,1,'#ffd08a','c');
 else if(LB.err||!LB.data)fitText('LEADERBOARD NOT AVAILABLE RIGHT NOW',W/2,y0+20,W-36,{sc:1,col:'#ffd08a'});
 else{const es=(LB.data.entries||[]).slice(0,10);
  if(!es.length)T('NO SCORES YET - BE FIRST!',W/2,y0+20,1,'#ffd08a','c');
  es.forEach((e,i)=>{const yy=y0+8+i*17;const me=LB.data.playerRank!=null&&e.rank===LB.data.playerRank;T('#'+(e.rank||i+1),20,yy,1,i<3?'#ffd23c':'#fff','l');
   let nm=String(e.username||'PLAYER').toUpperCase();while(nm.length>2&&tw(nm,1)>W-110)nm=nm.slice(0,-1);T(nm,46,yy,1,me?'#7dff9a':'#fff','l',null);
   T(fmt(e.score||0)+unit,W-20,yy,1,'#fff7c2','r',null)});
  const mine=LB.mode==='endless'?lbScoreEndless(SAVE.best):lbScoreShifts();
  T('YOUR BEST '+fmt(mine)+unit+(LB.data.playerRank?'   RANK #'+LB.data.playerRank:''),W/2,y1-14,1,'#bfe8ff','c',null)}
 backBtn(()=>{G.screen=LB.ret==='result'&&G.res?'result':LB.ret==='daily'?'daily':'title'})}

/* ---------- beat-my-score share links ---------- */
async function shareChallenge(){const R=btrRun();const r=G.res;if(!R||!R.hosted()||!r)return;
 const mode=r.level?'shifts':'endless';const score=r.level?lbScoreShifts():lbScoreEndless(r.cm);
 const title=r.level?'I have '+score+' stars in Burger Tower Rush Diner Shifts. Beat that!':'I stacked a '+score+' CM burger tower in Burger Tower Rush. Beat that!';
 let res=null;try{res=await R.share({shareParams:{challengeType:mode,scoreToBeat:String(score)},metadata:{title,description:'Burger Tower Rush by Retro Gaming Dad. One tap, line it up, stack it sky high!'},slug:mode+'-challenge'})}catch(e){res=null}
 if(res&&res.shareUrl){toast('CHALLENGE LINK READY!');anl('share_challenge',{mode})}else toast('COULD NOT MAKE A LINK')}
async function intentBoot(){for(let i=0;i<48&&!window.BTRun;i++)await new Promise(r=>setTimeout(r,250));
 const R=btrRun();if(!R)return;try{await R.ready}catch(e){}if(!R.hosted())return;let it=null;try{it=await R.launchIntent()}catch(e){}
 const p=it&&it.params;if(it&&(it.kind==='share'||p)&&p&&(p.challengeType==='endless'||p.challengeType==='shifts')){G.challenge={mode:p.challengeType,score:parseInt(p.scoreToBeat,10)||0};anl('challenge_open',{mode:p.challengeType});
  toast(p.challengeType==='shifts'?'CHALLENGE: BEAT '+G.challenge.score+' STARS!':'CHALLENGE: BEAT '+G.challenge.score+' CM!')}}

/* ---------- opt-in daily reminder (RUN notifications) ---------- */
async function scheduleReminder(){if(!SAVE.settings.remind)return;const R=btrRun();if(!R||!R.hosted())return;
 const d=new Date(),t=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1,17,0,0);const delay=Math.max(60,Math.round((t-d)/1000));
 try{await R.notifSchedule({channels:['local'],title:'Today\'s Daily Special is ready!',body:'The diner has a new Daily Special in Burger Tower Rush. Come back and earn bonus tips!',delaySeconds:delay,notificationId:'btr_daily'})}catch(e){}}
async function toggleReminder(){const R=btrRun();if(!R||!R.hosted())return;
 if(SAVE.settings.remind){SAVE.settings.remind=false;writeSave();try{await R.notifCancel('btr_daily')}catch(e){}toast('DAILY REMINDER OFF');return}
 let st='unknown';try{st=await R.notifPermission()}catch(e){}
 if(st==='askable'||st==='quiet'){try{await R.notifRequest()}catch(e){}}
 SAVE.settings.remind=true;writeSave();await scheduleReminder();
 toast(st==='unsupported'?'REMINDERS GO TO YOUR RUN INBOX':st==='blocked'?'ALLOW NOTIFICATIONS IN SETTINGS':'DAILY REMINDER ON')}

/* ---------- keyboard bindings (rebindable, saved) ---------- */
const KEY_ACTIONS=[['drop','DROP'],['pause','PAUSE'],['up','MENU UP'],['down','MENU DOWN'],['left','MENU LEFT'],['right','MENU RIGHT'],['ok','SELECT'],['back','BACK']];
const DEF_KEYS={drop:['Space','ArrowDown','Enter','KeyS'],pause:['Escape','KeyP'],up:['ArrowUp','KeyW'],down:['ArrowDown','KeyS'],left:['ArrowLeft','KeyA'],right:['ArrowRight','KeyD'],ok:['Enter','Space'],back:['Escape','Backspace']};
function keyBinds(){if(!SAVE.keys||typeof SAVE.keys!=='object')SAVE.keys={};return SAVE.keys}
function keysFor(a){const k=keyBinds()[a];return Array.isArray(k)&&k.length?k:[DEF_KEYS[a][0]]}
function keyHas(a,code){return keysFor(a).includes(code)}
function keyName(code){if(!code)return '-';const m={Space:'SPACE',ArrowUp:'UP',ArrowDown:'DOWN',ArrowLeft:'LEFT',ArrowRight:'RIGHT',Enter:'ENTER',Escape:'ESC',Backspace:'BKSP',ShiftLeft:'L SHIFT',ShiftRight:'R SHIFT',ControlLeft:'L CTRL'};
 if(m[code])return m[code];if(code.startsWith('Key'))return code.slice(3);if(code.startsWith('Digit'))return code.slice(5);return code.toUpperCase().slice(0,7)}
function rebindKey(action,code){const kb=keyBinds();const old=keysFor(action)[0];
 for(const [a] of KEY_ACTIONS){if(a===action)continue;const ks=keysFor(a);if(ks.includes(code)){const rest=ks.filter(c=>c!==code);kb[a]=rest.length?rest:[old]}}
 kb[action]=[code].concat(DEF_KEYS[action].filter(c=>c!==code&&!Object.values(kb).flat().includes(c)).slice(0,0));writeSave()}

/* ---------- controller (browser Gamepad API + RUN gamepad API) + keyboard menu navigation ---------- */
const PAD={prev:{},on:false,sel:0,screen:null,rep:0,dir:null,seen:false};
function readPads(){let list=[];try{const R=btrRun();const rp=R&&R.pads?R.pads():null;if(rp&&rp.length)list=list.concat(Array.from(rp).filter(Boolean))}catch(e){}
 try{if(navigator.getGamepads)for(const g of navigator.getGamepads())if(g&&g.connected)list.push(g)}catch(e){}return list}
function padState(){const s={drop:false,ok:false,back:false,pause:false,up:false,down:false,left:false,right:false,any:false};
 for(const g of readPads()){const B=i=>!!(g.buttons&&g.buttons[i]&&(g.buttons[i].pressed||g.buttons[i].value>.5));const ax=g.axes||[];
  if(B(0))s.drop=s.ok=true;if(B(1)||B(2))s.back=true;if(B(9)||B(8))s.pause=true;if(B(3))s.ok=true;
  if(B(12)||ax[1]<-.5)s.up=true;if(B(13)||ax[1]>.5)s.down=true;if(B(14)||ax[0]<-.5)s.left=true;if(B(15)||ax[0]>.5)s.right=true;
  for(const k in s)if(s[k])s.any=true}
 return s}
function navHits(){return UI.hits.filter(h=>h.cb&&!h.dis)}
function navMove(dx,dy){const hs=navHits();if(!hs.length)return;PAD.on=true;let cur=hs[PAD.sel];if(!cur||PAD.screen!==G.screen){PAD.sel=0;PAD.screen=G.screen;Audio_.play('click');return}
 const cx0=cur.x+cur.w/2,cy0=cur.y+cur.h/2;let best=-1,bd=1e9;
 hs.forEach((h,i)=>{if(h===cur)return;const hx=h.x+h.w/2,hy=h.y+h.h/2;const vx=hx-cx0,vy=hy-cy0;
  if(dx&&Math.sign(vx)!==dx)return;if(dy&&Math.sign(vy)!==dy)return;if(dx&&Math.abs(vx)<2)return;if(dy&&Math.abs(vy)<2)return;
  const d=dx?Math.abs(vx)+Math.abs(vy)*2.5:Math.abs(vy)+Math.abs(vx)*2.5;if(d<bd){bd=d;best=i}});
 if(best>=0){PAD.sel=best;Audio_.play('click')}}
function navOk(){const hs=navHits();if(!hs.length)return;if(!PAD.on||PAD.screen!==G.screen){PAD.on=true;PAD.screen=G.screen;PAD.sel=Math.max(0,hs.findIndex(h=>h.id==='go'||h.id==='again'||h.id==='endless'));}
 const h=hs[Math.min(PAD.sel,hs.length-1)];if(h&&h.cb){UI.press=null;h.cb()}}
function navBack(){const hs=navHits();const b=hs.find(h=>h.id==='back');
 if(G.screen==='pause'){resumeGame();return}
 if(b){b.cb();return}
 if(G.screen==='confirm')G.screen='settings';else if(['levels','shop','daily','settings','how','ranks','keys'].includes(G.screen))G.screen=G.screen==='keys'?'settings':'title';else if(G.screen==='prerun')G.screen=G.pre&&G.pre.level?'levels':'title';else if(G.screen=='lesson')lessonEnd(true)}
function pollPad(dt){const s=padState();const pv=PAD.prev;const edge=k=>s[k]&&!pv[k];
 if(s.any)PAD.seen=true;
 if(G.ad||G.rebinding){PAD.prev=s;return}
 if(G.screen==='play'){if(edge('drop'))tapDrop();if(edge('pause')||edge('back'))pauseGame()}
 else if(G.screen==='lesson'){if(edge('ok')||edge('drop')||edge('right'))lessonNext();else if(edge('left'))lessonBack();else if(edge('back')||edge('pause'))lessonEnd(true)}
 else{
  if(edge('up'))navMove(0,-1);if(edge('down'))navMove(0,1);if(edge('left'))navMove(-1,0);if(edge('right'))navMove(1,0);
  const dir=s.up?'up':s.down?'down':s.left?'left':s.right?'right':null;
  if(dir&&dir===PAD.dir){PAD.rep+=dt;if(PAD.rep>.45){PAD.rep=.3;navMove(dir==='left'?-1:dir==='right'?1:0,dir==='up'?-1:dir==='down'?1:0)}}else{PAD.dir=dir;PAD.rep=0}
  if(edge('ok')||edge('drop'))navOk();
  if(edge('back'))navBack();
  if(edge('pause')&&G.screen==='pause')resumeGame()}
 PAD.prev=s}
function drawPadFocus(){if(!PAD.on||PAD.screen!==G.screen||G.screen==='play')return;const hs=navHits();if(!hs.length)return;const h=hs[Math.min(PAD.sel,hs.length-1)];if(!h)return;
 const a=Math.floor(G.t*4)%2?'#ffffff':'#ffe45a';cx.save();cx.strokeStyle=a;cx.lineWidth=2;cx.strokeRect(h.x-3.5,h.y-3.5,h.w+7,h.h+7);cx.restore()}

/* ---------- keyboard: rebindable actions ---------- */
function keyAction(code){
 if(G.rebinding){if(code!=='Escape')rebindKey(G.rebinding,code);G.rebinding=null;Audio_.play('click');return true}
 const play=G.screen==='play';
 if(play&&keyHas('drop',code)){tapDrop();return true}
 if(!play&&G.screen!=='lesson'&&(keyHas('ok',code)||keyHas('drop',code))){
  if(G.screen==='title'&&!PAD.on){openPrerun('endless',0);return true}
  if(G.screen==='prerun'&&!PAD.on){startRun(G.pre.mode,G.pre.level,{});return true}
  navOk();return true}
 if(G.screen==='lesson'){if(keyHas('drop',code)||keyHas('ok',code)||keyHas('right',code)){lessonNext();return true}if(keyHas('left',code)){lessonBack();return true}}
 if(!play&&G.screen!=='lesson'){if(keyHas('up',code)){navMove(0,-1);return true}if(keyHas('down',code)){navMove(0,1);return true}if(keyHas('left',code)){navMove(-1,0);return true}if(keyHas('right',code)){navMove(1,0);return true}}
 if(keyHas('pause',code)||keyHas('back',code)){
  if(G.ad)return true;
  if(G.screen==='lesson')lessonEnd(false);
  else if(G.screen==='play')pauseGame();else if(G.screen==='pause')resumeGame();
  else if(G.screen==='prerun')G.screen=G.pre.level?'levels':'title';else if(G.screen==='keys')G.screen='settings';else if(G.screen==='ranks')G.screen=LB.ret==='result'&&G.res?'result':LB.ret==='daily'?'daily':'title';
  else if(['levels','shop','daily','settings','how','confirm'].includes(G.screen))G.screen=G.screen==='confirm'?'settings':'title';
  return true}
 return false}

/* ---------- screens: controls / rebind ---------- */
function scrKeys(){bgMenu();dim(.66);ttl('KEYBOARD',8);const oy=offY();
 KEY_ACTIONS.forEach(([a,label],i)=>{const y=40+oy*.6+i*26;panel(14,y,W-28,22,'#2a2040');T(label,22,y+7,1,'#fff','l');
  const waiting=G.rebinding===a;btn('kb'+a,W-92,y+2,72,18,waiting?'PRESS KEY':keyName(keysFor(a)[0]),()=>{G.rebinding=waiting?null:a;Audio_.play('click')},{col:waiting?'orange':'blue',sc:1})});
 const ry=40+oy*.6+KEY_ACTIONS.length*26+4;
 btn('kbdef',28,ry,W-56,20,'RESET DEFAULTS',()=>{SAVE.keys={};G.rebinding=null;writeSave();Audio_.play('back');toast('DEFAULT KEYS RESTORED')},{col:'grey',sc:1});
 T('CONTROLLER  A DROP OR SELECT',W/2,ry+26,1,'#ffd08a','c',null);T('B BACK    START PAUSE',W/2,ry+37,1,'#ffd08a','c',null);
 backBtn(()=>{G.rebinding=null;G.screen='settings'})}

})();
