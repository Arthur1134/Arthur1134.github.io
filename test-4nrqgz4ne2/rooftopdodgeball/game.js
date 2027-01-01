/* =====================  ROOFTOP DODGEBALL  v1.0.4  =====================
   3 v 3 dodgeball on a city rooftop. The roof is pitched: a ridge runs down the
   middle and both sides slant down toward the outer edges, so loose balls roll
   downhill and players move faster downhill than uphill. Air vents are cover
   that block throws. Two wooden water towers stand at the back, and a ball that
   bounces off a tower is still live, so bank shots can catch players out.
   Adult players drawn in the Cul-de-Sac Sluggers v1.0.1 illustrated style.
   Sound effects and music from the RetroGamingDad Sports Sound Library and
   Arthur's earlier sports games. */
(()=>{
'use strict';
const VERSION='1.0.4';
const QS=new URLSearchParams(location.search);
const cv=document.getElementById('c'),cx=cv.getContext('2d');
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
const TAU=Math.PI*2;
const rnd=(a,b)=>a+Math.random()*(b-a);
const fmt=n=>Math.round(n).toLocaleString('en-US');
const FONT="Bangers, 'Arial Black', Impact, sans-serif";
const FAST=QS.get('fast')==='1';

/* ---------- rooftop layout (world units) ---------- */
const HX=17;             // outer edges of the roof at x = -HX and +HX
const ZF=0.6, ZN=15.2;   // far parapet and near parapet
const ZM=(ZF+ZN)/2;
const RIDGE=2.3, SLOPE=0.135;   // roof height = RIDGE - SLOPE*|x|
const roofH=x=>RIDGE-SLOPE*Math.abs(x);
const BR=0.44;           // ball radius
const TOWERS=[{x:-13.4,z:2.3,r:1.9,h:7.4},{x:13.4,z:2.3,r:1.9,h:7.4}];
const VENTS=[{x:-6.4,z:12.0,hx:1.7,hz:1.15,h:1.75},{x:6.4,z:12.0,hx:1.7,hz:1.15,h:1.75},
             {x:-6.0,z:4.6,hx:1.5,hz:1.05,h:1.6},{x:6.0,z:4.6,hx:1.5,hz:1.05,h:1.6}];
const ROUND_T=75, WIN_ROUNDS=2;

/* ---------- save (no periods in keys: RUN appStorage rejects dotted keys) ---------- */
const SAVE_KEY='rooftopDodgeball_v1';
const DEFKEYS={left:'KeyA',right:'KeyD',up:'KeyW',down:'KeyS',action:'Space',pass:'KeyE',power:'KeyQ',pause:'Escape'};
const ACTS=['left','right','up','down','action','pass','power','pause'];
const ACTNAME={left:'Left',right:'Right',up:'Up',down:'Down',action:'Throw (hold to charge)',pass:'Catch',power:'Dodge roll',pause:'Pause'};
const NM=8;
const defSave=()=>({v:1,coins:0,stars:Array(NM).fill(0),unlocked:1,seasonWins:0,seasonDone:0,
  outfit:0,outfits:[0],ball:0,balls:[0],
  games:0,wins:0,losses:0,roundsWon:0,roundsLost:0,hits:0,hitsTaken:0,catches:0,dodges:0,throws:0,
  towerBanks:0,ventBlocks:0,revives:0,perfectRounds:0,bestStreak:0,
  endlessBest:0,endlessRuns:0,
  set:{music:true,sfx:true,vib:true,touch:true},keys:Object.assign({},DEFKEYS),played:0,
  up:{throwp:0,speed:0,catchr:0,dodge:0}});
function loadSaveFrom(raw){
  try{const s=JSON.parse(raw!=null?raw:localStorage.getItem(SAVE_KEY));
    if(s&&s.v===1){const d=defSave(),o=Object.assign(d,s);
      o.set=Object.assign(defSave().set,s.set||{});o.keys=Object.assign({},DEFKEYS,s.keys||{});
      o.coins=Math.max(0,+o.coins||0);
      o.up=Object.assign(defSave().up,s.up||{});for(const k in o.up)o.up[k]=clamp(o.up[k]|0,0,3);
      o.stars=Array.from({length:NM},(_,i)=>clamp(((s.stars||[])[i]|0),0,3));
      o.unlocked=clamp(s.unlocked|0||1,1,NM);
      o.outfits=Array.isArray(s.outfits)?[...new Set([0,...s.outfits.map(x=>x|0).filter(x=>x>=0&&x<OUTFITS.length)])]:[0];
      o.outfit=o.outfits.includes(s.outfit|0)?(s.outfit|0):0;
      o.balls=Array.isArray(s.balls)?[...new Set([0,...s.balls.map(x=>x|0).filter(x=>x>=0&&x<BALLS.length)])]:[0];
      o.ball=o.balls.includes(s.ball|0)?(s.ball|0):0;
      for(const k of ['games','wins','losses','roundsWon','roundsLost','hits','hitsTaken','catches','dodges','throws','towerBanks','ventBlocks','revives','perfectRounds','bestStreak','endlessBest','endlessRuns','seasonWins','seasonDone','played'])o[k]=Math.max(0,+o[k]||0);
      return o}}catch(e){}
  return defSave()}

/* ---------- content ---------- */
const MATCHES=[
  {name:'PIGEON ROOKIES',short:'PR',col:'#64748b',diff:0.00,tod:'day',desc:'New to the roof. They throw softly and rarely catch.'},
  {name:'WATER TOWER CREW',short:'WT',col:'#b45309',diff:0.14,tod:'day',desc:'They like to bank throws off the water towers.'},
  {name:'VENT HIDERS',short:'VH',col:'#0f766e',diff:0.27,tod:'sunset',desc:'Sunset match. They duck behind the vents and wait.'},
  {name:'SKYLINE SLUGGERS',short:'SS',col:'#2563eb',diff:0.40,tod:'day',desc:'Hard throwers who aim for the body.'},
  {name:'NEON NIGHT OWLS',short:'NO',col:'#4338ca',diff:0.52,tod:'night',desc:'A night match under the city glow.'},
  {name:'RAIN GUTTER GANG',short:'RG',col:'#0369a1',diff:0.64,tod:'rain',desc:'Wet roof. Loose balls roll faster down the slopes.'},
  {name:'FIRE ESCAPE FOXES',short:'FF',col:'#c2410c',diff:0.77,tod:'sunset',desc:'Quick dodgers with sharp catches.'},
  {name:'ROOFTOP ROYALS',short:'RR',col:'#be123c',diff:0.92,tod:'night',desc:'The rooftop champions. Fast, accurate and hard to hit.'}];
const OUTFITS=[
  {name:'ROOFTOP BLUE',j:'#2563eb',js:'#173f9e',jh:'#5b93ff',trim:'#ffffff',pants:'#1f2a44',pantsS:'#111827',cost:0},
  {name:'PIGEON GREY',j:'#64748b',js:'#3f4a5c',jh:'#94a3b8',trim:'#fef3c7',pants:'#1e293b',pantsS:'#0f172a',cost:0},
  {name:'SUNSET ORANGE',j:'#f07d1a',js:'#b4530a',jh:'#ffb15a',trim:'#1f2a44',pants:'#1f2a44',pantsS:'#111827',cost:700},
  {name:'GRAPE PURPLE',j:'#7c3aed',js:'#4c1d95',jh:'#b18cff',trim:'#ffd23c',pants:'#2e2a3a',pantsS:'#1a1722',cost:1200},
  {name:'CHAMPION GOLD',j:'#facc15',js:'#b8860b',jh:'#fef08a',trim:'#1f2a44',pants:'#1f2a44',pantsS:'#111827',cost:2000}];
const CPU_KITS=[
  {j:'#64748b',js:'#3f4a5c',jh:'#94a3b8',trim:'#ffffff',pants:'#334155',pantsS:'#1e293b'},
  {j:'#b45309',js:'#7c3a06',jh:'#e08a3a',trim:'#ffffff',pants:'#3b2412',pantsS:'#22140a'},
  {j:'#0f766e',js:'#0a4f4a',jh:'#2dd4bf',trim:'#ffffff',pants:'#134e4a',pantsS:'#0a2f2c'},
  {j:'#16a34a',js:'#0f6b32',jh:'#4ade80',trim:'#ffffff',pants:'#14532d',pantsS:'#0a3319'},
  {j:'#4338ca',js:'#2a2380',jh:'#818cf8',trim:'#ffffff',pants:'#1e1b4b',pantsS:'#0f0d2b'},
  {j:'#0891b2',js:'#0e5f75',jh:'#22d3ee',trim:'#1f2937',pants:'#164e63',pantsS:'#0c2f3c'},
  {j:'#ea580c',js:'#9a3412',jh:'#fb923c',trim:'#1f2a44',pants:'#1f2a44',pantsS:'#111827'},
  {j:'#dc2626',js:'#8f1414',jh:'#f87171',trim:'#ffd23c',pants:'#111827',pantsS:'#030712'}];
const BALLS=[
  {name:'CLASSIC RED',c:'#ef4444',d:'#991b1b',line:'#450a0a',cost:0},
  {name:'DODGE BLUE',c:'#3b82f6',d:'#1e40af',line:'#172554',cost:350},
  {name:'NEON LIME',c:'#bef264',d:'#65a30d',line:'#1a2e05',cost:750},
  {name:'GOLDEN BALL',c:'#fde047',d:'#ca8a04',line:'#713f12',cost:1500}];
const UPS={
  throwp:{name:'POWER ARM',desc:'Your throws fly harder and faster',costs:[200,450,900]},
  speed:{name:'FAST FEET',desc:'Your players run faster',costs:[200,450,900]},
  catchr:{name:'SURE HANDS',desc:'A bigger window to catch incoming balls',costs:[250,550,1100]},
  dodge:{name:'QUICK DODGE',desc:'Dodge rolls recover faster and last longer',costs:[250,550,1100]}};
let save=loadSaveFrom(null);
let saveTimer=0;
function persist(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(save))}catch(e){}try{if(window.__cloudQueue)window.__cloudQueue()}catch(e){}}
function persistSoon(){clearTimeout(saveTimer);saveTimer=setTimeout(persist,200)}
const outfit=()=>OUTFITS[save.outfit]||OUTFITS[0];
const ballSkin=()=>BALLS[save.ball]||BALLS[0];
function vib(ms){if(save.set.vib&&navigator.vibrate)try{navigator.vibrate(ms)}catch(e){}}
function shade(hex,amt){const n=parseInt(hex.slice(1),16);let r=(n>>16)&255,g=(n>>8)&255,b=n&255;
  if(amt>=0){r+=(255-r)*amt;g+=(255-g)*amt;b+=(255-b)*amt}else{r*=1+amt;g*=1+amt;b*=1+amt}
  return '#'+[r,g,b].map(v=>Math.round(clamp(v,0,255)).toString(16).padStart(2,'0')).join('')}

/* ---------- audio ---------- */
const SFX={click:'ui-click',throw:'throw-whoosh',catch:'catch',hit:'hit-body',bounce:'ball-bounce',roll:'ball-roll',tower:'tower-clang',vent:'vent-hit',wall:'wall',
  slide:'slide',miss:'swing-miss',
  whistle:'whistle-short',whistlelong:'whistle-long',cheer:'crowd-cheer',cheerbig:'crowd-cheer-big',ooh:'crowd-ooh',groan:'crowd-groan',
  applause:'applause',sting:'score-sting',buzzer:'buzzer',squeak:'sneaker-squeak',
  power:'powerup',coin:'coin-reward',unlock:'unlock-chime',beep:'countdown-beep',go:'countdown-go'};
const MUSIC={menu:'menu-loop',play:'play-loop'};
const Snd={ctx:null,bufs:{},master:null,musG:null,sfxG:null,cur:null,curName:null,want:null,loading:{},loaded:0,failed:0,loops:{},
  init(){if(this.ctx)return;try{this.ctx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){this.ctx=null;return}
    this.master=this.ctx.createGain();this.master.connect(this.ctx.destination);
    this.musG=this.ctx.createGain();this.musG.gain.value=save.set.music?0.38:0;this.musG.connect(this.master);
    this.sfxG=this.ctx.createGain();this.sfxG.gain.value=save.set.sfx?0.9:0;this.sfxG.connect(this.master);
    this.loadAll()},
  async load(name,file){if(this.bufs[name]||this.loading[name])return;this.loading[name]=true;
    try{const r=await fetch('audio/'+file);if(!r.ok)throw new Error('http '+r.status);const a=await r.arrayBuffer();this.bufs[name]=await this.ctx.decodeAudioData(a);this.loaded++}catch(e){this.failed++}
    this.loading[name]=false;if(this.want&&MUSIC[this.want]===name)this.music(this.want)},
  loadAll(){for(const k in SFX)this.load(k,'rdb-sfx-'+SFX[k]+'.ogg');for(const k in MUSIC)this.load(MUSIC[k],'rdb-music-'+MUSIC[k]+'.ogg')},
  resume(){this.init();if(this.ctx&&this.ctx.state!=='running')this.ctx.resume().catch(()=>{});if(this.want&&!this.cur)this.music(this.want)},
  play(k,vol,rate){if(!this.ctx||!save.set.sfx)return;const b=this.bufs[k];if(!b)return;
    try{const s=this.ctx.createBufferSource();s.buffer=b;s.playbackRate.value=rate||1;const g=this.ctx.createGain();g.gain.value=vol==null?1:vol;s.connect(g);g.connect(this.sfxG);s.start();return s}catch(e){}},
  loop(k,vol){if(!this.ctx||this.loops[k])return;const b=this.bufs[k];if(!b)return;
    try{const s=this.ctx.createBufferSource();s.buffer=b;s.loop=true;const g=this.ctx.createGain();g.gain.value=0;g.gain.setTargetAtTime(vol==null?0.5:vol,this.ctx.currentTime,0.2);s.connect(g);g.connect(this.sfxG);s.start();this.loops[k]={s,g}}catch(e){}},
  unloop(k){const L=this.loops[k];if(!L)return;delete this.loops[k];try{L.g.gain.setTargetAtTime(0,this.ctx.currentTime,0.25);setTimeout(()=>{try{L.s.stop()}catch(e){}},900)}catch(e){}},
  stopLoops(){for(const k in this.loops)this.unloop(k)},
  music(which){this.want=which;if(!this.ctx)return;const name=MUSIC[which];if(this.curName===name&&this.cur)return;
    const b=this.bufs[name];if(!b)return;
    if(this.cur){const old=this.cur;try{old.g.gain.setTargetAtTime(0,this.ctx.currentTime,0.25);setTimeout(()=>{try{old.s.stop()}catch(e){}},900)}catch(e){}}
    try{const s=this.ctx.createBufferSource();s.buffer=b;s.loop=true;const g=this.ctx.createGain();g.gain.value=0;g.gain.setTargetAtTime(1,this.ctx.currentTime,0.4);s.connect(g);g.connect(this.musG);s.start();this.cur={s,g};this.curName=name}catch(e){}},
  setMusic(on){if(this.musG)this.musG.gain.setTargetAtTime(on?0.38:0,this.ctx.currentTime,0.05)},
  setSfx(on){if(this.sfxG)this.sfxG.gain.setTargetAtTime(on?0.9:0,this.ctx.currentTime,0.02);if(!on)this.stopLoops()},
  duck(on){if(this.musG&&save.set.music)this.musG.gain.setTargetAtTime(on?0.07:0.38,this.ctx.currentTime,0.1)},
  stats(){return {loaded:this.loaded,failed:this.failed}}};

/* ---------- RUN ads wrapper with safe fallbacks ---------- */
const Ads={busy:false,
  host(){try{return !!(window.CGAds&&CGAds.available&&CGAds.isRunHost&&CGAds.isRunHost())}catch(e){return false}},
  preview(kind,name,ms){if(QS.get('noads')==='1')return Promise.resolve(true);
    return new Promise(res=>{const o=$('adov');$('adkind').textContent=kind;$('adname').textContent=name;
      const bar=$('adbar');o.classList.add('on');const t0=performance.now();
      const f=()=>{const k=(performance.now()-t0)/ms;bar.style.width=Math.min(100,k*100)+'%';if(k<1)requestAnimationFrame(f);else{o.classList.remove('on');res(true)}};f()})},
  async rewarded(id,name){if(this.busy)return false;this.busy=true;Snd.duck(true);let ok=false;
    try{if(this.host()){ok=await CGAds.showRewarded({adDisplayId:id,adDisplayName:name});if(!ok)UI.toast('No ad ready right now. Try again in a moment.')}
      else ok=await this.preview('REWARDED AD PREVIEW',name,2000)}catch(e){ok=false}
    Snd.duck(false);this.busy=false;try{CGAnalytics.recordCustomEvent('rewarded_'+id,{ok:!!ok})}catch(e){}return !!ok},
  async interstitial(id,name){if(this.busy)return;this.busy=true;Snd.duck(true);
    try{if(this.host())await CGAds.showInterstitial({adDisplayId:id,adDisplayName:name});else await this.preview('AD BREAK PREVIEW',name,1500)}catch(e){}
    Snd.duck(false);this.busy=false}};

/* ======================= match state ======================= */
const st={mode:'menu',paused:false,anim:0,shake:0,match:0,mode2:'season',phase:'idle',phaseT:0,clock:ROUND_T,tod:'day',
  players:[],balls:[],ctrl:0,charge:0,charging:false,meter:0,rounds:[0,0],round:1,roundLost:[0,0],
  banner:null,floats:[],parts:[],result:null,coinsEarned:0,dblUsed:false,contUsed:false,endless:{round:0,score:0},
  stats:null,diff:0,rain:[],streak:0,slowmo:0,roundHits:[0,0]};
function banner(title,sub,col,dur){st.banner={title,sub:sub||'',col:col||'#fff',t:0,dur:dur||1.6}}
function floatText(txt,x,y,z,col,size){st.floats.push({txt,x,y,z,life:1.3,max:1.3,col:col||'#fff',size:size||1})}
function burst(x,y,z,col,n,spd){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=spd*rnd(0.3,1);st.parts.push({x,y,z,vx:Math.cos(a)*v,vy:Math.abs(Math.sin(a))*v*0.9+1,vz:Math.sin(a)*v*0.5,life:rnd(0.4,0.9),col,r:rnd(0.08,0.2)})}}
function teamKit(team){return team===0?outfit():CPU_KITS[st.match%CPU_KITS.length]}
const attackDir=team=>team===0?1:-1;

function makePlayers(){
  const ps=[];
  for(let team=0;team<2;team++)for(let k=0;k<3;k++){
    ps.push({i:ps.length,team,k,x:0,z:0,vx:0,vz:0,face:attackDir(team),spd:0,anim:Math.random()*5,
      out:false,outOrder:0,hold:null,pose:'idle',poseT:0,throwT:0,catchT:0,dodgeT:0,dodgeCool:0,dodgeDX:0,dodgeDZ:0,
      hitT:0,think:0,tx:0,tz:0,aiThrow:0,skin:(team*3+k*2+(team?1:0))%6,hair:(k*2+team)%6,num:[7,11,23,4,9,15][team*3+k],
      build:k===1?1.06:k===2?0.95:1,reviveT:0,cool:0});
  }
  return ps}
function makeBalls(){return [0,1,2].map(i=>({i,x:0,z:0,y:0,vx:0,vy:0,vz:0,holder:null,live:false,thrownBy:null,team:-1,bounces:0,tower:false,vent:false,spin:0,rest:0,trail:[]}))}

function placeRound(){
  st.players.forEach(p=>{const s=p.team===0?-1:1;
    p.x=s*(HX-1.6);p.z=[4.2,ZM,11.6][p.k];p.vx=p.vz=0;p.out=false;p.hold=null;p.face=attackDir(p.team);
    p.pose='idle';p.throwT=0;p.catchT=0;p.dodgeT=0;p.hitT=0;p.think=rnd(0.2,0.6);p.aiThrow=rnd(0.6,1.4);p.reviveT=0});
  st.balls=makeBalls();
  st.balls.forEach((b,i)=>{b.x=0;b.z=[ZM-5.2,ZM,ZM+5.2][i];b.y=roofH(0)+BR});
  st.charging=false;st.charge=0;st.clock=ROUND_T*(FAST?0.35:1);
  st.roundLost=[0,0];st.roundHits=[0,0];
  pickCtrl();
}
function alive(team){return st.players.filter(p=>p.team===team&&!p.out)}
function pickCtrl(){
  const c=st.players[st.ctrl];
  if(c&&c.team===0&&!c.out)return;
  const a=alive(0);if(a.length){const h=a.find(p=>p.hold!=null);st.ctrl=(h||a[0]).i}
}
function startMatch(i,mode2){
  st.mode='play';st.paused=false;st.match=i;st.mode2=mode2||'season';
  const M=MATCHES[i];st.tod=M.tod;
  st.diff=mode2==='endless'?clamp(M.diff+st.endless.round*0.06,0,1):M.diff;
  st.rounds=[0,0];st.round=1;st.result=null;st.coinsEarned=0;st.dblUsed=false;st.contUsed=false;st.streak=0;
  st.stats={throws:0,hits:0,catches:0,dodges:0,banks:0,vents:0,revives:0};
  st.players=makePlayers();st.ctrl=0;
  placeRound();
  st.phase='intro';st.phaseT=0;
  UI.hideAll();HUD.show(true);HUD.last='';Snd.music('play');bg=null;
  banner(mode2==='endless'?'ENDLESS ROOFTOP':'ROOFTOP TOUR '+(i+1),M.name,'#ffd23c',1.8);
}
function startRound(){placeRound();st.phase='count';st.phaseT=0;st.countN=3;Snd.play('beep',0.7)}

/* ---------- helpers ---------- */
function heldBall(p){return p.hold!=null?st.balls[p.hold]:null}
function looseBalls(){return st.balls.filter(b=>b.holder==null)}
function ventAt(x,z,pad){pad=pad||0;for(const v of VENTS)if(Math.abs(x-v.x)<v.hx+pad&&Math.abs(z-v.z)<v.hz+pad)return v;return null}
function towerAt(x,z,pad){pad=pad||0;for(const t of TOWERS)if(Math.hypot(x-t.x,z-t.z)<t.r+pad)return t;return null}
function pushOutOfObstacles(o,r){
  for(const v of VENTS){
    const dx=o.x-v.x,dz=o.z-v.z,px=v.hx+r-Math.abs(dx),pz=v.hz+r-Math.abs(dz);
    if(px>0&&pz>0){if(px<pz)o.x+=Math.sign(dx||1)*px;else o.z+=Math.sign(dz||1)*pz}}
  for(const t of TOWERS){const dx=o.x-t.x,dz=o.z-t.z,d=Math.hypot(dx,dz),m=t.r+r;
    if(d<m){const nx=d>1e-4?dx/d:1,nz=d>1e-4?dz/d:0;o.x=t.x+nx*m;o.z=t.z+nz*m}
    // v1.0.1: the back edge is close behind each tower, so a player pushed backward ends up hidden behind it.
    // Keep players on the camera side of the tower instead.
    if(Math.abs(o.x-t.x)<=m+0.05 && o.z<t.z+0.35){
      const side=Math.sqrt(Math.max(0,m*m-(o.x-t.x)*(o.x-t.x)));
      o.z=t.z+Math.max(side,0.9);
      // outer side of a tower is against the roof edge and the screen edge; step inward instead
      if(Math.abs(o.x)>Math.abs(t.x)+0.2) o.x=t.x-Math.sign(t.x)*Math.min(m, Math.abs(o.x-t.x)+0.4);
    }}
}
function slopeFactor(p,dx){ // downhill faster, uphill slower
  if(Math.abs(p.x)<0.3||Math.abs(dx)<0.05)return 1;
  const downhill=Math.sign(dx)===Math.sign(p.x);
  return downhill?1.16:0.86}
function baseSpeed(p){
  let s=p.team===0?7.4*(1+0.05*(save.up.speed||0)):7.0+0.9*st.diff;
  if(p.hold!=null)s*=0.93;
  return s}
function movePlayer(p,dx,dz,dt){
  const L=Math.hypot(dx,dz);if(L>1){dx/=L;dz/=L}
  const sp=baseSpeed(p)*slopeFactor(p,dx);
  const k=Math.min(1,9*dt);
  p.vx+=(dx*sp-p.vx)*k;p.vz+=(dz*sp-p.vz)*k;
  // standing still on a slope: slow slide downhill
  if(L<0.1&&Math.abs(p.x)>0.5)p.vx+=Math.sign(p.x)*SLOPE*9*dt;
  p.x+=p.vx*dt;p.z+=p.vz*dt;
  // v1.0.2: players keep facing the other team instead of turning their back when moving sideways or back.
  p.face=attackDir(p.team);
  boundPlayer(p);
  p.spd=Math.hypot(p.vx,p.vz);
}
function boundPlayer(p){
  const s=p.team===0?-1:1;
  const xmin=p.team===0?-HX+0.7:0.55, xmax=p.team===0?-0.55:HX-0.7;
  p.x=clamp(p.x,xmin,xmax);p.z=clamp(p.z,ZF+0.8,ZN-0.8);
  pushOutOfObstacles(p,0.55);
  p.x=clamp(p.x,xmin,xmax);p.z=clamp(p.z,ZF+0.8,ZN-0.8);
}

/* ---------- actions ---------- */
function tryPickup(p){
  if(p.out||p.hold!=null||p.dodgeT>0||p.hitT>0)return;
  for(const b of st.balls){
    if(b.holder!=null)continue;
    if(b.live&&b.team!==p.team)continue; // don't "pick up" a live ball flying at you; that's a catch or a hit
    const gy=roofH(b.x);
    if(b.y-gy>1.6)continue;
    if(Math.hypot(b.x-p.x,b.z-p.z)<1.25){giveBall(p,b);return}
  }
}
function giveBall(p,b){b.holder=p.i;p.hold=b.i;b.live=false;b.vx=b.vy=b.vz=0;b.thrownBy=null;b.trail=[];Snd.play('catch',0.35,1.25)}
function throwBall(p,power,special){
  const b=heldBall(p);if(!b)return;
  const dir=attackDir(p.team);
  let ax=IN.mx, az=-IN.my;
  // aim: default straight across; stick up/down aims depth, stick back adds height
  let tz=p.z+clamp(az,-1,1)*5.5;
  let target=null;
  const foes=alive(1-p.team);
  if(p.team===1||Math.abs(az)<0.15){
    // auto-aim at the most open opponent (prefer one not behind a vent)
    let best=null,bs=-1e9;
    for(const f of foes){let sc=-Math.abs(f.z-p.z)*0.25-Math.hypot(f.x-p.x,f.z-p.z)*0.05+Math.random()*0.6;if(behindVent(p,f))sc-=1.2;if(sc>bs){bs=sc;best=f}}
    target=best;
    if(target){tz=target.z+(p.team===1?rnd(-1,1)*(1.6-1.3*st.diff):0)}
  }
  if(p.team===0&&Math.abs(az)>=0.15)target=null;
  const tx=target?target.x:dir*8;
  let dx=tx-p.x, dz=tz-p.z;
  if(Math.sign(dx)!==dir)dx=dir*4;
  const L=Math.hypot(dx,dz)||1;dx/=L;dz/=L;
  const pw=clamp(power,0.2,1);
  let spd=(15+pw*11)*(p.team===0?1+0.06*(save.up.throwp||0):1+0.12*st.diff);
  if(special)spd*=1.25;
  // ballistic: choose flight time from distance, arc so it arrives around chest height
  const dist=Math.abs(tx-p.x)||10;
  const T=clamp(dist/spd,0.35,1.3);
  b.holder=null;p.hold=null;
  b.x=p.x+dir*0.9;b.z=p.z;b.y=roofH(p.x)+4.6;
  b.vx=dx*(L/T);b.vz=dz*(L/T);
  const targetY=roofH(tx)+3.3;
  b.vy=(targetY-b.y)/T+0.5*22*T;
  b.live=true;b.thrownBy=p.i;b.team=p.team;b.bounces=0;b.tower=false;b.vent=false;b.rest=0;b.trail=[];
  p.throwT=0.32;p.face=dir;p.cool=0.35;
  Snd.play('throw',0.8,special?0.85:1+pw*0.15);
  if(p.team===0){st.stats.throws++;save.throws++}
  if(special){burst(b.x,b.y,b.z,'#ffd23c',10,5)}
}
function behindVent(from,f){
  // is a vent between thrower and target roughly on the line?
  for(const v of VENTS){
    const ax=from.x,az=from.z,bx=f.x,bz=f.z;const dx=bx-ax,dz=bz-az;const L2=dx*dx+dz*dz||1;
    let t=((v.x-ax)*dx+(v.z-az)*dz)/L2;if(t<=0.05||t>=0.98)continue;
    const px=ax+dx*t,pz=az+dz*t;
    if(Math.abs(px-v.x)<v.hx+0.4&&Math.abs(pz-v.z)<v.hz+0.6)return true}
  return false}
function startCatch(p){
  if(p.out||p.dodgeT>0)return;
  p.catchT=0.26+(p.team===0?0.05*(save.up.catchr||0):0.06*st.diff);
}
function tryCatch(p,b){
  if(p.catchT<=0||p.hold!=null)return false;
  const d=Math.hypot(b.x-p.x,b.z-p.z);
  return d<1.9+(p.team===0?0.15*(save.up.catchr||0):0)}
function startDodge(p){
  if(p.out||p.dodgeT>0||p.dodgeCool>0)return;
  let dx=IN.mx,dz=-IN.my;
  if(p.team===1||Math.hypot(dx,dz)<0.2){dz=Math.random()<0.5?-1:1;dx=0}
  const L=Math.hypot(dx,dz)||1;
  p.dodgeDX=dx/L;p.dodgeDZ=dz/L;
  p.dodgeT=0.34+(p.team===0?0.04*(save.up.dodge||0):0);
  p.dodgeCool=1.1-(p.team===0?0.15*(save.up.dodge||0):0.3*st.diff);
  p.face=attackDir(p.team); // v1.0.2: stay facing the opponents while dodging
  Snd.play('slide',0.45,1.3);
}
function knockOut(p,byTeam,label,col){
  if(p.out)return;
  p.out=true;p.hitT=0.6;p.outOrder=++st.outSeq||(st.outSeq=1);
  if(p.hold!=null){const b=st.balls[p.hold];b.holder=null;b.live=false;b.vx=rnd(-2,2);b.vz=rnd(-2,2);p.hold=null}
  st.roundLost[p.team]++;
  const gy=roofH(p.x);
  floatText(label||'OUT!',p.x,gy+7,p.z,col||'#ff6b6b',1.2);
  burst(p.x,gy+3.5,p.z,'#ffffff',12,5);
  st.shake=0.25;vib(60);
  if(p.team===1){save.hits++;st.stats.hits++;st.streak++;save.bestStreak=Math.max(save.bestStreak,st.streak);Snd.play('hit',1);Snd.play('cheer',0.5)}
  else {save.hitsTaken++;st.streak=0;Snd.play('hit',1);Snd.play('groan',0.45)}
  if(st.ctrl===p.i)pickCtrl();
}
function reviveOne(team,x,z){
  const outs=st.players.filter(p=>p.team===team&&p.out).sort((a,b)=>a.outOrder-b.outOrder);
  if(!outs.length)return;
  const p=outs[0];p.out=false;p.reviveT=1.2;p.hitT=0;
  const s=team===0?-1:1;p.x=s*(HX-3);p.z=clamp(z,ZF+1.5,ZN-1.5);p.vx=p.vz=0;
  floatText('BACK IN!',p.x,roofH(p.x)+7,p.z,'#86efac',1.1);Snd.play('power',0.7);
  if(team===0){save.revives++;st.stats.revives++;pickCtrl()}
}
function onCatch(p,b){
  const thrower=b.thrownBy!=null?st.players[b.thrownBy]:null;
  giveBall(p,b);p.catchT=0;p.poseT=0.3;
  Snd.play('catch',1);
  floatText('CAUGHT!',p.x,roofH(p.x)+7.2,p.z,'#ffd23c',1.2);
  if(p.team===0){save.catches++;st.stats.catches++;Snd.play('cheer',0.55)}else Snd.play('ooh',0.5);
  if(thrower&&thrower.team!==p.team)knockOut(thrower,p.team,'CAUGHT OUT!','#fca5a5');
  reviveOne(p.team,p.x,p.z);
}

/* ======================= ball physics ======================= */
const GRAV=22;
function stepBalls(dt){
  for(const b of st.balls){
    if(b.holder!=null){
      const p=st.players[b.holder];const dir=p.face;
      // v1.0.3: put the held ball in the hands, in front of the chest (matches the hold pose hands)
      const wind=st.charging&&p.i===st.ctrl;
      const bob=p.spd>1.2?Math.abs(Math.sin((p.anim||0)*2.4))*0.08:0;
      const bs=0.98*(p.build||1);
      if(wind){b.x=p.x+dir*(-1.35)*bs;b.y=roofH(p.x)+6.5*bs}
      else{b.x=p.x+dir*1.40*bs;b.y=roofH(p.x)+4.15*bs}
      b.z=p.z+0.35;
      continue}
    const px=b.x,py=b.y,pz=b.z;
    b.vy-=GRAV*dt;
    b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;
    b.spin+=Math.hypot(b.vx,b.vz)*dt*2;
    // trail
    if(b.live){b.trail.push([b.x,b.y,b.z]);if(b.trail.length>7)b.trail.shift()}else b.trail.length=0;
    // vents: block throws
    for(const v of VENTS){
      const gy=roofH(v.x);
      if(b.y-BR<gy+v.h&&b.y+BR>gy-0.5){
        const dx=b.x-v.x,dz=b.z-v.z;
        const ox=v.hx+BR-Math.abs(dx),oz=v.hz+BR-Math.abs(dz);
        if(ox>0&&oz>0){
          if(ox<oz){b.x+=Math.sign(dx||1)*ox;b.vx=-b.vx*0.55}else{b.z+=Math.sign(dz||1)*oz;b.vz=-b.vz*0.55}
          if(b.live){b.live=false;if(b.team===0){save.ventBlocks++}Snd.play('vent',0.7,1.1);burst(b.x,b.y,b.z,'#cbd5e1',6,3)}
          else Snd.play('vent',0.3,1.2);
        }
      } else if(b.y-BR<=gy+v.h+0.05&&py-BR>=gy+v.h-0.05&&Math.abs(b.x-v.x)<v.hx+BR&&Math.abs(b.z-v.z)<v.hz+BR&&b.vy<0&&py-BR>=gy+v.h-0.1){
        // landed on top of a vent
        b.y=gy+v.h+BR;b.vy=-b.vy*0.45;b.vx*=0.8;b.vz*=0.8;if(b.live)b.live=false;
      }
    }
    // water towers: ricochet, ball stays live
    for(const t of TOWERS){
      const gy=roofH(t.x);
      if(b.y<gy+t.h+1.2){
        const dx=b.x-t.x,dz=b.z-t.z,d=Math.hypot(dx,dz),m=t.r+BR;
        if(d<m){
          const nx=d>1e-4?dx/d:1,nz=d>1e-4?dz/d:0;
          b.x=t.x+nx*m;b.z=t.z+nz*m;
          const vn=b.vx*nx+b.vz*nz;
          if(vn<0){b.vx-=1.7*vn*nx;b.vz-=1.7*vn*nz;b.vx*=0.86;b.vz*=0.86;
            Snd.play('tower',b.live?0.9:0.4,rnd(0.92,1.08));
            if(b.live){b.tower=true;burst(b.x,b.y,b.z,'#fcd9a8',8,4);floatText('CLANG!',b.x,b.y+1.5,b.z,'#fde68a',0.9)}
          }
        }
      }
    }
    // parapets
    if(b.x<-HX+BR){b.x=-HX+BR;b.vx=Math.abs(b.vx)*0.6;b.live=false;Snd.play('wall',0.4)}
    if(b.x>HX-BR){b.x=HX-BR;b.vx=-Math.abs(b.vx)*0.6;b.live=false;Snd.play('wall',0.4)}
    if(b.z<ZF+BR){b.z=ZF+BR;b.vz=Math.abs(b.vz)*0.6;b.live=false;Snd.play('wall',0.4)}
    if(b.z>ZN-BR){b.z=ZN-BR;b.vz=-Math.abs(b.vz)*0.6;b.live=false;Snd.play('wall',0.4)}
    // roof
    const gy=roofH(b.x);
    if(b.y<gy+BR){
      b.y=gy+BR;
      if(b.vy<-2.2){b.vy=-b.vy*0.52;b.bounces++;Snd.play('bounce',clamp(-b.vy/12,0.2,0.8),rnd(0.9,1.1))}
      else b.vy=0;
      if(b.live){b.live=false}
      // rolling: friction + slope pulls downhill
      const wet=st.tod==='rain'?0.6:1;
      const fr=Math.exp(-(b.vy===0?1.6:0.4)*wet*dt);
      b.vx*=fr;b.vz*=fr;
      if(b.vy===0&&Math.abs(b.x)>0.2)b.vx+=Math.sign(b.x)*SLOPE*26*(st.tod==='rain'?1.35:1)*dt;
    }
    // hits & catches
    if(b.live){
      for(const p of st.players){
        if(p.out||p.team===b.team||p.reviveT>0)continue;
        const dx=b.x-p.x,dz=b.z-p.z;
        if(Math.hypot(dx,dz)>1.05+BR)continue;
        const rel=b.y-roofH(p.x);
        const top=p.dodgeT>0?2.6:6.6;
        if(rel<-0.2||rel>top)continue;
        if(p.dodgeT>0){ // rolled under it
          if(p.team===0&&!p.dodgeCounted){p.dodgeCounted=true;save.dodges++;st.stats.dodges++;floatText('DODGED!',p.x,roofH(p.x)+6,p.z,'#a5f3fc',1)}
          continue}
        if(tryCatch(p,b)){onCatch(p,b);break}
        knockOut(p,b.team,b.tower?'BANK SHOT!':'OUT!',b.tower?'#fde68a':'#ff6b6b');
        if(b.tower&&b.team===0){save.towerBanks++;st.stats.banks++;Snd.play('cheerbig',0.6)}
        b.live=false;b.vx=-b.vx*0.3;b.vz=rnd(-3,3);b.vy=3;
        break}
    }
  }
}

/* ======================= players: human & AI ======================= */
function updateHuman(dt){
  pickCtrl();
  const p=st.players[st.ctrl];
  if(!p||p.team!==0||p.out)return;
  if(p.dodgeT>0){p.x+=p.dodgeDX*15*dt;p.z+=p.dodgeDZ*15*dt;boundPlayer(p);return}
  if(p.hitT>0)return;
  // v1.0.2: up on the keys, stick or joystick is +IN.my, but larger z is nearer and lower on screen.
  // Negate so up moves the player up the screen. Aim and dodge already use -IN.my and are left alone.
  movePlayer(p,IN.mx,-IN.my,dt);
  tryPickup(p);
  if(st.charging&&p.hold!=null){st.charge=Math.min(1,st.charge+dt*1.25);p.face=1}
}
function incomingThreat(p){
  let best=null,bt=9;
  for(const b of st.balls){
    if(b.holder!=null||!b.live||b.team===p.team)continue;
    const closing=(p.x-b.x)*b.vx+(p.z-b.z)*b.vz;
    if(closing<=0)continue;
    const t=Math.hypot(p.x-b.x,p.z-b.z)/Math.max(1,Math.hypot(b.vx,b.vz));
    if(t<bt){bt=t;best=b}}
  return best?{b:best,t:bt}:null}
function predictAt(b,t){return {x:b.x+b.vx*t,z:b.z+b.vz*t,y:b.y+b.vy*t-0.5*GRAV*t*t}}
function updateAIPlayer(p,dt){
  if(p.out)return;
  if(p.dodgeT>0){p.x+=p.dodgeDX*15*dt;p.z+=p.dodgeDZ*15*dt;boundPlayer(p);return}
  if(p.hitT>0)return;
  const d=st.diff;
  const human=p.team===0;
  const react=human?0.55:0.32-0.2*d;   // teammates react slower than opponents
  // threat response
  const th=incomingThreat(p);
  if(th&&th.t<react+0.25){
    const pr=predictAt(th.b,th.t);
    const miss=Math.hypot(pr.x-p.x,(pr.z-p.z))+Math.max(0,pr.y-roofH(p.x)-6.6);
    if(th.t<react&&miss<1.6){
      const r=Math.random();
      const catchChance=human?0.0:(p.hold==null?0.18+0.45*d:0);
      const dodgeChance=human?0.35:0.3+0.4*d;
      if(p.hold==null&&r<catchChance){startCatch(p)}
      else if(r<catchChance+dodgeChance){IN_AI_DODGE(p,pr)}
      else { // sidestep
        const side=pr.z>p.z?-1:1;movePlayer(p,0,side*1,dt)}
      p.think=0.2;
      if(!human||true){tryPickup(p)}
      return}
  }
  p.think-=dt;
  if(p.think<=0){
    p.think=rnd(0.25,0.5);
    const s=p.team===0?-1:1;
    if(p.hold!=null){
      // move up toward the line a bit, keep spread
      p.tx=s*rnd(3.5,8.5);p.tz=clamp([4.5,ZM,11][p.k]+rnd(-2,2),ZF+1.5,ZN-1.5);
    } else {
      const lb=looseBalls().filter(b=>!b.live||b.team===p.team).sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z));
      // only chase a ball on own side or near the middle
      const cand=lb.find(b=>p.team===0?b.x<1.5:b.x>-1.5);
      if(cand){p.tx=cand.x;p.tz=cand.z}
      else {
        // hide near a vent on own side, or hold position
        const vs=VENTS.filter(v=>p.team===0?v.x<0:v.x>0);
        const v=vs[p.k%vs.length];
        if(v&&Math.random()<0.55){p.tx=v.x+s*(v.hx+1.1);p.tz=v.z+rnd(-0.8,0.8)}
        else {p.tx=s*rnd(6,11);p.tz=[4.5,ZM,11][p.k]}
      }
    }
  }
  const dx=p.tx-p.x,dz=p.tz-p.z,L=Math.hypot(dx,dz);
  if(L>0.4)movePlayer(p,dx/Math.max(1,L)*Math.min(1,L),dz/Math.max(1,L)*Math.min(1,L),dt);else movePlayer(p,0,0,dt);
  if(human)p.face=-1; // teammates face the opponents? team 0 faces right
  p.face=attackDir(p.team);
  tryPickup(p);
  if(p.hold!=null){
    p.aiThrow-=dt;
    if(p.aiThrow<=0){
      p.aiThrow=rnd(0.9,1.8)*(human?1.3:1.2-0.5*d);
      const svx=IN.mx,svz=IN.my;IN.mx=0;IN.my=0;
      throwBall(p,rnd(0.55,1),false);
      IN.mx=svx;IN.my=svz;
    }
  }
}
function IN_AI_DODGE(p,pr){
  const sdx=IN.mx,sdz=IN.my;
  startDodge(p);
  // dodge perpendicular to ball travel
  p.dodgeDX=0;p.dodgeDZ=pr.z>p.z?-1:1;
  IN.mx=sdx;IN.my=sdz;
}
function updatePlayers(dt){
  for(const p of st.players){
    p.anim+=dt*(2+p.spd*1.3);
    p.throwT=Math.max(0,p.throwT-dt);p.catchT=Math.max(0,p.catchT-dt);p.dodgeCool=Math.max(0,p.dodgeCool-dt);
    p.dodgeT=Math.max(0,p.dodgeT-dt);if(p.dodgeT<=0)p.dodgeCounted=false;
    p.hitT=Math.max(0,p.hitT-dt);p.reviveT=Math.max(0,p.reviveT-dt);p.cool=Math.max(0,p.cool-dt);
    if(p.out){ // walk to the bench on the near sideline
      const bx=(p.team===0?-1:1)*(HX-2.2-p.k*1.9), bz=ZN+0.0;
      p.benchX=bx;
    }
  }
  if(st.phase!=='play'){for(const p of st.players){p.vx*=0.8;p.vz*=0.8}return}
  updateHuman(dt);
  for(const p of st.players){if(p.i===st.ctrl&&p.team===0&&!p.out)continue;updateAIPlayer(p,dt)}
  // separate players
  for(let i=0;i<st.players.length;i++)for(let j=i+1;j<st.players.length;j++){
    const a=st.players[i],b=st.players[j];if(a.out||b.out)continue;
    const dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz);
    if(d<1.3&&d>1e-3){const push=(1.3-d)/2;a.x-=dx/d*push;a.z-=dz/d*push;b.x+=dx/d*push;b.z+=dz/d*push;boundPlayer(a);boundPlayer(b)}
  }
}

/* ======================= round & match flow ======================= */
function teamOuts(team){return st.players.filter(p=>p.team===team&&p.out).length}
function checkRoundEnd(){
  const a0=alive(0).length,a1=alive(1).length;
  if(a0===0||a1===0){endRound(a1===0&&a0>0?0:a0===0&&a1>0?1:-1);return true}
  if(st.clock<=0){
    if(a0>a1)endRound(0);else if(a1>a0)endRound(1);else endRound(-1);
    return true}
  return false}
function endRound(winner){
  st.phase='roundend';st.phaseT=0;st.roundWinner=winner;st.charging=false;
  if(winner===0){st.rounds[0]++;save.roundsWon++;if(alive(0).length===3)save.perfectRounds++;Snd.play('whistle',0.9);Snd.play('cheer',0.7);banner('ROUND WON!','You '+st.rounds[0]+' - '+st.rounds[1]+' '+MATCHES[st.match].short,'#86efac',2.2)}
  else if(winner===1){st.rounds[1]++;save.roundsLost++;Snd.play('whistle',0.9);Snd.play('groan',0.6);banner('ROUND LOST','You '+st.rounds[0]+' - '+st.rounds[1]+' '+MATCHES[st.match].short,'#fca5a5',2.2)}
  else {Snd.play('whistle',0.9);banner('ROUND DRAWN','Play it again','#fff',2)}
  persistSoon();
}
function totalStars(){return save.stars.reduce((a,b)=>a+b,0)}
function finishMatch(){
  const won=st.rounds[0]>st.rounds[1];
  const M=MATCHES[st.match];
  save.games++;save.played++;
  let stars=0,unlocked=-1;const gearUnlocked=[];
  if(won)save.wins++;else save.losses++;
  let coins=25+st.stats.hits*6+st.stats.catches*10+st.stats.banks*15;
  const r={won,you:st.rounds[0],cpu:st.rounds[1],stars:0,unlocked:-1,gearUnlocked,styleWin:false};
  if(st.mode2==='season'){
    if(won){
      stars=1;if(st.rounds[1]===0)stars=2;if(st.rounds[1]===0&&st.stats.catches>=1)stars=3;
      if(stars>save.stars[st.match])save.stars[st.match]=stars;
      if(st.match+1<NM&&save.unlocked<st.match+2){save.unlocked=st.match+2;unlocked=st.match+1}
      if(st.match===NM-1&&!save.seasonDone){save.seasonDone=1}
      coins+=60+st.match*15+(st.rounds[1]===0?30:0);
      Snd.play('sting',0.8);Snd.play('applause',0.6);
    } else Snd.play('buzzer',0.28);
    if(totalStars()>=12&&!save.outfits.includes(1)){save.outfits.push(1);gearUnlocked.push('PIGEON GREY KIT')}
  } else {
    if(won){st.endless.round++;coins+=50+st.endless.round*10;Snd.play('sting',0.8);
      if(st.endless.round>save.endlessBest){save.endlessBest=st.endless.round;r.newBest=true}
      r.endlessWin=true}
    else {r.endlessOver=true;save.endlessRuns++;Snd.play('buzzer',0.28)}
  }
  r.stars=stars;r.unlocked=unlocked;
  st.coinsEarned=coins;save.coins+=coins;
  st.result=r;st.mode='result';
  persist();
  HUD.show(false);Snd.stopLoops();
  UI.result();
}
function updatePlay(dt){
  st.phaseT+=dt;
  if(st.banner){st.banner.t+=dt;if(st.banner.t>st.banner.dur)st.banner=null}
  if(st.phase==='intro'){
    if(st.phaseT>1.6){startRound()}
    return}
  if(st.phase==='count'){
    const n=3-Math.floor(st.phaseT/0.7);
    if(n!==st.countN&&n>0){st.countN=n;Snd.play('beep',0.7)}
    if(st.phaseT>2.1){st.phase='play';st.phaseT=0;Snd.play('go',0.9);Snd.play('whistle',0.8);banner('DODGEBALL!','Round '+st.round,'#fff',1)}
    return}
  if(st.phase==='roundend'){
    stepBalls(dt);
    if(st.phaseT>2.4){
      if(st.rounds[0]>=WIN_ROUNDS||st.rounds[1]>=WIN_ROUNDS){finishMatch();return}
      if(st.roundWinner!==-1)st.round++;
      startRound();
    }
    return}
  st.clock-=dt;
  updatePlayers(dt);
  stepBalls(dt);
  st.meter=clamp(st.meter+dt*0.035,0,1);
  checkRoundEnd();
}

/* ======================= view / projection ======================= */
const V={w:0,h:0,dpr:1,fx:0,fw:0,s:1,horizon:0,zc:30,yc:14,phone:true,camX:0};
function resize(){
  const w=window.innerWidth,h=window.innerHeight;V.w=w;V.h=h;
  V.dpr=Math.min(2,window.devicePixelRatio||1);
  cv.width=Math.round(w*V.dpr);cv.height=Math.round(h*V.dpr);
  V.phone=(w/h)<1.15;
  V.fw=w;V.fx=0;
  document.documentElement.style.setProperty('--fx','0px');
  document.documentElement.style.setProperty('--rx','0px');
  for(const el of document.querySelectorAll('.side'))el.style.display='none';
  V.zc=30;V.yc=13;
  // v1.0.1: portrait phones look down more steeply so the roof court fills the tall empty sky.
  // Near edge stays put (it is independent of yc); the far edge rises toward the HUD.
  // fit the roof width (HX + parapet) across the screen, and the roof depth vertically
  const kN=1/(ZN+1.6-ZN+V.zc), kF=1/(ZN+1.6-ZF+V.zc);
  const halfW=HX+1.6;
  const sW=(V.fw*(V.phone?0.99:0.96))/(2*halfW)* (ZN+1.6-ZM+V.zc);
  // vertical room: from skyline top to near parapet bottom
  const topY=h*(V.phone?0.27:0.10), botY=h*(V.phone?0.80:0.95);
  const sH=(botY-topY)/(V.yc*kN-(V.yc-9.5)*kF);
  V.s=Math.min(sW,sH*1.0);
  if(!V.phone&&sW<sH)V.s=sW;
  V.horizon=botY-V.yc*V.s*kN;
  if(V.phone){
    // keep the roof in the upper-middle, controls sit over the near edge
    V.s=sW*1.0;
    V.horizon=h*0.71-V.yc*V.s*kN;
    // Raise the camera until the water-tower tops sit just under the HUD, using the empty sky.
    const hudBottom=h*0.145;
    const towerTopY=7.4+2.3; // tank plus cone, world height above roof
    const zT=2.3;
    const kT=V.s/((ZN+1.6-zT)+V.zc);
    // tower apex y = horizon + (yc - (roofH + towerTopY)) * kT, horizon = h*0.71 - yc*s*kN
    // solve yc so apex is at hudBottom
    const roofT=RIDGE-SLOPE*13.4;
    const denom=(kT-V.s*kN);
    // apex = h*0.71 - yc*V.s*kN + yc*kT - (roofT+towerTopY)*kT
    // hudBottom = h*0.71 + yc*(kT - s*kN) - (roofT+towerTopY)*kT
    if(denom<-0.0001){
      const ycWant=(hudBottom - h*0.71 + (roofT+towerTopY)*kT)/denom;
      V.yc=Math.max(13, Math.min(86, ycWant));
    }
    V.horizon=h*0.71-V.yc*V.s*kN;
  }
  bg=null}
window.addEventListener('resize',resize);
function proj(x,y,z){const d=(ZN+1.6-z)+V.zc;const k=V.s/d;return {x:V.fx+V.fw/2+(x-V.camX)*k,y:V.horizon+(V.yc-y)*k,k}}
function quad(pts,fill,stroke,lw){cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y));cx.closePath();if(fill){cx.fillStyle=fill;cx.fill()}if(stroke){cx.strokeStyle=stroke;cx.lineWidth=lw||1;cx.stroke()}}
function ell(x,y,rx,ry,fill){cx.beginPath();cx.ellipse(x,y,Math.max(0.1,rx),Math.max(0.1,ry),0,0,TAU);if(fill){cx.fillStyle=fill;cx.fill()}}
function rrect(x,y,w,h,r,fill){r=Math.min(r,Math.abs(w)/2,Math.abs(h)/2);cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath();if(fill){cx.fillStyle=fill;cx.fill()}}
function text(t,x,y,size,fill,stroke,align){cx.font=size+'px '+FONT;cx.textAlign=align||'center';cx.textBaseline='middle';
  if(stroke){cx.lineWidth=Math.max(2,size*0.16);cx.strokeStyle=stroke;cx.lineJoin='round';cx.strokeText(t,x,y)}cx.fillStyle=fill;cx.fillText(t,x,y)}
function P(x,y,z){return proj(x,y,z)}
// point on the roof surface
function RP(x,z,up){return proj(x,roofH(x)+(up||0),z)}

/* ---------- background ---------- */
let bg=null;
const TOD={
  day:{sky:['#3f95e6','#cfeeff'],roof:'#8d8f96',roof2:'#7b7d85',far:'#9fb3cc',night:0},
  sunset:{sky:['#5b3f8f','#f6a15a'],roof:'#8a7f86',roof2:'#756a72',far:'#8d6f9a',night:0.15},
  night:{sky:['#060b22','#1b2a55'],roof:'#4a4f5e',roof2:'#3d4250',far:'#1a2344',night:1},
  rain:{sky:['#4b5a6b','#8d9bab'],roof:'#6c7079',roof2:'#5b5f68',far:'#7d8a99',night:0.1}};
function buildBg(){
  bg=document.createElement('canvas');bg.width=cv.width;bg.height=cv.height;
  const c=bg.getContext('2d');const d=V.dpr;c.setTransform(d,0,0,d,0,0);
  const T=TOD[st.tod]||TOD.day;
  const farY=proj(0,roofH(0),ZF).y;
  let g=c.createLinearGradient(0,0,0,Math.max(40,farY+60));g.addColorStop(0,T.sky[0]);g.addColorStop(1,T.sky[1]);
  c.fillStyle=g;c.fillRect(0,0,V.w,V.h);
  if(st.tod==='night'){c.fillStyle='#fff';for(let i=0;i<70;i++){const x=(i*97.3)%V.w,y=(i*53.7)%Math.max(10,farY*0.9);c.globalAlpha=0.35+(i%3)*0.2;c.fillRect(x,y,1.6,1.6)}c.globalAlpha=1;
    c.fillStyle='#f6f1d0';c.beginPath();c.arc(V.w*0.82,Math.max(30,farY*0.3),Math.max(10,V.w*0.025),0,TAU);c.fill()}
  else if(st.tod!=='rain'){c.fillStyle='rgba(255,255,255,.78)';for(const [fx,fy,s] of [[0.12,0.3,1],[0.5,0.16,0.7],[0.88,0.36,0.9]]){const x=V.w*fx,y=Math.max(20,farY)*fy+10,r=V.w*0.035*s;c.beginPath();c.arc(x,y,r,0,TAU);c.arc(x+r,y+r*0.2,r*0.8,0,TAU);c.arc(x-r,y+r*0.2,r*0.7,0,TAU);c.fill()}}
  else {c.fillStyle='rgba(230,236,244,.35)';for(const [fx,fy,s] of [[0.2,0.3,1.3],[0.62,0.2,1.1]]){const x=V.w*fx,y=Math.max(20,farY)*fy+10,r=V.w*0.04*s;c.beginPath();c.arc(x,y,r,0,TAU);c.arc(x+r,y+r*0.2,r*0.8,0,TAU);c.arc(x-r,y+r*0.2,r*0.7,0,TAU);c.fill()}}
  // distant skyline behind the far parapet
  const base=proj(0,roofH(HX)+1.0,ZF).y;
  for(let layer=0;layer<2;layer++){
    c.fillStyle=layer?shade(T.far,-0.18):T.far;
    const n=16;
    for(let i=0;i<n;i++){
      const bw=V.w/n*(layer?1.25:1), x=i*bw-(layer?bw*0.4:0);
      const hh=(layer?40:70)+((i*53+layer*29)% (layer?50:90));
      const top=base-hh*(V.w/1280)*1.1+ (layer?18:0);
      c.fillRect(x,top,bw*0.86,base-top+40);
      // windows
      c.fillStyle=st.tod==='night'?'rgba(255,226,140,.75)':'rgba(255,255,255,.28)';
      for(let wy=top+8;wy<base-6;wy+=12)for(let wx=x+5;wx<x+bw*0.8;wx+=10){if(((wx*7+wy*3+i)|0)%3)c.fillRect(wx,wy,4,6)}
      c.fillStyle=layer?shade(T.far,-0.18):T.far;
      if(i%4===1){c.fillRect(x+bw*0.4,top-18,3,18)}
    }
  }
  // far parapet wall (outside face) and roof
  const wallH=1.1;
  // building side below near edge
  const nearY=proj(0,roofH(HX)-0.9,ZN+1.2).y;
  c.fillStyle=st.tod==='night'?'#2a2430':'#6b4a3e';c.fillRect(0,nearY,V.w,V.h-nearY+2);
  c.fillStyle='rgba(0,0,0,.12)';for(let y=nearY+10;y<V.h;y+=14)c.fillRect(0,y,V.w,2);
  // roof surface: two slopes
  const bq=(pts,fill)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();c.fillStyle=fill;c.fill()};
  const roofQuad=(x0,x1,col)=>{
    const pts=[RP(x0,ZF),RP(x1,ZF),RP(x1,ZN),RP(x0,ZN)];
    bq(pts,col)};
  roofQuad(-HX,0,T.roof);
  roofQuad(0,HX,shade(T.roof,-0.07));
  // tar seams running down the slopes
  c.strokeStyle='rgba(0,0,0,.13)';c.lineWidth=1.5;
  for(let x=-HX+2;x<HX;x+=2.4){const a=RP(x,ZF),b=RP(x,ZN);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()}
  // gravel speckles
  c.fillStyle='rgba(255,255,255,.07)';for(let i=0;i<220;i++){const x=((i*131.7)%(HX*2))-HX,z=ZF+((i*47.3)%100)/100*(ZN-ZF);const p=RP(x,z);c.fillRect(p.x,p.y,Math.max(1,p.k*0.1),Math.max(1,p.k*0.06))}
  // court lines painted on the roof
  const line=(pts,col,lw)=>{c.beginPath();pts.forEach((p,i)=>{const q=RP(p[0],p[1],0.02);i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y)});c.strokeStyle=col;c.lineWidth=lw;c.stroke()};
  const lw=Math.max(2,RP(0,ZM).k*0.13);
  line([[-HX+0.8,ZF+0.6],[-HX+0.8,ZN-0.6]],'rgba(255,255,255,.75)',lw);
  line([[HX-0.8,ZF+0.6],[HX-0.8,ZN-0.6]],'rgba(255,255,255,.75)',lw);
  line([[-HX+0.8,ZF+0.6],[HX-0.8,ZF+0.6]],'rgba(255,255,255,.75)',lw);
  line([[-HX+0.8,ZN-0.6],[HX-0.8,ZN-0.6]],'rgba(255,255,255,.75)',lw);
  // ridge / center line
  line([[0,ZF+0.6],[0,ZN-0.6]],'rgba(255,210,60,.9)',lw*1.3);
  // attack lines
  line([[-HX*0.5,ZF+0.6],[-HX*0.5,ZN-0.6]],'rgba(255,255,255,.35)',lw*0.7);
  line([[HX*0.5,ZF+0.6],[HX*0.5,ZN-0.6]],'rgba(255,255,255,.35)',lw*0.7);
  // slope arrows showing downhill
  c.fillStyle='rgba(255,255,255,.22)';
  for(const s of [-1,1])for(const z of [ZM-4.5,ZM+4.5]){const x=s*HX*0.72;const a=RP(x-s*0.9,z),b=RP(x+s*0.9,z-0.5),e=RP(x+s*0.9,z+0.5);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.lineTo(e.x,e.y);c.closePath();c.fill()}
  // front face of the roof slab, following the slope down from the near edge
  {
    const xs=[];for(let x=-HX-0.6;x<HX+0.6;x+=0.85)xs.push(x);xs.push(HX+0.6);
    const top=xs.map(x=>RP(x,ZN));
    const bot=xs.map(x=>proj(x,roofH(x)-0.95,ZN+1.2)).reverse();
    bq(top.concat(bot),st.tod==='night'?'#2e2a33':'#5e463c');
  }
  // parapets
  const parapet=(pts,top,side)=>{bq(pts,side)};
  // far parapet
  {
    const x0=-HX-0.6,x1=HX+0.6;
    const yb0=roofH(HX)-0.1;
    const fl=proj(x0,roofH(x0),ZF),fr=proj(x1,roofH(x1),ZF);
    const tl=proj(x0,roofH(x0)+wallH,ZF),tr=proj(x1,roofH(x1)+wallH,ZF);
    bq([tl,tr,fr,fl],st.tod==='night'?'#5a3a32':'#9d5a46');
    const tl2=proj(x0,roofH(x0)+wallH,ZF-0.5),tr2=proj(x1,roofH(x1)+wallH,ZF-0.5);
    bq([tl2,tr2,tr,tl],st.tod==='night'?'#7a5248':'#c27a62');
  }
  // side parapets
  for(const s of [-1,1]){
    const x=s*(HX+0.3);
    const a=RP(x,ZF),b=RP(x,ZN+1.2);
    const at=proj(x,roofH(HX)+wallH,ZF),bt=proj(x,roofH(HX)+wallH,ZN+1.2);
    bq([at,bt,b,a],st.tod==='night'?'#5a3a32':'#9d5a46');
    const xo=s*(HX+0.9);
    const ato=proj(xo,roofH(HX)+wallH,ZF),bto=proj(xo,roofH(HX)+wallH,ZN+1.2);
    bq([ato,bto,bt,at],st.tod==='night'?'#7a5248':'#c27a62');
  }
  // near parapet (low, in front), following the slope
  {
    const xs=[];for(let x=-HX-0.9;x<HX+0.9;x+=0.85)xs.push(x);xs.push(HX+0.9);
    const base=xs.map(x=>proj(x,roofH(x)-0.95,ZN+1.2));
    const top=xs.map(x=>proj(x,roofH(x)-0.35,ZN+1.2));
    bq(top.concat(base.slice().reverse()),st.tod==='night'?'#6a463c':'#b56a52');
    const top2=xs.map(x=>proj(x,roofH(x)-0.25,ZN+0.8));
    bq(top2.concat(top.slice().reverse()),st.tod==='night'?'#7a5248':'#c98a70');
  }
  // building wall below the sloped near parapet
  {
    const xs=[];for(let x=-HX-0.9;x<HX+0.9;x+=0.85)xs.push(x);xs.push(HX+0.9);
    const top=xs.map(x=>proj(x,roofH(x)-0.95,ZN+1.2));
    const pts=top.concat([{x:V.w+50,y:V.h+50},{x:-50,y:V.h+50}]);
    bq(pts,st.tod==='night'?'#2a2430':'#6b4a3e');
    c.save();c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();c.clip();
    c.fillStyle='rgba(0,0,0,.12)';for(let y=Math.min(...top.map(p=>p.y))+12;y<V.h;y+=14)c.fillRect(0,y,V.w,2);
    c.restore();
  }
  if(st.tod==='rain'){c.fillStyle='rgba(190,215,240,.10)';for(const [x,z,r] of [[-8,11,3],[9,6,2.5],[2,13,3.5],[-3,5,2]]){const p=RP(x,z);c.beginPath();c.ellipse(p.x,p.y,r*p.k,r*p.k*0.35,0,0,TAU);c.fill()}}
}

/* ---------- props ---------- */
function drawVent(v){
  const gy=roofH(v.x);
  const x0=v.x-v.hx,x1=v.x+v.hx,z0=v.z-v.hz,z1=v.z+v.hz,top=gy+v.h;
  // shadow
  const sh=[proj(x0+0.5,gy+0.02,z1+0.1),proj(x1+0.7,gy+0.02,z1+0.1),proj(x1+0.9,gy+0.02,z1+1.0),proj(x0+0.7,gy+0.02,z1+1.0)];
  quad(sh,'rgba(0,0,0,.22)');
  const metal=st.tod==='night'?'#5d6775':'#9aa5b1', metalD=st.tod==='night'?'#3c4450':'#6b7682', metalL=st.tod==='night'?'#7b8694':'#c3ccd6';
  // front face
  quad([proj(x0,top,z1),proj(x1,top,z1),proj(x1,gy,z1),proj(x0,gy,z1)],metalD);
  // side face
  const sx=v.x<0?x1:x0;
  quad([proj(sx,top,z0),proj(sx,top,z1),proj(sx,gy,z1),proj(sx,gy,z0)],shade(metalD,-0.15));
  // top
  quad([proj(x0,top,z0),proj(x1,top,z0),proj(x1,top,z1),proj(x0,top,z1)],metalL);
  // louvers on front
  cx.strokeStyle='rgba(20,25,35,.55)';cx.lineWidth=Math.max(1,proj(v.x,0,v.z).k*0.06);
  for(let i=1;i<=3;i++){const y=gy+v.h*i/4;const a=proj(x0+0.2,y,z1+0.01),b=proj(x1-0.2,y,z1+0.01);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}
  // fan housing on top
  const c0=proj(v.x,top+0.35,v.z-0.1);
  ell(c0.x,c0.y,v.hx*0.55*c0.k,v.hx*0.3*c0.k,metal);
  ell(c0.x,c0.y-c0.k*0.05,v.hx*0.38*c0.k,v.hx*0.2*c0.k,metalD);
  // outline
  cx.strokeStyle='rgba(20,20,30,.45)';cx.lineWidth=1.2;
}
function drawTower(t){
  const gy=roofH(t.x);
  const base=gy+2.6, top=gy+t.h;
  // legs
  cx.strokeStyle=st.tod==='night'?'#3b2a1e':'#5b3d26';
  for(let i=0;i<4;i++){
    const a=Math.PI/4+i*Math.PI/2;const lx=t.x+Math.cos(a)*t.r*0.8,lz=t.z+Math.sin(a)*t.r*0.8;
    if(Math.sin(a)<-0.2)continue;
    const p0=proj(lx,roofH(lx),lz),p1=proj(lx*0+t.x+Math.cos(a)*t.r*0.92,base,lz);
    cx.lineWidth=Math.max(2,p0.k*0.22);cx.beginPath();cx.moveTo(p0.x,p0.y);cx.lineTo(p1.x,p1.y);cx.stroke();
  }
  // cross braces
  cx.lineWidth=Math.max(1,proj(t.x,0,t.z).k*0.08);
  {const a=proj(t.x-t.r*0.7,gy+0.3,t.z+t.r*0.6),b=proj(t.x+t.r*0.7,base,t.z+t.r*0.8);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke();
   const c2=proj(t.x+t.r*0.7,gy+0.3,t.z+t.r*0.6),d2=proj(t.x-t.r*0.7,base,t.z+t.r*0.8);cx.beginPath();cx.moveTo(c2.x,c2.y);cx.lineTo(d2.x,d2.y);cx.stroke()}
  // tank: cylinder
  const L=proj(t.x-t.r,0,t.z),R=proj(t.x+t.r,0,t.z);
  const yT=proj(t.x,top,t.z).y,yB=proj(t.x,base,t.z).y;
  const g=cx.createLinearGradient(L.x,0,R.x,0);
  const w1=st.tod==='night'?'#6b4a2e':'#a8743f',w2=st.tod==='night'?'#4a3220':'#7d5228',w3=st.tod==='night'?'#7d5836':'#c08a4e';
  g.addColorStop(0,w2);g.addColorStop(0.35,w3);g.addColorStop(0.7,w1);g.addColorStop(1,w2);
  cx.fillStyle=g;cx.fillRect(L.x,yT,R.x-L.x,yB-yT);
  // staves
  cx.strokeStyle='rgba(40,22,10,.35)';cx.lineWidth=1;
  for(let i=1;i<8;i++){const x=L.x+(R.x-L.x)*i/8;cx.beginPath();cx.moveTo(x,yT);cx.lineTo(x,yB);cx.stroke()}
  // hoops
  cx.strokeStyle=st.tod==='night'?'#2b3038':'#3f4650';cx.lineWidth=Math.max(1.5,L.k*0.12);
  for(const f of [0.12,0.5,0.88]){const y=yT+(yB-yT)*f;cx.beginPath();cx.moveTo(L.x,y);cx.lineTo(R.x,y);cx.stroke()}
  // bottom ellipse
  ell((L.x+R.x)/2,yB,(R.x-L.x)/2,(R.x-L.x)*0.13,w2);
  // conical roof
  const apex=proj(t.x,top+2.3,t.z);
  const rl=proj(t.x-t.r-0.25,top,t.z),rr=proj(t.x+t.r+0.25,top,t.z);
  cx.beginPath();cx.moveTo(apex.x,apex.y);cx.lineTo(rr.x,rr.y);cx.ellipse((rl.x+rr.x)/2,rl.y,(rr.x-rl.x)/2,(rr.x-rl.x)*0.14,0,0,Math.PI);cx.closePath();
  cx.fillStyle=st.tod==='night'?'#3a3028':'#6b4b33';cx.fill();
  ell((rl.x+rr.x)/2,rl.y,(rr.x-rl.x)/2,(rr.x-rl.x)*0.14,st.tod==='night'?'#4a3d32':'#7d5a3e');
  cx.strokeStyle='rgba(20,15,10,.5)';cx.lineWidth=1.2;cx.strokeRect(L.x,yT,R.x-L.x,yB-yT);
}
function drawBallSprite(b){
  const p=proj(b.x,b.y,b.z),k=p.k;
  const S=ballSkin();
  // shadow on roof
  const gy=roofH(b.x);const sp=proj(b.x,gy+0.03,b.z);
  const hgt=Math.max(0,b.y-gy-BR);
  cx.globalAlpha=clamp(0.35-hgt*0.03,0.08,0.35);ell(sp.x,sp.y,BR*1.3*k*(1+hgt*0.05),BR*0.5*k,'#000');cx.globalAlpha=1;
  const r=BR*k;
  const g=cx.createRadialGradient(p.x-r*0.35,p.y-r*0.4,r*0.1,p.x,p.y,r*1.05);
  g.addColorStop(0,shade(S.c,0.45));g.addColorStop(0.55,S.c);g.addColorStop(1,S.d);
  cx.beginPath();cx.arc(p.x,p.y,r,0,TAU);cx.fillStyle=g;cx.fill();
  cx.strokeStyle='rgba(20,10,10,.55)';cx.lineWidth=Math.max(1,r*0.08);cx.stroke();
  cx.save();cx.translate(p.x,p.y);cx.rotate(b.spin*0.3);
  cx.strokeStyle=S.line;cx.globalAlpha=0.55;cx.lineWidth=Math.max(1,r*0.09);
  cx.beginPath();cx.ellipse(0,0,r*0.95,r*0.35,0.6,0,TAU);cx.stroke();
  cx.beginPath();cx.ellipse(0,0,r*0.35,r*0.95,-0.4,0,TAU);cx.stroke();
  cx.restore();cx.globalAlpha=1;
  if(b.live&&b.tower){cx.strokeStyle='rgba(255,220,90,.8)';cx.lineWidth=2;cx.beginPath();cx.arc(p.x,p.y,r*1.35,0,TAU);cx.stroke()}
}

/* ---------- characters: illustrated adult players in profile (~7.5 heads tall), Cul-de-Sac Sluggers v1.0.1 style ---------- */
const CH_OL='rgba(26,20,38,.62)';
function chGrad(x0,y0,x1,y1,stops){const g=cx.createLinearGradient(x0,y0,x1,y1);stops.forEach(s=>g.addColorStop(s[0],s[1]));return g}
function chStroke(pts,col,lw){cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.strokeStyle=col;cx.lineWidth=lw;cx.lineCap='round';cx.lineJoin='round';cx.stroke()}
function chPolyPath(pts){cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath()}
function chFill(pts,fill,ol,olw){chPolyPath(pts);cx.fillStyle=fill;cx.fill();if(ol){cx.strokeStyle=ol;cx.lineWidth=olw;cx.lineJoin='round';cx.stroke()}}
function chChainGeo(pts,ws){
  const n=pts.length,Nn=[];
  for(let i=0;i<n;i++){let dx,dy;
    if(i===0){dx=pts[1][0]-pts[0][0];dy=pts[1][1]-pts[0][1]}
    else if(i===n-1){dx=pts[n-1][0]-pts[n-2][0];dy=pts[n-1][1]-pts[n-2][1]}
    else{const ax=pts[i][0]-pts[i-1][0],ay=pts[i][1]-pts[i-1][1],la=Math.hypot(ax,ay)||1e-6,bx=pts[i+1][0]-pts[i][0],by=pts[i+1][1]-pts[i][1],lb=Math.hypot(bx,by)||1e-6;
      dx=ax/la+bx/lb;dy=ay/la+by/lb}
    const L=Math.hypot(dx,dy)||1e-6;let nx=-dy/L,ny=dx/L;
    if(i>0&&i<n-1){const ax=pts[i][0]-pts[i-1][0],ay=pts[i][1]-pts[i-1][1],la=Math.hypot(ax,ay)||1e-6;const c=nx*(-ay/la)+ny*(ax/la);if(Math.abs(c)>0.3){nx/=Math.abs(c);ny/=Math.abs(c)}}
    Nn.push([nx,ny])}
  const Lf=pts.map((p,i)=>[p[0]+Nn[i][0]*ws[i],p[1]+Nn[i][1]*ws[i]]);
  const Rt=pts.map((p,i)=>[p[0]-Nn[i][0]*ws[i],p[1]-Nn[i][1]*ws[i]]);
  return {Lf,Rt,Nn}}
function chChain(pts,ws,c,shadeC,ol,olw){
  const {Lf,Rt,Nn}=chChainGeo(pts,ws);
  cx.beginPath();Lf.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));
  for(let i=Rt.length-1;i>=0;i--)cx.lineTo(Rt[i][0],Rt[i][1]);cx.closePath();
  const p0=pts[0],w0=ws[0],n0=Nn[0];
  const g=cx.createLinearGradient(p0[0]+n0[0]*w0,p0[1]+n0[1]*w0,p0[0]-n0[0]*w0,p0[1]-n0[1]*w0);
  g.addColorStop(0,c);g.addColorStop(0.55,c);g.addColorStop(1,shadeC);
  cx.fillStyle=g;cx.fill();
  if(ol){cx.strokeStyle=ol;cx.lineWidth=olw;cx.lineJoin='round';cx.stroke()}
  return {Lf,Rt,Nn}}
const SKINS=[['#f0c49a','#c68f63','#f8d8b8'],['#e6b386','#bf835a','#f4cba2'],['#c68a5c','#9a6238','#dba77c'],['#a56a43','#7a4a2a','#bf845c'],['#8d5a3b','#643c24','#a8704c'],['#d9a276','#b07a50','#ecc09a']];
const HAIRS=['#3e2614','#1c120c','#5a3a1e','#2a1a10','#6b4423','#4a4a4a'];

/* two-bone IK: returns the middle joint (knee/elbow) */
function ik(a,b,l1,l2,bend){
  let dx=b[0]-a[0],dy=b[1]-a[1];let d=Math.hypot(dx,dy);
  const maxd=(l1+l2)*0.995;if(d>maxd){dx*=maxd/d;dy*=maxd/d;d=maxd;b=[a[0]+dx,a[1]+dy]}
  d=Math.max(d,0.01);
  const m=(l1*l1-l2*l2+d*d)/(2*d);
  const h=Math.sqrt(Math.max(0,l1*l1-m*m));
  const ux=dx/d,uy=dy/d;
  return [a[0]+ux*m-uy*h*bend, a[1]+uy*m+ux*h*bend]}

/* Pose library. Local units: 1 unit ~ 1/7.5 of body height, y up negative.
   Each pose: hip, chest lean, head tilt, feet [front, back] (x, lift), hands [throw arm, off arm], flags */
function poseSpec(pose,t,o){
  const sw=Math.sin(t*2.4), sw2=Math.sin(t*2.4+Math.PI);
  const P={hipY:-3.55,lean:0.08,headTilt:0,feet:[[0.55,0],[-0.55,0]],
    handT:[0.75,-3.05],handO:[0.55,-3.25],bendT:1,bendO:1,crouch:0,lie:0,ballInHand:false,expr:'calm'};
  switch(pose){
    case 'ready': { // athletic ready stance, knees bent, hands up in front
      // v1.0.4: ready players bounce lightly and keep their hands moving
      const b=Math.sin(t*3.1);
      P.hipY=-3.3+b*0.07;P.lean=0.2+b*0.03;P.feet=[[0.85,0],[-0.8,0]];P.handT=[1.25+b*0.08,-4.15-b*0.1];P.handO=[1.0-b*0.06,-3.75+b*0.08];P.expr='focus';break}
    case 'run': {
      // v1.0.4: bigger stride, higher knee lift, stronger arm swing and a clearer bob
      P.hipY=-3.45+Math.abs(sw)*0.2;P.lean=0.36;
      P.feet=[[0.2+sw*1.45,Math.max(0,sw)*0.85],[-0.2+sw2*1.45,Math.max(0,sw2)*0.85]];
      P.handT=[-0.6-sw*0.95,-3.6+Math.abs(sw)*0.15];P.handO=[0.8+sw*0.9,-4.15];
      break}
    case 'hold': { // holding a ball at the chest, ready
      const b=Math.sin(t*3.1);
      P.hipY=-3.32+b*0.06;P.lean=0.18;P.feet=[[0.8,0],[-0.75,0]];P.handT=[1.05,-4.25-b*0.06];P.handO=[1.25,-4.05-b*0.06];P.ballInHand=true;P.expr='focus';break}
    case 'holdrun': { // v1.0.3: running while holding a ball, hands keep the ball in front of the chest
      P.hipY=-3.45+Math.abs(sw)*0.18;P.lean=0.28;
      P.feet=[[0.2+sw*1.4,Math.max(0,sw)*0.8],[-0.2+sw2*1.4,Math.max(0,sw2)*0.8]];
      P.handT=[1.05,-4.25];P.handO=[1.25,-4.05];P.ballInHand=true;P.expr='focus';break}
    case 'windup': // arm cocked back behind the head
      P.hipY=-3.35;P.lean=-0.12;P.feet=[[0.55,0],[-0.95,0]];P.handT=[-1.25,-6.15];P.handO=[1.15,-4.6];P.ballInHand=true;P.expr='focus';break;
    case 'release': { // arm extended forward after the throw
      // v1.0.4: the throw travels from the cocked arm through the release into the follow-through
      const q=o.tp==null?0.45:Math.max(0,Math.min(1,o.tp));
      const L=(a,b)=>a+(b-a)*q;
      if(q<0.5){const k=q/0.5;
        P.hipY=L(-3.35,-3.3);P.lean=-0.12+(0.38-(-0.12))*k;
        P.feet=[[0.55+(1.05-0.55)*k,0],[-0.95,0.25*k]];
        P.handT=[-1.25+(2.15-(-1.25))*k,-6.15+(-4.75-(-6.15))*k];
        P.handO=[1.15+(-0.75-1.15)*k,-4.6+(-3.6-(-4.6))*k];
      } else {const k=(q-0.5)/0.5;
        P.hipY=-3.3;P.lean=0.38+0.16*k;
        P.feet=[[1.05+0.15*k,0],[-0.95,0.25]];
        P.handT=[2.15+0.25*k,-4.75+0.7*k];
        P.handO=[-0.75-0.2*k,-3.6+0.15*k];
      }
      P.expr='effort';break}
    case 'catch': // both hands reaching out in front
      P.hipY=-3.22;P.lean=0.3;P.feet=[[1.05,0],[-0.95,0]];P.handT=[2.25,-4.7];P.handO=[2.15,-4.1];P.expr='focus';break;
    case 'dodge': // diving low, body stretched
      // v1.0.4: lower and longer, arms reaching ahead
      P.hipY=-1.85;P.lean=1.15;P.feet=[[-1.85,0.7],[-2.25,0.25]];P.handT=[2.35,-2.55];P.handO=[2.0,-1.9];P.expr='effort';break;
    case 'hit': // knocked back, arms flung up
      P.hipY=-3.4;P.lean=-0.45;P.headTilt=-0.3;P.feet=[[0.35,0],[-0.9,0.2]];P.handT=[-0.9,-5.9];P.handO=[-1.3,-4.9];P.expr='hurt';break;
    case 'sit': // sitting out on the bench, knees up
      P.hipY=-1.55;P.lean=-0.15;P.feet=[[1.35,0.75],[1.05,0.7]];P.handT=[0.95,-1.35];P.handO=[0.7,-1.25];P.expr='sad';P.sit=true;break;
    case 'cheer':
      P.hipY=-3.55;P.lean=-0.05;P.feet=[[0.5,0],[-0.5,0]];P.handT=[0.55,-7.6];P.handO=[-0.55,-7.5];P.expr='happy';break;
    default: // idle
      P.hipY=-3.5+Math.sin(t*1.6)*0.03;P.lean=0.06;P.feet=[[0.5,0],[-0.5,0]];P.handT=[0.35,-3.0];P.handO=[-0.3,-3.05];
  }
  return P}

/* Draw an adult dodgeball player standing on the roof at world (x,z).
   o: kit, skin, hair, pose, t, face, num, scale, ball (draw held ball), alpha */
function drawPlayer(x,z,o){
  const gy=roofH(x);
  const p=proj(x,gy,z),k=p.k;
  const S=k*0.98*(o.scale||1),u=v=>v*S,ol=Math.max(0.6,0.05*S);
  const sk=SKINS[(o.skin||0)%SKINS.length];const SK=sk[0],SKS=sk[1],SKH=sk[2];
  const hair=HAIRS[(o.hair||0)%HAIRS.length];
  const kit=o.kit;
  const pose=o.pose||'idle';
  const t=o.t||0;
  if(!isFinite(x)||!isFinite(z)||!isFinite(k))return;
  const P=poseSpec(pose,t,o);
  cx.save();cx.translate(p.x,p.y);
  if(o.alpha!=null)cx.globalAlpha=o.alpha;
  // shadow
  ell(0.1*S,0.05*S,(pose==='dodge'?2.6:1.7)*S,0.42*S,'rgba(0,0,0,.25)');
  if(o.face<0)cx.scale(-1,1);
  const J=kit.j,JS=kit.js,JH=kit.jh,TR=kit.trim,PN=kit.pants,PNS=kit.pantsS;

  const hip=[0,P.hipY];
  const lean=P.lean;
  const torsoLen=2.15;
  const chest=[hip[0]+Math.sin(lean)*torsoLen, hip[1]-Math.cos(lean)*torsoLen];
  const neck=[chest[0]+Math.sin(lean)*0.32, chest[1]-Math.cos(lean)*0.32];
  const headC=[neck[0]+Math.sin(lean+P.headTilt)*0.62+0.08, neck[1]-Math.cos(lean+P.headTilt)*0.62];

  const shoe=(fx,fy,rot,col)=>{cx.save();cx.translate(u(fx),u(-fy));cx.rotate(rot||0);
    chFill([[u(-0.42),u(-0.02)],[u(-0.44),u(-0.34)],[u(-0.2),u(-0.46)],[u(0.25),u(-0.42)],[u(0.72),u(-0.2)],[u(0.78),u(-0.04)],[u(0.7),u(0.02)],[u(-0.4),u(0.02)]],
      chGrad(0,u(-0.46),0,0,[[0,'#f8fafc'],[0.55,col||'#e2e8f0'],[1,'#94a3b8']]),CH_OL,ol);
    chFill([[u(-0.44),u(-0.1)],[u(0.76),u(-0.08)],[u(0.74),u(0.03)],[u(-0.42),u(0.03)]],'#1f2937',null);
    chStroke([[u(-0.05),u(-0.36)],[u(0.3),u(-0.28)]],kit.j,Math.max(0.6,0.06*S));
    cx.restore()};

  // legs: back leg first
  const leg=(foot,back)=>{
    const fx=foot[0],fl=foot[1];
    const ankle=[fx-0.12, -(fl+0.28)];
    const hp=[hip[0]+(back?-0.12:0.08),hip[1]+0.1];
    let knee;
    if(P.sit){knee=[fx+0.05,-1.95]} // v1.0.2: seated knee points forward
    else knee=ik(hp,ankle,1.75,1.7,-1); // v1.0.2: knees bend forward (toward the facing direction)
    const col=back?PNS:PN, colS=back?shade(PNS,-0.2):PNS;
    chChain([[u(hp[0]),u(hp[1])],[u(knee[0]),u(knee[1])],[u(ankle[0]),u(ankle[1])]],[u(0.5),u(0.36),u(0.25)],col,colS,CH_OL,ol);
    // shoe
    shoe(fx,fl,pose==='dodge'?-0.5:0,back?'#cbd5e1':'#f1f5f9');
    // side stripe
  };
  leg(P.feet[1],true);

  // off arm (far) behind torso
  const arm=(hand,back,bend)=>{
    const sh=[chest[0]+(back?-0.22:0.12),chest[1]+0.28];
    const el=ik(sh,hand,1.35,1.3,bend);
    // sleeve
    const sleeveEnd=[sh[0]+(el[0]-sh[0])*0.55,sh[1]+(el[1]-sh[1])*0.55];
    chChain([[u(sh[0]),u(sh[1])],[u(sleeveEnd[0]),u(sleeveEnd[1])]],[u(back?0.36:0.4),u(back?0.32:0.35)],back?JS:J,back?shade(JS,-0.2):JS,CH_OL,ol);
    // upper arm skin + forearm, tapered, with elbow
    chChain([[u(sleeveEnd[0]),u(sleeveEnd[1])],[u(el[0]),u(el[1])],[u(hand[0]),u(hand[1])]],[u(back?0.27:0.3),u(back?0.24:0.27),u(back?0.17:0.19)],back?SKS:SK,back?shade(SKS,-0.15):SKS,CH_OL,ol);
    // hand: palm + thumb
    const hx=hand[0],hy=hand[1];
    cx.save();cx.translate(u(hx),u(hy));
    const ang=Math.atan2(hand[1]-el[1],hand[0]-el[0]);cx.rotate(ang);
    chFill([[u(-0.05),u(-0.2)],[u(0.3),u(-0.22)],[u(0.46),u(-0.08)],[u(0.42),u(0.14)],[u(0.12),u(0.22)],[u(-0.08),u(0.16)]],back?SKS:SK,CH_OL,ol*0.9);
    chFill([[u(0.08),u(-0.16)],[u(0.3),u(-0.34)],[u(0.4),u(-0.26)],[u(0.2),u(-0.08)]],back?SKS:SKH,CH_OL,ol*0.7);
    cx.restore();
    return el};
  arm(P.handO,true,1); // v1.0.2: elbow bends backward, not forward

  leg(P.feet[0],false);

  // pelvis / shorts top
  // torso: jersey in profile, chest forward, back curved
  {
    const bk=[-Math.cos(lean),-Math.sin(lean)]; // not used
    const fw=[Math.cos(lean),Math.sin(lean)];
    const hw=0.62, cw=0.78;
    const pts=[
      [hip[0]-hw*0.95, hip[1]+0.25],
      [hip[0]-hw*1.05-Math.sin(lean)*0.6, hip[1]-0.9],
      [chest[0]-cw*0.95, chest[1]+0.1],
      [chest[0]-cw*0.6, chest[1]-0.32],
      [neck[0]-0.28, neck[1]+0.02],
      [neck[0]+0.3, neck[1]+0.04],
      [chest[0]+cw*0.95, chest[1]+0.05],
      [chest[0]+cw*1.02, chest[1]+0.75],
      [hip[0]+hw*1.15, hip[1]-0.6],
      [hip[0]+hw*0.9, hip[1]+0.3]];
    const up=[u(pts[0][0]),0];
    chFill(pts.map(q=>[u(q[0]),u(q[1])]),chGrad(u(chest[0]-1),u(chest[1]),u(chest[0]+1),u(hip[1]),[[0,JH],[0.45,J],[1,JS]]),CH_OL,ol);
    // trim at collar and hem
    chStroke([[u(neck[0]-0.22),u(neck[1]+0.06)],[u(neck[0]+0.05),u(neck[1]+0.3)],[u(neck[0]+0.3),u(neck[1]+0.06)]],TR,Math.max(0.8,0.09*S));
    chStroke([[u(hip[0]-hw*0.9),u(hip[1]+0.12)],[u(hip[0]+hw*0.85),u(hip[1]+0.16)]],TR,Math.max(0.8,0.1*S));
    // number on the chest side
    if(S>26){cx.save();cx.translate(u(chest[0]+0.25),u(chest[1]+0.95));cx.rotate(lean*0.5);cx.font=u(0.85)+'px '+FONT;cx.textAlign='center';cx.textBaseline='middle';cx.fillStyle=TR;cx.fillText(String(o.num||7),0,0);cx.restore()}
    // waistband of pants
    chFill([[u(hip[0]-hw*1.0),u(hip[1]-0.05)],[u(hip[0]+hw*1.0),u(hip[1]-0.02)],[u(hip[0]+hw*0.95),u(hip[1]+0.42)],[u(hip[0]-hw*0.95),u(hip[1]+0.4)]],chGrad(u(hip[0]-1),0,u(hip[0]+1),0,[[0,PN],[1,PNS]]),CH_OL,ol*0.8);
  }

  // neck
  chChain([[u(neck[0]-0.05),u(neck[1]+0.15)],[u(headC[0]-0.08),u(headC[1]+0.35)]],[u(0.24),u(0.22)],SKS,shade(SKS,-0.15),null);

  // head in profile facing +x
  {
    const hx=headC[0],hy=headC[1];
    cx.save();cx.translate(u(hx),u(hy));cx.rotate(lean*0.6+P.headTilt);
    const prof=[[-0.62,-0.1],[-0.58,-0.5],[-0.3,-0.78],[0.15,-0.82],[0.5,-0.62],[0.6,-0.36],[0.56,-0.22],[0.8,-0.02],[0.6,0.08],[0.62,0.2],[0.5,0.27],[0.56,0.36],[0.42,0.52],[0.2,0.62],[-0.12,0.6],[-0.42,0.42],[-0.6,0.18]];
    chFill(prof.map(q=>[u(q[0]),u(q[1])]),chGrad(u(-0.6),u(-0.6),u(0.6),u(0.5),[[0,SKH],[0.5,SK],[1,SKS]]),CH_OL,ol);
    // ear
    cx.beginPath();cx.ellipse(u(-0.12),u(0.02),u(0.13),u(0.2),0,0,TAU);cx.fillStyle=SKS;cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol*0.7;cx.stroke();
    // hair: short adult cut, sideburns
    const hr=[[-0.68,-0.05],[-0.66,-0.52],[-0.36,-0.86],[0.14,-0.92],[0.56,-0.72],[0.66,-0.46],[0.4,-0.52],[0.12,-0.46],[-0.12,-0.36],[-0.3,-0.2],[-0.36,0.12],[-0.5,0.3],[-0.62,0.2]];
    chFill(hr.map(q=>[u(q[0]),u(q[1])]),chGrad(u(-0.5),u(-0.9),u(0.3),u(0),[[0,shade(hair,0.25)],[1,hair]]),CH_OL,ol*0.8);
    // brow
    chStroke([[u(0.3),u(-0.3)],[u(0.56),u(-0.27)]],shade(hair,-0.1),Math.max(0.8,0.07*S));
    // eye
    cx.fillStyle='#fff';cx.beginPath();cx.ellipse(u(0.42),u(-0.15),u(0.1),u(0.065),0,0,TAU);cx.fill();
    cx.fillStyle='#1f2937';cx.beginPath();cx.arc(u(0.46),u(-0.15),u(0.045),0,TAU);cx.fill();
    // mouth
    if(P.expr==='hurt'){cx.beginPath();cx.ellipse(u(0.42),u(0.36),u(0.08),u(0.1),0,0,TAU);cx.fillStyle='#5b2333';cx.fill()}
    else if(P.expr==='happy'){chStroke([[u(0.3),u(0.34)],[u(0.42),u(0.42)],[u(0.54),u(0.34)]],'#6b2d2d',Math.max(0.7,0.05*S))}
    else if(P.expr==='sad'){chStroke([[u(0.32),u(0.42)],[u(0.44),u(0.36)],[u(0.54),u(0.4)]],'#6b2d2d',Math.max(0.7,0.05*S))}
    else if(P.expr==='effort'){chStroke([[u(0.32),u(0.36)],[u(0.52),u(0.37)]],'#6b2d2d',Math.max(0.8,0.06*S))}
    else chStroke([[u(0.34),u(0.37)],[u(0.52),u(0.36)]],'#7a3b32',Math.max(0.7,0.045*S));
    // jaw shading
    chStroke([[u(0.2),u(0.56)],[u(0.4),u(0.5)]],'rgba(120,70,40,.25)',Math.max(0.6,0.05*S));
    // headband for some
    if(o.band){chStroke([[u(-0.62),u(-0.42)],[u(0.1),u(-0.6)],[u(0.6),u(-0.5)]],kit.trim,Math.max(1,0.14*S))}
    cx.restore();
  }

  // throwing arm (near) in front
  arm(P.handT,false,pose==='windup'?-1:1);

  // held ball
  if(o.ball&&(P.ballInHand||pose==='hold'||pose==='windup')){
    const hb=pose==='windup'?[P.handT[0]-0.1,P.handT[1]-0.35]:[(P.handT[0]+P.handO[0])/2+0.25,(P.handT[1]+P.handO[1])/2];
    const BS=ballSkin();const r=u(0.5);
    const g=cx.createRadialGradient(u(hb[0])-r*0.35,u(hb[1])-r*0.4,r*0.1,u(hb[0]),u(hb[1]),r*1.05);
    g.addColorStop(0,shade(BS.c,0.45));g.addColorStop(0.55,BS.c);g.addColorStop(1,BS.d);
    cx.beginPath();cx.arc(u(hb[0]),u(hb[1]),r,0,TAU);cx.fillStyle=g;cx.fill();cx.strokeStyle='rgba(20,10,10,.55)';cx.lineWidth=ol;cx.stroke();
  }
  cx.restore();
}
function poseFor(p){
  if(p.out)return 'sit';
  if(p.hitT>0)return 'hit';
  if(p.dodgeT>0)return 'dodge';
  if(p.throwT>0)return 'release';   // v1.0.4: release is animated across throwT
  if(st.charging&&p.i===st.ctrl&&p.hold!=null)return 'windup';
  if(p.catchT>0)return 'catch';
  if(st.phase==='roundend'&&st.roundWinner===p.team&&!p.out)return 'cheer';
  if(p.hold!=null)return p.spd>1.2?'holdrun':'hold';  // v1.0.3: keep holding the ball in front while moving
  if(p.spd>1.2)return 'run';
  if(st.phase==='play'||st.phase==='count')return 'ready';
  return 'idle'}

/* ======================= render ======================= */
let fxLast=performance.now();
function fxDt(){const n=performance.now();const d=Math.min(0.05,(n-fxLast)/1000);fxLast=n;return st.paused?0:d}
function drawParts(dt){
  for(let i=st.parts.length-1;i>=0;i--){const q=st.parts[i];q.life-=dt;if(q.life<=0){st.parts.splice(i,1);continue}
    q.vy-=14*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;
    const gy=roofH(q.x);if(q.y<gy){q.y=gy;q.vy*=-0.3}
    const p=proj(q.x,q.y,q.z);cx.globalAlpha=clamp(q.life*1.6,0,1);ell(p.x,p.y,q.r*p.k,q.r*p.k,q.col)}
  cx.globalAlpha=1;
  for(let i=st.floats.length-1;i>=0;i--){const f=st.floats[i];f.life-=dt;if(f.life<=0){st.floats.splice(i,1);continue}
    const k=1-f.life/f.max;const p=proj(f.x,f.y+k*1.6,f.z);
    cx.globalAlpha=clamp(f.life*2,0,1);text(f.txt,p.x,p.y,Math.max(14,p.k*0.9*f.size),f.col,'rgba(20,10,30,.8)');}
  cx.globalAlpha=1}
function drawBanner(){
  const b=st.banner;if(!b)return;
  const k=b.t/b.dur;const a=k<0.15?k/0.15:k>0.8?(1-k)/0.2:1;
  const y=V.h*(V.phone?0.36:0.3);
  cx.save();cx.globalAlpha=clamp(a,0,1);
  const w=Math.min(V.w*0.8,560);
  cx.fillStyle='rgba(10,20,45,.55)';cx.fillRect(V.w/2-w/2,y-52,w,b.sub?104:70);
  text(b.title,V.w/2,y-(b.sub?14:16),Math.min(64,V.w*0.09),b.col,'rgba(20,10,30,.85)');
  if(b.sub)text(b.sub,V.w/2,y+30,Math.min(30,V.w*0.045),'#fff','rgba(20,10,30,.8)');
  cx.restore()}
function drawMarker(){
  const p=st.players[st.ctrl];if(!p||p.out||st.mode!=='play')return;
  const gy=roofH(p.x);const q=proj(p.x,gy+7.9,p.z);
  const bob=Math.sin(st.anim*5)*q.k*0.12;
  cx.fillStyle='#ffd23c';cx.strokeStyle='rgba(60,30,0,.7)';cx.lineWidth=1.5;
  cx.beginPath();cx.moveTo(q.x,q.y+bob+q.k*0.55);cx.lineTo(q.x-q.k*0.4,q.y+bob);cx.lineTo(q.x+q.k*0.4,q.y+bob);cx.closePath();cx.fill();cx.stroke();
  // ring on the roof
  const r=proj(p.x,gy+0.03,p.z);cx.strokeStyle='rgba(255,210,60,.85)';cx.lineWidth=2;cx.beginPath();cx.ellipse(r.x,r.y,1.2*r.k,0.42*r.k,0,0,TAU);cx.stroke();
}
function drawCharge(){
  if(!st.charging)return;
  const p=st.players[st.ctrl];if(!p)return;
  const q=proj(p.x,roofH(p.x)+8.6,p.z);const w=q.k*2.6,h=q.k*0.36;
  cx.fillStyle='rgba(10,20,40,.7)';rrect(q.x-w/2-2,q.y-2,w+4,h+4,4,'rgba(10,20,40,.7)');
  const g=cx.createLinearGradient(q.x-w/2,0,q.x+w/2,0);g.addColorStop(0,'#ffd23c');g.addColorStop(1,'#ef4444');
  rrect(q.x-w/2,q.y,Math.max(2,w*st.charge),h,3,g);
  // aim guide
  const az=-IN.my;const dir=1;
  cx.save();cx.setLineDash([6,6]);cx.strokeStyle='rgba(255,255,255,.6)';cx.lineWidth=2;cx.beginPath();
  for(let i=0;i<=10;i++){const t=i/10;const x=lerp(p.x,p.x+9,t);const z=lerp(p.z,p.z+clamp(az,-1,1)*5.5,t);const y=roofH(p.x)+4.2+Math.sin(t*Math.PI)*1.2-t*0.8;const s=proj(x,y,z);i?cx.lineTo(s.x,s.y):cx.moveTo(s.x,s.y)}
  cx.stroke();cx.restore();
}
function drawRain(){
  if(st.tod!=='rain')return;
  cx.strokeStyle='rgba(210,230,255,.45)';cx.lineWidth=1.2;cx.beginPath();
  const t=st.anim*900;
  for(let i=0;i<90;i++){const x=((i*173.3+t*0.25)%(V.w+40))-20;const y=((i*97.7+t)%(V.h+40))-20;cx.moveTo(x,y);cx.lineTo(x-4,y+14)}
  cx.stroke()}
function drawBench(team){
  // out players sit along the near parapet
  const outs=st.players.filter(p=>p.team===team&&p.out);
  outs.forEach((p,j)=>{
    const x=(team===0?-1:1)*(HX-2.0-j*2.0), z=ZN+0.55;
    drawPlayer(x,z,{kit:teamKit(team),skin:p.skin,hair:p.hair,pose:'sit',t:st.anim,face:team===0?1:-1,num:p.num,scale:0.92*(p.build||1),alpha:0.95});
  });
}
function drawTrails(){
  for(const b of st.balls){if(!b.live||b.trail.length<2)continue;
    for(let i=0;i<b.trail.length;i++){const q=b.trail[i];const p=proj(q[0],q[1],q[2]);cx.globalAlpha=(i/b.trail.length)*0.35;ell(p.x,p.y,BR*p.k*0.7*(i+1)/b.trail.length,BR*p.k*0.7*(i+1)/b.trail.length,b.tower?'#fde68a':'#ffffff')}
    cx.globalAlpha=1}
}
function drawMenuScene(){
  if(!st.players.length)st.players=makePlayers();
  const order=[...st.players].sort((a,b)=>a.z-b.z);
  order.forEach((p,i)=>{drawPlayer(p.x,p.z,{kit:teamKit(p.team),skin:p.skin,hair:p.hair,pose:i%3===1?'hold':'ready',t:st.anim+i,face:attackDir(p.team),num:p.num,scale:p.build,ball:i%3===1})});
}
function render(){
  const dt=fxDt();
  cx.setTransform(V.dpr,0,0,V.dpr,0,0);
  if(!bg)buildBg();
  cx.save();
  if(st.shake>0)cx.translate(rnd(-4,4)*st.shake*3,rnd(-3,3)*st.shake*3);
  cx.drawImage(bg,0,0,V.w,V.h);
  // depth-sorted objects
  const objs=[];
  for(const t of TOWERS)objs.push({z:t.z+t.r*0.2,f:()=>drawTower(t)});
  for(const v of VENTS)objs.push({z:v.z+v.hz,f:()=>drawVent(v)});
  if(st.mode==='menu'){
    // title backdrop players
    if(!st.players.length){st.players=makePlayers()}
    st.players.forEach((p,i)=>{p.x=[-13,-9.5,-6,13,9.5,6][i];p.z=[6,11,8.5,6,11,8.5][i];p.out=false});
    st.players.forEach((p,i)=>objs.push({z:p.z,f:()=>drawPlayer(p.x,p.z,{kit:teamKit(p.team),skin:p.skin,hair:p.hair,pose:['ready','hold','run'][i%3],t:st.anim*3+i,face:attackDir(p.team),num:p.num,scale:p.build,ball:i%3===1})}));
    objs.push({z:ZM,f:()=>{}});
  } else {
    for(const p of st.players){if(p.out)continue;objs.push({z:p.z,f:()=>drawPlayer(p.x,p.z,{kit:teamKit(p.team),skin:p.skin,hair:p.hair,pose:poseFor(p),t:p.anim,face:p.face,num:p.num,scale:p.build,ball:false,tp:p.throwT>0?1-p.throwT/0.32:null})})}  /* v1.0.3: held ball is drawn by the ball sprite, in the hands */
    for(const b of st.balls){if(b.holder!=null)continue;objs.push({z:b.z+0.01,f:()=>drawBallSprite(b)})}
    for(const b of st.balls){if(b.holder==null)continue;const p=st.players[b.holder];objs.push({z:p.z+0.02,f:()=>drawBallSprite(b)})}
  }
  objs.sort((a,b)=>a.z-b.z);
  drawTrails();
  for(const o of objs)o.f();
  if(st.mode!=='menu'){drawBench(0);drawBench(1)}
  if(st.mode==='play'){drawMarker();drawCharge()}
  drawParts(dt);
  drawRain();
  cx.restore();
  if(st.mode==='play'){
    drawBanner();
    if(st.phase==='count'){const n=Math.max(1,3-Math.floor(st.phaseT/0.7));text(String(n),V.w/2,V.h*(V.phone?0.4:0.36),Math.min(120,V.w*0.16),'#ffd23c','rgba(20,10,30,.85)')}
  }
}

/* ======================= HUD ======================= */
const HUD={show(on){$('hud').classList.toggle('on',on);$('hud').classList.remove('paused');this.last=''},
  last:'',
  update(){
    const tc=save.set.touch&&(V.phone||('ontouchstart' in window));
    const p=st.players[st.ctrl];const has=!!(p&&p.team===0&&!p.out&&p.hold!=null);
    $('t-act').classList.toggle('show',!!tc&&st.mode==='play');
    $('t-act').textContent=has?'THROW':'GET BALL';
    $('t-pass').classList.toggle('show',!!tc&&st.mode==='play');
    $('t-pow').classList.toggle('show',!!tc&&st.mode==='play');
    const dc=p&&p.team===0?clamp(1-p.dodgeCool/1.1,0,1):1;
    $('t-pow').classList.toggle('ready',dc>=1);
    $('h-pow').classList.toggle('on',st.mode==='play');
    $('h-pow').classList.toggle('ready',dc>=1);
    $('h-pow').querySelector('i').style.width=(dc*100)+'%';
    const cl=Math.max(0,st.clock);const mm=Math.floor(cl/60),ss=Math.floor(cl%60);
    const clock=mm+':'+String(ss).padStart(2,'0');
    const a0=alive(0).length,a1=alive(1).length;
    const key=[st.rounds.join('-'),st.round,clock,a0,a1,st.phase,tc,has].join('|');
    if(key===this.last)return;this.last=key;
    $('h-you').textContent=st.rounds[0];$('h-cpu').textContent=st.rounds[1];
    const M=MATCHES[st.match]||MATCHES[0];
    $('h-teams').textContent='ROUNDS vs '+M.short;
    $('h-inn').textContent='ROUND '+st.round;
    $('h-half').textContent=clock;
    $('h-style').innerHTML='<span class="pl you">'+'●'.repeat(a0)+'<span class="gone">'+'●'.repeat(3-a0)+'</span></span> <span class="pl cpu">'+'●'.repeat(a1)+'<span class="gone">'+'●'.repeat(3-a1)+'</span></span>';
  }};

/* ======================= UI screens ======================= */
const credit='<div class="credit">Made by Retrogamingdad</div>';
const keyName=c=>({'Space':'Space','Escape':'Esc','Enter':'Enter','ArrowLeft':'Left','ArrowRight':'Right','ArrowUp':'Up','ArrowDown':'Down','ShiftLeft':'L-Shift','ShiftRight':'R-Shift'}[c]||(c.startsWith('Key')?c.slice(3):c.startsWith('Digit')?c.slice(5):c));
const starStr=n=>'<span class="stars">'+[1,2,3].map(i=>i<=n?'★':'<span class="off">★</span>').join('')+'</span>';
const seasonWins=()=>save.stars.filter(x=>x>0).length;
const DIFFL=['EASY','EASY','MEDIUM','MEDIUM','HARD','HARD','HARD','EXPERT'];
const TODN={day:'Day',sunset:'Sunset',night:'Night',rain:'Rain'};
const UI={cur:null,sel:0,keyWait:null,from:null,usingKeys:false,
  hideAll(){for(const el of document.querySelectorAll('.scr'))el.classList.remove('on');this.cur=null},
  set(id,html){this.hideAll();const el=$(id);el.innerHTML=html;el.classList.add('on');this.cur=id;this.sel=0;this.mark()},
  buttons(){return this.cur?[...$(this.cur).querySelectorAll('.btn,.tog,.team,.mrow')].filter(b=>!b.disabled&&(b.dataset.a||b.classList.contains('tog'))):[]},
  mark(){const bs=this.buttons();bs.forEach((b,i)=>b.classList.toggle('sel',this.usingKeys&&i===this.sel))},
  move(d){const bs=this.buttons();if(!bs.length)return;this.usingKeys=true;this.sel=(this.sel+d+bs.length)%bs.length;this.mark();Snd.play('click',0.4,1.2)},
  activate(){const bs=this.buttons();if(bs.length){this.usingKeys=true;bs[clamp(this.sel,0,bs.length-1)].click()}},
  toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(this.tt);this.tt=setTimeout(()=>e.classList.remove('on'),2200)},
  title(){st.mode='menu';st.paused=false;HUD.show(false);Snd.music('menu');Snd.stopLoops();bg=null;
    if(!st.players.length){st.players=makePlayers()}
    this.set('s-title','<div class="panel" style="background:transparent;border:0;box-shadow:none;padding:0"><div class="logo"><h1>ROOFTOP<span class="b">DODGEBALL</span></h1></div>'+
      '<div class="panel"><p class="sub">3 V 3 DODGEBALL ON A CITY ROOFTOP</p>'+
      '<p class="best">TOUR WINS <b>'+seasonWins()+' / '+NM+'</b> &nbsp;&middot;&nbsp; COINS <b>'+fmt(save.coins)+'</b></p>'+
      '<button class="btn orange" data-a="season">ROOFTOP TOUR<small>MATCH '+Math.min(save.unlocked,NM)+' OF '+NM+(save.seasonDone?' &middot; CHAMPION':'')+'</small></button>'+
      '<button class="btn green" data-a="endless">ENDLESS ROOFTOP<small>BEST '+fmt(save.endlessBest)+' WINS IN A ROW</small></button>'+
      '<div class="row"><button class="btn" data-a="shop">SHOP</button><button class="btn" data-a="gear">GEAR</button></div>'+
      '<div class="row"><button class="btn" data-a="stats">RECORDS</button><button class="btn" data-a="how">HOW TO PLAY</button></div>'+
      '<button class="btn gray" data-a="settings">SETTINGS</button>'+
      credit+'<div class="tiny">v'+VERSION+' &middot; Retro Gaming Dad</div></div></div>');resize()},
  season(){let h='';
    MATCHES.forEach((M,i)=>{const un=i<save.unlocked;
      h+='<div class="mrow '+(un?'':'lock')+' '+(save.stars[i]?'done':'')+'" '+(un?'data-a="intro" data-v="'+i+'"':'')+'>'+
        '<div class="mn" style="background:linear-gradient(180deg,'+shade(M.col,0.25)+','+shade(M.col,-0.3)+')">'+(i+1)+'</div>'+
        '<div class="mi"><b>'+M.name+'</b><small>'+(un?M.desc:'Beat match '+i+' to unlock')+'</small></div>'+
        '<div class="ms">'+(un?(save.stars[i]?starStr(save.stars[i]):'PLAY'):'LOCKED')+'</div></div>'});
    this.set('s-season','<div class="panel wide"><h2 class="blue">ROOFTOP TOUR</h2><p class="best">STARS <b>'+totalStars()+' / '+(NM*3)+'</b> &middot; COINS <b>'+fmt(save.coins)+'</b></p>'+h+
      '<button class="btn gray" data-a="title">BACK</button></div>');},
  intro(i){const M=MATCHES[i];this.set('s-intro','<div class="panel"><h2>'+M.name+'</h2><div class="ryard">TOUR MATCH '+(i+1)+' OF '+NM+'</div>'+
      '<p>'+M.desc+'</p><div class="stats"><div>ROUNDS<b>FIRST TO 2</b></div><div>DIFFICULTY<b>'+DIFFL[i]+'</b></div>'+
      '<div>WEATHER<b>'+TODN[M.tod]+'</b></div><div>YOUR STARS<b>'+starStr(save.stars[i])+'</b></div></div>'+
      '<p style="font-size:13px">3 v 3. Hit an opponent to knock them out. Catch a thrown ball and the thrower is out, and one of your knocked-out teammates comes back in. First team to win 2 rounds wins the match. Stars: win = ★, win 2-0 = ★★, win 2-0 with a catch = ★★★.</p>'+
      '<button class="btn green" data-a="play" data-v="'+i+'">START MATCH</button><button class="btn gray" data-a="season">BACK</button></div>');},
  gear(){let h='<div class="dh">KITS</div><div class="teamrow">';
    OUTFITS.forEach((T,i)=>{const un=save.outfits.includes(i);const sel=save.outfit===i;
      h+='<div class="team '+(sel?'sel':'')+' '+(un?'':'lock')+'" data-a="'+(un?'outfitsel':'outfitbuy')+'" data-v="'+i+'" style="background:linear-gradient(180deg,'+T.jh+','+T.js+')"><b>'+T.name+'</b><small>'+(un?(sel?'WEARING':'TAP TO WEAR'):(i===1?'EARN 12 STARS':fmt(T.cost)+' COINS'))+'</small></div>'});
    h+='</div><div class="dh">BALLS</div><div class="teamrow">';
    BALLS.forEach((B,i)=>{const un=save.balls.includes(i);const sel=save.ball===i;
      h+='<div class="team '+(sel?'sel':'')+' '+(un?'':'lock')+'" data-a="'+(un?'ballsel':'ballbuy')+'" data-v="'+i+'" style="background:linear-gradient(180deg,#64748b,#334155)"><b><span class="ballsw" style="background:radial-gradient(circle at 35% 30%,#fff,'+B.c+' 40%,'+B.d+')"></span> '+B.name+'</b><small>'+(un?(sel?'IN USE':'TAP TO USE'):fmt(B.cost)+' COINS')+'</small></div>'});
    h+='</div>';
    this.set('s-gear','<div class="panel wide"><h2>GEAR</h2><p class="best">COINS <b>'+fmt(save.coins)+'</b> &middot; STARS <b>'+totalStars()+'</b></p>'+h+
      '<button class="btn gray" data-a="title">BACK</button></div>');},
  shop(){let h='';
    for(const k in UPS){const U=UPS[k],lv=save.up[k]||0;const cost=U.costs[lv];
      h+='<div class="ycard"><div class="yinfo"><b>'+U.name+'</b><small>'+U.desc+'</small><span class="pips">'+[0,1,2].map(i=>'<i class="'+(i<lv?'on':'')+'"></i>').join('')+'</span></div>'+
      (lv>=3?'<span class="maxed">MAX</span>':'<button class="btn ybtn '+(save.coins>=cost?'orange':'gray')+'" data-a="buy" data-v="'+k+'" '+(save.coins>=cost?'':'disabled')+'>'+fmt(cost)+'</button>')+'</div>'}
    this.set('s-shop','<div class="panel wide"><h2>SHOP</h2><p class="best">COINS <b>'+fmt(save.coins)+'</b></p><div class="ylist">'+h+'</div>'+
      '<button class="btn green dblbtn" data-a="freecoins">WATCH AD FOR 150 COINS</button>'+
      '<button class="btn gray" data-a="title">BACK</button></div>');},
  stats(){this.set('s-stats','<div class="panel"><h2 class="blue">RECORDS</h2><div class="stats">'+
      '<div>TOUR WINS<b>'+seasonWins()+' / '+NM+'</b></div><div>STARS<b>'+totalStars()+' / '+(NM*3)+'</b></div>'+
      '<div>GAMES PLAYED<b>'+fmt(save.games)+'</b></div><div>WINS - LOSSES<b>'+fmt(save.wins)+' - '+fmt(save.losses)+'</b></div>'+
      '<div>ROUNDS WON<b>'+fmt(save.roundsWon)+'</b></div><div>ROUNDS LOST<b>'+fmt(save.roundsLost)+'</b></div>'+
      '<div>THROWS<b>'+fmt(save.throws)+'</b></div><div>OPPONENTS HIT<b>'+fmt(save.hits)+'</b></div>'+
      '<div>TIMES HIT<b>'+fmt(save.hitsTaken)+'</b></div><div>CATCHES<b>'+fmt(save.catches)+'</b></div>'+
      '<div>DODGES<b>'+fmt(save.dodges)+'</b></div><div>BEST HIT STREAK<b>'+fmt(save.bestStreak)+'</b></div>'+
      '<div>WATER TOWER BANK HITS<b>'+fmt(save.towerBanks)+'</b></div><div>VENT BLOCKS<b>'+fmt(save.ventBlocks)+'</b></div>'+
      '<div>TEAMMATES BROUGHT BACK<b>'+fmt(save.revives)+'</b></div><div>PERFECT ROUNDS<b>'+fmt(save.perfectRounds)+'</b></div>'+
      '<div>ENDLESS BEST<b>'+fmt(save.endlessBest)+'</b></div><div>ENDLESS RUNS<b>'+fmt(save.endlessRuns)+'</b></div>'+
      '</div><button class="btn gray" data-a="title">BACK</button></div>');},
  how(){this.set('s-how','<div class="panel"><h2>HOW TO PLAY</h2><ul class="howto">'+
      '<li><b>Move:</b> you control the player with the yellow arrow. Walk over a loose ball to pick it up.</li>'+
      '<li><b>Throw:</b> hold THROW to charge, let go to throw. Aim up or down the roof with the stick. A longer charge throws harder.</li>'+
      '<li><b>Catch:</b> press CATCH just as a thrown ball reaches you. A catch knocks the thrower out and brings back one of your knocked-out teammates.</li>'+
      '<li><b>Dodge:</b> DODGE rolls out of the way. A ball that flies over a rolling player misses.</li>'+
      '<li><b>Slanted roof:</b> the roof slopes down from the middle ridge to both edges. Loose balls roll downhill, and you run faster downhill than uphill.</li>'+
      '<li><b>Vents are cover:</b> a thrown ball that hits a vent is blocked and drops dead.</li>'+
      '<li><b>Water towers:</b> balls ricochet off the water towers and stay live, so a bank shot can knock someone out from the side.</li>'+
      '<li><b>Rounds:</b> a round ends when one team is all out, or when time runs out (the team with more players standing wins). First to win 2 rounds wins the match.</li>'+
      '<li><b>Touch:</b> joystick on the left, buttons on the right. <b>Keyboard:</b> move keys, throw key, catch key, dodge key. <b>Controller:</b> stick moves, A throw, B catch, X dodge.</li>'+
      '<li><b>Rooftop Tour:</b> 8 matches against tougher teams. Win to unlock the next match. <b>Endless:</b> keep playing matches until you lose.</li></ul>'+
      '<button class="btn gray" data-a="'+(this.from==='pause'?'pause':'title')+'">BACK</button></div>');},
  settings(){const t=(k,label)=>'<div class="tog" data-a="toggle" data-v="'+k+'"><span>'+label+'</span><span class="v '+(save.set[k]?'':'off')+'">'+(save.set[k]?'ON':'OFF')+'</span></div>';
    this.set('s-settings','<div class="panel"><h2 class="blue">SETTINGS</h2>'+t('music','Music')+t('sfx','Sound effects')+t('vib','Vibration')+t('touch','Touch controls')+
      '<button class="btn" data-a="keys">KEYBOARD KEYS</button>'+
      '<button class="btn red" data-a="resetask">RESET PROGRESS</button>'+
      '<button class="btn gray" data-a="'+(this.from==='pause'?'pause':'title')+'">BACK</button></div>');},
  keys(){let h='';for(const a of ACTS)h+='<div class="keyrow '+(this.keyWait===a?'wait':'')+'"><span>'+ACTNAME[a]+'</span><button class="btn" data-a="rebind" data-v="'+a+'">'+(this.keyWait===a?'PRESS A KEY':keyName(save.keys[a]))+'</button></div>';
    this.set('s-keys','<div class="panel"><h2 class="blue">KEYBOARD KEYS</h2><p style="font-size:13px">Tap a key button, then press the new key. Arrow keys always move too.</p>'+h+
      '<button class="btn" data-a="keydefaults">RESTORE DEFAULTS</button><button class="btn gray" data-a="settings">BACK</button></div>');},
  pause(){if(st.mode!=='play')return;st.paused=true;this.from='pause';Snd.stopLoops();st.charging=false;
    const M=MATCHES[st.match];
    this.set('s-pause','<div class="panel"><h2>PAUSED</h2><p>'+(st.mode2==='endless'?'Endless Rooftop &middot; Match '+(st.endless.round+1):'Tour Match '+(st.match+1)+' &middot; '+M.name)+'</p>'+
      '<p class="best">YOU <b>'+st.rounds[0]+'</b> &middot; '+M.short+' <b>'+st.rounds[1]+'</b> &middot; ROUND <b>'+st.round+'</b></p>'+
      '<button class="btn green" data-a="resume">RESUME</button>'+
      '<div class="row"><button class="btn" data-a="how">HOW TO PLAY</button><button class="btn" data-a="settings">SETTINGS</button></div>'+
      '<button class="btn" data-a="restart">RESTART MATCH</button>'+
      '<button class="btn red" data-a="quit">QUIT</button></div>');},
  resume(){st.paused=false;this.from=null;this.hideAll();HUD.show(true)},
  result(){const r=st.result;if(!r)return;
    const M=MATCHES[st.match];
    const s=st.stats||{hits:0,catches:0,banks:0};
    const sty='<div class="stats"><div>OPPONENTS HIT<b>'+fmt(s.hits)+'</b></div><div>CATCHES<b>'+fmt(s.catches)+'</b></div>'+
      '<div>BANK SHOT HITS<b>'+fmt(s.banks)+'</b></div><div>THROWS<b>'+fmt(s.throws)+'</b></div></div>';
    if(st.mode2==='endless'&&r.endlessOver){
      this.set('s-result','<div class="panel"><h2 class="red">RUN OVER</h2><div class="ryard">ENDLESS ROOFTOP</div>'+
        '<div class="scorebig">'+st.endless.round+'</div><p>wins in a row</p>'+(r.newBest?'<div class="newbest">NEW BEST!</div>':'<p class="best">BEST <b>'+fmt(save.endlessBest)+'</b></p>')+
        '<div class="scorebig" style="font-size:36px">'+r.you+'<span>-</span>'+r.cpu+'</div>'+sty+
        '<p class="best">COINS EARNED <b>+'+fmt(st.coinsEarned)+'</b> &middot; TOTAL <b>'+fmt(save.coins)+'</b></p>'+
        (st.dblUsed?'':'<button class="btn orange dblbtn" data-a="dbl">DOUBLE COINS (WATCH AD)</button>')+
        '<div class="row"><button class="btn green" data-a="endless">PLAY AGAIN</button><button class="btn gray" data-a="title">MENU</button></div></div>');return}
    if(st.mode2==='endless'&&r.endlessWin){
      this.set('s-result','<div class="panel"><h2 class="green">YOU WIN!</h2><div class="ryard">ENDLESS ROOFTOP &middot; '+st.endless.round+' IN A ROW</div>'+
        '<div class="scorebig">'+r.you+'<span>-</span>'+r.cpu+'</div>'+sty+
        '<p class="best">COINS EARNED <b>+'+fmt(st.coinsEarned)+'</b> &middot; TOTAL <b>'+fmt(save.coins)+'</b></p>'+
        (st.dblUsed?'':'<button class="btn orange dblbtn" data-a="dbl">DOUBLE COINS (WATCH AD)</button>')+
        '<button class="btn green" data-a="nextendless">NEXT MATCH</button>'+
        '<button class="btn gray" data-a="title">MENU</button></div>');return}
    const nx=st.match+1;
    this.set('s-result','<div class="panel"><h2 class="'+(r.won?'green':'red')+'">'+(r.won?(st.match===NM-1?'ROOFTOP CHAMPIONS!':'YOU WIN!'):'YOU LOSE')+'</h2>'+
      '<div class="ryard">'+M.name+'</div>'+
      '<div class="scorebig">'+r.you+'<span>-</span>'+r.cpu+'</div><p style="font-size:12px;margin:0">rounds</p>'+
      (r.won?'<div>'+starStr(r.stars)+'</div>':'')+sty+
      '<p class="best">COINS EARNED <b>+'+fmt(st.coinsEarned)+'</b> &middot; TOTAL <b>'+fmt(save.coins)+'</b></p>'+
      (r.unlocked>=0?'<div class="newbest">UNLOCKED: '+MATCHES[r.unlocked].name+'</div>':'')+
      (r.gearUnlocked&&r.gearUnlocked.length?'<div class="newbest">NEW: '+r.gearUnlocked.join(', ')+'</div>':'')+
      (st.dblUsed?'':'<button class="btn orange dblbtn" data-a="dbl">DOUBLE COINS (WATCH AD)</button>')+
      (!r.won&&!st.contUsed?'<button class="btn green dblbtn" data-a="rematch">REMATCH (WATCH AD)</button>':'')+
      (r.won&&nx<NM?'<button class="btn green" data-a="intro" data-v="'+nx+'">NEXT MATCH</button>':'')+
      '<div class="row"><button class="btn" data-a="play" data-v="'+st.match+'">'+(r.won?'PLAY AGAIN':'RETRY')+'</button><button class="btn gray" data-a="season">TOUR</button></div></div>');},
  confirm(){this.set('s-confirm','<div class="panel wood"><h2 class="red">RESET PROGRESS?</h2><p>This clears coins, stars, unlocks and upgrades.</p>'+
      '<button class="btn red" data-a="reset">YES, RESET</button><button class="btn gray" data-a="settings">CANCEL</button></div>')},
  async action(a,v){Snd.resume();Snd.play('click',0.5);
    switch(a){
      case 'title':if(st.mode==='result'){if(save.played%2===0)await Ads.interstitial('match_end','Break time')}this.from=null;this.title();break;
      case 'season':this.from=null;st.mode='menu';HUD.show(false);this.season();break;
      case 'intro':this.intro(+v);break;
      case 'play':{const i=+v;if(i>=save.unlocked)return;startMatch(i,'season');break}
      case 'endless':st.endless={round:0,score:0};startMatch(Math.floor(Math.random()*NM),'endless');break;
      case 'nextendless':startMatch(Math.floor(Math.random()*NM),'endless');break;
      case 'shop':this.shop();break;
      case 'gear':this.gear();break;
      case 'outfitsel':save.outfit=+v;persist();this.gear();break;
      case 'outfitbuy':{const i=+v;const T=OUTFITS[i];if(i===1){this.toast('Earn 12 stars to unlock the Pigeon Grey kit.');return}
        if(save.coins>=T.cost){save.coins-=T.cost;save.outfits.push(i);save.outfit=i;persist();Snd.play('unlock',0.8);this.gear()}else this.toast('Not enough coins yet.');break}
      case 'ballsel':save.ball=+v;persist();this.gear();break;
      case 'ballbuy':{const i=+v;const B=BALLS[i];if(save.coins>=B.cost){save.coins-=B.cost;save.balls.push(i);save.ball=i;persist();Snd.play('coin',0.8);this.gear()}else this.toast('Not enough coins yet.');break}
      case 'stats':this.stats();break;
      case 'how':this.how();break;
      case 'settings':this.settings();break;
      case 'keys':this.keys();break;
      case 'toggle':save.set[v]=!save.set[v];if(v==='music')Snd.setMusic(save.set.music);if(v==='sfx')Snd.setSfx(save.set.sfx);persist();this.settings();resize();break;
      case 'rebind':this.keyWait=v;this.keys();break;
      case 'keydefaults':save.keys=Object.assign({},DEFKEYS);persist();this.keys();syncKeyLabels();break;
      case 'resetask':this.confirm();break;
      case 'reset':save=defSave();persist();this.title();break;
      case 'resume':this.resume();break;
      case 'restart':startMatch(st.match,st.mode2);break;
      case 'quit':st.mode='menu';st.paused=false;Snd.stopLoops();if(st.mode2==='season'){HUD.show(false);this.season()}else this.title();break;
      case 'buy':{const U=UPS[v],lv=save.up[v]||0;if(lv<3&&save.coins>=U.costs[lv]){save.coins-=U.costs[lv];save.up[v]=lv+1;persist();Snd.play('coin',0.8);this.shop()}break}
      case 'freecoins':{const ok=await Ads.rewarded('bonus_coins','150 coins');if(ok){save.coins+=150;persist();Snd.play('coin',0.8);this.shop()}break}
      case 'dbl':{const ok=await Ads.rewarded('double_coins','Double coins');if(ok){st.dblUsed=true;save.coins+=st.coinsEarned;st.coinsEarned*=2;persist();Snd.play('coin',0.8);UI.result()}break}
      case 'rematch':{st.contUsed=true;const ok=await Ads.rewarded('rematch','Rematch');if(ok){startMatch(st.match,'season')}break}
    }},
};
document.getElementById('ui').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;UI.action(b.dataset.a,b.dataset.v)});
$('h-pause').addEventListener('click',e=>{e.stopPropagation();Snd.resume();UI.pause()});

/* ======================= player commands ======================= */
function ctrlPlayer(){const p=st.players[st.ctrl];return p&&p.team===0&&!p.out?p:null}
function pressActionStart(){
  if(st.mode!=='play'||st.paused||st.phase!=='play')return;
  const p=ctrlPlayer();if(!p)return;
  if(p.hold!=null){st.charging=true;st.charge=0.2}
  else {
    // switch to a teammate who has a ball, otherwise to the teammate nearest a loose ball
    const mates=alive(0).filter(q=>q.i!==p.i);
    const holder=mates.find(q=>q.hold!=null);
    if(holder){st.ctrl=holder.i;return}
    let best=null,bd=1e9;for(const b of looseBalls())for(const q of alive(0)){const d=Math.hypot(b.x-q.x,b.z-q.z);if(d<bd){bd=d;best=q}}
    if(best)st.ctrl=best.i;
  }
}
function pressActionEnd(){
  if(!st.charging)return;st.charging=false;
  const p=ctrlPlayer();
  if(st.mode!=='play'||st.paused||st.phase!=='play'){st.charge=0;return}
  if(p&&p.hold!=null)throwBall(p,Math.max(0.25,st.charge),false);
  st.charge=0;
}
function pressPass(){
  if(st.mode!=='play'||st.paused||st.phase!=='play')return;
  const p=ctrlPlayer();if(p)startCatch(p);
}
function usePower(){
  if(st.mode!=='play'||st.paused||st.phase!=='play')return;
  const p=ctrlPlayer();if(p)startDodge(p);
}

/* ======================= input ======================= */
const IN={mx:0,my:0,ax:0,ay:0};
const keysDown={};
function keyAxis(){
  const K=save.keys;let x=0,y=0;
  const dn=c=>!!keysDown[c];
  if(dn(K.left)||dn('ArrowLeft'))x-=1;
  if(dn(K.right)||dn('ArrowRight'))x+=1;
  if(dn(K.up)||dn('ArrowUp'))y+=1;
  if(dn(K.down)||dn('ArrowDown'))y-=1;
  return {x,y}}

let joyId=null,joy={x0:0,y0:0,dx:0,dy:0};
cv.addEventListener('pointerdown',e=>{Snd.resume();
  if(st.mode!=='play'||st.paused||Ads.busy)return;
  const leftSide=e.clientX<V.fw*0.55;
  if(leftSide&&joyId===null&&e.pointerType!=='mouse'){joyId=e.pointerId;joy={x0:e.clientX,y0:e.clientY,dx:0,dy:0};
    const j=$('joy');j.style.left=e.clientX+'px';j.style.top=e.clientY+'px';j.classList.add('on');j.querySelector('i').style.transform='translate(0,0)';return}
  if(e.pointerType==='mouse'){mouseShoot=true;pressActionStart()}
});
let mouseShoot=false;
window.addEventListener('pointermove',e=>{
  if(e.pointerId!==joyId)return;
  let dx=e.clientX-joy.x0,dy=e.clientY-joy.y0;const L=Math.hypot(dx,dy),max=52;
  if(L>max){dx*=max/L;dy*=max/L}
  joy.dx=dx/max;joy.dy=dy/max;
  $('joy').querySelector('i').style.transform='translate('+dx+'px,'+dy+'px)';
});
function endJoy(e){if(e.pointerId===joyId){joyId=null;joy.dx=0;joy.dy=0;$('joy').classList.remove('on')}
  if(mouseShoot&&e.pointerType==='mouse'){mouseShoot=false;pressActionEnd()}}
window.addEventListener('pointerup',endJoy);window.addEventListener('pointercancel',endJoy);

function bindBtn(id,down,up){const el=$(id);
  el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();Snd.resume();down()});
  if(up){el.addEventListener('pointerup',e=>{e.preventDefault();e.stopPropagation();up()});el.addEventListener('pointercancel',e=>{up()});el.addEventListener('pointerleave',e=>{up()})}
  el.addEventListener('click',e=>{e.preventDefault();e.stopPropagation()})}
bindBtn('t-act',pressActionStart,pressActionEnd);
bindBtn('t-pass',pressPass);
bindBtn('t-pow',usePower);

window.addEventListener('keydown',e=>{Snd.resume();
  if(UI.keyWait){e.preventDefault();if(e.code!=='Escape'||UI.keyWait==='pause'){const k=UI.keyWait;
      for(const a of ACTS)if(a!==k&&save.keys[a]===e.code)save.keys[a]=save.keys[k];
      save.keys[k]=e.code;persist()}
    UI.keyWait=null;UI.keys();syncKeyLabels();return}
  const code=e.code;
  if(UI.cur){
    if(code==='ArrowDown'||code==='ArrowRight'||code==='Tab'){e.preventDefault();UI.move(1)}
    else if(code==='ArrowUp'||code==='ArrowLeft'){e.preventDefault();UI.move(-1)}
    else if(code==='Enter'||code==='Space'||code==='NumpadEnter'){e.preventDefault();if(!e.repeat)UI.activate()}
    else if(code==='Escape'&&UI.cur==='s-pause')UI.resume();
    return}
  keysDown[code]=true;
  if(st.mode==='play'){
    if(code===save.keys.pause){e.preventDefault();if(!st.paused)UI.pause();else UI.resume();return}
    if(st.paused)return;
    if(code===save.keys.action){e.preventDefault();if(!e.repeat)pressActionStart()}
    if(code===save.keys.pass){e.preventDefault();if(!e.repeat)pressPass()}
    if(code===save.keys.power){e.preventDefault();if(!e.repeat)usePower()}
  }});
window.addEventListener('keyup',e=>{keysDown[e.code]=false;
  if(st.mode==='play'&&e.code===save.keys.action)pressActionEnd()});
window.addEventListener('blur',()=>{for(const k in keysDown)keysDown[k]=false;pressActionEnd()});

/* controller */
const padPrev={};
let padAxis={x:0,y:0};
function pollPad(){const gps=navigator.getGamepads?navigator.getGamepads():[];padAxis={x:0,y:0};
  for(const gp of gps){if(!gp)continue;
    const btn=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed);const ay=gp.axes[1]||0,axx=gp.axes[0]||0;
    const now={a:btn(0),b:btn(1),x:btn(2),y:btn(3),start:btn(9),up:btn(12)||ay<-0.5,down:btn(13)||ay>0.5,left:btn(14)||axx<-0.5,right:btn(15)||axx>0.5};
    const prev=padPrev[gp.index]||{};
    const hit=k=>now[k]&&!prev[k];
    if(hit('a')||hit('start')||hit('up')||hit('down'))Snd.resume();
    if(UI.cur){if(hit('down')||hit('right'))UI.move(1);if(hit('up')||hit('left'))UI.move(-1);if(hit('a'))UI.activate();if(hit('b')||hit('start')){if(UI.cur==='s-pause')UI.resume()}}
    else if(st.mode==='play'){
      if(hit('start')){if(st.paused)UI.resume();else UI.pause()}
      if(!st.paused){
        let px=axx,py=-ay;if(now.left&&Math.abs(px)<0.5)px=-1;if(now.right&&Math.abs(px)<0.5)px=1;if(now.up&&Math.abs(py)<0.5)py=1;if(now.down&&Math.abs(py)<0.5)py=-1;
        if(Math.hypot(px,py)>0.18)padAxis={x:px,y:py};
        if(hit('a'))pressActionStart();
        if(prev.a&&!now.a)pressActionEnd();
        if(hit('b'))pressPass();
        if(hit('x')||hit('y'))usePower();
      }}
    padPrev[gp.index]=now;
  }}
function gatherInput(dt){
  const k=keyAxis();let x=k.x+padAxis.x+joy.dx,y=k.y+padAxis.y-joy.dy;
  IN.mx=clamp(x,-1,1);IN.my=clamp(y,-1,1);
}

/* ======================= loop ======================= */
function update(dt){
  $('hud').classList.toggle('paused',!!st.paused||Ads.busy);
  st.anim+=dt;
  st.shake=Math.max(0,st.shake-dt);
  pollPad();gatherInput(dt);
  if(V.phone){
    let tx=0;
    if(st.mode==='play'){const p=st.players[st.ctrl];if(p)tx=p.x*0.55}
    const k=V.s/(ZN+1.6-ZM+V.zc);const maxCam=Math.max(0,(HX+1.6)-V.fw/2/k);
    tx=clamp(tx,-maxCam,maxCam);
    if(Math.abs(tx-V.camX)>0.01){V.camX+=(tx-V.camX)*Math.min(1,dt*3);bg=null}
  } else if(V.camX!==0){V.camX=0;bg=null}
  if(st.mode==='play'&&!st.paused&&!Ads.busy)updatePlay(dt);
  else if(st.mode==='menu'){for(const p of st.players)p.anim+=dt*2}
  if(st.mode==='play'||st.mode==='result')HUD.update();
}
let last=performance.now(),fpsN=0,fpsT=0;
function frame(now){let dt=Math.min(0.05,(now-last)/1000);last=now;fpsN++;fpsT+=dt;if(fpsT>=1){window.__fps=fpsN/fpsT;fpsN=0;fpsT=0}
  try{update(dt);render()}catch(e){if(!window.__err){window.__err=String(e&&e.stack||e);console.error(e)}}
  requestAnimationFrame(frame)}
function syncKeyLabels(){try{$('k-act').textContent=keyName(save.keys.action);$('k-pass').textContent=keyName(save.keys.pass);$('k-pow').textContent=keyName(save.keys.power);$('k-pause').textContent=keyName(save.keys.pause)}catch(e){}}
st.players=makePlayers();
syncKeyLabels();resize();UI.title();requestAnimationFrame(frame);
try{CGAnalytics.trackFunnelStep(1,'boot','main',1)}catch(e){}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(st.mode==='play'&&!st.paused)UI.pause();if(Snd.ctx&&Snd.ctx.state==='running')Snd.ctx.suspend().catch(()=>{})}else if(Snd.ctx)Snd.ctx.resume().catch(()=>{})});
document.addEventListener('pointerdown',()=>Snd.resume(),{passive:true});
window.__rdb={step:(dt)=>update(dt),st,save:()=>save,startMatch,V,SAVE_KEY,VERSION,Snd,pressActionStart,pressActionEnd,pressPass,usePower,MATCHES,setSave:(s)=>{save=s},persist,UI,render,IN,giveBall,throwBall,roofH,TOWERS,VENTS,knockOut,alive};

/* ---------- RUN cloud save (RUN appStorage; keys must NOT contain periods) ---------- */
(function(){
const CLOUD={st:'off',timer:0,pending:null};
function cloudScore(o){try{return (+o.wins||0)+(Array.isArray(o.stars)?o.stars.reduce((a,b)=>a+(+b||0),0):0)*10+(+o.coins||0)/100+(+o.endlessBest||0)}catch(e){return 0}}
function cloudBusy(){try{return st.mode!=='menu'}catch(e){return false}}
function cloudRefresh(){try{if(st.mode==='menu'&&UI.cur==='s-title')UI.title()}catch(e){}}
function api(){try{const A=window.RundotGameAPI;const host=window.CGAds;if(!A||!A.appStorage||!host||!host.isRunHost||!host.isRunHost())return null;return A.appStorage}catch(e){return null}}
function put(j){const A=api();if(!A)return;CLOUD.pending=j;clearTimeout(CLOUD.timer);CLOUD.timer=setTimeout(flush,800)}
function flush(){clearTimeout(CLOUD.timer);CLOUD.timer=0;const A=api();if(!A||CLOUD.st!=='ready'||CLOUD.pending==null)return;const j=CLOUD.pending;CLOUD.pending=null;
  Promise.resolve().then(()=>A.setItem(SAVE_KEY,j)).then(()=>{},()=>{if(CLOUD.pending==null)CLOUD.pending=j;CLOUD.timer=setTimeout(flush,5000)})}
window.__cloudQueue=function(){try{if(CLOUD.st==='off')return;put(JSON.stringify(save))}catch(e){}};
async function boot(){let A=null;for(let i=0;i<40;i++){A=api();if(A)break;await new Promise(r=>setTimeout(r,250))}
  if(!A)return;CLOUD.st='sync';const waits=[0,2000,5000,15000,30000];
  for(let a=0;a<waits.length;a++){if(waits[a])await new Promise(r=>setTimeout(r,waits[a]));
    let raw;try{raw=await A.getItem(SAVE_KEY)}catch(e){continue}
    let cloud=null;try{if(typeof raw==='string'&&raw)cloud=JSON.parse(raw);else if(raw&&typeof raw==='object')cloud=raw}catch(e){cloud=null}
    while(cloudBusy())await new Promise(r=>setTimeout(r,500));
    if(cloud&&cloud.v===1&&cloudScore(cloud)>cloudScore(save)){try{save=loadSaveFrom(JSON.stringify(cloud));localStorage.setItem(SAVE_KEY,JSON.stringify(save));cloudRefresh()}catch(e){}}
    CLOUD.st='ready';put(JSON.stringify(save));flush();return}}
try{document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});window.addEventListener('pagehide',flush)}catch(e){}
boot();
})();
})();
