(()=>{
/* =====================  COMET GOLF  v1.0.0  =====================
   Retro Gaming Dad - Made by Retrogamingdad.
   One-touch neon space mini-golf with gravity. Original vector art + procedural WebAudio synthwave.
   No test / unlock-all flags exist in this build. */
'use strict';
const VERSION='1.0.2';
const QS=new URLSearchParams(location.search);
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a);
const TAU=Math.PI*2;
const fmt=n=>{n=Math.round(n);return n>=100000?(n/1000).toFixed(0)+'K':n>=10000?(n/1000).toFixed(1)+'K':String(n)};
const dayNum=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)};
const dayLabel=n=>{const d=new Date(n*86400000);return d.toLocaleDateString(undefined,{month:'short',day:'numeric',timeZone:'UTC'})};

/* ---------- cosmetics + upgrades ---------- */
const SKINS=[
  {id:'comet',name:'Classic Comet',cost:0,c:'#bff8ff',g:'#19f0ff'},
  {id:'ember',name:'Ember',cost:120,c:'#ffd0a0',g:'#ff6a1f'},
  {id:'frost',name:'Frost',cost:150,c:'#ffffff',g:'#8fd8ff',shape:'crystal'},
  {id:'plasma',name:'Plasma',cost:250,c:'#ffc8ff',g:'#ff3df0'},
  {id:'pixel',name:'Pixel Ball',cost:300,c:'#c8ffd0',g:'#3dff8a',shape:'pixel'},
  {id:'saturn',name:'Tiny Saturn',cost:400,c:'#ffe7a8',g:'#ffb13c',shape:'ring'},
  {id:'disco',name:'Disco Star',cost:550,c:'#ffffff',g:'#b04dff',shape:'star'},
  {id:'gold',name:'Golden Comet',cost:900,c:'#fff3b0',g:'#ffd23c',shape:'ring'}];
const TRAILS=[
  {id:'tail',name:'Comet Tail',cost:0},
  {id:'spark',name:'Sparkle',cost:100},
  {id:'flame',name:'Flame',cost:200},
  {id:'pixel',name:'8-Bit Blocks',cost:250},
  {id:'rainbow',name:'Rainbow',cost:300},
  {id:'ghost',name:'Ghost Echo',cost:350},
  {id:'grid',name:'Synth Ribbon',cost:600}];
const SCOPE=[{t:0.85,b:1,label:'1st bounce'},{t:1.3,b:1,label:'Longer line'},{t:1.6,b:2,label:'2nd bounce'},{t:2.2,b:3,label:'3rd bounce'}];
const SCOPE_COST=[150,400,900];
const MAX_EXTRA=4; /* strokes allowed past par before the hole ends */

/* ---------- save ---------- */
const OLD_SAVE_KEY='cometGolf.v1';
const SAVE_KEY='cometGolf_v1';   /* no periods: RUN appStorage rejects dotted keys */
const defSave=()=>({v:1,dust:0,stars:{},best:{},open:1,scope:0,skins:['comet'],trails:['tail'],skin:'comet',trail:'tail',
  set:{music:true,sfx:true,vib:true},tut:{done:false,seen:{}},daily:{day:-1,stars:0,best:0,streak:0,lastWin:-1},
  galSeen:{0:true},stats:{shots:0,holes:0,aces:0,dustEarned:0},first:Date.now()});
function readLocalRaw(){let r=null;try{r=localStorage.getItem(SAVE_KEY);if(r==null){r=localStorage.getItem(OLD_SAVE_KEY);if(r!=null)localStorage.setItem(SAVE_KEY,r)}}catch(e){}return r}
function loadSave(){return loadSaveFrom(null)}
function loadSaveFrom(raw){
  try{const s=JSON.parse(raw!=null?raw:readLocalRaw());
    if(s&&s.v===1){const d=defSave();const o=Object.assign(d,s);
      o.set=Object.assign(defSave().set,s.set||{});o.tut=Object.assign(defSave().tut,s.tut||{});o.daily=Object.assign(defSave().daily,s.daily||{});
      o.stats=Object.assign(defSave().stats,s.stats||{});if(!Array.isArray(o.skins))o.skins=['comet'];if(!Array.isArray(o.trails))o.trails=['tail'];
      o.dust=Math.max(0,+o.dust||0);o.scope=clamp(o.scope|0,0,3);return o}}catch(e){}
  return defSave()}
let save=loadSave();
let saveTimer=0;
function persist(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(save))}catch(e){}cloudQueue()}
function cloudQueue(){try{if(window.__cloudQueue)window.__cloudQueue()}catch(e){}}
function persistSoon(){clearTimeout(saveTimer);saveTimer=setTimeout(persist,200)}
function totalStars(g){let t=0;for(let h=0;h<10;h++)t+=save.stars[g*10+h]|0;return t}
function allStars(){let t=0;for(let i=0;i<40;i++)t+=save.stars[i]|0;return t}
function galaxyOpen(g){return save.open>g*10}
function vib(ms){if(save.set.vib&&navigator.vibrate)try{navigator.vibrate(ms)}catch(e){}}

/* ---------- physics (deterministic; shared with the offline hole solver) ---------- */
const PH={W:720,H:1280,DT:1/120,VMAX:1550,BALL:13,GK:5.2e6,DRAG:0.8,MAXT:13,CUP_R:21,CUP_PULL:115,CUP_K:2300,BORDER:18};
function phRng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function phMoonPos(m,t){const a=m[6]+m[5]*t;return [m[0]+Math.cos(a)*m[2],m[1]+Math.sin(a)*m[2]]}
function phRockPos(r,t){if(!r[5])return [r[0],r[1]];const k=Math.sin(t*6.2832/r[5]);return [r[0]+r[3]*k,r[1]+r[4]*k]}
function phNewBall(L){return {x:L.tee[0],y:L.tee[1],vx:0,vy:0,t:0,sunk:false,cd:0,slow:0,ft:0,rest:true,bounces:0,hits:0}}
function phLaunch(s,ang,pow){const v=PH.VMAX*Math.max(0,Math.min(1,pow));s.vx=Math.cos(ang)*v;s.vy=Math.sin(ang)*v;s.rest=false;s.ft=0;s.slow=0;s.bounces=0}
function phCircle(s,cx,cy,r,e,fr,ev,kind,bump){
  const dx=s.x-cx,dy=s.y-cy,rr=r+PH.BALL,d2=dx*dx+dy*dy;if(d2>=rr*rr)return false;
  const d=Math.sqrt(d2)||0.001,nx=dx/d,ny=dy/d;s.x=cx+nx*(rr+0.01);s.y=cy+ny*(rr+0.01);
  const vn=s.vx*nx+s.vy*ny;if(vn<0){const tx=-ny,ty=nx,vt=s.vx*tx+s.vy*ty;let out=-vn*e;if(bump)out=Math.max(out,430);
    s.vx=nx*out+tx*vt*fr;s.vy=ny*out+ty*vt*fr;s.bounces++;if(ev&&-vn>40)ev(kind,s.x-nx*PH.BALL,s.y-ny*PH.BALL,-vn)}
  return true}
function phSeg(s,w,ev){
  const x1=w[0],y1=w[1],x2=w[2],y2=w[3],ex=x2-x1,ey=y2-y1,l2=ex*ex+ey*ey;let u=((s.x-x1)*ex+(s.y-y1)*ey)/l2;u=u<0?0:u>1?1:u;
  const px=x1+ex*u,py=y1+ey*u;phCircle(s,px,py,6,0.72,0.97,ev,'wall',false)}
function phAccel(L,s,out){
  let ax=0,ay=0;const t=s.t;
  for(const p of L.planets){const dx=p[0]-s.x,dy=p[1]-s.y,d2=dx*dx+dy*dy,d=Math.sqrt(d2)||1,a=p[3]*PH.GK/Math.max(d2,p[2]*p[2]);ax+=dx/d*a;ay+=dy/d*a}
  for(const m of L.moons){const q=phMoonPos(m,t),dx=q[0]-s.x,dy=q[1]-s.y,d2=dx*dx+dy*dy,d=Math.sqrt(d2)||1,a=m[4]*PH.GK/Math.max(d2,m[3]*m[3]);ax+=dx/d*a;ay+=dy/d*a}
  {const dx=L.cup[0]-s.x,dy=L.cup[1]-s.y,d=Math.sqrt(dx*dx+dy*dy)||1;if(d<PH.CUP_PULL){const a=PH.CUP_K*(0.35+0.65*(1-d/PH.CUP_PULL));ax+=dx/d*a;ay+=dy/d*a}}
  for(const w of L.winds){if(s.x>w[0]&&s.x<w[0]+w[2]&&s.y>w[1]&&s.y<w[1]+w[3]){ax+=w[4];ay+=w[5]}}
  out[0]=ax;out[1]=ay}
const _acc=[0,0];
/* one fixed step. ev(kind,x,y,mag) receives events (bounce, bump, warp, sink, rest) */
function phStep(L,s,ev){
  if(s.rest||s.sunk)return;const dt=PH.DT;
  phAccel(L,s,_acc);s.vx+=_acc[0]*dt;s.vy+=_acc[1]*dt;
  let drag=PH.DRAG,inNeb=false;
  for(const n of L.nebs){const dx=s.x-n[0],dy=s.y-n[1];if(dx*dx+dy*dy<n[2]*n[2]){inNeb=true;break}}
  if(inNeb)drag=3.4;
  let sp=Math.hypot(s.vx,s.vy);if(sp<90)drag+=2.2;
  const k=Math.max(0,1-drag*dt);s.vx*=k;s.vy*=k;
  s.x+=s.vx*dt;s.y+=s.vy*dt;s.t+=dt;s.ft+=dt;if(s.cd>0)s.cd-=dt;
  for(const p of L.planets)phCircle(s,p[0],p[1],p[2],0.55,0.9,ev,'planet',false);
  for(const r of L.rocks){const q=phRockPos(r,s.t);phCircle(s,q[0],q[1],r[2],0.6,0.9,ev,'rock',false)}
  for(const m of L.moons){const q=phMoonPos(m,s.t);phCircle(s,q[0],q[1],m[3],0.6,0.9,ev,'moon',false)}
  for(const b of L.bumpers)phCircle(s,b[0],b[1],b[2],1.15,1,ev,'bump',true);
  for(const w of L.walls)phSeg(s,w,ev);
  const B=PH.BORDER+PH.BALL,R=PH.W-B,Bt=PH.H-B;
  if(s.x<B){s.x=B;if(s.vx<0){if(ev&&s.vx<-40)ev('wall',PH.BORDER,s.y,-s.vx);s.vx*=-0.72;s.bounces++}}
  if(s.x>R){s.x=R;if(s.vx>0){if(ev&&s.vx>40)ev('wall',PH.W-PH.BORDER,s.y,s.vx);s.vx*=-0.72;s.bounces++}}
  if(s.y<B){s.y=B;if(s.vy<0){if(ev&&s.vy<-40)ev('wall',s.x,PH.BORDER,-s.vy);s.vy*=-0.72;s.bounces++}}
  if(s.y>Bt){s.y=Bt;if(s.vy>0){if(ev&&s.vy>40)ev('wall',s.x,PH.H-PH.BORDER,s.vy);s.vy*=-0.72;s.bounces++}}
  if(s.cd<=0)for(const w of L.worms){
    for(let e=0;e<2;e++){const ax=w[e*2],ay=w[e*2+1],dx=s.x-ax,dy=s.y-ay;
      if(dx*dx+dy*dy<26*26){const bx=w[2-e*2],by=w[3-e*2];sp=Math.hypot(s.vx,s.vy)||1;
        if(ev)ev('warp',ax,ay,0);s.x=bx+s.vx/sp*30;s.y=by+s.vy/sp*30;s.cd=0.45;if(ev)ev('warpout',bx,by,0);break}}
    if(s.cd>0)break}
  {const dx=L.cup[0]-s.x,dy=L.cup[1]-s.y;if(dx*dx+dy*dy<PH.CUP_R*PH.CUP_R){s.sunk=true;s.rest=true;s.x=L.cup[0];s.y=L.cup[1];if(ev)ev('sink',s.x,s.y,0);return}}
  sp=Math.hypot(s.vx,s.vy);
  if(sp<16)s.slow+=dt;else s.slow=0;
  if(s.slow>0.3||s.ft>PH.MAXT){s.rest=true;s.vx=0;s.vy=0;if(ev)ev('rest',s.x,s.y,0)}
}
/* simulate a full shot; returns final state copy. path (optional array) gets points every n steps */
function phSimShot(L,s0,ang,pow,path,every,maxBounce,maxTime){
  const s=Object.assign({},s0);phLaunch(s,ang,pow);let n=0;const t0=s.t;
  while(!s.rest&&!s.sunk){phStep(L,s,null);n++;
    if(path&&n%(every||4)===0)path.push(s.x,s.y);
    if(maxBounce!=null&&s.bounces>=maxBounce){if(path)path.push(s.x,s.y);break}
    if(maxTime!=null&&s.t-t0>=maxTime)break}
  return s}

/* ---------- galaxies, hole generator, solver ---------- */
const GALAXIES=[
  {id:'nova',name:'Nova Meadow',sub:'Planets & Bumpers',c1:'#19f0ff',c2:'#ff3df0',bg1:'#120634',bg2:'#04021a',neb:'#7a2bff'},
  {id:'alley',name:'Asteroid Alley',sub:'Rocks & Wormholes',c1:'#ffb13c',c2:'#19f0ff',bg1:'#2a0a24',bg2:'#06020f',neb:'#ff5a3c'},
  {id:'orbit',name:'Moon Orbit',sub:'Moons & Solar Wind',c1:'#ffe14d',c2:'#8f7bff',bg1:'#081a3a',bg2:'#020410',neb:'#2b7bff'},
  {id:'deep',name:'Nebula Deep',sub:'Sticky Nebulae & Everything',c1:'#3dff8a',c2:'#ff3df0',bg1:'#05261e',bg2:'#01060a',neb:'#20c070'}];
function emptyHole(){return {tee:[360,1130],cup:[360,220],planets:[],rocks:[],moons:[],bumpers:[],worms:[],winds:[],nebs:[],walls:[],dust:[],par:3}}
/* spec keys: tpl(open|barrier|zig|wall|worm), planets, bumpers, rocks, belt, drift, worms, moons, winds, nebs, dust */
function genHole(seed,spec){
  const R=phRng(seed*7919+13),ri=(a,b)=>a+Math.floor(R()*(b-a+1)),rf=(a,b)=>a+R()*(b-a);
  const L=emptyHole(),occ=[];
  L.tee=[ri(150,570),ri(1100,1150)];L.cup=[ri(130,590),ri(170,290)];
  if(spec.cupX!=null)L.cup[0]=spec.cupX;if(spec.teeX!=null)L.tee[0]=spec.teeX;
  occ.push([L.tee[0],L.tee[1],70],[L.cup[0],L.cup[1],80]);
  const segD=(x,y,w)=>{const ex=w[2]-w[0],ey=w[3]-w[1],l2=ex*ex+ey*ey;let u=((x-w[0])*ex+(y-w[1])*ey)/l2;u=u<0?0:u>1?1:u;return Math.hypot(x-w[0]-ex*u,y-w[1]-ey*u)};
  const free=(x,y,r,pad)=>{if(x-r<PH.BORDER+30||x+r>PH.W-PH.BORDER-30||y-r<PH.BORDER+30||y+r>PH.H-PH.BORDER-30)return false;
    for(const o of occ)if(Math.hypot(x-o[0],y-o[1])<r+o[2]+pad)return false;
    for(const w of L.walls)if(segD(x,y,w)<r+pad*0.7+8)return false;return true};
  const place=(r,y0,y1,pad,tries)=>{for(let i=0;i<(tries||200);i++){const x=rf(r+50,PH.W-r-50),y=rf(y0,y1);if(free(x,y,r,pad))return [x,y]}return null};
  const tpl=spec.tpl||'open';
  if(tpl==='barrier'||tpl==='worm'){const y=ri(600,720),gw=tpl==='worm'?0:ri(150,190),gx=ri(PH.BORDER+gw/2+40,PH.W-PH.BORDER-gw/2-40);
    if(gw){L.walls.push([PH.BORDER,y,gx-gw/2,y],[gx+gw/2,y,PH.W-PH.BORDER,y]);}else L.walls.push([PH.BORDER,y,PH.W-PH.BORDER,y]);
    L.barrierY=y;}
  if(tpl==='zig'){const y1=ri(800,880),y2=ri(460,540),len=ri(400,470),side=R()<0.5;
    L.walls.push(side?[PH.BORDER,y1,PH.BORDER+len,y1]:[PH.W-PH.BORDER-len,y1,PH.W-PH.BORDER,y1]);
    L.walls.push(side?[PH.W-PH.BORDER-len,y2,PH.W-PH.BORDER,y2]:[PH.BORDER,y2,PH.BORDER+len,y2]);}
  if(tpl==='wall'){const x=ri(250,470),y0=ri(380,480),y1=ri(780,900);L.walls.push([x,y0,x,y1]);}
  for(let i=0;i<(spec.worms||0);i++){
    const by=L.barrierY||640;const a=place(30,by+120,by+330,40),b=place(30,Math.max(260,by-330),by-120,40);
    if(a&&b){L.worms.push([a[0],a[1],b[0],b[1]]);occ.push([a[0],a[1],40],[b[0],b[1],40])}}
  if(spec.mid){const mx=(L.tee[0]+L.cup[0])/2+rf(-40,40),my=(L.tee[1]+L.cup[1])/2+rf(-60,60);
    if(spec.mid==='planet'){const r=ri(50,68);if(free(mx,my,r,40)){L.planets.push([mx|0,my|0,r,+(rf(0.8,1.1)*r/60).toFixed(2)]);occ.push([mx,my,r+20])}}
    else{const r=26;if(free(mx,my,r,30)){L.bumpers.push([mx|0,my|0,r]);occ.push([mx,my,r+10])}}}
  for(let i=0;i<(spec.planets||0);i++){const r=ri(38,spec.bigPlanets?84:70),p=place(r,360,1000,70);
    if(p){const m=rf(0.6,1.25)*(r/60);L.planets.push([p[0]|0,p[1]|0,r,+m.toFixed(2)]);occ.push([p[0],p[1],r+20])}}
  for(let i=0;i<(spec.moons||0);i++){const pr=ri(36,52),R0=pr+ri(70,100),mr=ri(15,21),p=place(R0+mr,420,950,30);
    if(p){const w=rf(0.55,1.1)*(R()<0.5?-1:1);L.planets.push([p[0]|0,p[1]|0,pr,+rf(0.6,0.9).toFixed(2)]);
      L.moons.push([p[0]|0,p[1]|0,R0,mr,0.22,+w.toFixed(2),+rf(0,6.28).toFixed(2)]);occ.push([p[0],p[1],R0+mr+10])}}
  for(let i=0;i<(spec.bumpers||0);i++){const r=ri(22,30),p=place(r,330,1010,50);if(p){L.bumpers.push([p[0]|0,p[1]|0,r]);occ.push([p[0],p[1],r+10])}}
  if(spec.belt){const y=ri(520,820),n=spec.belt,gap=ri(1,n-2);for(let i=0;i<n;i++){if(i===gap)continue;const r=ri(20,32),x=PH.BORDER+40+(PH.W-2*PH.BORDER-80)*(i+0.5)/n+rf(-12,12),yy=y+rf(-30,30);
      if(free(x,yy,r,6)){const dr=spec.drift?[+(rf(40,90)*(R()<0.5?-1:1)).toFixed(0),0,+rf(3,5.5).toFixed(1)]:[0,0,0];L.rocks.push([x|0,yy|0,r,...dr]);occ.push([x,yy,r+(spec.drift?Math.abs(dr[0]):0)+4])}}}
  for(let i=0;i<(spec.rocks||0);i++){const r=ri(16,34),p=place(r,330,1010,34);
    if(p){const dr=spec.drift&&R()<0.6?[+(rf(40,100)*(R()<0.5?-1:1)).toFixed(0),+(rf(-30,30)).toFixed(0),+rf(3,6).toFixed(1)]:[0,0,0];
      L.rocks.push([p[0]|0,p[1]|0,r,...dr]);occ.push([p[0],p[1],r+Math.abs(dr[0])+Math.abs(dr[1])+6])}}
  for(let i=0;i<(spec.winds||0);i++){const h=ri(130,200),y=ri(380,900-h),full=R()<0.6,w=full?PH.W-2*PH.BORDER:ri(300,420),x=full?PH.BORDER:ri(PH.BORDER,PH.W-PH.BORDER-w);
    const dir=R()<0.5?-1:1,str=ri(380,720);L.winds.push([x,y,w,h,dir*str,R()<0.2?-ri(150,300):0]);}
  for(let i=0;i<(spec.nebs||0);i++){const r=ri(70,115);let p=null;
    for(let k=0;k<200&&!p;k++){const x=rf(r*0.6+40,PH.W-r*0.6-40),y=rf(380,960);if(Math.hypot(x-L.tee[0],y-L.tee[1])>r+60&&Math.hypot(x-L.cup[0],y-L.cup[1])>r+60&&L.nebs.every(n=>Math.hypot(x-n[0],y-n[1])>r+n[2]-20))p=[x,y]}
    if(p)L.nebs.push([p[0]|0,p[1]|0,r])}
  for(let i=0;i<(spec.dust==null?4:spec.dust);i++){const p=place(10,300,1050,30);if(p){L.dust.push([p[0]|0,p[1]|0]);occ.push([p[0],p[1],14])}}
  delete L.barrierY;return L}
/* coarse path-distance field from the cup, used to rank resting spots */
function phField(L){
  const C=20,nx=Math.ceil(PH.W/C),ny=Math.ceil(PH.H/C),blk=new Uint8Array(nx*ny),dist=new Float32Array(nx*ny).fill(1e9);
  const segD=(x,y,w)=>{const ex=w[2]-w[0],ey=w[3]-w[1],l2=ex*ex+ey*ey;let u=((x-w[0])*ex+(y-w[1])*ey)/l2;u=u<0?0:u>1?1:u;return Math.hypot(x-w[0]-ex*u,y-w[1]-ey*u)};
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=i*C+C/2,y=j*C+C/2;let b=x<PH.BORDER||x>PH.W-PH.BORDER||y<PH.BORDER||y>PH.H-PH.BORDER;
    if(!b)for(const p of L.planets)if(Math.hypot(x-p[0],y-p[1])<p[2]+6){b=true;break}
    if(!b)for(const r of L.rocks)if(!r[5]&&Math.hypot(x-r[0],y-r[1])<r[2]+4){b=true;break}
    if(!b)for(const w of L.walls)if(segD(x,y,w)<12){b=true;break}
    blk[j*nx+i]=b?1:0}
  const cell=(x,y)=>Math.max(0,Math.min(ny-1,Math.floor(y/C)))*nx+Math.max(0,Math.min(nx-1,Math.floor(x/C)));
  const q=[cell(L.cup[0],L.cup[1])];dist[q[0]]=0;let h=0;
  const wc=L.worms.map(w=>[cell(w[0],w[1]),cell(w[2],w[3])]);
  while(h<q.length){const c=q[h++],d=dist[c],ci=c%nx,cj=(c/nx)|0;
    for(const p of wc){for(let e=0;e<2;e++)if(p[e]===c&&dist[p[1-e]]>d+1){dist[p[1-e]]=d+1;q.push(p[1-e])}}
    for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){if(!di&&!dj)continue;const i=ci+di,j=cj+dj;if(i<0||j<0||i>=nx||j>=ny)continue;const n=j*nx+i;
      if(blk[n])continue;const nd=d+(di&&dj?1.414:1);if(nd<dist[n]-0.01){dist[n]=nd;q.push(n)}}}
  return (x,y)=>dist[cell(x,y)]}
/* beam search over launches. Generator: yields after each node so callers can spread work across frames. */
function* phSolveIter(L,o){
  o=Object.assign({angN:144,powN:14,beam:6,maxDepth:4,angOff:0,powMin:0.12},o||{});
  const H=phField(L);let nodes=[{s:phNewBall(L),plan:[]}],sims=0;
  for(let depth=1;depth<=o.maxDepth;depth++){
    const best=new Map();let found=null,hits=0;
    for(const nd of nodes){
      for(let ai=0;ai<o.angN;ai++){const ang=(ai+o.angOff)/o.angN*Math.PI*2;
        for(let pi=0;pi<o.powN;pi++){const pow=o.powMin+(1-o.powMin)*pi/(o.powN-1);
          const r=phSimShot(L,nd.s,ang,pow);sims++;
          if(r.sunk){hits++;if(!found)found={strokes:depth,plan:nd.plan.concat([[ang,pow]]),sims};continue}
          const key=Math.round(r.x/28)+','+Math.round(r.y/28),hv=H(r.x,r.y);const ex=best.get(key);
          if(!ex||ex.h>hv)best.set(key,{s:r,plan:nd.plan.concat([[ang,pow]]),h:hv})}}
      yield sims;
      if(found&&depth===1)break}
    if(found){found.hits=hits;return found}
    nodes=[...best.values()].sort((a,b)=>a.h-b.h).slice(0,o.beam)}
  return {strokes:0,plan:[],sims}}
function phSolve(L,o){const it=phSolveIter(L,o);let r;do{r=it.next()}while(!r.done);return r.value}
/* daily challenge spec from the date */
function dailySpec(dayN){const R=phRng(dayN*31+7);const tpls=['open','barrier','zig','wall','open'];
  const sp={tpl:tpls[Math.floor(R()*tpls.length)],planets:1+Math.floor(R()*2),bumpers:Math.floor(R()*3),rocks:Math.floor(R()*4),drift:R()<0.4,moons:R()<0.4?1:0,winds:R()<0.35?1:0,nebs:R()<0.4?1:0,dust:5};
  if(sp.tpl==='barrier'&&R()<0.4){sp.tpl='worm';sp.worms=1}return sp}

/* ---------- 40 holes (generated by tools/makeholes.mjs, verified solvable) ---------- */
const HOLES=[{"tee":[360,1122],"cup":[360,232],"planets":[],"rocks":[],"moons":[],"bumpers":[],"worms":[],"winds":[],"nebs":[],"walls":[],"dust":[[96,976],[432,849],[501,455]],"par":2,"hits":147,"solve":1,"seed":1000,"name":"First Light"},{"tee":[548,1118],"cup":[506,203],"planets":[[555,682,59,0.84]],"rocks":[],"moons":[],"bumpers":[],"worms":[],"winds":[],"nebs":[],"walls":[],"dust":[[257,505],[362,712],[210,340],[394,466]],"par":2,"hits":78,"solve":1,"seed":1097,"name":"Gravity Bend"},{"tee":[238,1134],"cup":[386,270],"planets":[],"rocks":[],"moons":[],"bumpers":[[382,955,26],[561,981,24]],"worms":[],"winds":[],"nebs":[],"walls":[[389,439,389,866]],"dust":[[599,863],[655,740],[224,529],[112,860]],"par":2,"hits":137,"solve":1,"seed":1194,"name":"Pinball Pass"},{"tee":[271,1150],"cup":[577,248],"planets":[[421,732,53,0.97],[202,375,70,1.13],[466,522,39,0.54]],"rocks":[],"moons":[],"bumpers":[],"worms":[],"winds":[],"nebs":[],"walls":[],"dust":[[188,704],[276,816],[606,888],[623,705]],"par":2,"hits":70,"solve":1,"seed":1291,"name":"Twin Pull"},{"tee":[454,1129],"cup":[343,185],"planets":[[160,902,66,1.3]],"rocks":[],"moons":[],"bumpers":[[404,870,28]],"worms":[],"winds":[],"nebs":[],"walls":[[18,677,328,677],[490,677,702,677]],"dust":[[103,473],[349,948],[439,769],[78,402]],"par":2,"hits":15,"solve":1,"seed":1388,"name":"Gatekeeper"},{"tee":[541,1132],"cup":[171,218],"planets":[[159,638,44,0.71]],"rocks":[],"moons":[],"bumpers":[],"worms":[],"winds":[],"nebs":[],"walls":[[18,806,472,806],[248,464,702,464]],"dust":[[254,962],[372,713],[525,713],[184,427]],"par":3,"hits":3,"solve":1,"seed":1485,"name":"Zigzag Run"},{"tee":[333,1100],"cup":[195,192],"planets":[[458,782,61,0.91],[204,730,67,0.98],[247,434,60,0.87]],"rocks":[],"moons":[],"bumpers":[[564,1007,27]],"worms":[],"winds":[],"nebs":[],"walls":[],"dust":[[587,713],[155,1017],[387,906],[61,885]],"par":2,"hits":50,"solve":1,"seed":1595,"name":"Triple Orbit"},{"tee":[517,1121],"cup":[246,194],"planets":[[235,999,56,0.65],[150,772,66,1.31]],"rocks":[],"moons":[],"bumpers":[[515,418,22],[331,346,23]],"worms":[],"winds":[],"nebs":[],"walls":[[356,450,356,851]],"dust":[[227,651],[451,1011],[639,871],[251,486]],"par":2,"hits":39,"solve":1,"seed":1679,"name":"Split Field"},{"tee":[561,1115],"cup":[434,273],"planets":[[168,456,65,1.32],[105,839,47,0.93]],"rocks":[],"moons":[],"bumpers":[[637,797,23],[467,996,27]],"worms":[],"winds":[],"nebs":[],"walls":[[18,628,99,628],[286,628,702,628]],"dust":[[85,700],[485,476],[516,570],[291,1042]],"par":3,"hits":2487,"solve":2,"seed":1789,"name":"Bumper Gate"},{"tee":[187,1145],"cup":[336,179],"planets":[[95,837,45,0.71],[536,368,76,1.51]],"rocks":[],"moons":[],"bumpers":[[216,655,25],[439,982,30]],"worms":[],"winds":[],"nebs":[],"walls":[[298,843,702,843],[18,497,422,497]],"dust":[[258,564],[219,925],[422,636],[239,362]],"par":3,"hits":3407,"solve":2,"seed":1873,"name":"Nova Finale"},{"tee":[180,1109],"cup":[240,279],"planets":[[402,551,42,0.49]],"rocks":[[363,835,20,0,0,0],[440,739,24,0,0,0],[591,796,34,0,0,0],[125,394,34,0,0,0],[88,482,18,0,0,0]],"moons":[],"bumpers":[],"worms":[],"winds":[],"nebs":[],"walls":[],"dust":[[655,886],[437,355],[164,855],[523,997]],"par":2,"hits":101,"solve":1,"seed":1970,"name":"Rock Garden"},{"tee":[464,1107],"cup":[386,281],"planets":[[117,954,40,0.49]],"rocks":[],"moons":[],"bumpers":[],"worms":[[339.4190196506679,859.4173878286965,269.5363271795213,428.9357936610468]],"winds":[],"nebs":[],"walls":[[18,638,702,638]],"dust":[[469,881],[181,406],[397,979],[194,540]],"par":3,"hits":7,"solve":1,"seed":2067,"name":"First Warp"},{"tee":[245,1125],"cup":[167,180],"planets":[[473,377,42,0.74]],"rocks":[[111,651,28,0,0,0],[182,659,29,0,0,0],[277,647,23,0,0,0],[367,661,27,0,0,0],[453,660,27,0,0,0],[629,677,32,0,0,0]],"moons":[],"bumpers":[],"worms":[],"winds":[],"nebs":[],"walls":[],"dust":[[427,1003],[657,384],[115,1047],[276,346]],"par":2,"hits":58,"solve":1,"seed":2177,"name":"The Belt"},{"tee":[154,1142],"cup":[425,252],"planets":[[342,672,55,0.98]],"rocks":[[476,958,18,-74,6,5.5],[194,729,30,74,24,4.3],[347,398,24,-94,29,5],[642,524,21,68,-21,4.4],[625,348,27,0,0,0]],"moons":[],"bumpers":[],"worms":[],"winds":[],"nebs":[],"walls":[],"dust":[[454,597],[133,562],[176,506],[321,859]],"par":2,"hits":64,"solve":1,"seed":2261,"name":"Drifters"},{"tee":[267,1125],"cup":[363,221],"planets":[],"rocks":[[566,386,23,0,0,0],[463,799,25,0,0,0],[423,486,18,0,0,0]],"moons":[],"bumpers":[],"worms":[[185.98213808611035,844.0239506564103,143.97561037912965,436.81700410787016]],"winds":[],"nebs":[],"walls":[[18,620,702,620]],"dust":[[539,917],[635,1029],[289,557],[479,1026]],"par":2,"hits":25,"solve":1,"seed":2371,"name":"Warp Wall"},{"tee":[344,1122],"cup":[568,178],"planets":[],"rocks":[[520,623,32,0,0,0],[192,986,19,0,0,0],[566,414,18,0,0,0],[387,617,17,0,0,0]],"moons":[],"bumpers":[[607,740,22]],"worms":[],"winds":[],"nebs":[],"walls":[[18,805,431,805],[289,486,702,486]],"dust":[[518,949],[181,698],[226,615],[470,831]],"par":3,"hits":1866,"solve":2,"seed":2455,"name":"Rocky Zig"},{"tee":[567,1149],"cup":[367,247],"planets":[[404,818,49,0.71]],"rocks":[[91,543,32,-53,0,4.7],[267,537,31,-89,0,3.9],[446,538,26,-52,0,4],[618,538,28,44,0,3.9]],"moons":[],"bumpers":[],"worms":[],"winds":[],"nebs":[],"walls":[],"dust":[[470,950],[94,798],[508,334],[263,901]],"par":2,"hits":76,"solve":1,"seed":2994,"name":"Moving Belt"},{"tee":[441,1137],"cup":[497,187],"planets":[],"rocks":[[651,767,16,-77,26,4.7],[82,714,30,54,-23,4.8],[394,490,20,82,-19,4],[244,928,28,-94,13,5.7]],"moons":[],"bumpers":[],"worms":[[431.40464898198843,780.5569178443402,230.17222568392754,357.1012104670517]],"winds":[],"nebs":[],"walls":[[18,638,107,638],[289,638,702,638]],"dust":[[618,982],[506,951],[192,585],[549,595]],"par":3,"hits":10,"solve":1,"seed":2714,"name":"Drift Gate"},{"tee":[411,1120],"cup":[539,173],"planets":[[254,608,57,1.16],[449,853,70,1.23]],"rocks":[[600,383,32,69,-6,5],[219,981,25,0,0,0],[263,850,30,-55,-13,4.3],[620,778,20,0,0,0],[484,654,25,0,0,0],[348,996,30,62,-14,5.1]],"moons":[],"bumpers":[[474,543,27]],"worms":[],"winds":[],"nebs":[],"walls":[],"dust":[[577,923],[579,598],[191,476],[260,345]],"par":2,"hits":17,"solve":1,"seed":2772,"name":"Scatter Field"},{"tee":[285,1137],"cup":[438,252],"planets":[[596,462,38,0.59]],"rocks":[[199,815,22,0,0,0],[436,901,25,0,0,0],[290,825,27,0,0,0],[283,917,19,0,0,0],[588,1009,27,0,0,0]],"moons":[],"bumpers":[],"worms":[[116.00890133529902,880.9471121607348,425.3548555076122,484.91330015147105],[501.1485631391406,797.1543051362969,308.4697062522173,381.5661205481738]],"winds":[],"nebs":[],"walls":[[18,656,702,656]],"dust":[[219,903],[587,863],[573,337],[227,519]],"par":2,"hits":36,"solve":1,"seed":2856,"name":"Alley Finale"},{"tee":[365,1102],"cup":[352,258],"planets":[[220,605,51,0.8]],"rocks":[],"moons":[[220,605,140,20,0.22,1.02,6.24]],"bumpers":[],"worms":[],"winds":[],"nebs":[],"walls":[],"dust":[[483,1026],[339,425],[573,725],[396,881]],"par":2,"hits":114,"solve":1,"seed":2940,"name":"Little Moon"},{"tee":[446,1108],"cup":[377,273],"planets":[[449,784,54,0.64]],"rocks":[],"moons":[],"bumpers":[],"worms":[],"winds":[[105,497,313,136,502,0]],"nebs":[],"walls":[],"dust":[[321,1000],[305,408],[291,905],[249,474]],"par":2,"hits":116,"solve":1,"seed":3037,"name":"Solar Breeze"},{"tee":[252,1118],"cup":[192,246],"planets":[[458,831,51,0.88]],"rocks":[[243,761,30,0,0,0],[325,424,31,0,0,0],[632,603,22,0,0,0]],"moons":[[458,831,132,16,0.22,-1.09,5.14]],"bumpers":[],"worms":[],"winds":[],"nebs":[],"walls":[],"dust":[[640,745],[592,991],[313,650],[384,313]],"par":2,"hits":90,"solve":1,"seed":3134,"name":"Moon Rocks"},{"tee":[202,1107],"cup":[235,264],"planets":[[191,779,68,1.06]],"rocks":[],"moons":[],"bumpers":[],"worms":[],"winds":[[18,621,684,177,445,0],[18,431,684,139,390,0]],"nebs":[],"walls":[],"dust":[[331,386],[72,618],[165,436],[601,553]],"par":2,"hits":49,"solve":1,"seed":3257,"name":"Crosswinds"},{"tee":[418,1141],"cup":[485,190],"planets":[[279,446,40,0.83],[415,853,44,0.75]],"rocks":[],"moons":[[279,446,117,15,0.22,-0.72,2.1],[415,853,130,19,0.22,0.8,0.04]],"bumpers":[],"worms":[],"winds":[],"nebs":[],"walls":[],"dust":[[123,685],[523,611],[254,687],[208,748]],"par":2,"hits":58,"solve":1,"seed":3718,"name":"Double Moon"},{"tee":[525,1103],"cup":[141,282],"planets":[[406,883,43,0.82]],"rocks":[],"moons":[[406,883,131,16,0.22,-0.76,0.92]],"bumpers":[],"worms":[],"winds":[[225,572,337,145,593,-226]],"nebs":[],"walls":[[18,663,427,663],[602,663,702,663]],"dust":[[120,523],[84,622],[163,813],[150,444]],"par":3,"hits":11,"solve":1,"seed":3425,"name":"Windy Gate"},{"tee":[295,1146],"cup":[464,240],"planets":[[508,671,46,0.77]],"rocks":[],"moons":[[508,671,145,16,0.22,-1.05,4.96]],"bumpers":[[318,963,22],[495,976,26]],"worms":[],"winds":[],"nebs":[],"walls":[[18,858,427,858],[293,475,702,475]],"dust":[[522,346],[193,657],[177,1038],[369,346]],"par":3,"hits":2299,"solve":2,"seed":3548,"name":"Lunar Zig"},{"tee":[495,1101],"cup":[148,201],"planets":[[321,534,48,0.75]],"rocks":[[397,987,32,88,-28,3.8],[618,519,29,0,0,0],[586,684,32,-68,3,3.5],[138,690,33,-55,-24,3.3]],"moons":[[321,534,143,18,0.22,0.92,3.07]],"bumpers":[],"worms":[],"winds":[[279,563,346,191,617,0]],"nebs":[],"walls":[],"dust":[[125,1002],[82,876],[633,896],[546,401]],"par":2,"hits":25,"solve":1,"seed":3619,"name":"Storm Drift"},{"tee":[340,1129],"cup":[366,286],"planets":[[499,919,46,0.82]],"rocks":[],"moons":[[499,919,145,17,0.22,-1.05,0.16]],"bumpers":[],"worms":[[247.03146750107408,962.5442029265687,245.39282826706767,457.5282510705292]],"winds":[[234,457,342,177,-500,0]],"nebs":[],"walls":[[18,654,702,654]],"dust":[[508,375],[574,334],[251,854],[132,921]],"par":2,"hits":17,"solve":1,"seed":3729,"name":"Warp Breeze"},{"tee":[495,1134],"cup":[181,197],"planets":[[170,812,44,0.57],[317,472,46,0.89],[498,848,45,0.61]],"rocks":[],"moons":[[317,472,139,18,0.22,0.84,1.63],[498,848,132,16,0.22,0.77,1.47]],"bumpers":[[123,654,28]],"worms":[],"winds":[[18,387,684,170,710,-297]],"nebs":[],"walls":[],"dust":[[106,940],[249,709],[134,321],[409,1030]],"par":2,"hits":37,"solve":1,"seed":3878,"name":"Orbit Finale"},{"tee":[315,1144],"cup":[369,174],"planets":[[524,505,49,0.54]],"rocks":[],"moons":[],"bumpers":[],"worms":[],"winds":[],"nebs":[[443,455,86]],"walls":[],"dust":[[571,637],[597,779],[419,849],[593,337]],"par":2,"hits":100,"solve":1,"seed":3910,"name":"Sticky Start"},{"tee":[523,1134],"cup":[144,224],"planets":[],"rocks":[],"moons":[],"bumpers":[[336,474,28],[337,713,28]],"worms":[],"winds":[],"nebs":[[238,761,75],[293,600,97]],"walls":[],"dust":[[608,738],[120,629],[270,794],[393,558]],"par":2,"hits":39,"solve":1,"seed":4176,"name":"Goo Bumpers"},{"tee":[197,1140],"cup":[536,225],"planets":[[362,664,44,0.78]],"rocks":[[241,451,20,0,0,0],[161,802,22,0,0,0],[155,973,27,0,0,0]],"moons":[[362,664,139,18,0.22,-0.6,3.99]],"bumpers":[],"worms":[],"winds":[],"nebs":[[614,876,101]],"walls":[],"dust":[[122,530],[571,617],[179,399],[658,964]],"par":2,"hits":72,"solve":1,"seed":4117,"name":"Moon Goo"},{"tee":[536,1120],"cup":[453,172],"planets":[],"rocks":[],"moons":[],"bumpers":[],"worms":[],"winds":[[18,637,684,157,-517,0]],"nebs":[[538,749,100]],"walls":[[18,706,160,706],[327,706,702,706]],"dust":[[200,966],[503,987],[529,888],[268,970]],"par":2,"hits":14,"solve":1,"seed":4201,"name":"Nebula Gate"},{"tee":[234,1149],"cup":[138,175],"planets":[[144,521,57,0.63],[486,589,45,0.5]],"rocks":[],"moons":[],"bumpers":[],"worms":[],"winds":[],"nebs":[[139,945,79],[481,639,98]],"walls":[],"dust":[[639,576],[205,316],[647,984],[299,398]],"par":2,"hits":33,"solve":1,"seed":4480,"name":"Green Giants"},{"tee":[299,1125],"cup":[333,269],"planets":[],"rocks":[[393,689,28,0,0,0],[129,761,21,-48,-5,5.4],[222,523,32,0,0,0],[527,581,25,0,0,0]],"moons":[],"bumpers":[],"worms":[],"winds":[],"nebs":[[593,412,105]],"walls":[[18,843,466,843],[254,463,702,463]],"dust":[[256,953],[134,308],[606,634],[579,689]],"par":3,"hits":2711,"solve":2,"seed":4395,"name":"Slow Zig"},{"tee":[181,1148],"cup":[145,240],"planets":[[328,443,46,0.69]],"rocks":[],"moons":[[328,443,138,15,0.22,0.74,0.73]],"bumpers":[],"worms":[[324.0171715244651,840.1806467240676,572.3417251743376,352.8387952228077]],"winds":[],"nebs":[[611,678,70],[316,445,114]],"walls":[[18,672,702,672]],"dust":[[605,556],[356,742],[512,550],[134,507]],"par":3,"hits":9,"solve":1,"seed":4492,"name":"Warp Swamp"},{"tee":[277,1136],"cup":[480,264],"planets":[[406,751,42,0.61]],"rocks":[],"moons":[],"bumpers":[[611,368,28],[244,578,28]],"worms":[],"winds":[[67,455,378,162,-629,0]],"nebs":[[97,449,75],[482,885,105]],"walls":[],"dust":[[368,534],[584,797],[585,917],[471,1044]],"par":2,"hits":23,"solve":1,"seed":4784,"name":"Goo Storm"},{"tee":[166,1146],"cup":[427,265],"planets":[[215,902,49,0.62]],"rocks":[[129,406,17,0,0,0],[275,691,16,0,0,0],[638,683,22,0,0,0]],"moons":[[215,902,127,19,0.22,0.67,5.3]],"bumpers":[],"worms":[],"winds":[],"nebs":[[568,535,113],[157,608,110]],"walls":[[371,434,371,805]],"dust":[[593,476],[476,914],[521,490],[190,302]],"par":3,"hits":7,"solve":1,"seed":4686,"name":"Deep Split"},{"tee":[547,1111],"cup":[164,280],"planets":[[451,879,41,0.77]],"rocks":[],"moons":[[451,879,123,19,0.22,0.82,1.71]],"bumpers":[[492,467,25]],"worms":[[89.94578864425421,938.1468087998219,343.2883670926094,459.999690878205]],"winds":[[230,758,392,134,536,0]],"nebs":[[487,511,95],[251,448,74]],"walls":[[18,652,151,652],[307,652,702,652]],"dust":[[193,884],[137,594],[374,363],[505,603]],"par":2,"hits":32,"solve":1,"seed":4783,"name":"Grand Finale"}];

/* ---------- audio: procedural WebAudio synthwave (76 s+ loops) + custom SFX ---------- */
const Snd=(()=>{
  let ac=null,master,musG,sfxG,dly,dlyG,noise,timer=null,cur=null,pend=null,step=0,nextT=0,lastB=0;
  const mf=m=>440*Math.pow(2,(m-69)/12);
  /* chords: [semitone offset from root, minor?] 8 bars, song = 4 sections x 8 bars = 32 bars */
  const TR={
    title:{bpm:92,root:45,ch:[[0,1],[-4,0],[-7,0],[-2,0],[0,1],[-4,0],[3,0],[-2,0]],seed:5,lead:0.55},
    g0:{bpm:100,root:45,ch:[[0,1],[-4,0],[3,0],[-2,0],[0,1],[-4,0],[-7,0],[-5,0]],seed:17,lead:0.7},
    g1:{bpm:106,root:43,ch:[[0,1],[3,0],[-2,0],[-4,0],[0,1],[5,1],[-4,0],[-2,0]],seed:29,lead:0.75},
    g2:{bpm:98,root:47,ch:[[0,1],[-2,0],[-4,0],[-5,0],[0,1],[-2,0],[3,0],[-5,0]],seed:41,lead:0.7},
    g3:{bpm:110,root:42,ch:[[0,1],[5,1],[3,0],[-2,0],[0,1],[-4,0],[-2,0],[-5,0]],seed:53,lead:0.8},
    daily:{bpm:104,root:44,ch:[[0,1],[-4,0],[-2,0],[3,0],[0,1],[-4,0],[-7,0],[-2,0]],seed:67,lead:0.75}};
  const mel={};
  function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  /* melody: 2 phrases of 2 bars (32 steps each), arranged ABAB' */
  function melody(n){if(mel[n])return mel[n];const t=TR[n],r=rng(t.seed);const ph=[];
    for(let p=0;p<2;p++){const m=[];let deg=2+Math.floor(r()*3);
      for(let i=0;i<32;i++){const strong=i%4===0;const on=strong?r()<t.lead+0.2:(i%2===0?r()<t.lead*0.45:r()<0.08);
        if(on){deg=clamp(deg+Math.floor(r()*5)-2,0,9);m.push({d:deg,l:strong&&r()<0.5?3:1})}else m.push(null)}
      ph.push(m)}
    return mel[n]=ph}
  const SC=[0,2,3,5,7,8,10,12,14,15];
  function init(){
    if(ac)return;try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){ac=null;return}
    master=ac.createGain();master.gain.value=0.85;const comp=ac.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=4;
    master.connect(comp);comp.connect(ac.destination);
    musG=ac.createGain();musG.gain.value=save.set.music?0.24:0;musG.connect(master);
    sfxG=ac.createGain();sfxG.gain.value=save.set.sfx?1.5:0;sfxG.connect(master);
    dly=ac.createDelay(1);dlyG=ac.createGain();dlyG.gain.value=0.33;const dlf=ac.createBiquadFilter();dlf.type='lowpass';dlf.frequency.value=2400;
    dly.connect(dlf);dlf.connect(dlyG);dlyG.connect(dly);dlyG.connect(musG);
    noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  function resume(){init();if(ac&&ac.state==='suspended')ac.resume().catch(()=>{});if(ac&&pend){const p=pend;pend=null;play(p)}}
  function env(g,t,a,peak,dec){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+a+dec)}
  function osc(dest,type,f,t,dur,vol,o){o=o||{};const s=ac.createOscillator(),g=ac.createGain();s.type=type;s.frequency.setValueAtTime(f,t);if(o.det)s.detune.value=o.det;
    if(o.to)s.frequency.exponentialRampToValueAtTime(Math.max(20,o.to),t+(o.tt||dur));
    env(g,t,o.a||0.005,vol,dur);let n=g;if(o.lp){const fl=ac.createBiquadFilter();fl.type='lowpass';fl.frequency.setValueAtTime(o.lp,t);if(o.lpTo)fl.frequency.exponentialRampToValueAtTime(o.lpTo,t+dur);fl.Q.value=o.q||1;g.connect(fl);n=fl}
    s.connect(g);n.connect(dest);if(o.send)n.connect(dly);s.start(t);s.stop(t+(o.a||0.005)+dur+0.05)}
  function nz(dest,t,dur,vol,type,f,q){const s=ac.createBufferSource(),g=ac.createGain(),fl=ac.createBiquadFilter();s.buffer=noise;fl.type=type;fl.frequency.value=f;fl.Q.value=q||1;
    env(g,t,0.002,vol,dur);s.connect(fl);fl.connect(g);g.connect(dest);s.start(t,Math.random()*0.5);s.stop(t+dur+0.05)}
  function kick(t,v){osc(musG,'sine',150,t,0.28,0.9*v,{to:42,tt:0.12})}
  function snare(t,v){nz(musG,t,0.16,0.42*v,'bandpass',1900,0.8);osc(musG,'triangle',210,t,0.08,0.25*v,{to:150})}
  function hat(t,v){nz(musG,t,0.035,0.16*v,'highpass',7500,0.7)}
  function sched(t){const tr=TR[cur],b=60/tr.bpm/4,bar=Math.floor(step/16)%32,s=step%16,sec=bar>>3,ch=tr.ch[bar%8],root=tr.root+ch[0],minor=ch[1];
    const tri=[0,minor?3:4,7];
    // drums
    if(sec>0||bar>=4){if(s%4===0&&!(sec===2&&s===8))kick(t,sec===2?0.7:1);}
    if(sec===1||sec===3){if(s===4||s===12)snare(t,1);if(s%2===0)hat(t,s%4===2?1:0.6);if(sec===3&&s%2===1)hat(t,0.35)}
    if(sec===2&&s===12)snare(t,0.7);if(sec===0&&bar>=4&&s%4===2)hat(t,0.6);
    if(bar%8===7&&s>=12&&sec!==2)snare(t,0.5+0.12*(s-12));
    // bass: 8ths with octave bounce
    if(s%2===0){const oct=(s%4===2)?12:0;osc(musG,'sawtooth',mf(root-12+oct),t,b*1.7,sec===2?0.13:0.2,{lp:700,lpTo:220,q:4})}
    // pad per bar
    if(s===0){for(const iv of tri)for(const dt of [-9,9])osc(musG,'sawtooth',mf(root+12+iv),t,b*15,0.035,{a:b*3,det:dt,lp:1300,q:0.6})}
    // arp 16ths
    if(sec!==0||bar>=2){const seq=[0,1,2,1,0,2,1,2],iv=tri[seq[s%8]]+(s>=8?12:0);osc(musG,'square',mf(root+24+iv),t,b*0.8,sec===2?0.045:0.035,{lp:3200,send:true})}
    // lead
    if(sec===1||sec===3||(sec===2&&bar%2===1)){const ph=melody(cur)[(bar>>1)%2===1&&sec===3?1:(bar>>1)%2],n=ph[(bar%2)*16+s];
      if(n){const up=sec===3?12:0,f=mf(tr.root+24+up+SC[n.d]);osc(musG,'sawtooth',f,t,b*n.l*1.1,0.07,{lp:2600,send:true,a:0.01});osc(musG,'square',f,t,b*n.l*1.1,0.035,{det:7,send:true})}}
  }
  function tick(){if(!ac||!cur)return;const b=60/TR[cur].bpm/4;while(nextT<ac.currentTime+0.15){sched(nextT);nextT+=b;step++}}
  function play(name){if(name===cur&&timer)return;if(!ac||ac.state!=='running'){pend=name;return}
    stop();cur=name;step=0;nextT=ac.currentTime+0.08;dly.delayTime.value=60/TR[name].bpm*0.75;timer=setInterval(tick,30);tick()}
  function stop(){if(timer)clearInterval(timer);timer=null;cur=null}
  function setMusic(on){if(musG)musG.gain.setTargetAtTime(on?0.24:0,ac.currentTime,0.05)}
  function setSfx(on){if(sfxG)sfxG.gain.setTargetAtTime(on?1.5:0,ac.currentTime,0.05)}
  function duck(on){if(musG&&save.set.music)musG.gain.setTargetAtTime(on?0.08:0.24,ac.currentTime,0.1)}
  const ok=()=>ac&&ac.state==='running'&&save.set.sfx;
  const S={
    aim(p){if(!ok())return;const t=ac.currentTime;if(t-lastB<0.05)return;lastB=t;osc(sfxG,'sine',300+p*700,t,0.04,0.05)},
    launch(p){if(!ok())return;const t=ac.currentTime;nz(sfxG,t,0.25+p*0.2,0.35,'bandpass',600+p*1800,1.2);osc(sfxG,'sawtooth',180+p*200,t,0.25,0.12,{to:600+p*900,lp:2500})},
    planet(m){if(!ok())return;const t=ac.currentTime;const v=clamp(m/900,0.15,1);osc(sfxG,'sine',120,t,0.18,0.5*v,{to:55});nz(sfxG,t,0.08,0.2*v,'lowpass',900)},
    rock(m){if(!ok())return;const t=ac.currentTime;const v=clamp(m/900,0.15,1);nz(sfxG,t,0.09,0.45*v,'bandpass',1400,2);osc(sfxG,'square',260,t,0.05,0.08*v,{to:120})},
    wall(m){if(!ok())return;const t=ac.currentTime;const v=clamp(m/900,0.12,1);osc(sfxG,'triangle',520,t,0.09,0.28*v,{to:300});nz(sfxG,t,0.04,0.12*v,'highpass',3000)},
    bump(){if(!ok())return;const t=ac.currentTime;osc(sfxG,'square',880,t,0.12,0.18,{to:1320,lp:4000});osc(sfxG,'sine',440,t,0.2,0.3,{to:880})},
    warp(){if(!ok())return;const t=ac.currentTime;osc(sfxG,'sawtooth',200,t,0.45,0.18,{to:1800,lp:3000,q:6});osc(sfxG,'sine',1600,t+0.2,0.3,0.15,{to:300})},
    sink(){if(!ok())return;const t=ac.currentTime;osc(sfxG,'sine',900,t,0.7,0.3,{to:80});nz(sfxG,t,0.6,0.25,'lowpass',1200);
      [72,76,79,84].forEach((m,i)=>osc(sfxG,'triangle',mf(m),t+0.35+i*0.08,0.5,0.18))},
    star(i){if(!ok())return;const t=ac.currentTime;osc(sfxG,'square',mf(76+i*4),t,0.25,0.12,{lp:5000});osc(sfxG,'triangle',mf(88+i*4),t+0.05,0.3,0.1)},
    dust(){if(!ok())return;const t=ac.currentTime;osc(sfxG,'triangle',mf(91+Math.floor(Math.random()*3)*2),t,0.12,0.12)},
    neb(){if(!ok())return;const t=ac.currentTime;osc(sfxG,'sine',90,t,0.3,0.25,{to:60,lp:400});nz(sfxG,t,0.25,0.1,'lowpass',500)},
    click(){if(!ok())return;const t=ac.currentTime;osc(sfxG,'square',660,t,0.04,0.08,{lp:3000})},
    buy(){if(!ok())return;const t=ac.currentTime;[67,71,74,79].forEach((m,i)=>osc(sfxG,'square',mf(m),t+i*0.06,0.12,0.1,{lp:4000}))},
    fail(){if(!ok())return;const t=ac.currentTime;[64,60,57].forEach((m,i)=>osc(sfxG,'sawtooth',mf(m),t+i*0.14,0.22,0.12,{lp:1500}))},
    rest(){if(!ok())return;osc(sfxG,'sine',520,ac.currentTime,0.05,0.04)},
    unlock(){if(!ok())return;const t=ac.currentTime;[60,64,67,72,76].forEach((m,i)=>osc(sfxG,'triangle',mf(m),t+i*0.07,0.35,0.13))}};
  return Object.assign({init,resume,play,stop,setMusic,setSfx,duck,get ctx(){return ac},get track(){return cur}},S)})();

/* ---------- rendering: neon vector space ---------- */
const cv=document.getElementById('c'),cx=cv.getContext('2d');
const V={w:0,h:0,dpr:1,s:1,ox:0,oy:0,top:58,bot:70};
let bgCache=null,bgKey='';
const sprCache={};
function resize(){
  V.dpr=Math.min(2,window.devicePixelRatio||1);V.w=window.innerWidth;V.h=window.innerHeight;
  cv.width=Math.round(V.w*V.dpr);cv.height=Math.round(V.h*V.dpr);
  const desk=V.w>V.h*0.9;V.top=desk?64:58;V.bot=desk?78:72;
  V.s=Math.min(V.w/PH.W,(V.h-V.top-V.bot)/PH.H);V.ox=(V.w-PH.W*V.s)/2;V.oy=V.top+((V.h-V.top-V.bot)-PH.H*V.s)/2;
  bgKey='';document.documentElement.style.setProperty('--fx',V.ox+'px');document.documentElement.style.setProperty('--fw',PH.W*V.s+'px');
  try{UI.layout()}catch(e){}}
function toWorld(px,py){return [(px-V.ox)/V.s,(py-V.oy)/V.s]}
function glowSpr(col){if(sprCache[col])return sprCache[col];const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');
  const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,col);gr.addColorStop(0.25,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.globalAlpha=1;g.fillRect(0,0,64,64);
  return sprCache[col]=c}
function glow(x,y,r,col,a){cx.globalAlpha=a;cx.drawImage(glowSpr(col),x-r,y-r,r*2,r*2)}
function hexA(h,a){const n=parseInt(h.slice(1),16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`}
function buildBg(gi){
  const G=GALAXIES[gi],c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const g=c.getContext('2d');const W=c.width,H=c.height;
  const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,G.bg1);gr.addColorStop(1,G.bg2);g.fillStyle=gr;g.fillRect(0,0,W,H);
  const R=phRng(gi*101+3);
  for(let i=0;i<7;i++){const x=R()*W,y=R()*H,r=(0.25+R()*0.45)*Math.max(W,H);const ng=g.createRadialGradient(x,y,0,x,y,r);
    ng.addColorStop(0,hexA(i%2?G.neb:G.c2,0.16));ng.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=ng;g.fillRect(0,0,W,H)}
  for(let i=0;i<420;i++){const x=R()*W,y=R()*H,s=R()<0.92?R()*1.4+0.4:R()*2.4+1.2;g.globalAlpha=0.25+R()*0.7;g.fillStyle=R()<0.15?G.c1:R()<0.1?G.c2:'#fff';g.fillRect(x,y,s*V.dpr,s*V.dpr)}
  g.globalAlpha=1;
  // synth grid horizon at bottom
  const hy=H*0.86;g.strokeStyle=hexA(G.c2,0.18);g.lineWidth=1*V.dpr;
  for(let i=0;i<10;i++){const y=hy+(H-hy)*Math.pow(i/10,1.8);g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
  for(let i=-12;i<=12;i++){g.beginPath();g.moveTo(W/2+i*W*0.04,hy);g.lineTo(W/2+i*W*0.22,H);g.stroke()}
  const sg=g.createLinearGradient(0,hy-H*0.2,0,hy);sg.addColorStop(0,'rgba(0,0,0,0)');sg.addColorStop(1,hexA(G.c2,0.12));g.fillStyle=sg;g.fillRect(0,hy-H*0.2,W,H*0.2);
  // field backdrop
  const fx=V.ox*V.dpr,fy=V.oy*V.dpr,fw=PH.W*V.s*V.dpr,fh=PH.H*V.s*V.dpr;g.fillStyle='rgba(3,1,14,0.55)';rr(g,fx,fy,fw,fh,22*V.s*V.dpr);g.fill();
  g.save();rr(g,fx,fy,fw,fh,22*V.s*V.dpr);g.clip();g.strokeStyle=hexA(G.c1,0.05);g.lineWidth=1;
  for(let x=0;x<=PH.W;x+=80){g.beginPath();g.moveTo(fx+x*V.s*V.dpr,fy);g.lineTo(fx+x*V.s*V.dpr,fy+fh);g.stroke()}
  for(let y=0;y<=PH.H;y+=80){g.beginPath();g.moveTo(fx,fy+y*V.s*V.dpr);g.lineTo(fx+fw,fy+y*V.s*V.dpr);g.stroke()}g.restore();
  g.lineWidth=6*V.dpr;g.strokeStyle=hexA(G.c1,0.25);rr(g,fx,fy,fw,fh,22*V.s*V.dpr);g.stroke();g.lineWidth=2*V.dpr;g.strokeStyle=G.c1;rr(g,fx,fy,fw,fh,22*V.s*V.dpr);g.stroke();
  return c}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
const PCOL=[['#ff3df0','#5a0b6e'],['#19f0ff','#073a6a'],['#ffb13c','#6a2a07'],['#3dff8a','#064a2a'],['#b04dff','#2a0a5a'],['#ff5a6e','#5a0a1a']];
function planetSpr(p,i,gi){const key="p"+p[2]+"_"+((i+gi*2)%6);if(sprCache[key])return sprCache[key];
  const r=p[2],S=Math.ceil(r*2.6),c=document.createElement('canvas');c.width=c.height=S*2;const g=c.getContext('2d');g.translate(S,S);
  const [hi,lo]=PCOL[(i+gi*2)%6];const R=phRng(r*17+i*3+gi);
  const gl=g.createRadialGradient(0,0,r*0.8,0,0,r*1.6);gl.addColorStop(0,hexA(hi,0.35));gl.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gl;g.beginPath();g.arc(0,0,r*1.6,0,TAU);g.fill();
  const sg=g.createRadialGradient(-r*0.35,-r*0.4,r*0.1,0,0,r);sg.addColorStop(0,'#ffffff');sg.addColorStop(0.18,hi);sg.addColorStop(0.75,lo);sg.addColorStop(1,'#05010f');
  g.fillStyle=sg;g.beginPath();g.arc(0,0,r,0,TAU);g.fill();
  g.save();g.beginPath();g.arc(0,0,r,0,TAU);g.clip();g.globalAlpha=0.22;g.strokeStyle='#fff';
  for(let k=0;k<4;k++){g.lineWidth=2+R()*r*0.12;g.beginPath();const y=(R()*1.6-0.8)*r;g.ellipse(0,y,r*1.2,r*0.18,0.25,0,TAU);g.stroke()}g.restore();
  g.globalAlpha=1;g.lineWidth=3;g.strokeStyle=hi;g.beginPath();g.arc(0,0,r-1.5,0,TAU);g.stroke();
  if(r>55&&R()<0.6){g.lineWidth=3;g.strokeStyle=hexA(hi,0.7);g.beginPath();g.ellipse(0,0,r*1.55,r*0.38,-0.35,Math.PI*1.02,Math.PI*1.98);g.stroke();
    g.beginPath();g.ellipse(0,0,r*1.55,r*0.38,-0.35,-0.02,Math.PI*0.98);g.stroke()}
  return sprCache[key]=c}
function rockPoly(r,seed){const R=phRng(seed),n=8+Math.floor(R()*4),pts=[];for(let i=0;i<n;i++){const a=i/n*TAU,d=r*(0.78+R()*0.32);pts.push(Math.cos(a)*d,Math.sin(a)*d)}return pts}
function drawStar(g,x,y,r,rot,pts){g.beginPath();for(let i=0;i<pts*2;i++){const a=rot+i*Math.PI/pts,d=i%2?r*0.45:r;g.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d)}g.closePath()}
function drawBall(x,y,skin,t,scale){const S=SKINS.find(k=>k.id===skin)||SKINS[0],r=PH.BALL*(scale||1);
  cx.globalCompositeOperation='lighter';glow(x,y,r*3.2,S.g,0.55);cx.globalCompositeOperation='source-over';cx.globalAlpha=1;
  if(S.shape==='pixel'){cx.fillStyle=S.g;cx.fillRect(x-r,y-r,r*2,r*2);cx.fillStyle=S.c;cx.fillRect(x-r*0.6,y-r*0.6,r*1.2,r*1.2);cx.fillStyle='#fff';cx.fillRect(x-r*0.5,y-r*0.5,r*0.4,r*0.4);return}
  if(S.shape==='star'){cx.fillStyle=S.c;drawStar(cx,x,y,r*1.3,t*3,5);cx.fill();cx.strokeStyle=S.g;cx.lineWidth=2.5;cx.stroke();return}
  if(S.shape==='crystal'){cx.fillStyle=S.c;cx.beginPath();for(let i=0;i<6;i++){const a=t*1.5+i*TAU/6;cx.lineTo(x+Math.cos(a)*r*1.1,y+Math.sin(a)*r*1.1)}cx.closePath();cx.fill();cx.strokeStyle=S.g;cx.lineWidth=2.5;cx.stroke();return}
  const gr=cx.createRadialGradient(x-r*0.35,y-r*0.35,1,x,y,r);gr.addColorStop(0,'#fff');gr.addColorStop(0.5,S.c);gr.addColorStop(1,S.g);cx.fillStyle=gr;cx.beginPath();cx.arc(x,y,r,0,TAU);cx.fill();
  if(S.shape==='ring'){cx.strokeStyle=S.g;cx.lineWidth=2.5;cx.beginPath();cx.ellipse(x,y,r*1.8,r*0.5,-0.4,0,TAU);cx.stroke();cx.fillStyle=gr;cx.beginPath();cx.arc(x,y,r,Math.PI+0.2,TAU-0.2);cx.fill()}}
function drawTrail(tr,trail,skin,t){if(tr.length<4)return;const S=SKINS.find(k=>k.id===skin)||SKINS[0];const n=tr.length/2;
  cx.globalCompositeOperation='lighter';
  for(let i=0;i<n;i++){const x=tr[i*2],y=tr[i*2+1],k=(i+1)/n;
    if(trail==='tail'){glow(x,y,PH.BALL*(0.5+1.6*k),S.g,0.22*k)}
    else if(trail==='spark'){if(i%2===0){cx.globalAlpha=k;cx.fillStyle=i%4?'#fff':S.g;drawStar(cx,x+Math.sin(i*7.1)*6,y+Math.cos(i*5.3)*6,3+5*k,t*4+i,4);cx.fill()}}
    else if(trail==='flame'){glow(x,y,PH.BALL*(0.6+1.4*k),k>0.6?'#ffd23c':k>0.3?'#ff6a1f':'#ff2b5a',0.3*k)}
    else if(trail==='pixel'){if(i%2===0){cx.globalAlpha=0.8*k;cx.fillStyle=i%6<2?'#3dff8a':i%6<4?'#19f0ff':'#ff3df0';const s=4+8*k;cx.fillRect(Math.round(x/6)*6-s/2,Math.round(y/6)*6-s/2,s,s)}}
    else if(trail==='rainbow'){glow(x,y,PH.BALL*(0.6+1.2*k),`hsl(${(i*9+t*120)%360},100%,60%)`,0.3*k)}
    else if(trail==='ghost'){if(i%5===0){cx.globalAlpha=0.25*k;cx.strokeStyle=S.g;cx.lineWidth=2;cx.beginPath();cx.arc(x,y,PH.BALL*(0.6+0.6*k),0,TAU);cx.stroke()}}
    else if(trail==='grid'){}}
  if(trail==='grid'){cx.globalAlpha=0.9;for(let w=0;w<2;w++){cx.strokeStyle=w?'#19f0ff':'#ff3df0';cx.lineWidth=w?2:5;cx.beginPath();for(let i=0;i<n;i++){const o=Math.sin(i*0.5+t*8)*6*(w?1:-1);cx.lineTo(tr[i*2]+o,tr[i*2+1]-o)}cx.stroke()}}
  cx.globalCompositeOperation='source-over';cx.globalAlpha=1}
function drawHole(L,st){
  const t=st.anim,gi=st.gi,G=GALAXIES[gi],wt=st.ball?st.ball.t:0;
  // winds
  for(const w of L.winds){{const wg=cx.createLinearGradient(w[0],0,w[0]+w[2],0);const d0=w[4]>0;wg.addColorStop(d0?0:1,'rgba(255,225,77,0.02)');wg.addColorStop(d0?1:0,'rgba(255,177,60,0.16)');cx.globalAlpha=1;cx.fillStyle=wg;cx.fillRect(w[0],w[1],w[2],w[3])}cx.globalAlpha=0.6;cx.strokeStyle='#ffe14d';cx.lineWidth=2;cx.setLineDash([10,8]);cx.strokeRect(w[0],w[1],w[2],w[3]);cx.setLineDash([]);
    const dir=Math.sign(w[4])||1,n=Math.floor(w[2]*w[3]/5200);cx.save();cx.beginPath();cx.rect(w[0],w[1],w[2],w[3]);cx.clip();cx.strokeStyle='#fff7b0';
    for(let i=0;i<n;i++){const R=(i*9301+49297)%233280/233280,y=w[1]+((i*0.618)%1)*w[3],len=26+R*30,sp=(Math.abs(w[4])/3)*(0.6+R*0.8),x=w[0]+(((R*w[2]+t*sp*dir)%w[2])+w[2])%w[2];
      cx.globalAlpha=0.35+R*0.4;cx.lineWidth=2;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x-dir*len,y+w[5]*0.04);cx.stroke()}
    cx.restore();cx.globalAlpha=0.85;cx.fillStyle='#ffe14d';cx.font='bold 22px Arial';cx.textAlign='center';cx.fillText(dir>0?'SOLAR WIND ››':'‹‹ SOLAR WIND',w[0]+w[2]/2,w[1]+22)}
  // nebulae
  for(const n of L.nebs){const g=cx.createRadialGradient(n[0],n[1],0,n[0],n[1],n[2]);g.addColorStop(0,'rgba(61,255,138,0.38)');g.addColorStop(0.7,'rgba(32,192,112,0.2)');g.addColorStop(1,'rgba(32,192,112,0)');
    cx.globalAlpha=1;cx.fillStyle=g;cx.beginPath();cx.arc(n[0],n[1],n[2],0,TAU);cx.fill();cx.strokeStyle='rgba(61,255,138,0.45)';cx.lineWidth=2;cx.setLineDash([6,10]);cx.lineDashOffset=-t*20;cx.beginPath();cx.arc(n[0],n[1],n[2]-4,0,TAU);cx.stroke();cx.setLineDash([]);
    for(let i=0;i<7;i++){const a=i*2.4+t*0.3,d=n[2]*(0.2+((i*0.37)%0.6)),bx=n[0]+Math.cos(a)*d,by=n[1]+Math.sin(a)*d-((t*14+i*20)%30);cx.globalAlpha=0.5;cx.strokeStyle='#9dffc4';cx.beginPath();cx.arc(bx,by,3+i%3*2,0,TAU);cx.stroke()}}
  cx.globalAlpha=1;
  // planets + gravity rings
  L.planets.forEach((p,i)=>{cx.strokeStyle=hexA(PCOL[(i+gi*2)%6][0],0.16);cx.lineWidth=2;cx.setLineDash([4,14]);
    for(let k=1;k<=2;k++){cx.lineDashOffset=(k%2?1:-1)*t*16*p[3];cx.beginPath();cx.arc(p[0],p[1],p[2]*(1+0.55*k)+12,0,TAU);cx.stroke()}cx.setLineDash([]);
    const s=planetSpr(p,i,gi);cx.drawImage(s,p[0]-s.width/2,p[1]-s.height/2)});
  // moons
  for(const m of L.moons){cx.strokeStyle='rgba(200,210,255,0.22)';cx.lineWidth=2;cx.setLineDash([3,9]);cx.beginPath();cx.arc(m[0],m[1],m[2],0,TAU);cx.stroke();cx.setLineDash([]);
    const q=phMoonPos(m,wt);glow(q[0],q[1],m[3]*2.2,'#c8d2ff',0.35);cx.globalAlpha=1;const g=cx.createRadialGradient(q[0]-m[3]*0.3,q[1]-m[3]*0.3,1,q[0],q[1],m[3]);g.addColorStop(0,'#fff');g.addColorStop(0.6,'#aab4d8');g.addColorStop(1,'#3a4068');
    cx.fillStyle=g;cx.beginPath();cx.arc(q[0],q[1],m[3],0,TAU);cx.fill();cx.fillStyle='rgba(40,40,80,0.5)';cx.beginPath();cx.arc(q[0]+m[3]*0.3,q[1]+m[3]*0.1,m[3]*0.25,0,TAU);cx.fill();
    const a=m[6]+m[5]*wt+Math.sign(m[5])*0.5;cx.strokeStyle='rgba(200,210,255,0.6)';cx.beginPath();cx.arc(m[0],m[1],m[2],a-Math.sign(m[5])*0.25,a,m[5]<0);cx.stroke()}
  // rocks
  L.rocks.forEach((r,i)=>{const q=phRockPos(r,wt);if(!r._p)r._p=rockPoly(r[2],r[0]*7+r[1]);cx.save();cx.translate(q[0],q[1]);cx.rotate(t*0.2*(i%2?1:-1)+i);
    cx.fillStyle='#2a1f3d';cx.strokeStyle=r[5]?'#ffb13c':'#c49aff';cx.lineWidth=2.5;cx.beginPath();for(let k=0;k<r._p.length;k+=2)cx.lineTo(r._p[k],r._p[k+1]);cx.closePath();cx.fill();cx.stroke();
    cx.globalAlpha=0.5;cx.beginPath();cx.arc(r[2]*0.25,-r[2]*0.2,r[2]*0.18,0,TAU);cx.stroke();cx.globalAlpha=1;cx.restore();
    if(r[5]){cx.strokeStyle='rgba(255,177,60,0.2)';cx.setLineDash([2,8]);cx.beginPath();cx.moveTo(r[0]-r[3],r[1]-r[4]);cx.lineTo(r[0]+r[3],r[1]+r[4]);cx.stroke();cx.setLineDash([])}});
  // bumpers
  L.bumpers.forEach((b,i)=>{const f=st.flash['b'+i]||0;cx.globalCompositeOperation='lighter';glow(b[0],b[1],b[2]*2.4,'#ff3df0',0.35+f*0.6);cx.globalCompositeOperation='source-over';cx.globalAlpha=1;
    cx.fillStyle=f>0?'#ffd6fb':'#3a0636';cx.beginPath();cx.arc(b[0],b[1],b[2]*(1+f*0.15),0,TAU);cx.fill();cx.strokeStyle='#ff3df0';cx.lineWidth=4;cx.stroke();
    cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.arc(b[0],b[1],b[2]*0.55,0,TAU);cx.stroke()});
  // wormholes
  L.worms.forEach((w,i)=>{const cols=[['#19f0ff','#ff9a1f'],['#b04dff','#3dff8a']][i%2];for(let e=0;e<2;e++){const x=w[e*2],y=w[e*2+1],c=cols[e];
    cx.globalCompositeOperation='lighter';glow(x,y,62,c,0.45);cx.globalCompositeOperation='source-over';cx.globalAlpha=1;cx.fillStyle='#02010a';cx.beginPath();cx.arc(x,y,22,0,TAU);cx.fill();
    cx.strokeStyle=c;for(let k=0;k<3;k++){cx.lineWidth=3-k*0.7;cx.beginPath();cx.arc(x,y,24+k*8,t*(2+k)*(e?-1:1)+k,t*(2+k)*(e?-1:1)+k+4);cx.stroke()}
    cx.fillStyle=c;cx.font='bold 15px Arial';cx.textAlign='center';cx.fillText(e?'OUT':'IN',x,y+5)}
    cx.strokeStyle=hexA(cols[0],0.12);cx.lineWidth=2;cx.setLineDash([2,12]);cx.beginPath();cx.moveTo(w[0],w[1]);cx.lineTo(w[2],w[3]);cx.stroke();cx.setLineDash([])});
  // walls
  for(const w of L.walls){cx.lineCap='round';cx.strokeStyle=hexA(G.c1,0.25);cx.lineWidth=16;cx.beginPath();cx.moveTo(w[0],w[1]);cx.lineTo(w[2],w[3]);cx.stroke();cx.strokeStyle=G.c1;cx.lineWidth=6;cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=2;cx.stroke();cx.lineCap='butt'}
  // dust
  L.dust.forEach((d,i)=>{if(st.got&&st.got[i])return;const b=Math.sin(t*3+i)*4;cx.globalCompositeOperation='lighter';glow(d[0],d[1]+b,22,'#ffd23c',0.5);cx.globalCompositeOperation='source-over';cx.globalAlpha=1;cx.fillStyle='#fff3b0';drawStar(cx,d[0],d[1]+b,10,t*2+i,4);cx.fill()});
  // tee
  cx.strokeStyle=hexA(G.c2,0.7);cx.lineWidth=3;cx.beginPath();for(let i=0;i<6;i++){const a=i*TAU/6+TAU/12;cx.lineTo(L.tee[0]+Math.cos(a)*26,L.tee[1]+Math.sin(a)*26)}cx.closePath();cx.stroke();
  // cup: black hole
  const [hx,hy]=L.cup;cx.globalCompositeOperation='lighter';glow(hx,hy,PH.CUP_PULL*1.1,'#ff3df0',0.16);glow(hx,hy,60,'#ff9a1f',0.4);cx.globalCompositeOperation='source-over';cx.globalAlpha=1;
  cx.strokeStyle='rgba(255,61,240,0.18)';cx.lineWidth=2;cx.setLineDash([3,10]);cx.lineDashOffset=t*30;cx.beginPath();cx.arc(hx,hy,PH.CUP_PULL,0,TAU);cx.stroke();cx.setLineDash([]);
  for(let k=0;k<5;k++){cx.strokeStyle=k%2?'#ff9a1f':'#ff3df0';cx.lineWidth=4-k*0.5;cx.globalAlpha=0.9-k*0.12;const r=26+k*7;cx.beginPath();cx.ellipse(hx,hy,r*1.25,r*0.72,-0.3,t*(3-k*0.4)+k,t*(3-k*0.4)+k+3.6);cx.stroke()}
  cx.globalAlpha=1;cx.fillStyle='#000';cx.beginPath();cx.arc(hx,hy,PH.CUP_R,0,TAU);cx.fill();cx.strokeStyle='#ffd6a8';cx.lineWidth=2;cx.stroke();
  // flag
  cx.strokeStyle='#fff';cx.lineWidth=3;cx.beginPath();cx.moveTo(hx+30,hy-8);cx.lineTo(hx+30,hy-86);cx.stroke();const wv=Math.sin(t*4)*4;cx.fillStyle=G.c2;cx.beginPath();cx.moveTo(hx+30,hy-86);cx.lineTo(hx+78,hy-74+wv);cx.lineTo(hx+30,hy-60);cx.closePath();cx.fill();
  cx.fillStyle='#fff';cx.font='bold 15px Arial';cx.textAlign='center';cx.fillText(st.flagTxt||'',hx+48,hy-69+wv/2)}
function drawAim(st){const a=st.aim,b=st.ball;if(!a||!a.on||a.pow<0.02)return;
  const ang=a.ang,pow=a.pow,G=GALAXIES[st.gi];
  // preview
  if(st.preview&&st.preview.length>3){const P=st.preview;cx.fillStyle='#fff';for(let i=0;i<P.length;i+=2){const k=1-i/P.length;cx.globalAlpha=0.25+0.7*k;cx.beginPath();cx.arc(P[i],P[i+1],2.2+2.4*k,0,TAU);cx.fill()}
    cx.globalAlpha=0.9;cx.strokeStyle=G.c1;cx.lineWidth=2;const ex=P[P.length-2],ey=P[P.length-1];cx.beginPath();cx.arc(ex,ey,9,0,TAU);cx.stroke()}
  cx.globalAlpha=1;
  // pull band
  const d=40+pow*150,ex=b.x-Math.cos(ang)*d,ey=b.y-Math.sin(ang)*d,col=pow<0.5?'#3dff8a':pow<0.8?'#ffd23c':'#ff3d6e';
  cx.strokeStyle=hexA(col,0.5);cx.lineWidth=5;cx.setLineDash([8,6]);cx.beginPath();cx.moveTo(b.x,b.y);cx.lineTo(ex,ey);cx.stroke();cx.setLineDash([]);
  cx.fillStyle=col;cx.beginPath();cx.arc(ex,ey,8,0,TAU);cx.fill();
  // launch arrow
  const ax=b.x+Math.cos(ang)*(34+pow*40),ay=b.y+Math.sin(ang)*(34+pow*40);cx.strokeStyle=col;cx.lineWidth=5;cx.beginPath();cx.moveTo(b.x+Math.cos(ang)*22,b.y+Math.sin(ang)*22);cx.lineTo(ax,ay);cx.stroke();
  cx.fillStyle=col;cx.beginPath();cx.moveTo(ax+Math.cos(ang)*14,ay+Math.sin(ang)*14);cx.lineTo(ax+Math.cos(ang+2.4)*12,ay+Math.sin(ang+2.4)*12);cx.lineTo(ax+Math.cos(ang-2.4)*12,ay+Math.sin(ang-2.4)*12);cx.closePath();cx.fill();
  // power ring
  cx.strokeStyle='rgba(255,255,255,0.18)';cx.lineWidth=6;cx.beginPath();cx.arc(b.x,b.y,30,-Math.PI/2,TAU-Math.PI/2);cx.stroke();cx.strokeStyle=col;cx.beginPath();cx.arc(b.x,b.y,30,-Math.PI/2,-Math.PI/2+TAU*pow);cx.stroke();
  cx.fillStyle='#fff';cx.font='bold 20px Arial';cx.textAlign='center';cx.fillText(Math.round(pow*100)+'%',b.x,b.y+(b.y>PH.H-120?-48:58))}
function drawFx(st,dt){const P=st.parts;cx.globalCompositeOperation='lighter';
  for(let i=P.length-1;i>=0;i--){const p=P[i];p.life-=dt;if(p.life<=0){P.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=1-1.8*dt;p.vy*=1-1.8*dt;
    const k=p.life/p.max;if(p.ring){cx.globalAlpha=k;cx.strokeStyle=p.c;cx.lineWidth=3*k+1;cx.beginPath();cx.arc(p.x,p.y,p.size*(1-k)+4,0,TAU);cx.stroke()}else glow(p.x,p.y,p.size*(0.4+k),p.c,k)}
  cx.globalCompositeOperation='source-over';cx.globalAlpha=1;
  for(let i=st.floats.length-1;i>=0;i--){const f=st.floats[i];f.life-=dt;if(f.life<=0){st.floats.splice(i,1);continue}f.y-=40*dt;cx.globalAlpha=Math.min(1,f.life*2);
    cx.font=`bold ${f.size||26}px Arial`;cx.textAlign='center';cx.lineWidth=5;cx.strokeStyle='rgba(0,0,0,0.6)';cx.strokeText(f.txt,f.x,f.y);cx.fillStyle=f.c||'#fff';cx.fillText(f.txt,f.x,f.y)}
  cx.globalAlpha=1}
function burst(st,x,y,c,n,sp,size,life){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=sp*(0.3+Math.random()*0.7);st.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:life||0.6,max:life||0.6,c,size:size||10})}}
function ringFx(st,x,y,c,size,life){st.parts.push({x,y,vx:0,vy:0,life:life||0.5,max:life||0.5,c,size,ring:true})}
function render(st,dt){
  cx.setTransform(1,0,0,1,0,0);const key=st.gi+'_'+cv.width+'_'+cv.height;if(bgKey!==key){bgCache=buildBg(st.gi);bgKey=key}cx.drawImage(bgCache,0,0);
  // twinkles
  cx.setTransform(V.dpr,0,0,V.dpr,0,0);const t=st.anim;cx.fillStyle='#fff';for(let i=0;i<40;i++){const x=(i*977)%V.w,y=(i*571)%V.h,a=0.5+0.5*Math.sin(t*(1+i%5)+i);cx.globalAlpha=a*0.8;cx.fillRect(x,y,1.6,1.6)}cx.globalAlpha=1;
  if(!st.L)return;
  const sh=st.shake>0?st.shake:0,sx=(Math.random()-0.5)*sh,sy=(Math.random()-0.5)*sh;
  cx.setTransform(V.dpr*V.s,0,0,V.dpr*V.s,V.dpr*(V.ox+sx),V.dpr*(V.oy+sy));
  cx.save();cx.beginPath();cx.rect(0,0,PH.W,PH.H);cx.clip();
  drawHole(st.L,st);
  if(st.ball&&!st.hideBall){if(!st.ball.rest)drawTrail(st.trail,save.trail,save.skin,t);else if(st.trail.length)drawTrail(st.trail,save.trail,save.skin,t);
    const sc=st.sinkAnim!=null?Math.max(0,1-st.sinkAnim*1.6):1;if(sc>0)drawBall(st.ball.x,st.ball.y,save.skin,t,sc);
    if(st.ball.rest&&!st.ball.sunk&&st.canAim&&!(st.aim&&st.aim.on)){cx.strokeStyle='rgba(255,255,255,'+(0.35+0.3*Math.sin(t*5))+')';cx.lineWidth=2;cx.beginPath();cx.arc(st.ball.x,st.ball.y,PH.BALL+10+Math.sin(t*5)*3,0,TAU);cx.stroke()}}
  drawAim(st);drawFx(st,dt);
  if(st.tutHand){const h=st.tutHand,k=(t%2.2)/2.2,b=st.ball;const px=b.x+Math.cos(h)*(-20-110*Math.min(1,k*1.5)),py=b.y+Math.sin(h)*(-20-110*Math.min(1,k*1.5));
    cx.globalAlpha=k<0.75?1:Math.max(0,(1-k)*4);cx.font='46px Arial';cx.textAlign='center';cx.fillText('👆',px,py+20);cx.globalAlpha=1}
  cx.restore()}

/* ---------- RUN ads wrapper with safe fallbacks ---------- */
const Ads={busy:false,
  host(){try{return !!(window.CGAds&&CGAds.available&&CGAds.isRunHost&&CGAds.isRunHost())}catch(e){return false}},
  preview(kind,name,ms){if(QS.get('noads')==='1')return Promise.resolve(true);
    return new Promise(res=>{const o=document.getElementById('adov');document.getElementById('adkind').textContent=kind;document.getElementById('adname').textContent=name;
      const bar=document.getElementById('adbar');o.classList.add('on');const t0=performance.now();
      const f=()=>{const k=(performance.now()-t0)/ms;bar.style.width=Math.min(100,k*100)+'%';if(k<1)requestAnimationFrame(f);else{o.classList.remove('on');res(true)}};f()})},
  async rewarded(id,name){if(this.busy)return false;this.busy=true;Snd.duck(true);let ok=false;
    try{if(this.host()){ok=await CGAds.showRewarded({adDisplayId:id,adDisplayName:name});if(!ok)UI.toast('No ad ready right now. Try again in a moment.')}
      else ok=await this.preview('REWARDED AD PREVIEW',name,2000)}catch(e){ok=false}
    Snd.duck(false);this.busy=false;try{CGAnalytics.recordCustomEvent('rewarded_'+id,{ok:!!ok})}catch(e){}return !!ok},
  async interstitial(id,name){if(this.busy)return;this.busy=true;Snd.duck(true);
    try{if(this.host())await CGAds.showInterstitial({adDisplayId:id,adDisplayName:name});else await this.preview('AD BREAK PREVIEW',name,1500)}catch(e){}
    Snd.duck(false);this.busy=false}};

/* ---------- game state ---------- */
const st={gi:0,L:null,idx:0,daily:false,ball:null,strokes:0,hist:[],got:{},dustGot:0,parts:[],floats:[],trail:[],shake:0,anim:0,
  aim:{on:false},preview:null,bonusPrev:false,rewinds:0,canAim:false,mode:'menu',paused:false,flash:{},flagTxt:'',sinkAnim:null,acc:0,ff:false,inNeb:false,tutHand:null,kb:null,prevKey:''};
const TIPS={
  0:['Pull back anywhere on the screen, aim, then let go to launch your comet.','Sink it in the black hole. Fewer shots means more stars!'],
  1:['Planets pull your comet toward them. Watch the dotted preview line bend.'],
  2:['Pink bumpers kick your comet away hard. Use them for bank shots!'],
  10:['Asteroids are solid rocks. Bounce off them like mini-golf walls.'],
  11:['Wormholes! Fly into IN and you pop out of OUT at the same speed.'],
  13:['Orange-edged asteroids drift back and forth while your comet flies.'],
  20:['Moons orbit while your comet is moving, and they stop when it stops. Time your shot with the preview!'],
  21:['Solar wind pushes your comet in the arrow direction while it is inside.'],
  30:['Green nebulae are sticky. They slow your comet way down.']};
function cloneHole(H){return JSON.parse(JSON.stringify(H))}
function scopeNow(){return st.bonusPrev?{t:2.8,b:3}:SCOPE[save.scope]}
function startHole(idx,dailyL){
  st.daily=!!dailyL;st.idx=idx;if(dailyL)st.L0=dailyL;st.gi=dailyL?(dailyL.gi||0):Math.floor(idx/10);st.L=cloneHole(dailyL||HOLES[idx]);
  st.ball=phNewBall(st.L);st.strokes=0;st.hist=[];st.got={};st.dustGot=0;st.parts=[];st.floats=[];st.trail=[];st.shake=0;st.aim={on:false};st.preview=null;
  st.bonusPrev=false;st.rewinds=0;st.canAim=true;st.mode='play';st.paused=false;st.flash={};st.sinkAnim=null;st.acc=0;st.ff=false;st.inNeb=false;st.kb=null;st.hideBall=false;
  st.flagTxt=dailyL?'DAILY':String(idx%10+1);st.tutHand=null;
  Snd.play(dailyL?'daily':'g'+st.gi);UI.showHud();UI.hud();
  const tips=!dailyL&&TIPS[idx];if(tips&&!save.tut.seen[idx]){UI.tip(tips[0]);if(idx===0)st.tutHand=-Math.PI/2}
  burst(st,st.ball.x,st.ball.y,GALAXIES[st.gi].c1,24,260,12,0.7);ringFx(st,st.ball.x,st.ball.y,'#fff',60,0.6)}
function par(){return st.L.par}
function starsFor(n){return n<=par()?3:n===par()+1?2:1}
function setAim(ang,pow){st.aim.ang=ang;st.aim.pow=clamp(pow,0,1);const key=ang.toFixed(3)+'_'+st.aim.pow.toFixed(3);
  if(key!==st.prevKey){st.prevKey=key;const sc=scopeNow(),path=[st.ball.x,st.ball.y];phSimShot(st.L,st.ball,ang,st.aim.pow,path,4,sc.b,sc.t);st.preview=path;
    const p5=Math.round(st.aim.pow*20);if(p5!==st.aim.p5){st.aim.p5=p5;Snd.aim(st.aim.pow)}}}
function shoot(){const a=st.aim;if(!st.canAim||a.pow<0.04){st.aim={on:false};st.preview=null;return}
  st.hist.push({ball:Object.assign({},st.ball),strokes:st.strokes,got:Object.assign({},st.got),dustGot:st.dustGot});
  st.strokes++;save.stats.shots++;phLaunch(st.ball,a.ang,a.pow);st.canAim=false;st.mode='fly';st.trail=[];st.ff=false;
  Snd.launch(a.pow);vib(12);burst(st,st.ball.x,st.ball.y,'#fff',10,200*a.pow+80,8,0.4);st.shake=Math.max(st.shake,3*a.pow);
  st.aim={on:false};st.preview=null;st.tutHand=null;
  if(st.idx===0&&!st.daily&&!save.tut.seen[0]){save.tut.seen[0]=1;persistSoon();setTimeout(()=>UI.tip(TIPS[0][1]),600)}
  else if(!st.daily&&TIPS[st.idx]&&!save.tut.seen[st.idx]){save.tut.seen[st.idx]=1;persistSoon()}
  if(st.strokes===1&&st.idx===1&&!save.tut.seen.ff){save.tut.seen.ff=1;setTimeout(()=>UI.toast('Tip: tap during a long flight to fast-forward'),1200)}
  UI.hud()}
function physEv(kind,x,y,m){const G=GALAXIES[st.gi];
  if(kind==='planet'){Snd.planet(m);burst(st,x,y,G.c2,Math.min(14,4+m/80),m*0.3,9,0.45);st.shake=Math.max(st.shake,Math.min(6,m/200))}
  else if(kind==='rock'||kind==='moon'){Snd.rock(m);burst(st,x,y,'#c49aff',Math.min(12,4+m/90),m*0.35,8,0.4);st.shake=Math.max(st.shake,Math.min(5,m/220))}
  else if(kind==='wall'){Snd.wall(m);burst(st,x,y,G.c1,Math.min(10,3+m/100),m*0.3,7,0.35)}
  else if(kind==='bump'){Snd.bump();vib(18);const L=st.L;L.bumpers.forEach((b,i)=>{if(Math.hypot(b[0]-st.ball.x,b[1]-st.ball.y)<b[2]+PH.BALL+8)st.flash['b'+i]=1});
    burst(st,x,y,'#ff3df0',16,420,10,0.5);ringFx(st,x,y,'#ff3df0',50,0.4);st.shake=Math.max(st.shake,7)}
  else if(kind==='warp'){Snd.warp();ringFx(st,x,y,'#19f0ff',70,0.5);burst(st,x,y,'#19f0ff',18,300,10,0.5);st.trail=[]}
  else if(kind==='warpout'){ringFx(st,x,y,'#ff9a1f',70,0.5);burst(st,x,y,'#ff9a1f',18,300,10,0.5)}}
function update(dt){st.anim+=dt;if(st.shake>0)st.shake=Math.max(0,st.shake-dt*24);
  for(const k in st.flash){st.flash[k]-=dt*4;if(st.flash[k]<=0)delete st.flash[k]}
  if(!st.L||st.paused||st.mode==='menu')return;
  const b=st.ball;
  if(st.mode==='fly'){st.acc+=Math.min(dt,0.05)*(st.ff?3:1);let n=0;
    while(st.acc>=PH.DT&&n<60){st.acc-=PH.DT;n++;phStep(st.L,b,physEv);
      st.L.dust.forEach((d,i)=>{if(!st.got[i]&&Math.hypot(d[0]-b.x,d[1]-b.y)<30){st.got[i]=1;st.dustGot++;Snd.dust();burst(st,d[0],d[1],'#ffd23c',12,220,8,0.5);st.floats.push({x:d[0],y:d[1]-16,txt:'+2 ✦',c:'#ffd23c',life:0.9,size:24})}});
      let inN=false;for(const q of st.L.nebs)if(Math.hypot(b.x-q[0],b.y-q[1])<q[2]){inN=true;break}
      if(inN&&!st.inNeb){Snd.neb();burst(st,b.x,b.y,'#3dff8a',10,120,10,0.6)}st.inNeb=inN;
      if(b.sunk||b.rest)break}
    if(n){st.trail.push(b.x,b.y);if(st.trail.length>80)st.trail.splice(0,2)}
    if(b.sunk){st.mode='sink';st.sinkAnim=0;onSink()}
    else if(b.rest){st.acc=0;Snd.rest();if(st.strokes>=par()+MAX_EXTRA){st.mode='fail';Snd.fail();vib(40);setTimeout(()=>UI.fail(),500)}else{st.mode='play';st.canAim=true}UI.hud()}}
  else if(st.trail.length&&st.mode==='play'){st.trail.splice(0,2)}
  if(st.mode==='sink'){st.sinkAnim+=dt;const a=st.anim*14;b.x=st.L.cup[0]+Math.cos(a)*Math.max(0,16-st.sinkAnim*30);b.y=st.L.cup[1]+Math.sin(a)*Math.max(0,16-st.sinkAnim*30)}
}
function onSink(){const s=starsFor(st.strokes),c=st.L.cup;Snd.sink();vib([20,40,30]);st.shake=10;
  burst(st,c[0],c[1],'#ff3df0',40,520,14,0.9);burst(st,c[0],c[1],'#ffd23c',30,380,12,0.9);ringFx(st,c[0],c[1],'#fff',120,0.7);ringFx(st,c[0],c[1],'#ff9a1f',180,0.9);
  const label=st.strokes===1?'HOLE IN ONE!':st.strokes<=par()-1?'BIRDIE!':st.strokes===par()?'PAR!':st.strokes===par()+1?'BOGEY':'SUNK!';
  st.floats.push({x:c[0],y:c[1]+90>PH.H-60?c[1]-60:c[1]+90,txt:label,c:'#fff',life:1.6,size:44});
  for(let i=0;i<s;i++)setTimeout(()=>Snd.star(i),500+i*180);
  UI.hud();setTimeout(()=>finishHole(s),1400)}
function finishHole(stars){st.mode='result';const r={stars,strokes:st.strokes,par:par(),dust:0,newStars:0,ace:st.strokes===1,daily:st.daily,idx:st.idx};
  const pick=st.dustGot*2;
  if(st.daily){const d0=dayNum();if(save.daily.day!==d0){save.daily.stars=0;save.daily.won=false}const d=d0,first=save.daily.day!==d||!save.daily.won;
    if(first){r.dust=30+10*stars+pick;if(save.daily.lastWin===d-1)save.daily.streak++;else if(save.daily.lastWin!==d)save.daily.streak=1;save.daily.lastWin=d}else r.dust=pick;
    save.daily.day=d;save.daily.won=true;save.daily.stars=Math.max(save.daily.stars|0,stars);save.daily.best=save.daily.best&&save.daily.bestDay===d?Math.min(save.daily.best,st.strokes):st.strokes;save.daily.bestDay=d}
  else{const old=save.stars[st.idx]|0;r.newStars=Math.max(0,stars-old);save.stars[st.idx]=Math.max(old,stars);
    save.best[st.idx]=save.best[st.idx]?Math.min(save.best[st.idx],st.strokes):st.strokes;
    r.dust=(old?2:5)+(old?0:5*stars)+10*r.newStars+pick;const wasOpen=save.open;save.open=Math.max(save.open,Math.min(40,st.idx+2));
    r.unlockGal=(st.idx%10===9&&st.idx<39&&wasOpen<=st.idx+1);if(old===0){let all=true;for(let i=0;i<40;i++)if(!save.stars[i])all=false;if(all)r.champion=true}}
  if(r.ace){save.stats.aces++;r.dust+=15}
  save.dust+=r.dust;save.stats.dustEarned+=r.dust;save.stats.holes++;persist();
  st.lastResult=r;try{CGAnalytics.recordCustomEvent('hole_complete',{hole:st.daily?'daily':st.idx+1,strokes:st.strokes,stars})}catch(e){}
  UI.result(r)}
function rewind(){const h=st.hist.pop();if(!h)return;st.ball=Object.assign({},h.ball);st.strokes=h.strokes;st.got=h.got;st.dustGot=h.dustGot;st.trail=[];st.rewinds++;
  st.mode='play';st.canAim=true;st.sinkAnim=null;ringFx(st,st.ball.x,st.ball.y,'#19f0ff',80,0.6);burst(st,st.ball.x,st.ball.y,'#19f0ff',20,240,10,0.6);Snd.warp();UI.hud()}
/* ---------- input ---------- */
const ptr={id:null,sx:0,sy:0};
function aimFromPtr(x,y){const dx=ptr.sx-x,dy=ptr.sy-y,len=Math.hypot(dx,dy),max=Math.max(150,Math.min(V.w,V.h)*0.36);
  if(len<6){st.aim.pow=0;st.preview=null;st.prevKey='';return}setAim(Math.atan2(dy,dx),len/max)}
cv.addEventListener('pointerdown',e=>{Snd.resume();if(st.paused||!st.L||st.mode==='menu')return;
  if(st.mode==='fly'){st.ff=true;return}
  if(!st.canAim||ptr.id!==null)return;ptr.id=e.pointerId;ptr.sx=e.clientX;ptr.sy=e.clientY;st.aim={on:true,pow:0,ang:-Math.PI/2};st.kb=null;st.tutHand=null;UI.tipHide();try{cv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
cv.addEventListener('pointermove',e=>{if(e.pointerId!==ptr.id||!st.aim.on)return;aimFromPtr(e.clientX,e.clientY);e.preventDefault()});
const endPtr=e=>{if(e.pointerId!==ptr.id)return;ptr.id=null;if(st.mode==='fly'){st.ff=false;return}if(st.aim.on){if(e.type==='pointerup')shoot();else{st.aim={on:false};st.preview=null}}};
cv.addEventListener('pointerup',endPtr);cv.addEventListener('pointercancel',endPtr);
window.addEventListener('pointerup',e=>{if(st.mode==='fly')st.ff=false});
window.addEventListener('keydown',e=>{Snd.resume();const k=e.key;
  if(k==='Escape'||k==='p'||k==='P'){if(st.L&&st.mode!=='menu'&&st.mode!=='result'){UI.togglePause()}return}
  if(!st.L||st.paused||st.mode==='menu'||st.mode==='result')return;
  if(st.mode==='fly'&&(k===' '||k==='Enter')){st.ff=true;return}
  if(!st.canAim)return;
  if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','a','d','w','s',' ','Enter'].includes(k)){e.preventDefault();
    if(!st.kb){st.kb={ang:st.aim.ang!=null?st.aim.ang:Math.atan2(st.L.cup[1]-st.ball.y,st.L.cup[0]-st.ball.x),pow:0.5}}
    const fine=e.shiftKey?0.25:1;
    if(k==='ArrowLeft'||k==='a')st.kb.ang-=0.035*fine;if(k==='ArrowRight'||k==='d')st.kb.ang+=0.035*fine;
    if(k==='ArrowUp'||k==='w')st.kb.pow=clamp(st.kb.pow+0.025*fine,0.04,1);if(k==='ArrowDown'||k==='s')st.kb.pow=clamp(st.kb.pow-0.025*fine,0.04,1);
    st.aim.on=true;st.tutHand=null;UI.tipHide();setAim(st.kb.ang,st.kb.pow);
    if(k===' '||k==='Enter'){shoot();st.kb=null}}});
window.addEventListener('keyup',e=>{if((e.key===' '||e.key==='Enter')&&st.mode==='fly')st.ff=false});
/* ---------- daily hole: built from the date, solved in small slices so the page never freezes ---------- */
function mirrorHole(H){const L=cloneHole(H),W=PH.W,mx=a=>{a[0]=W-a[0]};mx(L.tee);mx(L.cup);
  for(const k of ['planets','rocks','bumpers','nebs','dust'])L[k].forEach(mx);L.rocks.forEach(r=>{r[3]=-r[3]});
  L.moons.forEach(m=>{m[0]=W-m[0];m[5]=-m[5];m[6]=Math.PI-m[6]});L.worms.forEach(w=>{w[0]=W-w[0];w[2]=W-w[2]});
  L.winds.forEach(w=>{w[0]=W-w[0]-w[2];w[4]=-w[4]});L.walls.forEach(w=>{w[0]=W-w[0];w[2]=W-w[2]});return L}
function buildDaily(onDone,onProg){const d=dayNum();
  if(save.daily.cache&&save.daily.cache.day===d){onDone(save.daily.cache.L);return}
  let k=0,it=null,L=null;const sp=dailySpec(d);
  const step=()=>{const t0=performance.now();
    while(performance.now()-t0<12){
      if(!it){if(k>=5){const F=mirrorHole(HOLES[(d*7)%40]);F.gi=(d%4);F.name='Mirror '+HOLES[(d*7)%40].name;fin(F);return}
        L=genHole(d*10+k,sp);k++;it=phSolveIter(L,{angN:96,powN:11,beam:4,maxDepth:3})}
      const r=it.next();if(r.done){it=null;const v=r.value;if(v.strokes){L.par=Math.min(5,v.strokes+1+(v.strokes===1&&v.hits<8?1:0));L.gi=d%4;L.name='Daily '+dayLabel(d);fin(L);return}}}
    if(onProg)onProg(k);setTimeout(step,0)};
  const fin=L=>{save.daily.cache={day:d,L};persist();onDone(L)};step()}

/* ---------- UI: HTML screens + HUD ---------- */
const $=id=>document.getElementById(id);
const UI=(()=>{
  let mapGal=0,shopTab='up',cur=null,toastT=0;
  const scr=['s-title','s-map','s-shop','s-daily','s-settings','s-how','s-pause','s-result','s-fail','s-confirm'];
  function show(id){for(const s of scr)$(s).classList.toggle('on',s===id);cur=id}
  function hideAll(){for(const s of scr)$(s).classList.remove('on');cur=null}
  const star=(n,of)=>{let h='';for(let i=0;i<(of||3);i++)h+=`<span class="st ${i<n?'on':''}">★</span>`;return h};
  const credit='<div class="credit">Made by Retrogamingdad</div>';
  const logo='<h1>COMET<span class="m"> GOLF</span></h1>';
  function bind(root){root.querySelectorAll('[data-a]').forEach(b=>b.onclick=e=>{e.stopPropagation();Snd.resume();Snd.click();act(b.dataset.a,b.dataset.v)})}
  function set(id,html){$(id).innerHTML=html;bind($(id))}
  function title(){st.mode='menu';st.L=null;hideHud();Snd.play('title');
    set('s-title',`<div class="panel">${logo}<div class="sub">ONE-TOUCH SPACE MINI-GOLF</div>
      <div class="ball-ico"></div>
      <button class="btn" data-a="map">PLAY</button>
      <button class="btn gold" data-a="daily">DAILY HOLE<small>${save.daily.day===dayNum()&&save.daily.won?'Done today '+star(save.daily.stars):'New hole every day · bonus stardust'}</small></button>
      <div class="row"><button class="btn pink" data-a="shop">SHOP</button><button class="btn green" data-a="settings">SETTINGS</button></div>
      <button class="btn dimb" data-a="how">HOW TO PLAY</button>
      <p class="tot"><span class="stc">★ ${allStars()}/120</span> &nbsp; <span class="dust">✦ ${fmt(save.dust)}</span></p>${credit}<div class="tiny">v${VERSION}</div></div>`);show('s-title')}
  function map(g){if(g!=null)mapGal=g;else{mapGal=Math.min(3,Math.floor((Math.min(save.open,40)-1)/10))}
    st.mode='menu';st.L=null;hideHud();if(Snd.track!=='title')Snd.play('title');const G=GALAXIES[mapGal];
    let tabs='';for(let i=0;i<4;i++)tabs+=`<button class="wtab ${i===mapGal?'on':''} ${galaxyOpen(i)?'':'lock'}" data-a="gal" data-v="${i}" style="--c:${GALAXIES[i].c1}">${galaxyOpen(i)?'':'🔒 '}${i+1}</button>`;
    let cells='';for(let h=0;h<10;h++){const i=mapGal*10+h,open=save.open>i,H=HOLES[i],s=save.stars[i]|0;
      cells+=`<button class="lvl ${open?'':'lock'} ${h===9?'fin':''}" data-a="${open?'hole':'locked'}" data-v="${i}">${open?h+1:'🔒'}<small>${open?star(s):''}</small><i>PAR ${H.par}</i></button>`}
    set('s-map',`<div class="panel"><h2 style="--c:${G.c1}">${G.name.toUpperCase()}</h2><div class="sub">${G.sub.toUpperCase()} · <span class="nw">★ ${totalStars(mapGal)}/30</span></div>
      <div class="wtabs">${tabs}</div>${galaxyOpen(mapGal)?`<div class="lvls">${cells}</div>`:`<p class="lockmsg">🔒 Finish hole 10 of ${GALAXIES[mapGal-1].name} to open this galaxy.</p>`}
      <p><span class="dust">✦ ${fmt(save.dust)}</span></p><div class="row"><button class="btn dimb" data-a="title">BACK</button><button class="btn pink" data-a="shop">SHOP</button></div>${credit}</div>`);show('s-map')}
  function shop(tab){if(tab)shopTab=tab;let body='';
    if(shopTab==='up'){const lv=save.scope;body+=`<div class="shopi"><div class="sw sc">◎</div><div class="t"><b>Preview Scope</b><div><small>Now: ${SCOPE[lv].label} (${SCOPE[lv].t}s)${lv<3?' → Next: '+SCOPE[lv+1].label:''}</small></div><div class="pips">${'●'.repeat(lv)}${'○'.repeat(3-lv)}</div></div>
      ${lv<3?`<button class="btn gold ${save.dust>=SCOPE_COST[lv]?'':'dim'}" data-a="buyscope">✦ ${SCOPE_COST[lv]}</button>`:'<button class="btn dim">MAX</button>'}</div>
      <p class="tiny">The dotted line shows where your comet goes until it first bounces. Upgrades show more of the path.</p>`}
    else{const list=shopTab==='skins'?SKINS:TRAILS,own=shopTab==='skins'?save.skins:save.trails,eq=shopTab==='skins'?save.skin:save.trail;
      for(const it of list){const o=own.includes(it.id);body+=`<div class="shopi"><canvas class="sw" width="56" height="56" data-k="${shopTab}" data-id="${it.id}"></canvas><div class="t"><b>${it.name}</b><div><small>${it.cost?'✦ '+it.cost:'Free'}</small></div></div>
        ${eq===it.id?'<button class="btn green dim">EQUIPPED</button>':o?`<button class="btn green" data-a="equip" data-v="${it.id}">EQUIP</button>`:`<button class="btn gold ${save.dust>=it.cost?'':'dim'}" data-a="buy" data-v="${it.id}">✦ ${it.cost}</button>`}</div>`}}
    set('s-shop',`<div class="panel"><h2 class="pinkh">SHOP</h2><p><span class="dust">✦ ${fmt(save.dust)} stardust</span></p>
      <div class="wtabs"><button class="wtab ${shopTab==='up'?'on':''}" data-a="stab" data-v="up">UPGRADES</button><button class="wtab ${shopTab==='skins'?'on':''}" data-a="stab" data-v="skins">BALLS</button><button class="wtab ${shopTab==='trails'?'on':''}" data-a="stab" data-v="trails">TRAILS</button></div>
      <div class="shopl">${body}</div><button class="btn dimb" data-a="${st.fromPause?'resume':'back'}">BACK</button></div>`);
    $('s-shop').querySelectorAll('canvas.sw').forEach(drawSwatch);show('s-shop')}
  function drawSwatch(c){const g=c.getContext('2d'),k=c.dataset.k,id=c.dataset.id;g.clearRect(0,0,56,56);const sv=cx;
    // reuse game drawing on a tiny canvas
    const ctxBk=window.__cx;g.save();
    const S=k==='skins'?SKINS.find(s=>s.id===id):SKINS.find(s=>s.id===save.skin)||SKINS[0];
    if(k==='skins'){g.translate(28,28);const fake={g};drawBallOn(g,0,0,S)}else{g.translate(0,0);drawTrailSwatch(g,id,S)}g.restore()}
  function drawBallOn(g,x,y,S){const gr=g.createRadialGradient(x,y,0,x,y,24);gr.addColorStop(0,S.g);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(-28,-28,56,56);
    const r=11;if(S.shape==='pixel'){g.fillStyle=S.g;g.fillRect(-r,-r,r*2,r*2);g.fillStyle=S.c;g.fillRect(-r*0.6,-r*0.6,r*1.2,r*1.2);return}
    if(S.shape==='star'){g.fillStyle=S.c;drawStar(g,0,0,r*1.3,0,5);g.fill();g.strokeStyle=S.g;g.lineWidth=2;g.stroke();return}
    if(S.shape==='crystal'){g.fillStyle=S.c;g.beginPath();for(let i=0;i<6;i++){const a=i*TAU/6;g.lineTo(Math.cos(a)*r*1.1,Math.sin(a)*r*1.1)}g.closePath();g.fill();g.strokeStyle=S.g;g.lineWidth=2;g.stroke();return}
    const b=g.createRadialGradient(-4,-4,1,0,0,r);b.addColorStop(0,'#fff');b.addColorStop(0.5,S.c);b.addColorStop(1,S.g);g.fillStyle=b;g.beginPath();g.arc(0,0,r,0,TAU);g.fill();
    if(S.shape==='ring'){g.strokeStyle=S.g;g.lineWidth=2;g.beginPath();g.ellipse(0,0,r*1.8,r*0.5,-0.4,0,TAU);g.stroke()}}
  function drawTrailSwatch(g,id,S){const cols={tail:[S.g],spark:['#fff',S.g],flame:['#ff2b5a','#ff6a1f','#ffd23c'],pixel:['#3dff8a','#19f0ff','#ff3df0'],rainbow:['#ff3d3d','#ffd23c','#3dff8a','#19f0ff','#b04dff'],ghost:[S.g],grid:['#ff3df0','#19f0ff']}[id];
    for(let i=0;i<7;i++){const x=6+i*6.5,y=40-i*3.5,c=cols[i%cols.length];g.globalAlpha=0.3+i*0.1;g.fillStyle=c;g.strokeStyle=c;
      if(id==='pixel')g.fillRect(x-3,y-3,6,6);else if(id==='ghost'){g.lineWidth=1.5;g.beginPath();g.arc(x,y,3+i*0.4,0,TAU);g.stroke()}else if(id==='spark'){drawStar(g,x,y,2+i*0.5,i,4);g.fill()}else{g.beginPath();g.arc(x,y,2+i*0.6,0,TAU);g.fill()}}
    g.globalAlpha=1;drawBallOn2(g,48,14,S)}
  function drawBallOn2(g,x,y,S){g.fillStyle=S.c;g.beginPath();g.arc(x,y,6,0,TAU);g.fill();g.strokeStyle=S.g;g.lineWidth=2;g.stroke()}
  function daily(){const d=dayNum(),done=save.daily.day===d&&save.daily.won;
    set('s-daily',`<div class="panel"><h2 class="goldh">DAILY HOLE</h2><div class="sub">${dayLabel(d).toUpperCase()} · SAME HOLE FOR EVERYONE TODAY</div>
      <p>${done?`Today: ${star(save.daily.stars)} · best ${save.daily.best} shots`:'Sink today\'s hole for <b class="dust">30 + 10 per star</b> bonus stardust.'}</p>
      <p>Daily streak: <b>${save.daily.lastWin>=d-1?save.daily.streak:0}</b> 🔥</p>
      <p id="dstat" class="tiny"></p><button class="btn gold" data-a="playdaily" id="dplay">${done?'PLAY AGAIN':'PLAY TODAY\'S HOLE'}</button><button class="btn dimb" data-a="title">BACK</button>${credit}</div>`);show('s-daily')}
  function settings(){const t=(k,l)=>`<div class="tog" data-a="tog" data-v="${k}"><span>${l}</span><span class="v ${save.set[k]?'':'off'}">${save.set[k]?'ON':'OFF'}</span></div>`;
    set('s-settings',`<div class="panel"><h2>SETTINGS</h2>${t('music','Music')}${t('sfx','Sound effects')}${t('vib','Vibration')}
      <button class="btn" data-a="replaytips">REPLAY TUTORIAL TIPS</button><button class="btn pink" data-a="reset">RESET PROGRESS</button>
      <button class="btn dimb" data-a="${st.fromPause?'resume':'back'}">BACK</button>${credit}<div class="tiny">Comet Golf v${VERSION} · Retro Gaming Dad</div></div>`);show('s-settings')}
  function how(){set('s-how',`<div class="panel"><h2>HOW TO PLAY</h2><ol class="howto">
      <li><b>Pull back</b> anywhere on the screen, aim, and <b>let go</b> to launch. Pull further for more power.</li>
      <li>The <b>dotted line</b> shows your path to the first bounce. Shop upgrades show more.</li>
      <li><b>Planets</b> bend your path with gravity. The <b>black hole</b> is the cup and pulls you in when you get close.</li>
      <li><b>Par</b> or better = ★★★. One over = ★★. Any finish = ★. You get par + ${MAX_EXTRA} shots.</li>
      <li>Bumpers kick, asteroids bounce, wormholes teleport, moons orbit, solar wind pushes, nebulae are sticky.</li>
      <li>Collect <b class="dust">✦ stardust</b> for new balls, trails and preview upgrades.</li>
      <li>Tap during a long flight to fast-forward. Desktop: arrow keys aim, Shift for fine aim, Space shoots, Esc pauses.</li></ol>
      <button class="btn" data-a="back">GOT IT</button>${credit}</div>`);show('s-how')}
  function pause(){st.paused=true;st.fromPause=true;st.aim={on:false};st.preview=null;
    set('s-pause',`<div class="panel"><h2>PAUSED</h2><p>${st.daily?'Daily hole':GALAXIES[st.gi].name+' · Hole '+(st.idx%10+1)}</p>
      <button class="btn green" data-a="resume">RESUME</button><button class="btn" data-a="restart">RESTART HOLE</button><button class="btn pink" data-a="settings">SETTINGS</button>
      <button class="btn dimb" data-a="${st.daily?'title':'quitmap'}">${st.daily?'MAIN MENU':'HOLE MAP'}</button>${credit}</div>`);show('s-pause')}
  function togglePause(){if(cur==='s-pause')act('resume');else if(!cur&&st.mode!=='result')pause()}
  function result(r){hideHud();const H=st.daily?st.L:HOLES[r.idx];const nextOk=!r.daily&&r.idx<39;
    set('s-result',`<div class="panel"><h2 class="${r.stars===3?'goldh':''}">${r.ace?'HOLE IN ONE!':r.strokes<r.par?'UNDER PAR!':r.strokes===r.par?'PAR!':'SUNK IT!'}</h2>
      <div class="bigstars">${star(r.stars)}</div><p>${r.strokes} shot${r.strokes>1?'s':''} · par ${r.par}</p>
      <p class="dustline">+ <b class="dust" id="rdust">✦ ${r.dust}</b> stardust${r.newStars?` <small>(${r.newStars} new ★)</small>`:''}</p>
      ${r.unlockGal?`<p class="unlock">🌌 New galaxy open: <b>${GALAXIES[Math.floor(r.idx/10)+1].name}</b>!</p>`:''}${r.champion?'<p class="unlock">🏆 You finished all 40 holes! Go back for 3 stars on each.</p>':''}
      ${r.dust>0?'<button class="btn gold" data-a="x2" id="x2b">DOUBLE STARDUST<small>watch an ad</small></button>':''}
      ${nextOk?'<button class="btn green" data-a="next">NEXT HOLE</button>':''}
      <div class="row"><button class="btn" data-a="replay">REPLAY</button><button class="btn dimb" data-a="${r.daily?'title':'map'}">${r.daily?'MENU':'MAP'}</button></div>${credit}</div>`);
    show('s-result');if(r.unlockGal||r.champion)Snd.unlock()}
  function fail(){hideHud();const can=st.hist.length>0&&st.rewinds<2;
    set('s-fail',`<div class="panel"><h2 class="redh">OUT OF SHOTS</h2><p>You used all ${par()+MAX_EXTRA} shots on this hole.</p>
      ${can?'<button class="btn gold" data-a="rewindfail">REWIND LAST SHOT<small>watch an ad · keep your shot count</small></button>':''}
      <button class="btn green" data-a="restart">TRY AGAIN</button><button class="btn dimb" data-a="${st.daily?'title':'quitmap'}">${st.daily?'MENU':'MAP'}</button>${credit}</div>`);show('s-fail')}
  function confirm(msg,yes){st.confirmYes=yes;set('s-confirm',`<div class="panel"><h2 class="redh">ARE YOU SURE?</h2><p>${msg}</p><div class="row"><button class="btn pink" data-a="cyes">YES</button><button class="btn" data-a="back">NO</button></div></div>`);show('s-confirm')}
  let backTo='title';
  async function act(a,v){
    switch(a){
      case 'map':backTo='map';map();break;
      case 'title':st.fromPause=false;backTo='title';title();break;
      case 'gal':if(galaxyOpen(+v)||true)map(+v);break;
      case 'locked':toast('Finish the hole before it first');break;
      case 'hole':hideAll();st.fromPause=false;startHole(+v);break;
      case 'daily':backTo='title';daily();break;
      case 'playdaily':{const b=$('dplay');b.classList.add('dim');b.textContent='CHARTING TODAY\'S HOLE…';
        buildDaily(L=>{hideAll();st.fromPause=false;startHole(-1,L)},k=>{const s=$('dstat');if(s)s.textContent='Plotting a solvable course… ('+k+')'});break}
      case 'shop':if(cur!=='s-shop')backTo=cur==='s-map'?'map':'title';shop();break;
      case 'stab':shop(v);break;
      case 'buyscope':{const c=SCOPE_COST[save.scope];if(save.scope<3&&save.dust>=c){save.dust-=c;save.scope++;persist();Snd.buy();toast('Preview Scope upgraded!');shop()}else toast('Not enough stardust yet');break}
      case 'buy':{const list=shopTab==='skins'?SKINS:TRAILS,it=list.find(x=>x.id===v),own=shopTab==='skins'?save.skins:save.trails;
        if(it&&!own.includes(v)&&save.dust>=it.cost){save.dust-=it.cost;own.push(v);if(shopTab==='skins')save.skin=v;else save.trail=v;persist();Snd.buy();toast(it.name+' unlocked!');shop()}else toast('Not enough stardust yet');break}
      case 'equip':if(shopTab==='skins')save.skin=v;else save.trail=v;persist();shop();break;
      case 'settings':if(cur!=='s-settings'&&!st.fromPause)backTo=cur==='s-map'?'map':'title';settings();break;
      case 'how':backTo='title';how();break;
      case 'tog':save.set[v]=!save.set[v];persist();if(v==='music')Snd.setMusic(save.set.music);if(v==='sfx')Snd.setSfx(save.set.sfx);if(v==='vib'&&save.set.vib)vib(30);settings();break;
      case 'replaytips':save.tut.seen={};persist();toast('Tips will show again');break;
      case 'reset':confirm('This erases all stars, stardust, unlocks and settings.',()=>{save=defSave();persist();Snd.setMusic(true);Snd.setSfx(true);toast('Progress reset');title()});break;
      case 'cyes':{const y=st.confirmYes;st.confirmYes=null;if(y)y();break}
      case 'back':if(st.fromPause&&st.L){pause();break}backTo==='map'?map(mapGal):title();break;
      case 'resume':if(st.fromPause&&st.L&&cur!=='s-pause'){pause();break}st.fromPause=false;st.paused=false;hideAll();showHud();hud();break;
      case 'restart':st.fromPause=false;hideAll();startHole(st.idx,st.daily?st.L0:null);break;
      case 'quitmap':st.fromPause=false;st.paused=false;map(st.gi);break;
      case 'replay':hideAll();startHole(st.idx,st.daily?st.L0:null);break;
      case 'next':{const n=st.idx+1;if(n%10===0){await Ads.interstitial('galaxy_clear','Between Galaxies');}hideAll();startHole(n);break}
      case 'x2':{const b=$('x2b');if(!b||b.classList.contains('dim'))break;b.classList.add('dim');const ok=await Ads.rewarded('stardust_x2','Double Stardust');
        if(ok&&st.lastResult&&!st.lastResult.doubled){st.lastResult.doubled=true;save.dust+=st.lastResult.dust;persist();$('rdust').textContent='✦ '+st.lastResult.dust*2;b.textContent='STARDUST DOUBLED!';Snd.buy()}else if(!ok)b.classList.remove('dim');break}
      case 'rewindfail':{const ok=await Ads.rewarded('rewind_shot','Rewind Shot');if(ok){hideAll();showHud();rewind()}break}
      case 'hrewind':{if(!st.canAim||!st.hist.length||st.rewinds>=2)break;const ok=await Ads.rewarded('rewind_shot','Rewind Shot');if(ok)rewind();break}
      case 'hpreview':{if(st.bonusPrev||!st.canAim)break;const ok=await Ads.rewarded('extra_preview','Extra Preview');if(ok){st.bonusPrev=true;st.prevKey='';toast('Full 3-bounce preview for this hole!');hud()}break}
      case 'hpause':pause();break}}
  function showHud(){$('hud').classList.add('on')}
  function hideHud(){$('hud').classList.remove('on');tipHide()}
  function hud(){if(!st.L)return;const L=st.L,s=st.strokes,p=L.par;const pot=st.mode==='result'||st.mode==='sink'?starsFor(s):starsFor(s+1);
    $('h-name').innerHTML=st.daily?`<b>DAILY</b> · ${L.name.replace('Daily ','')}`:`<b>${st.gi+1}-${st.idx%10+1}</b> · ${HOLES[st.idx].name}`;
    $('h-par').innerHTML=`PAR <b>${p}</b> · SHOTS <b>${s}</b>/${p+MAX_EXTRA}`;$('h-stars').innerHTML=star(st.mode==='sink'?starsFor(s):pot);
    const pv=$('h-prev'),rw=$('h-rew');pv.classList.toggle('dim',st.bonusPrev);pv.innerHTML=st.bonusPrev?'👁 FULL PREVIEW ON':'👁 EXTRA PREVIEW<small>ad</small>';
    rw.classList.toggle('dim',!(st.hist.length&&st.rewinds<2&&st.canAim));rw.innerHTML=`↺ REWIND SHOT<small>ad · ${2-st.rewinds} left</small>`}
  function tip(t){const e=$('tip');e.innerHTML=t+'<small>tap to close</small>';e.classList.add('on');e.onclick=tipHide}
  function tipHide(){$('tip').classList.remove('on')}
  function toast(t){const e=$('toast');e.textContent=t;e.style.display='block';clearTimeout(toastT);toastT=setTimeout(()=>e.style.display='none',2000)}
  function layout(){const side=V.w-PH.W*V.s>520;$('sideL').style.display=side?'flex':'none';$('sideR').style.display=side?'flex':'none'}
  return {title,map,shop,daily,settings,how,pause,togglePause,result,fail,showHud,hideHud,hud,tip,tipHide,toast,layout,act,get cur(){return cur}}})();

/* ---------- boot + main loop ---------- */
$('h-prev').onclick=e=>{e.stopPropagation();Snd.resume();UI.act('hpreview')};
$('h-rew').onclick=e=>{e.stopPropagation();Snd.resume();UI.act('hrewind')};
$('h-pause').onclick=e=>{e.stopPropagation();Snd.resume();Snd.click();UI.act('hpause')};
window.addEventListener('resize',resize);
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(st.L&&st.mode!=='menu'&&st.mode!=='result'&&!st.paused&&!UI.cur)UI.pause();if(Snd.ctx&&Snd.ctx.state==='running')Snd.ctx.suspend().catch(()=>{})}else if(Snd.ctx)Snd.ctx.resume().catch(()=>{})});
window.addEventListener('blur',()=>{if(st.L&&st.mode!=='menu'&&st.mode!=='result'&&!st.paused&&!UI.cur)UI.pause()});
document.addEventListener('pointerdown',()=>Snd.resume(),{passive:true});
document.addEventListener('contextmenu',e=>e.preventDefault());
let last=performance.now(),fpsN=0,fpsT=0;window.__fps=0;
function frame(now){const dt=Math.min(0.1,(now-last)/1000);last=now;fpsN++;fpsT+=dt;if(fpsT>=1){window.__fps=fpsN/fpsT;fpsN=0;fpsT=0}
  try{update(dt);render(st,dt)}catch(e){console.error(e)}requestAnimationFrame(frame)}
resize();UI.title();requestAnimationFrame(frame);
try{CGAnalytics.trackFunnelStep(1,'boot','main',1)}catch(e){}


/* ---------- RUN cloud save (RUN appStorage; keys must NOT contain periods) ---------- */
(function(){
const CLOUD={st:'off',timer:0,pending:null,last:null};
function cloudScore(o){try{let s=(+o.dust||0)/1000;const st=o.stars||{};for(const k in st)s+=(+st[k]||0);return s}catch(e){return 0}}
function cloudBusy(){try{return st.mode!=='menu'}catch(e){return false}}
function cloudRefresh(){try{if(st.mode==='menu')UI.title()}catch(e){}}
function api(){try{const A=window.RundotGameAPI;const host=window.CGAds;if(!A||!A.appStorage||!host||!host.isRunHost||!host.isRunHost())return null;return A.appStorage}catch(e){return null}}
function put(j){const A=api();if(!A)return;CLOUD.pending=j;clearTimeout(CLOUD.timer);CLOUD.timer=setTimeout(flush,800)}
function flush(){clearTimeout(CLOUD.timer);CLOUD.timer=0;const A=api();if(!A||CLOUD.st!=='ready'||CLOUD.pending==null)return;const j=CLOUD.pending;CLOUD.pending=null;
  Promise.resolve().then(()=>A.setItem(SAVE_KEY,j)).then(()=>{CLOUD.last=j},()=>{if(CLOUD.pending==null)CLOUD.pending=j;CLOUD.timer=setTimeout(flush,5000)})}
window.__cloudQueue=function(){try{if(CLOUD.st==='off')return;put(JSON.stringify(save))}catch(e){}};
async function boot(){let A=null;for(let i=0;i<40;i++){A=api();if(A)break;await new Promise(r=>setTimeout(r,250))}
  if(!A)return;CLOUD.st='sync';const waits=[0,2000,5000,15000,30000];
  for(let a=0;a<waits.length;a++){if(waits[a])await new Promise(r=>setTimeout(r,waits[a]));
    let raw;try{raw=await A.getItem(SAVE_KEY)}catch(e){continue}
    let cloud=null;try{if(typeof raw==='string'&&raw)cloud=JSON.parse(raw)}catch(e){cloud=null}
    while(cloudBusy())await new Promise(r=>setTimeout(r,500));
    if(cloud&&cloud.v===1&&cloudScore(cloud)>cloudScore(save)){try{save=loadSaveFrom(JSON.stringify(cloud));localStorage.setItem(SAVE_KEY,JSON.stringify(save));cloudRefresh()}catch(e){}}
    CLOUD.st='ready';put(JSON.stringify(save));flush();return}}
try{document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});window.addEventListener('pagehide',flush)}catch(e){}
boot();
})();
})();
