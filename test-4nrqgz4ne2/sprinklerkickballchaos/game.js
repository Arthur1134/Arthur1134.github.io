/* =====================  SPRINKLER KICKBALL CHAOS  v1.0.0  =====================
   Backyard kickball: the bases are lawn furniture, sprinklers turn on mid-play and
   make runners slip, and Super Kick and Freeze Tag power-ups turn the game around.
   Adult players drawn in the Cul-de-Sac Sluggers v1.0.1 illustrated style.
   Sound effects and music from the RetroGamingDad Sports Sound Library, plus
   sprinkler, slip and freeze sounds made with the local Audio Generator. */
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
const SAVE_KEY='sprinklerKickballChaos_v1';
const DEFKEYS={left:'KeyA',right:'KeyD',up:'KeyW',down:'KeyS',action:'Space',run:'KeyW',hold:'KeyS',power:'KeyQ',pause:'Escape'};
const ACTS=['left','right','up','down','action','run','hold','power','pause'];
const ACTNAME={left:'Left',right:'Right',up:'Up / send runners',down:'Down / hold runners',action:'Kick / throw',run:'Send runners (kicking)',hold:'Hold runners (kicking)',power:'Super Kick / Freeze Tag',pause:'Pause'};
const NM=8;
const defSave=()=>({v:1,coins:0,stars:Array(NM).fill(0),unlocked:1,seasonWins:0,seasonDone:0,
  outfit:0,outfits:[0],ball:0,balls:[0],
  games:0,wins:0,losses:0,runsFor:0,runsAgainst:0,kicks:0,homeruns:0,outs:0,catches:0,slips:0,superKicks:0,freezes:0,perfectKicks:0,
  endlessBest:0,endlessRuns:0,bestGameRuns:0,
  set:{music:true,sfx:true,vib:true,touch:true},keys:Object.assign({},DEFKEYS),played:0,
  up:{kick:0,speed:0,grip:0,charge:0}});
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
      for(const k of ['games','wins','losses','runsFor','runsAgainst','kicks','homeruns','outs','catches','slips','superKicks','freezes','perfectKicks','endlessBest','endlessRuns','bestGameRuns','seasonWins','seasonDone','played'])o[k]=Math.max(0,+o[k]||0);
      return o}}catch(e){}
  return defSave()}

/* ---------- content ---------- */
const MATCHES=[
  {name:'LAWN CHAIR LEAGUE',short:'LCL',col:'#e0533d',diff:0.00,inn:3,desc:'A friendly opener on the sunny back lawn.'},
  {name:'HOSE HOUNDS',short:'HH',col:'#d9a400',diff:0.12,inn:3,desc:'They love the water. Sprinklers come on a little sooner.'},
  {name:'PATIO POUNDERS',short:'PP',col:'#2f9e44',diff:0.24,inn:3,desc:'Hard kickers who send the ball deep.'},
  {name:'SPRINKLER SQUAD',short:'SS',col:'#0ea5e9',diff:0.36,inn:3,desc:'Sprinklers pop up all over the base paths.'},
  {name:'FENCE FLYERS',short:'FF',col:'#8b5cf6',diff:0.48,inn:3,desc:'Fast fielders who chase down fly balls.'},
  {name:'GRILL MASTERS',short:'GM',col:'#b45309',diff:0.60,inn:3,desc:'Strong arms and quick throws to the bases.'},
  {name:'BACKYARD BANDITS',short:'BB',col:'#475569',diff:0.72,inn:3,desc:'Sneaky runners who stretch every kick.'},
  {name:'CUL-DE-SAC CHAMPS',short:'CSC',col:'#be123c',diff:0.86,inn:3,desc:'The neighborhood champions. Everything they do is fast.'}];
const OUTFITS=[
  {name:'BACKYARD BLUE',j:'#2563eb',js:'#173f9e',jh:'#5b93ff',trim:'#ffffff',pants:'#e8e6df',pantsS:'#b9b6ad',cap:'#1d4ed8',cost:0},
  {name:'SPRINKLER TEAL',j:'#0d9488',js:'#0a5f57',jh:'#4fd1c5',trim:'#fef3c7',pants:'#e8e6df',pantsS:'#b9b6ad',cap:'#0f766e',cost:0},
  {name:'SUNSET ORANGE',j:'#f07d1a',js:'#b4530a',jh:'#ffb15a',trim:'#1f2a44',pants:'#2b3244',pantsS:'#171c28',cap:'#c2410c',cost:700},
  {name:'GRAPE PURPLE',j:'#7c3aed',js:'#4c1d95',jh:'#b18cff',trim:'#ffd23c',pants:'#e8e6df',pantsS:'#b9b6ad',cap:'#5b21b6',cost:1200},
  {name:'CHAMPION RED',j:'#d62828',js:'#8f1414',jh:'#ff6b6b',trim:'#ffd23c',pants:'#f1f1ee',pantsS:'#c2c2bd',cap:'#991b1b',cost:2000}];
const BALLS=[
  {name:'CLASSIC RED',c:'#e23b3b',d:'#8f1414',line:'#ffffff',cost:0},
  {name:'BLUE RASPBERRY',c:'#2f80ed',d:'#174ea6',line:'#ffffff',cost:350},
  {name:'NEON LIME',c:'#a3e635',d:'#4d7c0f',line:'#1f3d05',cost:750},
  {name:'GOLDEN KICK',c:'#ffd23c',d:'#b8860b',line:'#fff7d6',cost:1500}];
const UPS={
  kick:{name:'POWER KICK',desc:'Kicks travel farther, per level',costs:[200,450,900]},
  speed:{name:'FAST FEET',desc:'Your runners and fielders move faster',costs:[200,450,900]},
  grip:{name:'GRIP CLEATS',desc:'Your runners slip less in the sprinklers',costs:[250,550,1100]},
  charge:{name:'POWER-UP CHARGE',desc:'Super Kick and Freeze Tag charge faster',costs:[250,550,1100]}};
let save=loadSaveFrom(null);
let saveTimer=0;
function persist(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(save))}catch(e){}try{if(window.__cloudQueue)window.__cloudQueue()}catch(e){}}
function persistSoon(){clearTimeout(saveTimer);saveTimer=setTimeout(persist,200)}
const outfit=()=>OUTFITS[save.outfit]||OUTFITS[0];
const ballSkin=()=>BALLS[save.ball]||BALLS[0];
function vib(ms){if(save.set.vib&&navigator.vibrate)try{navigator.vibrate(ms)}catch(e){}}

/* ---------- audio ---------- */
const SFX={click:'ui-click',kick:'kick',bounce:'ball-bounce',roll:'ball-roll',catch:'catch',throw:'throw-whoosh',
  whistle:'whistle-short',whistlelong:'whistle-long',cheer:'crowd-cheer',cheerbig:'crowd-cheer-big',ooh:'crowd-ooh',groan:'crowd-groan',
  applause:'applause',sting:'score-sting',buzzer:'buzzer',squeak:'sneaker-squeak',slide:'base-slide',miss:'swing-miss',
  sprinkler:'sprinkler',slip:'slip',freeze:'freeze',splash:'splash',power:'powerup',coin:'coin-reward',unlock:'unlock-chime',
  furniture:'furniture-knock',beep:'countdown-beep',go:'countdown-go'};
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
  loadAll(){for(const k in SFX)this.load(k,'skc-sfx-'+SFX[k]+'.ogg');for(const k in MUSIC)this.load(MUSIC[k],'skc-music-'+MUSIC[k]+'.ogg')},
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

/* ======================= world (x across, z depth from home plate, y height) ======================= */
const BASE_D=24;                       // distance between bases
const BD=BASE_D/Math.SQRT2;
const BASES=[{x:0,z:0},{x:BD,z:BD},{x:0,z:2*BD},{x:-BD,z:BD}];   // home, 1st, 2nd, 3rd
const PITCH={x:0,z:BD};                // pitcher's mound at the middle of the diamond
const G=30;
const FENCE_Z=72;
const SPRINKLERS=[{x:25,z:15},{x:-25,z:15},{x:16,z:41},{x:-16,z:41},{x:0,z:25.5},{x:33,z:31},{x:-33,z:31}];
const SPRAY_R=7.2;

const st={mode:'menu',mode2:'season',paused:false,anim:0,shake:0,
  match:0,diff:0,innings:3,inning:1,half:'kick',outs:0,strikes:0,score:[0,0],
  phase:'idle',phaseT:0,banner:null,floats:[],parts:[],
  ball:null,pitch:null,kicker:null,fielders:[],runners:[],
  aim:0,kickPow:0,superArmed:false,meter:{kick:0,field:0},
  spr:[],sprPlan:[],playT:0,ctrl:-1,throwTo:1,order:{you:0,cpu:0},
  result:null,coinsEarned:0,dblUsed:false,contUsed:false,stats:null,hint:'',hintT:0,
  endless:{round:0,score:0},freezeT:0,slowmo:0,cam:{back:0},msg:null,lineup:0,
  tut:0,lastHalf:null};

function banner(title,sub,col,dur){st.banner={title,sub:sub||'',col:col||'#fff',t:0,dur:dur||1.6}}
function floatText(txt,x,y,z,col,size){st.floats.push({txt,x,y,z,life:1.3,max:1.3,col:col||'#fff',size:size||1})}
function burst(x,y,z,col,n,spd){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=spd*rnd(0.3,1);st.parts.push({x,y,z,vx:Math.cos(a)*v,vy:Math.abs(Math.sin(a))*v*0.8+1,vz:Math.sin(a)*v*0.6,life:rnd(0.4,0.9),max:0.9,col,size:rnd(0.12,0.3)})}}
function waterBurst(x,z,n){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=rnd(1,4);st.parts.push({x,y:0.2,z,vx:Math.cos(a)*v,vy:rnd(2,5),vz:Math.sin(a)*v,life:rnd(0.3,0.7),max:0.7,col:Math.random()<0.5?'#bfe9ff':'#7dd3fc',size:rnd(0.1,0.22),water:true})}}

const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const youKick=()=>st.half==='kick';
const kickTeam=()=>st.half==='kick'?0:1;     // 0 = player team, 1 = CPU team
const fieldTeam=()=>1-kickTeam();
const chargeMul=()=>1+0.18*(save.up.charge||0);
const gripMul=()=>1-0.2*(save.up.grip||0);
const speedMul=()=>1+0.05*(save.up.speed||0);
const kickMul=()=>1+0.06*(save.up.kick||0);

/* kits */
function teamKit(team){ if(team===0) return outfit();
  const M=MATCHES[st.match]||MATCHES[0];
  return {j:M.col,js:shade(M.col,-0.35),jh:shade(M.col,0.3),trim:'#ffffff',pants:'#2b3244',pantsS:'#171c28',cap:shade(M.col,-0.25)} }
function shade(hex,amt){const n=parseInt(hex.slice(1),16);let r=(n>>16)&255,g=(n>>8)&255,b=n&255;
  const f=c=>Math.round(amt<0?c*(1+amt):c+(255-c)*amt);return '#'+[f(r),f(g),f(b)].map(c=>c.toString(16).padStart(2,'0')).join('')}

/* ---------- match setup ---------- */
const FIELD_POS=[
  {x:0,z:BD,role:'P'},          // pitcher
  {x:7.6,z:2.4,role:'C'},          // catcher
  {x:BD+5,z:BD-2,role:'1B'},
  {x:9,z:2*BD+3,role:'2B'},
  {x:-9,z:2*BD+3,role:'SS'},
  {x:-BD-5,z:BD-2,role:'3B'},
  {x:-24,z:52,role:'LF'},
  {x:0,z:60,role:'CF'},
  {x:24,z:52,role:'RF'}];

function makeFielders(){
  st.fielders=FIELD_POS.map((p,i)=>({x:p.x,z:p.z,hx:p.x,hz:p.z,role:p.role,i,pose:'idle',poseT:0,vx:0,vz:0,face:1,slip:0,skin:i%6,num:[1,12,3,4,6,5,7,8,9][i],run:0,hasBall:false,throwT:0}));
}
function resetSprinklers(){
  st.spr=SPRINKLERS.map((s,i)=>({x:s.x,z:s.z,on:0,ang:rnd(0,TAU),i,wet:0}));
}
function planSprinklers(){
  // which sprinklers turn on during this play, and when
  const d=st.diff;
  const n=Math.random()<0.35+d*0.4?2:1;
  const idx=[...SPRINKLERS.keys()].sort(()=>Math.random()-0.5).slice(0,n);
  st.sprPlan=idx.map((i,k)=>({i,at:rnd(1.2,2.6)+k*rnd(1.0,2.2)-d*0.6,dur:rnd(3.5,5.5)}));
  if(st.mode2==='season'&&st.match===0&&st.inning===1&&st.half==='kick'&&st.order.you===0){st.sprPlan=[{i:0,at:2.2,dur:4.5}]}
}

function startMatch(i,mode2){
  st.mode='play';st.mode2=mode2||'season';st.paused=false;st.result=null;
  st.match=i;const M=MATCHES[i];
  st.diff=st.mode2==='endless'?clamp(0.1+st.endless.round*0.08,0,1):M.diff;
  st.innings=3;
  st.inning=1;st.half='kick';st.outs=0;st.strikes=0;st.score=[0,0];
  st.meter={kick:0,field:0};st.superArmed=false;st.order={you:0,cpu:0};
  st.coinsEarned=0;st.dblUsed=false;st.contUsed=false;
  st.stats={kicks:0,hits:0,hr:0,runs:0,outs:0,catches:0,slips:0,superKicks:0,freezes:0};
  st.freezeT=0;
  makeFielders();resetSprinklers();
  UI.hideAll();HUD.show(true);Snd.music('play');
  beginHalf(true);
}

function beginHalf(first){
  st.outs=0;st.strikes=0;st.onBase=[null,null,null,null];
  banner(st.half==='kick'?'YOUR KICK!':'YOUR FIELD!',(st.inning>st.innings?'EXTRA ':'')+'INNING '+st.inning+(st.half==='kick'?'  ·  Kick and run the bases':'  ·  Catch, throw and tag them out'),st.half==='kick'?'#ffd23c':'#7cc4ff',FAST?0.5:2.0);
  Snd.play('whistle',0.6);
  nextBatter(FAST?0.6:2.1);
}

function nextBatter(delay){
  st.phase='between';st.phaseT=-(delay||0.8);
  st.strikes=0;st.runners=[];st.superArmed=false;
  st.ball={x:PITCH.x,y:0.55,z:PITCH.z,vx:0,vy:0,vz:0,state:'held',holder:-1,rot:0,bounces:0,trail:[]};
  for(const f of st.fielders){f.x=f.hx;f.z=f.hz;f.pose='idle';f.hasBall=false;f.slip=0}
  st.fielders[0].hasBall=true;st.ball.holder=0;
  const team=kickTeam();
  if(!st.keepBases){}
  st.kicker={x:-2.3,z:-0.6,pose:'ready',poseT:0,team,skin:(st.order[team===0?'you':'cpu'])%6,num:3+(st.order[team===0?'you':'cpu']*7)%40,kickT:0,face:1,run:0};
  st.aim=0;st.ctrl=-1;st.playT=0;
  for(const s of st.spr){s.on=0;s.wet=Math.max(0,s.wet-0.5)}
  Snd.stopLoops();
}

function startPitch(){
  st.phase='pitch';st.phaseT=0;
  const b=st.ball;b.state='roll';b.holder=-1;
  const sp=(9.5+st.diff*3.5)*rnd(0.94,1.06);
  b.x=PITCH.x;b.z=PITCH.z-1;b.y=0.55;
  b.vx=(0-b.x)/((b.z-0.3)/sp)*0 + rnd(-0.25,0.25);b.vz=-sp;b.vy=0;
  st.fielders[0].pose='roll';st.fielders[0].poseT=0.6;
  Snd.play('roll',0.35,1.1);
}

/* ---------- kicking ---------- */
function kickTiming(){
  // returns the timing offset in seconds (negative = early)
  const b=st.ball;const sp=-b.vz||1;return (b.z-0.6)/sp*-1*0 + (0.6-b.z)/sp;
}
function doKick(){
  if(st.mode!=='play'||st.paused)return;
  if(st.half!=='kick'){doThrow();return}
  if(st.phase!=='pitch')return;
  const b=st.ball;
  const t=(b.z-0.6)/Math.max(1,-b.vz);   // seconds until the ball reaches the plate
  const at=Math.abs(t);
  let q;
  if(t>0.42||t<-0.2){ // whiff
    st.kicker.pose='kick';st.kicker.kickT=0.35;Snd.play('miss',0.6);strike('MISS');return}
  if(at<0.075)q='perfect';else if(at<0.17)q='good';else q='weak';
  const late=t<0;
  launchKick(q,late);
}
function strike(label){
  st.strikes++;
  floatText(label||'STRIKE',0,3,1,'#ffd23c',1.1);
  if(st.strikes>=3){Snd.play('whistle',0.6);st.strikeoutPlay=true;recordOut('STRIKEOUT');}
  else{st.phase='strike';st.phaseT=0;st.ball.state='dead'}
}
function launchKick(q,late){
  const b=st.ball,k=st.kicker;
  k.pose='kick';k.kickT=0.4;
  const sup=st.superArmed;st.superArmed=false;
  let power={perfect:1,good:0.8,weak:0.52}[q];
  power*=kickMul();
  if(sup)power*=1.38;
  const ang=(st.aim*38+(late?10:-4)+rnd(-3,3))*Math.PI/180;   // direction: 0 = straight to center
  let elev=q==='perfect'?rnd(0.22,0.5):q==='good'?rnd(0.12,0.62):rnd(0.04,0.3);
  if(late&&q!=='weak')elev+=0.15;
  if(sup)elev=rnd(0.5,0.65);
  const speed=(16+22*power);
  const horiz=Math.cos(elev)*speed;
  b.vx=Math.sin(ang)*horiz;b.vz=Math.cos(ang)*horiz;b.vy=Math.sin(elev)*speed;
  b.state='fly';b.bounces=0;b.y=0.6;b.trail=[];b.caught=false;b.hitFence=false;
  st.phase='play';st.playT=0;st.phaseT=0;
  st.stats.kicks++;save.kicks++;
  if(q==='perfect')save.perfectKicks++;
  Snd.play('kick',sup?1:0.9,sup?0.8:1);
  if(sup){Snd.play('power',0.8);st.stats.superKicks++;save.superKicks++;banner('SUPER KICK!','',  '#ff9f1c',1.0);vib(60)}
  else if(q==='perfect'){floatText('PERFECT KICK!',b.x,4,b.z+2,'#ffd23c',1.1);vib(30)}
  else if(q==='good')floatText('GOOD KICK',b.x,4,b.z+2,'#fff',0.9);
  else floatText('WEAK KICK',b.x,3,b.z+2,'#e2e8f0',0.85);
  st.meter.kick=clamp(st.meter.kick+(q==='perfect'?0.2:0.12)*chargeMul(),0,1);
  planSprinklers();
  startRunners(power,sup);
  pickChaser();
}

/* ---------- runners ---------- */
function startRunners(power,sup){
  const team=kickTeam();
  const k=st.kicker;
  const r={x:k.x,z:k.z,base:0,prog:0,target:1,state:'run',team,skin:k.skin,num:k.num,pose:'run',slip:0,frozen:0,speed:0,isBatter:true,startBase:0,decided:false,hold:false,out:false,scored:false,run:0,face:1};
  const prev=st.onBase||[null,null,null,null];
  const list=[r];
  for(let b=1;b<=3;b++){const o=prev[b];if(o){list.push(Object.assign({},o,{base:b,prog:0,target:b+1,state:'run',slip:0,frozen:0,isBatter:false,startBase:b,run:0,decided:false,hold:false,out:false,scored:false}))}}
  st.runners=list;
  // how far the kick is likely to go decides default ambition
  st.kickPower=power;st.kickSuper=sup;
  k.hidden=true;
}
function runnerSpeed(r){
  let s=7.4;
  if(r.team===0)s*=speedMul();else s*=1+st.diff*0.12;
  if(r.slip>0)s*=0.28;
  if(r.frozen>0)s*=0;
  return s}
function basePos(i){return BASES[i%4]}
function runnerPos(r){
  const a=basePos(r.base),b=basePos(r.base+1);
  return {x:lerp(a.x,b.x,r.prog),z:lerp(a.z,b.z,r.prog)}}

function updateRunners(dt){
  for(const r of st.runners){
    if(r.out||r.scored)continue;
    if(r.frozen>0){r.frozen-=dt;r.pose='frozen';continue}
    if(r.slip>0){r.slip-=dt;r.pose='slip';if(r.slip<=0)r.pose='run';}
    if(r.state==='run'){
      const a=basePos(r.base),b=basePos(r.base+1);const L=Math.hypot(b.x-a.x,b.z-a.z);
      r.prog+=runnerSpeed(r)*dt/L;r.run+=dt*10;
      r.face=(b.x-a.x)>=0?1:-1;
      checkSlip(r);
      if(r.prog>=1){
        r.prog=0;r.base=r.base+1;
        if(r.base>=4){scoreRun(r);continue}
        Snd.play('squeak',0.25,1.2);
        decideNext(r);
      }
    } else if(r.state==='lead'){
      // standing on base, maybe take a lead
    } else if(r.state==='back'){
      const a=basePos(r.base),b=basePos(r.base+1);const L=Math.hypot(b.x-a.x,b.z-a.z);
      r.prog-=runnerSpeed(r)*1.1*dt/L;r.run+=dt*10;
      if(r.prog<=0){r.prog=0;r.state='lead';r.pose='idle'}
    }
    const p=runnerPos(r);r.x=p.x;r.z=p.z;
  }
}
function decideNext(r){
  // reached a base. Default: stop, unless the ball is deep / not yet held and nobody is forcing.
  r.state='lead';r.pose='idle';
  const b=st.ball;
  const held=b.state==='held';
  let go=false;
  if(!held&&b.state!=='dead'){
    const deep=Math.hypot(b.x,b.z)>40;
    go=deep||st.kickSuper||Math.random()<0.25+st.kickPower*0.3;
  }
  if(r.team===0){
    if(st.runCmd==='go')go=true; if(st.runCmd==='hold')go=false;
  } else {
    if(held)go=false;
  }
  if(go&&r.base<4){r.state='run';r.pose='run';r.target=r.base+1}
  checkForceCrowding();
}
function checkForceCrowding(){
  // two runners on the same base: the trailing one goes back
  const on=st.runners.filter(r=>!r.out&&!r.scored&&r.state!=='run'&&r.state!=='back');
  for(const r of on){for(const o of on){if(o!==r&&o.base===r.base&&r.isBatter===false&&o.isBatter){}}}
}
function sendRunners(){
  if(st.half!=='kick'||st.phase!=='play')return;
  st.runCmd='go';let n=0;
  for(const r of st.runners){if(r.out||r.scored)continue;if(r.state==='lead'||r.state==='back'){r.state='run';r.pose='run';n++}}
  if(n)Snd.play('squeak',0.4,1.3);
}
function holdRunners(){
  if(st.half!=='kick'||st.phase!=='play')return;
  st.runCmd='hold';
  for(const r of st.runners){if(r.out||r.scored)continue;
    if(r.state==='run'&&r.prog<0.5&&r.base>=1){r.state='back'}
    else if(r.state==='run'&&r.prog<0.5&&r.base===0){}
  }
}
function scoreRun(r){
  r.scored=true;r.state='done';
  st.score[r.team]++;
  if(r.team===0){st.stats.runs++;save.runsFor++}else save.runsAgainst++;
  const hr=r.isBatter&&!r.touchedBase;
  floatText(r.team===0?'RUN!':'CPU RUN',0,3,2,r.team===0?'#ffd23c':'#ff8a8a',1.2);
  Snd.play('sting',0.7);Snd.play(r.team===0?'cheer':'groan',0.5);
  if(r.team===0)st.meter.kick=clamp(st.meter.kick+0.15*chargeMul(),0,1);
  vib(40);
}

/* ---------- sprinklers ---------- */
function updateSprinklers(dt){
  if(st.phase==='play'){
    for(const p of st.sprPlan){if(!p.done&&st.playT>=p.at){p.done=true;const s=st.spr[p.i];s.on=p.dur;s.wet=1;
      floatText('SPRINKLERS ON!',s.x,3,s.z,'#7dd3fc',0.9);Snd.play('sprinkler',0.7)}}
  }
  let any=false;
  for(const s of st.spr){if(s.on>0){s.on-=dt;s.ang+=dt*2.6;any=true;if(Math.random()<dt*20){const a=s.ang+rnd(-0.3,0.3);const rr=rnd(2,SPRAY_R);waterBurst(s.x+Math.cos(a)*rr,s.z+Math.sin(a)*rr,1)}if(s.on<=0){s.on=0}}
    else s.wet=Math.max(0,s.wet-dt*0.15)}
  if(any&&st.mode==='play'&&!st.paused)Snd.loop('sprinkler',0.35);else Snd.unloop('sprinkler');
}
function inSpray(x,z){for(const s of st.spr){if(s.on>0&&Math.hypot(x-s.x,z-s.z)<SPRAY_R)return s}return null}
function checkSlip(r){
  if(r.slip>0||r.state!=='run')return;
  const s=inSpray(r.x,r.z);if(!s)return;
  if(r.slipCool>0)return;
  const chance=r.team===0?0.85*gripMul():0.85;
  r.slipCool=1.6;
  if(Math.random()<chance){r.slip=0.95;Snd.play('slip',0.8);waterBurst(r.x,r.z,10);
    floatText('SLIP!',r.x,4,r.z,'#7dd3fc',1);st.stats.slips++;save.slips++}
}

/* ======================= ball ======================= */
const BR=0.55;
function stepBall(dt){
  const b=st.ball;
  if(b.state==='fly'||b.state==='thrown'){
    b.vy-=G*dt;
    b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;
    b.rot+=dt*8;
    if(b.y<=BR&&b.vy<0){
      b.y=BR;
      if(b.state==='thrown'){b.state='ground';b.vx*=0.5;b.vz*=0.5;b.vy=0}
      else{
        b.bounces++;
        Snd.play('bounce',clamp(Math.abs(b.vy)/14,0.15,0.7),rnd(0.9,1.1));
        b.vy=-b.vy*0.42;b.vx*=0.72;b.vz*=0.72;
        if(b.vy<2.2){b.vy=0;b.state='ground'}
      }
    }
    // fence
    const fd=Math.hypot(b.x,b.z-6);
    if(b.state==='fly'&&b.z>10&&fd>FENCE_Z&&!b.hitFence){
      if(b.y<7){b.hitFence=true;const nx=b.x/fd,nz=(b.z-6)/fd;const d=b.vx*nx+b.vz*nz;b.vx-=1.6*d*nx;b.vz-=1.6*d*nz;b.vx*=0.6;b.vz*=0.6;Snd.play('furniture',0.5,1.3);floatText('OFF THE FENCE!',b.x,b.y+2,b.z,'#fff',0.9)}
      else {b.overFence=true}
    }
    if(b.state==='thrown'&&b.y<=BR+0.01&&b.vy===0)b.state='ground';
  } else if(b.state==='ground'){
    b.x+=b.vx*dt;b.z+=b.vz*dt;b.rot+=dt*4;
    const f=Math.pow(0.25,dt);b.vx*=f;b.vz*=f;
    b.y=BR;
    const wet=inSpray(b.x,b.z);if(wet){b.vx*=Math.pow(0.6,dt);b.vz*=Math.pow(0.6,dt)}
    if(Math.hypot(b.vx,b.vz)<0.4){b.vx=0;b.vz=0;b.state='still'}
    const fd=Math.hypot(b.x,b.z-6);
    if(b.z>10&&fd>FENCE_Z){const nx=b.x/fd,nz=(b.z-6)/fd;b.x=nx*(FENCE_Z-0.3);b.z=6+nz*(FENCE_Z-0.3);b.vx*=-0.4;b.vz*=-0.4}
  } else if(b.state==='roll'){
    b.x+=b.vx*dt;b.z+=b.vz*dt;b.rot+=dt*10;
    b.y=BR;
  } else if(b.state==='held'){
    const f=st.fielders[b.holder];
    if(f){b.x=f.x+0.9*f.face;b.z=f.z-0.4;b.y=3.6}
  }
  if(b.state==='fly'||b.state==='ground'){b.trail.push({x:b.x,y:b.y,z:b.z});if(b.trail.length>14)b.trail.shift()}
}

/* ======================= fielding ======================= */
function pickChaser(){
  // choose the fielder best placed to reach the ball
  const b=st.ball;
  let best=-1,bd=1e9;
  st.fielders.forEach((f,i)=>{if(i===1)return;const d=Math.hypot(f.x-b.x,f.z-b.z)+(f.z<b.z-4?3:0);if(d<bd){bd=d;best=i}});
  st.chaser=best;st.ctrl=best;
}
function fielderSpeed(f,team){
  let s=7.6;
  if(team===0)s*=speedMul();else s*=0.92+st.diff*0.22;
  if(f.slip>0)s*=0.3;
  return s}
function moveToward(f,tx,tz,sp,dt){
  const dx=tx-f.x,dz=tz-f.z,d=Math.hypot(dx,dz);
  if(d<0.05){f.moving=false;return true}
  const step=Math.min(d,sp*dt);
  f.x+=dx/d*step;f.z+=dz/d*step;f.moving=true;f.run+=dt*11;
  if(Math.abs(dx)>0.2)f.face=dx>0?1:-1;
  return d-step<0.1}
function predictBall(){
  // where the ball will be in ~0.6s, or where it stops
  const b=st.ball;
  if(b.state==='fly'){let x=b.x,y=b.y,z=b.z,vy=b.vy,vx=b.vx,vz=b.vz;for(let i=0;i<90;i++){vy-=G/60;x+=vx/60;y+=vy/60;z+=vz/60;if(y<=BR)break}return {x,z}}
  return {x:b.x+b.vx*0.5,z:b.z+b.vz*0.5}}

function updateFielders(dt){
  const b=st.ball;
  const team=fieldTeam();
  const playerFields=team===0;
  if(st.phase!=='play'){
    for(const f of st.fielders){f.moving=false;if(f.poseT>0){f.poseT-=dt;if(f.poseT<=0)f.pose='idle'}}
    return}
  // slip timers
  for(const f of st.fielders){
    if(f.slip>0)f.slip-=dt;
    if(f.slipCool>0)f.slipCool-=dt;
    if(f.moving&&f.slip<=0&&!(f.slipCool>0)&&inSpray(f.x,f.z)&&Math.random()<dt*0.9){f.slip=0.8;f.slipCool=2;Snd.play('slip',0.5);waterBurst(f.x,f.z,6)}
    if(f.poseT>0){f.poseT-=dt;if(f.poseT<=0&&f.pose!=='idle')f.pose='idle'}
  }
  const ballLive=b.state==='fly'||b.state==='ground'||b.state==='still';
  // player control
  if(playerFields&&st.ctrl>=0&&b.state!=='thrown'){
    const f=st.fielders[st.ctrl];
    const jx=IN.mx,jz=-IN.my;
    if(Math.hypot(jx,jz)>0.15&&f.slip<=0){
      const sp=fielderSpeed(f,team);
      f.x+=jx*sp*dt;f.z+=jz*sp*dt;f.moving=true;f.run+=dt*11;if(Math.abs(jx)>0.2)f.face=jx>0?1:-1;
      st.manualT=0.6;
    }
    f.x=clamp(f.x,-48,48);f.z=clamp(f.z,-8,FENCE_Z+4);
  }
  if(st.manualT>0)st.manualT-=dt;
  // CPU movement for fielders
  if(ballLive){
    const p=predictBall();
    // re-pick chaser if another is much closer (CPU) or for the helper
    let best=st.chaser,bd=1e9;
    st.fielders.forEach((f,i)=>{if(i===1&&Math.hypot(p.x,p.z)>9)return;const d=Math.hypot(f.x-p.x,f.z-p.z);if(d<bd){bd=d;best=i}});
    if(!playerFields)st.chaser=best;
    if(playerFields&&!(st.manualT>0)){st.chaser=best;st.ctrl=best;const f=st.fielders[best];moveToward(f,p.x,p.z,fielderSpeed(f,team)*0.92,dt)}
    else if(!(st.manualT>0)&&best!==st.chaser&&bd<Math.hypot(st.fielders[st.chaser].x-p.x,st.fielders[st.chaser].z-p.z)-4){st.chaser=best;st.ctrl=best}
    st.fielders.forEach((f,i)=>{
      if(playerFields&&i===st.ctrl)return;
      if(i===st.chaser||(!playerFields&&i===best)){
        moveToward(f,p.x,p.z,fielderSpeed(f,team),dt);
      } else {
        // cover: infielders move toward their base, outfielders hold
        moveToward(f,f.hx,f.hz,fielderSpeed(f,team)*0.6,dt);
      }
    });
    // catching / pickup
    for(const f of st.fielders){
      const d=Math.hypot(f.x-b.x,f.z-b.z);
      const reach=playerFields&&team===0?2.3:2.0+st.diff*0.2;
      if(b.state==='fly'&&d<reach*0.8&&b.y<6.5&&b.vy<1&&b.bounces===0&&st.playT>0.35){
        const hs=Math.hypot(b.vx,b.vz);
        if((hs>20&&b.y<3.6&&Math.random()<0.6)||Math.random()<0.22){/* liner gets past */}
        else {catchBall(f,true);break}}
      if((b.state==='ground'||b.state==='still')&&d<reach*0.85){catchBall(f,false);break}
      if(b.state==='fly'&&b.bounces>0&&d<reach&&b.y<6){catchBall(f,false);break}
    }
  } else if(b.state==='thrown'){
    // receiver waits at base
  } else if(b.state==='held'&&b.holder>=0){
    const f=st.fielders[b.holder];
    // CPU decides to throw
    if(!playerFields||st.autoThrowT!=null){
      st.holdT=(st.holdT||0)+dt;
      const wait=playerFields?1.6:0.55-st.diff*0.15;
      if(st.holdT>wait){st.holdT=0;cpuThrow()}
    }
    // allow the holder to be moved by the player
    if(playerFields){
      const jx=IN.mx,jz=-IN.my;
      if(Math.hypot(jx,jz)>0.15){f.x+=jx*6*dt;f.z+=jz*6*dt;f.moving=true;f.run+=dt*9}
    }
  }
  // thrown ball arrival
  if(b.state==='thrown'){
    st.throwT+=dt;
    const tgt=b.throwTarget;
    if(st.throwT>=b.throwDur){
      b.x=tgt.x;b.z=tgt.z;b.y=3;
      arriveThrow(tgt);
    }
  }
  // tag: a fielder holding the ball touches a runner off base
  if(b.state==='held'&&b.holder>=0){
    const f=st.fielders[b.holder];
    for(const r of st.runners){
      if(r.out||r.scored)continue;
      const off=r.state==='run'||r.state==='back'||(r.state==='lead'&&false);
      if((r.state==='run'||r.state==='back')&&Math.hypot(f.x-r.x,f.z-r.z)<1.8){tagOut(r,f);break}
    }
  }
}
function catchBall(f,fly){
  const b=st.ball;
  b.state='held';b.holder=f.i;b.vx=b.vy=b.vz=0;f.pose='catch';f.poseT=0.4;f.hasBall=true;
  Snd.play('catch',0.8);
  st.holdT=0;st.ctrl=f.i;
  if(fly){
    st.stats.catches+=fieldTeam()===0?1:0;if(fieldTeam()===0)save.catches++;
    floatText('CAUGHT!',f.x,6,f.z,'#ffd23c',1.1);
    // batter is out; runners go back to their bases
    const bat=st.runners.find(r=>r.isBatter);
    if(bat&&!bat.scored){bat.out=true;bat.state='out'}
    for(const r of st.runners){if(!r.out&&!r.scored){r.state='lead';r.prog=0;r.base=r.startBase}}
    recordOut('FLY OUT',true);
    return}
  floatText(fieldTeam()===0?'GOT IT!':'',f.x,6,f.z,'#fff',0.8);
  if(fieldTeam()===0)st.meter.field=clamp(st.meter.field+0.08*chargeMul(),0,1);
}
function leadRunner(){
  let best=null;
  for(const r of st.runners){if(r.out||r.scored)continue;if(!best||r.base+r.prog>best.base+best.prog)best=r}
  return best}
function baseTargetFor(r){
  if(!r)return 1;
  if(r.state==='run')return (r.base+1)%4;
  if(r.state==='back')return r.base%4;
  return (r.base+1)%4}
function throwToBase(bi){
  const b=st.ball;if(b.state!=='held')return;
  const f=st.fielders[b.holder];
  const bp=BASES[bi];
  // receiver: closest fielder to that base other than thrower
  let rec=-1,rd=1e9;st.fielders.forEach((o,i)=>{if(i===f.i)return;const d=Math.hypot(o.x-bp.x,o.z-bp.z);if(d<rd){rd=d;rec=i}});
  const d=Math.hypot(bp.x-f.x,bp.z-f.z);
  const sp=fieldTeam()===0?34:28+st.diff*8;
  b.state='thrown';b.holder=-1;f.hasBall=false;f.pose='throw';f.poseT=0.4;
  b.throwFrom={x:f.x,z:f.z};b.throwTarget={x:bp.x,z:bp.z,base:bi,rec};
  b.throwDur=Math.max(0.25,d/sp);st.throwT=0;
  b.vx=(bp.x-f.x)/b.throwDur;b.vz=(bp.z-f.z)/b.throwDur;b.vy=(3-b.y)/b.throwDur+0.5*G*b.throwDur;b.y=3.6;
  b.thrownBy=f.i;
  Snd.play('throw',0.7);
}
function doThrow(){
  if(st.mode!=='play'||st.paused||st.half!=='field'||st.phase!=='play')return;
  if(st.ball.state!=='held')return;
  throwToBase(st.throwTo%4);
}
function arriveThrow(tgt){
  const b=st.ball;
  const rec=st.fielders[tgt.rec];
  const bp=BASES[tgt.base];
  const covered=rec&&Math.hypot(rec.x-bp.x,rec.z-bp.z)<5.5;
  if(rec){rec.x=lerp(rec.x,bp.x,0.6);rec.z=lerp(rec.z,bp.z,0.6)}
  b.state='held';b.holder=tgt.rec;if(rec){rec.pose='catch';rec.poseT=0.3}
  Snd.play('catch',0.6,1.1);
  st.holdT=0;
  // force / arrival check: a runner heading to this base who has not arrived yet is out if the base is covered
  let outs=0;
  if(covered){
    for(const r of st.runners){
      if(r.out||r.scored)continue;
      const heading=(r.state==='run'&&(r.base+1)%4===tgt.base)||(tgt.base===0&&r.state==='run'&&r.base===3);
      if(heading){
        // forced? runner from previous base is occupied or it's the batter going to first
        const forced=isForced(r);
        if(forced||r.slip>0||Math.random()<0.5){r.out=true;r.state='out';outs++;}
      }
    }
  }
  if(outs){for(let i=0;i<outs;i++)recordOut('OUT AT '+['HOME','FIRST','SECOND','THIRD'][tgt.base],true);Snd.play(fieldTeam()===0?'cheer':'ooh',0.5)}
  else floatText('SAFE',bp.x,4,bp.z,'#fff',0.9);
  st.throwsThisPlay=(st.throwsThisPlay||0)+1;
}
function isForced(r){
  if(r.isBatter)return true;
  // forced if every base behind is occupied by runners who are running
  let need=r.base;
  for(let b=r.base-1;b>=0;b--){const behind=st.runners.find(o=>o!==r&&!o.out&&!o.scored&&(o.base===b||(o.base===b-1+1&&false)));if(!behind&&b>0)return false;if(b===0&&!behind)return r.base===1?true:false}
  return true}
function tagOut(r,f){
  r.out=true;r.state='out';
  f.pose='catch';f.poseT=0.3;
  Snd.play('catch',0.7,0.9);
  recordOut('TAG OUT',true);
}
function cpuThrow(){
  const b=st.ball;if(b.state!=='held')return;
  const r=leadRunner();
  if(!r){endPlay();return}
  let bi=baseTargetFor(r);
  // if the lead runner is standing safely on a base, and nobody is running, end play
  const anyRunning=st.runners.some(o=>!o.out&&!o.scored&&(o.state==='run'||o.state==='back'));
  if(!anyRunning){
    // maybe throw to a base where a runner is leading off? just end
    endPlay();return}
  if((st.throwsThisPlay||0)>=3){endPlay();return}
  throwToBase(bi);
}

/* ======================= outs, play end, innings ======================= */
function recordOut(label,inPlay){
  st.outs++;
  if(fieldTeam()===0){st.stats.outs++;save.outs++;st.meter.field=clamp(st.meter.field+0.22*chargeMul(),0,1)}
  banner(label,'',  '#fff',0.9);
  Snd.play('whistle',0.5,1.1);
  st.phase='dead';st.phaseT=0;st.deadOuts=true;
  Snd.stopLoops();
}
function endPlay(){
  if(st.phase!=='play')return;
  st.phase='dead';st.phaseT=0;st.deadOuts=false;
  Snd.stopLoops();
}
function settleRunners(){
  if(st.strikeoutPlay){st.strikeoutPlay=false;return}
  const occ=[null,null,null,null];
  const live=st.runners.filter(r=>!r.out&&!r.scored);
  // runners who are moving keep going to the base they are headed for if it is safe
  for(const r of live){r.fin=(r.state==='run')?r.base+1:(r.state==='back'?r.base:r.base)}
  // resolve from the lead runner backwards
  live.sort((a,b)=>(b.base+b.prog)-(a.base+a.prog));
  for(const r of live){
    let b=r.fin;
    if(b>=4){scoreRun(r);continue}
    while(b>=1&&occ[b])b--;
    if(b>=1){occ[b]={team:r.team,skin:r.skin,num:r.num,run:0}}
    else if(r.isBatter){}
  }
  st.onBase=occ;
}
function afterDead(){
  if(st.deadOuts||st.phase==='dead')settleRunners();
  st.throwsThisPlay=0;st.runCmd=null;
  if(st.outs>=3){endHalf();return}
  nextBatter(0.7);
}
function endHalf(){
  Snd.play('whistlelong',0.6);
  const wasKick=st.half==='kick';
  // mercy? no
  if(wasKick){
    st.half='field';st.onBase=[null,null,null,null];
    // walk-off? not needed
    beginHalf();
  } else {
    // inning over
    if(st.inning>=st.innings&&st.score[0]!==st.score[1]){finishMatch();return}
    if(st.inning>=st.innings+2){finishMatch();return}
    st.inning++;st.half='kick';st.onBase=[null,null,null,null];
    if(st.inning>st.innings)banner('EXTRA INNING!','','#ffd23c',1.5);
    beginHalf();
  }
  // interstitial between innings sometimes
}

function finishMatch(){
  st.mode='result';st.phase='done';HUD.show(false);Snd.stopLoops();st.floats=[];st.banner=null;st.parts=[];
  const you=st.score[0],cpu=st.score[1];
  const won=you>cpu;
  save.games++;save.played++;
  if(won)save.wins++;else save.losses++;
  save.bestGameRuns=Math.max(save.bestGameRuns,you);
  let stars=0;
  if(won){stars=1;if(you-cpu>=3)stars=2;if(you-cpu>=5||cpu===0)stars=3}
  let coins=Math.round((20+you*8+(won?60:10)+stars*15));
  const res={won,stars,you,cpu,newBest:false,unlocked:-1,gearUnlocked:[]};
  if(st.mode2==='season'){
    if(won){
      save.stars[st.match]=Math.max(save.stars[st.match],stars);
      if(st.match+1<NM&&save.unlocked<st.match+2){save.unlocked=st.match+2;res.unlocked=st.match+1}
      if(st.match===NM-1&&!save.seasonDone){save.seasonDone=1;coins+=300}
      save.seasonWins=Math.max(save.seasonWins,save.stars.filter(s=>s>0).length);
    }
  } else {
    // endless: score = rounds won
    if(won){st.endless.round++;st.endless.score=st.endless.round;res.endlessWin=true}
    else{res.endlessOver=true;if(st.endless.round>save.endlessBest){save.endlessBest=st.endless.round;res.newBest=true}save.endlessRuns++}
  }
  if(totalStars()>=12&&!save.outfits.includes(1)){save.outfits.push(1);res.gearUnlocked.push('SPRINKLER TEAL OUTFIT')}
  st.coinsEarned=coins;save.coins+=coins;
  st.result=res;persist();
  Snd.play(won?'cheerbig':'buzzer',0.7);
  UI.result();
}
function totalStars(){return save.stars.reduce((a,b)=>a+b,0)}

/* ======================= CPU kicking ======================= */
function cpuKick(){
  const b=st.ball;
  const q=Math.random()<0.25+st.diff*0.3?'perfect':Math.random()<0.75?'good':'weak';
  const k=st.kicker;k.pose='kick';k.kickT=0.4;
  let power={perfect:1,good:0.8,weak:0.55}[q]*(0.92+st.diff*0.12);
  const ang=rnd(-36,36)*Math.PI/180;
  const elev=q==='weak'?rnd(0.04,0.3):rnd(0.12,0.6);
  const speed=16+22*power;
  const horiz=Math.cos(elev)*speed;
  b.vx=Math.sin(ang)*horiz;b.vz=Math.cos(ang)*horiz;b.vy=Math.sin(elev)*speed;
  b.state='fly';b.bounces=0;b.y=0.6;b.trail=[];b.overFence=false;b.hitFence=false;
  st.phase='play';st.playT=0;st.phaseT=0;
  Snd.play('kick',0.85,rnd(0.95,1.05));
  planSprinklers();
  startRunners(power,false);
  pickChaser();
  st.manualT=0;
}

/* ======================= power-ups ======================= */
function usePower(){
  if(st.mode!=='play'||st.paused)return;
  if(st.half==='kick'){
    if(st.phase!=='pitch'&&st.phase!=='between')return;
    if(st.meter.kick<1||st.superArmed)return;
    st.meter.kick=0;st.superArmed=true;Snd.play('power',0.8);floatText('SUPER KICK READY!',st.kicker.x,7,st.kicker.z,'#ff9f1c',1);
  } else {
    if(st.phase!=='play'||st.meter.field<1)return;
    st.meter.field=0;st.freezeT=2.6;st.stats.freezes++;save.freezes++;
    for(const r of st.runners){if(!r.out&&!r.scored)r.frozen=2.6}
    Snd.play('freeze',0.9);banner('FREEZE TAG!','Runners frozen','#7dd3fc',1.1);vib(60);
  }
}

/* ======================= main update ======================= */
function updatePlay(dt){
  st.phaseT+=dt;
  updateSprinklers(dt);
  const b=st.ball;
  switch(st.phase){
    case 'between':
      if(st.phaseT>=0){startPitch()}
      break;
    case 'pitch':{
      stepBall(dt);
      if(st.half==='field'){
        // CPU kicker swings when the ball is at the plate (sometimes misses)
        const t=(b.z-0.6)/Math.max(1,-b.vz);
        if(st.cpuSwingAt==null){st.cpuSwingAt=rnd(-0.05,0.08)+(Math.random()<0.12-st.diff*0.08?0.6:0)}
        if(t<=st.cpuSwingAt){st.cpuSwingAt=null;
          if(st.kicker.pose!=='kick'||true){
            if(Math.random()<0.08){st.kicker.pose='kick';st.kicker.kickT=0.35;Snd.play('miss',0.5);cpuStrike()}
            else cpuKick()}
        }
      }
      if(st.phase==='pitch'&&b.z<-3.5){
        // passed the plate: strike if nobody kicked
        if(st.half==='kick')strike('STRIKE');else cpuStrike();
      }
      break}
    case 'strike':
      if(st.phaseT>0.9){ // re-pitch to same batter
        st.phase='between';st.phaseT=-0.3;
        b.state='held';b.holder=0;st.fielders[0].hasBall=true;
      }
      break;
    case 'play':{
      st.playT+=dt;
      stepBall(dt);
      for(const r of st.runners){if(r.slipCool>0)r.slipCool-=dt}
      updateRunners(dt);
      updateFielders(dt);
      // home run over fence
      if(b.overFence&&!b.hrDone){b.hrDone=true;homerun()}
      // auto end: ball held and no runner moving for a moment
      if((b.state==='held'||b.state==='still')&&st.phase==='play'){
        const moving=st.runners.some(r=>!r.out&&!r.scored&&(r.state==='run'||r.state==='back'));
        if(!moving){st.stillT=(st.stillT||0)+dt;if(st.stillT>(b.state==='still'?2.2:1.1)){st.stillT=0;endPlay()}}else st.stillT=0;
      }
      if(b.state==='still'&&st.phase==='play'){
        let bi=-1,bd=1e9;st.fielders.forEach((f,i)=>{if(i===1)return;const d=Math.hypot(f.x-b.x,f.z-b.z);if(d<bd){bd=d;bi=i}});
        if(bi>=0&&bd>1.5)moveToward(st.fielders[bi],b.x,b.z,fielderSpeed(st.fielders[bi],fieldTeam()),dt);
      }
      if(st.playT>22)endPlay();
      // choose default throw target for the player
      const lr=leadRunner();if(lr)st.throwTo=baseTargetFor(lr);
      break}
    case 'dead':
      stepBall(dt);
      updateRunners(dt);
      if(st.phaseT>(FAST?0.3:1.3))afterDead();
      break;
    case 'homer':
      if(st.phaseT>(FAST?0.4:2.0))afterDead();
      break;
  }
  if(st.kicker){if(st.kicker.kickT>0){st.kicker.kickT-=dt;if(st.kicker.kickT<=0&&st.kicker.pose==='kick')st.kicker.pose='ready'}}
}
function cpuStrike(){
  st.strikes++;
  floatText('STRIKE',0,3,1,'#ffd23c',1.1);
  if(st.strikes>=3){st.strikeoutPlay=true;recordOut('STRIKEOUT')}
  else{st.phase='strike';st.phaseT=0;st.ball.state='dead'}
}
function homerun(){
  const b=st.ball;
  banner('HOME RUN!','Over the fence','#ffd23c',1.6);
  Snd.play('cheerbig',0.8);Snd.play('sting',0.6);
  // everyone scores
  for(const r of st.runners){if(!r.out&&!r.scored){r.scored=true;r.state='done';st.score[r.team]++;if(r.team===0){st.stats.runs++;save.runsFor++}else save.runsAgainst++}}
  const bat=st.runners.find(r=>r.isBatter);
  if(kickTeam()===0){st.stats.hr++;save.homeruns++;st.meter.kick=clamp(st.meter.kick+0.3*chargeMul(),0,1)}
  st.phase='homer';st.phaseT=0;st.deadOuts=false;
  b.state='dead';
  Snd.stopLoops();
}

/* ======================= view / projection ======================= */
const V={w:0,h:0,dpr:1,fx:0,fw:0,s:1,horizon:0,zc:30,yc:26,phone:true};
function resize(){
  const w=window.innerWidth,h=window.innerHeight;V.w=w;V.h=h;
  V.dpr=Math.min(2,window.devicePixelRatio||1);
  cv.width=Math.round(w*V.dpr);cv.height=Math.round(h*V.dpr);
  V.phone=(w/h)<1.15;
  V.fw=V.phone?w:Math.min(w,h*0.8);
  V.fx=(w-V.fw)/2;
  document.documentElement.style.setProperty('--fx',V.fx+'px');
  document.documentElement.style.setProperty('--rx',(w-V.fx-V.fw)+'px');
  for(const el of document.querySelectorAll('.side'))el.style.display=(!V.phone&&V.fx>150)?'flex':'none';
  // fit the diamond: near edge at bottom area, fence near top
  V.zc=34;
  const topY=h*(V.phone?0.15:0.13), botY=h*(V.phone?0.86:0.9);
  // screen y of a ground point: horizon + yc*k, k = s/(z+zc)
  // choose s so that z=-8 maps to botY and z=FENCE_Z+10 maps to topY
  const kN=1/(-8+V.zc), kF=1/(FENCE_Z+12+V.zc);
  V.yc=20;
  // botY = horizon + yc*s*kN ; topY = horizon + yc*s*kF
  V.s=(botY-topY)/(V.yc*(kN-kF));
  V.horizon=topY-V.yc*V.s*kF;
  // width check: diamond half width ~ 30 at z~17
  const kw=V.s/(17+V.zc);
  if(34*kw>V.fw*0.98){const f=V.fw*0.98/(34*kw);V.s*=f;V.horizon=topY-V.yc*V.s*kF;}
  bg=null}
window.addEventListener('resize',resize);
function proj(x,y,z){const d=z+V.zc+(st.cam?st.cam.back:0);const k=V.s/d;return {x:V.fx+V.fw/2+x*k,y:V.horizon+(V.yc+(st.cam?st.cam.up||0:0)-y)*k,k}}
function quad(pts,fill,stroke,lw){cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y));cx.closePath();if(fill){cx.fillStyle=fill;cx.fill()}if(stroke){cx.strokeStyle=stroke;cx.lineWidth=lw||1;cx.stroke()}}
function ell(x,y,rx,ry,fill){cx.beginPath();cx.ellipse(x,y,Math.max(0.1,rx),Math.max(0.1,ry),0,0,TAU);if(fill){cx.fillStyle=fill;cx.fill()}}
function rrect(x,y,w,h,r,fill){r=Math.min(r,Math.abs(w)/2,Math.abs(h)/2);cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath();if(fill){cx.fillStyle=fill;cx.fill()}}
function text(t,x,y,size,fill,stroke,align){cx.font=size+'px '+FONT;cx.textAlign=align||'center';cx.textBaseline='middle';
  if(stroke){cx.lineWidth=Math.max(2,size*0.16);cx.strokeStyle=stroke;cx.lineJoin='round';cx.strokeText(t,x,y)}cx.fillStyle=fill;cx.fillText(t,x,y)}
function groundPoly(pts,fill,stroke,lw){quad(pts.map(p=>proj(p[0],0,p[1])),fill,stroke,lw)}

/* ---------- background ---------- */
let bg=null;
function buildBg(){
  bg=document.createElement('canvas');bg.width=cv.width;bg.height=cv.height;
  const c=bg.getContext('2d');const d=V.dpr;
  c.setTransform(d,0,0,d,0,0);
  const hz=proj(0,0,FENCE_Z+14).y;
  // sky
  let g=c.createLinearGradient(0,0,0,hz+40);g.addColorStop(0,'#3b8fe6');g.addColorStop(1,'#bfe6ff');
  c.fillStyle=g;c.fillRect(0,0,V.w,V.h);
  // sun
  c.fillStyle='rgba(255,246,200,.9)';c.beginPath();c.arc(V.fx+V.fw*0.82,hz*0.35,V.fw*0.06,0,TAU);c.fill();
  // distant trees & houses along the horizon
  const groundY=proj(0,0,FENCE_Z+6).y;
  for(let i=0;i<9;i++){const x=V.fx-20+i*(V.fw+40)/8;const r=V.fw*0.07*(0.8+(i%3)*0.15);
    c.fillStyle=i%2?'#3f8a36':'#357a2e';c.beginPath();c.arc(x,groundY-r*0.9,r,0,TAU);c.fill();
    c.fillStyle='#4a9a3c';c.beginPath();c.arc(x-r*0.2,groundY-r*1.2,r*0.6,0,TAU);c.fill()}
  // houses peeking
  for(const [fx,col] of [[0.12,'#f1e2c6'],[0.5,'#d9e6f2'],[0.86,'#f6d7c3']]){const x=V.fx+V.fw*fx,w=V.fw*0.16,hh=V.fw*0.08;
    c.fillStyle=col;c.fillRect(x-w/2,groundY-hh,w,hh);c.fillStyle='#6b4a3a';c.beginPath();c.moveTo(x-w/2-4,groundY-hh);c.lineTo(x,groundY-hh-hh*0.6);c.lineTo(x+w/2+4,groundY-hh);c.fill()}
  // lawn
  g=c.createLinearGradient(0,groundY,0,V.h);g.addColorStop(0,'#4f9a3a');g.addColorStop(1,'#3f8a30');
  c.fillStyle=g;c.fillRect(0,groundY-2,V.w,V.h-groundY+2);
  // mowing stripes
  for(let z=-10;z<FENCE_Z+10;z+=8){const a=proj(-80,0,z),b=proj(-80,0,z+4);
    c.fillStyle='rgba(255,255,255,.045)';c.fillRect(0,b.y,V.w,a.y-b.y)}
  // back fence
  const fl=proj(-60,0,FENCE_Z),fr=proj(60,0,FENCE_Z),ft=proj(0,5,FENCE_Z);
  c.fillStyle='#b98a55';c.fillRect(0,ft.y,V.w,fl.y-ft.y);
  c.fillStyle='rgba(90,55,25,.35)';for(let x=0;x<V.w;x+=Math.max(8,fl.k*1.6))c.fillRect(x,ft.y,2,fl.y-ft.y);
  c.fillStyle='#a2764a';c.fillRect(0,ft.y,V.w,Math.max(2,fl.k*0.5));
  // side fences
  for(const sx of [-1,1]){const a=proj(sx*58,0,-12),b=proj(sx*58,0,FENCE_Z),t1=proj(sx*58,5,-12),t2=proj(sx*58,5,FENCE_Z);
    c.fillStyle='#b0865a';c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.lineTo(t2.x,t2.y);c.lineTo(t1.x,t1.y);c.closePath();c.fill()}
  // dirt infield diamond
  const m=3.5;
  const dp=[[0,-m*1.2],[BD+m,BD],[0,2*BD+m],[-BD-m,BD]];
  c.fillStyle='#c99a62';c.beginPath();dp.forEach((p,i)=>{const q=proj(p[0],0,p[1]);i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y)});c.closePath();c.fill();
  // grass inside diamond
  const gi=[[0,3.2],[BD-3.4,BD],[0,2*BD-3.2],[-BD+3.4,BD]];
  c.fillStyle='#4a9438';c.beginPath();gi.forEach((p,i)=>{const q=proj(p[0],0,p[1]);i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y)});c.closePath();c.fill();
  // base paths (chalk lines)
  c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=Math.max(1.5,proj(0,0,10).k*0.18);
  c.beginPath();[0,1,2,3,0].forEach((bi,i)=>{const q=proj(BASES[bi].x,0,BASES[bi].z);i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y)});c.stroke();
  // mound
  const mp=proj(PITCH.x,0,PITCH.z);c.fillStyle='#c99a62';c.beginPath();c.ellipse(mp.x,mp.y,3.2*mp.k,1.5*mp.k,0,0,TAU);c.fill();
  c.fillStyle='#f4f1ea';c.fillRect(mp.x-0.6*mp.k,mp.y-0.1*mp.k,1.2*mp.k,0.25*mp.k);
  // home dirt circle
  const hp=proj(0,0,0);c.fillStyle='#c99a62';c.beginPath();c.ellipse(hp.x,hp.y,6*hp.k,2.8*hp.k,0,0,TAU);c.fill();
}

/* ---------- lawn furniture bases ---------- */
function shadowAt(x,z,rx,rz){const p=proj(x,0,z);ell(p.x+0.3*p.k,p.y+0.1*p.k,rx*p.k,rz*p.k,'rgba(0,0,0,.22)')}
function box3(x0,x1,z0,z1,y0,y1,top,side,front){
  const A=proj(x0,y1,z0),B=proj(x1,y1,z0),C=proj(x1,y1,z1),D=proj(x0,y1,z1);
  const A0=proj(x0,y0,z0),B0=proj(x1,y0,z0);
  quad([A0,B0,B,A],front);
  quad([B0,proj(x1,y0,z1),C,B],side);
  quad([A,B,C,D],top);
}
function drawFurniture(bi){
  const B=BASES[bi];
  if(bi===0){ // home: picnic blanket + home plate
    const p=proj(0,0,-0.2);
    groundPoly([[-2.6,-2.4],[2.6,-2.4],[2.6,1.6],[-2.6,1.6]],'#e94b4b');
    groundPoly([[-2.2,-2.0],[2.2,-2.0],[2.2,1.2],[-2.2,1.2]],'#f8fafc');
    for(let i=-2;i<=2;i++){groundPoly([[i*0.9-0.2,-2.0],[i*0.9+0.2,-2.0],[i*0.9+0.2,1.2],[i*0.9-0.2,1.2]],'#e94b4b')}
    groundPoly([[-0.9,0.6],[0.9,0.6],[0.9,-0.2],[0,-0.9],[-0.9,-0.2]],'#ffffff','#cbd5e1',1);
    return}
  if(bi===1){ // first base: folding lawn chair
    shadowAt(B.x,B.z,3,1.4);
    const x=B.x,z=B.z;
    // legs
    for(const dx of [-1.3,1.3]){const a=proj(x+dx,0,z+0.8),b=proj(x+dx*0.8,1.6,z-0.4);cx.strokeStyle='#d1d5db';cx.lineWidth=Math.max(1.5,a.k*0.14);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke();
      const a2=proj(x+dx,0,z-0.9),b2=proj(x+dx*0.8,1.6,z+0.2);cx.beginPath();cx.moveTo(a2.x,a2.y);cx.lineTo(b2.x,b2.y);cx.stroke()}
    // seat
    quad([proj(x-1.4,1.6,z-1.1),proj(x+1.4,1.6,z-1.1),proj(x+1.4,1.6,z+1.0),proj(x-1.4,1.6,z+1.0)],'#f59e0b','#92400e',1);
    // back rest
    quad([proj(x-1.4,1.6,z+1.0),proj(x+1.4,1.6,z+1.0),proj(x+1.4,4.2,z+1.6),proj(x-1.4,4.2,z+1.6)],'#fbbf24','#92400e',1);
    for(let i=1;i<4;i++){const yy=1.6+i*0.62;cx.strokeStyle='rgba(146,64,14,.45)';cx.lineWidth=1;const a=proj(x-1.3,yy,z+1.0+i*0.14),b=proj(x+1.3,yy,z+1.0+i*0.14);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}
    // armrests
    for(const dx of [-1.5,1.5]){const a=proj(x+dx,2.4,z-1.0),b=proj(x+dx,2.4,z+1.2);cx.strokeStyle='#e5e7eb';cx.lineWidth=Math.max(1.5,a.k*0.12);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}
    return}
  if(bi===2){ // second base: cooler
    shadowAt(B.x,B.z,2.6,1.3);
    const x=B.x+3.4,z=B.z+1.2;
    box3(x-2.3,x+2.3,z-1.5,z+1.5,0,2.8,'#f8fafc','#1d4ed8','#2563eb');
    // lid
    box3(x-2.5,x+2.5,z-1.65,z+1.65,2.8,3.5,'#ffffff','#1e40af','#1d4ed8');
    const l=proj(x,1.5,z-1.51);cx.fillStyle='#ffffff';cx.font='bold '+Math.max(5,0.7*l.k)+'px Arial';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('COOL',l.x,l.y);
    // handle
    const h1=proj(x-0.7,3.5,z),h2=proj(x+0.7,4.1,z);cx.strokeStyle='#e5e7eb';cx.lineWidth=Math.max(1.2,h1.k*0.1);cx.beginPath();cx.moveTo(h1.x,h1.y);cx.quadraticCurveTo((h1.x+h2.x)/2,h2.y-0.2*h1.k,h2.x,proj(x+0.7,3.5,z).y);cx.stroke();
    return}
  if(bi===3){ // third base: patio side table with umbrella? use a lounge chair
    shadowAt(B.x,B.z,3.2,1.5);
    const x=B.x,z=B.z;
    for(const [dx,dz] of [[-1.8,-0.9],[1.8,-0.9],[-1.8,0.9],[1.8,0.9]]){const a=proj(x+dx,0,z+dz),b=proj(x+dx,1.2,z+dz);cx.strokeStyle='#f1f5f9';cx.lineWidth=Math.max(1.5,a.k*0.14);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}
    quad([proj(x-2.2,1.2,z-1.2),proj(x+2.2,1.2,z-1.2),proj(x+2.2,1.2,z+1.2),proj(x-2.2,1.2,z+1.2)],'#22c55e','#14532d',1);
    quad([proj(x-2.2,1.2,z+1.2),proj(x-0.6,1.2,z+1.2),proj(x-0.9,3.6,z+2.2),proj(x-2.5,3.6,z+2.2)],'#16a34a','#14532d',1);
    for(let i=-2;i<=2;i+=1){const a=proj(x+i*0.8,1.21,z-1.1),b=proj(x+i*0.8,1.21,z+1.1);cx.strokeStyle='rgba(255,255,255,.55)';cx.lineWidth=Math.max(1,a.k*0.12);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}
    return}
}

/* ---------- sprinklers ---------- */
function drawSprinklerBase(s){
  const p=proj(s.x,0,s.z),k=p.k;
  if(s.wet>0){ell(p.x,p.y,SPRAY_R*k,SPRAY_R*0.48*k,'rgba(30,80,45,'+(0.25*s.wet)+')')}
  ell(p.x,p.y+0.1*k,1.5*k,0.6*k,'rgba(0,0,0,.22)');
  // pop-up sprinkler head
  const h=s.on>0?1.3:0.55;
  const t=proj(s.x,h,s.z);
  cx.fillStyle='#1f2937';cx.fillRect(p.x-0.42*k,t.y,0.84*k,p.y-t.y);
  cx.fillStyle=s.on>0?'#38bdf8':'#64748b';cx.fillRect(p.x-0.28*k,t.y,0.56*k,p.y-t.y);
  ell(p.x,p.y,1.05*k,0.42*k,'#334155');
  ell(t.x,t.y,0.8*k,0.36*k,s.on>0?'#bae6fd':'#cbd5e1');
  cx.strokeStyle='rgba(15,23,42,.6)';cx.lineWidth=Math.max(1,0.06*k);cx.beginPath();cx.ellipse(t.x,t.y,0.8*k,0.36*k,0,0,TAU);cx.stroke();
  if(s.on>0){ell(t.x,t.y-0.1*k,0.3*k,0.16*k,'#0284c7')}
}
function drawSpray(s){
  if(s.on<=0)return;
  const p=proj(s.x,0.7,s.z);
  cx.save();
  for(let j=0;j<3;j++){
    const a=s.ang+j*TAU/3;
    cx.strokeStyle='rgba(186,230,253,.75)';cx.lineWidth=Math.max(1.2,p.k*0.12);
    cx.beginPath();
    for(let i=0;i<=10;i++){const r=SPRAY_R*i/10;const x=s.x+Math.cos(a)*r,z=s.z+Math.sin(a)*r;const y=0.7+Math.sin(i/10*Math.PI)*2.2*(1-i/14);
      const q=proj(x,y,z);i?cx.lineTo(q.x,q.y):cx.moveTo(q.x,q.y)}
    cx.stroke();
    // droplets
    for(let i=2;i<=10;i+=2){const r=SPRAY_R*i/10;const x=s.x+Math.cos(a+Math.sin(st.anim*9+i)*0.08)*r,z=s.z+Math.sin(a)*r;const y=0.7+Math.sin(i/10*Math.PI)*2.2;
      const q=proj(x,y,z);ell(q.x,q.y,0.22*q.k,0.22*q.k,'rgba(224,242,254,.9)')}
  }
  cx.restore();
}

/* ---------- ball ---------- */
function drawBall(){
  const b=st.ball;if(!b||b.state==='dead'&&st.phase!=='play')return;
  if(b.state==='held'&&st.phase==='between'){}
  const p=proj(b.x,b.y,b.z),g=proj(b.x,0,b.z);
  ell(g.x,g.y,BR*1.1*g.k,BR*0.45*g.k,'rgba(0,0,0,.25)');
  const S=ballSkin();const r=BR*p.k*1.15;
  const grd=cx.createRadialGradient(p.x-r*0.35,p.y-r*0.4,r*0.1,p.x,p.y,r);grd.addColorStop(0,'#ffffff');grd.addColorStop(0.18,S.c);grd.addColorStop(1,S.d);
  ell(p.x,p.y,r,r);cx.fillStyle=grd;cx.fill();cx.strokeStyle='rgba(40,10,10,.5)';cx.lineWidth=Math.max(0.8,r*0.06);cx.stroke();
  cx.save();cx.translate(p.x,p.y);cx.rotate(b.rot||0);cx.strokeStyle=S.line;cx.lineWidth=Math.max(0.8,r*0.08);
  cx.beginPath();cx.arc(0,0,r*0.62,0.3,2.2);cx.stroke();cx.beginPath();cx.arc(0,0,r*0.62,3.4,5.3);cx.stroke();cx.restore();
  if(st.superArmed&&b.state==='roll'){cx.strokeStyle='rgba(255,160,30,.9)';cx.lineWidth=3;cx.beginPath();cx.arc(p.x,p.y,r*1.5,0,TAU);cx.stroke()}
}

/* ---------- characters: illustrated adult players (~7 heads tall), Cul-de-Sac Sluggers v1.0.1 style ---------- */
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
  const {Lf,Rt,Nn}=chChainGeo(pts,ws);
  cx.beginPath();Lf.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));
  for(let i=Rt.length-1;i>=0;i--)cx.lineTo(Rt[i][0],Rt[i][1]);cx.closePath();
  const p0=pts[0],w0=ws[0],n0=Nn[0];
  const g=cx.createLinearGradient(p0[0]+n0[0]*w0,p0[1]+n0[1]*w0,p0[0]-n0[0]*w0,p0[1]-n0[1]*w0);
  g.addColorStop(0,c);g.addColorStop(0.5,c);g.addColorStop(1,shade);
  cx.fillStyle=g;cx.fill();
  if(ol){cx.strokeStyle=ol;cx.lineWidth=olw;cx.lineJoin='round';cx.stroke()}
}
const SKINS=[['#f0c49a','#c68f63','#f8d8b8'],['#e6b386','#bf835a','#f4cba2'],['#c68a5c','#9a6238','#dba77c'],['#a56a43','#7a4a2a','#bf845c'],['#8d5a3b','#643c24','#a8704c'],['#d9a276','#b07a50','#ecc09a']];
const HAIRS=['#3e2614','#1c120c','#5a3a1e','#2a1a10','#6b4423','#8a8a8a'];

/* Draw an adult player standing at world (x,z). Front view.
   o: kit, skin, pose (idle|ready|kick|run|slip|frozen|catch|throw|roll|cheer), t (animation), face, num, scale, glove */
function drawPlayer(x,z,o){
  const p=proj(x,0,z),k=p.k;
  const S=k*1.0*(o.scale||1),u=v=>v*S,ol=Math.max(0.6,0.055*S);
  const kit=o.kit,sk=SKINS[(o.skin||0)%SKINS.length];const SK=sk[0],SKS=sk[1],SKH=sk[2];
  const hair=HAIRS[(o.skin||0)%HAIRS.length];
  const pose=o.pose||'idle';
  const t=o.t||0;if(!isFinite(x)||!isFinite(z)||!isFinite(k)){return}
  cx.save();cx.translate(p.x,p.y);
  if(pose==='slip'){cx.rotate((o.face||1)*1.15);cx.translate(0,-u(0.6))}
  if(o.face<0)cx.scale(-1,1);
  ell(0.2*S,0.1*S,2.1*S,0.55*S,'rgba(0,0,0,.22)');
  const J=kit.j,JS=kit.js,JH=kit.jh,TR=kit.trim,PN=kit.pants,PNS=kit.pantsS;
  const run=pose==='run';
  const sw=run?Math.sin(t):0;
  const breathe=Math.sin(st.anim*2.2+(o.skin||0))*0.05;
  // shoes
  const shoe=(sx,sy,rot)=>{cx.save();cx.translate(u(sx),u(sy||0));cx.rotate(rot||0);
    chPolyPath([[u(-0.42),u(-0.5)],[u(0.3),u(-0.52)],[u(0.66),u(-0.16)],[u(0.64),u(0.02)],[u(-0.46),u(0.02)]]);
    cx.fillStyle=chGrad(0,u(-0.52),0,0,[[0,'#ffffff'],[0.6,'#e2e6ec'],[1,'#a3aab5']]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
    chStroke([[u(-0.44),u(0.01)],[u(0.62),u(0.01)]],'#2b2f38',Math.max(0.6,0.08*S));
    cx.restore()};
  const liftL=run?Math.max(0,sw)*0.9:0, liftR=run?Math.max(0,-sw)*0.9:0;
  let legLx=-0.55,legRx=0.55;
  if(pose==='kick'){legRx=1.5;legLx=-0.7}
  shoe(legLx,-liftL,run?-sw*0.3:0);
  shoe(legRx,pose==='kick'?-2.2:-liftR,pose==='kick'?-0.9:(run?sw*0.3:0));
  // legs in pants
  const hipY=-6.0;
  const legL=[[u(-0.55),u(hipY)],[u(-0.72+sw*0.25),u(-3.3-liftL*0.5)],[u(legLx-0.05),u(-0.45-liftL)]];
  const legR=pose==='kick'?[[u(0.55),u(hipY)],[u(1.25),u(-4.2)],[u(1.55),u(-2.5)]]:[[u(0.55),u(hipY)],[u(0.72-sw*0.25),u(-3.3-liftR*0.5)],[u(legRx+0.05),u(-0.45-liftR)]];
  chChain(legL,[u(0.6),u(0.44),u(0.3)],PNS,PNS,CH_OL,ol);
  chChain(legR,[u(0.62),u(0.46),u(0.31)],PN,PNS,CH_OL,ol);
  // hips
  chPolyPath([[u(-1.05),u(-6.9)],[u(1.05),u(-6.9)],[u(1.14),u(-5.7)],[u(-1.14),u(-5.7)]]);
  cx.fillStyle=chGrad(u(-1.1),0,u(1.1),0,[[0,PNS],[0.5,PN],[1,PNS]]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
  cx.fillStyle='#2a2118';cx.fillRect(u(-1.08),u(-6.95),u(2.16),u(0.24));
  cx.save();cx.translate(0,u(breathe));
  // torso jersey
  chPolyPath([[u(-1.9),u(-10.05)],[u(-1.4),u(-10.6)],[u(-0.5),u(-10.8)],[u(0.5),u(-10.8)],[u(1.4),u(-10.6)],[u(1.9),u(-10.05)],
    [u(1.58),u(-9.2)],[u(1.2),u(-8.0)],[u(1.1),u(-6.8)],[u(-1.1),u(-6.8)],[u(-1.2),u(-8.0)],[u(-1.58),u(-9.2)]]);
  cx.fillStyle=chGrad(u(-1.9),u(-10.6),u(1.9),u(-6.8),[[0,JH],[0.42,J],[1,JS]]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
  chStroke([[u(-0.4),u(-10.78)],[0,u(-10.0)],[u(0.4),u(-10.78)]],TR,Math.max(0.6,0.1*S));
  cx.fillStyle=TR;cx.fillRect(u(-1.12),u(-7.35),u(2.24),u(0.18));
  cx.fillStyle=TR;cx.font='bold '+Math.max(5,0.95*S)+'px Arial';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(String(o.num||7),0,u(-8.6));
  // arms
  const shL=[u(-1.6),u(-10.05)],shR=[u(1.6),u(-10.05)];
  let eL,hL,eR,hR;
  if(pose==='run'){eL=[u(-2.0),u(-8.9-sw*0.3)];hL=[u(-1.5),u(-8.0-sw*0.9)];eR=[u(2.0),u(-8.9+sw*0.3)];hR=[u(1.5),u(-8.0+sw*0.9)]}
  else if(pose==='kick'||pose==='ready'){eL=[u(-2.2),u(-9.3)];hL=[u(-2.7),u(-9.9)];eR=[u(2.2),u(-9.3)];hR=[u(2.7),u(-9.9)]}
  else if(pose==='catch'){eL=[u(-1.9),u(-9.4)];hL=[u(-0.7),u(-9.6)];eR=[u(1.9),u(-9.4)];hR=[u(0.7),u(-9.6)]}
  else if(pose==='throw'){eR=[u(2.3),u(-10.8)];hR=[u(1.6),u(-12.2)];eL=[u(-2.1),u(-9.0)];hL=[u(-2.3),u(-7.8)]}
  else if(pose==='roll'){eR=[u(2.0),u(-8.6)];hR=[u(1.2),u(-7.2)];eL=[u(-2.1),u(-9.0)];hL=[u(-1.6),u(-7.9)]}
  else if(pose==='cheer'){eL=[u(-2.2),u(-11.0)];hL=[u(-2.5),u(-12.6)];eR=[u(2.2),u(-11.0)];hR=[u(2.5),u(-12.6)]}
  else if(pose==='slip'){eL=[u(-2.4),u(-10.6)];hL=[u(-3.0),u(-11.4)];eR=[u(2.4),u(-10.4)];hR=[u(3.0),u(-11.2)]}
  else if(pose==='frozen'){eL=[u(-2.1),u(-9.0)];hL=[u(-2.2),u(-7.8)];eR=[u(2.1),u(-9.0)];hR=[u(2.2),u(-7.8)]}
  else {const a=Math.sin(st.anim*2+(o.skin||0))*0.08;eL=[u(-2.15),u(-8.9)];hL=[u(-2.25),u(-7.6+a)];eR=[u(2.15),u(-8.9)];hR=[u(2.25),u(-7.6-a)]}
  for(const [sh,e,h] of [[shL,eL,hL],[shR,eR,hR]]){
    chChain([sh,e],[u(0.5),u(0.4)],J,JS,CH_OL,ol);
    chChain([e,h],[u(0.33),u(0.26)],SK,SKS,CH_OL,ol);
    cx.beginPath();cx.ellipse(h[0],h[1],u(0.28),u(0.3),0,0,TAU);cx.fillStyle=SK;cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol*0.8;cx.stroke();
  }
  if(o.glove){const gx=pose==='catch'?0:hL[0]-u(0.1),gy=pose==='catch'?u(-9.6):hL[1];
    cx.beginPath();cx.ellipse(gx,gy,u(0.78),u(0.86),0.1,0,TAU);cx.fillStyle=chGrad(gx-u(0.8),gy-u(0.9),gx+u(0.8),gy+u(0.9),[[0,'#b5763c'],[0.6,'#8b5526'],[1,'#5a3514']]);cx.fill();
    cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();cx.beginPath();cx.ellipse(gx,gy+u(0.05),u(0.34),u(0.4),0,0,TAU);cx.fillStyle='#6a3d1a';cx.fill()}
  // neck
  chChain([[0,u(-10.6)],[0,u(-11.25)]],[u(0.34),u(0.32)],SK,SKS);
  // head
  cx.save();cx.translate(0,u(-11.2));cx.scale(0.86,0.86);cx.translate(0,u(11.2));
  const hy0=-12.0;
  cx.beginPath();cx.ellipse(u(-0.86),u(hy0+0.05),u(0.16),u(0.26),0,0,TAU);cx.fillStyle=SKS;cx.fill();
  cx.beginPath();cx.ellipse(u(0.86),u(hy0+0.05),u(0.16),u(0.26),0,0,TAU);cx.fillStyle=SKS;cx.fill();
  chPolyPath([[u(-0.84),u(hy0-0.45)],[u(-0.8),u(hy0-0.85)],[u(-0.4),u(hy0-1.02)],[u(0.4),u(hy0-1.02)],[u(0.8),u(hy0-0.85)],
    [u(0.84),u(hy0-0.45)],[u(0.8),u(hy0+0.2)],[u(0.66),u(hy0+0.62)],[u(0.36),u(hy0+0.92)],[u(0),u(hy0+1.0)],
    [u(-0.36),u(hy0+0.92)],[u(-0.66),u(hy0+0.62)],[u(-0.8),u(hy0+0.2)]]);
  cx.fillStyle=chGrad(u(-0.85),u(hy0-1),u(0.85),u(hy0+1),[[0,SKH],[0.55,SK],[1,SKS]]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
  chPolyPath([[u(-0.6),u(hy0-0.3)],[u(-0.18),u(hy0-0.36)],[u(-0.18),u(hy0-0.25)],[u(-0.58),u(hy0-0.2)]]);cx.fillStyle=hair;cx.fill();
  chPolyPath([[u(0.6),u(hy0-0.3)],[u(0.18),u(hy0-0.36)],[u(0.18),u(hy0-0.25)],[u(0.58),u(hy0-0.2)]]);cx.fillStyle=hair;cx.fill();
  for(const sx of [-1,1]){cx.beginPath();cx.ellipse(u(sx*0.37),u(hy0-0.08),u(0.14),u(0.075),0,0,TAU);cx.fillStyle='#f6f2ea';cx.fill();
    cx.beginPath();cx.arc(u(sx*0.37+0.01),u(hy0-0.08),u(0.065),0,TAU);cx.fillStyle='#2a2118';cx.fill()}
  chStroke([[u(-0.03),u(hy0-0.12)],[u(-0.08),u(hy0+0.3)],[u(0.1),u(hy0+0.34)]],SKS,Math.max(0.6,0.05*S));
  if(pose==='slip'){cx.beginPath();cx.ellipse(0,u(hy0+0.62),u(0.16),u(0.2),0,0,TAU);cx.fillStyle='#6b2d2d';cx.fill()}
  else chStroke([[u(-0.22),u(hy0+0.6)],[u(0.02),u(hy0+0.62)],[u(0.24),u(hy0+0.58)]],'#8a4a3a',Math.max(0.6,0.045*S));
  // stubble hint for adult look
  cx.fillStyle='rgba(60,40,25,.13)';cx.beginPath();cx.ellipse(0,u(hy0+0.72),u(0.5),u(0.24),0,0,Math.PI);cx.fill();
  // cap
  chPolyPath([[u(-0.9),u(hy0-0.5)],[u(-0.88),u(hy0-1.0)],[u(-0.45),u(hy0-1.28)],[u(0.45),u(hy0-1.28)],[u(0.88),u(hy0-1.0)],[u(0.9),u(hy0-0.5)],[u(0),u(hy0-0.66)]]);
  cx.fillStyle=chGrad(u(-0.9),u(hy0-1.3),u(0.9),u(hy0-0.5),[[0,shade(kit.cap,0.25)],[0.5,kit.cap],[1,shade(kit.cap,-0.3)]]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
  chPolyPath([[u(-1.0),u(hy0-0.5)],[u(-1.5),u(hy0-0.36)],[u(-1.45),u(hy0-0.16)],[u(1.45),u(hy0-0.16)],[u(1.5),u(hy0-0.36)],[u(1.0),u(hy0-0.5)],[0,u(hy0-0.62)]]);
  cx.fillStyle=shade(kit.cap,-0.2);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
  cx.restore();
  cx.restore();
  if(pose==='frozen'){
    cx.globalAlpha=0.45;cx.fillStyle='#7dd3fc';
    cx.beginPath();cx.ellipse(0,u(-6.5),u(2.8),u(7.2),0,0,TAU);cx.fill();cx.globalAlpha=1;
    cx.strokeStyle='rgba(224,242,254,.9)';cx.lineWidth=Math.max(1,0.08*S);cx.beginPath();cx.ellipse(0,u(-6.5),u(2.8),u(7.2),0,0,TAU);cx.stroke();
  }
  cx.restore();
}

/* ======================= scene ======================= */
let fxLast=performance.now();
function fxDt(){const n=performance.now();const d=Math.min(0.05,(n-fxLast)/1000);fxLast=n;return st.paused?0:d}
function drawParts(dt){
  for(let i=st.parts.length-1;i>=0;i--){const p=st.parts[i];p.life-=dt;if(p.life<=0){st.parts.splice(i,1);continue}
    p.vy-=(p.water?18:12)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.y<0){p.y=0;p.vy*=-0.3}
    const q=proj(p.x,p.y,p.z);cx.globalAlpha=clamp(p.life/p.max,0,1);ell(q.x,q.y,p.size*q.k*2,p.size*q.k*2,p.col);cx.globalAlpha=1}
  for(let i=st.floats.length-1;i>=0;i--){const f=st.floats[i];f.life-=dt;if(f.life<=0){st.floats.splice(i,1);continue}
    const q=proj(f.x,f.y+(1-f.life/f.max)*3,f.z);cx.globalAlpha=clamp(f.life/f.max*1.5,0,1);
    const fsz=Math.max(14,Math.min(34,q.k*2.2))*f.size;
    cx.font=fsz+'px '+FONT;
    const half=cx.measureText(f.txt).width/2+8;
    // keep floating text inside the play field so it never runs under the desktop side panels
    const fx=clamp(q.x,V.fx+half+6,V.fx+V.fw-half-28);
    text(f.txt,fx,q.y,fsz,f.col,'rgba(10,20,40,.8)');cx.globalAlpha=1}
}
function drawBanner(){
  const b=st.banner;if(!b)return;b.t+=fxDt();if(b.t>b.dur){st.banner=null;return}
  const a=Math.min(1,b.t*6,(b.dur-b.t)*4);
  const cx0=V.fx+V.fw/2, y=V.h*(V.phone?0.36:0.34);
  cx.save();cx.globalAlpha=clamp(a,0,1);
  const w=Math.min(V.fw*0.9,Math.max(220,b.title.length*V.fw*0.075));
  rrect(cx0-w/2,y-34,w,b.sub?68:56,18,'rgba(10,30,60,.78)');
  text(b.title,cx0,y-(b.sub?10:6),Math.min(44,V.fw*0.1),b.col,'rgba(0,0,0,.5)');
  if(b.sub){cx.font='bold '+Math.min(16,V.fw*0.038)+'px "Trebuchet MS",Arial';cx.fillStyle='#fff';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(b.sub,cx0,y+20)}
  cx.restore();
}
function drawHint(){
  if(st.mode!=='play'||st.paused)return;
  let t='';
  if(st.half==='kick'){
    if(st.phase==='pitch'||st.phase==='between')t=st.superArmed?'SUPER KICK READY - KICK AT THE PLATE':'KICK WHEN THE BALL REACHES THE PLATE';
    else if(st.phase==='play')t='RUN SENDS RUNNERS  ·  HOLD STOPS THEM';
  } else {
    if(st.phase==='play')t=st.ball&&st.ball.state==='held'?'THROW TO '+['HOME','FIRST','SECOND','THIRD'][st.throwTo%4]+' BASE':'MOVE TO THE BALL TO CATCH IT';
    else if(st.phase==='pitch'||st.phase==='between')t='GET READY TO FIELD';
  }
  if(!t)return;
  const y=V.phone?V.h*0.66:V.h-34;
  text(t,V.fx+V.fw/2,y,Math.min(20,V.fw*0.045),'#fff','rgba(10,30,40,.8)');
}
function drawAim(){
  if(st.half!=='kick'||!(st.phase==='pitch'||st.phase==='between'))return;
  const k=st.kicker;if(!k)return;
  const a=st.aim*38*Math.PI/180;
  const x0=0.4,z0=1.5,len=16;
  cx.save();cx.setLineDash([6,6]);cx.strokeStyle=st.superArmed?'rgba(255,170,40,.95)':'rgba(255,255,255,.8)';cx.lineWidth=3;
  cx.beginPath();const p0=proj(x0,0.1,z0);cx.moveTo(p0.x,p0.y);
  const p1=proj(x0+Math.sin(a)*len,0.1,z0+Math.cos(a)*len);cx.lineTo(p1.x,p1.y);cx.stroke();cx.restore();
  // timing marker at plate
  const b=st.ball;
  if(st.phase==='pitch'){const t=(b.z-0.6)/Math.max(1,-b.vz);
    const hp=proj(0,0.1,-0.2);
    const rr=Math.max(10,hp.k*1.2)*(1+Math.max(0,t)*1.6);
    cx.strokeStyle=Math.abs(t)<0.08?'#ffd23c':'rgba(255,255,255,.85)';cx.lineWidth=3;cx.beginPath();cx.ellipse(hp.x,hp.y,rr,rr*0.5,0,0,TAU);cx.stroke()}
}
function drawBaseMarkers(){
  // show runners on base
  if(!st.onBase)return;
  if(st.phase==='play'||st.phase==='dead'||st.phase==='homer')return;
  for(let b=1;b<=3;b++){const o=st.onBase[b];if(!o)continue;const B=BASES[b];
    drawPlayer(B.x+(b===1?2.2:b===3?-2.2:0),B.z-1.2,{kit:teamKit(o.team),skin:o.skin,num:o.num,pose:'idle',face:1,glove:false})}
}
function drawControlRing(){
  if(st.half!=='field'||st.phase!=='play'||st.ctrl<0)return;
  const f=st.fielders[st.ctrl];if(!f)return;const p=proj(f.x,0,f.z);
  cx.strokeStyle='#ffd23c';cx.lineWidth=3;cx.beginPath();cx.ellipse(p.x,p.y,2.0*p.k,0.8*p.k,0,0,TAU);cx.stroke();
}
function drawThrowTarget(){
  if(st.half!=='field'||st.phase!=='play'||!st.ball||st.ball.state!=='held')return;
  const B=BASES[st.throwTo%4];const p=proj(B.x,0.2,B.z);
  cx.strokeStyle='#7dd3fc';cx.lineWidth=3;cx.setLineDash([5,4]);cx.beginPath();cx.ellipse(p.x,p.y,3.2*p.k,1.4*p.k,0,0,TAU);cx.stroke();cx.setLineDash([]);
}

function render(){
  const d=V.dpr;cx.setTransform(d,0,0,d,0,0);
  if(!bg)buildBg();
  cx.drawImage(bg,0,0,V.w,V.h);
  cx.save();
  if(st.shake>0)cx.translate(rnd(-3,3)*st.shake,rnd(-3,3)*st.shake);
  if(st.mode==='menu'||!st.ball){
    for(const s of st.spr)drawSprinklerBase(s);
    for(const bi of [2,1,3,0])drawFurniture(bi);
    // title scene players
    drawPlayer(-2.3,-0.6,{kit:outfit(),skin:1,num:7,pose:'ready',face:1});
    drawPlayer(0,BD,{kit:teamKit(1),skin:3,num:1,pose:'idle',face:1,glove:true});
    for(const s of st.spr)drawSpray(s);
    cx.restore();return}
  for(const s of st.spr)drawSprinklerBase(s);
  // depth-sorted objects
  const objs=[];
  for(const bi of [0,1,2,3])objs.push({z:BASES[bi].z+0.01,f:()=>drawFurniture(bi)});
  const fk=teamKit(fieldTeam()), kk=teamKit(kickTeam());
  st.fielders.forEach((f,i)=>{objs.push({z:f.z,f:()=>drawPlayer(f.x,f.z,{kit:fk,skin:f.skin,num:f.num,pose:f.slip>0?'slip':(f.poseT>0?f.pose:(f.moving?'run':'idle')),t:f.run,face:f.face,glove:true})})});
  if(st.kicker&&!st.kicker.hidden)objs.push({z:st.kicker.z,f:()=>drawPlayer(st.kicker.x,st.kicker.z,{kit:kk,skin:st.kicker.skin,num:st.kicker.num,pose:st.kicker.pose,face:1})});
  for(const r of st.runners){if(r.scored&&r.state==='done'&&st.phase!=='homer')continue;if(r.out&&st.phase!=='dead')continue;
    objs.push({z:r.z,f:()=>drawPlayer(r.x,r.z,{kit:kk,skin:r.skin,num:r.num,pose:r.frozen>0?'frozen':r.slip>0?'slip':(r.state==='run'||r.state==='back'?'run':'idle'),t:r.run,face:r.face||1})})}
  objs.push({z:st.ball.z-0.05,f:drawBall});
  objs.sort((a,b)=>b.z-a.z);
  drawControlRing();
  for(const o of objs)o.f();
  for(const s of st.spr)drawSpray(s);
  drawBaseMarkers();
  drawAim();
  drawThrowTarget();
  drawParts(fxDt());
  cx.restore();
  drawBanner();
  drawHint();
}

/* ======================= HUD ======================= */
const HUD={show(on){$('hud').classList.toggle('on',on);$('hud').classList.remove('paused');this.last=''},
  last:'',
  update(){
    const tc=save.set.touch&&(V.phone||('ontouchstart' in window));
    const kick=st.half==='kick';
    const playing=st.phase==='play';
    $('t-act').classList.toggle('show',!!tc&&st.mode==='play');
    $('t-act').textContent=kick?'KICK':'THROW';
    $('t-act').classList.toggle('thr',!kick);
    const runnersOut=kick&&playing&&st.runners.some(r=>!r.out&&!r.scored);
    $('t-run').classList.toggle('show',!!tc&&runnersOut);
    $('t-hold').classList.toggle('show',!!tc&&runnersOut);
    const pw=$('t-pow');
    pw.classList.toggle('show',!!tc&&st.mode==='play');
    pw.classList.toggle('freeze',!kick);
    const ready=kick?(st.meter.kick>=1&&!st.superArmed):st.meter.field>=1;
    pw.classList.toggle('ready',ready);
    const m=kick?st.meter.kick:st.meter.field;
    pw.innerHTML=(kick?(st.superArmed?'SUPER<br>READY':'SUPER<br>KICK'):'FREEZE<br>TAG')+(ready?'':'<small style="position:absolute;bottom:6px;font:bold 10px Arial">'+Math.floor(m*100)+'%</small>');
    const occ=[1,2,3].map(b=>{
      if(playing||st.phase==='dead'||st.phase==='homer')return st.runners.some(r=>!r.out&&!r.scored&&r.base===b&&r.state!=='run');
      return !!(st.onBase&&st.onBase[b])});
    const key=[st.score.join('-'),st.inning,st.half,st.outs,st.strikes,occ.join(''),st.phase,tc,ready,Math.floor(m*10),runnersOut].join('|');
    if(key===this.last)return;this.last=key;
    $('h-you').textContent=st.score[0];$('h-cpu').textContent=st.score[1];
    const M=MATCHES[st.match]||MATCHES[0];
    $('h-teams').textContent='YOU vs '+M.short;
    $('h-inn').textContent=(st.inning>st.innings?'EXTRA INNING ':'INNING ')+st.inning+(st.mode2==='endless'?'  ·  RUN '+(st.endless.round+1):'');
    $('h-half').textContent=kick?'YOUR KICK':'YOUR FIELD';
    [...$('h-outs').children].forEach((el,i)=>el.classList.toggle('on',i<st.outs));
    $('hb1').classList.toggle('on',occ[0]);$('hb2').classList.toggle('on',occ[1]);$('hb3').classList.toggle('on',occ[2]);
    const c=$('h-count');const showC=(st.phase==='pitch'||st.phase==='strike'||st.phase==='between')&&st.strikes>0;
    c.classList.toggle('on',showC);c.textContent='STRIKES '+st.strikes;
  }};

/* ======================= UI screens ======================= */
const credit='<div class="credit">Made by Retrogamingdad</div>';
const keyName=c=>({'Space':'Space','Escape':'Esc','Enter':'Enter','ArrowLeft':'Left','ArrowRight':'Right','ArrowUp':'Up','ArrowDown':'Down','ShiftLeft':'L-Shift','ShiftRight':'R-Shift'}[c]||(c.startsWith('Key')?c.slice(3):c.startsWith('Digit')?c.slice(5):c));
const starStr=n=>'<span class="stars">'+[1,2,3].map(i=>i<=n?'★':'<span class="off">★</span>').join('')+'</span>';
const seasonWins=()=>save.stars.filter(x=>x>0).length;
const UI={cur:null,sel:0,keyWait:null,from:null,usingKeys:false,
  hideAll(){for(const el of document.querySelectorAll('.scr'))el.classList.remove('on');this.cur=null},
  set(id,html){this.hideAll();const el=$(id);el.innerHTML=html;el.classList.add('on');this.cur=id;this.sel=0;this.mark()},
  buttons(){return this.cur?[...$(this.cur).querySelectorAll('.btn,.tog,.team,.mrow')].filter(b=>!b.disabled&&(b.dataset.a||b.classList.contains('tog'))):[]},
  mark(){const bs=this.buttons();bs.forEach((b,i)=>b.classList.toggle('sel',this.usingKeys&&i===this.sel))},
  move(d){const bs=this.buttons();if(!bs.length)return;this.usingKeys=true;this.sel=(this.sel+d+bs.length)%bs.length;this.mark();Snd.play('click',0.4,1.2)},
  activate(){const bs=this.buttons();if(bs.length){this.usingKeys=true;bs[clamp(this.sel,0,bs.length-1)].click()}},
  toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(this.tt);this.tt=setTimeout(()=>e.classList.remove('on'),2200)},
  title(){st.mode='menu';st.paused=false;HUD.show(false);Snd.music('menu');Snd.stopLoops();bg=null;st.ball=null;resetSprinklers();
    this.set('s-title','<div class="panel" style="background:transparent;border:0;box-shadow:none;padding:0"><div class="logo"><h1>SPRINKLER<span class="b">KICKBALL</span><span class="c">CHAOS</span></h1></div>'+
      '<div class="panel"><p class="sub">BACKYARD KICKBALL WITH SPRINKLERS</p>'+
      '<p class="best">SEASON WINS <b>'+seasonWins()+' / '+NM+'</b> &nbsp;&middot;&nbsp; COINS <b>'+fmt(save.coins)+'</b></p>'+
      '<button class="btn orange" data-a="season">KICKBALL SEASON<small>MATCH '+Math.min(save.unlocked,NM)+' OF '+NM+(save.seasonDone?' &middot; CHAMPION':'')+'</small></button>'+
      '<button class="btn green" data-a="endless">ENDLESS KICKBALL<small>BEST '+fmt(save.endlessBest)+' WINS IN A ROW</small></button>'+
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
    this.set('s-season','<div class="panel wide"><h2 class="blue">KICKBALL SEASON</h2><p class="best">STARS <b>'+totalStars()+' / '+(NM*3)+'</b> &middot; COINS <b>'+fmt(save.coins)+'</b></p>'+h+
      '<button class="btn gray" data-a="title">BACK</button></div>');},
  intro(i){const M=MATCHES[i];this.set('s-intro','<div class="panel"><h2>'+M.name+'</h2><div class="ryard">SEASON MATCH '+(i+1)+' OF '+NM+'</div>'+
      '<p>'+M.desc+'</p><div class="stats"><div>INNINGS<b>'+M.inn+'</b></div><div>DIFFICULTY<b>'+['EASY','EASY','MEDIUM','MEDIUM','HARD','HARD','HARD','EXPERT'][i]+'</b></div>'+
      '<div>YOUR STARS<b>'+starStr(save.stars[i])+'</b></div><div>BEST GAME<b>'+fmt(save.bestGameRuns)+' runs</b></div></div>'+
      '<p style="font-size:13px">You kick first each inning, then field. Most runs after 3 innings wins. Stars: win = ★, win by 3 = ★★, win by 5 or a shutout = ★★★.</p>'+
      '<button class="btn green" data-a="play" data-v="'+i+'">PLAY BALL</button><button class="btn gray" data-a="season">BACK</button></div>');},
  gear(){let h='<div class="dh">OUTFITS</div><div class="teamrow">';
    OUTFITS.forEach((T,i)=>{const un=save.outfits.includes(i);const sel=save.outfit===i;
      h+='<div class="team '+(sel?'sel':'')+' '+(un?'':'lock')+'" data-a="'+(un?'outfitsel':'outfitbuy')+'" data-v="'+i+'" style="background:linear-gradient(180deg,'+T.jh+','+T.js+')"><b>'+T.name+'</b><small>'+(un?(sel?'WEARING':'TAP TO WEAR'):(i===1?'EARN 12 STARS':fmt(T.cost)+' COINS'))+'</small></div>'});
    h+='</div><div class="dh">KICKBALLS</div><div class="teamrow">';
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
      '<div>SEASON WINS<b>'+seasonWins()+' / '+NM+'</b></div><div>STARS<b>'+totalStars()+' / '+(NM*3)+'</b></div>'+
      '<div>GAMES PLAYED<b>'+fmt(save.games)+'</b></div><div>WINS - LOSSES<b>'+fmt(save.wins)+' - '+fmt(save.losses)+'</b></div>'+
      '<div>RUNS SCORED<b>'+fmt(save.runsFor)+'</b></div><div>RUNS ALLOWED<b>'+fmt(save.runsAgainst)+'</b></div>'+
      '<div>KICKS<b>'+fmt(save.kicks)+'</b></div><div>HOME RUNS<b>'+fmt(save.homeruns)+'</b></div>'+
      '<div>PERFECT KICKS<b>'+fmt(save.perfectKicks)+'</b></div><div>CATCHES<b>'+fmt(save.catches)+'</b></div>'+
      '<div>OUTS MADE<b>'+fmt(save.outs)+'</b></div><div>SLIPS<b>'+fmt(save.slips)+'</b></div>'+
      '<div>SUPER KICKS<b>'+fmt(save.superKicks)+'</b></div><div>FREEZE TAGS<b>'+fmt(save.freezes)+'</b></div>'+
      '<div>MOST RUNS IN A GAME<b>'+fmt(save.bestGameRuns)+'</b></div><div>ENDLESS BEST<b>'+fmt(save.endlessBest)+'</b></div>'+
      '</div><button class="btn gray" data-a="title">BACK</button></div>');},
  how(){this.set('s-how','<div class="panel"><h2>HOW TO PLAY</h2><ul class="howto">'+
      '<li><b>Kick:</b> the pitcher rolls the ball to you. Kick just as it reaches the plate. Aim left or right to place the kick. Early kicks are weak, and a miss is a strike. 3 strikes = an out.</li>'+
      '<li><b>Run the bases:</b> your kicker runs to first. Runners go for the next base when the kick is deep. Press RUN to send them on, or HOLD to keep them on their base.</li>'+
      '<li><b>Field:</b> move your fielder (the one with the yellow ring) to the ball to catch or pick it up. Then THROW to the base the lead runner is heading for. Throw before the runner gets there for a force out, or touch a runner between bases to tag them.</li>'+
      '<li><b>Outs:</b> a caught fly ball, a force out, a tag, or 3 strikes. 3 outs ends the half inning.</li>'+
      '<li><b>Lawn-furniture bases:</b> first base is a lawn chair, second is a cooler, third is a lounge chair, and home is a picnic blanket.</li>'+
      '<li><b>Sprinklers:</b> they turn on in the middle of a play. Runners who run through the spray can slip and slow down.</li>'+
      '<li><b>Super Kick:</b> fills up while you kick. Use it to blast the next kick.</li>'+
      '<li><b>Freeze Tag:</b> fills up while you field. Use it to freeze the runners for a moment.</li>'+
      '<li><b>Touch:</b> joystick on the left to aim or move, buttons on the right. <b>Keyboard:</b> move/aim keys, KICK/THROW key, RUN, HOLD, power-up key. <b>Controller:</b> stick, A kick/throw, B hold, X power-up.</li>'+
      '<li><b>Season:</b> 8 matches, 3 innings each. Win to unlock the next match. <b>Endless:</b> keep playing matches until you lose.</li></ul>'+
      '<button class="btn gray" data-a="'+(this.from==='pause'?'pause':'title')+'">BACK</button></div>');},
  settings(){const t=(k,label)=>'<div class="tog" data-a="toggle" data-v="'+k+'"><span>'+label+'</span><span class="v '+(save.set[k]?'':'off')+'">'+(save.set[k]?'ON':'OFF')+'</span></div>';
    this.set('s-settings','<div class="panel"><h2 class="blue">SETTINGS</h2>'+t('music','Music')+t('sfx','Sound effects')+t('vib','Vibration')+t('touch','Touch controls')+
      '<button class="btn" data-a="keys">KEYBOARD KEYS</button>'+
      '<button class="btn red" data-a="resetask">RESET PROGRESS</button>'+
      '<button class="btn gray" data-a="'+(this.from==='pause'?'pause':'title')+'">BACK</button></div>');},
  keys(){let h='';for(const a of ACTS)h+='<div class="keyrow '+(this.keyWait===a?'wait':'')+'"><span>'+ACTNAME[a]+'</span><button class="btn" data-a="rebind" data-v="'+a+'">'+(this.keyWait===a?'PRESS A KEY':keyName(save.keys[a]))+'</button></div>';
    this.set('s-keys','<div class="panel"><h2 class="blue">KEYBOARD KEYS</h2><p style="font-size:13px">Tap a key button, then press the new key. Arrow keys always move and aim too.</p>'+h+
      '<button class="btn" data-a="keydefaults">RESTORE DEFAULTS</button><button class="btn gray" data-a="settings">BACK</button></div>');},
  pause(){if(st.mode!=='play')return;st.paused=true;this.from='pause';Snd.stopLoops();
    const M=MATCHES[st.match];
    this.set('s-pause','<div class="panel"><h2>PAUSED</h2><p>'+(st.mode2==='endless'?'Endless Kickball &middot; Match '+(st.endless.round+1):'Season Match '+(st.match+1)+' &middot; '+M.name)+'</p>'+
      '<p class="best">YOU <b>'+st.score[0]+'</b> &middot; '+M.short+' <b>'+st.score[1]+'</b></p>'+
      '<button class="btn green" data-a="resume">RESUME</button>'+
      '<div class="row"><button class="btn" data-a="how">HOW TO PLAY</button><button class="btn" data-a="settings">SETTINGS</button></div>'+
      '<button class="btn" data-a="restart">RESTART MATCH</button>'+
      '<button class="btn red" data-a="quit">QUIT</button></div>');},
  resume(){st.paused=false;this.from=null;this.hideAll();HUD.show(true)},
  result(){const r=st.result;if(!r)return;
    const M=MATCHES[st.match];
    if(st.mode2==='endless'&&r.endlessOver){
      this.set('s-result','<div class="panel"><h2 class="red">RUN OVER</h2><div class="ryard">ENDLESS KICKBALL</div>'+
        '<div class="scorebig">'+st.endless.round+'</div><p>wins in a row</p>'+(r.newBest?'<div class="newbest">NEW BEST!</div>':'<p class="best">BEST <b>'+fmt(save.endlessBest)+'</b></p>')+
        '<div class="stats"><div>YOU<b>'+r.you+'</b></div><div>'+M.short+'<b>'+r.cpu+'</b></div></div>'+
        '<p class="best">COINS EARNED <b>+'+fmt(st.coinsEarned)+'</b> &middot; TOTAL <b>'+fmt(save.coins)+'</b></p>'+
        (st.dblUsed?'':'<button class="btn orange dblbtn" data-a="dbl">DOUBLE COINS (WATCH AD)</button>')+
        '<div class="row"><button class="btn green" data-a="endless">PLAY AGAIN</button><button class="btn gray" data-a="title">MENU</button></div></div>');return}
    if(st.mode2==='endless'&&r.endlessWin){
      this.set('s-result','<div class="panel"><h2 class="green">YOU WIN!</h2><div class="ryard">ENDLESS KICKBALL &middot; '+st.endless.round+' IN A ROW</div>'+
        '<div class="scorebig">'+r.you+'<span>-</span>'+r.cpu+'</div>'+
        '<p class="best">COINS EARNED <b>+'+fmt(st.coinsEarned)+'</b> &middot; TOTAL <b>'+fmt(save.coins)+'</b></p>'+
        (st.dblUsed?'':'<button class="btn orange dblbtn" data-a="dbl">DOUBLE COINS (WATCH AD)</button>')+
        '<button class="btn green" data-a="nextendless">NEXT MATCH</button>'+
        '<button class="btn gray" data-a="title">MENU</button></div>');return}
    const nx=st.match+1;
    this.set('s-result','<div class="panel"><h2 class="'+(r.won?'green':'red')+'">'+(r.won?(st.match===NM-1?'SEASON CHAMPIONS!':'YOU WIN!'):'YOU LOSE')+'</h2>'+
      '<div class="ryard">'+M.name+'</div>'+
      '<div class="scorebig">'+r.you+'<span>-</span>'+r.cpu+'</div>'+
      (r.won?'<div>'+starStr(r.stars)+'</div>':'')+
      '<div class="stats"><div>KICKS<b>'+st.stats.kicks+'</b></div><div>HOME RUNS<b>'+st.stats.hr+'</b></div>'+
      '<div>OUTS MADE<b>'+st.stats.outs+'</b></div><div>CATCHES<b>'+st.stats.catches+'</b></div></div>'+
      '<p class="best">COINS EARNED <b>+'+fmt(st.coinsEarned)+'</b> &middot; TOTAL <b>'+fmt(save.coins)+'</b></p>'+
      (r.unlocked>=0?'<div class="newbest">UNLOCKED: '+MATCHES[r.unlocked].name+'</div>':'')+
      (r.gearUnlocked&&r.gearUnlocked.length?'<div class="newbest">NEW: '+r.gearUnlocked.join(', ')+'</div>':'')+
      (st.dblUsed?'':'<button class="btn orange dblbtn" data-a="dbl">DOUBLE COINS (WATCH AD)</button>')+
      (!r.won&&!st.contUsed?'<button class="btn green dblbtn" data-a="rematch">REMATCH (WATCH AD)</button>':'')+
      (r.won&&nx<NM?'<button class="btn green" data-a="intro" data-v="'+nx+'">NEXT MATCH</button>':'')+
      '<div class="row"><button class="btn" data-a="play" data-v="'+st.match+'">'+(r.won?'PLAY AGAIN':'RETRY')+'</button><button class="btn gray" data-a="season">SEASON</button></div></div>');},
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
      case 'outfitbuy':{const i=+v;const T=OUTFITS[i];if(i===1){this.toast('Earn 12 stars to unlock the Sprinkler Teal outfit.');return}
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
      case 'rematch':{const ok=await Ads.rewarded('rematch','Rematch');if(ok){startMatch(st.match,'season')}break}
    }},
};
document.getElementById('ui').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;UI.action(b.dataset.a,b.dataset.v)});
$('h-pause').addEventListener('click',e=>{e.stopPropagation();Snd.resume();UI.pause()});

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

/* touch joystick on the left part of the field */
let joyId=null,joy={x0:0,y0:0,dx:0,dy:0};
cv.addEventListener('pointerdown',e=>{Snd.resume();
  if(st.mode!=='play'||st.paused||Ads.busy)return;
  const leftSide=e.clientX<V.fx+V.fw*0.55;
  if(leftSide&&joyId===null){joyId=e.pointerId;joy={x0:e.clientX,y0:e.clientY,dx:0,dy:0};
    const j=$('joy');j.style.left=e.clientX+'px';j.style.top=e.clientY+'px';j.classList.add('on');j.querySelector('i').style.transform='translate(0,0)';return}
  // tap on right side = action
  if(!leftSide&&e.pointerType!=='mouse'){pressAction()}
  else if(e.pointerType==='mouse'){pressAction()}
});
window.addEventListener('pointermove',e=>{
  if(e.pointerId!==joyId)return;
  let dx=e.clientX-joy.x0,dy=e.clientY-joy.y0;const L=Math.hypot(dx,dy),max=52;
  if(L>max){dx*=max/L;dy*=max/L}
  joy.dx=dx/max;joy.dy=dy/max;
  $('joy').querySelector('i').style.transform='translate('+dx+'px,'+dy+'px)';
});
function endJoy(e){if(e.pointerId!==joyId)return;joyId=null;joy.dx=0;joy.dy=0;$('joy').classList.remove('on')}
window.addEventListener('pointerup',endJoy);window.addEventListener('pointercancel',endJoy);

function pressAction(){if(st.mode!=='play'||st.paused)return;if(st.half==='kick')doKick();else doThrow()}
function bindBtn(id,fn){const el=$(id);
  el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();Snd.resume();fn()});
  el.addEventListener('click',e=>{e.preventDefault();e.stopPropagation()})}
bindBtn('t-act',pressAction);
bindBtn('t-run',()=>{if(st.paused)return;sendRunners()});
bindBtn('t-hold',()=>{if(st.paused)return;holdRunners()});
bindBtn('t-pow',()=>{if(st.paused)return;usePower()});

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
    if(code===save.keys.action){e.preventDefault();if(!e.repeat)pressAction()}
    if(st.half==='kick'){
      if(code===save.keys.run&&code!==save.keys.up){if(!e.repeat)sendRunners()}
      if(code===save.keys.up&&st.phase==='play'){if(!e.repeat)sendRunners()}
      if(code===save.keys.hold&&code!==save.keys.down){if(!e.repeat)holdRunners()}
      if(code===save.keys.down&&st.phase==='play'){if(!e.repeat)holdRunners()}
    }
    if(code===save.keys.power){e.preventDefault();if(!e.repeat)usePower()}
  }});
window.addEventListener('keyup',e=>{keysDown[e.code]=false});
window.addEventListener('blur',()=>{for(const k in keysDown)keysDown[k]=false});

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
        if(hit('a'))pressAction();
        if(hit('b'))holdRunners();
        if(hit('y'))sendRunners();
        if(hit('x'))usePower();
      }}
    padPrev[gp.index]=now;
  }}
function gatherInput(dt){
  const k=keyAxis();let x=k.x+padAxis.x+joy.dx,y=k.y+padAxis.y-joy.dy;
  IN.mx=clamp(x,-1,1);IN.my=clamp(y,-1,1);
  if(st.mode==='play'&&!st.paused&&st.half==='kick'&&(st.phase==='pitch'||st.phase==='between')){
    st.aim=clamp(st.aim+IN.mx*1.6*dt,-1,1);
  }
}

/* ======================= loop ======================= */
function update(dt){
  $('hud').classList.toggle('paused',!!st.paused||Ads.busy);
  st.anim+=dt;
  st.shake=Math.max(0,st.shake-dt);
  pollPad();gatherInput(dt);
  if(st.mode==='play'&&!st.paused&&!Ads.busy)updatePlay(dt);
  if(st.mode==='play'||st.mode==='result')HUD.update();
}
let last=performance.now(),fpsN=0,fpsT=0;
function frame(now){let dt=Math.min(0.05,(now-last)/1000);last=now;fpsN++;fpsT+=dt;if(fpsT>=1){window.__fps=fpsN/fpsT;fpsN=0;fpsT=0}
  try{update(dt);render()}catch(e){if(!window.__err){window.__err=String(e&&e.stack||e);console.error(e)}}
  requestAnimationFrame(frame)}
function syncKeyLabels(){try{$('k-act').textContent=keyName(save.keys.action);$('k-run').textContent=keyName(save.keys.run);$('k-hold').textContent=keyName(save.keys.hold);$('k-pow').textContent=keyName(save.keys.power);$('k-pause').textContent=keyName(save.keys.pause)}catch(e){}}
resetSprinklers();
syncKeyLabels();resize();UI.title();requestAnimationFrame(frame);
try{CGAnalytics.trackFunnelStep(1,'boot','main',1)}catch(e){}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(st.mode==='play'&&!st.paused)UI.pause();if(Snd.ctx&&Snd.ctx.state==='running')Snd.ctx.suspend().catch(()=>{})}else if(Snd.ctx)Snd.ctx.resume().catch(()=>{})});
document.addEventListener('pointerdown',()=>Snd.resume(),{passive:true});
window.__skc={step:(dt)=>update(dt),st,save:()=>save,startMatch,V,SAVE_KEY,VERSION,Snd,doKick,doThrow,usePower,sendRunners,holdRunners,MATCHES,setSave:(s)=>{save=s},persist,UI,BASES,render};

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
