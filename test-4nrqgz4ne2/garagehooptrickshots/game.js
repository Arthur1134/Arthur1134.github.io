/* =====================  GARAGE HOOP TRICK SHOTS  v1.0.0  =====================
   Driveway basketball trick shots: bank the ball off the garage door, the
   backboard or a trampoline, hit moving targets, and beat the shot clock.
   Adult players drawn in the Cul-de-Sac Sluggers v1.0.1 illustrated style.
   Sound effects and music from the RetroGamingDad Sports Sound Library. */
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
const SAVE_KEY='garageHoopTrickShots_v1';
const DEFKEYS={left:'KeyA',right:'KeyD',up:'KeyW',down:'KeyS',shoot:'Space',pause:'Escape'};
const ACTS=['left','right','up','down','shoot','pause'];
const ACTNAME={left:'Aim lower',right:'Aim higher',up:'More power',down:'Less power',shoot:'Shoot (hold to charge)',pause:'Pause'};
const NCH=25;
const defSave=()=>({v:1,coins:0,stars:Array(NCH).fill(0),unlocked:1,best:Array(NCH).fill(0),
  outfit:0,outfits:[0],ball:0,balls:[0],
  shots:0,made:0,swishes:0,banks:0,tricks:0,targets:0,cleared:0,perfects:0,endlessBest:0,endlessRuns:0,bestStreak:0,
  set:{music:true,sfx:true,vib:true,touch:true,guide:true},keys:Object.assign({},DEFKEYS),tut:{done:false},
  up:{guide:0,clock:0,bounce:0},played:0});
function loadSaveFrom(raw){
  try{const s=JSON.parse(raw!=null?raw:localStorage.getItem(SAVE_KEY));
    if(s&&s.v===1){const d=defSave(),o=Object.assign(d,s);
      o.set=Object.assign(defSave().set,s.set||{});o.keys=Object.assign({},DEFKEYS,s.keys||{});o.tut=Object.assign(defSave().tut,s.tut||{});
      o.coins=Math.max(0,+o.coins||0);
      o.up=Object.assign(defSave().up,s.up||{});for(const k in o.up)o.up[k]=clamp(o.up[k]|0,0,3);
      o.stars=Array.from({length:NCH},(_,i)=>clamp(((s.stars||[])[i]|0),0,3));
      o.best=Array.from({length:NCH},(_,i)=>Math.max(0,(s.best||[])[i]|0));
      o.unlocked=clamp(s.unlocked|0||1,1,NCH);
      o.outfits=Array.isArray(s.outfits)?[...new Set([0,...s.outfits.map(x=>x|0).filter(x=>x>=0&&x<OUTFITS.length)])]:[0];
      o.outfit=o.outfits.includes(s.outfit|0)?(s.outfit|0):0;
      o.balls=Array.isArray(s.balls)?[...new Set([0,...s.balls.map(x=>x|0).filter(x=>x>=0&&x<BALLS.length)])]:[0];
      o.ball=o.balls.includes(s.ball|0)?(s.ball|0):0;
      for(const k of ['shots','made','swishes','banks','tricks','targets','cleared','perfects','endlessBest','endlessRuns','bestStreak','played'])o[k]=Math.max(0,+o[k]||0);
      return o}}catch(e){}
  return defSave()}

/* ---------- content ---------- */
const DRIVES=[
  {name:'SUNNY DRIVEWAY',time:'day',desc:'Learn the basics: clean shots, swishes and backboard banks.'},
  {name:'GARAGE DOOR BANK',time:'day',desc:'Bank the ball off the garage door and through the hoop.'},
  {name:'TRAMPOLINE ALLEY',time:'sunset',desc:'Bounce shots off the backyard trampoline.'},
  {name:'EVENING LIGHTS',time:'night',desc:'Moving hoops, faster targets and a shorter shot clock.'},
  {name:'CHAMPIONSHIP GARAGE',time:'champ',desc:'Every trick in the book, all in one driveway.'}];
const OUTFITS=[
  {name:'DRIVEWAY BLUE',j:'#2563eb',js:'#173f9e',jh:'#5b93ff',trim:'#ffffff',shorts:'#1e2a4a',shortS:'#101830',cost:0},
  {name:'SUNSET ORANGE',j:'#f07d1a',js:'#b4530a',jh:'#ffb15a',trim:'#1f2a44',shorts:'#232a3a',shortS:'#121722',cost:0},
  {name:'COURT GREEN',j:'#1fa35a',js:'#126b39',jh:'#5fd68f',trim:'#f4f4f2',shorts:'#1d2b24',shortS:'#0e1712',cost:700},
  {name:'NIGHT PURPLE',j:'#7c3aed',js:'#4c1d95',jh:'#b18cff',trim:'#ffd23c',shorts:'#221a33',shortS:'#120d1c',cost:1200},
  {name:'CHAMPION RED',j:'#d62828',js:'#8f1414',jh:'#ff6b6b',trim:'#ffd23c',shorts:'#2a1d1d',shortS:'#160e0e',cost:2000}];
const BALLS=[
  {name:'CLASSIC',c:'#e8742a',d:'#9a3f0c',line:'#3a1a08',cost:0},
  {name:'RED WHITE BLUE',c:'#f4f1ea',d:'#b9b3a6',line:'#c62828',cost:400},
  {name:'NEON',c:'#b6f23c',d:'#5f9412',line:'#1f3d05',cost:800},
  {name:'GOLD',c:'#ffd23c',d:'#b8860b',line:'#6b4a05',cost:1500}];
const UPS={
  guide:{name:'AIM GUIDE',desc:'Longer dotted aim line',costs:[200,450,900]},
  clock:{name:'SHOT CLOCK',desc:'+1.5 seconds per shot, per level',costs:[250,550,1100]},
  bounce:{name:'LUCKY BOUNCE',desc:'Trampoline and door bounces keep more speed',costs:[250,550,1100]}};
let save=loadSaveFrom(null);
let saveTimer=0;
function persist(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(save))}catch(e){}try{if(window.__cloudQueue)window.__cloudQueue()}catch(e){}}
function persistSoon(){clearTimeout(saveTimer);saveTimer=setTimeout(persist,200)}
const outfit=()=>OUTFITS[save.outfit]||OUTFITS[0];
const ballSkin=()=>BALLS[save.ball]||BALLS[0];
function vib(ms){if(save.set.vib&&navigator.vibrate)try{navigator.vibrate(ms)}catch(e){}}

/* ---------- audio ---------- */
const SFX={click:'ui-click',bounce:'bball-bounce',dribble:'bball-dribble',rim:'bball-rim',swish:'bball-swish',board:'bball-backboard',
  door:'garage-door-hit',tramp:'trampoline-bounce',target:'target-ding',whoosh:'throw-whoosh',squeak:'sneaker-squeak',
  beep:'countdown-beep',go:'countdown-go',cheer:'crowd-cheer',cheerbig:'crowd-cheer-big',ooh:'crowd-ooh',groan:'crowd-groan',
  sting:'score-sting',buzzer:'buzzer',whistle:'whistle-short',whistlelong:'whistle-long',applause:'applause',coin:'coin-reward',unlock:'unlock-chime',roll:'ball-roll'};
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
  loadAll(){for(const k in SFX)this.load(k,'ghts-sfx-'+SFX[k]+'.ogg');for(const k in MUSIC)this.load(MUSIC[k],'ghts-music-'+MUSIC[k]+'.ogg')},
  resume(){this.init();if(this.ctx&&this.ctx.state!=='running')this.ctx.resume().catch(()=>{});if(this.want&&!this.cur)this.music(this.want)},
  play(k,vol,rate){if(!this.ctx||!save.set.sfx)return;const b=this.bufs[k];if(!b)return;
    try{const s=this.ctx.createBufferSource();s.buffer=b;s.playbackRate.value=rate||1;const g=this.ctx.createGain();g.gain.value=vol==null?1:vol;s.connect(g);g.connect(this.sfxG);s.start();return s}catch(e){}},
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

/* ======================= world (feet, side view) =======================
   x runs along the driveway toward the garage on the right, y is height above the driveway. */
const BR=0.39;                 // ball radius
const WALL=39.0;               // garage front wall
const DOOR_TOP=7.3;            // garage door height
const BBX=38.62, BB_BOT=9.15, BB_TOP=12.75;   // backboard face
const RIM_Y=10.0, RIM_L=36.62, RIM_R=38.62, KNOB=0.075;
const G=32.2;
const REL_X=1.15, REL_Y=7.55;  // release point relative to the player's feet
const VMIN=17, VMAX=47;

/* challenge: px player x, balls, need makes, rule, clock, targets, hoop motion, trampoline */
const CH=[
  // 1 SUNNY DRIVEWAY
  {n:'WARM-UP SHOTS',px:25,balls:5,need:2,rule:'any',clock:14,d:'Make 2 baskets. Any shot counts.'},
  {n:'NOTHING BUT NET',px:26,balls:5,need:2,rule:'swish',clock:14,d:'Make 2 swishes: through the net without touching the rim.'},
  {n:'BACKBOARD BANK',px:24,balls:5,need:2,rule:'board',clock:14,d:'Make 2 baskets that bank off the backboard first.'},
  {n:'MOVING RING',px:22,balls:5,need:2,rule:'target',clock:14,tg:[{x:30,y:12.5,r:1.35,my:2.2,sp:1.6}],d:'Pass through the moving ring, then score. Make 2.'},
  {n:'FROM DOWNTOWN',px:15,balls:5,need:2,rule:'any',clock:13,d:'A long shot from the end of the driveway. Make 2.'},
  // 2 GARAGE DOOR BANK
  {n:'DOOR BANK',px:24,balls:5,need:2,rule:'door',clock:14,d:'Hit the garage door, then score. Make 2.'},
  {n:'LOW DOOR BANK',px:28,balls:5,need:2,rule:'door',clock:13,d:'Close to the garage: bank low off the door. Make 2.'},
  {n:'RING AND DOOR',px:22,balls:5,need:2,rule:'door',clock:14,tg:[{x:30,y:16.2,r:2.0,mx:0.8,sp:1.0}],d:'Make 2 garage-door bank shots. Fly through the high moving ring on the way for bonus points.'},
  {n:'LONG DOOR BANK',px:14,balls:6,need:2,rule:'door',clock:13,d:'Bank off the door from far away. Make 2.'},
  {n:'DOOR BANK MASTER',px:20,balls:6,need:3,rule:'door',clock:12,d:'Make 3 garage-door bank shots.'},
  // 3 TRAMPOLINE ALLEY
  {n:'TRAMPOLINE BOUNCE',px:20,balls:5,need:2,rule:'tramp',clock:14,tr:{x0:27.5,x1:32.5},d:'Bounce the ball off the trampoline and into the hoop. Make 2.'},
  {n:'HIGH BOUNCE',px:17,balls:5,need:2,rule:'tramp',clock:14,tr:{x0:26,x1:31},d:'A longer trampoline shot. Make 2.'},
  {n:'RING AND BOUNCE',px:18,balls:5,need:2,rule:'tramp+target',clock:14,tr:{x0:28,x1:33},tg:[{x:24,y:9,r:1.4,my:1.8,sp:1.8}],d:'Through the moving ring, then off the trampoline. Make 2.'},
  {n:'TILTED TRAMPOLINE',px:22,balls:6,need:2,rule:'tramp',clock:13,tr:{x0:27,x1:32,tilt:-12},d:'The trampoline is tilted. Make 2 bounce shots.'},
  {n:'BOUNCE MASTER',px:15,balls:6,need:3,rule:'tramp',clock:12,tr:{x0:26.5,x1:31.5},d:'Make 3 trampoline bounce shots.'},
  // 4 EVENING LIGHTS
  {n:'MOVING HOOP',px:24,balls:5,need:2,rule:'any',clock:12,hm:{my:1.1,sp:1.3},d:'The hoop slides up and down. Make 2.'},
  {n:'DOUBLE RING',px:19,balls:6,need:2,rule:'target',clock:13,tg:[{x:25,y:11,r:1.3,my:2,sp:1.7},{x:31,y:13,r:1.3,my:1.8,sp:2.1,ph:2}],d:'Pass through both moving rings, then score. Make 2.'},
  {n:'MOVING DOOR BANK',px:23,balls:6,need:2,rule:'door',clock:12,hm:{my:0.9,sp:1.5},d:'Garage-door bank into a moving hoop. Make 2.'},
  {n:'NIGHT BOUNCE',px:18,balls:6,need:2,rule:'tramp',clock:12,tr:{x0:27,x1:32},hm:{my:0.8,sp:1.2},d:'Trampoline bounce into a moving hoop. Make 2.'},
  {n:'QUICK CLOCK',px:21,balls:6,need:3,rule:'any',clock:8,tg:[{x:29,y:12,r:1.4,my:2.4,sp:2.2}],d:'Short shot clock. Pass the ring for bonus points. Make 3.'},
  // 5 CHAMPIONSHIP GARAGE
  {n:'BANK COMBO',px:20,balls:6,need:2,rule:'door+board',clock:12,d:'Off the garage door AND off the backboard. Make 2.'},
  {n:'BOUNCE AND BANK',px:18,balls:6,need:2,rule:'tramp+board',clock:12,tr:{x0:27,x1:32},d:'Off the trampoline AND off the backboard. Make 2.'},
  {n:'MOVING EVERYTHING',px:19,balls:6,need:2,rule:'target',clock:11,hm:{mx:0,my:1.0,sp:1.6},tg:[{x:26,y:11.5,r:1.25,my:2.2,sp:2.0},{x:31.5,y:13.5,r:1.25,mx:1.2,sp:1.7,ph:1}],d:'Moving hoop and two moving rings. Make 2 ring shots.'},
  {n:'TILT AND RING',px:17,balls:6,need:2,rule:'tramp+target',clock:11,tr:{x0:26.5,x1:31.5,tilt:10},tg:[{x:23,y:8.5,r:1.3,my:1.6,sp:2.0}],d:'Tilted trampoline after the moving ring. Make 2.'},
  {n:'GARAGE CHAMPION',px:16,balls:7,need:3,rule:'trick',clock:10,tr:{x0:27,x1:32},hm:{my:0.7,sp:1.4},tg:[{x:23.5,y:10,r:1.35,my:1.8,sp:1.9}],d:'Every make must be a trick shot: bank, bounce or ring. Make 3.'},
];
const driveOf=i=>Math.floor(i/5);

const st={mode:'menu',paused:false,anim:0,shake:0,t:0,
  ball:{x:0,y:0,vx:0,vy:0,rot:0,live:false,trail:[]},
  phase:'intro',phaseT:0,chIdx:0,mode2:'tour',
  score:0,makes:0,ballsLeft:0,ballsTotal:0,clock:12,clockMax:12,streak:0,bestStreak:0,
  aim:{ang:55,pow:0.62,charging:false,charge:0},
  flags:null,targets:[],tramp:null,hoop:{dy:0,dx:0},
  parts:[],floats:[],banner:null,result:null,coinsEarned:0,dblUsed:false,extraUsed:false,
  stats:null,hint:0,shotT:0,lastBeep:99,player:{x:24,pose:'idle',poseT:0,stride:0},drag:null,preview:[],solved:false,
  endless:{round:0,misses:0},challengesDone:0};

function banner(title,sub,col,dur){st.banner={title,sub,col:col||'#fff',t:0,dur:dur||1.6}}
function floatText(txt,x,y,col,size){st.floats.push({txt,x,y,life:1.3,max:1.3,col:col||'#fff',size:size||1})}
function burst(x,y,col,n,spd){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=spd*rnd(0.3,1);st.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v+3,life:rnd(0.35,0.8),max:0.8,col,size:rnd(0.08,0.2)})}}

/* ---------- challenge setup ---------- */
function curCH(){return st.mode2==='endless'?st.endless.ch:CH[st.chIdx]}
function clockBonus(){return 1.5*(save.up.clock||0)}
function setupChallenge(){
  const C=curCH();
  st.t=0;st.targets=(C.tg||[]).map(t=>Object.assign({ph:0,cx:t.x,cy:t.y,hit:false,flash:0},t));
  st.tramp=C.tr?Object.assign({tilt:0,dip:0},C.tr):null;
  st.hoop={dy:0,dx:0};
  st.player.x=C.px;st.player.pose='idle';st.player.poseT=0;
  st.aim.ang=55;st.aim.pow=0.62;st.aim.charging=false;
}
function startChallenge(i){
  st.mode2='tour';st.chIdx=i;
  const C=CH[i];
  st.score=0;st.makes=0;st.ballsTotal=C.balls;st.ballsLeft=C.balls;st.streak=0;st.bestStreak=0;
  st.stats={shots:0,made:0,swish:0,banks:0,tricks:0,targets:0};
  st.coinsEarned=0;st.dblUsed=false;st.extraUsed=false;st.result=null;
  st.mode='play';st.paused=false;st.parts=[];st.floats=[];st.banner=null;
  setupChallenge();readyBall(true);
  st.hint=save.tut.done?0:10;
  UI.hideAll();HUD.show(true);Snd.music('play');
  banner(C.n,C.d,'#ffd23c',FAST?0.8:2.4);
}
function endlessChallenge(round){
  const pool=[];
  const base={px:clamp(25-round*0.8,14,26),balls:0,need:1,clock:clamp(13-round*0.4,7,13)};
  const kinds=['any','board','door','target','tramp','swish','door+target','tramp+target'];
  const k=round<2?'any':kinds[Math.floor(Math.random()*Math.min(kinds.length,3+round))];
  const C=Object.assign({n:'ROUND '+(round+1),d:''},base,{rule:k});
  if(k.includes('tramp'))C.tr={x0:rnd(26,28),x1:0,tilt:round>5?(Math.random()<0.5?-10:10):0},C.tr.x1=C.tr.x0+rnd(4.5,5.5);
  if(k.includes('target'))C.tg=[{x:rnd(24,30),y:rnd(9,13),r:clamp(1.45-round*0.03,1.1,1.45),my:rnd(1.2,2.4),sp:rnd(1.3,2.2)}];
  if(round>=4&&Math.random()<0.5)C.hm={my:rnd(0.6,1.1),sp:rnd(1.1,1.7)};
  if(C.tr&&C.px>C.tr.x0-3)C.px=C.tr.x0-4;
  C.d=ruleText(k);
  return C}
function startEndless(){
  st.mode2='endless';st.endless={round:0,misses:0,ch:endlessChallenge(0)};
  st.score=0;st.makes=0;st.ballsTotal=3;st.ballsLeft=3;st.streak=0;st.bestStreak=0;
  st.stats={shots:0,made:0,swish:0,banks:0,tricks:0,targets:0};
  st.coinsEarned=0;st.dblUsed=false;st.extraUsed=false;st.result=null;
  st.mode='play';st.paused=false;st.parts=[];st.floats=[];st.banner=null;
  setupChallenge();readyBall(true);
  UI.hideAll();HUD.show(true);Snd.music('play');
  banner('ENDLESS TRICK SHOTS','3 misses and you are out','#ffd23c',FAST?0.8:2.2);
}
function readyBall(first){
  const b=st.ball;b.live=false;b.trail=[];b.vx=b.vy=0;b.rot=0;
  b.x=st.player.x+REL_X;b.y=REL_Y;
  st.phase='ready';st.phaseT=0;st.flags=newFlags();st.solved=false;
  const C=curCH();st.clockMax=(FAST?Math.max(4,C.clock*0.6):C.clock)+clockBonus();st.clock=st.clockMax;st.lastBeep=99;
  st.aim.charging=false;st.player.pose='idle';
  for(const t of st.targets)t.hit=false;
  Snd.play('dribble',0.35,1);
}
function newFlags(){return {board:false,door:false,tramp:false,rim:false,targets:0,scored:false,bounces:0,time:0,wall:false}}

/* ---------- rules ---------- */
function ruleText(rule){
  const M={'any':'Any basket counts','swish':'Swish only: no rim','board':'Bank off the backboard','door':'Bank off the garage door','tramp':'Bounce off the trampoline',
    'target':'Through the moving ring','door+target':'Ring + garage door bank','tramp+target':'Ring + trampoline bounce','door+board':'Garage door + backboard','tramp+board':'Trampoline + backboard','trick':'Trick shots only'};
  return M[rule]||''}
function ruleOK(rule,f,C){
  const tgOK=f.targets>=(C.tg?C.tg.length:1);
  switch(rule){
    case 'any':return true;
    case 'swish':return !f.rim;
    case 'board':return f.board;
    case 'door':return f.door;
    case 'tramp':return f.tramp;
    case 'target':return tgOK;
    case 'door+target':return f.door&&tgOK;
    case 'tramp+target':return f.tramp&&tgOK;
    case 'door+board':return f.door&&f.board;
    case 'tramp+board':return f.tramp&&f.board;
    case 'trick':return f.door||f.board||f.tramp||f.targets>0;
  }
  return true}
function ruleMissText(rule){
  const M={'swish':'NOT A SWISH','board':'NO BACKBOARD','door':'NO GARAGE DOOR BANK','tramp':'NO TRAMPOLINE BOUNCE','target':'MISSED THE RING',
    'door+target':'NEEDS RING + DOOR','tramp+target':'NEEDS RING + TRAMPOLINE','door+board':'NEEDS DOOR + BACKBOARD','tramp+board':'NEEDS TRAMPOLINE + BACKBOARD','trick':'NEEDS A TRICK SHOT'};
  return M[rule]||'NO'}

/* ======================= shooting ======================= */
function launchVel(ang,pow){const v=VMIN+(VMAX-VMIN)*clamp(pow,0,1);const a=ang*Math.PI/180;return {vx:Math.cos(a)*v,vy:Math.sin(a)*v}}
function shoot(ang,pow){
  if(st.phase!=='ready'||st.mode!=='play')return;
  const b=st.ball;const v=launchVel(ang,pow);
  b.x=st.player.x+REL_X;b.y=REL_Y;b.vx=v.vx;b.vy=v.vy;b.live=true;b.trail=[];b.rot=0;
  st.phase='flight';st.phaseT=0;st.shotT=0;st.flags=newFlags();
  st.stats.shots++;save.shots++;if(st.mode2==='tour')st.ballsLeft--;
  st.player.pose='shoot';st.player.poseT=0.45;
  st.aim.charging=false;
  Snd.play('whoosh',0.55,rnd(0.95,1.08));
  if(st.hint>0){save.tut.done=true;st.hint=0;persistSoon()}
}
function shotClockExpired(){
  if(st.phase!=='ready')return;
  st.phase='clockout';st.phaseT=0;
  Snd.play('buzzer',0.7);vib(60);
  floatText('SHOT CLOCK!',st.player.x+1.5,10,'#ff6b6b',1.2);
  banner('SHOT CLOCK!','Ball lost','#ff6b6b',1.2);
  if(st.mode2==='tour')st.ballsLeft--;
  loseBall();
}
function loseBall(){
  st.streak=0;
  if(st.mode2==='endless'){st.endless.misses++;st.ballsLeft--}
}

/* ======================= physics ======================= */
function hoopDY(){return st.hoop.dy}
function updateMovers(dt){
  st.t+=dt;
  const C=curCH();
  if(C&&C.hm){st.hoop.dy=(C.hm.my||0)*Math.sin(st.t*(C.hm.sp||1));st.hoop.dx=(C.hm.mx||0)*Math.sin(st.t*(C.hm.sp||1))}
  else {st.hoop.dy=0;st.hoop.dx=0}
  for(const t of st.targets){
    t.cx=t.x+(t.mx||0)*Math.sin(st.t*(t.sp||1)+(t.ph||0));
    t.cy=t.y+(t.my||0)*Math.sin(st.t*(t.sp||1)+(t.ph||0));
    t.flash=Math.max(0,t.flash-dt);
  }
  if(st.tramp)st.tramp.dip=Math.max(0,st.tramp.dip-dt*4);
}
function trampSeg(){const T=st.tramp;if(!T)return null;const a=(T.tilt||0)*Math.PI/180;const mx=(T.x0+T.x1)/2,my=1.15;
  const hw=(T.x1-T.x0)/2;return {x0:mx-hw*Math.cos(a),y0:my-hw*Math.sin(a),x1:mx+hw*Math.cos(a),y1:my+hw*Math.sin(a)}}

function stepBall(h,sim){
  const b=sim?sim.b:st.ball;const f=sim?sim.f:st.flags;
  const hd=sim?sim.hd:st.hoop.dy;
  const prevX=b.x, prevY=b.y;
  b.vy-=G*h;b.x+=b.vx*h;b.y+=b.vy*h;b.rot-=b.vx*h*1.2;
  const luck=1+0.04*(save.up.bounce||0);
  const hit=(k,vol,rate)=>{if(!sim)Snd.play(k,vol,rate)};
  // ground
  if(b.y<BR){b.y=BR;if(b.vy<0){const sp=-b.vy;b.vy=sp*0.58;b.vx*=0.82;f.bounces++;if(sp>3)hit('bounce',clamp(sp/22,0.25,0.9),rnd(0.92,1.08))}}
  // garage wall / door (front face at WALL, only from the left)
  const rimY=RIM_Y+hd;
  if(b.x+BR>WALL&&prevX+BR<=WALL+0.6&&b.x<WALL+1.5){
    if(b.y<DOOR_TOP+0.0||b.y>BB_TOP+hd+1.2){
      b.x=WALL-BR;if(b.vx>0){b.vx=-b.vx*0.72*luck;b.vy*=0.95;f.door=true;f.wall=true;hit('door',0.8,rnd(0.9,1.1));if(!sim)burst(WALL,b.y,'#fff',4,6)}
    } else if(!(b.y>BB_BOT+hd-0.3&&b.y<BB_TOP+hd+0.3)){
      // wall between door top and backboard: still a wall, counts as garage wall (not door)
      b.x=WALL-BR;if(b.vx>0){b.vx=-b.vx*0.7;f.door=true;hit('door',0.6,1.0)}
    }
  }
  // backboard (front face BBX), moves with hoop vertically
  const bbBot=BB_BOT+hd, bbTop=BB_TOP+hd;
  if(b.x+BR>BBX&&b.x-BR<BBX+0.3&&b.y>bbBot-BR*0.5&&b.y<bbTop+BR*0.5&&prevX+BR<=BBX+0.05){
    b.x=BBX-BR;if(b.vx>0){b.vx=-b.vx*0.62;b.vy*=0.9;f.board=true;hit('board',0.85,rnd(0.92,1.08));if(!sim)burst(BBX,b.y,'#fff',4,5)}
  } else if(b.x+BR>BBX&&b.x-BR<BBX+0.3&&((Math.abs(b.y-bbBot)<BR&&b.vy>0)||(Math.abs(b.y-bbTop)<BR&&b.vy<0))){
    // top/bottom edge of backboard
    if(b.y<bbBot&&b.vy>0){b.y=bbBot-BR;b.vy=-b.vy*0.5}
    if(b.y>bbTop&&b.vy<0){b.y=bbTop+BR;b.vy=-b.vy*0.5}
  }
  // rim knobs
  for(const rx of [RIM_L,RIM_R]){
    const dx=b.x-rx,dy=b.y-rimY;const d=Math.hypot(dx,dy);const min=BR+KNOB;
    if(d<min&&d>1e-5){const nx=dx/d,ny=dy/d;b.x=rx+nx*min;b.y=rimY+ny*min;const vn=b.vx*nx+b.vy*ny;
      if(vn<0){b.vx-=1.62*vn*nx;b.vy-=1.62*vn*ny;f.rim=true;hit('rim',clamp(Math.hypot(b.vx,b.vy)/25,0.3,0.9),rnd(0.92,1.1))}}
  }
  // score: center crosses rim plane downward inside the rim
  if(!f.scored&&prevY>rimY&&b.y<=rimY&&b.vy<0){
    const k=(prevY-rimY)/Math.max(1e-6,prevY-b.y);const xc=prevX+(b.x-prevX)*k;
    if(xc>RIM_L+BR*0.45&&xc<RIM_R-BR*0.45){f.scored=true;f.scoreX=xc}
  }
  // trampoline
  const S=sim?sim.tramp:trampSeg();
  if(S){
    const ex=S.x1-S.x0, ey=S.y1-S.y0, L=Math.hypot(ex,ey);
    const tx=ex/L, ty=ey/L; let nx=-ty, ny=tx; if(ny<0){nx=-nx;ny=-ny}
    const px=b.x-S.x0, py=b.y-S.y0; const along=px*tx+py*ty; const dist=px*nx+py*ny;
    const pdist=(prevX-S.x0)*nx+(prevY-S.y0)*ny;
    if(along>-BR*0.3&&along<L+BR*0.3&&dist<BR+0.08&&dist>-0.6&&pdist>=BR-0.02){
      const vn=b.vx*nx+b.vy*ny;
      if(vn<0){const push=BR+0.08-dist;b.x+=nx*push;b.y+=ny*push;
        const vt_x=b.vx-vn*nx, vt_y=b.vy-vn*ny;
        const out=-vn*1.02*luck+3.2;
        b.vx=vt_x*0.96+nx*out;b.vy=vt_y*0.96+ny*out;
        f.tramp=true;if(!sim){st.tramp.dip=1;Snd.play('tramp',0.9,rnd(0.94,1.06));burst(b.x,b.y-BR,'#ffffff',6,7)}}
    }
  }
  // targets: ball centre passes through ring (ring is a vertical opening seen edge-on)
  const tgs=sim?sim.targets:st.targets;
  for(const t of tgs){
    if(t.hit)continue;
    const cxp=sim?t.x:t.cx, cyp=sim?t.y:t.cy;
    if((prevX-cxp)*(b.x-cxp)<=0&&Math.abs(b.x-prevX)>1e-6){
      const k=(cxp-prevX)/(b.x-prevX);const yc=prevY+(b.y-prevY)*k;
      if(Math.abs(yc-cyp)<t.r-BR*0.3){t.hit=true;t.flash=0.6;f.targets++;if(!sim){Snd.play('target',0.8);burst(cxp,yc,'#ffd23c',10,8);floatText('TARGET!',cxp,yc+t.r+0.8,'#ffd23c',1)}}
    }
  }
  if(sim)sim.hd=hd;
}

function flightDone(){
  const b=st.ball,f=st.flags;
  if(f.scored&&st.phaseT>0.55)return true;
  if(st.shotT>7)return true;
  if(b.x<-3||b.x>WALL+2)return true;
  if(f.bounces>=3)return true;
  if(b.y<=BR+0.01&&Math.hypot(b.vx,b.vy)<1.2&&st.shotT>0.8)return true;
  return false}

/* aim preview (uses the same physics, no sound) */
function computePreview(){
  const C=curCH();
  const sim={b:{x:st.player.x+REL_X,y:REL_Y,rot:0},f:newFlags(),hd:st.hoop.dy,tramp:trampSeg(),targets:st.targets.map(t=>({x:t.cx,y:t.cy,r:t.r,hit:false}))};
  const v=launchVel(st.aim.ang,st.aim.charging?st.aim.charge:st.aim.pow);sim.b.vx=v.vx;sim.b.vy=v.vy;
  const pts=[];const h=1/120;const guide=0.55+0.25*(save.up.guide||0);
  let t=0;
  while(t<3.2){stepBall(h,sim);t+=h;
    if(Math.round(t*120)%5===0)pts.push({x:sim.b.x,y:sim.b.y});
    if(sim.f.scored||sim.b.y<BR+0.01&&t>0.3||sim.b.x>WALL)break;
    if(t>guide&&!st.aim.charging&&false)break;
  }
  const maxN=Math.round(pts.length*(save.set.guide?1:0.0));
  st.preview=pts.slice(0,Math.max(0,Math.round(pts.length*Math.min(1,guide+0.2)))).slice(0,maxN||0);
  if(!save.set.guide&&!st.aim.charging)st.preview=pts.slice(0,4);
}

/* ======================= challenge flow ======================= */
function resolveShot(){
  const f=st.flags,C=curCH(),b=st.ball;
  st.phase='resolve';st.phaseT=0;
  if(f.scored){
    const ok=ruleOK(C.rule,f,C);
    const swish=!f.rim;
    if(ok){
      st.makes++;st.stats.made++;save.made++;st.streak++;st.bestStreak=Math.max(st.bestStreak,st.streak);
      let pts=100;const tags=[];
      if(swish){pts+=50;tags.push('SWISH +50');st.stats.swish++;save.swishes++}
      if(f.board){pts+=40;tags.push('BACKBOARD +40');st.stats.banks++;save.banks++}
      if(f.door){pts+=60;tags.push('GARAGE DOOR +60');st.stats.banks++;save.banks++}
      if(f.tramp){pts+=70;tags.push('TRAMPOLINE +70');st.stats.tricks++;save.tricks++}
      if(f.targets){pts+=40*f.targets;tags.push('TARGET x'+f.targets);st.stats.targets+=f.targets;save.targets+=f.targets}
      const tb=Math.round(Math.max(0,st.clock)*4);pts+=tb;
      const mult=1+Math.min(4,st.streak-1)*0.25;pts=Math.round(pts*mult);
      st.score+=pts;
      Snd.play(swish?'swish':'swish',swish?1:0.7,swish?1:0.9);
      Snd.play(st.streak>=3?'cheerbig':'cheer',0.7);
      if(st.streak>=2)Snd.play('sting',0.5);
      vib(30);
      floatText('+'+pts+'  '+(swish?'SWISH!':'NICE!'),(RIM_L+RIM_R)/2,rimTop()+2.2,'#ffd23c',1.25);
      if(tags.length)floatText(tags.join('  '),(RIM_L+RIM_R)/2,rimTop()+0.8,'#fff',0.8);
      if(st.streak>=2)floatText('STREAK x'+st.streak+'  ('+mult.toFixed(2)+'x)',st.player.x+2,10.5,'#7cffb2',0.9);
      st.player.pose='cheer';st.player.poseT=1.0;
      burst((RIM_L+RIM_R)/2,RIM_Y+st.hoop.dy-1,'#ffd23c',14,9);
    } else {
      Snd.play('swish',0.6);Snd.play('ooh',0.7);
      floatText('IN! BUT '+ruleMissText(C.rule),(RIM_L+RIM_R)/2,rimTop()+2,'#ffb4b4',0.95);
      loseBall();st.player.pose='sad';st.player.poseT=0.9;
    }
  } else {
    loseBall();
    Snd.play('groan',0.45);
    floatText('MISS',b.x<0?2:Math.min(b.x,WALL-2),Math.max(2,b.y+2),'#fff',1);
    st.player.pose='sad';st.player.poseT=0.9;
  }
  persistSoon();
}
function rimTop(){return BB_TOP+st.hoop.dy}
function afterResolve(){
  const C=curCH();
  if(st.mode2==='tour'){
    if(st.makes>=C.need){finishChallenge(true);return}
    if(st.ballsLeft<=0){finishChallenge(false);return}
  } else {
    if(st.endless.misses>=3||st.ballsLeft<=0){finishEndless();return}
    // next endless round after each made trick? advance round after every shot to vary
    st.endless.round++;st.endless.ch=endlessChallenge(st.endless.round);setupChallenge();
    banner(st.endless.ch.n,st.endless.ch.d,'#ffd23c',1.3);
  }
  readyBall();
}
function starsFor(){
  const C=curCH();
  if(st.makes<C.need)return 0;
  const spare=st.ballsLeft;
  if(spare>=2)return 3;
  if(spare>=1)return 2;
  return 1}
function finishChallenge(won){
  const i=st.chIdx,C=CH[i];
  const stars=won?starsFor():0;
  const perfect=won&&st.stats.shots===st.makes;
  let coins=Math.round(st.score/12)+(won?25:5)+stars*15+(perfect?30:0);
  const prevStars=save.stars[i];
  const newBest=st.score>save.best[i];
  if(newBest)save.best[i]=st.score;
  if(stars>prevStars)save.stars[i]=stars;
  let unlocked=-1;
  if(won){save.cleared++;if(perfect)save.perfects++;
    if(i+1<NCH&&save.unlocked<i+2){save.unlocked=i+2;unlocked=i+1}
    st.challengesDone++}
  // outfit unlocks by stars
  const totalStars=save.stars.reduce((a,b)=>a+b,0);
  const gearUnlocked=[];
  if(totalStars>=12&&!save.outfits.includes(1)){save.outfits.push(1);gearUnlocked.push('SUNSET ORANGE outfit')}
  save.coins+=coins;st.coinsEarned=coins;save.bestStreak=Math.max(save.bestStreak,st.bestStreak);
  save.played++;persist();
  st.result={won,stars,coins,newBest,unlocked,gearUnlocked,perfect,totalStars};
  st.mode='result';st.phase='done';
  HUD.show(false);
  if(won){Snd.play('whistlelong',0.5);Snd.play('applause',0.7)}else Snd.play('whistle',0.6);
  UI.result();
}
function finishEndless(){
  const newBest=st.score>save.endlessBest;
  if(newBest)save.endlessBest=st.score;
  save.endlessRuns++;
  const coins=Math.round(st.score/12)+5;
  save.coins+=coins;st.coinsEarned=coins;save.bestStreak=Math.max(save.bestStreak,st.bestStreak);
  save.played++;persist();
  st.result={won:false,endless:true,stars:0,coins,newBest,unlocked:-1,gearUnlocked:[]};
  st.mode='result';st.phase='done';HUD.show(false);
  Snd.play('buzzer',0.6);UI.result();
}

function updatePlay(dt){
  if(st.phase==='intro'){st.phase='ready'}
  updateMovers(dt);
  st.player.poseT=Math.max(0,st.player.poseT-dt);if(st.player.poseT<=0&&st.player.pose!=='idle')st.player.pose='idle';
  if(st.hint>0)st.hint-=dt;
  const b=st.ball;
  if(st.phase==='ready'){
    b.x=st.player.x+REL_X;b.y=REL_Y;
    handleAim(dt);
    st.clock-=dt;
    const c=Math.ceil(st.clock);
    if(c<=3&&c<st.lastBeep&&c>0){st.lastBeep=c;Snd.play('beep',0.5)}
    if(st.clock<=0){st.clock=0;shotClockExpired();return}
    computePreview();
  } else if(st.phase==='flight'){
    st.phaseT+=dt;st.shotT+=dt;st.flags.time+=dt;
    const h=1/240;let acc=dt;
    while(acc>0){const s=Math.min(h,acc);stepBall(s,null);acc-=s}
    b.trail.push({x:b.x,y:b.y});if(b.trail.length>18)b.trail.shift();
    if(flightDone())resolveShot();
  } else if(st.phase==='resolve'){
    st.phaseT+=dt;
    // let ball keep falling through the net
    const h=1/240;let acc=dt;while(acc>0){const s=Math.min(h,acc);stepBall(s,null);acc-=s}
    if(st.phaseT>(FAST?0.4:1.25))afterResolve();
  } else if(st.phase==='clockout'){
    st.phaseT+=dt;
    if(st.phaseT>(FAST?0.4:1.3))afterResolve();
  }
}

/* keyboard / controller aiming */
function handleAim(dt){
  const a=st.aim;
  a.ang=clamp(a.ang+IN.ax*38*dt,15,85);
  if(!a.charging)a.pow=clamp(a.pow+IN.ay*0.55*dt,0.05,1);
  if(IN.shootHeld&&!st.drag){
    if(!a.charging){a.charging=true;a.charge=0.05;a.dir=1}
    a.charge+=a.dir*0.75*dt;
    if(a.charge>=1){a.charge=1;a.dir=-1}
    if(a.charge<=0.05){a.charge=0.05;a.dir=1}
  }
  if(IN.shootReleased){IN.shootReleased=false;
    if(a.charging){a.pow=a.charge;a.charging=false;shoot(a.ang,a.pow)}}
}

/* ======================= view ======================= */
const V={w:0,h:0,dpr:1,s:1,ox:0,oy:0,fx:0,fw:0,phone:true,top:0,bot:0,groundY:0};
const WORLD_L=-1.5, WORLD_R=45.5, WORLD_TOP=25;
function resize(){
  const w=window.innerWidth,h=window.innerHeight;V.w=w;V.h=h;
  V.dpr=Math.min(2,window.devicePixelRatio||1);
  cv.width=Math.round(w*V.dpr);cv.height=Math.round(h*V.dpr);
  V.phone=(w/h)<1.15;
  V.fw=V.phone?w:Math.min(w,h*1.5);
  V.fx=(w-V.fw)/2;
  document.documentElement.style.setProperty('--fx',V.fx+'px');
  document.documentElement.style.setProperty('--rx',(w-V.fx-V.fw)+'px');
  for(const el of document.querySelectorAll('.side'))el.style.display=(!V.phone&&(V.fx>150))?'flex':'none';
  V.top=V.phone?92:64;V.bot=V.phone?40:44;
  bg=null;
  updateCam(true);
  const tc=save.set.touch&&(V.phone||('ontouchstart' in window));
  $('t-shoot').classList.toggle('show',!!tc&&st.mode==='play');
}
/* camera: frame the shooter and the garage so both stay big on a phone */
const CAM={x0:WORLD_L,x1:WORLD_R};
function updateCam(snap){
  const px=(st.mode==='play'||st.mode==='result')?st.player.x:20;
  let x0=px-6.5, x1=WALL+5.2;
  if(x1-x0<27)x0=x1-27;
  if(snap){CAM.x0=x0;CAM.x1=x1}else{CAM.x0=lerp(CAM.x0,x0,0.08);CAM.x1=lerp(CAM.x1,x1,0.08)}
  const h=V.h;
  const sW=V.fw/(CAM.x1-CAM.x0);
  V.s=sW;
  V.ox=V.fx+V.fw/2-(CAM.x0+CAM.x1)/2*V.s;
  if(V.phone){V.oy=Math.max(h*0.66, V.top+23*V.s)}
  else{const sH=(h-V.top-V.bot)/23;V.s=Math.min(sW*1.0,sH*1.25);V.ox=V.fx+V.fw/2-(CAM.x0+CAM.x1)/2*V.s;V.oy=h-V.bot-0.6*V.s}
}
window.addEventListener('resize',resize);
function PX(x){return V.ox+x*V.s}
function PY(y){return V.oy-y*V.s}
function ell(x,y,rx,ry,fill){cx.beginPath();cx.ellipse(x,y,Math.max(0.1,rx),Math.max(0.1,ry),0,0,TAU);if(fill){cx.fillStyle=fill;cx.fill()}}
function rrect(x,y,w,h,r,fill){r=Math.min(r,Math.abs(w)/2,Math.abs(h)/2);cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath();if(fill){cx.fillStyle=fill;cx.fill()}}
function text(t,x,y,size,fill,stroke,align){cx.font=size+'px '+FONT;cx.textAlign=align||'center';cx.textBaseline='middle';
  if(stroke){cx.lineWidth=Math.max(2,size/7);cx.strokeStyle=stroke;cx.lineJoin='round';cx.strokeText(t,x,y)}cx.fillStyle=fill;cx.fillText(t,x,y)}

/* ---------- background (cached) ---------- */
let bg=null;
function curTime(){if(st.mode==='menu')return 'day';if(st.mode2==='endless')return ['day','sunset','night','champ'][Math.floor(st.endless.round/3)%4];return DRIVES[driveOf(st.chIdx)].time}
function buildBg(){
  const time=curTime();
  bg=document.createElement('canvas');bg.width=Math.round(V.w*V.dpr);bg.height=Math.round(V.h*V.dpr);
  const g=bg.getContext('2d');g.setTransform(V.dpr,0,0,V.dpr,0,0);
  const gy=V.oy, s=V.s;
  const sky={day:['#3f8fe0','#8cc8f5','#d8f0ff'],sunset:['#4b3a86','#e0705a','#ffc27a'],night:['#070f2e','#14245a','#2b3f7e'],champ:['#0b1440','#23327a','#4a4f9a']}[time];
  const grd=g.createLinearGradient(0,0,0,gy);grd.addColorStop(0,sky[0]);grd.addColorStop(0.6,sky[1]);grd.addColorStop(1,sky[2]);
  g.fillStyle=grd;g.fillRect(0,0,V.w,V.h);
  if(time==='night'||time==='champ'){g.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<70;i++){const x=(i*97.3)%V.w,y=(i*53.7)%(gy*0.6);g.beginPath();g.arc(x,y,(i%3)*0.5+0.5,0,TAU);g.fill()}
    g.fillStyle='#fdf6d0';g.beginPath();g.arc(V.fx+V.fw*0.18,gy-WORLD_TOP*s*0.78,s*1.6,0,TAU);g.fill()}
  else{const sx=V.fx+V.fw*0.2, sy=gy-WORLD_TOP*s*(time==='sunset'?0.62:0.8);
    const sg=g.createRadialGradient(sx,sy,0,sx,sy,s*5);sg.addColorStop(0,time==='sunset'?'rgba(255,200,120,.95)':'rgba(255,250,220,.95)');sg.addColorStop(1,'rgba(255,240,200,0)');
    g.fillStyle=sg;g.beginPath();g.arc(sx,sy,s*5,0,TAU);g.fill()}
  const cloud=(x,y,k,a)=>{g.fillStyle=a;for(const [dx,dy,r] of [[0,0,1.6],[1.6,-0.5,2.1],[3.4,0,1.5],[1.7,0.6,1.7]]){g.beginPath();g.ellipse(x+dx*k,y+dy*k,r*k,r*k*0.7,0,0,TAU);g.fill()}};
  const ca=time==='day'?'rgba(255,255,255,.9)':time==='sunset'?'rgba(255,220,200,.7)':'rgba(180,190,230,.25)';
  cloud(V.fx+V.fw*0.42,gy-WORLD_TOP*s*0.8,s*0.9,ca);cloud(V.fx+V.fw*0.05,gy-WORLD_TOP*s*0.62,s*0.6,ca);
  const treeCol=time==='day'?'#3f8f3a':time==='sunset'?'#3a6a3a':'#1d3a2c';
  for(let i=0;i<9;i++){const x=PX(-4+i*6.2), r=s*(2.2+(i%3)*0.5);g.fillStyle=treeCol;g.beginPath();g.arc(x,gy-s*7.5,r,0,TAU);g.fill();g.beginPath();g.arc(x-r*0.6,gy-s*6.4,r*0.7,0,TAU);g.fill();g.beginPath();g.arc(x+r*0.6,gy-s*6.5,r*0.7,0,TAU);g.fill()}
  const drawHouse=(x0,w,wall,roof)=>{const X=PX(x0),W=w*s,top=gy-9.5*s;
    g.fillStyle=wall;g.fillRect(X,top,W,9.5*s);
    g.fillStyle=roof;g.beginPath();g.moveTo(X-0.6*s,top);g.lineTo(X+W/2,top-3.2*s);g.lineTo(X+W+0.6*s,top);g.closePath();g.fill();
    g.fillStyle=time==='night'||time==='champ'?'#ffe9a0':'#bfe3ff';g.fillRect(X+W*0.18,top+1.6*s,1.8*s,1.8*s);g.fillRect(X+W*0.62,top+1.6*s,1.8*s,1.8*s);
    g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1;g.strokeRect(X+W*0.18,top+1.6*s,1.8*s,1.8*s);g.strokeRect(X+W*0.62,top+1.6*s,1.8*s,1.8*s)};
  drawHouse(-6,9,'#e8d9b8','#8a4b32');drawHouse(4.5,8,'#c9d8ea','#5b6475');
  g.fillStyle=time==='night'?'#1f4a2a':'#57a83a';g.fillRect(0,gy-0.4*s,Math.max(0,PX(1.5)),V.h-gy+0.4*s);
  // ---- the garage (right side) ----
  const gx=PX(WALL), gTop=gy-16.5*s, gRight=V.w;
  const wg=g.createLinearGradient(gx,0,gx+8*s,0);wg.addColorStop(0,time==='night'?'#8d8a80':'#e6dcc6');wg.addColorStop(1,time==='night'?'#6f6d66':'#cfc3aa');
  g.fillStyle=wg;g.fillRect(gx,gTop,gRight-gx+2,gy-gTop);
  g.strokeStyle='rgba(90,70,40,.13)';g.lineWidth=1;for(let y=gTop+0.8*s;y<gy;y+=0.8*s){g.beginPath();g.moveTo(gx,y);g.lineTo(gRight,y);g.stroke()}
  g.fillStyle=time==='night'?'#2a2d3a':'#4b5563';g.beginPath();g.moveTo(gx-0.9*s,gTop+0.2*s);g.lineTo(gx+3.5*s,gTop-3.4*s);g.lineTo(gRight+2,gTop-3.4*s);g.lineTo(gRight+2,gTop+0.2*s);g.closePath();g.fill();
  g.fillStyle='rgba(255,255,255,.12)';g.fillRect(gx-0.9*s,gTop-0.1*s,gRight-gx+3,0.35*s);
  const dTop=gy-15.6*s, doorR=PX(WALL+6.2);
  const dg=g.createLinearGradient(gx,dTop,gx,gy);dg.addColorStop(0,'#f3f1ea');dg.addColorStop(1,'#c9c5b8');
  g.fillStyle=dg;g.fillRect(gx,dTop,doorR-gx,gy-dTop);
  g.strokeStyle='#8d887a';g.lineWidth=Math.max(1.5,0.12*s);g.strokeRect(gx,dTop,doorR-gx,gy-dTop);
  for(let i=1;i<8;i++){const y=dTop+(gy-dTop)*i/8;g.beginPath();g.moveTo(gx,y);g.lineTo(doorR,y);g.stroke()}
  g.strokeStyle='rgba(120,115,100,.45)';g.lineWidth=Math.max(1,0.06*s);
  for(let i=0;i<8;i++){const y0=dTop+(gy-dTop)*i/8;for(let k=1;k<3;k++){const x=gx+(doorR-gx)*k/3;g.strokeRect(x-(doorR-gx)/3+0.25*s,y0+0.14*s,(doorR-gx)/3-0.5*s,(gy-dTop)/8-0.28*s)}}
  g.fillStyle=time==='night'?'#ffe9a0':'#9fd0f5';for(let k=0;k<3;k++){const x=gx+(doorR-gx)*k/3;g.fillRect(x+0.3*s,dTop+0.2*s,(doorR-gx)/3-0.6*s,(gy-dTop)/8-0.4*s)}
  if(doorR<gRight-2*s){g.fillStyle='#6b4a2e';g.fillRect(doorR+0.8*s,gy-6.8*s,2.6*s,6.8*s);
    g.fillStyle='#ffd36b';g.beginPath();g.arc(doorR+2.1*s,gy-3.4*s,0.16*s,0,TAU);g.fill();
    if(time==='night'||time==='champ'){const lg=g.createRadialGradient(doorR+2.1*s,gy-8*s,0,doorR+2.1*s,gy-8*s,4*s);lg.addColorStop(0,'rgba(255,220,140,.55)');lg.addColorStop(1,'rgba(255,220,140,0)');g.fillStyle=lg;g.fillRect(doorR-2*s,gy-12*s,9*s,12*s)}
    g.fillStyle='#333';g.fillRect(doorR+1.8*s,gy-8.3*s,0.6*s,0.8*s)}
  // driveway
  const dv=g.createLinearGradient(0,gy,0,V.h);dv.addColorStop(0,time==='night'?'#5d616b':'#b9bcc2');dv.addColorStop(1,time==='night'?'#3d414a':'#8d919a');
  g.fillStyle=dv;g.fillRect(0,gy,V.w,V.h-gy);
  g.strokeStyle='rgba(60,60,70,.22)';g.lineWidth=1.5;
  for(let x=-2;x<48;x+=8){g.beginPath();g.moveTo(PX(x),gy);g.lineTo(PX(x-3),V.h);g.stroke()}
  g.fillStyle='rgba(255,255,255,.25)';g.fillRect(0,gy,V.w,Math.max(1,0.08*s));
  g.strokeStyle='rgba(255,255,255,.30)';g.lineWidth=Math.max(1.5,0.1*s);
  g.beginPath();g.moveTo(PX(30),gy+0.6*s);g.lineTo(PX(WALL),gy+0.6*s);g.stroke();
  g.fillStyle=time==='night'?'#5a4632':'#a9784a';for(let x=-1.5;x<1.2;x+=0.55){g.fillRect(PX(x),gy-4.2*s,0.42*s,4.2*s)}
  g.fillRect(PX(-1.5),gy-3.6*s,2.7*s,0.3*s);g.fillRect(PX(-1.5),gy-1.2*s,2.7*s,0.3*s);
  if(time==='night'||time==='champ'){g.fillStyle='rgba(10,15,45,.22)';g.fillRect(0,0,V.w,V.h)}
}

/* ---------- hoop ---------- */
function drawHoop(){
  const s=V.s, hd=st.hoop.dy;
  const rimY=RIM_Y+hd;
  cx.fillStyle='#4b5563';cx.fillRect(PX(BBX+0.2),PY(11.4+hd),PX(WALL+0.3)-PX(BBX+0.2),0.35*s);
  const bx=PX(BBX), by=PY(BB_TOP+hd), bw=0.28*s, bh=(BB_TOP-BB_BOT)*s;
  const bgr=cx.createLinearGradient(bx,by,bx+bw,by);bgr.addColorStop(0,'rgba(240,248,255,.92)');bgr.addColorStop(1,'rgba(190,215,240,.85)');
  cx.beginPath();cx.rect(bx,by,bw+0.1*s,bh);cx.fillStyle=bgr;cx.fill();cx.strokeStyle='#f8fafc';cx.lineWidth=Math.max(1.5,0.1*s);cx.stroke();
  cx.strokeStyle='#e2562a';cx.lineWidth=Math.max(1.5,0.09*s);cx.strokeRect(bx-0.02*s,PY(11.3+hd),bw+0.12*s,1.35*s);
  cx.strokeStyle='#c2410c';cx.lineWidth=Math.max(2,0.16*s);
  cx.beginPath();cx.moveTo(PX(RIM_R),PY(rimY));cx.lineTo(PX(RIM_L),PY(rimY));cx.stroke();
  const netBot=rimY-1.55;
  cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=Math.max(1,0.045*s);
  const sw2=(st.flags&&st.flags.scored&&st.phase!=='ready')?Math.sin(st.phaseT*18)*0.18*(1-Math.min(1,st.phaseT)):0;
  const sway=Math.sin(st.anim*3)*0.04+sw2;
  for(let i=0;i<=6;i++){const x0=lerp(RIM_L+0.05,RIM_R-0.05,i/6);const x1=lerp(RIM_L+0.35,RIM_R-0.35,i/6)+sway;
    cx.beginPath();cx.moveTo(PX(x0),PY(rimY));cx.lineTo(PX(x1),PY(netBot));cx.stroke()}
  for(let j=1;j<=3;j++){const yy=rimY-(rimY-netBot)*j/3.5;const xa=lerp(RIM_L+0.05,RIM_L+0.35,j/3.5)+sway*j/3.5, xb=lerp(RIM_R-0.05,RIM_R-0.35,j/3.5)+sway*j/3.5;
    cx.beginPath();cx.moveTo(PX(xa),PY(yy));
    for(let i=1;i<=6;i++){const xx=lerp(xa,xb,i/6);cx.lineTo(PX(xx),PY(yy+(i%2?0.12:-0.12)))}
    cx.stroke()}
}
function drawRimFront(){
  const s=V.s, rimY=RIM_Y+st.hoop.dy;
  for(const rx of [RIM_L,RIM_R]){ell(PX(rx),PY(rimY),Math.max(2,0.13*s),Math.max(2,0.13*s),'#ea580c')}
  cx.strokeStyle='#fb923c';cx.lineWidth=Math.max(1.5,0.1*s);cx.beginPath();cx.moveTo(PX(RIM_L),PY(rimY)-0.04*s);cx.lineTo(PX(RIM_R),PY(rimY)-0.04*s);cx.stroke();
}
function drawTramp(){
  const S=trampSeg();if(!S)return;const s=V.s;
  const dip=st.tramp.dip*0.35;
  // legs
  cx.strokeStyle='#4b5563';cx.lineWidth=Math.max(2,0.13*s);cx.lineCap='round';
  for(const [x,y,d] of [[S.x0+0.45,S.y0,-1],[S.x1-0.45,S.y1,1]]){
    cx.beginPath();cx.moveTo(PX(x),PY(y-0.15));cx.lineTo(PX(x-0.35),PY(0));cx.stroke();
    cx.beginPath();cx.moveTo(PX(x),PY(y-0.15));cx.lineTo(PX(x+0.35),PY(0));cx.stroke();}
  // springs under the mat
  cx.strokeStyle='#d1d5db';cx.lineWidth=Math.max(1,0.05*s);
  const n=9;
  for(let i=1;i<n;i++){const t=i/n;const x=lerp(S.x0,S.x1,t), y=lerp(S.y0,S.y1,t)-0.12-dip*Math.sin(t*Math.PI);
    cx.beginPath();for(let k=0;k<=6;k++){const yy=y-k*0.07;const xx=x+(k%2?0.09:-0.09);if(k===0)cx.moveTo(PX(xx),PY(yy));else cx.lineTo(PX(xx),PY(yy))}cx.stroke()}
  // mat (dark jumping surface) with sag
  cx.beginPath();cx.moveTo(PX(S.x0+0.25),PY(S.y0));
  cx.quadraticCurveTo(PX((S.x0+S.x1)/2),PY((S.y0+S.y1)/2-dip*1.2),PX(S.x1-0.25),PY(S.y1));
  cx.strokeStyle='#111827';cx.lineWidth=Math.max(3,0.22*s);cx.stroke();
  // safety pad frame
  cx.lineCap='round';
  cx.strokeStyle='#1d4ed8';cx.lineWidth=Math.max(4,0.34*s);
  cx.beginPath();cx.moveTo(PX(S.x0),PY(S.y0));cx.lineTo(PX(S.x0+0.55),PY(S.y0+ (S.y1-S.y0)*0.55/(S.x1-S.x0)));cx.stroke();
  cx.beginPath();cx.moveTo(PX(S.x1),PY(S.y1));cx.lineTo(PX(S.x1-0.55),PY(S.y1-(S.y1-S.y0)*0.55/(S.x1-S.x0)));cx.stroke();
  cx.strokeStyle='#3b82f6';cx.lineWidth=Math.max(3,0.2*s);
  cx.beginPath();cx.moveTo(PX(S.x0+0.5),PY(S.y0+(S.y1-S.y0)*0.5/(S.x1-S.x0))-0.0);cx.lineTo(PX(S.x1-0.5),PY(S.y1-(S.y1-S.y0)*0.5/(S.x1-S.x0)));cx.stroke();
  // frame rail below
  cx.strokeStyle='#9ca3af';cx.lineWidth=Math.max(1.5,0.08*s);
  cx.beginPath();cx.moveTo(PX(S.x0+0.1),PY(S.y0-0.55));cx.lineTo(PX(S.x1-0.1),PY(S.y1-0.55));cx.stroke();
}
function drawTargets(){
  const s=V.s;
  for(const t of st.targets){
    const x=PX(t.cx),y=PY(t.cy),r=t.r*s;
    cx.save();
    cx.lineWidth=Math.max(3,0.22*s);
    cx.strokeStyle=t.hit?'#4ade80':(t.flash>0?'#ffffff':'#ffd23c');
    cx.beginPath();cx.ellipse(x,y,r*0.42,r,0,0,TAU);cx.stroke();
    cx.lineWidth=Math.max(1,0.07*s);cx.strokeStyle=t.hit?'#166534':'#b45309';
    cx.beginPath();cx.ellipse(x,y,r*0.42,r,0,0,TAU);cx.stroke();
    if(!t.hit){text('★',x,y,Math.max(10,r*0.7),'#fff7cc','rgba(120,60,10,.6)')}else text('✓',x,y,Math.max(10,r*0.8),'#bbf7d0','rgba(10,60,30,.6)');
    cx.restore();
  }
}
function drawBallAt(x,y,rot,scale){
  const s=V.s*scale, B=ballSkin();
  cx.save();cx.translate(x,y);cx.rotate(rot);
  const g=cx.createRadialGradient(-0.3*s,-0.35*s,0.05*s,0,0,BR*s*1.05);
  g.addColorStop(0,'#ffffff');g.addColorStop(0.12,B.c);g.addColorStop(0.75,B.c);g.addColorStop(1,B.d);
  cx.beginPath();cx.arc(0,0,BR*s,0,TAU);cx.fillStyle=g;cx.fill();
  cx.strokeStyle='rgba(30,15,5,.55)';cx.lineWidth=Math.max(1,0.04*s);cx.stroke();
  cx.strokeStyle=B.line;cx.lineWidth=Math.max(1,0.045*s);
  cx.beginPath();cx.moveTo(-BR*s,0);cx.lineTo(BR*s,0);cx.stroke();
  cx.beginPath();cx.moveTo(0,-BR*s);cx.lineTo(0,BR*s);cx.stroke();
  cx.beginPath();cx.arc(-BR*s*1.05,0,BR*s*0.95,-0.9,0.9);cx.stroke();
  cx.beginPath();cx.arc(BR*s*1.05,0,BR*s*0.95,Math.PI-0.9,Math.PI+0.9);cx.stroke();
  cx.restore();
}
function drawBall(){
  const b=st.ball,s=V.s;
  const tr=b.trail;
  if(b.live)for(let i=1;i<tr.length;i++){const a=i/tr.length;cx.strokeStyle='rgba(255,255,255,'+(a*0.45)+')';cx.lineWidth=BR*s*1.2*a;cx.lineCap='round';
    cx.beginPath();cx.moveTo(PX(tr[i-1].x),PY(tr[i-1].y));cx.lineTo(PX(tr[i].x),PY(tr[i].y));cx.stroke()}
  if(b.live)ell(PX(b.x),PY(0)+0.1*s,BR*1.1*s*clamp(1.2-b.y/20,0.4,1.2),0.16*s,'rgba(0,0,0,.22)');
  if(b.live)drawBallAt(PX(b.x),PY(b.y),b.rot,1);
}
function drawPreview(){
  if(st.phase!=='ready'||st.mode!=='play')return;
  const s=V.s;
  st.preview.forEach((p,i)=>{const a=1-i/Math.max(1,st.preview.length)*0.7;cx.globalAlpha=a*0.9;
    ell(PX(p.x),PY(p.y),(i%2?0.09:0.12)*s,(i%2?0.09:0.12)*s,st.aim.charging?'#ffd23c':'#ffffff')});
  cx.globalAlpha=1;
  if(st.drag){cx.strokeStyle='rgba(255,255,255,.7)';cx.lineWidth=Math.max(2,0.08*s);cx.setLineDash([6,6]);
    cx.beginPath();cx.moveTo(st.drag.x0,st.drag.y0);cx.lineTo(st.drag.x1,st.drag.y1);cx.stroke();cx.setLineDash([])}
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

/* Draw the shooter in profile facing the garage (right). Local units: figure ~13 units tall, ~7 heads (adult).
   pose: idle (holding ball at chest), shoot (arms extended up), cheer, sad. */
function drawShooter(){
  const p=st.player, s=V.s, S=s*0.92;
  const u=v=>v*S, ol=Math.max(0.6,0.06*S);
  const kit=outfit();
  const sk=SKINS[(save.outfit*2+1)%SKINS.length];const SK=sk[0],SKS=sk[1],SKH=sk[2];
  const hair=['#3e2614','#1c120c','#5a3a1e','#2a1a10','#6b4423'][save.outfit%5];
  const x=PX(p.x), y=PY(0);
  cx.save();cx.translate(x,y);
  ell(0.2*s,0.1*s,2.2*S,0.6*S,'rgba(0,0,0,.28)');
  const breathe=Math.sin(st.anim*2.2)*0.06;
  const J=kit.j,JS=kit.js,JH=kit.jh,TR=kit.trim,SH=kit.shorts,SHS=kit.shortS;
  const pose=p.pose;
  const shootP=pose==='shoot'?1:0;
  const crouch=pose==='shoot'?0.0:0;
  // shoes
  const shoe=(sx,flip)=>{cx.save();cx.translate(u(sx),0);if(flip)cx.scale(-1,1);
    chPolyPath([[u(-0.55),u(-0.62)],[u(0.35),u(-0.62)],[u(0.78),u(-0.3)],[u(0.8),u(-0.02)],[u(-0.58),u(-0.02)]]);
    cx.fillStyle=chGrad(0,u(-0.62),0,0,[[0,'#ffffff'],[0.6,'#e2e6ec'],[1,'#a3aab5']]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
    chStroke([[u(-0.56),u(-0.02)],[u(0.78),u(-0.02)]],'#2b2f38',Math.max(0.6,0.1*S));
    chStroke([[u(-0.3),u(-0.45)],[u(0.3),u(-0.3)]],J,Math.max(0.5,0.08*S));
    cx.restore()};
  shoe(-0.45,false);shoe(0.55,false);
  // legs (profile: back leg and front leg)
  const hipY=-5.6;
  const legB=[[u(-0.25),u(hipY)],[u(-0.42),u(-3.0)],[u(-0.4),u(-0.55)]];
  const legF=[[u(0.25),u(hipY)],[u(0.42),u(-3.0)],[u(0.5),u(-0.55)]];
  chChain(legB,[u(0.52),u(0.4),u(0.3)],SKS,SKS,CH_OL,ol);
  chChain(legF,[u(0.54),u(0.42),u(0.31)],SK,SKS,CH_OL,ol);
  // socks
  for(const lg of [legB,legF]){chChain([[lg[2][0],lg[2][1]-u(0.55)],[lg[2][0],lg[2][1]+u(0.05)]],[u(0.31),u(0.3)],'#f8fafc','#cbd5e1',CH_OL,ol*0.7)}
  // shorts
  chPolyPath([[u(-0.95),u(-7.0)],[u(0.95),u(-7.0)],[u(1.1),u(-4.75)],[u(0.12),u(-4.8)],[u(0.0),u(-5.6)],[u(-0.15),u(-4.8)],[u(-1.1),u(-4.75)]]);
  cx.fillStyle=chGrad(u(-1.1),0,u(1.1),0,[[0,SHS],[0.5,SH],[1,SHS]]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
  chStroke([[u(0.98),u(-6.8)],[u(1.06),u(-4.9)]],TR,Math.max(0.6,0.12*S));
  // torso: basketball jersey, profile
  cx.save();cx.translate(0,u(breathe));
  chPolyPath([[u(-0.95),u(-10.45)],[u(-0.2),u(-10.7)],[u(0.6),u(-10.6)],[u(1.0),u(-10.1)],[u(1.05),u(-8.6)],[u(0.95),u(-6.85)],[u(-0.95),u(-6.85)],[u(-1.05),u(-8.8)]]);
  cx.fillStyle=chGrad(u(-1),u(-10.6),u(1),u(-6.9),[[0,JH],[0.45,J],[1,JS]]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
  // side stripe
  chStroke([[u(-0.85),u(-10.2)],[u(-0.9),u(-7.0)]],TR,Math.max(0.6,0.13*S));
  // arm hole trim
  cx.strokeStyle=TR;cx.lineWidth=Math.max(0.6,0.1*S);cx.beginPath();cx.ellipse(u(0.25),u(-9.85),u(0.42),u(0.62),0.2,0,TAU);cx.stroke();
  // neck trim
  chStroke([[u(-0.25),u(-10.62)],[u(0.2),u(-10.25)],[u(0.62),u(-10.55)]],TR,Math.max(0.6,0.1*S));
  // number on chest
  cx.fillStyle=TR;cx.font='bold '+Math.max(6,1.15*S)+'px Arial';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(String(7+save.outfit*4),u(0.1),u(-8.6));
  // hem
  cx.fillStyle=TR;cx.fillRect(u(-0.95),u(-7.2),u(1.9),u(0.16));

  // ---- arms ----
  const shoulder=[u(0.25),u(-9.85)];
  let elb,hand,elb2,hand2;
  if(pose==='shoot'){elb=[u(1.05),u(-10.6)];hand=[u(1.55),u(-12.05)];elb2=[u(0.9),u(-10.3)];hand2=[u(1.35),u(-11.7)]}
  else if(pose==='cheer'){elb=[u(1.0),u(-11.0)];hand=[u(1.35),u(-12.6)];elb2=[u(-0.9),u(-10.9)];hand2=[u(-1.35),u(-12.5)]}
  else if(pose==='sad'){elb=[u(0.7),u(-8.6)];hand=[u(0.55),u(-7.3)];elb2=[u(-0.6),u(-8.6)];hand2=[u(-0.5),u(-7.3)]}
  else {elb=[u(0.95),u(-8.75)];hand=[u(1.25),u(-9.55)];elb2=[u(0.55),u(-8.6)];hand2=[u(1.0),u(-9.35)]}
  // far arm first
  chChain([shoulder,elb2],[u(0.46),u(0.36)],SKS,SKS,CH_OL,ol);
  chChain([elb2,hand2],[u(0.34),u(0.27)],SKS,SKS,CH_OL,ol);
  // ball in hands when ready
  const showBall=st.phase==='ready'||st.phase==='clockout'||(pose==='shoot'&&p.poseT>0.3);
  if(st.phase==='ready'&&pose!=='cheer')drawBallAt(PX(0)+u(1.55)-x+x, y+u(-9.75), st.anim*0.3, 1);
  // near arm
  chChain([shoulder,elb],[u(0.5),u(0.4)],SK,SKS,CH_OL,ol);
  chChain([elb,hand],[u(0.36),u(0.28)],SK,SKS,CH_OL,ol);
  // hands
  for(const hnd of [hand,hand2]){cx.beginPath();cx.ellipse(hnd[0],hnd[1],u(0.3),u(0.24),0.3,0,TAU);cx.fillStyle=SK;cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol*0.8;cx.stroke()}
  // (released ball is drawn by drawBall)

  // ---- neck & head profile ----
  chChain([[u(0.05),u(-10.45)],[u(0.1),u(-11.05)]],[u(0.32),u(0.3)],SK,SKS);
  cx.save();cx.translate(u(0.12),u(-11.95));
  const hy0=0;
  // skull profile facing right: forehead, nose, lips, chin, jaw
  chPolyPath([[u(-0.8),u(-0.55)],[u(-0.45),u(-1.0)],[u(0.25),u(-1.05)],[u(0.7),u(-0.75)],[u(0.82),u(-0.3)],
    [u(0.8),u(-0.05)],[u(1.02),u(0.2)],[u(0.8),u(0.32)],[u(0.84),u(0.45)],[u(0.72),u(0.55)],[u(0.78),u(0.72)],
    [u(0.55),u(0.95)],[u(0.1),u(1.02)],[u(-0.35),u(0.85)],[u(-0.72),u(0.4)],[u(-0.84),u(-0.1)]]);
  cx.fillStyle=chGrad(u(-0.8),u(-1),u(0.9),u(1),[[0,SKH],[0.55,SK],[1,SKS]]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
  // ear
  cx.beginPath();cx.ellipse(u(-0.12),u(0.12),u(0.17),u(0.27),0,0,TAU);cx.fillStyle=SKS;cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol*0.7;cx.stroke();
  // brow
  chPolyPath([[u(0.38),u(-0.36)],[u(0.78),u(-0.34)],[u(0.76),u(-0.24)],[u(0.4),u(-0.26)]]);cx.fillStyle=hair;cx.fill();
  // eye
  cx.beginPath();cx.ellipse(u(0.58),u(-0.1),u(0.12),u(0.07),0,0,TAU);cx.fillStyle='#f6f2ea';cx.fill();
  cx.beginPath();cx.arc(u(0.62),u(-0.1),u(0.06),0,TAU);cx.fillStyle='#2a2118';cx.fill();
  // mouth
  chStroke([[u(0.62),u(0.66)],[u(0.78),u(0.64)]],'#8a4a3a',Math.max(0.6,0.045*S));
  // stubble
  cx.fillStyle='rgba(60,40,25,.16)';cx.beginPath();cx.ellipse(u(0.5),u(0.78),u(0.34),u(0.2),0.2,0,Math.PI);cx.fill();
  // hair: short adult cut with sideburn
  chPolyPath([[u(-0.9),u(-0.25)],[u(-0.86),u(-0.8)],[u(-0.45),u(-1.18)],[u(0.3),u(-1.2)],[u(0.78),u(-0.9)],[u(0.86),u(-0.62)],
    [u(0.5),u(-0.72)],[u(0.1),u(-0.62)],[u(-0.35),u(-0.5)],[u(-0.62),u(-0.2)],[u(-0.66),u(0.25)],[u(-0.84),u(0.2)]]);
  cx.fillStyle=chGrad(u(-0.9),u(-1.2),u(0.8),u(0.2),[[0,hair],[1,'#0f0a06']]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol*0.8;cx.stroke();
  // headband
  chStroke([[u(-0.84),u(-0.62)],[u(-0.2),u(-0.84)],[u(0.8),u(-0.66)]],TR,Math.max(0.8,0.16*S));
  cx.restore();
  cx.restore();
  cx.restore();
}

/* ======================= render ======================= */
let fxLast=performance.now();
function fxDt(){const n=performance.now();const d=Math.min(0.05,(n-fxLast)/1000);fxLast=n;return st.paused?0:d}
function drawParts(dt){
  for(let i=st.parts.length-1;i>=0;i--){const p=st.parts[i];p.life-=dt;if(p.life<=0){st.parts.splice(i,1);continue}
    p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy-=12*dt;
    cx.globalAlpha=Math.max(0,p.life/p.max);ell(PX(p.x),PY(p.y),p.size*V.s,p.size*V.s,p.col)}
  cx.globalAlpha=1;
  for(let i=st.floats.length-1;i>=0;i--){const f=st.floats[i];f.life-=dt;if(f.life<=0){st.floats.splice(i,1);continue}
    const t=1-f.life/f.max;cx.globalAlpha=Math.min(1,f.life*2);
    const x=clamp(PX(f.x),V.fx+70,V.fx+V.fw-70);
    text(f.txt,x,PY(f.y)-t*1.6*V.s,Math.max(15,1.25*V.s*f.size),f.col,'rgba(20,20,30,.8)')}
  cx.globalAlpha=1;
}
function drawBanner(){
  const b=st.banner;if(!b)return;b.t+=fxBannerDt;if(b.t>b.dur){st.banner=null;return}
  const a=Math.min(1,b.t*6,(b.dur-b.t)*4);
  cx.save();cx.globalAlpha=Math.max(0,a);
  const y=V.phone? V.top+150 : V.top+118;
  const pop=1+Math.max(0,0.25-b.t)*1.2;
  cx.translate(V.fx+V.fw/2,y);cx.scale(pop,pop);
  text(b.title,0,0,Math.min(V.fw*0.11,64),b.col,'rgba(20,20,30,.85)');
  if(b.sub){
    const words=b.sub.split(' ');let lines=[''],li=0;const maxW=V.fw*0.86;cx.font=Math.min(V.fw*0.05,26)+'px '+FONT;
    for(const w of words){const t=lines[li]?lines[li]+' '+w:w;if(cx.measureText(t).width>maxW&&lines[li]){lines.push(w);li++}else lines[li]=t}
    lines.forEach((L,i)=>text(L,0,Math.min(V.fw*0.075,44)+i*Math.min(V.fw*0.055,30),Math.min(V.fw*0.05,26),'#fff','rgba(20,20,30,.85)'));
  }
  cx.restore();
}
let fxBannerDt=1/60;
function drawHint(){
  if(st.hint<=0||st.mode!=='play'||st.phase!=='ready')return;
  const tc=$('t-shoot').classList.contains('show');
  const y=V.phone? PY(0)+(V.h-PY(0))*0.42 : PY(0)-3.2*V.s;
  const cxm=V.fx+V.fw/2;
  cx.globalAlpha=Math.min(1,st.hint);
  text('DRAG BACK FROM THE BALL AND LET GO',cxm,y,Math.min(V.fw*0.046,24),'#fff','rgba(20,20,30,.8)');
  text(tc?'OR USE THE SHOOT BUTTON: HOLD, RELEASE':'OR AIM WITH KEYS / STICK, HOLD SHOOT, RELEASE',cxm,y+Math.min(V.fw*0.06,28),Math.min(V.fw*0.036,19),'#ffd23c','rgba(20,20,30,.8)');
  cx.globalAlpha=1;
}
function drawAimInfo(){
  if(st.phase!=='ready'||st.mode!=='play')return;
  const p=st.player;
  const pw=st.aim.charging?st.aim.charge:st.aim.pow;
  const x=PX(p.x), y=PY(0)+Math.min(26,1.2*V.s);
  if(y>V.h-8)return;
  text(Math.round(st.aim.ang)+'°   POWER '+Math.round(pw*100)+'%',x+1.0*V.s,y,Math.max(11,0.75*V.s),'#ffffff','rgba(20,20,30,.7)');
}
function render(){
  const dt=fxDt();fxBannerDt=dt;
  cx.setTransform(V.dpr,0,0,V.dpr,0,0);
  const c0=CAM.x0,s0=V.s;updateCam(false);if(Math.abs(CAM.x0-c0)>0.002||Math.abs(V.s-s0)>0.002)bg=null;
  if(!bg)buildBg();
  cx.drawImage(bg,0,0,V.w,V.h);
  cx.save();
  if(st.shake>0)cx.translate(rnd(-1,1)*st.shake*5,rnd(-1,1)*st.shake*5);
  if(st.mode==='menu'||st.mode==='result'){
    // title backdrop: hoop, trampoline and shooter idle
    st.hoop.dy=0;
    if(!st.tramp&&st.mode==='menu'){}
    drawHoop();drawRimFront();
    drawMenuShooter();
  } else {
    drawTramp();
    drawHoop();
    drawTargets();
    drawPreview();
    drawShooter();
    drawBall();
    drawRimFront();
    drawAimInfo();
  }
  drawParts(dt);
  cx.restore();
  drawBanner();
  drawHint();
}
function drawMenuShooter(){
  const saveX=st.player.x, ph=st.phase;
  st.player.x=20;st.phase='menu';
  drawShooter();
  st.player.x=saveX;st.phase=ph;
}

/* ======================= HUD ======================= */
const HUD={show(on){$('hud').classList.toggle('on',on);$('hud').classList.remove('paused');
    const tc=save.set.touch&&(V.phone||('ontouchstart' in window));
    $('t-shoot').classList.toggle('show',!!tc&&on)},
  last:'',
  update(){
    const C=curCH()||{};
    const clock=Math.max(0,st.clock);
    const balls=st.mode2==='endless'?(3-st.endless.misses):st.ballsLeft;
    const total=st.mode2==='endless'?3:st.ballsTotal;
    const pw=st.aim.charging?st.aim.charge:0;
    const key=[st.score,clock.toFixed(1),balls,total,st.makes,st.phase,pw.toFixed(2),st.chIdx,st.mode2,st.endless.round].join('|');
    if(key===this.last)return;this.last=key;
    $('h-pts').textContent=fmt(st.score);
    $('h-ch').textContent=st.phase==='ready'?'SHOT CLOCK':(st.mode2==='endless'?'ROUND '+(st.endless.round+1):'CHALLENGE '+(st.chIdx+1));
    $('h-clock').textContent=st.phase==='ready'?clock.toFixed(1):(st.mode2==='endless'?String(st.makes):st.makes+'/'+C.need);
    $('h-clock').classList.toggle('low',st.phase==='ready'&&clock<=3);
    let bh='';for(let i=0;i<total;i++)bh+='<i class="'+(i<balls?'':'used')+'"></i>';
    $('h-balls').innerHTML=bh;
    const goal=st.mode2==='endless'?('MAKES '+st.makes+'  ·  '+ruleText(C.rule)):('MAKES '+st.makes+'/'+C.need+'  ·  '+ruleText(C.rule));
    $('h-goal').textContent=goal;
    const p=$('h-pow');p.classList.toggle('on',st.aim.charging&&st.mode==='play');p.querySelector('i').style.width=(pw*100)+'%';
  }};

/* ======================= UI screens ======================= */
const credit='<div class="credit">Made by Retrogamingdad</div>';
const keyName=c=>({'Space':'Space','Escape':'Esc','Enter':'Enter','ArrowLeft':'Left','ArrowRight':'Right','ArrowUp':'Up','ArrowDown':'Down','ShiftLeft':'L-Shift','ShiftRight':'R-Shift'}[c]||(c.startsWith('Key')?c.slice(3):c.startsWith('Digit')?c.slice(5):c));
const starStr=n=>'<span class="stars">'+[1,2,3].map(i=>i<=n?'★':'<span class="off">★</span>').join('')+'</span>';
const totalStars=()=>save.stars.reduce((a,b)=>a+b,0);
const UI={cur:null,sel:0,keyWait:null,from:null,usingKeys:false,drive:0,
  hideAll(){for(const el of document.querySelectorAll('.scr'))el.classList.remove('on');this.cur=null},
  set(id,html){this.hideAll();const el=$(id);el.innerHTML=html;el.classList.add('on');this.cur=id;this.sel=0;this.mark()},
  buttons(){return this.cur?[...$(this.cur).querySelectorAll('.btn,.tog,.team,.ch')].filter(b=>!b.disabled):[]},
  mark(){const bs=this.buttons();bs.forEach((b,i)=>b.classList.toggle('sel',this.usingKeys&&i===this.sel))},
  move(d){const bs=this.buttons();if(!bs.length)return;this.usingKeys=true;this.sel=(this.sel+d+bs.length)%bs.length;this.mark();Snd.play('click',0.4,1.2)},
  activate(){const bs=this.buttons();if(bs.length){this.usingKeys=true;bs[clamp(this.sel,0,bs.length-1)].click()}},
  toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(this.tt);this.tt=setTimeout(()=>e.classList.remove('on'),2200)},
  title(){st.mode='menu';HUD.show(false);Snd.music('menu');bg=null;st.tramp=null;st.targets=[];st.hoop={dy:0,dx:0};
    this.set('s-title','<div class="panel" style="background:transparent;border:0;box-shadow:none;padding:0"><div class="logo"><h1>GARAGE<span class="b">HOOP</span><span class="c">TRICK SHOTS</span></h1></div>'+
      '<div class="panel"><p class="sub">DRIVEWAY BASKETBALL TRICK SHOTS</p>'+
      '<p class="best">STARS <b>'+totalStars()+' / '+(NCH*3)+'</b> &nbsp;&middot;&nbsp; COINS <b>'+fmt(save.coins)+'</b></p>'+
      '<button class="btn orange" data-a="levels">TRICK SHOT TOUR<small>CHALLENGE '+Math.min(save.unlocked,NCH)+' OF '+NCH+'</small></button>'+
      '<button class="btn green" data-a="endless">ENDLESS TRICK SHOTS<small>BEST '+fmt(save.endlessBest)+'</small></button>'+
      '<div class="row"><button class="btn" data-a="shop">SHOP</button><button class="btn" data-a="gear">GEAR</button></div>'+
      '<div class="row"><button class="btn" data-a="stats">RECORDS</button><button class="btn" data-a="how">HOW TO PLAY</button></div>'+
      '<button class="btn gray" data-a="settings">SETTINGS</button>'+
      credit+'<div class="tiny">v'+VERSION+' &middot; Retro Gaming Dad</div></div></div>');resize()},
  levels(){let h='';
    DRIVES.forEach((D,d)=>{const base=d*5;const open=save.unlocked>base;
      const ds=[0,1,2,3,4].reduce((a,k)=>a+save.stars[base+k],0);
      h+='<div class="dh" style="'+(open?'':'opacity:.6')+'">'+D.name+'<small>'+(open?ds+' / 15 ★':(d===0?'':'Clear challenge '+base+' to unlock'))+'</small></div><div class="chgrid">';
      for(let k=0;k<5;k++){const i=base+k;const un=i<save.unlocked;const C=CH[i];
        h+='<div class="ch '+(un?'':'lock')+' '+(save.stars[i]?'done':'')+'" '+(un?'data-a="intro" data-v="'+i+'"':'')+'><b>'+(i+1)+'</b><small>'+(un?(save.stars[i]?starStr(save.stars[i]):'PLAY'):'LOCKED')+'</small></div>'}
      h+='</div>'});
    this.set('s-levels','<div class="panel wide"><h2 class="blue">TRICK SHOT TOUR</h2><p class="best">STARS <b>'+totalStars()+' / '+(NCH*3)+'</b> &middot; COINS <b>'+fmt(save.coins)+'</b></p>'+h+
      '<button class="btn gray" data-a="title">BACK</button></div>');},
  intro(i){const C=CH[i];this.set('s-intro','<div class="panel"><h2>'+C.n+'</h2><div class="ryard">'+DRIVES[driveOf(i)].name+' &middot; CHALLENGE '+(i+1)+'</div>'+
      '<p>'+C.d+'</p><div class="stats"><div>GOAL<b>'+C.need+' makes</b></div><div>BALLS<b>'+C.balls+'</b></div><div>SHOT CLOCK<b>'+(C.clock+clockBonus())+' s</b></div><div>RULE<b style="font-size:15px">'+ruleText(C.rule)+'</b></div>'+
      '<div>BEST SCORE<b>'+fmt(save.best[i])+'</b></div><div>STARS<b>'+starStr(save.stars[i])+'</b></div></div>'+
      '<p style="font-size:13px">Stars: clear = ★, balls to spare = more stars.</p>'+
      '<button class="btn green" data-a="play" data-v="'+i+'">START</button><button class="btn gray" data-a="levels">BACK</button></div>');},
  gear(){let h='<div class="dh">OUTFITS</div><div class="teamrow">';
    OUTFITS.forEach((T,i)=>{const un=save.outfits.includes(i);const sel=save.outfit===i;
      h+='<div class="team '+(sel?'sel':'')+' '+(un?'':'lock')+'" data-a="'+(un?'outfitsel':'outfitbuy')+'" data-v="'+i+'" style="background:linear-gradient(180deg,'+T.jh+','+T.js+')"><b>'+T.name+'</b><small>'+(un?(sel?'WEARING':'TAP TO WEAR'):(i===1?'EARN 12 STARS':fmt(T.cost)+' COINS'))+'</small></div>'});
    h+='</div><div class="dh">BASKETBALLS</div><div class="teamrow">';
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
      '<div>STARS<b>'+totalStars()+' / '+(NCH*3)+'</b></div><div>CHALLENGES CLEARED<b>'+save.stars.filter(x=>x>0).length+' / '+NCH+'</b></div>'+
      '<div>SHOTS TAKEN<b>'+fmt(save.shots)+'</b></div><div>BASKETS MADE<b>'+fmt(save.made)+'</b></div>'+
      '<div>SWISHES<b>'+fmt(save.swishes)+'</b></div><div>BANK SHOTS<b>'+fmt(save.banks)+'</b></div>'+
      '<div>TRAMPOLINE SHOTS<b>'+fmt(save.tricks)+'</b></div><div>TARGETS HIT<b>'+fmt(save.targets)+'</b></div>'+
      '<div>PERFECT CLEARS<b>'+fmt(save.perfects)+'</b></div><div>BEST STREAK<b>'+fmt(save.bestStreak)+'</b></div>'+
      '<div class="wide">ENDLESS BEST<b>'+fmt(save.endlessBest)+'</b></div></div>'+
      '<button class="btn gray" data-a="title">BACK</button></div>');},
  how(){this.set('s-how','<div class="panel"><h2>HOW TO PLAY</h2><ul class="howto">'+
      '<li><b>Touch:</b> drag back from the ball (slingshot style) to aim, then let go to shoot. Drag further for more power.</li>'+
      '<li><b>Keyboard:</b> left/right aim lower/higher, up/down change power. Hold SHOOT to charge power, release to shoot.</li>'+
      '<li><b>Controller:</b> stick aims, hold A to charge, release to shoot. Change keys in Settings.</li>'+
      '<li><b>Shot clock:</b> shoot before it runs out or you lose the ball.</li>'+
      '<li><b>Trick shots:</b> bank off the backboard or the garage door, or bounce off the trampoline. Some challenges only count trick shots.</li>'+
      '<li><b>Moving rings:</b> send the ball through the rings on the way to the hoop.</li>'+
      '<li>Swishes, banks, targets, time left and streaks add bonus points. Clear a challenge to unlock the next one and earn stars and coins.</li>'+
      '<li><b>Endless:</b> every shot is a new trick. 3 misses and the run ends.</li></ul>'+
      '<button class="btn gray" data-a="'+(this.from==='pause'?'pause':'title')+'">BACK</button></div>');},
  settings(){const t=(k,label)=>'<div class="tog" data-a="toggle" data-v="'+k+'"><span>'+label+'</span><span class="v '+(save.set[k]?'':'off')+'">'+(save.set[k]?'ON':'OFF')+'</span></div>';
    this.set('s-settings','<div class="panel"><h2 class="blue">SETTINGS</h2>'+t('music','Music')+t('sfx','Sound effects')+t('vib','Vibration')+t('touch','Touch shoot button')+t('guide','Aim guide')+
      '<button class="btn" data-a="keys">KEYBOARD KEYS</button>'+
      '<button class="btn red" data-a="resetask">RESET PROGRESS</button>'+
      '<button class="btn gray" data-a="'+(this.from==='pause'?'pause':'title')+'">BACK</button></div>');},
  keys(){let h='';for(const a of ACTS)h+='<div class="keyrow '+(this.keyWait===a?'wait':'')+'"><span>'+ACTNAME[a]+'</span><button class="btn" data-a="rebind" data-v="'+a+'">'+(this.keyWait===a?'PRESS A KEY':keyName(save.keys[a]))+'</button></div>';
    this.set('s-keys','<div class="panel"><h2 class="blue">KEYBOARD KEYS</h2><p style="font-size:13px">Tap a key button, then press the new key. Arrow keys always aim too.</p>'+h+
      '<button class="btn" data-a="keydefaults">RESTORE DEFAULTS</button><button class="btn gray" data-a="settings">BACK</button></div>');},
  pause(){if(st.mode!=='play')return;st.paused=true;this.from='pause';
    const C=curCH();
    this.set('s-pause','<div class="panel"><h2>PAUSED</h2><p>'+(st.mode2==='endless'?'Endless Trick Shots &middot; Round '+(st.endless.round+1):DRIVES[driveOf(st.chIdx)].name+' &middot; '+C.n)+'</p>'+
      '<button class="btn green" data-a="resume">RESUME</button>'+
      (st.mode2==='tour'&&st.ballsLeft<st.ballsTotal&&!st.extraUsed?'<button class="btn orange dblbtn" data-a="extraball">+1 BALL (WATCH AD)</button>':'')+
      '<div class="row"><button class="btn" data-a="how">HOW TO PLAY</button><button class="btn" data-a="settings">SETTINGS</button></div>'+
      '<button class="btn" data-a="restart">RESTART</button>'+
      '<button class="btn red" data-a="quit">QUIT</button></div>');},
  resume(){st.paused=false;this.from=null;this.hideAll();HUD.show(true)},
  result(){const r=st.result;if(!r)return;
    if(r.endless){
      this.set('s-result','<div class="panel"><h2 class="blue">RUN OVER</h2><div class="ryard">ENDLESS TRICK SHOTS</div>'+
        '<div class="scorebig">'+fmt(st.score)+'</div>'+(r.newBest?'<div class="newbest">NEW BEST!</div>':'<p class="best">BEST <b>'+fmt(save.endlessBest)+'</b></p>')+
        '<div class="stats"><div>MAKES<b>'+st.makes+'</b></div><div>BEST STREAK<b>'+st.bestStreak+'</b></div></div>'+
        '<p class="best">COINS EARNED <b>+'+fmt(st.coinsEarned)+'</b> &middot; TOTAL <b>'+fmt(save.coins)+'</b></p>'+
        (st.dblUsed?'':'<button class="btn orange dblbtn" data-a="dbl">DOUBLE COINS (WATCH AD)</button>')+
        '<div class="row"><button class="btn green" data-a="endless">PLAY AGAIN</button><button class="btn gray" data-a="title">MENU</button></div></div>');return}
    const nx=st.chIdx+1;
    this.set('s-result','<div class="panel"><h2 class="'+(r.won?'green':'red')+'">'+(r.won?(r.perfect?'PERFECT!':'CHALLENGE CLEARED!'):'OUT OF BALLS')+'</h2>'+
      '<div class="ryard">'+CH[st.chIdx].n+'</div>'+
      '<div class="scorebig">'+fmt(st.score)+'</div>'+
      (r.won?'<div>'+starStr(r.stars)+'</div>':'')+
      (r.newBest?'<div class="newbest">NEW BEST!</div>':'')+
      '<div class="stats"><div>MAKES<b>'+st.makes+' / '+CH[st.chIdx].need+'</b></div><div>SHOTS<b>'+st.stats.shots+'</b></div>'+
      '<div>SWISHES<b>'+st.stats.swish+'</b></div><div>BANK / BOUNCE<b>'+(st.stats.banks+st.stats.tricks)+'</b></div></div>'+
      '<p class="best">COINS EARNED <b>+'+fmt(st.coinsEarned)+'</b> &middot; TOTAL <b>'+fmt(save.coins)+'</b></p>'+
      (r.unlocked>=0?'<div class="newbest">UNLOCKED: CHALLENGE '+(r.unlocked+1)+'</div>':'')+
      (r.gearUnlocked&&r.gearUnlocked.length?'<div class="newbest">NEW: '+r.gearUnlocked.join(', ')+'</div>':'')+
      (r.won&&st.chIdx===NCH-1?'<div class="newbest">TOUR COMPLETE!</div>':'')+
      (st.dblUsed?'':'<button class="btn orange dblbtn" data-a="dbl">DOUBLE COINS (WATCH AD)</button>')+
      (!r.won&&!st.extraUsed?'<button class="btn green dblbtn" data-a="continue">+2 BALLS (WATCH AD)</button>':'')+
      (r.won&&nx<NCH?'<button class="btn green" data-a="intro" data-v="'+nx+'">NEXT CHALLENGE</button>':'')+
      '<div class="row"><button class="btn" data-a="play" data-v="'+st.chIdx+'">'+(r.won?'PLAY AGAIN':'RETRY')+'</button><button class="btn gray" data-a="levels">CHALLENGES</button></div></div>');},
  confirm(){this.set('s-confirm','<div class="panel wood"><h2 class="red">RESET PROGRESS?</h2><p>This clears coins, stars, unlocks and upgrades.</p>'+
      '<button class="btn red" data-a="reset">YES, RESET</button><button class="btn gray" data-a="settings">CANCEL</button></div>')},
  async action(a,v){Snd.resume();Snd.play('click',0.5);
    switch(a){
      case 'title':if(st.mode==='result'){if(save.played%2===0)await Ads.interstitial('challenge_end','Break time')}this.from=null;this.title();break;
      case 'levels':this.from=null;st.mode='menu';HUD.show(false);this.levels();break;
      case 'intro':this.intro(+v);break;
      case 'play':{const i=+v;if(i>=save.unlocked)return;startChallenge(i);break}
      case 'endless':startEndless();break;
      case 'shop':this.shop();break;
      case 'gear':this.gear();break;
      case 'outfitsel':save.outfit=+v;persist();this.gear();break;
      case 'outfitbuy':{const i=+v;const T=OUTFITS[i];if(i===1){this.toast('Earn 12 stars to unlock the Sunset Orange outfit.');return}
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
      case 'restart':if(st.mode2==='endless')startEndless();else startChallenge(st.chIdx);break;
      case 'quit':st.mode='menu';st.paused=false;if(st.mode2==='tour'){HUD.show(false);this.levels()}else this.title();break;
      case 'buy':{const U=UPS[v],lv=save.up[v]||0;if(lv<3&&save.coins>=U.costs[lv]){save.coins-=U.costs[lv];save.up[v]=lv+1;persist();Snd.play('coin',0.8);this.shop()}break}
      case 'freecoins':{const ok=await Ads.rewarded('bonus_coins','150 coins');if(ok){save.coins+=150;persist();Snd.play('coin',0.8);this.shop()}break}
      case 'dbl':{const ok=await Ads.rewarded('double_coins','Double coins');if(ok){st.dblUsed=true;save.coins+=st.coinsEarned;st.coinsEarned*=2;persist();Snd.play('coin',0.8);UI.result()}break}
      case 'extraball':{const ok=await Ads.rewarded('extra_ball','Extra ball');if(ok){st.extraUsed=true;st.ballsLeft++;st.ballsTotal++;persist();this.resume()}break}
      case 'continue':{const ok=await Ads.rewarded('continue_balls','Two more balls');if(ok){st.extraUsed=true;st.ballsLeft=2;st.ballsTotal+=2;st.mode='play';st.paused=false;st.result=null;readyBall();this.hideAll();HUD.show(true)}break}
    }},
};
document.getElementById('ui').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;UI.action(b.dataset.a,b.dataset.v)});
$('h-pause').addEventListener('click',e=>{e.stopPropagation();Snd.resume();UI.pause()});

/* ======================= input ======================= */
const IN={ax:0,ay:0,shootHeld:false,shootReleased:false};
const keysDown={};
function keyAxis(){
  const K=save.keys;let x=0,y=0;
  const dn=c=>!!keysDown[c];
  if(dn(K.left)||dn('ArrowLeft'))x-=1;
  if(dn(K.right)||dn('ArrowRight'))x+=1;
  if(dn(K.up)||dn('ArrowUp'))y+=1;
  if(dn(K.down)||dn('ArrowDown'))y-=1;
  return {x,y}}

/* slingshot drag: drag back (left/down) from anywhere on the play area */
let dragId=null;
cv.addEventListener('pointerdown',e=>{Snd.resume();
  if(st.mode!=='play'||st.paused||Ads.busy||st.phase!=='ready')return;
  if(dragId!==null)return;
  dragId=e.pointerId;st.drag={x0:e.clientX,y0:e.clientY,x1:e.clientX,y1:e.clientY,moved:false};
});
window.addEventListener('pointermove',e=>{
  if(e.pointerId!==dragId||!st.drag)return;
  st.drag.x1=e.clientX;st.drag.y1=e.clientY;
  const dx=st.drag.x0-e.clientX, dy=e.clientY-st.drag.y0; // pull back: left and down
  const L=Math.hypot(dx,dy);
  if(L>10){st.drag.moved=true;
    const ang=Math.atan2(dy,dx)*180/Math.PI;
    st.aim.ang=clamp(ang,15,85);
    const maxL=Math.min(V.fw,V.h)*0.32;
    st.aim.pow=clamp((L-10)/(maxL-10),0.05,1);
    st.aim.charging=false;
  }
});
function endDrag(e){if(e.pointerId!==dragId)return;dragId=null;
  const d=st.drag;st.drag=null;
  if(d&&d.moved&&e.type!=='pointercancel'&&st.phase==='ready'&&st.mode==='play'&&!st.paused)shoot(st.aim.ang,st.aim.pow)}
window.addEventListener('pointerup',endDrag);window.addEventListener('pointercancel',endDrag);

let shootTouch=false, shootKey=false, shootPad=false;
function shootDown(){if(st.mode!=='play'||st.paused||st.phase!=='ready')return;shootTouch=true;IN.shootHeld=true}
function shootUp(){if(shootTouch){shootTouch=false;if(!shootKey&&!shootPad){IN.shootHeld=false;IN.shootReleased=true}}}
$('t-shoot').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();Snd.resume();shootDown()});
$('t-shoot').addEventListener('pointerup',e=>{e.preventDefault();shootUp()});
$('t-shoot').addEventListener('pointercancel',shootUp);
$('t-shoot').addEventListener('pointerleave',e=>{if(shootTouch&&e.buttons===0)shootUp()});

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
      }}
    padPrev[gp.index]=now;
  }}
function gatherInput(){
  const k=keyAxis();let x=k.x,y=k.y;
  x+=padAxis.x;y+=padAxis.y;
  IN.ax=clamp(x,-1,1);IN.ay=clamp(y,-1,1);
}

/* ======================= loop ======================= */
function update(dt){
  $('hud').classList.toggle('paused',!!st.paused||Ads.busy);
  st.anim+=dt;
  st.shake=Math.max(0,st.shake-dt);
  pollPad();gatherInput();
  if(st.mode==='play'&&!st.paused&&!Ads.busy)updatePlay(dt);
  if(st.mode==='play'||st.mode==='result')HUD.update();
}
let last=performance.now(),fpsN=0,fpsT=0;
function frame(now){let dt=Math.min(0.05,(now-last)/1000);last=now;fpsN++;fpsT+=dt;if(fpsT>=1){window.__fps=fpsN/fpsT;fpsN=0;fpsT=0}
  try{update(dt);render()}catch(e){if(!window.__err){window.__err=String(e&&e.stack||e);console.error(e)}}
  requestAnimationFrame(frame)}
function syncKeyLabels(){try{$('k-shoot').textContent=keyName(save.keys.shoot);$('k-pause').textContent=keyName(save.keys.pause)}catch(e){}}
syncKeyLabels();resize();UI.title();requestAnimationFrame(frame);
try{CGAnalytics.trackFunnelStep(1,'boot','main',1)}catch(e){}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(st.mode==='play'&&!st.paused)UI.pause();if(Snd.ctx&&Snd.ctx.state==='running')Snd.ctx.suspend().catch(()=>{})}else if(Snd.ctx)Snd.ctx.resume().catch(()=>{})});
document.addEventListener('pointerdown',()=>Snd.resume(),{passive:true});
window.__ghts={step:(dt)=>update(dt),st,save:()=>save,startChallenge,startEndless,V,SAVE_KEY,VERSION,Snd,shoot,CH,launchVel,setSave:(s)=>{save=s},persist};

/* ---------- RUN cloud save (RUN appStorage; keys must NOT contain periods) ---------- */
(function(){
const CLOUD={st:'off',timer:0,pending:null};
function cloudScore(o){try{return (+o.made||0)+(Array.isArray(o.stars)?o.stars.reduce((a,b)=>a+(+b||0),0):0)*10+(+o.coins||0)/100+(+o.endlessBest||0)/1000}catch(e){return 0}}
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
