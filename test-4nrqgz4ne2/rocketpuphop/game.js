(()=>{
'use strict';
/* Rocket Pup Hop - core: constants, helpers, save data, shop catalog, daily missions. Made by Retrogamingdad */
const VERSION='1.0.1';
const W=216;            // internal pixel width (216x384 x5 = 1080x1920)
const PPM=12;           // pixels per meter of height
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
const wrapD=(a,b)=>((a-b+W/2)%W+W)%W-W/2;   // shortest signed x distance on the wrapping field
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
const fmt=n=>String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g,',');

/* ---------- shop catalog ---------- */
const HATS=[
 {id:'none',name:'No Hat',price:0},
 {id:'party',name:'Party Hat',price:120},
 {id:'cowboy',name:'Cowpup Hat',price:250},
 {id:'chef',name:'Chef Hat',price:350},
 {id:'prop',name:'Propeller Cap',price:500},
 {id:'pirate',name:'Pirate Hat',price:700},
 {id:'wizard',name:'Wizard Hat',price:900},
 {id:'helmet',name:'Space Helmet',price:1200},
 {id:'crown',name:'Golden Crown',price:2000}];
const CAPES=[
 {id:'none',name:'No Cape',price:0},
 {id:'red',name:'Hero Cape',price:150},
 {id:'blue',name:'Sky Cape',price:300},
 {id:'green',name:'Leaf Cape',price:450},
 {id:'rainbow',name:'Rainbow Cape',price:800},
 {id:'star',name:'Starry Cape',price:1100},
 {id:'flame',name:'Flame Cape',price:1600}];
const PACKS=[
 {id:'cardboard',name:'Cardboard Pack',price:0},
 {id:'foil',name:'Tin Foil Pack',price:200},
 {id:'soda',name:'Soda Rocket',price:450},
 {id:'rainbow',name:'Rainbow Pack',price:900},
 {id:'neon',name:'Neon Pack',price:1300},
 {id:'gold',name:'Golden Rocket',price:2200}];
const UPGRADES=[
 {id:'boost',name:'Boost Tank',desc:'More boost charges',costs:[150,300,550,900],max:4},
 {id:'magnet',name:'Bone Magnet',desc:'Pulls bones to you',costs:[120,260,480,800],max:4},
 {id:'shield',name:'Bubble Shield',desc:'Blocks hits each run',costs:[200,450,900],max:3}];
const BOOST_MAX=l=>3+l;                 // max boost charges
const MAGNET_R=[0,30,48,66,90];
const SHIELD_HITS=l=>l;

/* ---------- daily missions ---------- */
const MISSIONS=[
 {id:'bones40',text:'Collect 40 bones in one run',goal:40,type:'max',stat:'bones',reward:120},
 {id:'climb250',text:'Climb 250 m in one run',goal:250,type:'max',stat:'m',reward:150},
 {id:'stomp6',text:'Stomp 6 enemies today',goal:6,type:'sum',stat:'stomps',reward:130},
 {id:'boost12',text:'Use the jetpack boost 12 times today',goal:12,type:'sum',stat:'boosts',reward:110},
 {id:'spring8',text:'Bounce on 8 springs today',goal:8,type:'sum',stat:'springs',reward:110},
 {id:'runs4',text:'Play 4 runs today',goal:4,type:'sum',stat:'runs',reward:100},
 {id:'cloud6',text:'Land on 6 clouds today',goal:6,type:'sum',stat:'clouds',reward:120},
 {id:'roof',text:'Reach the Rooftops (200 m)',goal:200,type:'max',stat:'m',reward:140},
 {id:'bones120',text:'Collect 120 bones today',goal:120,type:'sum',stat:'bones',reward:160},
 {id:'lvl2',text:'Beat 2 challenge levels today',goal:2,type:'sum',stat:'levels',reward:180}];
function todayKey(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function missionFor(key){return MISSIONS[hashStr('rph'+key)%MISSIONS.length]}

/* ---------- save data (localStorage with in-memory fallback) ---------- */
const SAVE_KEY='rocketPupHop.v1';
const store=(()=>{let mem={};try{const t='__rph';localStorage.setItem(t,'1');localStorage.removeItem(t);return{get:k=>localStorage.getItem(k),set:(k,v)=>localStorage.setItem(k,v),del:k=>localStorage.removeItem(k)}}catch(e){return{get:k=>mem[k]||null,set:(k,v)=>{mem[k]=v},del:k=>{delete mem[k]}}}})();
function defSave(){return{v:1,bones:0,totalBones:0,best:0,runs:0,
 settings:{music:true,sfx:true,vib:true},
 own:{hat:{none:1},cape:{none:1},pack:{cardboard:1}},eq:{hat:'none',cape:'none',pack:'cardboard'},
 up:{boost:0,magnet:0,shield:0},stars:[],tutorial:false,
 daily:{d:'',prog:0,claimed:false},seenHint:{},runsSinceAd:0}}
let SAVE=defSave();
function loadSave(){try{const r=store.get(SAVE_KEY);if(r){const o=JSON.parse(r);const d=defSave();
  SAVE=Object.assign(d,o);SAVE.settings=Object.assign(d.settings,o.settings||{});SAVE.own=Object.assign(d.own,o.own||{});SAVE.eq=Object.assign(d.eq,o.eq||{});SAVE.up=Object.assign(d.up,o.up||{});SAVE.daily=Object.assign(d.daily,o.daily||{});SAVE.seenHint=o.seenHint||{};
  for(const k of ['hat','cape','pack'])SAVE.own[k]=Object.assign({},d.own[k],o.own&&o.own[k]||{});
  if(!Array.isArray(SAVE.stars))SAVE.stars=[]}}catch(e){SAVE=defSave()}
 const k=todayKey();if(SAVE.daily.d!==k){SAVE.daily={d:k,prog:0,claimed:false}}}
function writeSave(){try{store.set(SAVE_KEY,JSON.stringify(SAVE))}catch(e){}}

/* Rocket Pup Hop - biomes, difficulty curves and the 30 challenge levels */
const BIOMES=[
 {id:'backyard',name:'Backyard',from:0},
 {id:'roof',name:'Rooftops',from:200},
 {id:'sky',name:'Sky',from:450},
 {id:'space',name:'Space',from:800}];
function biomeAt(m){return m<200?0:m<450?1:m<800?2:3}
const HAZ_BY_BIOME=[
 {mailbox:.5,squirrel:.5},
 {vacuum:.4,mailbox:.25,squirrel:.15,bird:.2},
 {bird:.6,squirrel:.25,mailbox:.1,vacuum:.05},
 {meteor:.4,vacuum:.3,mailbox:.15,bird:.15}];
function endlessParams(m){
 const b=biomeAt(m),d=clamp(m/1400,0,1);
 return{biome:b,gapMin:34+14*d,gapMax:46+22*d,dxMax:48+40*d,wMin:Math.max(26,34-8*d),wMax:Math.max(34,46-10*d),
  pMove:.04+.16*d,pCrumble:.04+.16*d,pSpring:.06,pCloud:b===2?.3:b===3?.1:.04,
  haz:HAZ_BY_BIOME[b],hazRate:m<25?0:.12+.26*d,hazGap:Math.round(280-130*d),boneRate:.5,d}}

const LEVEL_NAMES=['First Hop','Fence Line','Mailbox Alley','Squirrel Town','Slide Show','Garden Gnome','Crumble Path','Backyard Rush',
 'Roof Runner','Chimney Chase','Antenna Alley','Vacuum Valley','Tile Tango','Spring Roofs','Skylight Sprint','Rooftop Rush',
 'Cloud Nine','Bird Brain','Puff Parade','Wind Walker','Feather Fall','Sky Springs','Storm Rush',
 'Lift Off','Moon Hop','Meteor Mile','Satellite Slide','Comet Trail','Star Bridge','Rocket Pup Finale'];
function levelParams(n){ // n = 1..30
 const i=n-1,d=i/29,b=n<=8?0:n<=16?1:n<=23?2:3,wi=b===0?i:b===1?i-8:b===2?i-16:i-23,wd=wi/(b===0?7:b===1?7:b===2?6:6);
 const goal=Math.round(120+i*13);
 const dd=clamp(.08+d*.85,0,1);
 const p={n,biome:b,goal,gapMin:34+13*dd,gapMax:46+20*dd,dxMax:46+36*dd,wMin:Math.max(28,36-8*dd),wMax:Math.max(36,48-10*dd),
  pMove:.03+.14*dd,pCrumble:.03+.13*dd,pSpring:.06,pCloud:b===2?.28:b===3?.1:.03,
  haz:HAZ_BY_BIOME[b],hazRate:n<=1?0:.1+.26*dd,hazGap:Math.round(270-120*dd),boneRate:.55,d:dd,seed:9000+n*131,name:LEVEL_NAMES[i]};
 if(n===1){p.hazRate=0;p.pMove=0;p.pCrumble=0;p.gapMax=42}
 if(n===2){p.hazRate=0;p.pCrumble=.08}
 const tw=(o)=>Object.assign(p,o);
 switch(n){
  case 3:tw({haz:{mailbox:1},hazRate:.4});break;
  case 4:tw({haz:{squirrel:1},hazRate:.4});break;
  case 5:tw({pMove:.45,hazRate:.12});break;
  case 6:tw({haz:{squirrel:.6,mailbox:.4},hazRate:.35});break;
  case 7:tw({pCrumble:.4,hazRate:.1});break;
  case 8:tw({hazRate:.45,hazGap:170,boneRate:.8});break;
  case 10:tw({pCrumble:.3,haz:{vacuum:.5,bird:.5}});break;
  case 12:tw({haz:{vacuum:1},hazRate:.45});break;
  case 14:tw({pSpring:.35,hazRate:.2});break;
  case 16:tw({hazRate:.5,hazGap:160,boneRate:.8});break;
  case 19:tw({pCloud:.9,pMove:.02,pCrumble:0,hazRate:.15});break;
  case 20:tw({haz:{bird:1},hazRate:.5});break;
  case 22:tw({pSpring:.3,pCloud:.4});break;
  case 23:tw({hazRate:.4,hazGap:200,boneRate:.8});break;
  case 26:tw({haz:{meteor:1},hazRate:.5});break;
  case 28:tw({pCrumble:.3,pMove:.2});break;
  case 30:tw({hazRate:.55,hazGap:150,pMove:.2,pCrumble:.2,boneRate:.8});break;}
 return p}

/* Rocket Pup Hop - simulation (pure: no DOM). Used by the game and by the node bot tests. */
const PH={g:640,bounce:340,spring:600,stomp:380,boostV:400,maxVX:240,kbSpeed:185,rocketV:540,rocketT:2.3,invT:1.4,plH:6};
const PUPW=5, PUPH=12;

function newWorld(o){
 const level=o.level||0, P=level?levelParams(level):null;
 const w={mode:level?'level':'endless',level,P,seed:o.seed|0||1,t:0,viewH:o.viewH||384,state:'play',
  grng:mulberry32(P?P.seed:((o.seed|0)||1)),rng:mulberry32(((o.seed|0)||1)^0x9e37),
  plats:[],haz:[],bones:[],proj:[],ev:[],gy:0,gx:W/2,lastHazY:0,genDone:false,goalY:level?-P.goal*PPM:-Infinity,
  camY:-384*0.55,minY:0,m:0,bonesGot:0,bonesTotal:0,heartsMax:3,hearts:3,heartsLost:0,
  stats:{bones:0,stomps:0,boosts:0,springs:0,clouds:0,crumbles:0,hits:0,landings:0},
  up:o.up||{boost:0,magnet:0,shield:0},tutorial:!!o.tutorial,revives:0,deadT:0,doneT:0,idc:1,sinceHaz:0,mainCount:0,combo:0};
 w.maxCharges=BOOST_MAX(w.up.boost);w.charges=Math.min(w.maxCharges,2);w.magnet=MAGNET_R[w.up.magnet||0];w.shield=SHIELD_HITS(w.up.shield||0);
 w.p={x:W/2,y:0,vx:0,vy:-PH.bounce,face:1,inv:0,boostT:0,rocket:0,squash:0,dead:false,spin:0,landT:0};
 w.plats.push({id:w.idc++,type:'normal',x:W/2,y:0,y0:0,w:64,ox:W/2,amp:0,sp:0,ph:0,t:0,dead:false,gone:false,rt:0,born:0,start:true});
 if(o.headstart){const rt=level?1.0:PH.rocketT;w.p.rocket=rt;w.p.inv=rt+.8;w.ev.push({t:'rocket'})}
 w.gy=0;w.gx=W/2;w.lastHazY=0;
 if(level){gen(w,w.goalY-w.viewH)}else gen(w,-w.viewH*1.6);
 return w}

function params(w,y){return w.P?w.P:endlessParams(Math.max(0,-y/PPM))}

function pickWeighted(r,tbl){let s=0;for(const k in tbl)s+=tbl[k];let x=r()*s;for(const k in tbl){x-=tbl[k];if(x<=0)return k}return Object.keys(tbl)[0]}

function addPlat(w,type,x,y,pw,extra){const pl=Object.assign({id:w.idc++,type,x,y,y0:y,w:pw,ox:x,amp:0,sp:0,ph:0,t:0,dead:false,gone:false,rt:0,born:0},extra||{});w.plats.push(pl);return pl}
function addBone(w,x,y,v){w.bones.push({id:w.idc++,x,y,v:v||1,got:false});w.bonesTotal+=v||1}

function gen(w,topY){
 const r=w.grng;
 while(w.gy>topY&&!w.genDone){
  const P=params(w,w.gy),m=-w.gy/PPM;
  const first=w.mainCount<5;
  let gap=first?lerp(34,40,r()):lerp(P.gapMin,P.gapMax,Math.pow(r(),.8));
  let ny=w.gy-gap;
  if(w.P&&ny<w.goalY){ny=w.goalY;gap=w.gy-ny}
  const pw=Math.round(first?lerp(46,52,r()):lerp(P.wMin,P.wMax,r()));
  const dxm=first?30:P.dxMax;
  let nx=w.gx+(r()*2-1)*dxm;
  nx=clamp(nx,pw/2+3,W-pw/2-3);
  let type='normal';const q=r();
  if(!first&&w.mainCount>0){
   if(q<P.pMove)type='moving';else if(q<P.pMove+P.pCrumble)type='crumble';else if(q<P.pMove+P.pCrumble+P.pSpring)type='spring';else if(q<P.pMove+P.pCrumble+P.pSpring+P.pCloud)type='cloud';}
  if(type==='crumble'&&w.lastType==='crumble'&&r()<.5)type='normal';
  if(w.P&&ny===w.goalY){type='normal'}
  const ex={};let pwid=pw;
  if(type==='moving'){ex.amp=Math.min(nx-pw/2-2,W-pw/2-2-nx,16+r()*22);ex.sp=.8+r()*.9+P.d*.5;ex.ph=r()*6.28;if(ex.amp<8){type='normal';ex.amp=0}}
  if(type==='cloud'){pwid=Math.max(pw,36);ex.vx=(r()<.5?-1:1)*(6+r()*8)*(P.biome===2?1:.4)}
  if(type==='spring')pwid=Math.max(30,Math.min(pw,40));
  if(w.P&&ny===w.goalY){pwid=W-24;nx=W/2}
  const pl=addPlat(w,type,nx,ny,pwid,ex);
  w.mainCount++;w.lastType=type;
  // bones
  if(w.mainCount>2&&r()<P.boneRate&&!(w.P&&ny===w.goalY)){
   const pat=r();
   if(pat<.4){for(let i=0;i<3;i++)addBone(w,clamp(nx+(i-1)*13,8,W-8),ny-26-(i===1?8:0),1)}
   else if(pat<.7){for(let i=0;i<4;i++)addBone(w,clamp(nx,8,W-8),ny-18-i*11,1)}
   else if(pat<.93){const dir=r()<.5?-1:1;for(let i=0;i<4;i++)addBone(w,clamp(w.gx+(nx-w.gx)*(i+1)/5,8,W-8),w.gy-(w.gy-ny)*(i+1)/5-12,1)}
   else addBone(w,clamp(nx+(r()-.5)*30,10,W-10),ny-30,5)}
  // decoy platform
  if(!first&&r()<.33){const dw=Math.round(lerp(P.wMin,P.wMax,r())),dx=clamp(nx+(r()<.5?-1:1)*(50+r()*50),dw/2+3,W-dw/2-3),dy=ny+(r()-.5)*gap*.8;
   if(Math.abs(dx-nx)>36)addPlat(w,r()<.35?'crumble':'normal',dx,dy,dw)}
  // hazards
  if(!first&&m>0&&P.hazRate>0&&r()<P.hazRate&&(w.lastHazY-ny)>=P.hazGap&&!(w.P&&ny-w.goalY<140)){
   const kind=pickWeighted(r,P.haz);
   let hx=nx<W/2?clamp(nx+70+r()*30,20,W-20):clamp(nx-70-r()*30,20,W-20);
   if(Math.abs(wrapD(hx,nx))<48)hx=nx<W/2?W-22:22;
   addHaz(w,kind,hx,ny-(gap*.5),P);
   w.lastHazY=ny}
  w.gy=ny;w.gx=nx;
  if(w.P&&ny<=w.goalY){w.genDone=true;w.flagX=W/2}
 }}

function addHaz(w,kind,x,y,P){
 const r=w.grng,H={id:w.idc++,k:kind,x,y,w:12,h:12,t:r()*3,cd:1+r()*1.5,state:'idle',dead:false,dir:r()<.5?-1:1,vx:0,vy:0,ox:x};
 if(kind==='mailbox'||kind==='squirrel'||kind==='vacuum'){
  const pw=kind==='vacuum'?44:34;const pl=addPlat(w,'normal',clamp(x,pw/2+2,W-pw/2-2),Math.round(y),pw,{haz:true});H.x=pl.x;H.y=pl.y;H.plat=pl.id;
  if(kind==='mailbox'){H.w=14;H.h=14}
  if(kind==='squirrel'){H.w=12;H.h=14;H.x=pl.x+(r()<.5?-8:8)}
  if(kind==='vacuum'){H.w=18;H.h=8;H.x0=pl.x-pw/2+11;H.x1=pl.x+pw/2-11;H.x=H.x0+(H.x1-H.x0)*r();H.sp=26+(P.d||0)*22}}
 else if(kind==='bird'){H.w=14;H.h=10;H.y=Math.round(y);H.vx=H.dir*(34+(P.d||0)*34+r()*10);H.x=r()*W;H.by=H.y}
 else if(kind==='meteor'){H.w=14;H.h=14;H.vx=(r()-.5)*24;H.vy=16+r()*16;H.y=Math.round(y)}
 w.haz.push(H);return H}

function hurt(w,why){
 const p=w.p;if(p.inv>0||p.dead||w.state!=='play')return false;
 w.stats.hits++;p.inv=PH.invT;
 if(w.shield>0){w.shield--;w.ev.push({t:'shield',x:p.x,y:p.y});return true}
 w.hearts--;w.heartsLost++;w.combo=0;w.ev.push({t:'hurt',x:p.x,y:p.y});
 if(w.hearts<=0){die(w);return true}
 p.vy=Math.max(p.vy,0)-PH.bounce*.55;return true}
function die(w){const p=w.p;p.dead=true;p.vy=-260;w.state='dead';w.deadT=0;w.ev.push({t:'die',x:p.x,y:p.y})}

function bouncePlat(w,pl){
 const p=w.p;let v=PH.bounce;w.stats.landings++;p.squash=1;p.landT=.25;
 if(pl.type==='spring'){v=PH.spring;w.stats.springs++;pl.t=.3;w.ev.push({t:'spring',x:p.x,y:pl.y})}
 else if(pl.type==='crumble'){if(!pl.crumbling){pl.crumbling=true;pl.t=.3}w.stats.crumbles++;w.ev.push({t:'crumble',x:p.x,y:pl.y})}
 else if(pl.type==='cloud'){if(!pl.crumbling){pl.crumbling=true;pl.t=.42}w.stats.clouds++;w.ev.push({t:'cloud',x:p.x,y:pl.y})}
 else w.ev.push({t:'land',x:p.x,y:pl.y});
 if(p.boostFlat)p.boostFlat=0;
 p.vy=-v;w.combo=0}

function sub(w,inp,dt){
 const p=w.p;w.t+=dt;
 // ----- steering -----
 let vx=p.vx;
 if(inp.dir){vx=inp.dir*PH.kbSpeed;p.face=inp.dir}
 else if(inp.tx!=null){const d=wrapD(inp.tx,p.x);vx=clamp(d*14,-PH.maxVX,PH.maxVX)}
 else vx*=Math.pow(.02,dt);
 if(Math.abs(vx)>8)p.face=vx>0?1:-1;
 p.vx=vx;
 // suction from vacuums
 for(const h of w.haz){if(h.k==='vacuum'&&!h.dead){const dx=h.x-p.x,dy=h.y-p.y;if(Math.abs(dx)<64&&dy>-8&&dy<70){p.vx+=Math.sign(dx)*70*(1-Math.abs(dx)/64);}}}
 p.x+=p.vx*dt;if(p.x<0)p.x+=W;else if(p.x>=W)p.x-=W;
 // ----- boost -----
 if(inp.boost){inp.boost=false;if(w.charges>=1&&!p.dead&&p.rocket<=0){w.charges-=1;p.boostT=.32;p.vy=Math.min(p.vy,-PH.boostV);w.stats.boosts++;w.ev.push({t:'boost',x:p.x,y:p.y})}else if(!p.dead){w.ev.push({t:'noboost'})}}
 if(p.boostT>0)p.boostT-=dt;
 if(p.inv>0)p.inv-=dt;if(p.squash>0)p.squash=Math.max(0,p.squash-dt*5);if(p.landT>0)p.landT-=dt;
 // ----- vertical -----
 const oy=p.y;
 if(p.rocket>0){p.rocket-=dt;p.vy=-PH.rocketV;if(p.rocket<=0){p.vy=-200}}
 else p.vy+=PH.g*dt;
 p.y+=p.vy*dt;
 if(p.vy>0&&!p.dead){
  for(const pl of w.plats){
   if(pl.dead||pl.fall||pl.gone)continue;
   if(oy<=pl.y+1.5&&p.y>=pl.y){const dx=wrapD(p.x,pl.x);if(Math.abs(dx)<=pl.w/2+PUPW-1){p.y=pl.y;bouncePlat(w,pl);break}}}}
 // ----- platforms -----
 for(const pl of w.plats){
  if(pl.dead)continue;
  if(pl.gone){pl.rt-=dt;if(pl.rt<=0&&!(Math.abs(wrapD(p.x,pl.x))<pl.w/2+4&&Math.abs(p.y-pl.y0)<10)){pl.gone=false;pl.crumbling=false;pl.fall=false;pl.y=pl.y0;pl.t=0;pl.born=.5;w.ev.push({t:'respawn',x:pl.x,y:pl.y})}continue}
  if(pl.born>0)pl.born-=dt;
  if(pl.type==='moving'){const nx=pl.ox+Math.sin(w.t*pl.sp+pl.ph)*pl.amp;pl.dx=nx-pl.x;pl.x=nx}
  else if(pl.type==='cloud'&&pl.vx){pl.x+=pl.vx*dt;if(pl.x<pl.w/2||pl.x>W-pl.w/2)pl.vx=-pl.vx;}
  if(pl.crumbling){pl.t-=dt;if(pl.t<=0){if(pl.type==='cloud'){pl.gone=true;pl.rt=3;pl.crumbling=false}else{pl.fall=true;pl.fv=0;pl.crumbling=false}}}
  else if(pl.type==='spring'&&pl.t>0)pl.t-=dt;
  if(pl.fall){pl.fv+=PH.g*dt;pl.y+=pl.fv*dt;if(pl.y>pl.y0+70){pl.gone=true;pl.fall=false;pl.rt=3.4;pl.y=pl.y0}}
  if(pl.y0>w.camY+w.viewH+90)pl.dead=true}
 // ----- hazards -----
 for(const h of w.haz){
  if(h.dead)continue;
  h.t+=dt;
  const near=h.y>w.camY-30&&h.y<w.camY+w.viewH+40;
  if(!near){continue}
  if(h.k==='mailbox'||h.k==='squirrel'){
   h.cd-=dt;
   if(h.state==='idle'&&h.cd<=0&&Math.abs(p.y-h.y)<200&&!p.dead){h.state='wind';h.wt=.6;w.ev.push({t:'telegraph',k:h.k,x:h.x,y:h.y})}
   else if(h.state==='wind'){h.wt-=dt;if(h.wt<=0){h.state='idle';h.cd=2.5+w.rng()*.8;
     if(h.k==='mailbox'){const ax=p.x-h.x,ay=(p.y-8)-(h.y-9),L=Math.hypot(ax,ay)||1,s=78;w.proj.push({k:'letter',x:h.x,y:h.y-9,vx:ax/L*s,vy:ay/L*s,life:4.5,r:3.5});w.ev.push({t:'shoot',k:'mailbox',x:h.x,y:h.y})}
     else{const T=.95,gv=380,sx=h.x,sy=h.y-10;let vxx=clamp((p.x-sx)/T,-120,120),vyy=((p.y-8)-sy-.5*gv*T*T)/T;vyy=clamp(vyy,-300,60);w.proj.push({k:'acorn',x:sx,y:sy,vx:vxx,vy:vyy,g:gv,life:3.5,r:3});w.ev.push({t:'shoot',k:'squirrel',x:h.x,y:h.y})}}}}
  else if(h.k==='vacuum'){h.x+=h.dir*h.sp*dt;if(h.x>h.x1){h.x=h.x1;h.dir=-1}else if(h.x<h.x0){h.x=h.x0;h.dir=1}
   const pl=w.plats.find(q=>q.id===h.plat);if(pl&&(pl.dead||pl.fall||pl.gone)){h.dead=true}}
  else if(h.k==='bird'){h.x+=h.vx*dt;h.y=h.by+Math.sin(h.t*2.6)*5;if(h.x>W+30){h.vx=-Math.abs(h.vx);h.dir=-1}else if(h.x<-30){h.vx=Math.abs(h.vx);h.dir=1}}
  else if(h.k==='meteor'){h.x+=h.vx*dt;h.y+=h.vy*dt;if(h.x<-10)h.x+=W+20;if(h.x>W+10)h.x-=W+20}
  // collision with the pup
  if(p.dead||w.state!=='play')continue;
  const hx0=h.x-h.w/2,hx1=h.x+h.w/2,hy0=h.y-h.h,hy1=h.y;
  const dxx=Math.abs(wrapD(p.x,h.x));
  if(dxx<h.w/2+PUPW-1&&p.y>hy0&&p.y-PUPH<hy1){
   if(p.vy>40&&oy<=hy0+5){ // stomp
    h.dead=true;p.vy=-PH.stomp;w.stats.stomps++;w.combo++;p.squash=1;
    const nb=h.k==='bird'||h.k==='meteor'?2:3;for(let i=0;i<nb;i++)addBone(w,clamp(h.x+(i-1)*8,6,W-6),h.y-h.h-4-i*3,1);
    w.ev.push({t:'stomp',k:h.k,x:h.x,y:h.y-h.h/2});
   }else hurt(w,h.k)}}
 // ----- projectiles -----
 for(let i=w.proj.length-1;i>=0;i--){const q=w.proj[i];q.life-=dt;if(q.g)q.vy+=q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;
  if(q.life<=0||q.y>w.camY+w.viewH+40||q.y<w.camY-60){w.proj.splice(i,1);continue}
  if(!p.dead&&w.state==='play'&&Math.abs(wrapD(p.x,q.x))<q.r+PUPW-1&&q.y>p.y-PUPH-q.r&&q.y<p.y+q.r){w.proj.splice(i,1);hurt(w,q.k);w.ev.push({t:'puff',x:q.x,y:q.y})}}
 // ----- bones -----
 const mr=Math.max(14,w.magnet);
 for(const b of w.bones){
  if(b.got)continue;
  const dx=wrapD(p.x,b.x),dy=(p.y-6)-b.y,d2=dx*dx+dy*dy;
  if(w.magnet>0&&d2<mr*mr&&!p.dead){const d=Math.sqrt(d2)||1,s=260*dt;b.x+=dx/d*Math.min(s,d);b.y+=dy/d*Math.min(s,d)}
  if(d2<12*12&&!p.dead){b.got=true;w.bonesGot+=b.v;w.stats.bones+=b.v;w.charges=Math.min(w.maxCharges,w.charges+.34*b.v);w.ev.push({t:'bone',v:b.v,x:b.x,y:b.y})}}
 // ----- camera, height, state -----
 if(p.y<w.minY)w.minY=p.y;
 w.m=Math.max(0,Math.floor(-w.minY/PPM));
 const target=p.y-w.viewH*.45;if(target<w.camY)w.camY=target;
 if(!w.P)gen(w,w.camY-w.viewH*.6);else gen(w,w.camY-w.viewH*.6);
 // cull
 const bot=w.camY+w.viewH+80;
 if(w.plats.length>40)w.plats=w.plats.filter(q=>!q.dead);
 if(w.bones.length>30)w.bones=w.bones.filter(b=>!b.got&&b.y<bot);
 if(w.haz.length>6)w.haz=w.haz.filter(h=>!h.dead&&h.y<bot+60);
 if(w.P&&!p.dead&&p.y<=w.goalY){w.state='complete';w.doneT=0;w.ev.push({t:'complete'})}
 else if(!p.dead&&p.y>w.camY+w.viewH+14){die(w);w.ev.push({t:'fall'})}
}

function step(w,inp,dt){
 if(w.state==='play'){const n=dt>1/100?2:1;for(let i=0;i<n;i++){if(w.state==='play')sub(w,inp,dt/n)}}
 else if(w.state==='dead'){w.deadT+=dt;const p=w.p;p.vy+=PH.g*dt;p.y+=p.vy*dt;p.spin+=dt*9;if(w.deadT>1.1)w.state='over'}
 else if(w.state==='complete'){w.doneT+=dt;w.t+=dt}}

/* second chance after a fall / last heart: put the pup on a fresh platform and give a short shield */
function revive(w){
 const p=w.p;w.revives++;w.state='play';p.dead=false;p.spin=0;w.hearts=Math.max(1,Math.ceil(w.heartsMax/2));
 p.inv=2.2;w.charges=Math.max(w.charges,Math.min(w.maxCharges,2));
 p.y=w.camY+w.viewH*.62;p.vy=-PH.bounce;
 addPlat(w,'normal',p.x,p.y+14,56,{rescue:true});
 for(const h of w.haz){if(Math.abs(h.y-p.y)<110)h.dead=true}
 w.proj.length=0}

function finishInfo(w){ // stars for challenge levels
 const pc=w.bonesTotal?w.bonesGot/w.bonesTotal:1;
 return{reach:w.state==='complete',bones:pc>=.6,flawless:w.heartsLost===0&&w.revives===0}}

/* Rocket Pup Hop - runtime chiptune music + SFX. DSP is pure JS (renders Float32 buffers, also exported to WAV by node tools);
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
const BASSP=[[0,null,0,null,12,null,0,null,0,null,0,null,7,null,12,null],[0,null,null,0,null,0,7,null,0,null,null,0,null,5,7,null],[0,0,12,0,0,0,12,0,0,0,12,0,0,7,5,3],[0,null,null,null,null,null,null,null,7,null,null,null,5,null,null,null]];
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
 const buf=new Float32Array(len),r=mulberry32(seed);
 for(let sec=0;sec<sp.plan.length;sec++){
  const P=sp.plan[sec],prog=sp.progs[P.prog%sp.progs.length];
  for(let b=0;b<4;b++){
   const bar=sec*4+b,t0=bar*barT,deg=prog[b];
   const root=degMidi(sp,deg),ct=chordTones(sp,deg).map(d=>degMidi(sp,d));
   if(P.pad){for(const m of ct){vb(buf,t0,barT*.98,mtof(m-12),sp.padV||.05,sp.padWave||'tri',{a:.25,r:.3,vib:.004,vibf:4.5});yield}}
   if(P.bass){const pat=BASSP[P.bassPat%BASSP.length];for(let s=0;s<16;s++){const iv=pat[s];if(iv==null)continue;const nt=root-24+(iv===12?12:iv===7?7:iv===5?5:iv===3?3:0);vb(buf,t0+s*stepT,stepT*1.7,mtof(nt),sp.bassV||.2,'tri',{a:.004,r:.04,sus:.6,dec:.2})}}
   if(P.arp){const st=P.arp===2?1:2,arr=[ct[0],ct[1],ct[2],ct[1]+12,ct[2],ct[1]];for(let s=0,k=0;s<16;s+=st,k++){const m=arr[k%arr.length]+(sp.arpOct||12);vb(buf,t0+s*stepT,stepT*st*.9,mtof(m),(sp.arpV||.045),'pulse',{duty:.125,a:.002,r:.03,sus:.3,dec:.09})}}
   yield;
   if(P.drum){for(let s=0;s<16;s++){const T=t0+s*stepT;
     const pat=sp.drum||0;
     if(s===0||s===8||(pat===1&&(s===10||s===3))||(pat===2&&s===6))kick(buf,T,.55);
     if(s===4||s===12)snare(buf,T,.34);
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
    for(const n of notes){let m=degMidi(sp,n.d)+(P.up?12:0);vb(buf,t0+n.s*stepT,Math.max(stepT*.9,n.l*stepT*.92),mtof(m),sp.leadV||.14,'pulse',{duty:sp.duty||.25,a:.006,r:.05,sus:.7,dec:.3,vib:sp.vib||.01,vibf:5.5})}
    yield;
    if(P.harm){for(const n of notes){const m=degMidi(sp,n.d-2)+(P.up?12:0);vb(buf,t0+n.s*stepT,Math.max(stepT*.9,n.l*stepT*.92),mtof(m),(sp.leadV||.14)*.45,'pulse',{duty:.125,a:.006,r:.05,sus:.6,dec:.3})}}}}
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
 menu:{name:'Puppy Parade',bpm:124,root:60,scale:SCALES.major,progs:[[0,5,3,4],[0,3,4,0],[5,3,0,4],[0,4,5,3]],duty:.25,drum:0,seed:101,arpOct:12,leadV:.15},
 backyard:{name:'Sunny Backyard',bpm:132,root:62,scale:SCALES.major,progs:[[0,4,5,3],[0,3,4,4],[5,3,0,4],[0,5,3,4]],duty:.5,drum:1,seed:202,leadV:.13,vib:.006},
 roof:{name:'City Sunset',bpm:118,root:57,scale:SCALES.dorian,progs:[[0,3,0,4],[0,6,3,4],[5,3,0,4],[0,3,6,4]],duty:.25,drum:2,seed:303,leadV:.14,vib:.012,bassV:.24},
 sky:{name:'Cloud Drift',bpm:104,root:65,scale:SCALES.lydian,progs:[[0,1,4,3],[0,4,5,3],[3,0,4,5],[0,3,1,4]],duty:.125,drum:0,seed:404,echo:.43,echoG:.38,padV:.07,arpV:.05,leadV:.11,vib:.014,arpOct:12,endUp:1},
 space:{name:'Star Lane',bpm:96,root:55,scale:SCALES.minor,progs:[[0,5,2,6],[0,3,6,4],[5,6,0,0],[0,5,3,6]],duty:.125,drum:1,seed:505,echo:.31,echoG:.42,padV:.07,leadV:.12,vib:.016,arpOct:12,span:14}};
for(const k in TRACKS){TRACKS[k].plan=planFor(k);TRACKS[k].bars=36}
function renderTrack(name){const sp=TRACKS[name];const g=composeGen(sp,sp.seed);let r;do{r=g.next()}while(!r.done);return r.value}
function trackSeconds(name){const sp=TRACKS[name];return sp.bars*4*60/sp.bpm}

/* ---------- sound effects ---------- */
const SFXD={
 land:(b)=>{vb(b,0,.07,340,.5,'pulse',{duty:.5,f1:180,r:.02});nz(b,0,.03,.15,{lp:.3})},
 spring:(b)=>{vb(b,0,.3,240,.5,'tri',{f1:900,fm:.5,fmf:22,fmd:8,r:.06});vb(b,.02,.26,480,.18,'pulse',{duty:.25,f1:1500,r:.04})},
 crumble:(b)=>{nz(b,0,.32,.6,{dec:.14,lp:.35});vb(b,0,.2,110,.35,'saw',{f1:55,r:.05});nz(b,.12,.2,.3,{dec:.07,lp:.6})},
 cloud:(b)=>{nz(b,0,.22,.3,{dec:.1,lp:.12,sweep:.3});vb(b,0,.18,700,.2,'sin',{f1:420,r:.05});vb(b,.04,.14,1100,.1,'sin',{f1:800,r:.04})},
 boost:(b)=>{nz(b,0,.34,.55,{dec:.2,lp:.18,sweep:.5});vb(b,0,.3,160,.35,'pulse',{duty:.25,f1:560,r:.04,vib:.03,vibf:30});vb(b,0,.3,320,.15,'saw',{f1:900,r:.04})},
 noboost:(b)=>{vb(b,0,.07,120,.45,'pulse',{duty:.5,r:.01});vb(b,.1,.1,95,.45,'pulse',{duty:.5,r:.02})},
 bone:(b)=>{vb(b,0,.06,988,.32,'pulse',{duty:.25,r:.01});vb(b,.06,.14,1319,.32,'pulse',{duty:.25,r:.07,sus:.5,dec:.1})},
 gold:(b)=>{[784,988,1175,1568].forEach((f,i)=>vb(b,i*.055,.1,f,.3,'pulse',{duty:.25,r:.06}))},
 stomp:(b)=>{vb(b,0,.14,520,.5,'pulse',{duty:.5,f1:110,r:.03});nz(b,0,.07,.5,{dec:.03,lp:.4});vb(b,.05,.12,200,.4,'sin',{f1:70,r:.04});vb(b,.09,.1,880,.2,'pulse',{duty:.25,f1:1320})},
 hurt:(b)=>{vb(b,0,.4,520,.45,'saw',{f1:110,vib:.05,vibf:24,r:.08});nz(b,0,.18,.35,{dec:.08,lp:.5})},
 yelp:(b)=>{vb(b,0,.07,700,.4,'pulse',{duty:.25,f1:1150,r:.01});vb(b,.07,.12,1150,.4,'pulse',{duty:.25,f1:620,r:.05,vib:.03,vibf:30})},
 shield:(b)=>{vb(b,0,.12,1200,.3,'sin',{f1:1900,r:.06});vb(b,.04,.2,1800,.2,'sin',{f1:900,r:.1,vib:.02,vibf:18});nz(b,0,.05,.2,{hp:1,dec:.02})},
 die:(b)=>{vb(b,0,.9,620,.42,'pulse',{duty:.25,f1:55,vib:.04,vibf:7,r:.15})},
 shoot:(b)=>{vb(b,0,.14,820,.3,'pulse',{duty:.25,f1:300,r:.03})},
 warn:(b)=>{vb(b,0,.07,880,.3,'pulse',{duty:.5,r:.01});vb(b,.09,.07,880,.3,'pulse',{duty:.5,r:.02})},
 click:(b)=>{vb(b,0,.04,660,.3,'pulse',{duty:.5,r:.01})},
 back:(b)=>{vb(b,0,.05,420,.3,'pulse',{duty:.5,r:.015})},
 buy:(b)=>{[523,659,784,1047].forEach((f,i)=>vb(b,i*.07,.14,f,.3,'pulse',{duty:.25,r:.08}));nz(b,.2,.18,.15,{hp:1,dec:.08})},
 star:(b)=>{[659,784,988,1319,1568].forEach((f,i)=>vb(b,i*.09,.2,f,.3,'pulse',{duty:.125,r:.1,sus:.5,dec:.15}))},
 win:(b)=>{const n=[523,659,784,1047,784,1047,1319];const t=[0,.11,.22,.33,.5,.61,.75];n.forEach((f,i)=>{vb(b,t[i],i===6?.5:.14,f,.3,'pulse',{duty:.25,r:.08});vb(b,t[i],i===6?.5:.14,f/2,.2,'tri',{r:.08})})},
 rocket:(b)=>{nz(b,0,1.6,.5,{dec:.9,lp:.15,sweep:.6});vb(b,0,1.5,90,.3,'saw',{f1:480,r:.2,vib:.03,vibf:26});vb(b,0,1.5,180,.15,'pulse',{duty:.25,f1:900,r:.2})},
 bark:(b)=>{vb(b,0,.09,330,.5,'pulse',{duty:.25,f1:210,r:.02});nz(b,0,.05,.25,{dec:.02,lp:.5});vb(b,.15,.1,360,.5,'pulse',{duty:.25,f1:220,r:.03});nz(b,.15,.05,.25,{dec:.02,lp:.5})},
 respawn:(b)=>{vb(b,0,.09,600,.2,'sin',{f1:1000,r:.05})},
 jingle:(b)=>{[659,659,784,988,988,1319].forEach((f,i)=>vb(b,i*.09,.12,f,.3,'pulse',{duty:.25,r:.06}))},
 pause:(b)=>{vb(b,0,.08,500,.3,'pulse',{duty:.5,f1:350,r:.02})},
 hop:(b)=>{vb(b,0,.1,440,.22,'tri',{f1:640,r:.03})}};
const SFX_LEN={land:.2,spring:.5,crumble:.7,cloud:.45,boost:.6,noboost:.4,bone:.35,gold:.5,stomp:.4,hurt:.7,yelp:.4,shield:.5,die:1.4,shoot:.3,warn:.3,click:.2,back:.2,buy:.7,star:.9,win:1.5,rocket:2.2,bark:.5,respawn:.3,jingle:.8,pause:.2,hop:.25};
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

/* Rocket Pup Hop - pixel renderer: canvas, bitmap font, backgrounds, platforms, enemies, pup + outfits, particles, HUD */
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

/* ---------- backgrounds ---------- */
const SKY=[ // [top,bottom] per biome
 ['#4fb4f2','#c8f1ff'],['#4a3a86','#ff9b62'],['#2a78e0','#8fd8ff'],['#07031c','#241250']];
const BOUND=[0,200,450,800];
function skyAt(m){ // blend between biome palettes across +-35 m of each boundary
 let i=biomeAt(m);const b=BOUND[i],nb=BOUND[i+1];let t=0,a=i,c=i;
 if(nb!==undefined&&m>nb-35){c=i+1;t=(m-(nb-35))/70}
 else if(i>0&&m<b+35){a=i-1;c=i;t=(m-(b-35))/70}
 t=clamp(t,0,1);return[mix(SKY[a][0],SKY[c][0],t),mix(SKY[a][1],SKY[c][1],t)]}
function bAlpha(i,m,pad){const f=BOUND[i]-pad,to=(BOUND[i+1]===undefined?1e9:BOUND[i+1])+pad;return clamp((m-f)/pad,0,1)*clamp((to-m)/pad,0,1)}
const hash2=(a,b)=>{let h=Math.imul(a|0,374761393)+Math.imul(b|0,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
function cloudBlob(x,y,s,col,sh){const w=Math.round(18*s),h=Math.round(6*s);
 R(x+3*s,y+h*.35,w-6*s,h*.65,col);R(x+w*.18,y,w*.38,h*.7,col);R(x+w*.5,y+h*.1,w*.3,h*.6,col);if(sh)R(x+3*s,y+h-1.5*s,w-6*s,1.5*s,sh)}
function drawBG(camY,t,vm){
 const m=vm!=null?vm:Math.max(0,-camY/PPM);const [top,bot]=skyAt(m);const N=22;
 for(let i=0;i<N;i++){const f=i/(N-1);R(0,Math.floor(i*H/N),W,Math.ceil(H/N)+1,mix(top,bot,Math.pow(f,1.15)))}
 const sc=-camY; // positive when climbing
 // stars (dusk onward, full in space)
 const starA=clamp((m-260)/60,0,1)*.35+clamp((m-700)/160,0,1)*.65;
 if(starA>0){for(let i=0;i<70;i++){const x=hash2(i,1)*W,py=(sc*(.04+.06*hash2(i,2)))%H,y=((hash2(i,3)*H+py)%H+H)%H,tw_=.5+.5*Math.sin(t*(1+hash2(i,4)*3)+i);
   if(tw_*starA>.3){const c=hash2(i,5)<.2?'#ffe9a8':'#ffffff';R(x,y,1,1,c);if(hash2(i,6)<.12&&starA>.5){R(x-1,y,3,1,c);R(x,y-1,1,3,c)}}}}
 // sun / moon
 const sunA=clamp(1-(m-120)/160,0,1);if(sunA>0){const sy=60+sc*.12;if(sy<H+30){const sx=W-52;R(sx-9,sy-9,18,18,mix('#ffe27a',top,1-sunA));R(sx-7,sy-11,14,22,mix('#ffe27a',top,1-sunA));R(sx-11,sy-7,22,14,mix('#ffe27a',top,1-sunA));R(sx-6,sy-6,12,12,mix('#fff6c2',top,1-sunA))}}
 const duskA=bAlpha(1,m,50);if(duskA>.05){const sy=H*.62+sc*.1-200*0;R(0,Math.min(H,Math.max(0,H*.78)),W,0,'#000')}
 // clouds
 const ca=Math.max(bAlpha(0,m,40)*.7,bAlpha(1,m,40)*.35,bAlpha(2,m,60));
 if(ca>.05){const n=bAlpha(2,m,60)>.3?9:5;for(let i=0;i<n;i++){const par=.25+.3*hash2(i,9),span=H+120;const y0=((hash2(i,7)*span+sc*par)%span+span)%span-50;const x0=((hash2(i,8)*(W+80)+t*(3+4*hash2(i,10))*(i%2?1:-1))%(W+80)+W+80)%(W+80)-40;
   const s=.8+hash2(i,11)*1.3;cloudBlob(Math.round(x0),Math.round(y0),s,mix('#ffffff',top,.12*(1-ca)+ (m>260&&m<450?.45:0)),mix('#cfe6ff',top,.2))}}
 // backyard scenery (anchored near ground)
 if(m<260){const a=1;const gy=H-70+sc*.55;// hills
  if(gy<H+60){for(let i=0;i<7;i++){const hx=i*40-20,hh=22+hash2(i,20)*14;R(hx,gy-hh,46,hh+60,'#7ed36a');R(hx+6,gy-hh-4,34,6,'#7ed36a')}}
  const hy=H-48+sc*.8;if(hy<H+80){ // far trees
   for(let i=0;i<4;i++){const x=10+i*60+hash2(i,30)*20;R(x+8,hy-26,6,26,'#6b4527');R(x,hy-44,22,22,'#3f9a45');R(x+4,hy-52,14,10,'#4fb455');R(x+3,hy-38,5,5,'#63c767')}}
  const fy=H-26+sc;if(fy<H+60){ // house + fence + ground
   R(130,fy-72,70,62,'#e8c07a');R(130,fy-72,70,3,'#c9965a');R(126,fy-86,78,16,'#b5473a');R(132,fy-96,66,10,'#b5473a');R(140,fy-104,10,12,'#8f3a30');
   R(142,fy-56,14,14,'#8fd6ff');R(142,fy-56,14,2,'#fff');R(172,fy-56,14,14,'#8fd6ff');R(172,fy-56,14,2,'#fff');R(160,fy-38,16,28,'#7a4a2a');R(173,fy-24,2,2,'#ffd23c');
   for(let x=-6;x<W+6;x+=11){R(x,fy-14,7,18,'#fff4dc');R(x,fy-14,7,2,'#e7d4ad');R(x+1,fy-16,5,2,'#fff4dc')}R(0,fy-9,W,3,'#e7d4ad');R(0,fy-3,W,3,'#e7d4ad');
   R(0,fy+4,W,80,'#58b947');R(0,fy+4,W,3,'#76d95e');R(0,fy+26,W,60,'#8a5a34');for(let x=0;x<W;x+=9)R(x+(x*7%5),fy+10,2,2,'#3d8f34')}}
 // rooftops: skyscraper columns
 const ra=bAlpha(1,m,60);if(ra>.04){for(let i=0;i<5;i++){const bw=34+hash2(i,40)*14,bx=i*46-12+hash2(i,41)*10,par=.5+.15*(i%2);
   const top0=(230+hash2(i,42)*200)*PPM*par*.6;const ty=H*.5-(top0*0)+0;const off=sc*par*.55;const topY=-(200*PPM*par*.55)+H*.55-hash2(i,43)*80*0+ -(hash2(i,42)*220)*PPM*.12;
   const yy=topY+off;const col=mix(i%2?'#2c2652':'#3a2f66',top,.2);
   ctx_building(bx,yy,bw,col,ra,i,t)}}
 // space: planets
 const spa=bAlpha(3,m,80);if(spa>.04){const py=70+((sc-800*PPM)*.05);if(py>-60&&py<H+60){const px=40;cx.globalAlpha=spa;R(px-18,py-14,36,28,'#9a63e8');R(px-14,py-18,28,36,'#9a63e8');R(px-10,py-10,14,8,'#b98af5');R(px-14,py+4,20,5,'#7b45c9');R(px-30,py-2,60,4,'#ffd9a0');cx.globalAlpha=1}
  const py2=250+((sc-800*PPM)*.09)%700-100;{cx.globalAlpha=spa;R(150,py2-9,18,18,'#cfd6e8');R(153,py2-12,12,24,'#cfd6e8');R(154,py2-5,4,4,'#98a3bd');R(160,py2+2,5,5,'#98a3bd');cx.globalAlpha=1}}
}
function ctx_building(bx,yy,bw,col,a,i,t){cx.globalAlpha=a;R(bx,yy,bw,H*3,col);R(bx-1,yy-3,bw+2,3,mix(col,'#ffffff',.12));
 for(let wy=0;wy<H+20;wy+=10){const y=(Math.floor(yy)%10+10)%10+wy;if(y<yy+6)continue;for(let wx=4;wx<bw-5;wx+=9){const lit=hash2(Math.floor((y-yy)/10)+i*50,wx)<.45;R(bx+wx,y,5,6,lit?'#ffd877':mix(col,'#000000',.25))}}
 if(i%2===0){R(bx+bw*.5-1,yy-14,2,11,'#1a1530');R(bx+bw*.5-5,yy-11,10,1,'#1a1530')}cx.globalAlpha=1}

/* ---------- platforms ---------- */
const PAL=[
 {top:'#5fd44f',hi:'#8ef07a',body:'#a8693a',dk:'#7d4a28',dot:'#4a2f18'},
 {top:'#e2634a',hi:'#ff9a7d',body:'#a83f31',dk:'#74281f',dot:'#511a15'},
 {top:'#ffe9a8',hi:'#ffffff',body:'#e0ae62',dk:'#a97a3b',dot:'#7a5224'},
 {top:'#7ee8ff',hi:'#d6faff',body:'#3d4c80',dk:'#27325c',dot:'#ffd23c'}];
function drawPlat(pl,sy,bi,t){
 if(pl.gone)return;const P=PAL[bi],x=Math.round(pl.x-pl.w/2),y=Math.round(sy),w=Math.round(pl.w);
 let a=1;if(pl.born>0)a=1-pl.born*2;cx.globalAlpha=Math.max(.2,a);
 if(pl.type==='cloud'){const fade=pl.crumbling?clamp(pl.t/.42,0,1):1;cx.globalAlpha=Math.min(cx.globalAlpha,.35+.65*fade);
  R(x+2,y-1,w-4,6,'#ffffff');R(x,y+1,w,4,'#ffffff');R(x+4,y-4,w*.35,5,'#ffffff');R(x+w*.5,y-5,w*.3,6,'#ffffff');R(x+2,y+4,w-4,2,'#bfe0ff');R(x+6,y+5,w-12,1,'#9cc8f5');cx.globalAlpha=1;return}
 let jx=0;if(pl.crumbling)jx=Math.round(Math.sin(t*90)*1);
 if(pl.fall){cx.globalAlpha=.8}
 const xx=x+jx;
 R(xx-1,y-1,w+2,9,OUT);
 R(xx,y,w,2,P.top);R(xx,y,w,1,P.hi);R(xx,y+2,w,5,P.body);R(xx,y+6,w,1,P.dk);
 for(let i=3;i<w-2;i+=7){R(xx+i,y+3,1,2,P.dot)}
 if(bi===0){for(let i=1;i<w-1;i+=4)R(xx+i,y+2,1,1,P.top)}
 if(bi===1){for(let i=0;i<w;i+=6)R(xx+i,y+2,1,5,P.dk)}
 if(bi===3){R(xx+3,y+3,2,2,(Math.floor(t*2+pl.x)%2)?'#ff4d6d':'#ffd23c');R(xx+w-5,y+3,2,2,'#7ee8ff')}
 if(pl.type==='moving'){for(let i=0;i<w;i+=6){R(xx+i,y+5,3,2,'#ffd23c')}R(xx-1,y+2,2,4,'#ffd23c');R(xx+w-1,y+2,2,4,'#ffd23c')}
 if(pl.type==='crumble'){R(xx,y+2,w,5,mix(P.body,'#ffffff',.18));R(xx+w*.3,y,2,7,OUT);R(xx+w*.3+2,y+2,2,3,OUT);R(xx+w*.65,y+1,2,6,OUT);R(xx+w*.65-2,y+3,2,2,OUT)}
 if(pl.type==='spring'){const cmp=pl.t>0?clamp(pl.t/.3,0,1):0;const sh=Math.round(7-cmp*4),cxm=Math.round(pl.x);
  R(cxm-8,y-1-0,16,2,'#ffd23c');R(cxm-8,y-1,16,1,'#fff2a0');for(let i=0;i<sh;i+=2){R(cxm-5,y-2-i,10,1,OUT);R(cxm-4,y-2-i,8,1,i%4?'#dfe6f2':'#ff5a5a')}R(cxm-8,y-3-sh,16,3,OUT);R(cxm-7,y-3-sh,14,2,'#ff5a5a');R(cxm-7,y-3-sh,14,1,'#ff9a9a')}
 cx.globalAlpha=1}

/* ---------- pickups & enemies ---------- */
function drawBone(x,y,v,t){const bob=Math.round(Math.sin(t*4+x*.1)*1);x=Math.round(x);y=Math.round(y)+bob;
 if(v>1){const c=(Math.floor(t*6)%2)?'#ffe45a':'#ffc21c';R(x-5,y-3,10,6,OUT);R(x-4,y-2,8,4,c);R(x-6,y-4,3,3,OUT);R(x-5,y-3,2,2,c);R(x-6,y+1,3,3,OUT);R(x-5,y+1,2,2,c);R(x+3,y-4,3,3,OUT);R(x+3,y-3,2,2,c);R(x+3,y+1,3,3,OUT);R(x+3,y+1,2,2,c);R(x-2,y-1,2,1,'#fff7c2');return}
 R(x-4,y-2,8,4,OUT);R(x-3,y-1,6,2,'#fff6e8');R(x-5,y-3,3,3,OUT);R(x-4,y-2,2,2,'#fff6e8');R(x-5,y,3,3,OUT);R(x-4,y,2,2,'#fff6e8');R(x+2,y-3,3,3,OUT);R(x+2,y-2,2,2,'#fff6e8');R(x+2,y,3,3,OUT);R(x+2,y,2,2,'#fff6e8');R(x-2,y,3,1,'#d8c9b0')}
function drawHaz(h,sy,bi,t,pup){
 const x=Math.round(h.x),y=Math.round(sy);
 if(h.k==='mailbox'){const wind=h.state==='wind',sh=wind?Math.round(Math.sin(t*60)):0,col=bi===3?'#9a63e8':'#3a72e0',dk=bi===3?'#6b3fb5':'#27529e';
  R(x-1+sh,y-4,3,4,'#6b4a2a');R(x-7+sh,y-14,14,10,OUT);R(x-6+sh,y-13,12,8,col);R(x-5+sh,y-15,10,2,OUT);R(x-4+sh,y-14,8,2,col);R(x-6+sh,y-6,12,2,dk);
  R(x+6+sh,y-13,2,8,OUT);R(x+7+sh,wind?y-17:y-11,4,3,'#ff4d4d');R(x+7+sh,wind?y-17:y-11,4,1,'#ff9a9a');
  R(x-5+sh,y-12,4,4,'#fff');R(x+0+sh,y-12,4,4,'#fff');R(x-3+sh,y-11,2,3,OUT);R(x+0+sh,y-11,2,3,OUT);R(x-6+sh,y-13,5,1,OUT);R(x-2+sh,y-12,1,1,OUT);R(x+1+sh,y-12,1,1,OUT);R(x+3+sh,y-13,2,1,OUT);
  R(x-4+sh,y-7,8,2,'#22121f');if(wind){R(x-3+sh,y-7,2,1,'#fff');R(x+1+sh,y-7,2,1,'#fff')}return}
 if(h.k==='squirrel'){const wind=h.state==='wind',fl=h.dir||1,jit=wind?Math.round(Math.sin(t*50)):0;
  R(x-6+jit,y-14,12,14,OUT);R(x-5+jit,y-13,10,12,'#b9783c');R(x-5+jit,y-8,10,3,'#d9a05f');
  const tx=x+(x<W/2?-9:6);R(tx-1,y-18,7,18,OUT);R(tx,y-17,5,16,'#cf8a46');R(tx+1,y-20,4,4,OUT);R(tx+1,y-19,3,3,'#e6a35f');
  R(x-5+jit,y-17,10,6,OUT);R(x-4+jit,y-16,8,5,'#b9783c');R(x-4+jit,y-18,3,3,OUT);R(x-3+jit,y-17,1,2,'#d9a05f');R(x+1+jit,y-18,3,3,OUT);R(x+1+jit,y-17,1,2,'#d9a05f');
  R(x-3+jit,y-15,3,3,'#fff');R(x+1+jit,y-15,3,3,'#fff');R(x-2+jit,y-14,1,2,OUT);R(x+2+jit,y-14,1,2,OUT);R(x-4+jit,y-16,4,1,OUT);R(x+1+jit,y-16,4,1,OUT);
  R(x-1+jit,y-12,2,1,OUT);if(wind){R(x+(x<W/2?5:-9),y-22+jit,4,5,OUT);R(x+(x<W/2?6:-8),y-21+jit,2,3,'#9a6a2c')}return}
 if(h.k==='vacuum'){const dir=h.dir||1,sp=(bi===3);const bob=sp?Math.round(Math.sin(t*5)):0;
  R(x-9,y-8+bob,18,8,OUT);R(x-8,y-7+bob,16,6,sp?'#cfd6e8':'#8e98ad');R(x-8,y-7+bob,16,2,sp?'#ffffff':'#b8c2d8');R(x-4,y-10+bob,8,3,OUT);R(x-3,y-9+bob,6,2,'#d9e0f0');
  R(x+dir*3-1,y-6+bob,3,3,'#ff3b3b');R(x+dir*3-1,y-6+bob,1,1,'#fff');R(x+dir*7-1,y-2+bob,3,2,'#cfd6e8');
  if(sp){R(x-5,y+0,3,2,Math.floor(t*12)%2?'#ffb13c':'#ff6a3c');R(x+3,y+0,3,2,Math.floor(t*12)%2?'#ff6a3c':'#ffb13c')}else{R(x-7,y-1,3,2,OUT);R(x+4,y-1,3,2,OUT)}
  if(pup&&Math.abs(pup.x-x)<64&&pup.y<y&&pup.y>y-70){for(let i=0;i<4;i++){const f=((t*2+i*.25)%1);R(x+(pup.x-x)*(1-f)*.8*0+ (Math.sin(i*3)*8)*(f),y-12-f*50,1,1,'#fff')}}return}
 if(h.k==='bird'){const dir=h.vx>=0?1:-1,fl=Math.floor(t*9)%2,col=bi===3?'#ff7bd0':bi===1?'#d6523a':'#3a7ae0',bi2=bi===3?'#b84a96':bi===1?'#9c3626':'#2a56a8';
  R(x-6,y-9,12,8,OUT);R(x-5,y-8,10,6,col);R(x-5,y-4,10,2,'#fff3dc');R(x+dir*6-1,y-7,4,3,OUT);R(x+dir*6,y-6,3,2,'#ffc83c');
  R(x+dir*2-1,y-8,3,3,'#fff');R(x+dir*3,y-7,1,2,OUT);R(x+dir*1-1,y-9,4,1,OUT);
  if(fl){R(x-3,y-14,6,5,OUT);R(x-2,y-13,4,4,bi2)}else{R(x-3,y-3,6,4,OUT);R(x-2,y-3,4,3,bi2)}
  R(x-dir*7-1,y-8,3,3,OUT);R(x-dir*7,y-7,2,2,bi2);return}
 if(h.k==='meteor'){const r=7;R(x-r,y-r*2+2,r*2,r*2,OUT);R(x-r+1,y-r*2+3,r*2-2,r*2-2,'#8c7b6e');R(x-r+1,y-r*2+3,r*2-2,3,'#b5a496');R(x-3,y-8,4,4,'#5e5148');R(x+2,y-5,3,3,'#5e5148');
  for(let i=1;i<5;i++){R(x-h.vx*.02*i*4+(-3),y-r*2-i*4+((Math.floor(t*14)+i)%2)*1,6-i,3,i<3?'#ffb13c':'#ff6a3c')}return}}
function drawProj(q,sy,t){const x=Math.round(q.x),y=Math.round(sy);
 if(q.k==='acorn'){R(x-3,y-4,6,7,OUT);R(x-2,y-3,4,2,'#6b4a2a');R(x-2,y-1,4,3,'#c68a46');R(x-1,y+2,2,1,OUT)}
 else{R(x-4,y-3,8,6,OUT);R(x-3,y-2,6,4,'#fff');R(x-3,y-2,6,1,'#dfe6f2');R(x-1,y-1,2,2,'#ff4d4d');R(x-3,y-2,2,1,'#c9d2e6')}}

/* Rocket Pup Hop - pup, outfits, particles, HUD */
const FUR='#e3a45a',FUR2='#bd7a35',FURD='#8a5223',WHT='#fff3dc';
const PACKC={cardboard:['#c99a58','#9a6e36','#e0b878'],foil:['#d8dde8','#9aa3b8','#ffffff'],soda:['#3a8fe8','#2765b5','#9bd3ff'],rainbow:['#ff5a5a','#5a8fff','#ffd23c'],neon:['#222244','#101028','#19f0ff'],gold:['#ffd23c','#c9962a','#fff2a0']};
function flameCols(id,t){return id==='soda'?['#e9fbff','#7fd3ff','#3a8fe8']:id==='neon'?['#ffffff','#19f0ff','#ff3df0']:id==='gold'?['#ffffff','#fff08a','#ffc21c']:id==='rainbow'?(Math.floor(t*12)%2?['#fff','#ff9aef','#7a7aff']:['#fff','#ffe45a','#ff7a3a']):['#fff2a0','#ffb13c','#ff5a1f']}
/* draw the pup with its feet at (fx,fy).  o: {face,vy,boostT,squash,t,hat,cape,pack,dead,spin,blink,tongue,flame,scaleX} */
function drawPup(fx,fy,o){
 const f=o.face||1,t=o.t||0,vy=o.vy||0,sq=o.squash||0;
 fx=Math.round(fx);fy=Math.round(fy);
 const rise=vy<-60,fall=vy>120;
 const legL=sq>.3?1:rise?2:fall?4:3;      // leg length
 const bodyH=sq>.3?6:7;
 const by=fy-legL-bodyH;                    // body top
 const hy=by-8;                             // head top
 const wag=Math.round(Math.sin(t*18))*1;
 // flame (behind everything)
 const pk=o.pack||'cardboard';
 if(o.flame){const fc=flameCols(pk,t),n=2+Math.floor(Math.random()*2),px=fx-f*6;
  R(px-2,by+6,5,n+4,fc[2]);R(px-1,by+6,3,n+7,fc[1]);R(px,by+6,1,n+4,fc[0])}
 // cape
 if(o.cape&&o.cape!=='none')drawCape(o.cape,fx,by,f,rise,fall,t);
 // jetpack
 const pc=PACKC[pk]||PACKC.cardboard;
 const jx=fx-f*7-(f>0?2:-1)+ (f>0?0:0);
 {const jxx=f>0?fx-9:fx+5;R(jxx-1,by-1,6,11,OUT);R(jxx,by,4,9,pc[0]);R(jxx,by,1,9,pc[2]);R(jxx+3,by,1,9,pc[1]);
  if(pk==='rainbow'){R(jxx,by+1,4,2,'#ff5a5a');R(jxx,by+3,4,2,'#ffd23c');R(jxx,by+5,4,2,'#5aff8f');R(jxx,by+7,4,2,'#5a8fff')}
  else if(pk==='soda'){R(jxx,by+3,4,3,'#ffffff');R(jxx+1,by+4,2,1,'#e23a3a')}
  else if(pk==='neon'){R(jxx+1,by+1,2,7,'#19f0ff');R(jxx,by+8,4,1,'#ff3df0')}
  else if(pk==='gold'){R(jxx,by+4,4,1,'#fff2a0');R(jxx-1,by+8,1,3,'#ffd23c');R(jxx+4,by+8,1,3,'#ffd23c')}
  else if(pk==='cardboard'){R(jxx,by+4,4,1,pc[1]);R(jxx+1,by+6,2,1,'#e23a3a')}
  else{R(jxx+1,by+2,1,5,'#fff')}
  R(jxx,by+9,4,1,'#444');R(jxx+1,by+9,2,1,'#222')}
 // tail
 R(fx-f*6-(f>0?1:0)+(f>0?0:0),by+1+wag,3,3,OUT);
 {const tx=f>0?fx-8:fx+5;R(tx,by+wag,3,4,OUT);R(tx+(f>0?1:0),by+1+wag,2,2,FUR2)}
 // legs
 R(fx-4,fy-legL,3,legL,OUT);R(fx+1,fy-legL,3,legL,OUT);R(fx-3,fy-legL,2,legL-1,FUR2);R(fx+2,fy-legL,2,legL-1,FUR2);R(fx-4,fy-1,4,1,WHT);R(fx+1,fy-1,4,1,WHT);
 // body
 R(fx-5,by-1,10,bodyH+2,OUT);R(fx-4,by,8,bodyH,FUR);R(fx-4,by+bodyH-2,8,2,FUR2);R(fx-2,by+2,4,bodyH-2,WHT);
 // head (10x8): P(off,w) mirrors an x offset so the pup can face left or right
 const hxL=fx-5,P=(off,w)=>f>0?hxL+off:hxL+10-off-w,hx=hxL;
 R(hxL-1,hy-1,12,10,OUT);R(hxL,hy,10,8,FUR);R(hxL,hy+6,10,2,FUR2);
 // ears (floppy)
 const ew=rise?0:fall?-1:1,eh=6+Math.max(0,ew);
 R(hxL-2,hy-1,3,eh+1,OUT);R(hxL-1,hy,2,eh,FURD);R(hxL+9,hy-1,3,eh+1,OUT);R(hxL+9,hy,2,eh,FURD);
 // muzzle + nose + tongue
 R(P(5,6),hy+3,6,5,OUT);R(P(6,4),hy+4,4,3,WHT);R(P(8,2),hy+3,2,2,'#1b1226');
 if(o.tongue||fall){R(P(7,2),hy+7,2,2,'#ff7a95')}
 // eyes
 if(o.dead){R(P(3,3),hy+2,3,1,OUT);R(P(4,1),hy+3,1,1,OUT);R(P(3,3),hy+4,3,1,OUT)}
 else if(o.blink){R(P(3,2),hy+3,2,1,OUT)}
 else{R(P(3,2),hy+2,2,3,'#ffffff');R(P(4,1),hy+3,1,2,'#1b1226');R(P(3,1),hy+2,1,1,'#ffffff')}
 // hat
 if(o.hat&&o.hat!=='none')drawHat(o.hat,hxL+5,hy,f,t);
 // propeller / shield handled by caller
}
function drawCape(id,fx,by,f,rise,fall,t){
 const L=rise?9:fall?5:7,wave=Math.round(Math.sin(t*14));
 const x0=fx-f*4,dirx=-f;
 const cols=id==='red'?['#e23a3a','#a82525']:id==='blue'?['#3a8fe8','#2765b5']:id==='green'?['#4fc45a','#2f8f3a']:id==='gold'?['#ffd23c','#c9962a']:id==='star'?['#2a2a6a','#15153d']:id==='flame'?(Math.floor(t*10)%2?['#ff7a1f','#ffd23c']:['#ffb13c','#ff4d1f']):['#ff5a5a','#5a8fff'];
 for(let i=0;i<L;i++){const w=3+Math.floor(i*.5)+ (i>3?wave:0);const x=dirx>0?x0:x0-w+1;const y=by+1+(rise?i:fall?-Math.floor(i*.6):i);const wv=(i>3?wave:0)*dirx;
  let c=cols[i%2===0?0:1];if(id==='rainbow')c=['#ff5a5a','#ffb13c','#ffe45a','#5aff8f','#5a8fff','#b55aff','#ff5a9f'][i%7];
  const xx=Math.round(x+dirx*(1+Math.floor(i*.6))+wv);R(xx-1,y,w+2,2,OUT);R(xx,y,w,2,c)}
 if(id==='star'){for(let i=0;i<3;i++)R(x0+dirx*(2+i*2),by+2+i*2,1,1,'#fff')}}
function drawHat(id,cxm,hy,f,t){
 const x=Math.round(cxm);
 switch(id){
  case'party':for(let i=0;i<7;i++){const w=2+i;R(x-Math.floor(w/2)-1,hy-8+i,w+2,1,OUT);}for(let i=0;i<7;i++){const w=2+i;R(x-Math.floor(w/2),hy-8+i,w,1,i%2?'#ffe45a':'#ff5aa5')}R(x-1,hy-10,3,3,OUT);R(x,hy-10,2,2,'#5aa8ff');R(x-5,hy-1,10,1,'#ffe45a');break;
  case'cowboy':R(x-8,hy-3,16,3,OUT);R(x-7,hy-2,14,1,'#9a6a35');R(x-4,hy-8,8,6,OUT);R(x-3,hy-7,6,5,'#b9803f');R(x-3,hy-4,6,1,'#7a4f22');R(x-8,hy-4,2,2,OUT);R(x+6,hy-4,2,2,OUT);break;
  case'chef':R(x-5,hy-10,10,10,OUT);R(x-4,hy-9,8,8,'#ffffff');R(x-6,hy-8,4,4,'#ffffff');R(x+2,hy-8,4,4,'#ffffff');R(x-4,hy-3,8,2,'#e6e9f2');break;
  case'prop':R(x-5,hy-4,10,5,OUT);R(x-4,hy-3,8,4,'#e23a3a');R(x-4,hy-3,8,1,'#ff7a7a');R(x-1,hy-6,2,3,OUT);const pw=Math.round(Math.abs(Math.sin(t*28))*7)+1;R(x-pw-1,hy-8,pw*2+2,3,OUT);R(x-pw,hy-7,pw*2,1,'#5aa8ff');break;
  case'pirate':R(x-8,hy-4,16,5,OUT);R(x-7,hy-3,14,3,'#1d1d28');R(x-4,hy-7,8,5,OUT);R(x-3,hy-6,6,4,'#1d1d28');R(x-1,hy-5,2,2,'#ffffff');R(x-1,hy-3,2,1,'#ffffff');R(x-7,hy-2,3,1,'#ffd23c');break;
  case'wizard':for(let i=0;i<10;i++){const w=2+Math.floor(i*.9);R(x-Math.floor(w/2)-1+Math.round(Math.sin(i*.3)*(10-i)*.15),hy-12+i,w+2,1,OUT)}for(let i=0;i<10;i++){const w=2+Math.floor(i*.9);R(x-Math.floor(w/2)+Math.round(Math.sin(i*.3)*(10-i)*.15),hy-12+i,w,1,'#7a45c9')}R(x-8,hy-2,16,3,OUT);R(x-7,hy-2,14,2,'#5b2fa8');R(x-1,hy-6,2,2,'#ffe45a');R(x+1,hy-9,1,1,'#ffe45a');break;
  case'helmet':R(x-8,hy-5,17,17,'rgba(0,0,0,0)');cx.globalAlpha=.4;R(x-7,hy-4,15,13,'#bfefff');cx.globalAlpha=1;R(x-7,hy-5,15,1,OUT);R(x-8,hy-4,1,14,OUT);R(x+8,hy-4,1,14,OUT);R(x-7,hy+10,15,1,OUT);R(x-6,hy-3,3,2,'#ffffff');R(x-6,hy-1,1,3,'#ffffff');R(x-8,hy+9,17,2,'#cfd6e8');break;
  case'crown':R(x-6,hy-4,13,5,OUT);R(x-5,hy-3,11,3,'#ffd23c');R(x-6,hy-7,3,4,OUT);R(x-5,hy-6,1,3,'#ffd23c');R(x-1,hy-8,3,5,OUT);R(x,hy-7,1,4,'#ffd23c');R(x+4,hy-7,3,4,OUT);R(x+5,hy-6,1,3,'#ffd23c');R(x,hy-2,1,1,'#e23a3a');R(x-3,hy-2,1,1,'#3a8fe8');R(x+3,hy-2,1,1,'#3aff8a');break;}}

/* ---------- particles ---------- */
const PT=[];let shake=0,flash=0,flashCol='#fff';
function spawn(n,x,y,o){for(let i=0;i<n&&PT.length<420;i++){const a=(o.a0!=null?o.a0:0)+Math.random()*(o.a1!=null?o.a1:6.283),s=(o.s0||10)+Math.random()*(o.s1||30);
  PT.push({x:x+(Math.random()-.5)*(o.sx||0),y:y+(Math.random()-.5)*(o.sy||0),vx:Math.cos(a)*s+(o.vx||0),vy:Math.sin(a)*s+(o.vy||0),g:o.g||0,life:(o.l0||.3)+Math.random()*(o.l1||.3),max:0,col:o.cols?o.cols[(Math.random()*o.cols.length)|0]:(o.col||'#fff'),sz:o.sz||1,sq:!!o.sq})}
 for(const p of PT)if(!p.max)p.max=p.life}
function floatText(s,x,y,col){PT.push({txt:s,x,y,vx:0,vy:-26,g:0,life:.8,max:.8,col:col||'#fff'})}
function stepParticles(dt){for(let i=PT.length-1;i>=0;i--){const p=PT[i];p.life-=dt;if(p.life<=0){PT.splice(i,1);continue}p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}
 if(shake>0)shake=Math.max(0,shake-dt*14);if(flash>0)flash=Math.max(0,flash-dt*3)}
function drawParticles(camY){for(const p of PT){const sy=p.y-camY,a=clamp(p.life/p.max*1.5,0,1);cx.globalAlpha=a;
  if(p.txt){T(p.txt,Math.round(p.x),Math.round(sy),1,p.col,'c')}else if(p.sq){const s=p.sz*(.4+.6*p.life/p.max);R(p.x-s/2,sy-s/2,s,s,p.col)}else R(p.x,sy,p.sz,p.sz,p.col);cx.globalAlpha=1}}

/* Rocket Pup Hop - immediate-mode pixel UI + all menu screens */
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
function backBtn(cb,label){btn('back',W/2-40,H-30,80,22,label||'BACK',()=>{Audio_.play('back');cb()},{col:'grey',sc:2})}
const offY=()=>Math.max(0,(H-384)/2);

/* ---------- screens ---------- */
function bgMenu(){const t=G.t;drawBG(-(10+Math.sin(t*.3)*8),t,2)}
function scrTitle(){
 bgMenu();dim(.12);const oy=offY(),t=G.t;
 T('ROCKET',W/2,14+oy*.4,5,'#ffd23c','c',{c:'#a83f31'});T('PUP HOP',W/2,50+oy*.4,5,'#ffffff','c',{c:'#2b5cb0'});
 // mascot
 const by=Math.abs(Math.sin(t*3.2)),py=118+oy*.8-by*22;
 cx.save();cx.translate(W/2,py+34);cx.scale(2,2);
 drawPup(0,0,{face:1,vy:Math.cos(t*3.2)*-300,t,hat:SAVE.eq.hat,cape:SAVE.eq.cape,pack:SAVE.eq.pack,flame:by>.85,blink:(t%3)<.12,tongue:true});cx.restore();
 R(W/2-20,py+36+oy*0,40,4,'#58b947');R(W/2-20,py+40,40,3,'#8a5a34');
 const y0=170+oy;
 btn('endless',20,y0,W-40,28,'PLAY ENDLESS',()=>openPrerun('endless',0),{col:'yellow',sc:2,icon:iconPlay});
 btn('chal',20,y0+34,W-40,28,'CHALLENGE',()=>{Audio_.play('click');G.screen='levels'},{col:'green',sc:2,sub:null});
 const half=(W-48)/2;
 btn('shop',20,y0+68,half,24,'SHOP',()=>{Audio_.play('click');G.screen='shop'},{col:'blue',sc:2});
 btn('daily',28+half,y0+68,half,24,'DAILY',()=>{Audio_.play('click');G.screen='daily'},{col:'orange',sc:2});
 if(dailyReady()){const bx=28+half+half-4,by2=y0+68;R(bx-1,by2-3,9,9,OUT);R(bx,by2-2,7,7,'#ff3b3b');T('!',bx+4,by2-1,1,'#fff','c',null)}
 btn('set',20,y0+98,half,20,'SETTINGS',()=>{Audio_.play('click');G.screen='settings'},{col:'grey',sc:1});
 btn('how',28+half,y0+98,half,20,'HOW TO PLAY',()=>{Audio_.play('click');G.screen='how'},{col:'grey',sc:1});
 // status line
 iconBone(14,H-32);T(fmt(SAVE.bones),22,H-35,1,'#fff7c2','l');T('BEST '+fmt(SAVE.best)+'M',W-8,H-35,1,'#bfe6ff','r');
 T('MADE BY RETROGAMINGDAD',W/2,H-19,1,'#ffd23c','c',{c:'#7a3a1a'});T('V'+VERSION,W/2,H-8,1,'#8fa4d8','c',null)}

function dailyReady(){const m=missionFor(SAVE.daily.d);return SAVE.daily.prog>=m.goal&&!SAVE.daily.claimed}

function openPrerun(mode,level){Audio_.play('click');G.pre={mode,level};G.screen='prerun'}
function scrPrerun(){bgMenu();dim(.5);const oy=offY();const pr=G.pre;const L=pr.level?levelParams(pr.level):null;
 const y=84+oy;panel(14,y,W-28,L?190:168);
 if(L){T('LEVEL '+pr.level,W/2,y+8,2,'#ffd23c','c');T(L.name,W/2,y+26,1,'#fff','c');T('GOAL '+L.goal+'M  '+BIOMES[L.biome].name,W/2,y+38,1,'#bfe6ff','c');
  const st=SAVE.stars[pr.level-1]||0;for(let i=0;i<3;i++)iconStar(W/2-18+i*18,y+58,i<st,1.4);
  T('* REACH THE FLAG',22,y+78,1,'#fff','l');T('* 60% OF BONES',22,y+90,1,'#fff','l');T('* NO HEARTS LOST',22,y+102,1,'#fff','l')}
 else{T('ENDLESS',W/2,y+8,3,'#ffd23c','c');T('CLIMB AS HIGH AS YOU CAN',W/2,y+36,1,'#fff','c');T('BEST '+fmt(SAVE.best)+' M',W/2,y+50,1,'#bfe6ff','c');
  const ms=['YARD','ROOF','SKY','SPACE'];for(let i=0;i<4;i++){const bx=22+i*45;R(bx-1,y+66,43,12,OUT);R(bx,y+67,41,10,['#5fd44f','#e2634a','#7ec8ff','#4a3a86'][i]);T(ms[i],bx+20,y+69,1,'#fff','c',null);T(BOUND[i]+'M',bx+20,y+80,1,'#bfe6ff','c',null)}}
 const ry=y+(L?120:96);
 btn('rs',22,ry,W-44,28,'ROCKET START',()=>{watchRewarded('rocket_start','Free Rocket Start').then(ok=>{if(ok)startRun(pr.mode,pr.level,{headstart:true})})},{col:'orange',sc:1,sub:'WATCH AD: FREE HEADSTART',icon:iconRocket});
 btn('go',22,ry+34,W-44,26,'GO!',()=>startRun(pr.mode,pr.level,{}),{col:'green',sc:2});
 backBtn(()=>{G.screen=pr.level?'levels':'title'})}

function scrLevels(){bgMenu();dim(.55);const oy=offY()*.6;
 const tot=SAVE.stars.reduce((a,b)=>a+(b||0),0);
 T('CHALLENGE',W/2,8,3,'#ffd23c','c',{c:'#7a3a1a'});iconStar(W/2-24,36+0,1,1);T(tot+'/90',W/2-14,32,1,'#fff','l');
 const cw=38,gap=4,x0=(W-(5*cw+4*gap))/2,y0=46+oy,ch=H>=420?46:42,rowGap=H>=420?6:4;
 const cols=['#5fd44f','#e2634a','#7ec8ff','#7a63d8'];
 for(let n=1;n<=30;n++){const i=n-1,col=i%5,row=Math.floor(i/5),x=x0+col*(cw+gap),y=y0+row*(ch+rowGap);const b=n<=8?0:n<=16?1:n<=23?2:3;
  const unl=n===1||(SAVE.stars[n-2]||0)>=1,st=SAVE.stars[i]||0;
  R(x-1,y-1,cw+2,ch+2,OUT);R(x,y,cw,ch,unl?cols[b]:'#3a4268');R(x,y,cw,2,unl?mix(cols[b],'#fff',.45):'#4a5478');R(x,y+ch-3,cw,3,unl?mix(cols[b],'#000',.35):'#2a3050');
  if(unl){T(n,x+cw/2,y+6,2,'#fff','c',{c:mix(cols[b],'#000',.5)});for(let s=0;s<3;s++)iconStar(x+8+s*11,y+ch-11,s<st,.9)}else iconLock(x+cw/2,y+ch/2-2);
  UI.hits.push({id:'lv'+n,x,y,w:cw,h:ch,cb:unl?()=>openPrerun('level',n):()=>{Audio_.play('noboost');toast('BEAT LEVEL '+(n-1)+' FIRST')}})}
 backBtn(()=>{G.screen='title'})}

/* ---- shop ---- */
const SHOP_TABS=['HATS','CAPES','PACKS','UPGRADES'];
function shopList(tab){return tab===0?HATS:tab===1?CAPES:PACKS}
function slotOf(tab){return tab===0?'hat':tab===1?'cape':'pack'}
function scrShop(){bgMenu();dim(.62);const tab=G.shopTab|0;
 T('SHOP',14,8,3,'#ffd23c','l',{c:'#7a3a1a'});{const bs=fmt(SAVE.bones);T(bs,W-8,12,2,'#fff7c2','r');iconBone(W-8-tw(bs,2)-8,15)}
 // preview
 const t=G.t;cx.save();cx.translate(W/2,64);cx.scale(2,2);drawPup(0,0,{face:1,vy:0,t,hat:G.pvHat||SAVE.eq.hat,cape:G.pvCape||SAVE.eq.cape,pack:G.pvPack||SAVE.eq.pack,flame:Math.floor(t*2)%2===0,blink:(t%3)<.12});cx.restore();
 const tw_=(W-8)/4;for(let i=0;i<4;i++){const on=i===tab;btn('tab'+i,4+i*tw_,76,tw_-2,16,SHOP_TABS[i],()=>{Audio_.play('click');G.shopTab=i;UI.scroll.shop=0;G.pvHat=G.pvCape=G.pvPack=null},{col:on?'yellow':'dark',sc:1})}
 const ly=96,lh=H-ly-36;G.listRect={x:0,y:ly,w:W,h:lh};
 const items=tab===3?UPGRADES:shopList(tab);const rh=tab===3?44:36;const total=items.length*rh;const maxS=Math.max(0,total-lh);let sy=clamp(UI.scroll.shop||0,0,maxS);UI.scroll.shop=sy;G.listMax=maxS;
 cx.save();cx.beginPath();cx.rect(0,ly,W,lh);cx.clip();
 for(let i=0;i<items.length;i++){const it=items[i],y=ly+i*rh-sy;if(y>ly+lh||y+rh<ly)continue;
  panel(6,y+1,W-12,rh-3,'#1a2552');
  if(tab===3){const lv=SAVE.up[it.id]||0,max=it.max;T(it.name,12,y+6,1,'#fff','l');T(it.desc,12,y+16,1,'#9fb6ff','l');
   for(let k=0;k<max;k++){R(12+k*10,y+28,8,6,OUT);R(13+k*10,y+29,6,4,k<lv?'#4fd05a':'#39406a')}
   const full=lv>=max,cost=it.costs[lv];const can=!full&&SAVE.bones>=cost;
   btn('up'+it.id,W-76,y+7,64,rh-15,full?'MAX':fmt(cost),()=>buyUpgrade(it),{col:full?'grey':can?'green':'red',sc:1,dis:full,icon:full?null:iconBone})}
  else{const slot=slotOf(tab),own=!!SAVE.own[slot][it.id],eq=SAVE.eq[slot]===it.id;
   cx.save();cx.beginPath();cx.rect(8,Math.max(ly,y+2),34,rh-5);cx.clip();cx.translate(25,y+rh-8);const o={face:1,vy:0,t:G.t,hat:slot==='hat'?it.id:SAVE.eq.hat,cape:slot==='cape'?it.id:SAVE.eq.cape,pack:slot==='pack'?it.id:SAVE.eq.pack,flame:slot==='pack'};drawPup(0,0,o);cx.restore();
   T(it.name,48,y+7,1,'#fff','l');T(own?(eq?'EQUIPPED':'OWNED'):'',48,y+19,1,eq?'#7dff9a':'#9fb6ff','l');
   const can=SAVE.bones>=it.price;
   if(!own)btn('b'+slot+it.id,W-78,y+6,66,rh-14,fmt(it.price),()=>{buyItem(slot,it)},{col:can?'green':'red',sc:1,icon:iconBone});
   else btn('e'+slot+it.id,W-78,y+6,66,rh-14,eq?'ON':'EQUIP',()=>{equipItem(slot,it)},{col:eq?'grey':'blue',sc:1,dis:eq})}}
 cx.restore();
 if(maxS>0){const bh=Math.max(10,lh*lh/total);R(W-3,ly+(lh-bh)*(sy/maxS),2,bh,'#8fa4d8')}
 backBtn(()=>{G.screen='title';G.pvHat=G.pvCape=G.pvPack=null})}
function buyItem(slot,it){if(SAVE.bones<it.price){Audio_.play('noboost');toast('NOT ENOUGH BONES');return}SAVE.bones-=it.price;SAVE.own[slot][it.id]=1;SAVE.eq[slot]=it.id;writeSave();Audio_.play('buy');vibrate(25);toast('NEW '+it.name.toUpperCase()+'!')}
function equipItem(slot,it){SAVE.eq[slot]=it.id;writeSave();Audio_.play('click')}
function buyUpgrade(it){const lv=SAVE.up[it.id]||0;if(lv>=it.max)return;const c=it.costs[lv];if(SAVE.bones<c){Audio_.play('noboost');toast('NOT ENOUGH BONES');return}SAVE.bones-=c;SAVE.up[it.id]=lv+1;writeSave();Audio_.play('buy');vibrate(25);toast(it.name.toUpperCase()+' LV '+(lv+1))}

function scrDaily(){bgMenu();dim(.6);const oy=offY();const m=missionFor(SAVE.daily.d);const d=SAVE.daily;
 ttl('DAILY',14);const y=70+oy;panel(14,y,W-28,150);
 T('TODAYS MISSION',W/2,y+10,1,'#9fb6ff','c');
 const words=m.text.toUpperCase().split(' ');let lines=[],cur='';for(const w_ of words){if((cur+' '+w_).trim().length>20){lines.push(cur.trim());cur=w_}else cur+=' '+w_}lines.push(cur.trim());
 lines.forEach((l,i)=>T(l,W/2,y+26+i*12,1,'#fff','c'));
 const py=y+68;bar(24,py,W-48,10,d.prog/m.goal,'#4fd05a');T(Math.min(d.prog,m.goal)+' / '+m.goal,W/2,py+14,1,'#fff','c');
 iconBone(W/2-26,y+98);T('+'+m.reward,W/2-18,y+95,2,'#fff7c2','l');
 if(d.claimed)T('CLAIMED! COME BACK TOMORROW',W/2,y+126,1,'#7dff9a','c');
 else btn('claim',W/2-50,y+116,100,26,d.prog>=m.goal?'CLAIM':'KEEP GOING',()=>claimDaily(),{col:d.prog>=m.goal?'green':'grey',sc:d.prog>=m.goal?2:1,dis:d.prog<m.goal});
 backBtn(()=>{G.screen='title'})}
function claimDaily(){const m=missionFor(SAVE.daily.d);if(SAVE.daily.prog<m.goal||SAVE.daily.claimed)return;SAVE.daily.claimed=true;SAVE.bones+=m.reward;SAVE.totalBones+=m.reward;writeSave();Audio_.play('jingle');vibrate(30);toast('+'+m.reward+' BONES!')}

function scrSettings(){bgMenu();dim(.6);const oy=offY();ttl('SETTINGS',14);const s=SAVE.settings;
 const row=(id,label,key,y)=>{const on=s[key];panel(16,y,W-32,28);T(label,26,y+10,1,'#fff','l');btn(id,W-78,y+4,56,20,on?'ON':'OFF',()=>{s[key]=!s[key];writeSave();Audio_.apply();if(key==='music'&&s.music)Audio_.music(G.curMusic,true);Audio_.play('click');if(key==='vib'&&s.vib)vibrate(30)},{col:on?'green':'red',sc:1})};
 row('t1','MUSIC','music',70+oy);row('t2','SOUND FX','sfx',104+oy);row('t3','VIBRATION','vib',138+oy);
 btn('tut',28,176+oy,W-56,22,'REPLAY TUTORIAL',()=>{SAVE.tutorial=false;writeSave();Audio_.play('click');toast('TUTORIAL ON FOR NEXT RUN')},{col:'blue',sc:1});
 btn('reset',28,206+oy,W-56,22,'ERASE SAVE',()=>{G.confirm={text:'ERASE ALL PROGRESS?',yes:()=>{store.del(SAVE_KEY);SAVE=defSave();loadSave();writeSave();G.screen='title';toast('SAVE ERASED')}};G.screen='confirm'},{col:'red',sc:1});
 T('MADE BY RETROGAMINGDAD',W/2,H-62,1,'#ffd23c','c');T('V'+VERSION,W/2,H-50,1,'#8fa4d8','c',null);
 backBtn(()=>{G.screen='title'})}
function scrConfirm(){bgMenu();dim(.7);const y=120+offY();panel(18,y,W-36,100);T(G.confirm.text,W/2,y+16,1,'#fff','c');T('THIS CANNOT BE UNDONE',W/2,y+30,1,'#ffb0a0','c');
 btn('cy',28,y+52,70,26,'YES',()=>{G.confirm.yes()},{col:'red',sc:2});btn('cn',W-98,y+52,70,26,'NO',()=>{G.screen='settings'},{col:'grey',sc:2})}

function scrHow(){bgMenu();dim(.62);ttl('HOW TO PLAY',10,'#ffd23c');const y=38;
 const rows=[['DRAG','STEER LEFT AND RIGHT'],['TAP','JETPACK BOOST, USES FUEL'],['BONES','REFILL FUEL, BUY OUTFITS'],['STOMP','LAND ON ENEMIES FROM ABOVE']];
 rows.forEach((r,i)=>{const yy=y+i*31;panel(8,yy,W-16,29);T(r[0],14,yy+3,2,'#ffd23c','l');T(r[1],14,yy+19,1,'#fff','l',null)});
 T('PLATFORMS',W/2,y+130,1,'#9fb6ff','c');
 const types=[['normal','SOLID'],['moving','MOVES'],['crumble','BREAKS'],['spring','SPRING'],['cloud','1 USE']];
 types.forEach((tp,i)=>{const x=12+i*40,yy=y+156;const pl={type:tp[0],x:x+16,w:30,y:0,t:0,gone:false,born:0};drawPlat(pl,yy,0,G.t);T(tp[1],x+16,yy+12,1,'#fff','c',null)});
 T('ENEMIES',W/2,y+184,1,'#9fb6ff','c');
 const hz=[{k:'mailbox'},{k:'squirrel',x:0},{k:'vacuum',dir:1},{k:'bird',vx:1}];
 hz.forEach((h,i)=>{h.x=30+i*52;h.state='idle';drawHaz(h,y+222,0,G.t,null)});
 T('3 HEARTS. A SHIELD BLOCKS HITS.',W/2,y+240,1,'#fff','c');T('FALL OFF THE BOTTOM = OOPS!',W/2,y+252,1,'#fff','c');
 if(H>=420)T('SMALL DRAGS = BIG MOVES',W/2,y+270,1,'#bfe6ff','c');
 backBtn(()=>{G.screen='title'})}

function scrPause(){drawWorldFrame();dim(.6);const y=100+offY();panel(20,y,W-40,168);T('PAUSED',W/2,y+10,3,'#ffd23c','c');
 btn('rs2',34,y+42,W-68,24,'RESUME',()=>{Audio_.play('click');resumeGame()},{col:'green',sc:2});
 btn('rt',34,y+72,W-68,22,'RESTART',()=>{Audio_.play('click');restartRun()},{col:'blue',sc:1});
 const s=SAVE.settings,half=(W-80)/2;
 btn('pm',34,y+100,half,20,'MUSIC '+(s.music?'ON':'OFF'),()=>{s.music=!s.music;writeSave();Audio_.apply()},{col:s.music?'green':'red',sc:1});
 btn('ps',46+half,y+100,half,20,'SFX '+(s.sfx?'ON':'OFF'),()=>{s.sfx=!s.sfx;writeSave();Audio_.apply()},{col:s.sfx?'green':'red',sc:1});
 btn('pq',34,y+128,W-68,22,'QUIT TO MENU',()=>{Audio_.play('back');quitToMenu()},{col:'red',sc:1})}

function scrContinue(){drawWorldFrame();dim(.65);const y=96+offY();const w=G.world;panel(14,y,W-28,184);
 T(w.hearts<=0?'OUCH!':'OOPS!',W/2,y+10,4,'#ff6a5a','c',{c:'#4a1a1a'});T(w.m+' M',W/2,y+46,2,'#fff','c');
 T('KEEP GOING WITH A FRESH START?',W/2,y+66,1,'#bfe6ff','c');
 btn('cont',22,y+82,W-44,34,'CONTINUE',()=>{watchRewarded('continue_run','Continue Run').then(ok=>{if(ok)doContinue();else toast('NO AD READY, TRY AGAIN')})},{col:'green',sc:2,sub:'WATCH AN AD',icon:iconPlay});
 btn('nothx',22,y+126,W-44,26,'NO THANKS',()=>{Audio_.play('back');finishRun()},{col:'grey',sc:1});
 T(G.world.revives+'/2 CONTINUES USED',W/2,y+162,1,'#8fa4d8','c',null)}

function scrResult(){drawBG(G.res.camY||0,G.t,G.res.m);dim(.6);const r=G.res,y=26+offY();
 if(r.level){T(r.win?'LEVEL CLEAR!':'LEVEL FAILED',W/2,y,2,r.win?'#7dff9a':'#ff8a7a','c');T('LEVEL '+r.level+' '+levelParams(r.level).name.toUpperCase(),W/2,y+20,1,'#bfe6ff','c')}
 else{T('RUN OVER',W/2,y,3,'#ffd23c','c',{c:'#7a3a1a'})}
 panel(14,y+38,W-28,r.level?144:94);
 T(r.m+' M',W/2,y+46,4,'#ffffff','c',{c:'#2b5cb0'});
 if(r.level){for(let i=0;i<3;i++){const on=(r.stars||0)>i,pop=clamp((G.t-r.t0-.25*i)*4,0,1);iconStar(W/2-24+i*24,y+92,on&&pop>=1,2)}
  const L=[['REACHED THE FLAG',r.info&&r.info.reach],['60% OF BONES',r.info&&r.info.bones],['NO HEARTS LOST',r.info&&r.info.flawless]];L.forEach((l,i)=>T((l[1]?'+ ':'- ')+l[0],24,y+112+i*11,1,l[1]?'#7dff9a':'#8fa4d8','l',null))}
 else{if(r.isBest)T('NEW BEST!',W/2,y+80,2,Math.floor(G.t*4)%2?'#ffd23c':'#ffffff','c',{c:'#7a3a1a'});else T('BEST '+fmt(SAVE.best)+' M',W/2,y+82,1,'#bfe6ff','c')}
 const by=y+(r.level?96:84)+(r.level?50:0)-(r.level?50:0);
 {const bs='+'+fmt(r.doubled?r.bones*2:r.bones),gw=10+tw(bs,2),gx=Math.round(W/2-gw/2),ty=y+(r.level?146:97);iconBone(gx+4,ty+3);T(bs,gx+10,ty,2,'#fff7c2','l')}
 if(r.dailyMsg)T(r.dailyMsg,W/2,y+(r.level?167:117),1,'#7dff9a','c');
 let by2=y+(r.level?200:140);
 const bw=W-36;
 if(!r.doubled&&r.bones>0)btn('dbl',18,by2,bw,24,'DOUBLE BONES',()=>{watchRewarded('double_bones','Double Bones').then(ok=>{if(ok){SAVE.bones+=r.bones;SAVE.totalBones+=r.bones;r.doubled=true;writeSave();Audio_.play('buy');vibrate(25);spawn(20,W/2,H/2,{cols:['#ffd23c','#fff7c2'],s0:30,s1:50,l0:.5,sq:true,sz:3})}else toast('NO AD READY, TRY AGAIN')})},{col:'yellow',sc:1,sub:'WATCH AN AD',icon:iconBone});
 else by2-=28;
 const nxt=r.level&&r.win&&r.level<30;
 btn('again',18,by2+28,nxt?(bw-4)/2:bw,24,nxt?'NEXT':'PLAY AGAIN',()=>{afterRun(()=>{if(nxt)startRun('level',r.level+1,{});else startRun(r.level?'level':'endless',r.level||0,{})})},{col:'green',sc:1});
 if(nxt)btn('retry',22+(bw-4)/2,by2+28,(bw-4)/2,24,'RETRY',()=>{afterRun(()=>startRun('level',r.level,{}))},{col:'blue',sc:1});
 btn('rs3',18,by2+56,(bw-4)/2,22,'ROCKET START',()=>{watchRewarded('rocket_start','Free Rocket Start').then(ok=>{if(ok)startRun(r.level?'level':'endless',nxt?r.level+1:r.level||0,{headstart:true})})},{col:'orange',sc:1,icon:null});
 btn('men',22+(bw-4)/2,by2+56,(bw-4)/2,22,'MENU',()=>{afterRun(()=>{G.screen=r.level?'levels':'title'})},{col:'grey',sc:1});
 T('MADE BY RETROGAMINGDAD',W/2,H-10,1,'#ffd23c','c',null)}

function scrAd(){if(!G.ad)return;dim(.92);const a=G.ad;T('AD PREVIEW',W/2,H/2-30,2,'#19f0ff','c');T(a.name.toUpperCase(),W/2,H/2-8,1,'#fff','c');T('PLACEHOLDER - REAL ADS RUN IN THE RUN APP',W/2,H/2+8,1,'#8fa4d8','c',null);bar(W/2-50,H/2+26,100,6,a.t/a.dur,'#19f0ff')}

/* Rocket Pup Hop - game flow, input, ads, HUD and main loop */
const G={screen:'title',world:null,mode:'endless',level:0,t:0,input:{dir:0,tx:null,boost:false},keys:{},ptr:{down:false},hitstop:0,slow:0,paused:false,res:null,pre:null,
 shopTab:0,ad:null,lastAdAt:-1e9,curMusic:null,banner:null,tut:null,boneChain:0,chainT:0,lastBiome:-1,toastT:0,toastS:'',adFail:0,noFuelT:0,attempt:0};
const adsApi=()=>window.RPAds||{isRunHost(){return false},async isRewardedReady(){return false},async showRewarded(){return false},async showInterstitial(){return false}};
const anl=(n,p)=>{try{window.RPAnalytics&&window.RPAnalytics.recordCustomEvent(n,p||{})}catch(e){}};
function toast(s){G.toastS=s;G.toastT=1.8}

/* ---------- ads ---------- */
function adPlaceholder(name,dur){return new Promise(res=>{G.ad={name,t:0,dur:dur||1.8,resolve:res}})}
async function watchRewarded(id,name){
 if(G.ad)return false;anl('rewarded_'+id+'_request');let ok=false;
 try{const A=adsApi();if(A.isRunHost()){ok=!!(await A.showRewarded({adDisplayId:id,adDisplayName:name}))}else ok=await adPlaceholder(name,1.8)}catch(e){ok=false}
 if(ok){G.lastAdAt=performance.now();anl('rewarded_'+id)}return ok}
function adDue(){return SAVE.runsSinceAd>=3&&performance.now()-G.lastAdAt>75000}
async function maybeInterstitial(){
 if(!adDue())return;SAVE.runsSinceAd=0;writeSave();G.lastAdAt=performance.now();anl('interstitial_between_runs');
 try{const A=adsApi();if(A.isRunHost()){await A.showInterstitial({adDisplayId:'between_runs',adDisplayName:'Between Runs'})}else await adPlaceholder('Between Runs',1.4)}catch(e){}}
function afterRun(next){maybeInterstitial().then(()=>{Audio_.play('click');next()})}

/* ---------- run flow ---------- */
function startRun(mode,level,o){
 o=o||{};Audio_.init();Audio_.resume();Audio_.play('click');G.ad=null;
 G.mode=mode;G.level=level;G.attempt++;
 const seed=mode==='level'?level*977+G.attempt:(Math.floor(Math.random()*2e9)+1);
 G.world=newWorld({level:mode==='level'?level:0,seed,viewH:H,up:SAVE.up,headstart:!!o.headstart,tutorial:false});
 G.tutOn=!SAVE.tutorial&&mode==='endless';G.tut={step:0,drag:0,t:0,seen:false};
 PT.length=0;shake=0;flash=0;G.screen='play';G.paused=false;G.input.tx=null;G.input.boost=false;G.ptr.down=false;G.hitstop=0;G.slow=0;G.boneChain=0;G.lastBiome=-1;
 G.banner=mode==='level'?{t:2.4,text:'LEVEL '+level+': '+levelParams(level).name}:null;
 if(o.headstart)anl('headstart_used');
 anl('run_start',{mode,level});setMusicFor(0)}
function restartRun(){startRun(G.mode,G.level,{})}
function quitToMenu(){G.screen=G.mode==='level'?'levels':'title';G.world=null;setMusic('menu')}
function pauseGame(){if(G.screen==='play'&&G.world&&G.world.state==='play'){G.screen='pause';G.input.tx=null;G.ptr.down=false;Audio_.play('pause')}}
function resumeGame(){G.screen='play';G.input.tx=null;G.ptr.down=false}
function doContinue(){revive(G.world);G.screen='play';G.input.tx=null;G.ptr.down=false;Audio_.play('jingle');spawn(18,G.world.p.x,G.world.p.y-6,{cols:['#fff','#7ee8ff'],s0:30,s1:60,l0:.5,sq:true,sz:2});toast('BACK IN THE GAME!')}
function updateDaily(st){const m=missionFor(SAVE.daily.d),d=SAVE.daily;if(d.claimed)return;const v=st[m.stat]||0;if(m.type==='sum')d.prog=Math.min(m.goal,d.prog+v);else d.prog=Math.min(m.goal,Math.max(d.prog,v))}
function finishRun(){
 const w=G.world,win=w.state==='complete';
 const bones=w.bonesGot,m=w.m,r={m,bones,win,level:w.P?w.level:0,doubled:false,t0:G.t,camY:w.camY,info:w.P?finishInfo(w):null};
 SAVE.bones+=bones;SAVE.totalBones+=bones;SAVE.runs++;SAVE.runsSinceAd++;SAVE.tutorial=true;
 if(!w.P){if(m>SAVE.best){SAVE.best=m;r.isBest=m>=10}}
 else if(win){const inf=r.info;const st=1+(inf.bones?1:0)+(inf.flawless?1:0);r.stars=st;SAVE.stars[w.level-1]=Math.max(SAVE.stars[w.level-1]||0,st)}
 const before=SAVE.daily.prog;updateDaily({bones,m,stomps:w.stats.stomps,boosts:w.stats.boosts,springs:w.stats.springs,clouds:w.stats.clouds,runs:1,levels:win&&w.P?1:0});
 const md=missionFor(SAVE.daily.d);if(!SAVE.daily.claimed&&SAVE.daily.prog>=md.goal&&before<md.goal)r.dailyMsg='DAILY MISSION DONE! CLAIM IT';
 writeSave();anl(w.P?'level_end':'run_end',{m,bones,win,level:r.level});
 G.res=r;G.screen='result';setMusic('menu');Audio_.play(win?'win':'click')}

/* ---------- audio helpers ---------- */
function setMusic(n){G.curMusic=n;Audio_.music(n)}
function setMusicFor(m){setMusic(['backyard','roof','sky','space'][biomeAt(m)])}

/* ---------- events -> sfx / juice ---------- */
function onEvents(w){
 for(const e of w.ev){
  switch(e.t){
   case'land':Audio_.play('land',.4);spawn(4,e.x,e.y,{a0:3.4,a1:2.6,s0:15,s1:25,l0:.2,l1:.15,col:'#f3ead2',sz:1,g:60});break;
   case'spring':Audio_.play('spring');spawn(12,e.x,e.y-4,{a0:3.6,a1:2.4,s0:30,s1:70,l0:.4,l1:.3,cols:['#ffd23c','#fff','#ff5a5a'],sq:true,sz:2,g:100});shake=.35;break;
   case'crumble':Audio_.play('crumble',.8);spawn(10,e.x,e.y,{a0:.5,a1:2.1,s0:20,s1:50,l0:.5,l1:.3,cols:['#a8693a','#7d4a28','#d9a05f'],sz:2,sq:true,g:300});break;
   case'cloud':Audio_.play('cloud',.7);spawn(8,e.x,e.y,{a0:3.4,a1:2.6,s0:10,s1:25,l0:.5,l1:.3,col:'#fff',sz:3,sq:true,g:-10});break;
   case'boost':Audio_.play('boost');vibrate(15);spawn(14,e.x,e.y,{a0:.8,a1:1.5,s0:50,s1:90,l0:.3,l1:.25,cols:['#fff2a0','#ffb13c','#ff5a1f'],sz:2,sq:true});shake=.25;break;
   case'noboost':if(G.noFuelT<=0){Audio_.play('noboost');floatText('NO FUEL!',G.world.p.x,G.world.p.y-26,'#ff8a7a');G.noFuelT=.5}break;
   case'bone':{G.boneChain++;G.chainT=.7;Audio_.play(e.v>1?'gold':'bone',.7,1+Math.min(.45,G.boneChain*.035));spawn(e.v>1?8:4,e.x,e.y,{s0:20,s1:30,l0:.25,l1:.2,cols:['#fff','#fff7c2','#ffd23c'],sz:1});floatText('+'+e.v,e.x,e.y-6,e.v>1?'#ffe45a':'#ffffff');break}
   case'stomp':Audio_.play('stomp');vibrate(25);G.hitstop=.05;shake=.6;spawn(14,e.x,e.y,{s0:30,s1:70,l0:.35,l1:.3,cols:['#fff','#ffe45a','#ff9a3a'],sz:2,sq:true});floatText(w.combo>1?'STOMP x'+w.combo:'STOMP!',e.x,e.y-10,'#ffe45a');break;
   case'hurt':Audio_.play('hurt');Audio_.play('yelp',.8);vibrate(70);shake=1;flash=.7;flashCol='#ff3b3b';spawn(12,w.p.x,w.p.y-8,{s0:30,s1:60,l0:.4,l1:.2,cols:['#ff4d6a','#fff'],sz:2,sq:true});break;
   case'shield':Audio_.play('shield');vibrate(30);spawn(16,w.p.x,w.p.y-8,{s0:40,s1:30,l0:.4,l1:.2,cols:['#7ee8ff','#fff'],sz:2,sq:true});flash=.4;flashCol='#7ee8ff';toast('SHIELD BLOCKED IT!');break;
   case'die':Audio_.play('die');vibrate(110);shake=1;break;
   case'shoot':Audio_.play('shoot',.45);break;
   case'telegraph':Audio_.play('warn',.35);break;
   case'respawn':Audio_.play('respawn',.3);break;
   case'rocket':Audio_.play('rocket');break;
   case'complete':Audio_.play('win');Audio_.play('bark',.9);vibrate(60);for(let i=0;i<4;i++)spawn(22,w.p.x,w.p.y-20,{a0:3.6,a1:2.4,s0:40,s1:90,l0:.9,l1:.7,cols:['#ff5a5a','#ffd23c','#5aff8f','#5a8fff','#ff5aa5'],sq:true,sz:2,g:90});break}}
 w.ev.length=0}

/* ---------- input ---------- */
const SENS=1.4;
function toGame(ev){const r=cv.getBoundingClientRect();return[(ev.clientX-r.left)/CSS,(ev.clientY-r.top)/CSS]}
function playing(){return G.screen==='play'&&G.world&&G.world.state==='play'&&!G.ad}
const PAUSE_R={x:W-24,y:3,w:21,h:21};
function pDown(ev){
 Audio_.init();Audio_.resume();if(Audio_.ready&&!G.audioStarted){G.audioStarted=true;Audio_.prerender(['menu','backyard']);Audio_.music(G.want||G.curMusic||'menu',true)}
 const[gx,gy]=toGame(ev);const P=G.ptr;P.down=true;P.sx=gx;P.sy=gy;P.t0=performance.now();P.moved=0;P.id=ev.pointerId;
 try{cv.setPointerCapture(ev.pointerId)}catch(e){}
 if(G.ad)return;
 if(G.screen==='play'){
  if(gx>=PAUSE_R.x&&gx<PAUSE_R.x+PAUSE_R.w&&gy>=PAUSE_R.y&&gy<PAUSE_R.y+PAUSE_R.h&&G.world.state==='play'){P.down=false;pauseGame();return}
  if(G.world.state==='play'){P.pupX=G.world.p.x;G.input.tx=G.world.p.x;P.mode='play'}return}
 const h=hitAt(gx,gy);UI.press=h?{id:h.id,in:true,h}:null;P.scrollY0=UI.scroll.shop||0;P.inList=G.screen==='shop'&&G.listRect&&gy>=G.listRect.y&&gy<G.listRect.y+G.listRect.h}
function pMove(ev){
 const P=G.ptr;if(!P.down||ev.pointerId!==P.id)return;const[gx,gy]=toGame(ev);P.moved=Math.max(P.moved,Math.abs(gx-P.sx)+Math.abs(gy-P.sy));
 if(G.screen==='play'){if(P.mode==='play'&&G.world&&G.world.state==='play'){const dx=gx-P.sx;G.input.tx=P.pupX+dx*SENS;G.tut&&(G.tut.drag=Math.max(G.tut.drag,Math.abs(dx)))}return}
 if(P.inList&&P.moved>5){UI.scroll.shop=(P.scrollY0||0)-(gy-P.sy);if(UI.press)UI.press.in=false;return}
 if(UI.press){const h=UI.press.h;UI.press.in=gx>=h.x&&gx<h.x+h.w&&gy>=h.y&&gy<h.y+h.h}}
function pUp(ev){
 const P=G.ptr;if(!P.down||(ev&&ev.pointerId!==P.id))return;P.down=false;
 if(G.screen==='play'){if(P.mode==='play'&&G.world&&G.world.state==='play'){G.input.tx=null;if(P.moved<7&&performance.now()-P.t0<320){G.input.boost=true;if(G.tut&&G.tut.step===1)G.tut.boosted=true}}return}
 const pr=UI.press;UI.press=null;if(pr&&pr.in&&pr.h.cb&&!(P.inList&&P.moved>5)){pr.h.cb()}}
cv.addEventListener('pointerdown',e=>{e.preventDefault();pDown(e)});
cv.addEventListener('pointermove',e=>{e.preventDefault();pMove(e)});
cv.addEventListener('pointerup',e=>{e.preventDefault();pUp(e)});
cv.addEventListener('pointercancel',e=>{pUp(e)});
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('wheel',e=>{if(G.screen==='shop'){UI.scroll.shop=(UI.scroll.shop||0)+e.deltaY*.5;e.preventDefault()}},{passive:false});
const KD={ArrowLeft:-1,KeyA:-1,ArrowRight:1,KeyD:1};
addEventListener('keydown',e=>{
 if(e.repeat&&(e.code==='Space'||e.code==='ArrowUp'||e.code==='KeyW'))return;
 Audio_.init();Audio_.resume();
 if(KD[e.code]){G.keys[e.code]=1;e.preventDefault()}
 else if(e.code==='Space'||e.code==='ArrowUp'||e.code==='KeyW'){
  if(G.screen==='play'&&G.world&&G.world.state==='play'){G.input.boost=true;if(G.tut&&G.tut.step===1)G.tut.boosted=true}
  else if(G.screen==='title'){openPrerun('endless',0)}else if(G.screen==='prerun'){startRun(G.pre.mode,G.pre.level,{})}
  e.preventDefault()}
 else if(e.code==='Escape'||e.code==='KeyP'){
  if(G.ad)return;
  if(G.screen==='play')pauseGame();else if(G.screen==='pause')resumeGame();
  else if(G.screen==='prerun')G.screen=G.pre.level?'levels':'title';else if(['levels','shop','daily','settings','how','confirm'].includes(G.screen))G.screen=G.screen==='confirm'?'settings':'title'}
 else if(e.code==='Enter'&&G.screen==='title')openPrerun('endless',0)});
addEventListener('keyup',e=>{if(KD[e.code])delete G.keys[e.code]});
addEventListener('blur',()=>{G.keys={};pauseGame()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){pauseGame();Audio_.suspend()}else Audio_.resume()});
addEventListener('resize',resize);

/* ---------- world drawing ---------- */
function drawWorldFrame(){
 const w=G.world;if(!w){bgMenu();return}
 const t=G.t,sx=shake>0?Math.round((Math.random()-.5)*4*shake):0,sy0=shake>0?Math.round((Math.random()-.5)*4*shake):0;
 const camY=Math.round(w.camY)+sy0;
 const vm=Math.max(0,-(camY+H*.5)/PPM);
 cx.save();cx.translate(sx,0);
 drawBG(camY,t,vm);
 // finish line / best marker
 if(w.P){const fy=w.goalY-camY;if(fy>-30&&fy<H+10){for(let i=0;i<W;i+=8)R(i,fy,4,4,'#fff'),R(i+4,fy,4,4,'#222'),R(i,fy+4,4,4,'#222'),R(i+4,fy+4,4,4,'#fff');R(6,fy-26,2,26,OUT);R(7,fy-26,1,26,'#ddd');R(W-8,fy-26,2,26,OUT);R(W-7,fy-26,1,26,'#ddd');R(8,fy-26,18,10,'#ff4d4d');R(8,fy-26,18,2,'#ff9a9a');T('FINISH',W/2,fy-18,1,'#fff','c',{c:'#7a1f1f'})}}
 else if(SAVE.best>=25){const by=-SAVE.best*PPM-camY;if(by>-10&&by<H+10){for(let i=0;i<W;i+=10)R(i,by,6,1,'#ffe45a');T('BEST '+SAVE.best+'M',4,by-9,1,'#ffe45a','l')}}
 for(const pl of w.plats){const y=pl.y-camY;if(y<-20||y>H+20)continue;drawPlat(pl,y,biomeAt(Math.max(0,-pl.y0/PPM)),t)}
 for(const b of w.bones){if(b.got)continue;const y=b.y-camY;if(y<-10||y>H+10)continue;drawBone(b.x,y,b.v,t)}
 for(const h of w.haz){if(h.dead)continue;const y=h.y-camY;if(y<-30||y>H+30)continue;drawHaz(h,y,biomeAt(Math.max(0,-h.y/PPM)),t,w.p);
  if(h.state==='wind'){const f=Math.sin(t*40)>0;R(h.x-1,y-h.h-9,3,6,f?'#ff4d4d':'#ffd23c');R(h.x-1,y-h.h-1,3,2,f?'#ff4d4d':'#ffd23c')}}
 for(const q of w.proj){const y=q.y-camY;if(y<-10||y>H+10)continue;drawProj(q,y,t)}
 drawParticles(camY);
 // pup
 const p=w.p,py=p.y-camY;
 const flicker=p.inv>0&&p.rocket<=0&&Math.floor(t*22)%2===0;
 if(!flicker||p.dead){
  const o={face:p.face,vy:p.vy,t,hat:SAVE.eq.hat,cape:SAVE.eq.cape,pack:SAVE.eq.pack,squash:p.landT>0?p.squash:0,flame:p.boostT>0||p.rocket>0,dead:p.dead,blink:(t%3.3)<.1,tongue:p.vy>200||w.state==='complete'};
  const draws=[p.x];if(p.x<14)draws.push(p.x+W);if(p.x>W-14)draws.push(p.x-W);
  for(const dx of draws){if(p.dead){cx.save();cx.translate(Math.round(dx),Math.round(py)-8);cx.rotate(p.spin);drawPup(0,8,Object.assign(o,{vy:0}));cx.restore()}
   else if(w.state==='complete'){const j=Math.abs(Math.sin(w.doneT*7))*8;cx.save();cx.translate(Math.round(dx),Math.round(py-j)-8);drawPup(0,8,Object.assign(o,{vy:-200,flame:false}));cx.restore()}
   else drawPup(dx,py,o);
   if(w.shield>0&&!p.dead){const sxp=Math.round(dx),a=.5+.2*Math.sin(t*6);cx.globalAlpha=.16;R(sxp-10,py-21,20,24,'#7ee8ff');R(sxp-12,py-18,24,18,'#7ee8ff');cx.globalAlpha=a;R(sxp-8,py-23,16,1,'#bff6ff');R(sxp-10,py-22,2,1,'#bff6ff');R(sxp+8,py-22,2,1,'#bff6ff');R(sxp-12,py-19,1,18,'#bff6ff');R(sxp+12,py-19,1,18,'#bff6ff');R(sxp-10,py+4,20,1,'#bff6ff');R(sxp-9,py-20,2,3,'#ffffff');cx.globalAlpha=1}}}
 cx.restore();
 if(flash>0){cx.globalAlpha=Math.min(.35,flash*.4);R(0,0,W,H,flashCol);cx.globalAlpha=1}
}
function drawHUD(){
 const w=G.world,t=G.t;
 // hearts
 for(let i=0;i<w.heartsMax;i++)iconHeart(10+i*11,10,i<w.hearts);
 iconBone(9,24);T(w.bonesGot,16,21,1,'#fff7c2','l');
 // height
 T(w.m+' M',W/2,6,2,'#ffffff','c');
 if(w.P){const f=clamp(w.m/w.P.goal,0,1);bar(W/2-30,24,60,4,f,'#ffd23c');R(W/2+30-1,22,3,8,'#ff4d4d')}
 // pause
 R(PAUSE_R.x-1,PAUSE_R.y-1,PAUSE_R.w+2,PAUSE_R.h+2,OUT);R(PAUSE_R.x,PAUSE_R.y,PAUSE_R.w,PAUSE_R.h,'#2b5cb0');R(PAUSE_R.x,PAUSE_R.y,PAUSE_R.w,2,'#7aa8ff');R(PAUSE_R.x+6,PAUSE_R.y+5,3,11,'#fff');R(PAUSE_R.x+12,PAUSE_R.y+5,3,11,'#fff');
 // boost meter
 const mc=w.maxCharges,cw=Math.min(14,Math.floor((W-60)/mc)-2);T('BOOST',6,H-23,1,'#ffd9a0','l');
 for(let i=0;i<mc;i++){const fl=clamp(w.charges-i,0,1),x=6+i*(cw+2),y=H-13;R(x-1,y-1,cw+2,8,OUT);R(x,y,cw,6,'#3a2a20');if(fl>0)R(x,y,Math.max(1,Math.round(cw*fl)),6,fl>=1?(Math.floor(t*6)%2?'#ffb13c':'#ffd23c'):'#ff8a3a')}
 if(w.shield>0){R(W-22,H-23,16,16,'rgba(0,0,0,0)');cx.globalAlpha=.8;R(W-20,H-21,14,14,'#2b5cb0');cx.globalAlpha=1;R(W-17,H-18,8,8,'#7ee8ff');T(w.shield,W-13,H-18,1,'#10163a','c',null)}
 if(w.p.rocket>0)T('ROCKET!',W/2,70,2,'#ffb13c','c',{c:'#7a2a10'});
 // banner
 if(G.banner){const b=G.banner,a=clamp(Math.min(b.t,2.4-b.t)*3,0,1);cx.globalAlpha=a;const ty=H*.22;R(0,ty-4,W,22,'rgba(0,0,0,0)');cx.globalAlpha=a*.6;R(0,ty-5,W,24,'#0a0f2a');cx.globalAlpha=a;fitText(b.text,W/2,ty+(b.text.length>13?0:0),W-8,{sc:2,pad:0,col:'#ffd23c',sh:{c:'#7a3a1a'}});cx.globalAlpha=1}
 // toast
 if(G.toastT>0){const a=clamp(G.toastT*3,0,1);cx.globalAlpha=a;const s=G.toastS;const ww=tw(s,1)+14;panel(W/2-ww/2,H-48,ww,14,'#10163a');T(s,W/2,H-45,1,'#fff','c',null);cx.globalAlpha=1}
 // tutorial hint
 if(G.tutOn&&G.tut.hint){const h=G.tut.hint,y=40;panel(12,y,W-24,h.length*12+10,'#10163a');h.forEach((l,i)=>T(l,W/2,y+6+i*12,1,i===0?'#ffd23c':'#fff','c',null));
  if(G.tut.step===1){const b=Math.abs(Math.sin(t*6))*4;R(W/2-3,y+h.length*12+16+b,7,2,'#ffd23c');R(W/2-2,y+h.length*12+18+b,5,2,'#ffd23c');R(W/2-1,y+h.length*12+20+b,3,2,'#ffd23c')}}}

/* ---------- update ---------- */
function playUpdate(dt){
 const w=G.world,TU=G.tut;
 if(G.noFuelT>0)G.noFuelT-=dt;if(G.chainT>0){G.chainT-=dt;if(G.chainT<=0)G.boneChain=0}
 if(G.banner){G.banner.t-=dt;if(G.banner.t<=0)G.banner=null}
 // keyboard steer
 G.input.dir=(G.keys.ArrowRight||G.keys.KeyD?1:0)-(G.keys.ArrowLeft||G.keys.KeyA?1:0);
 if(G.input.dir&&G.tut)G.tut.drag=999;
 if(G.hitstop>0){G.hitstop-=dt;stepParticles(dt);return}
 let sdt=dt;if(G.slow>0){sdt*=.4;G.slow-=dt}
 // tutorial
 if(G.tutOn&&w.state==='play'){TU.t+=dt;
  if(TU.step===0){TU.hint=['DRAG LEFT AND RIGHT','TO STEER YOUR PUP'];if(TU.drag>=34||TU.t>9){TU.step=1;TU.t=0}}
  else if(TU.step===1){if(w.m>=7&&!TU.boosted){TU.hint=['TAP TO BOOST!','USES ONE FUEL','(OR PRESS SPACE)'];sdt=0;G.input.boost=G.input.boost}else if(TU.boosted){TU.step=2;TU.t=0}else TU.hint=['NICE! KEEP BOUNCING UP','TAP TO BOOST WHEN READY']}
  else if(TU.step===2){TU.hint=['GRAB BONES!','THEY REFILL YOUR BOOST'];if(TU.t>4){TU.step=3;TU.t=0}}
  else if(TU.step===3){const hz=w.haz.find(h=>!h.dead&&h.y>w.camY&&h.y<w.camY+H);TU.hint=hz?['STOMP ENEMIES!','LAND ON TOP OF THEM']:null;if(hz){TU.seen=true;TU.t=0;TU.hz=true}if(TU.hz&&!hz||(TU.t>30&&!hz)){TU.step=4;TU.hint=null;SAVE.tutorial=true;writeSave();G.tutOn=false}}
 }
 if(sdt>0)step(w,G.input,sdt);
 if(TU&&TU.step===1&&sdt===0&&G.input.boost){/* boost consumed by step only when running; allow the tap to unfreeze */G.input.boost=true;sdt=dt;step(w,G.input,sdt)}
 onEvents(w);
 stepParticles(dt);
 // continuous fx
 const p=w.p;
 if(w.state==='play'){
  if(p.boostT>0||p.rocket>0)spawn(p.rocket>0?3:2,p.x-p.face*6,p.y-2,{a0:1.2,a1:.8,s0:30,s1:50,l0:.2,l1:.15,cols:['#fff2a0','#ffb13c','#ff5a1f'],sz:2,sq:true});
  else if(Math.random()<.3)spawn(1,p.x-p.face*6,p.y-4,{a0:1.3,a1:.5,s0:10,s1:20,l0:.2,l1:.1,col:'#c9b48a',sz:1});
  if(p.vy<-460||p.rocket>0)for(let i=0;i<2;i++)PT.push({x:Math.random()*W,y:w.camY+Math.random()*H,vx:0,vy:420,g:0,life:.15,max:.15,col:'#ffffff',sz:2});
  const bi=biomeAt(w.m);if(bi!==G.lastBiome){if(G.lastBiome>=0&&!w.P){G.banner={t:2.4,text:BIOMES[bi].name.toUpperCase()};Audio_.play('jingle',.6)}G.lastBiome=bi;if(!w.P)setMusicFor(w.m);else if(G.curMusic!==['backyard','roof','sky','space'][w.P.biome])setMusic(['backyard','roof','sky','space'][w.P.biome])}}
 if(w.state==='over'&&G.screen==='play'){if(w.revives<2&&w.m>=12){G.screen='continue'}else finishRun()}
 if(w.state==='complete'&&w.doneT>1.6&&G.screen==='play')finishRun()}

function update(dt){
 if(G.toastT>0)G.toastT-=dt;
 if(G.ad){G.ad.t+=dt;if(G.ad.t>=G.ad.dur){const r=G.ad.resolve;G.ad=null;r(true)}return}
 if(G.screen==='play')playUpdate(dt);
 else if(G.screen==='continue'||G.screen==='pause'){}
 else{stepParticles(dt);if(G.curMusic!=='menu'&&['title','levels','shop','daily','settings','how','prerun','confirm','result'].includes(G.screen)&&!G.world)setMusic('menu')}}

function draw(){
 UI.hits=[];
 if(G.screen==='play'){drawWorldFrame();drawHUD()}
 else switch(G.screen){
  case'title':scrTitle();break;case'prerun':scrPrerun();break;case'levels':scrLevels();break;case'shop':scrShop();break;case'daily':scrDaily();break;
  case'settings':scrSettings();break;case'confirm':scrConfirm();break;case'how':scrHow();break;case'pause':scrPause();break;case'continue':scrContinue();break;case'result':scrResult();break}
 if(G.toastT>0&&G.screen!=='play'){const a=clamp(G.toastT*3,0,1);cx.globalAlpha=a;const s=G.toastS;const ww=tw(s,1)+14;panel(W/2-ww/2,H-52,ww,14,'#10163a');T(s,W/2,H-49,1,'#fff','c',null);cx.globalAlpha=1}
 if(G.ad){UI.hits=[];scrAd()}}

let last=0;
function frame(ts){requestAnimationFrame(frame);const dt=Math.min(.034,Math.max(0,(ts-last)/1000));last=ts;G.t+=dt;update(dt);draw()}
function boot(){loadSave();resize();try{window.RPAnalytics&&window.RPAnalytics.trackFunnelStep(1,'boot','rph_funnel',1)}catch(e){}
 setTimeout(resize,50);requestAnimationFrame(t=>{last=t;frame(t)})}
boot();

})();
