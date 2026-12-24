/* =====================  CURB HOCKEY CLASH  v1.0.0  =====================
   Three-on-three street hockey on a city block. Manhole covers, parked cars and
   curbs bounce the puck in odd ways; power shots knock down trash cans; the
   goalies block with trash-can lids. Original canvas art; music and sound
   effects edited from Arthur's licensed AudioHero library. */
(()=>{
'use strict';
const VERSION='1.0.0';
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

/* ---------- save (no periods in keys: RUN appStorage rejects dotted keys) ---------- */
const SAVE_KEY='curbHockeyClash_v1';
const DEFKEYS={up:'KeyW',down:'KeyS',left:'KeyA',right:'KeyD',shoot:'Space',pass:'KeyJ',pause:'Escape'};
const ACTS=['up','down','left','right','shoot','pass','pause'];
const ACTNAME={up:'Skate up',down:'Skate down',left:'Skate left',right:'Skate right',shoot:'Shoot / check (hold)',pass:'Pass',pause:'Pause'};
const defSave=()=>({v:1,coins:0,team:0,teams:[0],blocks:[0],block:0,stars:[0,0,0,0,0],
  wins:0,losses:0,games:0,goals:0,cans:0,bestWin:0,shutouts:0,
  set:{music:true,sfx:true,vib:true,touch:true},keys:Object.assign({},DEFKEYS),tut:{done:false},
  up:{shot:0,speed:0,hands:0,lid:0},matchesDone:0});
function loadSaveFrom(raw){
  try{const s=JSON.parse(raw!=null?raw:localStorage.getItem(SAVE_KEY));
    if(s&&s.v===1){const d=defSave(),o=Object.assign(d,s);
      o.set=Object.assign(defSave().set,s.set||{});o.keys=Object.assign({},DEFKEYS,s.keys||{});o.tut=Object.assign(defSave().tut,s.tut||{});
      o.coins=Math.max(0,+o.coins||0);
      o.up=Object.assign(defSave().up,s.up||{});for(const k in o.up)o.up[k]=clamp(o.up[k]|0,0,3);
      o.blocks=Array.isArray(s.blocks)?[...new Set([0,...s.blocks.map(x=>x|0).filter(x=>x>=0&&x<BLOCKS.length)])]:[0];
      o.block=o.blocks.includes(s.block|0)?(s.block|0):0;
      o.teams=Array.isArray(s.teams)?[...new Set([0,...s.teams.map(x=>x|0).filter(x=>x>=0&&x<TEAMS.length)])]:[0];
      o.team=o.teams.includes(s.team|0)?(s.team|0):0;
      o.stars=[0,1,2,3,4].map(i=>clamp(((s.stars||[])[i]|0),0,3));
      return o}}catch(e){}
  return defSave()}

/* ---------- content ---------- */
const BLOCKS=[
  {name:'MAPLE STREET',desc:'Quiet block. Two manholes, a couple of parked cars.',ai:0.0,time:'day',cans:4,cars:4,holes:2,len:45},
  {name:'CORNER MARKET',desc:'Busy corner. More cars, quicker rivals.',ai:0.25,time:'day',cans:4,cars:6,holes:3,len:45},
  {name:'SUNSET STRIP',desc:'Golden hour. Rivals shoot hard and check often.',ai:0.5,time:'sunset',cans:6,cars:6,holes:3,len:45},
  {name:'NIGHT LIGHTS',desc:'Under the street lamps. Fast rivals, sharp goalie.',ai:0.72,time:'night',cans:6,cars:6,holes:4,len:45},
  {name:'CHAMPIONSHIP BLOCK',desc:'The block final. The toughest crew in town.',ai:0.95,time:'night',cans:6,cars:8,holes:4,len:50}];
const TEAMS=[
  {name:'CURB CRUSHERS',j:'#f07d1a',js:'#b4530a',jh:'#ffb15a',trim:'#1f2a44',pants:'#232a3a',pantS:'#121722',helmet:'#1f2a44',cost:0},
  {name:'ALLEY ACES',j:'#1fa35a',js:'#126b39',jh:'#5fd68f',trim:'#f4f4f2',pants:'#1d2b24',pantS:'#0e1712',helmet:'#f4f4f2',cost:600},
  {name:'STOOP KINGS',j:'#7c3aed',js:'#4c1d95',jh:'#b18cff',trim:'#ffd23c',pants:'#221a33',pantS:'#120d1c',helmet:'#3b2a66',cost:1200},
  {name:'HYDRANT HC',j:'#d62828',js:'#8f1414',jh:'#ff6b6b',trim:'#ffd23c',pants:'#2a1d1d',pantS:'#160e0e',helmet:'#8f1414',cost:2000}];
const RIVAL={j:'#2563eb',js:'#173f9e',jh:'#5b93ff',trim:'#ffffff',pants:'#1b2440',pantS:'#0e1426',helmet:'#173f9e'};
const UPS={
  shot:{name:'SLAPSHOT',desc:'+6% shot power per level',costs:[250,550,1100]},
  speed:{name:'SKATES',desc:'+5% skating speed per level',costs:[250,550,1100]},
  hands:{name:'STICKHANDLING',desc:'Harder to knock the puck loose',costs:[200,450,900]},
  lid:{name:'GOALIE LID',desc:'Your goalie covers more net',costs:[250,550,1100]}};
let save=loadSaveFrom(null);
let saveTimer=0;
function persist(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(save))}catch(e){}try{if(window.__cloudQueue)window.__cloudQueue()}catch(e){}}
function persistSoon(){clearTimeout(saveTimer);saveTimer=setTimeout(persist,200)}
const block=()=>BLOCKS[save.block]||BLOCKS[0];
const team=()=>TEAMS[save.team]||TEAMS[0];
function vib(ms){if(save.set.vib&&navigator.vibrate)try{navigator.vibrate(ms)}catch(e){}}

/* ---------- audio ---------- */
const SFX={click:'ui-click',stick:'stick-tap',shot:'slapshot',power:'power-shot',curb:'curb-bounce',car:'car-bounce',manhole:'manhole-clank',
  can:'trash-can-hit',canfall:'trash-can-fall',lid:'lid-save',horn:'goal-horn',buzzer:'period-buzzer',check:'body-check',post:'post',
  cheer:'crowd-cheer',cheerbig:'crowd-cheer-big',applause:'applause',win:'win',powerup:'powerup'};
const MUSIC={menu:'menu-loop',play:'play-loop'};
const Snd={ctx:null,bufs:{},master:null,musG:null,sfxG:null,cur:null,curName:null,want:null,loading:{},loaded:0,failed:0,
  init(){if(this.ctx)return;try{this.ctx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){this.ctx=null;return}
    this.master=this.ctx.createGain();this.master.connect(this.ctx.destination);
    this.musG=this.ctx.createGain();this.musG.gain.value=save.set.music?0.38:0;this.musG.connect(this.master);
    this.sfxG=this.ctx.createGain();this.sfxG.gain.value=save.set.sfx?0.9:0;this.sfxG.connect(this.master);
    this.loadAll()},
  async load(name,file){if(this.bufs[name]||this.loading[name])return;this.loading[name]=true;
    try{const r=await fetch('audio/'+file);if(!r.ok)throw new Error('http '+r.status);const a=await r.arrayBuffer();this.bufs[name]=await this.ctx.decodeAudioData(a);this.loaded++}catch(e){this.failed++}
    this.loading[name]=false;if(this.want&&MUSIC[this.want]===name)this.music(this.want)},
  loadAll(){for(const k in SFX)this.load(k,'chc-sfx-'+SFX[k]+'.ogg');for(const k in MUSIC)this.load(MUSIC[k],'chc-music-'+MUSIC[k]+'.ogg')},
  resume(){this.init();if(this.ctx&&this.ctx.state!=='running')this.ctx.resume().catch(()=>{});if(this.want&&!this.cur)this.music(this.want)},
  play(k,vol,rate){if(!this.ctx||!save.set.sfx)return;const b=this.bufs[k];if(!b)return;
    try{const s=this.ctx.createBufferSource();s.buffer=b;s.playbackRate.value=rate||1;const g=this.ctx.createGain();g.gain.value=vol==null?1:vol;s.connect(g);g.connect(this.sfxG);s.start()}catch(e){}},
  music(which){this.want=which;if(!this.ctx)return;const name=MUSIC[which];if(this.curName===name&&this.cur)return;
    const b=this.bufs[name];if(!b)return;
    if(this.cur){const old=this.cur;try{old.g.gain.setTargetAtTime(0,this.ctx.currentTime,0.25);setTimeout(()=>{try{old.s.stop()}catch(e){}},900)}catch(e){}}
    try{const s=this.ctx.createBufferSource();s.buffer=b;s.loop=true;const g=this.ctx.createGain();g.gain.value=0;g.gain.setTargetAtTime(1,this.ctx.currentTime,0.4);s.connect(g);g.connect(this.musG);s.start();this.cur={s,g};this.curName=name}catch(e){}},
  setMusic(on){if(this.musG)this.musG.gain.setTargetAtTime(on?0.38:0,this.ctx.currentTime,0.05)},
  setSfx(on){if(this.sfxG)this.sfxG.gain.setTargetAtTime(on?0.9:0,this.ctx.currentTime,0.02)},
  duck(on){if(this.musG&&save.set.music)this.musG.gain.setTargetAtTime(on?0.07:0.38,this.ctx.currentTime,0.1)}};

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


/* ======================= rink (feet) =======================
   x = across the street (-left, +right), y = along the street. Team 0 (you) defends the bottom goal (y=0). */
const RW=40, RL=92, GOAL_HALF=5.2, GOAL_DEPTH=3.2, PR=1.55, KR=0.72;
const st={mode:'menu',paused:false,anim:0,shake:0,
  players:[],puck:{x:0,y:RL/2,vx:0,vy:0,owner:-1,lastTeam:-1,power:false,banked:false,cool:0,shotBy:-1,trail:[]},
  score:[0,0],period:1,clock:45,phase:'faceoff',phaseT:0,ctrl:0,charge:0,charging:false,
  cars:[],holes:[],cans:[],parts:[],floats:[],banner:null,blockIdx:0,
  stats:{shots:[0,0],cans:0,banks:0,saves:0,checks:0},coinsEarned:0,dblUsed:false,result:null,ot:false,so:null,
  msg:'',faceT:0,humanIdle:9,goalFlash:0,matchesSinceAd:0,hint:0,slowmo:1};
const PER=()=>FAST?9:(BLOCKS[st.blockIdx]||block()).len;

function makePlayers(){
  const T=team();
  const P=(team,role,x,y,num,skin,hair)=>({team,role,x,y,vx:0,vy:0,hx:0,hy:team===0?1:-1,num,skin,hair,stun:0,swing:0,stride:rnd(0,6),speed:0,aiT:0,tx:x,ty:y,lid:0,fall:0,cool:0});
  st.players=[
    P(0,0,-7,30,9,'#e6b386','#3e2614'),
    P(0,0,7,30,17,'#8d5a3b','#1c120c'),
    P(0,1,0,6.2,1,'#d9a276','#5a3a1e'),
    P(1,0,-7,62,11,'#c68a5c','#2a1a10'),
    P(1,0,7,62,23,'#f0c49a','#6b4423'),
    P(1,1,0,RL-6.2,30,'#a56a43','#1a100a')];
  st.ctrl=0;
}
function setupBlock(i){
  const B=BLOCKS[i];st.blockIdx=i;
  st.cars=[];st.holes=[];st.cans=[];
  const carCols=[['#b8322a','#7c1d18'],['#2f5fa8','#1c3a6e'],['#d9dde3','#9aa1ab'],['#2f7d4f','#1b4d30'],['#3a3f4a','#1f232b'],['#d8a12a','#9a6f14']];
  const ys = B.cars>=8?[16,34,58,76]:B.cars>=6?[18,46,74]:[24,68];
  let ci=0;
  for(const y of ys){for(const s of [-1,1]){ if(st.cars.length>=B.cars)break; const c=carCols[ci++%carCols.length];
    st.cars.push({x0:s<0?-RW/2-0.2:RW/2-3.6,x1:s<0?-RW/2+3.6:RW/2+0.2,y0:y-7,y1:y+7,col:c[0],shade:c[1],side:s,kind:ci%3})}}
  const hp=B.holes>=4?[[-6,30],[6,62],[6,30],[-6,62]]:B.holes===3?[[-6,28],[6,64],[0,46]]:[[-5,31],[5,61]];
  for(const [x,y] of hp)st.holes.push({x,y,r:2.3,spin:0});
  const cy=B.cans>=6?[14,46,78]:[20,72];
  for(const y of cy){for(const s of [-1,1]){st.cans.push({x:s*(RW/2-1.6),y:y+(s>0?3:-3),down:0,vx:0,vy:0,rot:0,team:-1})}}
}
function resetPositions(faceoff){
  const pos=[[-7,34],[7,34],[0,6.2],[-7,58],[7,58],[0,RL-6.2]];
  st.players.forEach((p,i)=>{p.x=pos[i][0];p.y=pos[i][1];p.vx=p.vy=0;p.stun=0;p.swing=0;p.hx=0;p.hy=p.team===0?1:-1;p.lid=0});
  const k=st.puck;k.x=0;k.y=RL/2;k.vx=k.vy=0;k.owner=-1;k.power=false;k.banked=false;k.trail=[];k.cool=0;
  st.charge=0;st.charging=false;
  if(faceoff){st.phase='faceoff';st.phaseT=FAST?0.6:1.6}
}
function startMatch(i){
  setupBlock(i);makePlayers();
  st.score=[0,0];st.period=1;st.clock=PER();st.ot=false;st.so=null;
  st.stats={shots:[0,0],cans:0,banks:0,saves:0,checks:0};st.coinsEarned=0;st.dblUsed=false;st.result=null;
  st.mode='play';st.paused=false;st.parts=[];st.floats=[];st.banner=null;
  for(const c of st.cans){c.down=0;c.rot=0}
  resetPositions(true);st.hint=save.tut.done?0:9;
  UI.hideAll();HUD.show(true);Snd.music('play');banner('PERIOD 1','FACE OFF!','#ffd23c');
}

/* ---------- helpers ---------- */
function banner(title,sub,col,dur){st.banner={title,sub,col:col||'#fff',t:0,dur:dur||1.6}}
function floatText(txt,x,y,col,size){st.floats.push({txt,x,y,life:1.2,max:1.2,col:col||'#fff',size:size||1})}
function burst(x,y,col,n,spd){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=spd*rnd(0.3,1);st.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:rnd(0.3,0.7),max:0.7,col,size:rnd(0.2,0.5)})}}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function goalY(team){return team===0?RL:0}          // goal that 'team' attacks
function ownGoalY(team){return team===0?0:RL}

/* ---------- possession ---------- */
function stickPos(p){const l=Math.hypot(p.hx,p.hy)||1;return {x:p.x+p.hx/l*2.5+(p.hy/l)*0.9,y:p.y+p.hy/l*2.5-(p.hx/l)*0.9}}
function givePuck(i){const k=st.puck;const prev=k.owner;k.owner=i;k.power=false;const p=st.players[i];
  if(p.team===0&&p.role===0)st.ctrl=i;
  if(prev!==i&&p.role===0)Snd.play('stick',0.35,rnd(0.95,1.1));
  k.lastTeam=p.team}
function releasePuck(vx,vy,by,power){const k=st.puck;k.owner=-1;k.vx=vx;k.vy=vy;k.shotBy=by;k.lastTeam=st.players[by].team;k.power=!!power;k.cool=0.28;k.banked=false}

function shoot(i,charge,tx,ty){
  if(i===st.ctrl&&st.players[i].team===0&&st.idleNoShoot)return;
  const p=st.players[i],k=st.puck;if(k.owner!==i)return;
  let dx=tx-k.x,dy=ty-k.y;const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;
  const up=p.team===0?(save.up.shot||0):0;
  const power=charge>=0.6;
  const spd=(power?lerp(58,74,Math.min(1,(charge-0.6)/0.4)):lerp(34,52,charge/0.6))*(1+0.06*up);
  const s=stickPos(p);k.x=s.x;k.y=s.y;
  releasePuck(dx*spd,dy*spd,i,power);
  p.swing=0.3;st.stats.shots[p.team]++;
  if(power){Snd.play('power',1);vib(30)}else Snd.play('shot',0.8,rnd(0.95,1.08));
  if(power)burst(k.x,k.y,'#ffb13c',8,10);
}
function pass(i){
  if(i===st.ctrl&&st.players[i].team===0&&st.idleNoShoot)return;
  const p=st.players[i],k=st.puck;if(k.owner!==i)return;
  const mates=st.players.map((q,j)=>({q,j})).filter(o=>o.q.team===p.team&&o.j!==i&&o.q.role===0);
  if(!mates.length)return;
  // prefer teammate in facing direction / ahead
  let best=mates[0],bs=-1e9;
  for(const m of mates){const dx=m.q.x-p.x,dy=m.q.y-p.y,L=Math.hypot(dx,dy)||1;const fwd=(p.team===0?dy:-dy)/L;const face=(dx*p.hx+dy*p.hy)/L;const sc=fwd*1.2+face*0.8-L*0.01+(m.j===st.ctrl&&p.team===0?0:0);if(sc>bs){bs=sc;best=m}}
  const t=best.q;const d=Math.hypot(t.x-p.x,t.y-p.y);const lead=d/40;
  const tx=t.x+t.vx*lead,ty=t.y+t.vy*lead;const dx=tx-k.x,dy=ty-k.y,L=Math.hypot(dx,dy)||1;
  const spd=clamp(d*1.6+14,24,44);
  const s=stickPos(p);k.x=s.x;k.y=s.y;
  releasePuck(dx/L*spd,dy/L*spd,i,false);k.pass=true;k.passTo=best.j;
  p.swing=0.2;Snd.play('stick',0.7,1.15);
}
function check(i){
  const p=st.players[i];if(p.cool>0)return;p.cool=0.55;p.swing=0.25;
  const k=st.puck;
  let best=-1,bd=4.2;
  st.players.forEach((q,j)=>{if(q.team!==p.team&&q.role===0){const d=dist(p,q);if(d<bd){bd=d;best=j}}});
  if(best<0){Snd.play('stick',0.3,0.8);return}
  const q=st.players[best];
  Snd.play('check',0.8,rnd(0.9,1.1));vib(20);
  const resist=q.team===0?(save.up.hands||0)*0.12:0;
  if(k.owner===best){
    if(Math.random()<0.75-resist){const a=Math.atan2(k.y-q.y,k.x-q.x)+rnd(-0.8,0.8);k.owner=-1;k.vx=Math.cos(a)*14;k.vy=Math.sin(a)*14;k.cool=0.15;k.power=false;
      floatText('POKE CHECK!',p.x,p.y+3,'#fff',0.9)}
  }
  if(Math.random()<0.35){q.stun=0.45;burst(q.x,q.y,'#fff',5,6)}
  const dx=q.x-p.x,dy=q.y-p.y,L=Math.hypot(dx,dy)||1;q.vx+=dx/L*8;q.vy+=dy/L*8;
}

/* ---------- player movement ---------- */
function movePlayer(p,ax,ay,dt,maxSpd){
  if(p.stun>0){p.stun-=dt;ax*=0.2;ay*=0.2}
  const L=Math.hypot(ax,ay);
  if(L>1){ax/=L;ay/=L}
  const acc=70;
  p.vx+=ax*acc*dt;p.vy+=ay*acc*dt;
  const sp=Math.hypot(p.vx,p.vy);
  const lim=maxSpd*(L>0.05?Math.min(1,L):1);
  if(L<=0.05){const f=Math.max(0,1-7*dt);p.vx*=f;p.vy*=f}
  else if(sp>lim){p.vx*=lim/sp;p.vy*=lim/sp}
  p.x+=p.vx*dt;p.y+=p.vy*dt;
  const ms=Math.hypot(p.vx,p.vy);p.speed=ms;p.stride+=ms*dt*1.6;
  if(ms>1.2){const k=Math.min(1,dt*10);p.hx=lerp(p.hx,p.vx/ms,k);p.hy=lerp(p.hy,p.vy/ms,k);const hl=Math.hypot(p.hx,p.hy)||1;p.hx/=hl;p.hy/=hl}
}
function collidePlayerWorld(p){
  const r=PR;
  if(p.role===1){ // goalie stays near crease
    const gy=p.team===0?0:RL;p.x=clamp(p.x,-GOAL_HALF-1.5,GOAL_HALF+1.5);p.y=clamp(p.y,gy===0?3.2:RL-8.5,gy===0?8.5:RL-3.2);return}
  p.x=clamp(p.x,-RW/2+r*0.8,RW/2-r*0.8);p.y=clamp(p.y,1.2,RL-1.2);
  for(const c of st.cars){
    const nx=clamp(p.x,c.x0,c.x1),ny=clamp(p.y,c.y0,c.y1);
    let dx=p.x-nx,dy=p.y-ny;const d=Math.hypot(dx,dy);
    if(d<r){ if(d<1e-4){dx=c.side<0?1:-1;dy=0}else{dx/=d;dy/=d}
      const push=r-(d<1e-4?0:d);p.x+=dx*push;p.y+=dy*push;
      const vn=p.vx*dx+p.vy*dy;if(vn<0){p.vx-=vn*dx;p.vy-=vn*dy}}}
  // don't stand inside the nets
  for(const gy of [0,RL]){if(Math.abs(p.x)<GOAL_HALF+0.6&&(gy===0?p.y<GOAL_DEPTH+0.8:p.y>RL-GOAL_DEPTH-0.8)){p.y=gy===0?GOAL_DEPTH+0.8:RL-GOAL_DEPTH-0.8}}
}
function separatePlayers(){
  const P=st.players;
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
    const a=P[i],b=P[j];let dx=b.x-a.x,dy=b.y-a.y;let d=Math.hypot(dx,dy);const min=PR*1.7;
    if(d<min&&d>1e-4){dx/=d;dy/=d;const push=(min-d)/2;a.x-=dx*push;a.y-=dy*push;b.x+=dx*push;b.y+=dy*push}}
}

/* ---------- input state ---------- */
const IN={x:0,y:0,keys:{},shootHeld:false,shootReleased:false,passPressed:false,mouse:null};


/* ======================= AI ======================= */
function aiLevel(){return (BLOCKS[st.blockIdx]||block()).ai}
function nearestToPuck(team,excludeGoalie){const k=st.puck;let bi=-1,bd=1e9;st.players.forEach((p,i)=>{if(p.team===team&&(!excludeGoalie||p.role===0)){const d=Math.hypot(p.x-k.x,p.y-k.y)+(p.stun>0?6:0);if(d<bd){bd=d;bi=i}}});return bi}
function teamHasPuck(team){const o=st.puck.owner;return o>=0&&st.players[o].team===team}
function updateAI(dt){
  const k=st.puck,L=aiLevel();
  const baseSpd=15.5;
  for(let i=0;i<st.players.length;i++){
    const p=st.players[i];
    if(p.role===1){updateGoalie(p,dt,i);continue}
    const human=(p.team===0&&i===st.ctrl);
    if(human&&(Math.hypot(IN.x,IN.y)>0.12||IN.shootHeld||st.humanIdle<0.9))continue;
    st.idleNoShoot=human;
    let tx=p.x,ty=p.y,spd=baseSpd;
    const owner=k.owner;
    const mine=owner===i;
    const teamOwn=owner>=0&&st.players[owner].team===p.team;
    const oppOwn=owner>=0&&st.players[owner].team!==p.team;
    const attackY=goalY(p.team), defY=ownGoalY(p.team);
    const dir=p.team===0?1:-1;
    if(mine){
      // carry toward goal, drift away from nearby defenders
      tx=p.x*0.6;ty=p.y+dir*14;
      let near=null,nd=7;for(const q of st.players){if(q.team!==p.team&&q.role===0){const d=dist(p,q);if(d<nd){nd=d;near=q}}}
      if(near){tx=p.x+(p.x-near.x)*1.5;tx=clamp(tx,-RW/2+3,RW/2-3)}
      p.aiT-=dt;
      const distGoal=Math.abs(attackY-p.y);const shotRange=p.team===1?40:34;
      if(distGoal<shotRange&&p.aiT<=0){
        const chance=(p.team===1?0.55+L*0.5:0.35+L*0.5)*(distGoal<20?1.6:1);
        if(Math.random()<chance*dt*3.2||distGoal<11){
          const gx=rnd(-GOAL_HALF+1,GOAL_HALF-1);const ch=Math.random()<0.25+L*0.45?1:rnd(0.2,0.7);
          shoot(i,ch,gx,attackY+(p.team===0?2:-2));p.aiT=0.8}
        else if(Math.random()<0.25&&near&&nd<4){pass(i);p.aiT=0.8}
      } else if(near&&nd<3.2&&Math.random()<dt*1.5){pass(i)}
    } else if(teamOwn){
      // support: ahead of carrier, opposite side
      const c=st.players[owner];
      tx=-c.x*0.7+(i%2?4:-4);ty=c.y+dir*(10+L*4);
      if(owner>=0&&st.players[owner].role===1){tx=p.x;ty=p.y}
    } else {
      const chaser=nearestToPuck(p.team,true);
      // if human team and the human is closer, let human chase? no, AI teammate helps if closer
      if(chaser===i || (p.team===0 && chaser===st.ctrl && Math.hypot(st.players[st.ctrl].x-k.x,st.players[st.ctrl].y-k.y)>Math.hypot(p.x-k.x,p.y-k.y)+3)){
        // predict puck
        tx=k.x+k.vx*0.18;ty=k.y+k.vy*0.18;
        spd=baseSpd*(p.team===1?0.86+L*0.2:0.95);
        if(oppOwn&&dist(p,st.players[owner])<3.6&&Math.random()<dt*(1+L*2))check(i);
      } else {
        // defend between puck and own goal
        const side=(i%2?1:-1);
        tx=k.x*0.45+side*6;ty=defY+(k.y-defY)*0.45;
        if(oppOwn){const c=st.players[owner];tx=c.x*0.6+side*3;ty=c.y-dir*5;if(dist(p,c)<3.6&&Math.random()<dt*(0.8+L*2.2))check(i)}
      }
    }
    tx=clamp(tx,-RW/2+2,RW/2-2);ty=clamp(ty,3,RL-3);
    let ax=tx-p.x,ay=ty-p.y;const d=Math.hypot(ax,ay);
    if(d<0.8){ax=0;ay=0}else{ax/=d;ay/=d;if(d<3){ax*=d/3;ay*=d/3}}
    // avoid cars
    for(const c of st.cars){const nx=clamp(p.x,c.x0-1,c.x1+1),ny=clamp(p.y,c.y0-1,c.y1+1);const ddx=p.x-nx,ddy=p.y-ny;const dd=Math.hypot(ddx,ddy);if(dd<2.2){ax+=(c.side<0?1:-1)*1.2}}
    movePlayer(p,ax,ay,dt,spd*(human?0.8:1));
    st.idleNoShoot=false;
  }
}
function updateGoalie(g,dt,i){
  const k=st.puck,L=aiLevel();
  const gy=g.team===0?0:RL;
  const reach=(g.team===0?1+0.08*(save.up.lid||0):1+L*0.12);
  let tx=clamp(k.x*0.55,-GOAL_HALF+0.8,GOAL_HALF-0.8);
  const ty=gy===0?5.4:RL-5.4;
  // if puck is shot toward goal, track it better
  const toward=(gy===0?k.vy<0:k.vy>0);
  if(k.owner<0&&toward){const t=Math.abs((g.y-k.y)/(k.vy||1e-3));if(t<1.2)tx=clamp(k.x+k.vx*t,-GOAL_HALF-0.5,GOAL_HALF+0.5)}
  if(k.owner===i){ // goalie holds puck: clear it after a moment
    g.hold=(g.hold||0)+dt;
    if(g.hold>0.7){g.hold=0;const tx2=rnd(-12,12);const s=stickPos(g);k.x=s.x;k.y=s.y;const dx=tx2-k.x,dy=(gy===0?RL*0.55:RL*0.45)-k.y,d=Math.hypot(dx,dy);releasePuck(dx/d*38,dy/d*38,i,false);Snd.play('stick',0.6)}
    return}
  const spd=(g.team===0?17:13+L*4)*reach;
  let ax=tx-g.x,ay=ty-g.y;const d=Math.hypot(ax,ay);if(d<0.3){ax=0;ay=0}else{ax/=d;ay/=d}
  movePlayer(g,ax,ay,dt,spd);
  g.hy=gy===0?1:-1;g.hx=0;
}

/* ======================= human control ======================= */
function updateHuman(dt){
  const k=st.puck;
  // auto switch: if we don't own puck, control skater closest to puck
  if(!(k.owner>=0&&st.players[k.owner].team===0&&st.players[k.owner].role===0)){
    const n=nearestToPuck(0,true);
    if(n>=0&&n!==st.ctrl){const a=st.players[st.ctrl],b=st.players[n];if(Math.hypot(b.x-k.x,b.y-k.y)+2.5<Math.hypot(a.x-k.x,a.y-k.y))st.ctrl=n}
  } else st.ctrl=k.owner;
  const p=st.players[st.ctrl];
  const spd=16.5*(1+0.05*(save.up.speed||0));
  movePlayer(p,IN.x,IN.y,dt,spd);
  // shooting charge
  const hasPuck=k.owner===st.ctrl;
  if(IN.shootHeld&&hasPuck){st.charging=true;st.charge=Math.min(1,st.charge+dt/0.85)}
  if(IN.shootReleased){
    if(hasPuck){
      const ch=st.charging?st.charge:0.35;
      let tx,ty;
      if(Math.hypot(IN.x,IN.y)>0.35){tx=p.x+IN.x*30;ty=p.y+IN.y*30}
      else {tx=rnd(-2.5,2.5);ty=RL+1}
      // aim assist toward goal if pointing roughly up
      if(ty>p.y&&Math.abs(tx-p.x)<Math.abs(ty-p.y)*0.9){tx=lerp(tx,clamp(tx,-GOAL_HALF+1,GOAL_HALF-1),0.35)}
      shoot(st.ctrl,ch,tx,ty);
    } else check(st.ctrl);
    st.charging=false;st.charge=0;
  }
  IN.shootReleased=false;
  if(IN.passPressed){if(hasPuck)pass(st.ctrl);IN.passPressed=false}
  IN.passPressed=false;
}

/* ======================= puck ======================= */
function puckHitSound(kind,vol){Snd.play(kind,vol==null?0.7:vol,rnd(0.92,1.1))}
function updatePuck(dt){
  const k=st.puck;
  k.cool=Math.max(0,k.cool-dt);
  if(k.owner>=0){
    const p=st.players[k.owner];const s=stickPos(p);
    k.x=lerp(k.x,s.x,Math.min(1,dt*22));k.y=lerp(k.y,s.y,Math.min(1,dt*22));k.vx=p.vx;k.vy=p.vy;
    k.trail.push({x:k.x,y:k.y});if(k.trail.length>10)k.trail.shift();
    return}
  // friction
  const sp=Math.hypot(k.vx,k.vy);
  const dec=k.power?5:9;
  if(sp>0){const ns=Math.max(0,sp-dec*dt-(sp*0.35)*dt);k.vx*=ns/sp;k.vy*=ns/sp}
  const steps=Math.max(1,Math.ceil(sp*dt/0.5));
  for(let s=0;s<steps;s++){k.x+=k.vx*dt/steps;k.y+=k.vy*dt/steps;puckCollisions()}
  if(k.power&&Math.hypot(k.vx,k.vy)<30)k.power=false;
  k.trail.push({x:k.x,y:k.y});if(k.trail.length>(k.power?16:8))k.trail.shift();
  // pickup
  if(k.cool<=0){
    let bi=-1,bd=1e9;
    st.players.forEach((p,i)=>{if(p.stun>0)return;const s2=stickPos(p);const d=Math.min(Math.hypot(p.x-k.x,p.y-k.y)-0.6,Math.hypot(s2.x-k.x,s2.y-k.y));
      const maxD=p.role===1?2.3:2.0;
      if(d<maxD&&d<bd){
        // fast shots past goalie: goalie save check handled separately
        bd=d;bi=i}});
    if(bi>=0){
      const p=st.players[bi];const ks=Math.hypot(k.vx,k.vy);
      if(p.role===1){
        const gb=p.team===1?(0.1+aiLevel()*0.15):(0.12+0.06*(save.up.lid||0));const catchChance=Math.min(0.95,(ks<34?0.85:ks<55?0.5:0.22)+gb);
        Snd.play('lid',0.9,rnd(0.95,1.08));
        if(Math.random()<catchChance&&ks<60){givePuck(bi);p.lid=0.3;if(k.shotBy>=0&&st.players[k.shotBy].team!==p.team){st.stats.saves+=p.team===0?1:0}}
        else{ // rebound
          const dir=p.team===0?1:-1;const a=rnd(-1.1,1.1);const ns=Math.max(12,ks*0.45);
          k.vy=dir*Math.cos(a)*ns;k.vx=Math.sin(a)*ns+ (k.x-p.x)*2;k.cool=0.25;k.power=false;p.lid=0.3;burst(k.x,k.y,'#d1d5db',6,8)}
      } else if(ks<40||Math.random()<0.6){givePuck(bi)}
      else { // deflect
        const nx=k.x-p.x,ny=k.y-p.y,d=Math.hypot(nx,ny)||1;const vn=k.vx*nx/d+k.vy*ny/d;if(vn<0){k.vx-=1.6*vn*nx/d;k.vy-=1.6*vn*ny/d;k.vx*=0.6;k.vy*=0.6}k.cool=0.12;Snd.play('stick',0.5)}
    }
  }
}
function reflect(nx,ny,rest){const k=st.puck;const vn=k.vx*nx+k.vy*ny;if(vn<0){k.vx-=(1+rest)*vn*nx;k.vy-=(1+rest)*vn*ny}}
function oddKick(amount){const k=st.puck;const a=rnd(-amount,amount);const c=Math.cos(a),s=Math.sin(a);const vx=k.vx*c-k.vy*s,vy=k.vx*s+k.vy*c;k.vx=vx;k.vy=vy;k.banked=true}
function puckCollisions(){
  const k=st.puck;
  // side curbs
  if(k.x<-RW/2+KR){k.x=-RW/2+KR;if(k.vx<0){reflect(1,0,0.82);oddKick(0.22);puckHitSound('curb',0.55)}}
  if(k.x>RW/2-KR){k.x=RW/2-KR;if(k.vx>0){reflect(-1,0,0.82);oddKick(0.22);puckHitSound('curb',0.55)}}
  // end lines with goals
  for(const end of [0,1]){
    const gy=end===0?0:RL;
    const inMouth=Math.abs(k.x)<GOAL_HALF-KR*0.5;
    const crossed=end===0?k.y<KR+0.2:k.y>RL-KR-0.2;
    if(inMouth){
      // posts
      for(const px of [-GOAL_HALF,GOAL_HALF]){const dx=k.x-px,dy=k.y-(end===0?0.2:RL-0.2);const d=Math.hypot(dx,dy);if(d<KR+0.35&&d>1e-4){k.x=px+dx/d*(KR+0.35);k.y=(end===0?0.2:RL-0.2)+dy/d*(KR+0.35);reflect(dx/d,dy/d,0.7);Snd.play('post',0.8)}}
      // back of net
      if(end===0&&k.y<-GOAL_DEPTH+KR){k.y=-GOAL_DEPTH+KR;reflect(0,1,0.3)}
      if(end===1&&k.y>RL+GOAL_DEPTH-KR){k.y=RL+GOAL_DEPTH-KR;reflect(0,-1,0.3)}
      // side netting
      if((end===0&&k.y<0)||(end===1&&k.y>RL)){if(k.x<-GOAL_HALF+KR){k.x=-GOAL_HALF+KR;reflect(1,0,0.3)}if(k.x>GOAL_HALF-KR){k.x=GOAL_HALF-KR;reflect(-1,0,0.3)}}
      const scored=end===0?k.y<-0.6:k.y>RL+0.6;
      if(scored&&st.phase==='play'){goalScored(end===0?1:0);return}
    } else {
      if(end===0&&k.y<KR){k.y=KR;if(k.vy<0){reflect(0,1,0.8);oddKick(0.12);puckHitSound('curb',0.5)}}
      if(end===1&&k.y>RL-KR){k.y=RL-KR;if(k.vy>0){reflect(0,-1,0.8);oddKick(0.12);puckHitSound('curb',0.5)}}
    }
  }
  // parked cars
  for(const c of st.cars){
    const nx=clamp(k.x,c.x0,c.x1),ny=clamp(k.y,c.y0,c.y1);
    let dx=k.x-nx,dy=k.y-ny;const d=Math.hypot(dx,dy);
    if(d<KR+0.1){
      if(d<1e-4){ // inside: push out sideways
        dx=c.side<0?1:-1;dy=0;k.x=c.side<0?c.x1+KR:c.x0-KR;
      } else {dx/=d;dy/=d;k.x=nx+dx*(KR+0.1);k.y=ny+dy*(KR+0.1)}
      const vn=k.vx*dx+k.vy*dy;
      if(vn<0){reflect(dx,dy,0.9);oddKick(0.3);puckHitSound('car',0.75);burst(k.x,k.y,'#fff',3,5)}
    }
  }
  // manhole covers: kick the puck sideways when it rolls over
  for(const h of st.holes){
    const d=Math.hypot(k.x-h.x,k.y-h.y);
    if(d<h.r&&!h.hot&&Math.hypot(k.vx,k.vy)>4){h.hot=true;h.spin=1;
      const sp=Math.hypot(k.vx,k.vy);const turn=(Math.random()<0.5?-1:1)*rnd(0.45,1.05);
      const c=Math.cos(turn),s=Math.sin(turn);const vx=k.vx*c-k.vy*s,vy=k.vx*s+k.vy*c;const boost=Math.min(1.15,Math.max(1,26/sp));
      k.vx=vx*boost;k.vy=vy*boost;k.banked=true;Snd.play('manhole',0.7,rnd(0.9,1.15))}
    if(d>h.r+1.2)h.hot=false;
  }
  // trash cans
  for(const c of st.cans){
    if(c.down>0)continue;
    const d=Math.hypot(k.x-c.x,k.y-c.y);
    if(d<1.5+KR){
      const sp=Math.hypot(k.vx,k.vy);
      if(k.power&&sp>40){
        c.down=1;c.rot=0;const nx=(k.x-c.x)/(d||1),ny=(k.y-c.y)/(d||1);c.vx=-nx;c.vy=-ny;
        Snd.play('canfall',0.95);vib(40);burst(c.x,c.y,'#cbd5e1',12,12);
        if(k.lastTeam===0){st.stats.cans++;floatText('TRASH CAN! +15',c.x,c.y+3,'#ffd23c',1)}else floatText('TRASH CAN!',c.x,c.y+3,'#fff',0.9);
        // puck slows a bit but keeps going
        k.vx*=0.82;k.vy*=0.82;
      } else {
        const nx=(k.x-c.x)/(d||1),ny=(k.y-c.y)/(d||1);k.x=c.x+nx*(1.5+KR);k.y=c.y+ny*(1.5+KR);
        reflect(nx,ny,0.7);Snd.play('can',0.7,rnd(0.9,1.1));c.shake=0.3;
      }
    }
  }
}


/* ======================= match flow ======================= */
function goalScored(team){
  st.score[team]++;
  const k=st.puck;
  st.phase='goal';st.phaseT=FAST?1.0:2.6;
  st.goalFlash=1;st.shake=0.5;
  if(team===0){Snd.play('horn',0.9);Snd.play(k.banked?'cheerbig':'cheer',0.8);vib([40,40,80]);
    if(k.banked){st.stats.banks++;floatText('BANK SHOT!',0,RL/2+6,'#ffd23c',1.3)}
    banner('GOAL!','YOU SCORE','#ffd23c',2.2)}
  else {Snd.play('horn',0.6,0.8);banner('GOAL','RIVALS SCORE','#ff8a8a',2.2)}
  burst(k.x,k.y,team===0?'#ffd23c':'#93c5fd',24,16);
}
function endPeriod(){
  Snd.play('buzzer',0.8);
  if(st.period<3){st.period++;st.clock=PER();for(const c of st.cans){c.down=0;c.rot=0}
    resetPositions(true);banner('PERIOD '+st.period,'FACE OFF!','#ffd23c');return}
  if(st.score[0]===st.score[1]){
    if(!st.ot){st.ot=true;st.period=4;st.clock=FAST?8:30;resetPositions(true);banner('OVERTIME','SUDDEN DEATH!','#ffb13c',2.2);return}
    // still tied: shootout decided by a quick bonus: whoever had more shots; else you win on spirit? Use shots on goal, then coin flip
    const win=st.stats.shots[0]>=st.stats.shots[1];
    finishMatch(win,true);return}
  finishMatch(st.score[0]>st.score[1],false);
}
function finishMatch(won,shootout){
  st.phase='over';st.mode='result';
  const B=BLOCKS[st.blockIdx];
  const diff=st.score[0]-st.score[1];
  let coins=won?120+st.blockIdx*40:35+st.blockIdx*10;
  coins+=st.score[0]*15+st.stats.cans*15+st.stats.banks*10;
  if(won&&st.score[1]===0){coins+=40;save.shutouts++}
  let stars=0;
  if(won){stars=1;if(diff>=2)stars=2;if(diff>=2&&st.stats.cans>=2)stars=3;if(diff>=4)stars=3}
  let unlocked=-1,teamUnlocked=-1;
  if(won){
    save.wins++;
    save.stars[st.blockIdx]=Math.max(save.stars[st.blockIdx],stars);
    save.bestWin=Math.max(save.bestWin,diff);
    const nx=st.blockIdx+1;
    if(nx<BLOCKS.length&&!save.blocks.includes(nx)){save.blocks.push(nx);unlocked=nx}
    if(save.wins>=2&&!save.teams.includes(1)){save.teams.push(1);teamUnlocked=1}
    if(save.wins>=5&&!save.teams.includes(2)){save.teams.push(2);teamUnlocked=2}
  } else save.losses++;
  save.games++;save.goals+=st.score[0];save.cans+=st.stats.cans;
  save.coins+=coins;st.coinsEarned=coins;
  save.matchesDone=(save.matchesDone||0)+1;
  save.tut.done=true;
  persist();
  st.result={won,coins,stars,unlocked,teamUnlocked,shootout};
  HUD.show(false);Snd.music('menu');
  if(won){Snd.play('win',0.9);Snd.play('applause',0.6)}
  UI.result();
}
function updateMatch(dt){
  if(st.phase==='faceoff'){
    st.phaseT-=dt;
    if(st.phaseT<=0){st.phase='play';banner('GO!','',  '#fff',0.7)}
    return}
  if(st.phase==='goal'){
    st.phaseT-=dt;
    // puck stays in net
    updatePuck(dt*0.3);
    if(st.phaseT<=0){
      if(st.ot){finishMatch(st.score[0]>st.score[1],false);return}
      resetPositions(true);banner('FACE OFF','',  '#fff',0.9)}
    return}
  if(st.phase!=='play')return;
  if(Math.hypot(IN.x,IN.y)>0.12||IN.shootHeld)st.humanIdle=0;else st.humanIdle+=dt;
  st.clock-=dt;
  if(st.ot&&st.score[0]!==st.score[1]){}
  updateHuman(dt);
  updateAI(dt);
  for(const p of st.players){collidePlayerWorld(p);p.swing=Math.max(0,p.swing-dt);p.cool=Math.max(0,p.cool-dt);p.lid=Math.max(0,p.lid-dt)}
  separatePlayers();
  updatePuck(dt);
  if(st.clock<=0){st.clock=0;endPeriod()}
  if(st.hint>0)st.hint-=dt;
}


/* ======================= view ======================= */
const V={w:0,h:0,dpr:1,s:1,ox:0,oy:0,fx:0,fw:0,phone:true,top:0,bot:0};
function resize(){
  const w=window.innerWidth,h=window.innerHeight;V.w=w;V.h=h;
  V.dpr=Math.min(2,window.devicePixelRatio||1);
  cv.width=Math.round(w*V.dpr);cv.height=Math.round(h*V.dpr);
  V.phone=(w/h)<1.15;
  V.fw=V.phone?w:Math.min(w,h*0.62);
  V.fx=(w-V.fw)/2;
  document.documentElement.style.setProperty('--fx',V.fx+'px');
  document.documentElement.style.setProperty('--rx',(w-V.fx-V.fw)+'px');
  for(const el of document.querySelectorAll('.side'))el.style.display=(!V.phone&&(V.fx>150))?'flex':'none';
  V.top=V.phone?64:58;V.bot=V.phone?118:26;
  const availH=h-V.top-V.bot;
  const sW=(V.fw*(V.phone?0.985:0.98))/(RW+15);
  const sH=availH/(RL+9);
  V.s=Math.min(sW,sH);
  V.ox=V.fx+V.fw/2;
  V.oy=V.top+(availH+(RL+9)*V.s)/2-4.5*V.s;
  bg=null;
  const tc=save.set.touch&&(V.phone||('ontouchstart' in window));
  $('t-shoot').classList.toggle('show',!!tc&&st.mode==='play');
  $('t-pass').classList.toggle('show',!!tc&&st.mode==='play');
}
window.addEventListener('resize',resize);
function PX(x){return V.ox+x*V.s}
function PY(y){return V.oy-y*V.s}
function ell(x,y,rx,ry,fill){cx.beginPath();cx.ellipse(x,y,Math.max(0.1,rx),Math.max(0.1,ry),0,0,TAU);cx.fillStyle=fill;cx.fill()}
function rrect(x,y,w,h,r,fill){r=Math.min(r,Math.abs(w)/2,Math.abs(h)/2);cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath();if(fill){cx.fillStyle=fill;cx.fill()}}
function text(t,x,y,size,fill,stroke,align){cx.font=`${size}px ${FONT}`;cx.textAlign=align||'center';cx.textBaseline='middle';
  if(stroke){cx.lineWidth=Math.max(2,size/7);cx.strokeStyle=stroke;cx.lineJoin='round';cx.strokeText(t,x,y)}cx.fillStyle=fill;cx.fillText(t,x,y)}

/* ---------- background (cached) ---------- */
let bg=null;
function buildBg(){
  bg=document.createElement('canvas');bg.width=cv.width;bg.height=cv.height;
  const g=bg.getContext('2d');const s=V.s*V.dpr;
  g.setTransform(V.dpr,0,0,V.dpr,0,0);
  const B=BLOCKS[st.mode==='menu'?save.block:st.blockIdx]||block();
  const night=B.time==='night',sunset=B.time==='sunset';
  // outer: buildings / sidewalk base
  g.fillStyle=night?'#1a1f2e':sunset?'#6b4a55':'#8d939c';g.fillRect(0,0,V.w,V.h);
  const X=x=>V.ox+x*V.s, Y=y=>V.oy-y*V.s;
  // sidewalks
  const swOut=RW/2+7.5;
  g.fillStyle=night?'#4b5060':sunset?'#b9a39a':'#c9c4ba';
  g.fillRect(X(-swOut),Y(RL+4.5),(swOut*2)*V.s,(RL+9)*V.s);
  // sidewalk slabs
  g.strokeStyle='rgba(0,0,0,.12)';g.lineWidth=1;
  for(let y=-4;y<=RL+4;y+=4){g.beginPath();g.moveTo(X(-swOut),Y(y));g.lineTo(X(-RW/2-0.6),Y(y));g.moveTo(X(RW/2+0.6),Y(y));g.lineTo(X(swOut),Y(y));g.stroke()}
  // buildings on both sides
  const bcols=night?['#2c3145','#343048','#2a3340']:sunset?['#c98a6a','#b5776a','#d6a07a','#a86b62']:['#c9705a','#d9b98a','#9fb3c8','#b98b6e','#c7c2b5'];
  let seed=7;const sr=()=>{seed=(seed*9301+49297)%233280;return seed/233280};
  for(const side of [-1,1]){
    let y=-4.5;
    while(y<RL+4.5){
      const hgt=8+sr()*10;const y1=Math.min(RL+4.5,y+hgt);
      const x0=side<0?-swOut-(V.ox-V.fx)/V.s-2:swOut;
      const x1=side<0?-swOut:swOut+(V.fx+V.fw-V.ox)/V.s+2;
      g.fillStyle=bcols[Math.floor(sr()*bcols.length)];
      g.fillRect(X(x0),Y(y1),(x1-x0)*V.s,(y1-y)*V.s);
      g.fillStyle='rgba(0,0,0,.18)';g.fillRect(X(side<0?x1-0.5:x0),Y(y1),0.5*V.s,(y1-y)*V.s);
      // windows
      for(let wy=y+1.5;wy<y1-2;wy+=3.2){for(let wx=x0+1;wx<x1-1.5;wx+=2.6){
        const lit=night?sr()<0.6:false;
        g.fillStyle=lit?'#ffe39a':night?'#1b2233':'#5d7f9e';
        g.fillRect(X(wx),Y(wy+1.8),1.5*V.s,1.8*V.s);
        g.fillStyle='rgba(255,255,255,.25)';g.fillRect(X(wx),Y(wy+1.8),1.5*V.s,0.3*V.s)}}
      // awning sometimes
      if(sr()<0.4){g.fillStyle=sr()<0.5?'#d64545':'#2f7d4f';g.fillRect(X(side<0?x1-2.2:x0),Y(y+3),2.2*V.s,1.2*V.s)}
      y=y1;
    }
  }
  // road
  const rg=g.createLinearGradient(X(-RW/2),0,X(RW/2),0);
  const road=night?['#2e323b','#3a3f49','#2e323b']:sunset?['#5a5158','#6a6066','#5a5158']:['#555a63','#646a74','#555a63'];
  rg.addColorStop(0,road[0]);rg.addColorStop(0.5,road[1]);rg.addColorStop(1,road[2]);
  g.fillStyle=rg;g.fillRect(X(-RW/2),Y(RL),RW*V.s,RL*V.s);
  // asphalt noise
  for(let i=0;i<900;i++){const x=rnd(-RW/2,RW/2),y=rnd(0,RL);g.fillStyle=Math.random()<0.5?'rgba(255,255,255,.035)':'rgba(0,0,0,.06)';g.fillRect(X(x),Y(y),rnd(1,3),rnd(1,3))}
  // end zones behind goals (sidewalk ends)
  g.fillStyle=night?'#454a5a':'#bfbab0';
  g.fillRect(X(-RW/2),Y(0),RW*V.s,0); 
  // curbs
  g.fillStyle=night?'#7b8090':'#e3ded3';
  g.fillRect(X(-RW/2-0.7),Y(RL),0.7*V.s,RL*V.s);g.fillRect(X(RW/2),Y(RL),0.7*V.s,RL*V.s);
  g.fillStyle='rgba(0,0,0,.25)';
  g.fillRect(X(-RW/2),Y(RL),0.25*V.s,RL*V.s);g.fillRect(X(RW/2-0.25),Y(RL),0.25*V.s,RL*V.s);
  // center line & faceoff circle
  g.strokeStyle='rgba(240,200,60,.75)';g.lineWidth=Math.max(2,0.45*V.s);
  g.setLineDash([2.2*V.s,1.6*V.s]);g.beginPath();g.moveTo(X(-RW/2),Y(RL/2));g.lineTo(X(RW/2),Y(RL/2));g.stroke();g.setLineDash([]);
  g.strokeStyle='rgba(70,130,230,.7)';g.lineWidth=Math.max(2,0.4*V.s);
  g.beginPath();g.arc(X(0),Y(RL/2),7*V.s,0,TAU);g.stroke();
  ell2(g,X(0),Y(RL/2),0.8*V.s,0.8*V.s,'rgba(70,130,230,.8)');
  // goal creases
  for(const gy of [0,RL]){g.fillStyle='rgba(80,140,235,.28)';g.beginPath();g.arc(X(0),Y(gy),8*V.s,gy===0?Math.PI:0,gy===0?TAU:Math.PI,true);g.fill();
    g.strokeStyle='rgba(220,60,60,.7)';g.lineWidth=Math.max(2,0.35*V.s);g.beginPath();g.moveTo(X(-RW/2),Y(gy===0?9:RL-9));g.lineTo(X(RW/2),Y(gy===0?9:RL-9));g.stroke()}
  // crosswalks near ends
  g.fillStyle='rgba(255,255,255,.22)';
  for(const y of [12,RL-12])for(let x=-RW/2+1;x<RW/2-1;x+=3)g.fillRect(X(x),Y(y+1.2),1.6*V.s,1.2*V.s);
  // street lamps
  for(const [x,y] of [[-RW/2-3.5,20],[RW/2+3.5,40],[-RW/2-3.5,70],[RW/2+3.5,84]]){
    g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(X(x)+0.4*V.s,Y(y)+0.3*V.s,1.1*V.s,0.7*V.s,0,0,TAU);g.fill();
    g.fillStyle='#2b2f38';g.beginPath();g.arc(X(x),Y(y),0.55*V.s,0,TAU);g.fill();
    if(night||sunset){const lg=g.createRadialGradient(X(x),Y(y),0.5*V.s,X(x),Y(y),11*V.s);lg.addColorStop(0,'rgba(255,220,140,.38)');lg.addColorStop(1,'rgba(255,220,140,0)');g.fillStyle=lg;g.beginPath();g.arc(X(x),Y(y),11*V.s,0,TAU);g.fill()}
    g.fillStyle=night?'#fff1b8':'#d8dbe0';g.beginPath();g.arc(X(x),Y(y),0.3*V.s,0,TAU);g.fill()}
  // fire hydrant
  g.fillStyle='#c62828';g.fillRect(X(RW/2+2.2),Y(56),1.1*V.s,1.6*V.s);g.fillStyle='#8e1b1b';g.fillRect(X(RW/2+2.0),Y(56.3),1.5*V.s,0.4*V.s);
  if(night){g.fillStyle='rgba(10,15,40,.28)';g.fillRect(0,0,V.w,V.h)}
  if(sunset){g.fillStyle='rgba(255,140,60,.12)';g.fillRect(0,0,V.w,V.h)}
}
function ell2(g,x,y,rx,ry,fill){g.beginPath();g.ellipse(x,y,Math.max(0.1,rx),Math.max(0.1,ry),0,0,TAU);g.fillStyle=fill;g.fill()}

/* ---------- props ---------- */
function drawCar(c){
  const s=V.s;const x0=PX(c.x0),x1=PX(c.x1),y0=PY(c.y1),y1=PY(c.y0);
  cx.fillStyle='rgba(0,0,0,.28)';rrect(x0+0.25*s,y0+0.35*s,x1-x0,y1-y0,1.2*s,'rgba(0,0,0,.28)');
  const g=cx.createLinearGradient(x0,0,x1,0);g.addColorStop(0,c.side<0?c.shade:c.col);g.addColorStop(0.5,c.col);g.addColorStop(1,c.side<0?c.col:c.shade);
  rrect(x0,y0,x1-x0,y1-y0,1.3*s,null);cx.fillStyle=g;cx.fill();cx.strokeStyle='rgba(15,15,25,.55)';cx.lineWidth=Math.max(1,0.12*s);cx.stroke();
  // roof
  const rx0=x0+0.55*s,rx1=x1-0.55*s;
  rrect(rx0,y0+3.6*s,rx1-rx0,(y1-y0)-7.2*s,0.8*s,'rgba(255,255,255,.12)');
  // windshields
  cx.fillStyle='#9fc4e0';
  cx.beginPath();cx.moveTo(x0+0.5*s,y0+3.4*s);cx.lineTo(x1-0.5*s,y0+3.4*s);cx.lineTo(rx1,y0+2.2*s);cx.lineTo(rx0,y0+2.2*s);cx.closePath();cx.fill();
  cx.beginPath();cx.moveTo(x0+0.5*s,y1-3.4*s);cx.lineTo(x1-0.5*s,y1-3.4*s);cx.lineTo(rx1,y1-2.2*s);cx.lineTo(rx0,y1-2.2*s);cx.closePath();cx.fill();
  cx.fillStyle='rgba(255,255,255,.35)';cx.fillRect(rx0+0.2*s,y0+2.3*s,(rx1-rx0)*0.35,0.25*s);
  // wheels
  cx.fillStyle='#15171c';
  for(const yy of [y0+2.2*s,y1-3.4*s]){cx.fillRect(x0-0.15*s,yy,0.45*s,1.3*s);cx.fillRect(x1-0.3*s,yy,0.45*s,1.3*s)}
  // headlights
  cx.fillStyle='#fff4c2';cx.fillRect(x0+0.3*s,y0+0.15*s,0.8*s,0.35*s);cx.fillRect(x1-1.1*s,y0+0.15*s,0.8*s,0.35*s);
  cx.fillStyle='#d33';cx.fillRect(x0+0.3*s,y1-0.5*s,0.8*s,0.35*s);cx.fillRect(x1-1.1*s,y1-0.5*s,0.8*s,0.35*s);
}
function drawHole(h){
  const s=V.s,x=PX(h.x),y=PY(h.y);
  ell(x,y+0.15*s,h.r*1.08*s,h.r*1.08*s,'#2a2d33');
  const g=cx.createRadialGradient(x-0.5*s,y-0.5*s,0.2*s,x,y,h.r*s);
  g.addColorStop(0,'#8b9099');g.addColorStop(0.7,'#5d626b');g.addColorStop(1,'#3f434b');
  ell(x,y,h.r*s,h.r*s,null);cx.fillStyle=g;cx.fill();
  cx.strokeStyle='rgba(20,20,28,.6)';cx.lineWidth=Math.max(1,0.12*s);cx.beginPath();cx.arc(x,y,h.r*s,0,TAU);cx.stroke();
  cx.strokeStyle='rgba(255,255,255,.18)';
  for(let i=1;i<=2;i++){cx.beginPath();cx.arc(x,y,h.r*s*i/3,0,TAU);cx.stroke()}
  cx.strokeStyle='rgba(0,0,0,.25)';cx.lineWidth=Math.max(1,0.08*s);
  for(let i=0;i<8;i++){const a=i*TAU/8+(h.spin||0);cx.beginPath();cx.moveTo(x+Math.cos(a)*h.r*0.35*s,y+Math.sin(a)*h.r*0.35*s);cx.lineTo(x+Math.cos(a)*h.r*0.9*s,y+Math.sin(a)*h.r*0.9*s);cx.stroke()}
  if(h.spin>0){h.spin=Math.max(0,h.spin-0.03)}
}
function drawCan(c){
  const s=V.s,x=PX(c.x),y=PY(c.y);
  if(c.down>0){
    cx.save();cx.translate(x,y);cx.rotate(Math.PI/2*(c.vx>=0?1:-1));
    cx.fillStyle='rgba(0,0,0,.25)';rrect(-1.3*s,-2.2*s,2.8*s,4.6*s,0.4*s,'rgba(0,0,0,.25)');
    const g=cx.createLinearGradient(-1.3*s,0,1.3*s,0);g.addColorStop(0,'#6b7280');g.addColorStop(0.5,'#c3c9d1');g.addColorStop(1,'#5b616b');
    rrect(-1.3*s,-2.4*s,2.6*s,4.6*s,0.4*s,null);cx.fillStyle=g;cx.fill();cx.strokeStyle='rgba(20,20,30,.6)';cx.lineWidth=Math.max(1,0.1*s);cx.stroke();
    cx.strokeStyle='rgba(0,0,0,.25)';for(let i=-1;i<=1;i++){cx.beginPath();cx.moveTo(i*0.6*s,-2.2*s);cx.lineTo(i*0.6*s,2.0*s);cx.stroke()}
    cx.restore();
    // lid beside
    ell(x+(c.vx>=0?-2.6:2.6)*s,y+1.2*s,1.5*s,0.7*s,'#9ca3af');
    return}
  ell(x+0.2*s,y+0.3*s,1.8*s,1.5*s,'rgba(0,0,0,.28)');
  const g=cx.createRadialGradient(x-0.5*s,y-0.6*s,0.2*s,x,y,1.7*s);g.addColorStop(0,'#e5e7eb');g.addColorStop(0.6,'#9ca3af');g.addColorStop(1,'#4b5563');
  ell(x,y,1.6*s,1.6*s,null);cx.fillStyle=g;cx.fill();cx.strokeStyle='rgba(20,20,30,.6)';cx.lineWidth=Math.max(1,0.1*s);cx.stroke();
  ell(x,y,1.15*s,1.15*s,'#6b7280');ell(x,y,0.35*s,0.25*s,'#374151');
  cx.strokeStyle='rgba(255,255,255,.35)';cx.beginPath();cx.arc(x,y,1.38*s,Math.PI*1.05,Math.PI*1.6);cx.stroke();
}
function drawGoal(end){
  const s=V.s;const gy=end===0?0:RL;
  const x0=PX(-GOAL_HALF),x1=PX(GOAL_HALF);
  const yFront=PY(gy), yBack=PY(end===0?-GOAL_DEPTH:RL+GOAL_DEPTH);
  const top=Math.min(yFront,yBack),h=Math.abs(yFront-yBack);
  cx.fillStyle='rgba(20,25,35,.35)';cx.fillRect(x0,top,x1-x0,h);
  cx.strokeStyle='rgba(255,255,255,.45)';cx.lineWidth=1;
  for(let x=x0;x<=x1;x+=0.8*s){cx.beginPath();cx.moveTo(x,top);cx.lineTo(x,top+h);cx.stroke()}
  for(let y=top;y<=top+h;y+=0.8*s){cx.beginPath();cx.moveTo(x0,y);cx.lineTo(x1,y);cx.stroke()}
  cx.strokeStyle='#e23b3b';cx.lineWidth=Math.max(2,0.45*s);cx.lineCap='round';
  cx.beginPath();cx.moveTo(x0,yBack);cx.lineTo(x0,yFront);cx.lineTo(x1,yFront);cx.lineTo(x1,yBack);cx.stroke();
  cx.fillStyle='#fff';for(const x of [x0,x1]){cx.beginPath();cx.arc(x,yFront,0.45*s,0,TAU);cx.fill();cx.strokeStyle='#e23b3b';cx.lineWidth=Math.max(1,0.15*s);cx.stroke()}
}


/* ---------- characters: illustrated adult street-hockey players (~7 heads tall), Cul-de-Sac Sluggers v1.0.1 style ---------- */
const CH_OL='rgba(26,20,38,.6)';
function chGrad(x0,y0,x1,y1,stops){const g=cx.createLinearGradient(x0,y0,x1,y1);stops.forEach(s=>g.addColorStop(s[0],s[1]));return g}
function chStroke(pts,col,lw){cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.strokeStyle=col;cx.lineWidth=lw;cx.lineCap='round';cx.lineJoin='round';cx.stroke()}
function chPolyPath(pts){cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath()}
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
function chChain(pts,ws,c,shade,ol,olw){
  const {Lf,Rt}=chChainGeo(pts,ws);
  cx.beginPath();Lf.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));
  for(let i=Rt.length-1;i>=0;i--)cx.lineTo(Rt[i][0],Rt[i][1]);cx.closePath();
  const p0=pts[0],w0=ws[0],n0=chChainGeo(pts,ws).Nn[0];
  const g=cx.createLinearGradient(p0[0]+n0[0]*w0,p0[1]+n0[1]*w0,p0[0]-n0[0]*w0,p0[1]-n0[1]*w0);
  g.addColorStop(0,c);g.addColorStop(0.5,c);g.addColorStop(1,shade);
  cx.fillStyle=g;cx.fill();
  if(ol){cx.strokeStyle=ol;cx.lineWidth=olw;cx.lineJoin='round';cx.stroke()}
}
const SKINS=[['#f0c49a','#c68f63','#f8d8b8'],['#e6b386','#bf835a','#f4cba2'],['#c68a5c','#9a6238','#dba77c'],['#a56a43','#7a4a2a','#bf845c'],['#8d5a3b','#643c24','#a8704c'],['#d9a276','#b07a50','#ecc09a']];
function skinOf(p){for(const s of SKINS)if(s[0]===p.skin)return s;return SKINS[1]}

/* Draw a player. Local units: 1 unit ~ 0.5 ft. Figure is ~13 units tall (about 7 heads).
   The figure is drawn facing the viewer, slightly turned toward its skating direction. */
function drawPlayer(p,idx){
  const s=V.s;const S=s*0.86;           // character scale
  const u=v=>v*S, ol=Math.max(0.6,0.06*S);
  const kit=p.team===0?team():RIVAL;
  const sk=skinOf(p);const SK=sk[0],SKS=sk[1],SKH=sk[2];
  const goalie=p.role===1;
  const x=PX(p.x),y=PY(p.y);
  cx.save();cx.translate(x,y);
  if(st.shake>0)cx.translate(rnd(-1,1)*st.shake*4,rnd(-1,1)*st.shake*4);
  // shadow
  ell(0.2*s,0.15*s,2.0*S,0.75*S,'rgba(0,0,0,.30)');
  // controlled marker
  if(p.team===0&&idx===st.ctrl&&st.mode==='play'&&p.role===0){
    cx.strokeStyle='#ffd23c';cx.lineWidth=Math.max(2,0.16*s);cx.beginPath();cx.ellipse(0,0.1*s,2.3*S,0.95*S,0,0,TAU);cx.stroke();
    cx.fillStyle='#ffd23c';cx.beginPath();const ty=-14.6*S+Math.sin(st.anim*5)*0.2*S;cx.moveTo(-0.55*S,ty-0.8*S);cx.lineTo(0.55*S,ty-0.8*S);cx.lineTo(0,ty);cx.closePath();cx.fill();
  }
  const turn=clamp(p.hx,-1,1)*0.35;   // slight turn
  cx.translate(u(turn),0);
  const moving=Math.min(1,p.speed/8);
  const sw=Math.sin(p.stride*2.2)*moving;
  const stun=p.stun>0;
  if(stun)cx.rotate(Math.sin(st.anim*30)*0.08);
  const J=kit.j,JS=kit.js,JH=kit.jh,TR=kit.trim,PN=goalie?'#3b4252':'#2b3140',PNS='#161a24';
  // ---- skates / shoes (street hockey shoes with wheels hint) ----
  const shoe=(sx,sy,lift)=>{cx.save();cx.translate(u(sx),u(sy));
    chPolyPath([[u(-0.42),u(-0.55-lift)],[u(0.36),u(-0.55-lift)],[u(0.62),u(-0.18-lift*0.4)],[u(0.6),u(0.02)],[u(-0.46),u(0.02)]]);
    cx.fillStyle=chGrad(0,u(-0.55),0,u(0.02),[[0,'#f3f4f6'],[0.6,'#c9ced6'],[1,'#8b919c']]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
    chStroke([[u(-0.44),u(0.0)],[u(0.58),u(0.0)]],'#2b2f38',Math.max(0.6,0.09*S));
    cx.fillStyle='#2b2f38';for(const wx of [-0.25,0.35]){cx.beginPath();cx.arc(u(wx),u(0.08),u(0.13),0,TAU);cx.fill()}
    chStroke([[u(-0.2),u(-0.42-lift)],[u(0.25),u(-0.3-lift)]],kit.trim,Math.max(0.5,0.07*S));
    cx.restore()};
  const lLift=Math.max(0,sw)*0.35, rLift=Math.max(0,-sw)*0.35;
  const stance=goalie?1.25:1;
  shoe(-0.62*stance+sw*0.25,-0.02,lLift);
  shoe(0.62*stance-sw*0.25,-0.02,rLift);
  // ---- legs ----
  const hipY=-5.55;
  const legL=[[u(-0.55),u(hipY)],[u(-0.72*stance+sw*0.12),u(-3.1-lLift*0.5)],[u(-0.66*stance+sw*0.25),u(-0.5-lLift)]];
  const legR=[[u(0.55),u(hipY)],[u(0.72*stance-sw*0.12),u(-3.1-rLift*0.5)],[u(0.66*stance-sw*0.25),u(-0.5-rLift)]];
  chChain(legL,[u(0.6),u(0.46),u(0.32)],PN,PNS,CH_OL,ol);
  chChain(legR,[u(0.6),u(0.46),u(0.32)],PN,PNS,CH_OL,ol);
  // shin guards (street hockey)
  for(const lg of [legL,legR]){
    const a=[lg[1][0],lg[1][1]+u(0.1)],b=[lg[2][0],lg[2][1]-u(0.1)];
    chChain([a,b],[u(goalie?0.62:0.44),u(goalie?0.5:0.36)],goalie?'#e5e7eb':'#d6dae1',goalie?'#9aa1ad':'#9aa1ad',CH_OL,ol*0.8);
    chStroke([[a[0],a[1]+u(0.3)],[b[0],b[1]]],'rgba(255,255,255,.35)',Math.max(0.5,0.06*S))}
  // hockey pants
  chPolyPath([[u(-1.12),u(-7.05)],[u(1.12),u(-7.05)],[u(1.3),u(-5.2)],[u(0.18),u(-5.35)],[u(0),u(-5.9)],[u(-0.18),u(-5.35)],[u(-1.3),u(-5.2)]]);
  cx.fillStyle=chGrad(u(-1.2),0,u(1.2),0,[[0,PNS],[0.45,'#2b3140'],[0.7,'#3b4356'],[1,PNS]]);cx.fill();
  cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
  // belt
  cx.fillStyle=TR;cx.fillRect(u(-1.14),u(-7.08),u(2.28),u(0.16));
  // ---- torso jersey ----
  const lean=p.swing>0?Math.sin(p.swing/0.3*Math.PI)*0.12:0;
  cx.save();cx.rotate(lean*(p.team===0?1:-1));
  chPolyPath([[u(-1.95),u(-9.75)],[u(-1.45),u(-10.35)],[u(-0.5),u(-10.55)],[u(0.5),u(-10.55)],[u(1.45),u(-10.35)],[u(1.95),u(-9.75)],
    [u(1.66),u(-8.9)],[u(1.28),u(-7.9)],[u(1.18),u(-6.85)],[u(-1.18),u(-6.85)],[u(-1.28),u(-7.9)],[u(-1.66),u(-8.9)]]);
  cx.fillStyle=chGrad(u(-1.9),u(-10.4),u(1.9),u(-6.9),[[0,JH],[0.42,J],[1,JS]]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
  // folds
  chStroke([[u(-0.7),u(-9.2)],[u(-0.82),u(-7.3)]],'rgba(0,0,0,.16)',Math.max(0.5,0.06*S));
  chStroke([[u(0.75),u(-9.0)],[u(0.85),u(-7.2)]],'rgba(0,0,0,.14)',Math.max(0.5,0.05*S));
  // shoulder yoke stripe
  chPolyPath([[u(-1.9),u(-9.8)],[u(-1.45),u(-10.35)],[u(-0.5),u(-10.55)],[u(0.5),u(-10.55)],[u(1.45),u(-10.35)],[u(1.9),u(-9.8)],[u(1.78),u(-9.45)],[u(1.3),u(-9.95)],[u(0.45),u(-10.15)],[u(-0.45),u(-10.15)],[u(-1.3),u(-9.95)],[u(-1.78),u(-9.45)]]);
  cx.fillStyle=TR;cx.globalAlpha=0.95;cx.fill();cx.globalAlpha=1;
  // collar
  chPolyPath([[u(-0.42),u(-10.55)],[0,u(-9.75)],[u(0.42),u(-10.55)],[u(0.24),u(-10.6)],[0,u(-10.05)],[u(-0.24),u(-10.6)]]);cx.fillStyle=TR;cx.fill();
  // hem stripes
  cx.fillStyle=TR;cx.fillRect(u(-1.2),u(-7.45),u(2.4),u(0.22));
  cx.fillStyle='rgba(255,255,255,.85)';cx.fillRect(u(-1.19),u(-7.15),u(2.38),u(0.1));
  // number
  cx.fillStyle=TR;cx.font=`bold ${Math.max(6,1.25*S)}px Arial`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText(String(p.num),0,u(-8.45));
  // ---- arms and stick ----
  const swingP=p.swing>0?Math.sin((1-p.swing/0.3)*Math.PI):0;
  // stick: from hands down to the street in front of the player, blade near puck side
  const faceDown=p.hy<0;
  const sd=faceDown?1:-1; // screen direction of stick: players moving down hold stick lower on screen
  // hands position
  const hx=u(0.55+swingP*0.5), hy=u(-7.75+swingP*0.25);
  // arms: left arm from shoulder to lower hand, right arm to upper hand
  const shL=[u(-1.62),u(-9.85)], shR=[u(1.62),u(-9.85)];
  const elbL=[u(-1.95),u(-8.55)], handL=[u(0.15+swingP*0.4),u(-7.55)];
  const elbR=[u(2.05),u(-8.7)], handR=[hx,hy-u(0.9)];
  // stick drawn before arms so hands overlap it
  const bladeX=u(1.55+swingP*1.2), bladeY=u(-0.25);
  const topX=hx+u(0.25), topY=hy-u(2.2);
  chStroke([[topX,topY],[hx,hy],[bladeX,bladeY]],'#1f232b',Math.max(1.2,0.2*S));
  chStroke([[topX+u(0.05),topY],[hx+u(0.05),hy]],'#e5e7eb',Math.max(0.6,0.07*S));
  // tape on blade
  cx.save();cx.translate(bladeX,bladeY);cx.rotate(-0.2);
  chPolyPath([[u(-0.15),u(-0.25)],[u(1.25),u(-0.2)],[u(1.3),u(0.22)],[u(-0.2),u(0.25)]]);cx.fillStyle='#111318';cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol*0.7;cx.stroke();
  cx.restore();
  // left arm
  chChain([shL,elbL],[u(0.56),u(0.46)],J,JS,CH_OL,ol);           // sleeve
  chChain([elbL,[lerp(elbL[0],handL[0],0.5),lerp(elbL[1],handL[1],0.5)]],[u(0.42),u(0.38)],TR,TR);  // elbow pad hint
  chChain([[lerp(elbL[0],handL[0],0.45),lerp(elbL[1],handL[1],0.45)],handL],[u(0.36),u(0.3)],SK,SKS,CH_OL,ol);
  // right arm
  chChain([shR,elbR],[u(0.56),u(0.46)],J,JS,CH_OL,ol);
  chChain([elbR,handR],[u(0.36),u(0.3)],SK,SKS,CH_OL,ol);
  // gloves
  for(const hnd of [handL,handR]){cx.beginPath();cx.ellipse(hnd[0],hnd[1],u(0.42),u(0.36),0.2,0,TAU);
    cx.fillStyle=chGrad(hnd[0]-u(0.4),hnd[1]-u(0.3),hnd[0]+u(0.4),hnd[1]+u(0.3),[[0,'#4b5563'],[1,'#1f232b']]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol*0.8;cx.stroke();
    chStroke([[hnd[0]-u(0.25),hnd[1]-u(0.12)],[hnd[0]+u(0.25),hnd[1]-u(0.16)]],TR,Math.max(0.5,0.07*S))}
  // goalie trash-can lid in left hand (screen left)
  if(goalie){
    const lx=u(-2.35), ly=u(-7.9-(p.lid>0?0.5:0));
    cx.save();cx.translate(lx,ly);cx.rotate(-0.25+(p.lid>0?-0.4:0));
    ell(u(0.1),u(0.15),u(1.45),u(1.55),'rgba(0,0,0,.2)');
    const g=cx.createRadialGradient(u(-0.4),u(-0.5),u(0.1),0,0,u(1.5));g.addColorStop(0,'#f1f3f5');g.addColorStop(0.55,'#b8bec7');g.addColorStop(1,'#6b7280');
    cx.beginPath();cx.ellipse(0,0,u(1.4),u(1.5),0,0,TAU);cx.fillStyle=g;cx.fill();cx.strokeStyle='rgba(20,20,30,.7)';cx.lineWidth=ol*1.2;cx.stroke();
    cx.beginPath();cx.ellipse(0,0,u(0.95),u(1.02),0,0,TAU);cx.strokeStyle='rgba(60,66,76,.55)';cx.lineWidth=ol;cx.stroke();
    cx.beginPath();cx.ellipse(0,0,u(0.5),u(0.55),0,0,TAU);cx.stroke();
    rrect(u(-0.45),u(-1.72),u(0.9),u(0.32),u(0.12),'#4b5563');
    cx.restore();
    // goalie glove on right? keep stick
  }
  // ---- neck & head ----
  chChain([[0,u(-10.35)],[0,u(-11.0)]],[u(0.34),u(0.32)],SK,SKS);
  cx.save();cx.translate(0,u(-11.0));cx.scale(0.9,0.9);
  const hy0=-1.0;
  // ears
  cx.beginPath();cx.ellipse(u(-0.86),u(hy0+0.05),u(0.16),u(0.26),0,0,TAU);cx.fillStyle=SKS;cx.fill();
  cx.beginPath();cx.ellipse(u(0.86),u(hy0+0.05),u(0.16),u(0.26),0,0,TAU);cx.fillStyle=SKS;cx.fill();
  // skull with defined jaw
  chPolyPath([[u(-0.84),u(hy0-0.45)],[u(-0.8),u(hy0-0.85)],[u(-0.4),u(hy0-1.02)],[u(0.4),u(hy0-1.02)],[u(0.8),u(hy0-0.85)],
    [u(0.84),u(hy0-0.45)],[u(0.8),u(hy0+0.2)],[u(0.66),u(hy0+0.62)],[u(0.36),u(hy0+0.92)],[u(0),u(hy0+1.0)],
    [u(-0.36),u(hy0+0.92)],[u(-0.66),u(hy0+0.62)],[u(-0.8),u(hy0+0.2)]]);
  cx.fillStyle=chGrad(u(-0.85),u(hy0-1),u(0.85),u(hy0+1),[[0,SKH],[0.55,SK],[1,SKS]]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
  chStroke([[u(-0.66),u(hy0+0.18)],[u(-0.55),u(hy0+0.52)],[u(-0.3),u(hy0+0.8)]],'rgba(120,60,30,.22)',Math.max(0.5,0.05*S));
  // sideburns
  chPolyPath([[u(-0.84),u(hy0-0.5)],[u(-0.88),u(hy0+0.15)],[u(-0.68),u(hy0+0.1)],[u(-0.68),u(hy0-0.5)]]);cx.fillStyle=p.hair;cx.fill();
  chPolyPath([[u(0.84),u(hy0-0.5)],[u(0.88),u(hy0+0.15)],[u(0.68),u(hy0+0.1)],[u(0.68),u(hy0-0.5)]]);cx.fillStyle=p.hair;cx.fill();
  // brows
  chPolyPath([[u(-0.6),u(hy0-0.3)],[u(-0.18),u(hy0-0.36)],[u(-0.18),u(hy0-0.25)],[u(-0.58),u(hy0-0.2)]]);cx.fillStyle=p.hair;cx.fill();
  chPolyPath([[u(0.6),u(hy0-0.3)],[u(0.18),u(hy0-0.36)],[u(0.18),u(hy0-0.25)],[u(0.58),u(hy0-0.2)]]);cx.fillStyle=p.hair;cx.fill();
  // eyes
  for(const sx of [-1,1]){cx.beginPath();cx.ellipse(u(sx*0.37),u(hy0-0.08),u(0.14),u(0.075),0,0,TAU);cx.fillStyle='#f6f2ea';cx.fill();
    cx.beginPath();cx.arc(u(sx*0.37+0.01),u(hy0-0.08),u(0.065),0,TAU);cx.fillStyle='#2a2118';cx.fill();
    chStroke([[u(sx*0.37-0.15),u(hy0-0.13)],[u(sx*0.37+0.15),u(hy0-0.14)]],'#2a1a10',Math.max(0.5,0.035*S))}
  // nose
  chStroke([[u(-0.03),u(hy0-0.12)],[u(-0.08),u(hy0+0.3)],[u(0.1),u(hy0+0.34)]],SKS,Math.max(0.6,0.05*S));
  // mouth / stubble hint
  chStroke([[u(-0.22),u(hy0+0.6)],[u(0.02),u(hy0+0.62)],[u(0.24),u(hy0+0.58)]],'#8a4a3a',Math.max(0.6,0.045*S));
  if(goalie||p.num%2===1){cx.fillStyle='rgba(60,40,25,.18)';cx.beginPath();cx.ellipse(0,u(hy0+0.72),u(0.42),u(0.24),0,0,Math.PI);cx.fill()}
  // helmet
  const HC=kit.helmet, light=HC==='#f4f4f2';
  chPolyPath([[u(-0.95),u(hy0-0.35)],[u(-0.92),u(hy0-0.95)],[u(-0.5),u(hy0-1.32)],[u(0.5),u(hy0-1.32)],[u(0.92),u(hy0-0.95)],[u(0.95),u(hy0-0.35)],[u(0.7),u(hy0-0.5)],[u(0),u(hy0-0.62)],[u(-0.7),u(hy0-0.5)]]);
  cx.fillStyle=chGrad(u(-0.95),u(hy0-1.35),u(0.95),u(hy0-0.35),[[0,light?'#ffffff':JH],[0.5,HC],[1,light?'#c9ced6':'#0d1322']]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
  // helmet vents
  cx.fillStyle=light?'#9aa1ad':'rgba(255,255,255,.55)';for(const vx of [-0.35,0,0.35]){cx.beginPath();cx.ellipse(u(vx),u(hy0-1.02),u(0.07),u(0.14),0,0,TAU);cx.fill()}
  // helmet stripe
  chStroke([[u(0),u(hy0-1.3)],[u(0),u(hy0-0.66)]],TR,Math.max(0.6,0.1*S));
  // chin strap
  chStroke([[u(-0.8),u(hy0-0.3)],[u(-0.55),u(hy0+0.75)],[u(0),u(hy0+0.98)],[u(0.55),u(hy0+0.75)],[u(0.8),u(hy0-0.3)]],'rgba(30,30,40,.55)',Math.max(0.5,0.05*S));
  cx.restore();
  cx.restore(); // lean
  cx.restore();
}


/* ======================= render ======================= */
function drawPuck(){
  const k=st.puck,s=V.s;
  const tr=k.trail;
  for(let i=1;i<tr.length;i++){const a=i/tr.length;cx.strokeStyle=k.power?`rgba(255,150,40,${a*0.8})`:`rgba(20,20,30,${a*0.35})`;cx.lineWidth=(k.power?1.1:0.7)*s*a;cx.lineCap='round';
    cx.beginPath();cx.moveTo(PX(tr[i-1].x),PY(tr[i-1].y));cx.lineTo(PX(tr[i].x),PY(tr[i].y));cx.stroke()}
  const x=PX(k.x),y=PY(k.y);
  ell(x+0.15*s,y+0.2*s,KR*1.25*s,KR*0.95*s,'rgba(0,0,0,.35)');
  if(k.power){const g=cx.createRadialGradient(x,y,0.2*s,x,y,2.2*s);g.addColorStop(0,'rgba(255,190,60,.75)');g.addColorStop(1,'rgba(255,120,20,0)');ell(x,y,2.2*s,2.2*s,null);cx.fillStyle=g;cx.fill()}
  ell(x,y,KR*1.2*s,KR*0.95*s,'#0b0d12');
  ell(x-0.15*s,y-0.18*s,KR*0.8*s,KR*0.5*s,'#2b303a');
  if(k.owner>=0){cx.strokeStyle='rgba(255,255,255,.55)';cx.lineWidth=Math.max(1,0.08*s);cx.beginPath();cx.ellipse(x,y,KR*1.9*s,KR*1.5*s,0,0,TAU);cx.stroke()}
}
let fxLast=performance.now();
function fxDt(){const n=performance.now();const d=Math.min(0.05,(n-fxLast)/1000);fxLast=n;return st.paused?0:d}
function drawParts(dt){
  for(let i=st.parts.length-1;i>=0;i--){const p=st.parts[i];p.life-=dt;if(p.life<=0){st.parts.splice(i,1);continue}
    p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=0.96;p.vy*=0.96;
    cx.globalAlpha=Math.max(0,p.life/p.max);ell(PX(p.x),PY(p.y),p.size*V.s,p.size*V.s,p.col)}
  cx.globalAlpha=1;
  for(let i=st.floats.length-1;i>=0;i--){const f=st.floats[i];f.life-=dt;if(f.life<=0){st.floats.splice(i,1);continue}
    const t=1-f.life/f.max;cx.globalAlpha=Math.min(1,f.life*2);
    text(f.txt,PX(f.x),PY(f.y)-t*3*V.s,Math.max(14,2.2*V.s*f.size),f.col,'rgba(20,20,30,.8)')}
  cx.globalAlpha=1;
}
function drawBanner(){
  const b=st.banner;if(!b)return;b.t+=1/60;if(b.t>b.dur){st.banner=null;return}
  const a=Math.min(1,b.t*6,(b.dur-b.t)*4);
  cx.save();cx.globalAlpha=Math.max(0,a);
  const y=V.top+(V.h-V.top-V.bot)*0.36;
  const pop=1+Math.max(0,0.25-b.t)*1.2;
  cx.translate(V.ox,y);cx.scale(pop,pop);
  text(b.title,0,0,Math.min(V.fw*0.2,84),b.col,'rgba(20,20,30,.85)');
  if(b.sub)text(b.sub,0,Math.min(V.fw*0.12,50),Math.min(V.fw*0.08,34),'#fff','rgba(20,20,30,.85)');
  cx.restore();
}
function render(){
  cx.setTransform(V.dpr,0,0,V.dpr,0,0);
  if(!bg)buildBg();
  cx.drawImage(bg,0,0,V.w,V.h);
  cx.save();
  if(st.shake>0)cx.translate(rnd(-1,1)*st.shake*6,rnd(-1,1)*st.shake*6);
  for(const h of st.holes)drawHole(h);
  drawGoal(0);drawGoal(1);
  // depth sort: cars, cans, players by y (higher y = farther up screen = drawn first)
  const items=[];
  for(const c of st.cars)items.push({y:(c.y0+c.y1)/2+7,f:()=>drawCar(c)});
  for(const c of st.cans)items.push({y:c.y,f:()=>drawCan(c)});
  st.players.forEach((p,i)=>items.push({y:p.y,f:()=>drawPlayer(p,i)}));
  items.push({y:st.puck.y-0.01,f:drawPuck});
  items.sort((a,b)=>b.y-a.y);
  for(const it of items)it.f();
  drawParts(fxDt());
  cx.restore();
  drawBanner();
  if(st.mode==='play'&&st.hint>0&&st.phase!=='over'){
    const t=V.phone?'Drag left to skate. Hold SHOOT to charge!':'Move with WASD / arrows. Hold Space to charge a shot!';
    text(t,V.ox,V.h-V.bot+(V.phone?-6:14),Math.min(16,V.fw*0.042),'#fff','rgba(10,20,40,.8)');
  }
  // desktop side panels background tint
  if(!V.phone){cx.fillStyle='rgba(8,14,26,.35)';if(V.fx>0){cx.fillRect(0,0,V.fx,V.h);cx.fillRect(V.fx+V.fw,0,V.w-V.fx-V.fw,V.h)}}
}


/* ======================= HUD ======================= */
const HUD={show(on){$('hud').classList.toggle('on',on);$('hud').classList.remove('paused');
    const tc=save.set.touch&&(V.phone||('ontouchstart' in window));
    $('t-shoot').classList.toggle('show',!!tc&&on);$('t-pass').classList.toggle('show',!!tc&&on);if(!on)$('joy').classList.remove('on')},
  last:'',
  update(){
    const c=Math.max(0,st.clock);const m=Math.floor(c/60),s=Math.ceil(c%60);
    const per=st.ot?'OVERTIME':'PERIOD '+st.period;
    const key=st.score.join('-')+'|'+per+'|'+m+':'+s+'|'+st.charge.toFixed(2)+'|'+st.charging;
    if(key===this.last)return;this.last=key;
    $('h-you').textContent=st.score[0];$('h-cpu').textContent=st.score[1];
    $('h-per').textContent=per;
    $('h-clock').textContent=m+':'+(s<10&&m>0?'0':'')+s;
    const pw=$('h-pow');pw.classList.toggle('on',st.charging&&st.mode==='play');pw.querySelector('i').style.width=(st.charge*100)+'%';
    $('t-shoot').classList.toggle('hot',st.charge>=0.6);
  }};

/* ======================= UI screens ======================= */
const credit='<div class="credit">Made by Retrogamingdad</div>';
const keyName=c=>({'Space':'Space','Escape':'Esc','Enter':'Enter','ArrowLeft':'Left','ArrowRight':'Right','ArrowUp':'Up','ArrowDown':'Down','ShiftLeft':'L-Shift','ShiftRight':'R-Shift'}[c]||(c.startsWith('Key')?c.slice(3):c.startsWith('Digit')?c.slice(5):c));
const starStr=n=>'<span class="stars">'+[1,2,3].map(i=>i<=n?'★':'<span class="off">★</span>').join('')+'</span>';
const UI={cur:null,sel:0,keyWait:null,from:null,usingKeys:false,
  hideAll(){for(const el of document.querySelectorAll('.scr'))el.classList.remove('on');this.cur=null},
  set(id,html){this.hideAll();const el=$(id);el.innerHTML=html;el.classList.add('on');this.cur=id;this.sel=0;this.mark()},
  buttons(){return this.cur?[...$(this.cur).querySelectorAll('.btn,.tog,.team')].filter(b=>!b.disabled):[]},
  mark(){const bs=this.buttons();bs.forEach((b,i)=>b.classList.toggle('sel',this.usingKeys&&i===this.sel))},
  move(d){const bs=this.buttons();if(!bs.length)return;this.usingKeys=true;this.sel=(this.sel+d+bs.length)%bs.length;this.mark();Snd.play('click',0.4,1.2)},
  activate(){const bs=this.buttons();if(bs.length){this.usingKeys=true;bs[clamp(this.sel,0,bs.length-1)].click()}},
  toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(this.tt);this.tt=setTimeout(()=>e.classList.remove('on'),2200)},
  title(){st.mode='menu';HUD.show(false);Snd.music('menu');bg=null;
    if(!st.players.length){setupBlock(save.block);makePlayers()}
    this.set('s-title','<div class="panel" style="background:transparent;border:0;box-shadow:none;padding:0"><div class="logo"><h1>CURB<span class="b">HOCKEY</span><span class="c">CLASH</span></h1></div>'+
      '<div class="panel"><p class="sub">THREE-ON-THREE STREET HOCKEY</p>'+
      '<p class="best">WINS <b>'+fmt(save.wins)+'</b> &nbsp;&middot;&nbsp; COINS <b>'+fmt(save.coins)+'</b></p>'+
      '<button class="btn orange" data-a="blocks">PLAY<small>'+block().name+'</small></button>'+
      '<div class="row"><button class="btn green" data-a="shop">GEAR SHOP</button><button class="btn" data-a="teams">TEAMS</button></div>'+
      '<div class="row"><button class="btn" data-a="stats">RECORDS</button><button class="btn" data-a="how">HOW TO PLAY</button></div>'+
      '<button class="btn gray" data-a="settings">SETTINGS</button>'+
      credit+'<div class="tiny">v'+VERSION+' &middot; Retro Gaming Dad</div></div></div>');resize()},
  blocks(){let h='';
    BLOCKS.forEach((B,i)=>{const un=save.blocks.includes(i);const sel=save.block===i;
      h+='<div class="ycard '+(sel?'cur':'')+' '+(un?'':'locked')+'"><div class="ythumb t-'+B.time+'"><span>'+(i+1)+'</span></div><div class="yinfo"><b>'+B.name+'</b><small>'+(un?B.desc:'Win on '+BLOCKS[i-1].name+' to unlock.')+'</small><small class="yb">'+(un?starStr(save.stars[i]):'LOCKED')+'</small></div>'+
        (un?'<button class="btn '+(sel?'orange':'green')+' ybtn" data-a="play" data-v="'+i+'">PLAY</button>':'<button class="btn ybtn gray" disabled>LOCKED</button>')+'</div>'});
    this.set('s-blocks','<div class="panel wide"><h2 class="blue">CHOOSE YOUR BLOCK</h2><p class="best">TEAM <b>'+team().name+'</b> &middot; COINS <b>'+fmt(save.coins)+'</b></p><div class="ylist">'+h+'</div>'+
      '<button class="btn gray" data-a="title">BACK</button></div>');},
  teams(){let h='<div class="teamrow" style="flex-wrap:wrap">';
    TEAMS.forEach((T,i)=>{const un=save.teams.includes(i);const sel=save.team===i;
      h+='<div class="team '+(sel?'sel':'')+' '+(un?'':'lock')+'" data-a="'+(un?'teamsel':'teambuy')+'" data-v="'+i+'" style="background:linear-gradient(180deg,'+T.jh+','+T.js+');flex:1 1 40%"><b>'+T.name+'</b><small>'+(un?(sel?'SELECTED':'TAP TO WEAR'):(i===1?'WIN 2 MATCHES':i===2?'WIN 5 MATCHES':fmt(T.cost)+' COINS'))+'</small></div>'});
    h+='</div>';
    this.set('s-teams','<div class="panel"><h2>TEAMS</h2><p class="best">COINS <b>'+fmt(save.coins)+'</b></p><p style="font-size:13px">Win matches to unlock Alley Aces (2 wins) and Stoop Kings (5 wins). Hydrant HC costs 2,000 coins.</p>'+h+
      '<button class="btn gray" data-a="title">BACK</button></div>');},
  shop(){let h='';
    for(const k in UPS){const U=UPS[k],lv=save.up[k]||0;const cost=U.costs[lv];
      h+='<div class="ycard"><div class="yinfo"><b>'+U.name+'</b><small>'+U.desc+'</small><span class="pips">'+[0,1,2].map(i=>'<i class="'+(i<lv?'on':'')+'"></i>').join('')+'</span></div>'+
      (lv>=3?'<span class="maxed">MAX</span>':'<button class="btn ybtn '+(save.coins>=cost?'orange':'gray')+'" data-a="buy" data-v="'+k+'" '+(save.coins>=cost?'':'disabled')+'>'+fmt(cost)+'</button>')+'</div>'}
    this.set('s-shop','<div class="panel wide"><h2>GEAR SHOP</h2><p class="best">COINS <b>'+fmt(save.coins)+'</b></p><div class="ylist">'+h+'</div>'+
      '<button class="btn green dblbtn" data-a="freecoins">WATCH AD FOR 150 COINS</button>'+
      '<button class="btn gray" data-a="title">BACK</button></div>');},
  stats(){this.set('s-stats','<div class="panel"><h2 class="blue">RECORDS</h2><div class="stats">'+
      '<div>WINS<b>'+fmt(save.wins)+'</b></div><div>LOSSES<b>'+fmt(save.losses)+'</b></div>'+
      '<div>GOALS SCORED<b>'+fmt(save.goals)+'</b></div><div>TRASH CANS<b>'+fmt(save.cans)+'</b></div>'+
      '<div>SHUTOUTS<b>'+fmt(save.shutouts)+'</b></div><div>BIGGEST WIN<b>'+fmt(save.bestWin)+'</b></div>'+
      '<div class="wide">BLOCKS UNLOCKED<b>'+save.blocks.length+' / '+BLOCKS.length+'</b></div></div>'+
      '<button class="btn gray" data-a="title">BACK</button></div>');},
  how(){this.set('s-how','<div class="panel"><h2>HOW TO PLAY</h2><ul class="howto">'+
      '<li><b>Skate:</b> drag on the left side of the screen (or WASD / arrow keys, or left stick).</li>'+
      '<li><b>Shoot:</b> hold SHOOT (Space) to charge, release to fire. A full charge is a <b>power shot</b> that can knock down trash cans for bonus coins.</li>'+
      '<li><b>Pass:</b> PASS (J) sends the puck to your teammate.</li>'+
      '<li><b>Check:</b> without the puck, SHOOT poke-checks the nearest rival.</li>'+
      '<li>You control the skater with the gold marker. It switches to whoever is closest to the puck.</li>'+
      '<li><b>Street hazards:</b> manhole covers kick the puck sideways, parked cars and curbs bounce it at odd angles. Bank shots count!</li>'+
      '<li>Three periods. Tied games go to sudden-death overtime. Win to unlock the next block.</li></ul>'+
      '<button class="btn gray" data-a="'+(this.from==='pause'?'pause':'title')+'">BACK</button></div>');},
  settings(){const t=(k,label)=>'<div class="tog" data-a="toggle" data-v="'+k+'"><span>'+label+'</span><span class="v '+(save.set[k]?'':'off')+'">'+(save.set[k]?'ON':'OFF')+'</span></div>';
    this.set('s-settings','<div class="panel"><h2 class="blue">SETTINGS</h2>'+t('music','Music')+t('sfx','Sound effects')+t('vib','Vibration')+t('touch','Touch buttons')+
      '<button class="btn" data-a="keys">KEYBOARD KEYS</button>'+
      '<button class="btn red" data-a="resetask">RESET PROGRESS</button>'+
      '<button class="btn gray" data-a="'+(this.from==='pause'?'pause':'title')+'">BACK</button></div>');},
  keys(){let h='';for(const a of ACTS)h+='<div class="keyrow '+(this.keyWait===a?'wait':'')+'"><span>'+ACTNAME[a]+'</span><button class="btn" data-a="rebind" data-v="'+a+'">'+(this.keyWait===a?'PRESS A KEY':keyName(save.keys[a]))+'</button></div>';
    this.set('s-keys','<div class="panel"><h2 class="blue">KEYBOARD KEYS</h2><p style="font-size:13px">Tap a key button, then press the new key. Arrow keys always skate too.</p>'+h+
      '<button class="btn" data-a="keydefaults">RESTORE DEFAULTS</button><button class="btn gray" data-a="settings">BACK</button></div>');},
  pause(){if(st.mode!=='play')return;st.paused=true;this.from='pause';
    this.set('s-pause','<div class="panel"><h2>PAUSED</h2><p>'+block().name+' &middot; '+(st.ot?'Overtime':'Period '+st.period)+'</p>'+
      '<button class="btn green" data-a="resume">RESUME</button>'+
      '<div class="row"><button class="btn" data-a="how">HOW TO PLAY</button><button class="btn" data-a="settings">SETTINGS</button></div>'+
      '<button class="btn red" data-a="quit">QUIT MATCH</button></div>');},
  resume(){st.paused=false;this.from=null;this.hideAll();HUD.show(true)},
  result(){const r=st.result;if(!r)return;
    const nx=st.blockIdx+1;
    this.set('s-result','<div class="panel"><h2 class="'+(r.won?'green':'red')+'">'+(r.won?'YOU WIN!':'RIVALS WIN')+'</h2>'+
      '<div class="ryard">'+BLOCKS[st.blockIdx].name+(r.shootout?' &middot; DECIDED ON SHOTS':st.ot?' &middot; OVERTIME':'')+'</div>'+
      '<div class="scorebig">'+st.score[0]+'<span>-</span>'+st.score[1]+'</div>'+
      (r.won?'<div>'+starStr(r.stars)+'</div>':'')+
      '<div class="stats"><div>YOUR SHOTS<b>'+st.stats.shots[0]+'</b></div><div>RIVAL SHOTS<b>'+st.stats.shots[1]+'</b></div>'+
      '<div>TRASH CANS<b>'+st.stats.cans+'</b></div><div>BANK GOALS<b>'+st.stats.banks+'</b></div></div>'+
      '<p class="best">COINS EARNED <b>+'+fmt(st.coinsEarned)+'</b> &middot; TOTAL <b>'+fmt(save.coins)+'</b></p>'+
      (r.unlocked>=0?'<div class="newbest">NEW BLOCK: '+BLOCKS[r.unlocked].name+'</div>':'')+
      (r.teamUnlocked>=0?'<div class="newbest">NEW TEAM: '+TEAMS[r.teamUnlocked].name+'</div>':'')+
      (st.dblUsed?'':'<button class="btn orange dblbtn" data-a="dbl">DOUBLE COINS (WATCH AD)</button>')+
      (r.won&&nx<BLOCKS.length?'<button class="btn green" data-a="play" data-v="'+nx+'">NEXT BLOCK</button>':'')+
      '<div class="row"><button class="btn" data-a="play" data-v="'+st.blockIdx+'">'+(r.won?'PLAY AGAIN':'RETRY')+'</button><button class="btn gray" data-a="title">MENU</button></div></div>');},
  confirm(){this.set('s-confirm','<div class="panel wood"><h2 class="red">RESET PROGRESS?</h2><p>This clears coins, wins, unlocks and upgrades.</p>'+
      '<button class="btn red" data-a="reset">YES, RESET</button><button class="btn gray" data-a="settings">CANCEL</button></div>')},
  async action(a,v){Snd.resume();Snd.play('click',0.5);
    switch(a){
      case 'title':if(st.mode==='result'){if(save.matchesDone%2===0)await Ads.interstitial('match_end','Match break')}this.from=null;this.title();break;
      case 'blocks':this.blocks();break;
      case 'play':{const i=+v;if(!save.blocks.includes(i))return;save.block=i;persist();startMatch(i);break}
      case 'shop':this.shop();break;
      case 'teams':this.teams();break;
      case 'teamsel':save.team=+v;persist();this.teams();break;
      case 'teambuy':{const i=+v;const T=TEAMS[i];if(i!==3){this.toast(i===1?'Win 2 matches to unlock Alley Aces.':'Win 5 matches to unlock Stoop Kings.');return}
        if(save.coins>=T.cost){save.coins-=T.cost;save.teams.push(i);save.team=i;persist();Snd.play('powerup',0.8);this.teams()}else this.toast('Not enough coins yet.');break}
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
      case 'quit':st.mode='menu';st.paused=false;this.title();break;
      case 'buy':{const U=UPS[v],lv=save.up[v]||0;if(lv<3&&save.coins>=U.costs[lv]){save.coins-=U.costs[lv];save.up[v]=lv+1;persist();Snd.play('powerup',0.8);this.shop()}break}
      case 'freecoins':{const ok=await Ads.rewarded('bonus_coins','150 coins');if(ok){save.coins+=150;persist();Snd.play('powerup',0.8);this.shop()}break}
      case 'dbl':{const ok=await Ads.rewarded('double_coins','Double coins');if(ok){st.dblUsed=true;save.coins+=st.coinsEarned;st.coinsEarned*=2;persist();Snd.play('powerup',0.8);UI.result()}break}
    }},
};
document.getElementById('ui').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;UI.action(b.dataset.a,b.dataset.v)});
$('h-pause').addEventListener('click',e=>{e.stopPropagation();Snd.resume();UI.pause()});


/* ======================= input ======================= */
const keysDown={};
function keyAxis(){
  const K=save.keys;let x=0,y=0;
  const dn=c=>!!keysDown[c];
  if(dn(K.left)||dn('ArrowLeft'))x-=1;
  if(dn(K.right)||dn('ArrowRight'))x+=1;
  if(dn(K.up)||dn('ArrowUp'))y+=1;
  if(dn(K.down)||dn('ArrowDown'))y-=1;
  return {x,y}}
let joyId=null,joyOx=0,joyOy=0;
const joyEl=$('joy');
function joyShow(x,y){joyEl.style.left=x+'px';joyEl.style.top=y+'px';joyEl.classList.add('on')}
function joyKnob(dx,dy){joyEl.querySelector('i').style.transform='translate('+dx+'px,'+dy+'px)'}
cv.addEventListener('pointerdown',e=>{Snd.resume();
  if(st.mode!=='play'||st.paused||Ads.busy)return;
  if(e.pointerType==='mouse'){joyId=e.pointerId;joyOx=e.clientX;joyOy=e.clientY;IN.mouse={x:0,y:0};joyShow(e.clientX,e.clientY);joyKnob(0,0);return}
  if(joyId===null&&e.clientX<V.fx+V.fw*0.62){joyId=e.pointerId;joyOx=e.clientX;joyOy=e.clientY;IN.touch={x:0,y:0};joyShow(e.clientX,e.clientY);joyKnob(0,0)}
});
window.addEventListener('pointermove',e=>{
  if(e.pointerId!==joyId)return;
  let dx=e.clientX-joyOx,dy=e.clientY-joyOy;const L=Math.hypot(dx,dy),max=52;
  if(L>max){dx*=max/L;dy*=max/L}
  joyKnob(dx,dy);
  const m=Math.min(1,L/max);const nx=L>6?dx/Math.max(L,1)*m:0, ny=L>6?-dy/Math.max(L,1)*m:0;
  if(e.pointerType==='mouse')IN.mouse={x:nx,y:ny};else IN.touch={x:nx,y:ny};
});
function endPtr(e){if(e.pointerId!==joyId)return;joyId=null;IN.touch=null;IN.mouse=null;joyEl.classList.remove('on')}
window.addEventListener('pointerup',endPtr);window.addEventListener('pointercancel',endPtr);

let shootTouch=false, shootKey=false, shootPad=false;
function shootDown(){if(st.mode!=='play'||st.paused)return;if(!shootTouch&&!shootKey&&!shootPad)IN.shootHeld=true;shootTouch=true;IN.shootHeld=true}
function shootUp(){if(shootTouch){shootTouch=false;if(!shootKey&&!shootPad){IN.shootHeld=false;IN.shootReleased=true}}}
$('t-shoot').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();Snd.resume();shootDown()});
$('t-shoot').addEventListener('pointerup',e=>{e.preventDefault();shootUp()});
$('t-shoot').addEventListener('pointercancel',shootUp);
$('t-shoot').addEventListener('pointerleave',e=>{if(shootTouch&&e.buttons===0)shootUp()});
$('t-pass').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();Snd.resume();if(st.mode==='play'&&!st.paused)IN.passPressed=true});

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
    if(code===save.keys.pause){e.preventDefault();if(!st.paused)UI.pause();return}
    if(st.paused)return;
    if(code===save.keys.shoot){e.preventDefault();if(!e.repeat){shootKey=true;IN.shootHeld=true}}
    if(code===save.keys.pass){e.preventDefault();if(!e.repeat)IN.passPressed=true}
  }});
window.addEventListener('keyup',e=>{keysDown[e.code]=false;
  if(e.code===save.keys.shoot&&shootKey){shootKey=false;if(!shootTouch&&!shootPad){IN.shootHeld=false;IN.shootReleased=true}}});
window.addEventListener('blur',()=>{for(const k in keysDown)keysDown[k]=false});

/* controller */
const padPrev={};
let padAxis={x:0,y:0};
function pollPad(){const gps=navigator.getGamepads?navigator.getGamepads():[];padAxis={x:0,y:0};
  for(const gp of gps){if(!gp)continue;
    const btn=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed);const ax=gp.axes[1]||0,axx=gp.axes[0]||0;
    const now={a:btn(0),b:btn(1),x:btn(2),start:btn(9),up:btn(12)||ax<-0.5,down:btn(13)||ax>0.5,left:btn(14)||axx<-0.5,right:btn(15)||axx>0.5};
    const prev=padPrev[gp.index]||{};
    const hit=k=>now[k]&&!prev[k];
    if(hit('a')||hit('start')||hit('up')||hit('down'))Snd.resume();
    if(UI.cur){if(hit('down')||hit('right'))UI.move(1);if(hit('up')||hit('left'))UI.move(-1);if(hit('a'))UI.activate();if(hit('b')||hit('start')){if(UI.cur==='s-pause')UI.resume()}}
    else if(st.mode==='play'){
      if(hit('start')){if(st.paused)UI.resume();else UI.pause()}
      if(!st.paused){
        let px=axx,py=-ax;if(now.left&&Math.abs(px)<0.5)px=-1;if(now.right&&Math.abs(px)<0.5)px=1;if(now.up&&Math.abs(py)<0.5)py=1;if(now.down&&Math.abs(py)<0.5)py=-1;
        if(Math.hypot(px,py)>0.18)padAxis={x:px,y:py};
        if(now.a){if(!shootPad){shootPad=true;IN.shootHeld=true}}
        else if(shootPad){shootPad=false;if(!shootKey&&!shootTouch){IN.shootHeld=false;IN.shootReleased=true}}
        if(hit('x')||hit('b'))IN.passPressed=true;
      }}
    padPrev[gp.index]=now;
  }}
function gatherInput(){
  const k=keyAxis();let x=k.x,y=k.y;
  if(IN.touch){x+=IN.touch.x;y+=IN.touch.y}
  if(IN.mouse){x+=IN.mouse.x;y+=IN.mouse.y}
  x+=padAxis.x;y+=padAxis.y;
  const L=Math.hypot(x,y);if(L>1){x/=L;y/=L}
  IN.x=x;IN.y=y;
}

/* ======================= loop ======================= */
function update(dt){
  $('hud').classList.toggle('paused',!!st.paused||Ads.busy);
  st.anim+=dt;
  st.shake=Math.max(0,st.shake-dt);
  pollPad();gatherInput();
  if(st.mode==='play'&&!st.paused&&!Ads.busy)updateMatch(dt);
  else if(st.mode==='menu'){ // idle animation on title background
    for(const p of st.players)p.stride+=dt*0.5}
  if(st.mode==='play'||st.mode==='result')HUD.update();
}
let last=performance.now(),fpsN=0,fpsT=0;
function frame(now){let dt=Math.min(0.05,(now-last)/1000);last=now;fpsN++;fpsT+=dt;if(fpsT>=1){window.__fps=fpsN/fpsT;fpsN=0;fpsT=0}
  try{update(dt);render()}catch(e){if(!window.__err){window.__err=String(e&&e.stack||e);console.error(e)}}
  requestAnimationFrame(frame)}
function syncKeyLabels(){try{$('k-shoot').textContent=keyName(save.keys.shoot);$('k-pass').textContent=keyName(save.keys.pass);$('k-pause').textContent=keyName(save.keys.pause)}catch(e){}}
syncKeyLabels();resize();UI.title();requestAnimationFrame(frame);
try{CGAnalytics.trackFunnelStep(1,'boot','main',1)}catch(e){}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(st.mode==='play'&&!st.paused)UI.pause();if(Snd.ctx&&Snd.ctx.state==='running')Snd.ctx.suspend().catch(()=>{})}else if(Snd.ctx)Snd.ctx.resume().catch(()=>{})});
document.addEventListener('pointerdown',()=>Snd.resume(),{passive:true});
window.__chc={step:(dt)=>update(dt),st,save:()=>save,startMatch,V,SAVE_KEY,VERSION,Snd,finishMatch,IN,givePuck,shoot};

/* ---------- RUN cloud save (RUN appStorage; keys must NOT contain periods) ---------- */
(function(){
const CLOUD={st:'off',timer:0,pending:null};
function cloudScore(o){try{return (+o.wins||0)*10+(+o.coins||0)/100+(+o.games||0)/1000}catch(e){return 0}}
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

