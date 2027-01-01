/* =====================  ALLEY SOCCER  v1.0.4  =====================
   Small-sided soccer (3 v 3) in a fenced alley where the walls are in play,
   like futsal. Hitting windows, dumpsters or the fire escape earns style points,
   and a dog sometimes runs in and goes after the ball.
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

/* ---------- alley layout (world units) ---------- */
const HX=24;            // goal lines at x = -HX and +HX
const ZF=1.0, ZN=17.0;  // far wall and near fence
const ZM=(ZF+ZN)/2;
const PROP=0.66;   // v1.0.2: goals, dumpsters and dog scaled to match the smaller v1.0.1 players
const GZ0=9.0-3.0*PROP, GZ1=9.0+3.0*PROP, GH=3.3*PROP;   // goal mouth (v1.0.2: scaled by PROP)
const BR=0.46;          // ball radius
const WINDOWS=[{x:-15,w:3.2},{x:-5,w:3.2},{x:6,w:3.2},{x:16,w:3.2}];
const FIRE={x0:-0.6,x1:4.2};       // fire escape on the far wall
const DUMPS=[{x:-10.5,z:ZF+1.25*PROP,hx:1.9*PROP,hz:1.25*PROP},{x:12.5,z:ZN-1.25*PROP,hx:1.9*PROP,hz:1.25*PROP}];   // v1.0.2: scaled by PROP, kept against the wall / fence

/* ---------- save (no periods in keys: RUN appStorage rejects dotted keys) ---------- */
const SAVE_KEY='alleySoccer_v1';
const DEFKEYS={left:'KeyA',right:'KeyD',up:'KeyW',down:'KeyS',action:'Space',pass:'KeyE',power:'KeyQ',pause:'Escape'};
const ACTS=['left','right','up','down','action','pass','power','pause'];
const ACTNAME={left:'Left',right:'Right',up:'Up',down:'Down',action:'Shoot / slide tackle',pass:'Pass / switch player',power:'Power Shot',pause:'Pause'};
const NM=8;
const defSave=()=>({v:1,coins:0,stars:Array(NM).fill(0),unlocked:1,seasonWins:0,seasonDone:0,
  outfit:0,outfits:[0],ball:0,balls:[0],
  games:0,wins:0,losses:0,draws:0,goalsFor:0,goalsAgainst:0,shots:0,saves:0,tackles:0,style:0,bestStyle:0,
  windows:0,dumpsters:0,fireEscapes:0,bankGoals:0,dogSteals:0,powerShots:0,bestWinMargin:0,
  endlessBest:0,endlessRuns:0,
  set:{music:true,sfx:true,vib:true,touch:true},keys:Object.assign({},DEFKEYS),played:0,
  up:{shot:0,speed:0,tackle:0,charge:0}});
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
      for(const k of ['games','wins','losses','draws','goalsFor','goalsAgainst','shots','saves','tackles','style','bestStyle','windows','dumpsters','fireEscapes','bankGoals','dogSteals','powerShots','bestWinMargin','endlessBest','endlessRuns','seasonWins','seasonDone','played'])o[k]=Math.max(0,+o[k]||0);
      return o}}catch(e){}
  return defSave()}

/* ---------- content ---------- */
const MATCHES=[
  {name:'DUMPSTER DOGS',short:'DD',col:'#2f9e44',diff:0.00,tod:'day',desc:'A friendly kickabout behind the corner store.'},
  {name:'BRICK ALLEY FC',short:'BA',col:'#b45309',diff:0.14,tod:'day',desc:'They love a wall pass off the bricks.'},
  {name:'FIRE ESCAPE UNITED',short:'FE',col:'#0ea5e9',diff:0.28,tod:'sunset',desc:'Sunset kickoff under the old fire escape.'},
  {name:'CHAIN LINK CREW',short:'CL',col:'#64748b',diff:0.40,tod:'day',desc:'Tough tacklers who play the fence well.'},
  {name:'NIGHT OWLS',short:'NO',col:'#4338ca',diff:0.52,tod:'night',desc:'A night match under the alley lamps.'},
  {name:'RAIN GUTTER ROVERS',short:'RG',col:'#0f766e',diff:0.64,tod:'rain',desc:'Wet pavement. The ball skids off the walls.'},
  {name:'ALLEY CATS',short:'AC',col:'#c2410c',diff:0.76,tod:'sunset',desc:'Quick feet and a keeper with fast hands.'},
  {name:'ALLEY KINGS',short:'AK',col:'#be123c',diff:0.90,tod:'night',desc:'The alley champions. Fast, sharp and ruthless.'}];
const OUTFITS=[
  {name:'ALLEY BLUE',j:'#2563eb',js:'#173f9e',jh:'#5b93ff',trim:'#ffffff',shorts:'#1e3a8a',shortsS:'#12245c',socks:'#2563eb',cost:0},
  {name:'DUMPSTER GREEN',j:'#16a34a',js:'#0f6b32',jh:'#4ade80',trim:'#fef3c7',shorts:'#14532d',shortsS:'#0a3319',socks:'#16a34a',cost:0},
  {name:'SUNSET ORANGE',j:'#f07d1a',js:'#b4530a',jh:'#ffb15a',trim:'#1f2a44',shorts:'#1f2a44',shortsS:'#111827',socks:'#f07d1a',cost:700},
  {name:'GRAPE PURPLE',j:'#7c3aed',js:'#4c1d95',jh:'#b18cff',trim:'#ffd23c',shorts:'#f1f1ee',shortsS:'#c2c2bd',socks:'#7c3aed',cost:1200},
  {name:'CHAMPION GOLD',j:'#facc15',js:'#b8860b',jh:'#fef08a',trim:'#1f2a44',shorts:'#1f2a44',shortsS:'#111827',socks:'#facc15',cost:2000}];
const CPU_KITS=[
  {j:'#16a34a',js:'#0f6b32',jh:'#4ade80',trim:'#ffffff',shorts:'#f1f1ee',shortsS:'#c2c2bd',socks:'#16a34a'},
  {j:'#b45309',js:'#7c3a06',jh:'#e08a3a',trim:'#ffffff',shorts:'#3b2412',shortsS:'#22140a',socks:'#b45309'},
  {j:'#0891b2',js:'#0e5f75',jh:'#22d3ee',trim:'#ffffff',shorts:'#164e63',shortsS:'#0c2f3c',socks:'#0891b2'},
  {j:'#475569',js:'#2b3442',jh:'#7b8aa0',trim:'#fde68a',shorts:'#1e293b',shortsS:'#0f172a',socks:'#475569'},
  {j:'#4338ca',js:'#2a2380',jh:'#818cf8',trim:'#ffffff',shorts:'#e8e6df',shortsS:'#b9b6ad',socks:'#4338ca'},
  {j:'#0f766e',js:'#0a4f4a',jh:'#2dd4bf',trim:'#ffffff',shorts:'#134e4a',shortsS:'#0a2f2c',socks:'#0f766e'},
  {j:'#ea580c',js:'#9a3412',jh:'#fb923c',trim:'#1f2a44',shorts:'#1f2a44',shortsS:'#111827',socks:'#ea580c'},
  {j:'#dc2626',js:'#8f1414',jh:'#f87171',trim:'#ffd23c',shorts:'#111827',shortsS:'#030712',socks:'#dc2626'}];
const BALLS=[
  {name:'CLASSIC',c:'#f8fafc',d:'#9ca3af',line:'#1f2937',cost:0},
  {name:'ALLEY ORANGE',c:'#fb923c',d:'#c2410c',line:'#431407',cost:350},
  {name:'NEON LIME',c:'#bef264',d:'#65a30d',line:'#1a2e05',cost:750},
  {name:'GOLDEN BALL',c:'#fde047',d:'#ca8a04',line:'#713f12',cost:1500}];
const UPS={
  shot:{name:'POWER SHOTS',desc:'Your shots fly harder and faster',costs:[200,450,900]},
  speed:{name:'FAST FEET',desc:'Your players run faster',costs:[200,450,900]},
  tackle:{name:'SLIDE TACKLE',desc:'Your slide tackles reach farther',costs:[250,550,1100]},
  charge:{name:'POWER METER',desc:'The Power Shot meter fills faster',costs:[250,550,1100]}};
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
const SFX={click:'ui-click',kick:'kick',bounce:'ball-bounce',roll:'ball-roll',wall:'wall',dumpster:'dumpster',metal:'metal',
  glass:'glass',net:'net',post:'post',horn:'goal-horn',bark:'dog-bark',tackle:'tackle',
  whistle:'whistle-short',whistlelong:'whistle-long',cheer:'crowd-cheer',cheerbig:'crowd-cheer-big',ooh:'crowd-ooh',groan:'crowd-groan',
  applause:'applause',sting:'score-sting',buzzer:'buzzer',squeak:'sneaker-squeak',slide:'slide',miss:'swing-miss',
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
  loadAll(){for(const k in SFX)this.load(k,'als-sfx-'+SFX[k]+'.ogg');for(const k in MUSIC)this.load(MUSIC[k],'als-music-'+MUSIC[k]+'.ogg')},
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
const st={mode:'menu',paused:false,anim:0,shake:0,match:0,mode2:'season',phase:'idle',phaseT:0,clock:0,half:1,score:[0,1-1],
  players:[],ball:null,ctrl:0,charge:0,charging:false,meter:0,powerArmed:false,style:[0,0],styleLog:{},
  banner:null,floats:[],parts:[],dog:null,dogTimer:20,kickTeam:0,result:null,coinsEarned:0,dblUsed:false,contUsed:false,
  stats:null,endless:{round:0},diff:0,tod:'day',ot:false,pens:null,lastTouch:0,wallTouch:null,shotBy:null,cam:{x:0},msg:'',rain:[],
  windows:WINDOWS.map(w=>({x:w.x,w:w.w,broken:0})),goalFlash:0,halfLen:90};
st.score=[0,0];
function banner(title,sub,col,dur){st.banner={title,sub:sub||'',col:col||'#fff',t:0,dur:dur||1.6}}
function floatText(txt,x,y,z,col,size){st.floats.push({txt,x,y,z,life:1.3,max:1.3,col:col||'#fff',size:size||1})}
function burst(x,y,z,col,n,spd){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=spd*rnd(0.3,1);st.parts.push({x,y,z,vx:Math.cos(a)*v,vy:Math.abs(Math.sin(a))*v*0.8+1,vz:Math.sin(a)*v*0.6,life:rnd(0.4,0.9),max:0.9,col,size:rnd(0.12,0.3)})}}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const shotMul=()=>1+0.07*(save.up.shot||0);
const speedMul=()=>1+0.05*(save.up.speed||0);
const tackleMul=()=>1+0.18*(save.up.tackle||0);
const chargeMul=()=>1+0.2*(save.up.charge||0);
const attackDir=team=>team===0?1:-1;
function teamKit(team){return team===0?outfit():CPU_KITS[st.match%CPU_KITS.length]}

function makePlayers(){
  const P=[];
  for(const team of [0,1]){const d=attackDir(team);
    P.push({team,role:'gk',hx:-d*(HX-1.4),hz:ZM,num:1,skin:team?4:2});
    P.push({team,role:'f',hx:-d*7,hz:ZM-3.6,num:team?9:7,skin:team?3:1});
    P.push({team,role:'f',hx:-d*7,hz:ZM+3.6,num:team?11:10,skin:team?5:0});
  }
  P.forEach((p,i)=>{p.i=i;p.x=p.hx;p.z=p.hz;p.vx=0;p.vz=0;p.face=attackDir(p.team);p.pose='idle';p.anim=Math.random()*5;p.slide=0;p.stun=0;p.kickT=0;p.dive=0;p.diveZ=0;p.holdT=0;p.cool=0;p.spd=0});
  return P}

function resetPositions(kickTeam){
  st.players=st.players.length?st.players:makePlayers();
  for(const p of st.players){const d=attackDir(p.team);
    p.x=p.hx;p.z=p.hz;
    if(p.role==='f'){ // keep own half
      if(p.team===kickTeam){p.x=-d*4.5}
    }
    p.vx=0;p.vz=0;p.slide=0;p.stun=0;p.dive=0;p.holdT=0;p.face=d;p.pose='idle'}
  // kicker stands at the ball
  const k=st.players.find(p=>p.team===kickTeam&&p.role==='f');
  k.x=-attackDir(kickTeam)*1.3;k.z=ZM;
  st.ball={x:0,z:ZM,y:BR,vx:0,vy:0,vz:0,owner:null,lastKicker:null,spin:0,roll:0};
  st.kickTeam=kickTeam;st.charge=0;st.charging=false;st.wallTouch=null;st.shotBy=null;
  st.ctrl=st.players.indexOf(k);
  st.dog=null;
}

function startMatch(i,mode2){
  st.match=clamp(i|0,0,NM-1);st.mode2=mode2||'season';
  const M=MATCHES[st.match];st.diff=M.diff;st.tod=M.tod;
  if(st.mode2==='endless'){const r=st.endless.round||0;st.diff=clamp(0.15+r*0.1,0,1)}
  st.mode='play';st.paused=false;st.score=[0,0];st.style=[0,0];st.styleLog={};st.half=1;st.ot=false;st.pens=null;
  st.halfLen=FAST?14:75;
  st.stats={goals:0,shots:0,saves:0,tackles:0,style:0,windows:0,dumpsters:0,fire:0,bank:0,dog:0,power:0};
  st.meter=0;st.powerArmed=false;st.floats=[];st.parts=[];st.banner=null;st.result=null;st.dblUsed=false;st.contUsed=false;
  st.windows=WINDOWS.map(w=>({x:w.x,w:w.w,broken:0}));st.dogTimer=rnd(14,22);
  st.players=[];resetPositions(0);
  st.phase='intro';st.phaseT=0;st.clock=st.halfLen;
  UI.hideAll();HUD.show(true);HUD.last='';bg=null;
  Snd.music('play');Snd.play('whistle',0.6);
  banner(st.mode2==='endless'?'ENDLESS ALLEY  ·  MATCH '+(st.endless.round+1):M.name,'3 v 3 ALLEY SOCCER','#ffd23c',1.8);
}

/* ======================= style points ======================= */
function addStyle(team,pts,label,x,y,z){
  st.style[team]+=pts;
  if(team===0){st.stats.style+=pts;save.style+=pts}
  floatText('+'+pts+' '+label,x,y,z,team===0?'#ffd23c':'#fda4af',1);
  st.meter=clamp(st.meter+pts/400*chargeMul()*(team===0?1:0),0,1);
}

/* ======================= ball ======================= */
function giveBall(p){const b=st.ball;b.owner=p.i;b.vx=b.vy=b.vz=0;b.y=BR;b.lastKicker=p.i;st.lastTouch=p.team;
  if(p.team===0&&p.role!=='gk')st.ctrl=p.i;}
function releaseBall(){st.ball.owner=null}
function owner(){const b=st.ball;return b&&b.owner!=null?st.players[b.owner]:null}

function kickBall(p,dx,dz,speed,lift,kind){
  const b=st.ball;const L=Math.hypot(dx,dz)||1;dx/=L;dz/=L;
  b.owner=null;b.lastKicker=p.i;st.lastTouch=p.team;
  b.x=p.x+dx*1.0;b.z=p.z+dz*1.0;b.y=BR;
  b.vx=dx*speed;b.vz=dz*speed;b.vy=lift||0;
  p.kickT=0.28;p.face=dx>=0?1:-1;p.cool=Math.max(p.cool,kind==='shot'?0.45:0.3);
  st.wallTouch=null;
  if(kind==='shot'){st.shotBy={team:p.team,wall:false,t:0};Snd.play('kick',0.9,rnd(0.95,1.05))}
  else Snd.play('kick',0.55,rnd(1.05,1.2));
}

function aimDir(p){
  // stick direction if pushed, otherwise toward the opponent goal with a bit of stick z
  let dx=IN.mx,dz=-IN.my;
  if(p.team!==0){dx=0;dz=0}
  if(Math.hypot(dx,dz)>0.25)return {dx,dz};
  const gx=attackDir(p.team)*HX;
  return {dx:gx-p.x,dz:(ZM+(p.z>ZM?-1.2:1.2))-p.z}}

function shoot(p,power,isPower){
  const b=st.ball;if(b.owner!==p.i)return;
  const gx=attackDir(p.team)*HX;
  let tz=ZM;
  if(p.team===0){
    if(Math.abs(IN.my)>0.25)tz=ZM+(-IN.my)*(GZ1-GZ0)*0.47;
    else {const gk=st.players.find(q=>q.team===1&&q.role==='gk');tz=gk.z>ZM?GZ0+1.0:GZ1-1.0}
    if(Math.abs(IN.mx)>0.25&&Math.sign(IN.mx)!==attackDir(0)){ // aiming backwards: shoot where you face
    }
  } else {
    const gk=st.players.find(q=>q.team===0&&q.role==='gk');
    tz=gk.z>ZM?GZ0+0.9+rnd(0,0.8):GZ1-0.9-rnd(0,0.8);
    tz+=rnd(-1,1)*(1-st.diff)*1.6;
  }
  let dx=gx-b.x,dz=tz-b.z;
  if(p.team===0&&Math.hypot(IN.mx,IN.my)>0.3&&IN.mx*attackDir(0)<-0.2){dx=IN.mx;dz=-IN.my}
  const speed=(isPower?34:19+13*power)*shotMul()*(p.team===0?1:0.92+st.diff*0.1);
  const lift=isPower?1.2:(power>0.7?3.2:1.0);
  kickBall(p,dx,dz,speed,lift,'shot');
  if(isPower){b.power=true;Snd.play('power',0.7)}else b.power=false;
  if(p.team===0){st.stats.shots++;save.shots++;if(isPower){st.stats.power++;save.powerShots++}}
  st.meter=clamp(st.meter+(p.team===0?0.06:0),0,1);
}

function passBall(p){
  const b=st.ball;if(b.owner!==p.i)return;
  const mates=st.players.filter(q=>q.team===p.team&&q!==p);
  let dx=IN.mx,dz=-IN.my;const useAim=p.team===0&&Math.hypot(dx,dz)>0.3;
  if(!useAim){dx=p.face;dz=0}
  const L=Math.hypot(dx,dz)||1;dx/=L;dz/=L;
  let best=null,bs=-1e9;
  for(const m of mates){const vx=m.x-p.x,vz=m.z-p.z,d=Math.hypot(vx,vz)||1;const dot=(vx*dx+vz*dz)/d;
    const s=dot*2-d*0.02+(m.role==='gk'?-0.6:0)+(useAim?0:attackDir(p.team)*vx/d*0.6);
    if(s>bs){bs=s;best=m}}
  if(!best)return;
  const d=dist(p,best);const lead=0.25;
  const tx=best.x+best.vx*lead,tz=best.z+best.vz*lead;
  kickBall(p,tx-p.x,tz-p.z,clamp(11+d*0.55,12,22),0,'pass');
  b.passTo=best.i;
}

/* ======================= player actions ======================= */
function slideTackle(p){
  if(p.slide>0||p.stun>0||p.role==='gk')return;
  p.slide=0.42;p.pose='slide';p.slideAge=0;p.slideHit=false;
  const L=Math.hypot(p.vx,p.vz);
  if(L>0.5){p.sdx=p.vx/L;p.sdz=p.vz/L}else{p.sdx=p.face;p.sdz=0}
  Snd.play('slide',0.5,rnd(0.95,1.1));
}
function switchPlayer(){
  const b=st.ball;const fs=st.players.filter(p=>p.team===0&&p.role==='f');
  fs.sort((a,c)=>dist(a,b)-dist(c,b));
  const cur=st.players[st.ctrl];
  const nx=fs.find(p=>p!==cur)||fs[0];
  st.ctrl=nx.i;
}

/* ======================= physics ======================= */
function stepBall(dt){
  const b=st.ball;
  if(b.owner!=null){const p=st.players[b.owner];
    const fx=p.face;
    b.x=p.x+fx*1.05+p.vx*0.03;b.z=p.z+p.vz*0.05;b.y=BR;
    b.roll+=Math.hypot(p.vx,p.vz)*dt*2;
    return}
  b.vy-=22*dt;
  b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;
  b.roll+=Math.hypot(b.vx,b.vz)*dt*2;
  const wet=st.tod==='rain'?0.55:1;
  if(b.y<=BR){b.y=BR;
    if(b.vy<-1.5){b.vy=-b.vy*0.55;Snd.play('bounce',clamp(-b.vy/12,0.15,0.7),rnd(0.95,1.05))}else b.vy=0;
    const f=Math.pow(0.42*wet+0.2,dt);b.vx*=f;b.vz*=f;
    if(Math.hypot(b.vx,b.vz)<0.25){b.vx=0;b.vz=0}
  } else {const f=Math.pow(0.92,dt);b.vx*=f;b.vz*=f}
  const spd=Math.hypot(b.vx,b.vy,b.vz);
  const team=st.lastTouch;
  // far wall (brick, windows, fire escape)
  if(b.z-BR<ZF){b.z=ZF+BR;b.vz=Math.abs(b.vz)*0.78;
    if(spd>2)wallHit('far',b,spd,team)}
  // near fence
  if(b.z+BR>ZN){b.z=ZN-BR;b.vz=-Math.abs(b.vz)*0.72;
    if(spd>2){Snd.play('wall',clamp(spd/25,0.2,0.7),1.25);st.wallTouch={t:0,team}}}
  // dumpsters
  for(let di=0;di<DUMPS.length;di++){const D=DUMPS[di];
    const cx0=clamp(b.x,D.x-D.hx,D.x+D.hx),cz0=clamp(b.z,D.z-D.hz,D.z+D.hz);
    const ddx=b.x-cx0,ddz=b.z-cz0,dd=Math.hypot(ddx,ddz);
    if(dd<BR&&b.y<2.4){
      let nx,nz;
      if(dd>1e-4){nx=ddx/dd;nz=ddz/dd}else{nx=0;nz=D.z<ZM?1:-1}
      b.x=cx0+nx*(BR+0.01);b.z=cz0+nz*(BR+0.01);
      const vn=b.vx*nx+b.vz*nz;if(vn<0){b.vx-=1.7*vn*nx;b.vz-=1.7*vn*nz}
      if(spd>2.5){Snd.play('dumpster',clamp(spd/22,0.3,0.9),rnd(0.9,1.1));
        if(spd>5){addStyle(team,25,'DUMPSTER!',b.x,2.8,b.z);if(team===0){st.stats.dumpsters++;save.dumpsters++}burst(b.x,1.5,b.z,'#9ca3af',6,3)}
        st.wallTouch={t:0,team};st.shake=Math.max(st.shake,0.12)}
    }}
  // end walls and goals
  for(const s of [-1,1]){
    const line=s*HX;
    const beyond=s<0?(b.x-BR<line):(b.x+BR>line);
    if(!beyond)continue;
    const inMouth=b.z>GZ0&&b.z<GZ1&&b.y<GH;
    if(inMouth){
      if(st.phase==='play'&&((s<0&&b.x<line-0.5)||(s>0&&b.x>line+0.5))){goalScored(s>0?0:1);return}
      if(st.phase!=='play'){const back=s*(HX+1.9);if(s<0?b.x<back:b.x>back){b.x=back;b.vx=0;b.vz*=0.5}}
      continue}
    // posts
    const postHit=(Math.abs(b.z-GZ0)<BR+0.15||Math.abs(b.z-GZ1)<BR+0.15)&&b.y<GH+0.3;
    b.x=line-s*BR;b.vx=-b.vx*0.7;
    if(spd>2){
      if(postHit){Snd.play('post',0.8);floatText('POST!',b.x,3,b.z,'#fff',1);Snd.play('ooh',0.5)}
      else Snd.play('wall',clamp(spd/25,0.2,0.7),0.9);
      st.wallTouch={t:0,team}}
  }
  if(st.wallTouch){st.wallTouch.t+=dt;if(st.wallTouch.t>3)st.wallTouch=null}
  if(st.shotBy){st.shotBy.t+=dt}
}
function wallHit(side,b,spd,team){
  // which feature on the far wall?
  const w=st.windows.find(w=>Math.abs(b.x-w.x)<w.w/2+BR);
  const fire=b.x>FIRE.x0-0.5&&b.x<FIRE.x1+0.5&&b.y>2.2;
  if(w&&b.y>2.6&&b.y<6.4){
    if(spd>11&&!w.broken){w.broken=1;Snd.play('glass',0.9);addStyle(team,60,'WINDOW SMASH!',b.x,5,b.z);burst(b.x,b.y,b.z+0.3,'#dbeafe',14,5)}
    else{Snd.play('wall',0.6,1.4);if(spd>4)addStyle(team,40,'WINDOW!',b.x,5,b.z)}
    if(team===0&&spd>4){st.stats.windows++;save.windows++}
  } else if(fire&&spd>3){
    Snd.play('metal',clamp(spd/20,0.35,0.9),rnd(0.95,1.1));addStyle(team,35,'FIRE ESCAPE!',b.x,5,b.z);
    if(team===0){st.stats.fire++;save.fireEscapes++}
  } else Snd.play('wall',clamp(spd/25,0.15,0.7),1.0);
  st.wallTouch={t:0,team};
}

function goalScored(team){
  const b=st.ball;
  st.score[team]++;
  const bank=st.wallTouch&&st.wallTouch.team===team&&st.wallTouch.t<2.6;
  Snd.play('net',0.9);Snd.play('horn',0.55);
  if(team===0){Snd.play('cheerbig',0.8);st.stats.goals++}else Snd.play('groan',0.7);
  if(bank){addStyle(team,75,'BANK SHOT GOAL!',b.x,3,b.z);if(team===0){st.stats.bank++;save.bankGoals++}}
  if(b.power&&team===0)addStyle(team,30,'POWER GOAL!',b.x,4.5,b.z);
  b.vx*=0.2;b.vz*=0.2;b.owner=null;
  st.phase='goal';st.phaseT=0;st.goalFlash=1;
  banner(team===0?'GOAL!':'CPU GOAL',team===0?(bank?'BANK SHOT!':''):'',team===0?'#ffd23c':'#fca5a5',1.8);
  st.kickTeam=1-team;
  for(const p of st.players){clearTilt(p);p.pose=p.team===team?'cheer':'sad'}
  vib(team===0?80:30);
  if(st.pens){st.pens.taken[team]++;}
}

/* ======================= players: movement & AI ======================= */
function movePlayer(p,dx,dz,sp,dt){
  const L=Math.hypot(dx,dz);
  if(L>1){dx/=L;dz/=L}
  const acc=38;
  p.vx+=(dx*sp-p.vx)*Math.min(1,acc*dt/sp*sp/Math.max(1,sp)*1);
  p.vz+=(dz*sp-p.vz)*Math.min(1,acc*dt);
  p.x+=p.vx*dt;p.z+=p.vz*dt;
  if(Math.abs(dx)>0.15)p.face=dx>0?1:-1;
  p.spd=Math.hypot(p.vx,p.vz);
}
function boundPlayer(p){
  p.x=clamp(p.x,-HX-1.2,HX+1.2);p.z=clamp(p.z,ZF+0.6,ZN-0.6);
  // keep out of dumpsters
  for(const D of DUMPS){const cx0=clamp(p.x,D.x-D.hx,D.x+D.hx),cz0=clamp(p.z,D.z-D.hz,D.z+D.hz);
    const dx=p.x-cx0,dz=p.z-cz0,d=Math.hypot(dx,dz);
    const R=0.8;   // v1.0.2: body radius, re-applied after players push each other apart
    if(d<R){if(d>1e-4){p.x=cx0+dx/d*R;p.z=cz0+dz/d*R}else{p.z=D.z<ZM?D.z+D.hz+R:D.z-D.hz-R}}}
  // keep players off the near fence strip so they stand on the pitch behind it
  if(p.z>ZN-1.0)p.z=ZN-1.0;
}
const RUN_BOOST=1.2;   // v1.0.3: everyone runs about 20% faster (players asked for a bit more pace)
function baseSpeed(p){
  let s=(p.role==='gk'?4.8:7.3)*RUN_BOOST;
  if(p.team===0)s*=speedMul();else s*=0.9+st.diff*0.2;
  return s}

function predictBall(t){const b=st.ball;return {x:b.x+b.vx*t,z:b.z+b.vz*t}}

function updatePlayers(dt){
  const b=st.ball;const o=owner();
  const live=st.phase==='play';
  // choose controlled player
  if(o&&o.team===0&&o.role!=='gk')st.ctrl=o.i;
  else if(!o||o.team!==0){
    const cur=st.players[st.ctrl];
    if(!cur||cur.team!==0||cur.role==='gk'){st.ctrl=closestField(0)}
    else if(b.owner==null||o.team===1){
      // auto switch to closest fielder if clearly closer, unless recently switched manually
      st.manualSw=Math.max(0,(st.manualSw||0)-dt);
      if(!st.manualSw){const c=closestField(0);if(c!==st.ctrl&&dist(st.players[c],b)<dist(cur,b)-2.2)st.ctrl=c}
    }
  }
  for(const p of st.players){
    p.anim+=dt*(2+p.spd*1.6);
    p.kickT=Math.max(0,p.kickT-dt);
    p.cool=Math.max(0,p.cool-dt);
    if(p.dive>0&&p.role==='gk'&&p.stun>0)p.dive=Math.max(0,p.dive-dt);
    if(p.stun>0){p.stun-=dt;
      // v1.0.2: a player getting up after a slide no longer glides; only the knocked-down victim slides a little
      const damp=p.afterSlide?0.55:0.9;p.vx*=damp;p.vz*=damp;
      if(p.afterSlide&&Math.hypot(p.vx,p.vz)<1.2){p.vx=0;p.vz=0}
      p.x+=p.vx*dt;p.z+=p.vz*dt;p.pose=p.afterSlide?'getup':'stun';boundPlayer(p);
      if(p.stun<=0)p.afterSlide=false;
      continue}
    if(p.slide>0){p.slide-=dt;p.slideAge=(p.slideAge||0)+dt;const ss=13*(p.team===0?tackleMul():1);
      p.x+=p.sdx*ss*dt*(p.slide/0.42+0.3);p.z+=p.sdz*ss*dt*(p.slide/0.42+0.3);p.pose='slide';
      boundPlayer(p);checkSlide(p);
      // v1.0.2: hard cap so a slide can never keep going
      if(p.slideAge>0.6)p.slide=Math.min(p.slide,0);
      if(p.slide<=0)endSlide(p);
      continue}
    if(!live){ // walk / celebrate
      if(st.phase==='goal'){p.pose=p.pose==='cheer'||p.pose==='sad'?p.pose:'idle';movePlayer(p,0,0,1,dt)}
      else {const dx=p.hx-p.x,dz=p.hz-p.z;if(Math.hypot(dx,dz)>0.3)movePlayer(p,dx,dz,4,dt);else movePlayer(p,0,0,1,dt)}
      poseFor(p);boundPlayer(p);continue}
    if(p.role==='gk'){updateKeeper(p,dt)}
    else if(p.team===0&&p.i===st.ctrl){updateHuman(p,dt)}
    else updateAI(p,dt);
    poseFor(p);boundPlayer(p);
  }
  separate();
  // possession pickup
  if(live&&b.owner==null){
    let best=null,bd=1e9;
    for(const p of st.players){
      if(p.cool>0||p.stun>0||p.slide>0)continue;
      if(st.dog&&st.dog.has)continue;
      const d=dist(p,b);const bspd=Math.hypot(b.vx,b.vz);const reach=p.role==='gk'?(bspd>12?0.95:1.6):1.25;
      if(d<reach&&b.y<(p.role==='gk'?3.2:1.6)&&d<bd){
        // keeper catch of fast shot?
        bd=d;best=p}}
    if(best){
      const spd=Math.hypot(b.vx,b.vz);
      if(best.role==='gk'&&spd>9){
        const skill=best.team===0?0.5:0.25+st.diff*0.3;
        const beat=spd>24?0.45:spd>16?0.2:0;   // hard shots beat the keeper more often
        if((Math.random()<skill-beat)||spd<12){giveBall(best);best.holdT=1.1;best.pose='catch';Snd.play('tackle',0.5,1.3);
          if(best.team===1){floatText('SAVE!',best.x,4,best.z,'#fff',1)}else{st.stats.saves++;save.saves++;floatText('SAVE!',best.x,4,best.z,'#7cc4ff',1)}}
        else { // parry: deflect the shot wide or behind, and the keeper needs a moment to recover
          const away=Math.sign(b.z-best.z)|| (Math.random()<0.5?-1:1);
          b.vx=-Math.abs(b.vx)*0.25*attackDir(best.team)*-1;b.vz=away*rnd(7,11);b.vy=1.5;
          best.cool=0.6;Snd.play('tackle',0.5,1.1);best.dive=0.5;Snd.play('ooh',0.4)}
      } else {giveBall(best);if(best.role==='gk')best.holdT=1.0;
        if(spd>6)Snd.play('bounce',0.3,1.2)}
    }
  }
  // dribble steal: opponent touching carrier
  if(live&&b.owner!=null){const c=st.players[b.owner];
    if(c.role!=='gk')for(const p of st.players){if(p.team===c.team||p.stun>0||p.slide>0)continue;
      if(dist(p,c)<3.35&&p.cool<=0){p.press=(p.press||0)+dt;
        const chance=(p.team===1?0.35+st.diff*0.5:0.55)*dt*1.6;
        if(p.press>0.35&&Math.random()<chance){steal(p,c);p.press=0}}else p.press=0}
  }
}
function closestField(team){const b=st.ball;let best=-1,bd=1e9;st.players.forEach(p=>{if(p.team===team&&p.role==='f'){const d=dist(p,b);if(d<bd){bd=d;best=p.i}}});return best}
function steal(p,c){const b=st.ball;b.owner=null;c.cool=0.7;const dx=p.x-c.x,dz=p.z-c.z;
  b.vx=dx*3+rnd(-2,2);b.vz=dz*3+rnd(-2,2);Snd.play('tackle',0.45,1.2);
  setTimeout(()=>{},0)}
function endSlide(p){
  // v1.0.2: stand back up right after the slide instead of staying tilted, and stop the glide
  p.slide=0;p.slideAge=0;p.stun=0.22;p.afterSlide=true;p.vx=0;p.vz=0;p.pose='getup';
}
function clearTilt(p){
  p.slide=0;p.slideAge=0;p.stun=0;p.dive=0;p.afterSlide=false;p.vx=0;p.vz=0;
  if(p.pose==='slide'||p.pose==='dive'||p.pose==='stun'||p.pose==='getup')p.pose='idle';
}
function checkSlide(p){
  const b=st.ball;const o=owner();
  if(o&&o.team!==p.team&&o.role!=='gk'&&dist(p,o)<3.55*tackleMul()){
    b.owner=null;o.stun=0.8;o.cool=0.5;
    b.vx=p.sdx*9+rnd(-2,2);b.vz=p.sdz*9+rnd(-2,2);b.lastKicker=p.i;st.lastTouch=p.team;
    Snd.play('tackle',0.8);burst(o.x,0.3,o.z,'#d6d3d1',6,3);
    if(p.team===0){st.stats.tackles++;save.tackles++;addStyle(0,10,'TACKLE!',p.x,3,p.z)}
    p.slideHit=true;p.slide=Math.min(p.slide,0.05);
  } else if(!o&&b.owner==null&&dist(p,b)<1.3&&b.y<1.2){
    b.vx=p.sdx*10;b.vz=p.sdz*10;b.lastKicker=p.i;st.lastTouch=p.team;Snd.play('kick',0.5,1.1)}
}
function poseFor(p){
  if(p.slide>0){p.pose='slide';return}
  if(p.stun>0){p.pose=p.afterSlide?'getup':'stun';return}
  if(st.phase==='goal'&&(p.pose==='cheer'||p.pose==='sad'))return;
  if(p.kickT>0){p.pose='kick';return}
  if(p.role==='gk'&&p.dive>0){p.pose='dive';return}
  if(p.role==='gk'&&st.ball.owner===p.i){p.pose='hold';return}
  p.pose=p.spd>0.8?'run':'idle';
}
const SEP_X=3.15, SEP_Z=2.7;   // v1.0.2: body gap so players do not stack
function separate(){
  const P=st.players;
  for(let pass=0;pass<4;pass++){
    for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],c=P[j];
      const ddx=c.x-a.x, ddz=c.z-a.z;
      const nnx=ddx/SEP_X, nnz=ddz/SEP_Z, nd=Math.hypot(nnx,nnz);
      if(nd<1){
        let ux,uz;
        if(nd<1e-3){ux=(i%2?1:-1);uz=0;}
        else {ux=nnx/nd;uz=nnz/nd;
          // depth-aligned bodies draw on top of each other; steer the push sideways so they stand beside each other
          if(Math.abs(ddx)<2.3){const side=(ddx<0?-1:1); const w=1-Math.abs(ddx)/2.3; ux=ux*(1-w)+side*w; uz=uz*(1-w); const L=Math.hypot(ux,uz)||1; ux/=L; uz/=L;}
        }
        const need=(1-(nd<1e-3?0:nd));
        const px=ux*need*SEP_X, pz=uz*need*SEP_Z;
        const ax0=a.x,az0=a.z,cx0=c.x,cz0=c.z;
        a.x-=px/2;a.z-=pz/2;c.x+=px/2;c.z+=pz/2;
        boundPlayer(a);boundPlayer(c);
        // if one body was blocked by the fence, wall or a dumpster, move the other one the rest of the way
        const moved=Math.hypot((a.x-ax0)-(c.x-cx0),(a.z-az0)-(c.z-cz0));
        const want=Math.hypot(px,pz);
        if(moved<want-0.01){
          const rest=(want-moved)/Math.max(want,1e-3);
          const aBlocked=Math.hypot(a.x-(ax0-px/2),a.z-(az0-pz/2))>0.01;
          if(aBlocked){c.x+=px*rest;c.z+=pz*rest;boundPlayer(c)}
          else {a.x-=px*rest;a.z-=pz*rest;boundPlayer(a)}
        }
      }}
  }
}

function updateHuman(p,dt){
  const b=st.ball;
  let dx=IN.mx,dz=-IN.my;
  // while charging a shot, the stick aims instead of sprinting, so the shooter stays set
  const slow=st.charging&&b.owner===p.i?0.3:1;
  movePlayer(p,dx,dz,baseSpeed(p)*(b.owner===p.i?0.95:1)*slow,dt);
  // charge shot
  if(st.charging&&b.owner===p.i){st.charge=clamp(st.charge+dt/0.75,0,1)}
}

function best_delay(p){return p.team===0?0.05:0.2-0.1*st.diff}
function updateKeeper(p,dt){
  {const b0=st.ball;const d0=attackDir(p.team);const toward0=d0>0?b0.vx<-6:b0.vx>6;if(!(b0.owner==null&&toward0))p.react=0}
  const b=st.ball;const d=attackDir(p.team);const gx=-d*HX;
  if(b.owner===p.i){ // holding: walk a bit then distribute
    p.holdT-=dt;movePlayer(p,0,0,1,dt);
    if(p.holdT<=0){
      const mates=st.players.filter(q=>q.team===p.team&&q.role==='f');
      let best=mates[0];for(const m of mates){const press=q=>st.players.filter(e=>e.team!==p.team).reduce((s,e)=>s+1/(dist(e,q)+0.5),0);if(press(m)<press(best))best=m}
      kickBall(p,best.x-p.x+d*2,best.z-p.z,18,3.5,'pass');
    }
    return}
  const ownBall=b.owner!=null&&st.players[b.owner].team===p.team;
  // track ball z, stay near line; come out for loose balls close to goal
  let tx=gx+d*1.3,tz=clamp(ZM+(b.z-ZM)*0.45,GZ0-0.4,GZ1+0.4);
  const near=Math.abs(b.x-gx)<9;
  if(b.owner==null&&near&&!st.players.some(q=>q.team!==p.team&&dist(q,b)<dist(p,b)-1)){tx=b.x;tz=b.z}
  // dive toward incoming shot
  const toward=d>0?b.vx<-6:b.vx>6;
  if(b.owner==null&&toward&&Math.abs(b.x-gx)<14){
    // reaction delay: the keeper reads the shot a moment late, so placed shots can beat it
    p.react=(p.react||0)+dt;
    const delay=best_delay(p);
    const t=Math.abs((gx-b.x)/b.vx);const pz=b.z+b.vz*t;
    if(p.react>delay&&pz>GZ0-1.5&&pz<GZ1+1.5){tz=clamp(pz,GZ0-1,GZ1+1);if(Math.abs(tz-p.z)>1.2&&Math.abs(b.x-gx)<7&&(p.diveCool||0)<=0){p.dive=0.45;p.diveZ=Math.sign(tz-p.z);p.diveCool=1.0}}}
  p.dive=Math.max(0,p.dive-dt);
  p.diveCool=Math.max(0,(p.diveCool||0)-dt);
  const dx=tx-p.x,dz=tz-p.z;const L=Math.hypot(dx,dz);
  if(L>0.2)movePlayer(p,dx/Math.max(1,L)*Math.min(1,L*2),dz/Math.max(1,L)*Math.min(1,L*2),baseSpeed(p)*1.05,dt);else movePlayer(p,0,0,1,dt);
  p.face=d;
}

function updateAI(p,dt){
  const b=st.ball;const o=owner();const d=attackDir(p.team);
  const teamHas=o&&o.team===p.team;
  const oppHas=o&&o.team!==p.team;
  const mates=st.players.filter(q=>q.team===p.team&&q.role==='f');
  const isChaser=(()=>{if(teamHas)return false;const c=mates.slice().sort((a,c)=>dist(a,b)-dist(c,b))[0];
    if(p.team===0&&st.players[st.ctrl]&&st.players[st.ctrl].role==='f'&&(!o||o.team!==0))return p.i!==st.ctrl&&false|| (c===p&&c.i!==st.ctrl);
    return c===p})();
  let tx=p.x,tz=p.z,sp=baseSpeed(p);
  if(o===p){
    // dribble toward goal, shoot or pass
    const gx=d*HX;const goalD=Math.abs(gx-p.x);
    p.think=(p.think||0)-dt;
    const foes=st.players.filter(q=>q.team!==p.team&&q.role==='f');
    const pressed=foes.some(q=>dist(q,p)<2.6);
    if(p.think<=0){
      p.think=rnd(0.25,0.5);
      const shootRange=p.team===0?15:12+st.diff*6;
      if(goalD<shootRange&&Math.random()<(p.team===0?0.55:0.35+st.diff*0.45)){shoot(p,rnd(0.5,1),false);return}
      if(pressed){const mate=mates.find(m=>m!==p);
        if(mate&&Math.random()<0.6){passBall(p);return}}
    }
    tx=p.x+d*6;tz=p.z+(ZM-p.z)*0.08;
    // avoid nearby defender by steering
    for(const q of foes){if(dist(q,p)<4&&(q.x-p.x)*d>0){tz+=Math.sign(p.z-q.z||1)*2.5}}
  } else if(teamHas){
    // support: ahead of the ball carrier, spread across
    const c=o;const idx=mates.indexOf(p);
    tx=c.x+d*(5+idx*2);tz=idx===0?ZM-4.2:ZM+4.2;
    if(c.role==='gk'){tx=c.x+d*9;tz=idx===0?ZM-4.5:ZM+4.5}
    sp*=0.9;
  } else if(oppHas){
    const c=o;
    const chaser=mates.slice().sort((a,e)=>dist(a,c)-dist(e,c));
    const me=p.team===0?(p.i===st.ctrl?null:chaser.find(q=>q.i!==st.ctrl)):chaser[0];
    if(p.team===0?p.i!==st.ctrl&&me===p:chaser[0]===p){
      // press the carrier
      tx=c.x-d*0.6;tz=c.z;
      const dd=dist(p,c);
      if(dd<3.2&&dd>1.2&&Math.random()<dt*(p.team===1?0.6+st.diff*1.2:0.8)&&p.cool<=0){p.sdx=(c.x-p.x)/dd;p.sdz=(c.z-p.z)/dd;slideTackle(p);return}
    } else {
      // cover between ball and own goal
      const gx=-d*HX;
      tx=lerp(c.x,gx,0.45);tz=lerp(c.z,ZM,0.4)+(mates.indexOf(p)===0?-2.5:2.5);
    }
  } else {
    // loose ball
    const chase=p.team===0?(p.i!==st.ctrl&&mates.slice().sort((a,e)=>dist(a,b)-dist(e,b)).find(q=>q.i!==st.ctrl)===p):(mates.slice().sort((a,e)=>dist(a,b)-dist(e,b))[0]===p);
    if(chase||(p.team===0&&p.i!==st.ctrl&&mates.filter(q=>q.i!==st.ctrl).length===1)){const pr=predictBall(0.25);tx=pr.x;tz=pr.z}
    else{tx=lerp(b.x,-d*HX,0.4);tz=lerp(b.z,ZM,0.4)+(mates.indexOf(p)===0?-3:3)}
  }
  // CPU reaction delay-ish: slower on low difficulty
  if(p.team===1)sp*=0.86+st.diff*0.16;
  const ddx=tx-p.x,ddz=tz-p.z,L=Math.hypot(ddx,ddz);
  if(L>0.3)movePlayer(p,ddx/L*Math.min(1,L),ddz/L*Math.min(1,L),sp,dt);else movePlayer(p,0,0,1,dt);
}

/* ======================= dog ======================= */
function updateDog(dt){
  if(st.phase!=='play'){return}
  if(!st.dog){st.dogTimer-=dt;
    if(st.dogTimer<=0){const side=Math.random()<0.5?-1:1;
      st.dog={x:side*(HX-3),z:ZN+1.5,vx:0,vz:0,t:0,has:false,face:-side,state:'in',bark:0,tx:0};
      Snd.play('bark',0.8);banner('DOG ON THE PITCH!','','#fcd34d',1.2)}
    return}
  const D=st.dog,b=st.ball;D.t+=dt;D.bark-=dt;
  if(D.state==='in'){D.z-=7*dt;if(D.z<=ZN-1.2)D.state='chase'}
  else if(D.state==='chase'){
    const tx=D.has?D.tx:b.x, tz=D.has?ZM:b.z;
    const dx=tx-D.x,dz=tz-D.z,L=Math.hypot(dx,dz)||1;const sp=8.6;
    D.x+=dx/L*sp*dt;D.z+=dz/L*sp*dt;if(Math.abs(dx)>0.1)D.face=dx>0?1:-1;
    if(D.bark<=0){Snd.play('bark',0.5,rnd(0.95,1.1));D.bark=rnd(0.8,1.4)}
    if(!D.has&&L<1.2&&b.y<1.5){
      const o=owner();if(o){o.cool=0.5}
      D.has=true;b.owner=null;D.tx=D.x>0?-(HX-6):HX-6;
      floatText('DOG STEALS THE BALL!',D.x,3,D.z,'#fcd34d',1);
      if(st.lastTouch===0){} 
    }
    if(D.has){b.x=D.x+D.face*0.9;b.z=D.z;b.y=BR;b.vx=b.vz=0;
      if(Math.hypot(D.tx-D.x,ZM-D.z)<1.5||D.t>7){D.has=false;b.vx=rnd(-6,6);b.vz=rnd(-5,5);D.state='out';
        st.stats.dog++;save.dogSteals++}}
    if(D.t>6.5)D.state='out';
  } else {
    D.z+=8*dt;D.x+=D.face*2*dt;
    if(D.z>ZN+2){st.dog=null;st.dogTimer=rnd(18,30)}
  }
}

/* ======================= match flow ======================= */
function updatePlay(dt){
  st.phaseT+=dt;
  if(st.banner){st.banner.t+=dt;if(st.banner.t>st.banner.dur)st.banner=null}
  switch(st.phase){
    case 'intro':
      if(st.phaseT>1.8){st.phase='kickoff';st.phaseT=0;Snd.play('whistle',0.7)}
      break;
    case 'kickoff':
      if(st.phaseT>0.9){st.phase='play';st.phaseT=0;
        // kickoff: give ball to kicking team
        const k=st.players.find(p=>p.team===st.kickTeam&&p.role==='f'&&Math.abs(p.x)<3)||st.players.find(p=>p.team===st.kickTeam&&p.role==='f');
        giveBall(k);
        if(st.kickTeam===1){k.kickDelay=0.5}
      }
      break;
    case 'play':{
      st.clock-=dt;
      const o=owner();
      if(o&&o.team===1&&o.role==='f'&&st.kickTeam===1&&Math.abs(st.ball.x)<0.5&&o.kickDelay!=null){o.kickDelay-=dt;if(o.kickDelay<=0){passBall(o);o.kickDelay=null}}
      updatePlayers(dt);
      stepBall(dt);
      updateDog(dt);
      if(st.clock<=0&&st.phase==='play')endHalf();
      break}
    case 'goal':
      stepBall(dt);
      for(const p of st.players){p.anim+=dt*3;if(p.pose==='slide'||p.pose==='dive'||p.pose==='stun'||p.pose==='getup')clearTilt(p)}
      if(st.phaseT>2.4){
        if(st.pens){nextPenalty();break}
        resetPositions(st.kickTeam);st.phase='kickoff';st.phaseT=0;Snd.play('whistle',0.6)}
      break;
    case 'half':
      for(const p of st.players){if(p.slide>0||p.dive>0||p.stun>0||p.pose==='slide'||p.pose==='dive'||p.pose==='stun')clearTilt(p)}
      if(st.phaseT>2.2){st.half=2;st.clock=st.halfLen;resetPositions(1);st.phase='kickoff';st.phaseT=0;banner('2ND HALF','','#fff',1.4);Snd.play('whistle',0.7)}
      break;
    case 'over':
      for(const p of st.players){if(p.slide>0||p.dive>0||p.stun>0||p.pose==='slide'||p.pose==='dive'||p.pose==='stun')clearTilt(p)}
      stepBall(dt*0.3);
      if(st.phaseT>2.0)finishMatch();
      break;
  }
}
function endHalf(){
  Snd.play('whistlelong',0.7);Snd.stopLoops();
  if(st.half===1&&!st.ot){st.phase='half';st.phaseT=0;banner('HALF TIME',st.score[0]+' - '+st.score[1],'#fff',2);return}
  if(st.score[0]===st.score[1]){
    if(!st.ot){st.ot=true;st.half=3;st.clock=FAST?8:30;resetPositions(0);st.phase='kickoff';st.phaseT=0;banner('SUDDEN DEATH!','Next goal wins','#ffd23c',2);return}
    // still tied: style points decide
    st.phase='over';st.phaseT=0;banner('FULL TIME','','#fff',2);return}
  st.phase='over';st.phaseT=0;banner('FULL TIME',st.score[0]+' - '+st.score[1],'#fff',2);
}
function nextPenalty(){}

function finishMatch(){
  if(st.mode!=='play')return;
  st.mode='result';st.phase='done';HUD.show(false);Snd.stopLoops();st.floats=[];st.banner=null;st.dog=null;
  const you=st.score[0],cpu=st.score[1];
  let won=you>cpu,draw=false;
  if(you===cpu){if(st.style[0]>st.style[1])won=true;else if(st.style[0]===st.style[1])draw=true}
  save.games++;save.played++;
  if(won)save.wins++;else if(draw)save.draws++;else save.losses++;
  save.goalsFor+=you;save.goalsAgainst+=cpu;
  save.bestStyle=Math.max(save.bestStyle,st.style[0]);
  if(won)save.bestWinMargin=Math.max(save.bestWinMargin,you-cpu);
  let stars=0;
  if(won){stars=1;if(you-cpu>=2||st.style[0]>=200)stars=2;if(you-cpu>=3||(cpu===0&&you>0))stars=3}
  let coins=Math.round(20+you*12+st.style[0]/8+(won?60:draw?25:10)+stars*15);
  const res={won,draw,stars,you,cpu,style:st.style[0],cpuStyle:st.style[1],newBest:false,unlocked:-1,gearUnlocked:[],styleWin:you===cpu&&won};
  if(st.mode2==='season'){
    if(won){
      save.stars[st.match]=Math.max(save.stars[st.match],stars);
      if(st.match+1<NM&&save.unlocked<st.match+2){save.unlocked=st.match+2;res.unlocked=st.match+1}
      if(st.match===NM-1&&!save.seasonDone){save.seasonDone=1;coins+=300}
      save.seasonWins=Math.max(save.seasonWins,save.stars.filter(s=>s>0).length);
    }
  } else {
    if(won){st.endless.round++;res.endlessWin=true}
    else{res.endlessOver=true;if(st.endless.round>save.endlessBest){save.endlessBest=st.endless.round;res.newBest=true}save.endlessRuns++}
  }
  if(totalStars()>=12&&!save.outfits.includes(1)){save.outfits.push(1);res.gearUnlocked.push('DUMPSTER GREEN KIT')}
  st.coinsEarned=coins;save.coins+=coins;
  st.result=res;persist();
  Snd.play(won?'cheerbig':'buzzer',0.7);
  UI.result();
}
function totalStars(){return save.stars.reduce((a,b)=>a+b,0)}

/* ======================= view / projection ======================= */
const V={w:0,h:0,dpr:1,fx:0,fw:0,s:1,sy:1,horizon:0,zc:26,yc:15,phone:true,camX:0,halfVis:30};
function resize(){
  const w=window.innerWidth,h=window.innerHeight;V.w=w;V.h=h;
  V.dpr=Math.min(2,window.devicePixelRatio||1);
  cv.width=Math.round(w*V.dpr);cv.height=Math.round(h*V.dpr);
  V.phone=(w/h)<1.15;
  V.fw=w;   // the alley is wide, so use the full width
  V.fx=(w-V.fw)/2;
  document.documentElement.style.setProperty('--fx',V.fx+'px');
  document.documentElement.style.setProperty('--rx',(w-V.fx-V.fw)+'px');
  for(const el of document.querySelectorAll('.side'))el.style.display='none';
  V.zc=26;V.yc=15;
  const topY=h*(V.phone?0.30:0.12), botY=h*(V.phone?0.70:0.84);
  const kN=1/(ZN+2.2+V.zc), kF=1/(ZF-0.2+V.zc);
  // top of far wall ~ y=11
  const wallTop=11.5;
  // botY = horizon + yc*s*kN ; topY = horizon + (yc-wallTop)*s*kF
  V.s=(botY-topY)/(V.yc*kN-(V.yc-wallTop)*kF);
  V.horizon=botY-V.yc*V.s*kN;
  const kw=V.s/(ZM+V.zc);
  const halfW=HX+3.2;
  V.halfVis=halfW;
  if(V.phone){
    // portrait: show about 27 units of alley width and let the camera follow the ball
    const kWant=(V.fw*0.98)/(2*13.5);
    V.s*=kWant/kw;
    const kN2=1/V.zc;   // near edge z = ZN+2.2 -> d = V.zc
    V.horizon=h*0.66-V.yc*V.s*kN2;
    V.halfVis=V.fw/2/(V.s/(ZM+V.zc));
    // v1.0.1: stretch the alley vertically so the pitch fills the tall empty sky,
    // from just under the scoreboard down to just above the touch buttons
    V.sy=V.s*1.7;
    V.horizon=h*0.705-V.yc*V.sy/V.zc;
  } else { if(2*halfW*kw>V.fw*0.99){const f=V.fw*0.99/(2*halfW*kw);V.s*=f;V.horizon=botY-V.yc*V.s*kN;}
    // v1.0.1: desktop/landscape - taller alley, and bring the near fence up onto the screen
    V.sy=V.s*1.45;
    V.horizon=h*0.965-V.yc*V.sy/V.zc; }
  bg=null}
window.addEventListener('resize',resize);
function proj(x,y,z){const d=(ZN+2.2-z)+V.zc;   // larger z = nearer the camera
const k=V.s/d,ky=(V.sy||V.s)/d;return {x:V.fx+V.fw/2+(x-V.camX)*k,y:V.horizon+(V.yc-y)*ky,k,ky}}
function quad(pts,fill,stroke,lw){cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y));cx.closePath();if(fill){cx.fillStyle=fill;cx.fill()}if(stroke){cx.strokeStyle=stroke;cx.lineWidth=lw||1;cx.stroke()}}
function ell(x,y,rx,ry,fill){cx.beginPath();cx.ellipse(x,y,Math.max(0.1,rx),Math.max(0.1,ry),0,0,TAU);if(fill){cx.fillStyle=fill;cx.fill()}}
function rrect(x,y,w,h,r,fill){r=Math.min(r,Math.abs(w)/2,Math.abs(h)/2);cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath();if(fill){cx.fillStyle=fill;cx.fill()}}
function text(t,x,y,size,fill,stroke,align){cx.font=size+'px '+FONT;cx.textAlign=align||'center';cx.textBaseline='middle';
  if(stroke){cx.lineWidth=Math.max(2,size*0.16);cx.strokeStyle=stroke;cx.lineJoin='round';cx.strokeText(t,x,y)}cx.fillStyle=fill;cx.fillText(t,x,y)}
function groundPoly(pts,fill,stroke,lw){quad(pts.map(p=>proj(p[0],0,p[1])),fill,stroke,lw)}
function P(x,y,z){return proj(x,y,z)}

/* ---------- background ---------- */
let bg=null;
const TOD={
  day:{sky:['#4aa3ee','#c8e9ff'],wall:'#9d4b3a',wallD:'#7a3829',mortar:'rgba(60,25,15,.35)',ground:'#6b6f78',ground2:'#5b5f68',light:0},
  sunset:{sky:['#5b3f8f','#f6a15a'],wall:'#9a4a3c',wallD:'#74352a',mortar:'rgba(60,25,15,.35)',ground:'#6a6470',ground2:'#58525e',light:0.15},
  night:{sky:['#070d26','#1c2a55'],wall:'#5e3330',wallD:'#452422',mortar:'rgba(20,8,6,.45)',ground:'#3e4350',ground2:'#343945',light:0.6},
  rain:{sky:['#4b5a6b','#8d9bab'],wall:'#7d4338',wallD:'#5e3028',mortar:'rgba(40,15,10,.4)',ground:'#4d525c',ground2:'#41464f',light:0.1}};
function buildBg(){
  bg=document.createElement('canvas');bg.width=cv.width;bg.height=cv.height;
  const c=bg.getContext('2d');const d=V.dpr;c.setTransform(d,0,0,d,0,0);
  const T=TOD[st.tod]||TOD.day;
  const wallBase=proj(0,0,ZF).y, wallTop=proj(0,10.5,ZF).y;
  let g=c.createLinearGradient(0,0,0,wallTop+30);g.addColorStop(0,T.sky[0]);g.addColorStop(1,T.sky[1]);
  c.fillStyle=g;c.fillRect(0,0,V.w,V.h);
  if(st.tod==='night'){c.fillStyle='#fff';for(let i=0;i<50;i++){const x=(i*97.3)%V.w,y=(i*53.7)%Math.max(10,wallTop);c.globalAlpha=0.4+(i%3)*0.2;c.fillRect(x,y,1.6,1.6)}c.globalAlpha=1;
    c.fillStyle='#f6f1d0';c.beginPath();c.arc(V.fx+V.fw*0.8,wallTop*0.35,Math.max(8,V.fw*0.025),0,TAU);c.fill()}
  else if(st.tod!=='rain'){c.fillStyle='rgba(255,255,255,.75)';for(const [fx,fy,s] of [[0.15,0.35,1],[0.55,0.2,0.7],[0.85,0.45,0.9]]){const x=V.fx+V.fw*fx,y=wallTop*fy,r=V.fw*0.035*s;c.beginPath();c.arc(x,y,r,0,TAU);c.arc(x+r,y+r*0.2,r*0.8,0,TAU);c.arc(x-r,y+r*0.2,r*0.7,0,TAU);c.fill()}}
  // rooftop silhouettes above wall
  c.fillStyle=st.tod==='night'?'#141a30':'rgba(70,80,100,.55)';
  for(let i=0;i<7;i++){const x=i*V.w/6-20,hh=18+(i*37)%30;c.fillRect(x,wallTop-hh+6,V.w/9,hh)}
  // far brick wall
  const X0=-HX-4,X1=HX+4;
  const wl=proj(X0,0,ZF),wr=proj(X1,0,ZF),wt=proj(0,10.5,ZF);
  g=c.createLinearGradient(0,wt.y,0,wl.y);g.addColorStop(0,T.wall);g.addColorStop(1,T.wallD);
  c.fillStyle=g;c.fillRect(0,wt.y,V.w,wl.y-wt.y+1);
  // bricks
  const rows=14;const rh=(wl.y-wt.y)/rows;
  c.strokeStyle=T.mortar;c.lineWidth=1;
  for(let r=0;r<=rows;r++){const y=wt.y+r*rh;c.beginPath();c.moveTo(0,y);c.lineTo(V.w,y);c.stroke();
    const off=(r%2)*wl.k*0.9;for(let x=-2;x<HX+4;x+=1.8){for(const sx of [x,-x]){const px=proj(sx,0,ZF).x+off;c.beginPath();c.moveTo(px,y);c.lineTo(px,y+rh);c.stroke()}}}
  // wall top coping
  c.fillStyle=shade(T.wall,0.25);c.fillRect(0,wt.y-Math.max(3,wl.k*0.35),V.w,Math.max(3,wl.k*0.35));
  // drain pipes
  for(const px of [-20.5,20.5]){const a=proj(px,10.5,ZF+0.05),b=proj(px,0,ZF+0.05);c.fillStyle='#4b5563';c.fillRect(a.x-a.k*0.18,a.y,a.k*0.36,b.y-a.y);
    c.fillStyle='rgba(255,255,255,.15)';c.fillRect(a.x-a.k*0.14,a.y,a.k*0.1,b.y-a.y)}
  // windows
  for(const w of st.windows)drawWindow(c,w,T);
  drawFireEscape(c,T);
  // graffiti
  c.save();c.globalAlpha=0.75;const gp=proj(-21.2,2.2,ZF+0.02);c.font=Math.max(10,gp.k*1.5)+'px '+FONT;c.fillStyle='#f472b6';c.fillText('ALLEY',gp.x,gp.y);
  const gp2=proj(21.0,2.0,ZF+0.02);c.font=Math.max(10,gp2.k*1.3)+'px '+FONT;c.fillStyle='#38bdf8';c.fillText('FUTSAL',gp2.x,gp2.y);c.restore();
  // lamps at night
  if(T.light>0.3){for(const lx of [-12,12]){const a=proj(lx,9.2,ZF+0.1);const rg=c.createRadialGradient(a.x,a.y,0,a.x,a.y,a.k*9);rg.addColorStop(0,'rgba(255,230,150,.55)');rg.addColorStop(1,'rgba(255,230,150,0)');c.fillStyle=rg;c.fillRect(a.x-a.k*9,a.y-a.k*9,a.k*18,a.k*18);
    c.fillStyle='#fde68a';c.beginPath();c.arc(a.x,a.y,a.k*0.45,0,TAU);c.fill()}}
  // ground: asphalt
  g=c.createLinearGradient(0,wallBase,0,V.h);g.addColorStop(0,T.ground);g.addColorStop(1,T.ground2);
  c.fillStyle=g;c.fillRect(0,wallBase-1,V.w,V.h-wallBase+1);
  // pavement texture specks
  c.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<160;i++){const x=((i*131.7)%(HX*2+6))-HX-3,z=ZF+((i*47.3)%100)/100*(ZN-ZF);const p=proj(x,0,z);c.fillRect(p.x,p.y,Math.max(1,p.k*0.12),Math.max(1,p.k*0.06))}
  // cracks
  c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=1.5;
  for(const [x,z] of [[-14,8],[5,13],[-3,4],[17,6]]){const p=proj(x,0,z);c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x+p.k*1.2,p.y+p.k*0.5);c.lineTo(p.x+p.k*2.2,p.y+p.k*0.2);c.stroke()}
  if(st.tod==='rain'){c.fillStyle='rgba(180,210,240,.10)';for(const [x,z,r] of [[-8,11,3],[9,6,2.5],[2,14,3.5]]){const p=proj(x,0,z);c.beginPath();c.ellipse(p.x,p.y,r*p.k,r*p.k*0.35,0,0,TAU);c.fill()}}
  // painted court lines
  c.strokeStyle='rgba(255,255,255,.7)';
  const lw=Math.max(1.5,proj(0,0,ZM).k*0.12);c.lineWidth=lw;
  const line=(pts)=>{c.beginPath();pts.forEach((p,i)=>{const q=proj(p[0],0,p[1]);i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y)});c.stroke()};
  line([[-HX,ZF],[-HX,ZN]]);line([[HX,ZF],[HX,ZN]]);
  line([[0,ZF],[0,ZN]]);
  c.beginPath();{const q=proj(0,0,ZM),k=q.k;c.ellipse(q.x,q.y,3.2*k,3.2*k*0.42,0,0,TAU)}c.stroke();
  for(const s of [-1,1]){
    // penalty area
    line([[s*HX,ZF+2.2],[s*(HX-6.5),ZF+2.2],[s*(HX-6.5),ZN-2.2],[s*HX,ZN-2.2]]);
    const q=proj(s*(HX-4.2),0,ZM);c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.arc(q.x,q.y,q.k*0.18,0,TAU);c.fill();
  }
  // wall base shadow
  c.fillStyle='rgba(0,0,0,.22)';const sb=proj(0,0,ZF+0.6);c.fillRect(0,wallBase,V.w,sb.y-wallBase);
}
function drawWindow(c,w,T){
  const x0=w.x-w.w/2,x1=w.x+w.w/2,y0=3.0,y1=6.6;
  const a=proj(x0,y1,ZF+0.03),b=proj(x1,y0,ZF+0.03);
  c.fillStyle='#5b3a2a';c.fillRect(a.x-a.k*0.18,a.y-a.k*0.18,b.x-a.x+a.k*0.36,b.y-a.y+a.k*0.36);
  if(w.broken){c.fillStyle='#0b1020';c.fillRect(a.x,a.y,b.x-a.x,b.y-a.y);
    c.fillStyle='rgba(200,225,255,.55)';c.beginPath();c.moveTo(a.x,a.y);c.lineTo(a.x+(b.x-a.x)*0.3,a.y);c.lineTo(a.x+(b.x-a.x)*0.12,a.y+(b.y-a.y)*0.35);c.closePath();c.fill();
    c.beginPath();c.moveTo(b.x,b.y);c.lineTo(b.x-(b.x-a.x)*0.35,b.y);c.lineTo(b.x-(b.x-a.x)*0.1,b.y-(b.y-a.y)*0.4);c.closePath();c.fill();
  } else {
    const g=c.createLinearGradient(a.x,a.y,b.x,b.y);
    if(st.tod==='night'){g.addColorStop(0,'#fde68a');g.addColorStop(1,'#f59e0b')}else{g.addColorStop(0,'#d7f0ff');g.addColorStop(0.5,'#8fc6ea');g.addColorStop(1,'#5a9bc8')}
    c.fillStyle=g;c.fillRect(a.x,a.y,b.x-a.x,b.y-a.y);
    c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.moveTo(a.x,b.y);c.lineTo(a.x+(b.x-a.x)*0.45,a.y);c.lineTo(a.x+(b.x-a.x)*0.65,a.y);c.lineTo(a.x+(b.x-a.x)*0.2,b.y);c.closePath();c.fill();
  }
  c.strokeStyle='#e7d8c8';c.lineWidth=Math.max(1.5,a.k*0.1);
  c.beginPath();c.moveTo((a.x+b.x)/2,a.y);c.lineTo((a.x+b.x)/2,b.y);c.moveTo(a.x,(a.y+b.y)/2);c.lineTo(b.x,(a.y+b.y)/2);c.stroke();
  c.fillStyle='#6b7280';c.fillRect(a.x-a.k*0.3,b.y,b.x-a.x+a.k*0.6,a.k*0.22);
}
function drawFireEscape(c,T){
  const x0=FIRE.x0,x1=FIRE.x1;const col='#1b1f27',col2='#c4ccd6';
  for(const [ya,yb] of [[3.0,5.2],[6.0,8.2]]){
    const a=proj(x0,yb,ZF+0.05),b=proj(x1,ya,ZF+0.05);
    // platform
    c.fillStyle=col;c.fillRect(a.x,b.y-a.k*0.12,b.x-a.x,a.k*0.22);
    // railing
    c.strokeStyle=col2;c.lineWidth=Math.max(1.5,a.k*0.1);
    const ry=b.y-a.k*1.0;
    c.beginPath();c.moveTo(a.x,ry);c.lineTo(b.x,ry);c.stroke();
    for(let x=x0;x<=x1+0.01;x+=0.6){const p=proj(x,0,ZF+0.05);c.beginPath();c.moveTo(p.x,ry);c.lineTo(p.x,b.y);c.stroke()}
  }
  // stairs diagonal
  c.strokeStyle='#e5e7eb';const s1=proj(x1-0.3,5.2,ZF+0.05),s2=proj(x0+0.3,3.0,ZF+0.05);
  c.lineWidth=Math.max(1.5,s1.k*0.12);c.beginPath();c.moveTo(s1.x,s1.y);c.lineTo(s2.x,s2.y);c.stroke();
  const l1=proj(x0+0.4,8.2,ZF+0.05),l2=proj(x0+0.4,10.4,ZF+0.05);c.beginPath();c.moveTo(l1.x,l1.y);c.lineTo(l2.x,l2.y);c.moveTo(l1.x+l1.k*0.6,l1.y);c.lineTo(l2.x+l2.k*0.6,l2.y);c.stroke();
  // door behind
  const d1=proj(x0+1.4,5.2,ZF+0.04),d2=proj(x0+2.8,3.05,ZF+0.04);c.fillStyle='#3f2a1d';c.fillRect(d1.x,d1.y,d2.x-d1.x,d2.y-d1.y);
}

/* ---------- props drawn in depth ---------- */
function drawDumpster(D){
  const x0=D.x-D.hx,x1=D.x+D.hx,z0=D.z-D.hz,z1=D.z+D.hz,h=2.2*PROP;
  const col=D.z<ZM?'#2f7d4f':'#2b5f8f',colD=shade(col,-0.3),colL=shade(col,0.2);
  // front face
  quad([P(x0,0,z1),P(x1,0,z1),P(x1,h,z1),P(x0,h,z1)],col);
  // ridges
  const k=P(D.x,0,z1).k;cx.strokeStyle='rgba(0,0,0,.25)';cx.lineWidth=Math.max(1,k*0.06);
  for(let x=x0+0.6;x<x1;x+=0.7){const a=P(x,0.3,z1),b=P(x,h-0.3,z1);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}
  // top
  quad([P(x0,h,z0),P(x1,h,z0),P(x1,h,z1),P(x0,h,z1)],colL);
  // lid slightly open
  quad([P(x0,h,z0),P(x1,h,z0),P(x1,h+0.7*PROP,z0-0.1),P(x0,h+0.7*PROP,z0-0.1)],colD);
  // side
  const sx=D.x<0?x1:x0;
  quad([P(sx,0,z0),P(sx,0,z1),P(sx,h,z1),P(sx,h,z0)],colD);
  // wheels
  for(const wx of [x0+0.4,x1-0.4]){const p=P(wx,0.15,z1+0.01);ell(p.x,p.y,p.k*0.18,p.k*0.18,'#111827')}
}
function drawGoal(s){
  const x=s*HX,back=s*(HX+2.2*PROP);
  const net='rgba(255,255,255,.55)';
  // net back
  cx.strokeStyle=net;cx.lineWidth=1;
  const step=0.55;
  for(let z=GZ0;z<=GZ1+0.01;z+=step){const a=P(back,0,z),b=P(back,GH,z);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}
  for(let y=0;y<=GH+0.01;y+=step){const a=P(back,y,GZ0),b=P(back,y,GZ1);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}
  // side nets
  for(const z of [GZ0,GZ1]){
    for(let y=0;y<=GH+0.01;y+=step){const a=P(x,y,z),b=P(back,y,z);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}
    for(let t=0;t<=1.01;t+=0.25){const xx=lerp(x,back,t);const a=P(xx,0,z),b=P(xx,GH,z);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}
    // top side bar
  }
  // posts and crossbar
  const post='#f8fafc';
  for(const z of [GZ0,GZ1]){const a=P(x,0,z),b=P(x,GH,z);cx.strokeStyle='rgba(0,0,0,.35)';cx.lineWidth=Math.max(3,a.k*0.26);cx.beginPath();cx.moveTo(a.x+1,a.y);cx.lineTo(b.x+1,b.y);cx.stroke();
    cx.strokeStyle=post;cx.lineWidth=Math.max(2.5,a.k*0.2);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke();
    const c1=P(back,GH,z);cx.strokeStyle='#e2e8f0';cx.lineWidth=Math.max(1.5,a.k*0.12);cx.beginPath();cx.moveTo(b.x,b.y);cx.lineTo(c1.x,c1.y);cx.stroke()}
  const a=P(x,GH,GZ0),b=P(x,GH,GZ1);cx.strokeStyle=post;cx.lineWidth=Math.max(2.5,a.k*0.2);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke();
}
function drawNearFence(){
  const z=ZN+0.3;const h=3.0;
  const a=P(-HX-4,0,z),b=P(HX+4,0,z),t=P(0,h,z);
  cx.save();
  cx.strokeStyle='rgba(210,220,230,.38)';cx.lineWidth=1;
  const span=a.k*0.55;
  for(let x=-HX-4;x<HX+4;x+=0.55){const p0=P(x,0,z),p1=P(x+h*0.9,h,z),q1=P(x+h*0.9,0,z),q0=P(x,h,z);
    cx.beginPath();cx.moveTo(p0.x,p0.y);cx.lineTo(p1.x,p1.y);cx.stroke();
    cx.beginPath();cx.moveTo(q0.x,q0.y);cx.lineTo(q1.x,q1.y);cx.stroke()}
  cx.strokeStyle='rgba(160,170,185,.8)';cx.lineWidth=Math.max(2,a.k*0.12);
  cx.beginPath();cx.moveTo(t.x-V.w,t.y);cx.lineTo(t.x+V.w,t.y);cx.stroke();
  for(let x=-HX-3;x<=HX+3;x+=6){const p=P(x,0,z),q=P(x,h+0.2,z);cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}
  cx.restore();
}
function drawEndFence(s){
  // chain fence behind goal at ends, above goal height
}

/* ---------- ball ---------- */
function drawBall(){
  const b=st.ball;if(!b)return;const S=ballSkin();
  const gp=P(b.x,0,b.z);ell(gp.x,gp.y,BR*1.25*gp.k*(1+b.y*0.05),BR*0.5*gp.k,'rgba(0,0,0,'+(0.3/(1+b.y*0.3))+')');
  const p=P(b.x,b.y,b.z),r=BR*p.k*1.15;
  const g=cx.createRadialGradient(p.x-r*0.35,p.y-r*0.4,r*0.1,p.x,p.y,r);
  g.addColorStop(0,'#ffffff');g.addColorStop(0.35,S.c);g.addColorStop(1,S.d);
  cx.beginPath();cx.arc(p.x,p.y,r,0,TAU);cx.fillStyle=g;cx.fill();cx.strokeStyle='rgba(20,20,30,.6)';cx.lineWidth=Math.max(0.8,r*0.07);cx.stroke();
  // pentagon pattern rotating
  cx.save();cx.beginPath();cx.arc(p.x,p.y,r,0,TAU);cx.clip();
  const rot=b.roll||0;
  cx.fillStyle=S.line;
  const pent=(x,y,rr,a)=>{cx.beginPath();for(let i=0;i<5;i++){const t=a+i*TAU/5-Math.PI/2;const px=x+Math.cos(t)*rr,py=y+Math.sin(t)*rr;i?cx.lineTo(px,py):cx.moveTo(px,py)}cx.closePath();cx.fill()};
  pent(p.x+Math.sin(rot)*r*0.3,p.y+Math.cos(rot*0.7)*r*0.15,r*0.36,rot);
  for(let i=0;i<5;i++){const t=rot+i*TAU/5;const x=p.x+Math.cos(t)*r*0.95,y=p.y+Math.sin(t)*r*0.95;pent(x,y,r*0.3,t)}
  cx.restore();
  if(b.power&&b.owner==null){cx.save();cx.globalCompositeOperation='lighter';const fg=cx.createRadialGradient(p.x,p.y,r*0.5,p.x,p.y,r*2.2);fg.addColorStop(0,'rgba(255,200,80,.6)');fg.addColorStop(1,'rgba(255,80,0,0)');cx.fillStyle=fg;cx.beginPath();cx.arc(p.x,p.y,r*2.2,0,TAU);cx.fill();cx.restore()}
}

/* ---------- characters: illustrated adult players (~7.3 heads tall), Cul-de-Sac Sluggers v1.0.1 style ---------- */
const CH_OL='rgba(26,20,38,.62)';
const PLAYER_DRAW=0.66;   // v1.0.1: players drawn smaller so they fit the alley and have room to move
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
function chChain(pts,ws,c,shadeC,ol,olw){
  const {Lf,Rt,Nn}=chChainGeo(pts,ws);
  cx.beginPath();Lf.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));
  for(let i=Rt.length-1;i>=0;i--)cx.lineTo(Rt[i][0],Rt[i][1]);cx.closePath();
  const p0=pts[0],w0=ws[0],n0=Nn[0];
  const g=cx.createLinearGradient(p0[0]+n0[0]*w0,p0[1]+n0[1]*w0,p0[0]-n0[0]*w0,p0[1]-n0[1]*w0);
  g.addColorStop(0,c);g.addColorStop(0.5,c);g.addColorStop(1,shadeC);
  cx.fillStyle=g;cx.fill();
  if(ol){cx.strokeStyle=ol;cx.lineWidth=olw;cx.lineJoin='round';cx.stroke()}
  return {Lf,Rt,Nn}}
function chAlong(pts,t){const seg=(pts.length-1)*t,i=Math.min(pts.length-2,Math.floor(seg)),f=seg-i;return [pts[i][0]+(pts[i+1][0]-pts[i][0])*f,pts[i][1]+(pts[i+1][1]-pts[i][1])*f]}
const SKINS=[['#f0c49a','#c68f63','#f8d8b8'],['#e6b386','#bf835a','#f4cba2'],['#c68a5c','#9a6238','#dba77c'],['#a56a43','#7a4a2a','#bf845c'],['#8d5a3b','#643c24','#a8704c'],['#d9a276','#b07a50','#ecc09a']];
const HAIRS=['#3e2614','#1c120c','#5a3a1e','#2a1a10','#6b4423','#4a4a4a'];

/* Draw an adult soccer player standing at world (x,z).
   o: kit, skin, pose (idle|run|kick|slide|stun|dive|hold|catch|cheer|sad), t, face, num, gk, scale, hair */
function drawPlayer(x,z,o){
  const p=proj(x,0,z),k=p.k;
  const S=k*PLAYER_DRAW*(o.scale||1),u=v=>v*S,ol=Math.max(0.6,0.055*S);
  const kit=o.kit,sk=SKINS[(o.skin||0)%SKINS.length];const SK=sk[0],SKS=sk[1],SKH=sk[2];
  const hair=HAIRS[(o.hair!=null?o.hair:(o.skin||0))%HAIRS.length];
  const pose=o.pose||'idle';
  const t=o.t||0;if(!isFinite(x)||!isFinite(z)||!isFinite(k)){return}
  const face=(o.face||1)<0?-1:1;
  cx.save();cx.translate(p.x,p.y);
  // v1.0.2: side view. The figure is drawn facing right and flipped to face the direction of travel.
  // v1.0.4: slide and dive are drawn as their own low poses instead of tipping the standing figure over
  if(pose==='slide'){cx.translate(u(0.1),0)}
  else if(pose==='dive'){cx.translate(0,0)}
  else if(pose==='stun'){cx.rotate(-face*0.45)}
  else if(pose==='getup'){cx.rotate(-face*0.28)}
  if(face<0)cx.scale(-1,1);
  ell(0.1*S,0.1*S,2.0*S,0.5*S,'rgba(0,0,0,.24)');
  const gk=!!o.gk;
  const J=gk?'#facc15':kit.j,JS=gk?'#b8860b':kit.js,JH=gk?'#fef08a':kit.jh,TR=gk?'#1f2937':kit.trim;
  const SH=kit.shorts,SHS=kit.shortsS,SO=gk?'#1f2937':kit.socks,SOS=shade(SO,-0.3);
  const run=pose==='run';
  const sw=run?Math.sin(t*2.2):0;
  const idle=!run&&(pose==='idle');
  const bob=run?Math.abs(Math.cos(t*2.2))*0.28:0;   // v1.0.4: runners rise and fall with each stride
  const sway=idle?Math.sin(st.anim*1.7+(o.skin||0)):0;
  const breathe=Math.sin(st.anim*2.2+(o.skin||0))*0.05;
  const cleat=(sx,sy,rot,col)=>{cx.save();cx.translate(u(sx),u(sy||0));cx.rotate(rot||0);
    chPolyPath([[u(-0.45),u(-0.48)],[u(0.25),u(-0.5)],[u(0.78),u(-0.14)],[u(0.72),u(0.02)],[u(-0.48),u(0.02)]]);
    cx.fillStyle=chGrad(0,u(-0.5),0,0,[[0,col||'#3b4252'],[0.6,'#1f2430'],[1,'#0b0d12']]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
    chStroke([[u(-0.46),u(0.01)],[u(0.7),u(0.01)]],'#e5e7eb',Math.max(0.6,0.06*S));
    cx.restore()};
  // legs in profile: hip -> knee (knee bends forward, +x) -> ankle, foot points forward
  const hipY=-6.0;
  let farLeg,nearLeg,farFoot,nearFoot;
  if(pose==='slide'){
    // v1.0.4: seated slide, lead leg stretched forward along the ground, trailing leg tucked
    farLeg=[[u(-0.95),u(-2.15)],[u(-2.2),u(-1.25)],[u(-1.5),u(-0.45)]];farFoot=[-1.5,-0.45];
    nearLeg=[[u(-0.75),u(-2.05)],[u(1.25),u(-1.15)],[u(3.2),u(-0.5)]];nearFoot=[3.2,-0.5];
  } else if(pose==='kick'){
    farLeg=[[u(-0.1),u(hipY)],[u(-0.35),u(-3.3)],[u(-0.45),u(-0.45)]];farFoot=[-0.45,-0.45];
    nearLeg=[[u(0.15),u(hipY)],[u(1.25),u(-3.9)],[u(2.15),u(-2.6)]];nearFoot=[2.15,-2.6];
  } else if(pose==='dive'){
    // v1.0.4: keeper stretched out horizontally, legs trailing behind with knees bent
    farLeg=[[u(-1.55),u(-3.05)],[u(-3.1),u(-2.35)],[u(-4.4),u(-3.25)]];farFoot=[-4.4,-3.25];
    nearLeg=[[u(-1.45),u(-2.9)],[u(-2.9),u(-1.7)],[u(-4.3),u(-2.35)]];nearFoot=[-4.3,-2.35];
  } else {
    const a=run?sw:0;
    const fLift=run?Math.max(0,-sw)*1.15:0, nLift=run?Math.max(0,sw)*1.15:0;
    // far leg swings opposite the near leg; knee always sits forward of the hip-ankle line
    const fHip=-0.12, nHip=0.12;
    const fAnkle=fHip-a*1.6, nAnkle=nHip+a*1.6;   // v1.0.4: longer stride
    const fKnee=(fHip+fAnkle)/2+0.42+Math.abs(a)*0.1, nKnee=(nHip+nAnkle)/2+0.42+Math.abs(a)*0.1;
    farLeg=[[u(fHip),u(hipY)],[u(fKnee),u(-3.3-fLift*0.5)],[u(fAnkle),u(-0.42-fLift)]];farFoot=[fAnkle,-0.42-fLift];
    nearLeg=[[u(nHip),u(hipY)],[u(nKnee),u(-3.3-nLift*0.5)],[u(nAnkle),u(-0.42-nLift)]];nearFoot=[nAnkle,-0.42-nLift];
  }
  const leg=(lg,foot,skin,sock,dark)=>{
    chChain(lg,[u(0.6),u(0.44),u(0.32)],skin,shade(skin,-0.18),CH_OL,ol);
    const a2=chAlong(lg,0.5),b2=chAlong(lg,0.76),c2=chAlong(lg,1.0);
    chChain([a2,b2,c2],[u(0.43),u(0.37),u(0.32)],sock,shade(sock,-0.2),CH_OL,ol*0.9);
    const t1=chAlong(lg,0.5),t2=chAlong(lg,0.6);chChain([t1,t2],[u(0.45),u(0.43)],TR,shade(TR,-0.2));
    cleat(foot[0]+0.05,foot[1]+0.42,0,dark);
  };
  leg(farLeg,farFoot,SKS,SOS,'#2b3140');
  leg(nearLeg,nearFoot,SK,SO,'#3b4252');
  // v1.0.4: for the slide and the dive the upper body is laid back or stretched forward from the hips,
  // while the legs stay in ground space, so the figure is no longer a standing sprite tipped over.
  const upperLow=(pose==='slide'||pose==='dive');
  if(upperLow){cx.save();
    if(pose==='slide'){cx.translate(u(-0.85),u(-2.15));cx.rotate(-1.0);cx.translate(0,u(6.0))}
    else {cx.translate(u(-1.55),u(-3.05));cx.rotate(1.32);cx.translate(0,u(6.0))}}
  // shorts in profile
  chPolyPath([[u(-0.95),u(-7.1)],[u(0.95),u(-7.1)],[u(1.05),u(-5.25)],[u(-1.0),u(-5.25)]]);
  cx.fillStyle=chGrad(u(-1),0,u(1),0,[[0,SHS],[0.5,SH],[1,SHS]]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
  chStroke([[u(-0.9),u(-5.5)],[u(0.95),u(-5.5)]],TR,Math.max(0.6,0.09*S));
  // arms in profile
  const arm=(sh,e,h,sleeve,skin)=>{
    const se=[sh[0]+(e[0]-sh[0])*0.55,sh[1]+(e[1]-sh[1])*0.55];
    chChain([sh,se],[u(0.5),u(0.43)],sleeve,shade(sleeve,-0.2),CH_OL,ol);
    chChain([se,e,h],[u(0.38),u(0.32),u(0.25)],skin,SKS,CH_OL,ol);
    cx.beginPath();cx.ellipse(h[0],h[1],u(0.27),u(0.29),0,0,TAU);cx.fillStyle=gk?'#e5e7eb':skin;cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol*0.8;cx.stroke();
  };
  let fE,fH,nE,nH;
  if(run){fE=[u(0.1-sw*1.1),u(-8.7+bob)];fH=[u(0.5-sw*2.0),u(-8.2+bob)];nE=[u(0.1+sw*1.1),u(-8.7+bob)];nH=[u(0.55+sw*2.0),u(-8.2+bob)]}
  else if(pose==='slide'){fE=[u(-1.9),u(-4.6)];fH=[u(-2.9),u(-5.4)];nE=[u(-1.6),u(-4.2)];nH=[u(-2.6),u(-3.4)]}
  else if(pose==='dive'){fE=[u(1.6),u(-4.6)];fH=[u(3.0),u(-5.0)];nE=[u(1.8),u(-4.0)];nH=[u(3.3),u(-4.3)]}
  else if(pose==='kick'){fE=[u(-1.0),u(-9.2)];fH=[u(-1.7),u(-9.8)];nE=[u(0.9),u(-9.0)];nH=[u(1.6),u(-8.4)]}
  else if(pose==='cheer'){fE=[u(-0.5),u(-11.2)];fH=[u(-0.7),u(-12.8)];nE=[u(0.7),u(-11.2)];nH=[u(1.0),u(-12.8)]}
  else if(pose==='sad'){fE=[u(-0.4),u(-9.2)];fH=[u(0.3),u(-10.3)];nE=[u(0.5),u(-9.2)];nH=[u(0.2),u(-10.4)]}
  else if(pose==='slide'||pose==='dive'){fE=[u(1.0),u(-10.6)];fH=[u(1.9),u(-11.4)];nE=[u(1.3),u(-10.2)];nH=[u(2.3),u(-10.6)]}
  else if(pose==='hold'||pose==='catch'){fE=[u(0.8),u(-9.0)];fH=[u(1.6),u(-8.3)];nE=[u(1.0),u(-8.9)];nH=[u(1.8),u(-8.2)]}
  else if(pose==='stun'||pose==='getup'){fE=[u(-0.9),u(-9.4)];fH=[u(-1.5),u(-10.2)];nE=[u(1.0),u(-9.3)];nH=[u(1.7),u(-9.9)]}
  else {const a=sway*0.12;fE=[u(-0.55+sway*0.08),u(-8.9)];fH=[u(-0.3+sway*0.18),u(-7.6+a)];nE=[u(0.55-sway*0.06),u(-8.9)];nH=[u(0.85-sway*0.16),u(-7.55-a)]}
  // far arm behind torso
  arm([u(-0.15),u(-10.05)],fE,fH,JS,SKS);
  cx.save();cx.translate(0,u(breathe));
  // torso in profile: chest to the front (+x), back slightly curved
  chPolyPath([[u(-0.95),u(-10.55)],[u(0.35),u(-10.8)],[u(1.0),u(-10.2)],[u(1.12),u(-9.2)],[u(0.95),u(-8.0)],[u(0.85),u(-6.9)],
    [u(-0.85),u(-6.9)],[u(-1.0),u(-8.2)],[u(-1.08),u(-9.5)]]);
  cx.fillStyle=chGrad(u(-1.05),u(-10.6),u(1.1),u(-6.8),[[0,JH],[0.45,J],[1,JS]]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
  // side stripe
  chStroke([[u(-0.55),u(-10.6)],[u(-0.62),u(-7.0)]],TR,Math.max(0.6,0.12*S));
  // collar
  chPolyPath([[u(0.05),u(-10.75)],[u(0.55),u(-10.62)],[u(0.3),u(-10.05)]]);cx.fillStyle=TR;cx.fill();
  cx.fillStyle=TR;cx.fillRect(u(-0.86),u(-7.35),u(1.72),u(0.18));
  // number on the side of the shirt, kept readable whichever way the player faces
  cx.save();if(face<0)cx.scale(-1,1);
  cx.fillStyle=gk?'#1f2937':TR;cx.font='bold '+Math.max(5,0.95*S)+'px Arial';cx.textAlign='center';cx.textBaseline='middle';
  cx.fillText(String(o.num||7),face<0?u(0.05):-u(0.05),u(-8.7));cx.restore();
  cx.restore();
  // near arm in front of torso
  arm([u(0.2),u(-10.0)],nE,nH,J,SK);
  if((pose==='hold'||pose==='catch')&&st.ball){
    const bx=u(2.0),by=u(-8.4),r=u(0.62);
    cx.beginPath();cx.arc(bx,by,r,0,TAU);cx.fillStyle='#f8fafc';cx.fill();cx.strokeStyle='rgba(20,20,30,.7)';cx.lineWidth=ol;cx.stroke();
    cx.beginPath();cx.arc(bx+r*0.1,by,r*0.28,0,TAU);cx.fillStyle='#1f2937';cx.fill();
  }
  // neck
  chChain([[u(0.05),u(-10.6)],[u(0.1),u(-11.25)]],[u(0.34),u(0.32)],SK,SKS);
  // head in profile, nose pointing forward (+x)
  cx.save();cx.translate(u(0.1),u(-11.2));cx.scale(0.86,0.86);cx.translate(u(-0.1),u(11.2));
  const hy0=-12.0, hx=0.15;
  cx.beginPath();cx.ellipse(u(hx-0.25),u(hy0+0.08),u(0.17),u(0.27),0,0,TAU);cx.fillStyle=SKS;cx.fill();
  chPolyPath([[u(hx-0.85),u(hy0-0.35)],[u(hx-0.8),u(hy0-0.85)],[u(hx-0.35),u(hy0-1.05)],[u(hx+0.4),u(hy0-1.0)],[u(hx+0.78),u(hy0-0.7)],
    [u(hx+0.82),u(hy0-0.3)],[u(hx+0.8),u(hy0-0.08)],[u(hx+1.08),u(hy0+0.18)],[u(hx+0.82),u(hy0+0.34)],[u(hx+0.86),u(hy0+0.5)],
    [u(hx+0.66),u(hy0+0.78)],[u(hx+0.3),u(hy0+0.98)],[u(hx-0.2),u(hy0+0.95)],[u(hx-0.65),u(hy0+0.6)],[u(hx-0.85),u(hy0+0.15)]]);
  cx.fillStyle=chGrad(u(hx-0.85),u(hy0-1),u(hx+1),u(hy0+1),[[0,SKH],[0.55,SK],[1,SKS]]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
  // hair: back of the head and top
  const hs=(o.hairStyle!=null?o.hairStyle:(o.skin||0))%3;
  chPolyPath([[u(hx-0.9),u(hy0-0.2)],[u(hx-0.86),u(hy0-0.95)],[u(hx-0.4),u(hy0-1.22)],[u(hx+0.4),u(hy0-1.18)],[u(hx+0.82),u(hy0-0.82)],
    [u(hx+0.55),u(hy0-0.62)],[u(hx+0.1),u(hy0-0.55-hs*0.06)],[u(hx-0.35),u(hy0-0.4)],[u(hx-0.55),u(hy0+0.25)],[u(hx-0.88),u(hy0+0.3)]]);
  cx.fillStyle=chGrad(u(hx-0.9),u(hy0-1.2),u(hx+0.8),u(hy0-0.3),[[0,shade(hair,0.3)],[0.6,hair],[1,shade(hair,-0.3)]]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol*0.8;cx.stroke();
  if(hs===2){chStroke([[u(hx-0.88),u(hy0-0.5)],[u(hx),u(hy0-0.66)],[u(hx+0.8),u(hy0-0.55)]],kit.trim,Math.max(1,0.16*S))}
  // brow, eye, mouth on the front half of the face
  chStroke([[u(hx+0.3),u(hy0-0.32)],[u(hx+0.68),u(hy0-0.34)]],shade(hair,-0.1),Math.max(0.6,0.06*S));
  cx.beginPath();cx.ellipse(u(hx+0.5),u(hy0-0.08),u(0.13),u(0.08),0,0,TAU);cx.fillStyle='#f6f2ea';cx.fill();
  cx.beginPath();cx.arc(u(hx+0.55),u(hy0-0.08),u(0.06),0,TAU);cx.fillStyle='#2a2118';cx.fill();
  if(pose==='cheer'){cx.beginPath();cx.ellipse(u(hx+0.55),u(hy0+0.6),u(0.16),u(0.12),0,0,TAU);cx.fillStyle='#6b2d2d';cx.fill()}
  else if(pose==='sad'||pose==='stun')chStroke([[u(hx+0.38),u(hy0+0.66)],[u(hx+0.62),u(hy0+0.56)]],'#8a4a3a',Math.max(0.6,0.045*S));
  else chStroke([[u(hx+0.4),u(hy0+0.58)],[u(hx+0.68),u(hy0+0.56)]],'#8a4a3a',Math.max(0.6,0.045*S));
  cx.fillStyle='rgba(50,35,25,.14)';cx.beginPath();cx.ellipse(u(hx+0.25),u(hy0+0.78),u(0.4),u(0.2),0,0,Math.PI);cx.fill();
  cx.restore();
  cx.restore();
  if(upperLow)cx.restore();
}

/* ---------- dog ---------- */
function drawDog(D){
  const p=proj(D.x,0,D.z),k=p.k;const S=k*1.9*PLAYER_DRAW,u=v=>v*S;   // v1.0.2: dog scaled with the smaller players
  cx.save();cx.translate(p.x,p.y);if(D.face<0)cx.scale(-1,1);
  ell(0,0,u(1.8),u(0.45),'rgba(0,0,0,.25)');
  const run=Math.sin(D.t*16);
  const F='#b5793f',FS='#8a5526',FL='#d39a5c';
  // legs
  for(const [lx,ph] of [[-1.0,1],[1.0,-1],[-0.7,-1],[1.25,1]]){chChain([[u(lx),u(-1.3)],[u(lx+run*ph*0.35),u(-0.1)]],[u(0.2),u(0.16)],FS,shade(FS,-0.2),CH_OL,Math.max(0.6,0.05*S))}
  // tail
  chChain([[u(-1.6),u(-2.0)],[u(-2.3),u(-2.8+Math.sin(D.t*20)*0.3)],[u(-2.6),u(-3.4+Math.sin(D.t*20)*0.4)]],[u(0.2),u(0.15),u(0.08)],F,FS,CH_OL,Math.max(0.6,0.05*S));
  // body
  cx.beginPath();cx.ellipse(0,u(-1.9),u(1.7),u(0.95),0,0,TAU);cx.fillStyle=chGrad(0,u(-2.9),0,u(-1),[[0,FL],[0.6,F],[1,FS]]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=Math.max(0.6,0.055*S);cx.stroke();
  // head
  cx.beginPath();cx.ellipse(u(1.8),u(-2.9),u(0.85),u(0.75),-0.2,0,TAU);cx.fillStyle=chGrad(u(1),u(-3.6),u(2.6),u(-2.2),[[0,FL],[1,F]]);cx.fill();cx.stroke();
  // snout
  cx.beginPath();cx.ellipse(u(2.6),u(-2.75),u(0.55),u(0.36),0,0,TAU);cx.fillStyle=FL;cx.fill();cx.stroke();
  cx.beginPath();cx.ellipse(u(3.05),u(-2.85),u(0.16),u(0.13),0,0,TAU);cx.fillStyle='#1c120c';cx.fill();
  // ear
  chPolyPath([[u(1.4),u(-3.4)],[u(1.2),u(-2.3)],[u(1.9),u(-2.9)]]);cx.fillStyle=FS;cx.fill();cx.stroke();
  // eye
  cx.beginPath();cx.arc(u(2.05),u(-3.1),u(0.1),0,TAU);cx.fillStyle='#1c120c';cx.fill();
  // tongue
  if(Math.sin(D.t*8)>0){cx.fillStyle='#f472b6';cx.beginPath();cx.ellipse(u(2.8),u(-2.35),u(0.12),u(0.25),0.3,0,TAU);cx.fill()}
  // collar
  chStroke([[u(1.2),u(-2.6)],[u(1.45),u(-2.0)]],'#dc2626',Math.max(1,0.16*S));
  cx.restore();
}

/* ======================= render ======================= */
let fxLast=performance.now();
function fxDt(){const n=performance.now();const d=Math.min(0.05,(n-fxLast)/1000);fxLast=n;return st.paused?0:d}
function drawParts(dt){
  for(let i=st.parts.length-1;i>=0;i--){const q=st.parts[i];q.life-=dt;if(q.life<=0){st.parts.splice(i,1);continue}
    q.vy-=14*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;if(q.y<0.05){q.y=0.05;q.vy*=-0.3}
    const p=P(q.x,q.y,q.z);cx.globalAlpha=clamp(q.life/q.max,0,1);ell(p.x,p.y,q.size*p.k,q.size*p.k,q.col)}
  cx.globalAlpha=1;
  for(let i=st.floats.length-1;i>=0;i--){const q=st.floats[i];q.life-=dt;if(q.life<=0){st.floats.splice(i,1);continue}
    const p=P(q.x,q.y+(1-q.life/q.max)*1.6,q.z);cx.globalAlpha=clamp(q.life/q.max*1.5,0,1);
    text(q.txt,p.x,p.y,Math.max(12,p.k*1.1)*(q.size||1),q.col,'rgba(20,15,30,.8)')}
  cx.globalAlpha=1;
}
function drawBanner(){
  if(!st.banner)return;const b=st.banner;const k=Math.min(1,b.t/0.2)*Math.min(1,(b.dur-b.t)/0.25);
  const cxp=V.fx+V.fw/2,cy=V.h*(V.phone?0.3:0.32);
  cx.save();cx.globalAlpha=clamp(k,0,1);cx.translate(cxp,cy);const sc=0.8+0.2*clamp(b.t/0.2,0,1);cx.scale(sc,sc);
  const size=Math.min(V.fw*0.11,64);
  text(b.title,0,0,size,b.col,'rgba(20,15,30,.85)');
  if(b.sub)text(b.sub,0,size*0.85,size*0.45,'#fff','rgba(20,15,30,.85)');
  cx.restore();
}
function drawMarker(){
  if(st.mode!=='play')return;const p=st.players[st.ctrl];if(!p)return;
  const q=P(p.x,0,p.z);cx.save();cx.strokeStyle='#ffd23c';cx.lineWidth=Math.max(2,q.k*0.12);
  cx.beginPath();cx.ellipse(q.x,q.y,q.k*1.5*PLAYER_DRAW/0.8,q.ky*0.5*PLAYER_DRAW/0.8,0,0,TAU);cx.stroke();cx.restore();
  const h=P(p.x,0,p.z);const top=h.y-13.6*PLAYER_DRAW*h.k;const bob=Math.sin(st.anim*5)*h.k*0.15;
  cx.fillStyle='#ffd23c';cx.strokeStyle='rgba(20,15,30,.7)';cx.lineWidth=1.5;
  cx.beginPath();cx.moveTo(h.x-h.k*0.45,top-h.k*0.8+bob);cx.lineTo(h.x+h.k*0.45,top-h.k*0.8+bob);cx.lineTo(h.x,top+bob);cx.closePath();cx.fill();cx.stroke();
}
function drawCharge(){
  if(!st.charging||st.mode!=='play')return;const p=owner();if(!p||p.team!==0)return;
  const q=P(p.x,0,p.z);const w=q.k*3,h=Math.max(5,q.k*0.35);const y=q.y+q.k*0.9;
  cx.fillStyle='rgba(10,20,40,.6)';rrect(q.x-w/2,y,w,h,h/2,'rgba(10,20,40,.6)');
  const c=st.charge>0.85?'#ef4444':st.charge>0.5?'#f97316':'#4ade80';
  if(st.charge>0)rrect(q.x-w/2,y,w*st.charge,h,h/2,c);
}
function drawRain(){
  if(st.tod!=='rain')return;cx.save();cx.strokeStyle='rgba(200,220,255,.35)';cx.lineWidth=1.2;
  const t=st.anim;cx.beginPath();
  for(let i=0;i<90;i++){const x=((i*173.3+t*140)%(V.w+40))-20;const y=((i*97.1+t*620)%(V.h+40))-20;cx.moveTo(x,y);cx.lineTo(x-4,y+14)}
  cx.stroke();cx.restore();
}
function drawMenuScene(){
  // title backdrop: players standing in the alley
  if(!st.players.length){st.players=makePlayers();resetPositions(0)}
  const list=st.players.slice().sort((a,b)=>a.z-b.z);
  for(const p of list)drawPlayer(p.x,p.z,{kit:teamKit(p.team),skin:p.skin,num:p.num,pose:'idle',face:attackDir(p.team),gk:p.role==='gk',t:st.anim});
}
function render(){
  const dt=fxDt();
  cx.setTransform(V.dpr,0,0,V.dpr,0,0);
  if(!bg)buildBg();
  cx.save();
  if(st.shake>0)cx.translate(rnd(-4,4)*st.shake*4,rnd(-3,3)*st.shake*4);
  // phone camera follows the ball along the alley
  let want=0;
  if(V.phone&&st.mode!=='menu'&&st.ball){const lim=Math.max(0,HX+3.2-V.halfVis);want=clamp(st.ball.x,-lim,lim)}
  if(Math.abs(want-V.camX)>0.01){V.camX+=(want-V.camX)*Math.min(1,dt*4);bg=null;buildBg()}else if(!V.phone&&V.camX){V.camX=0;bg=null}
  if(!bg)buildBg();
  cx.drawImage(bg,0,0,V.w,V.h);
  // side panels background already full canvas
  // goals behind
  drawGoal(-1);drawGoal(1);
  drawNearFence();   // v1.0.2: near fence behind the players so they are not drawn embedded in it
  const items=[];
  for(const D of DUMPS)items.push({z:D.z+D.hz,f:()=>drawDumpster(D)});
  if(st.mode!=='menu'||true){
    for(const p of st.players)items.push({z:p.z,f:()=>drawPlayer(p.x,p.z,{kit:teamKit(p.team),skin:p.skin,num:p.num,pose:st.mode==='menu'?'idle':p.pose,face:p.face,gk:p.role==='gk',t:p.anim,diveDir:p.diveZ||1})});
  }
  if(st.ball&&st.mode!=='menu')items.push({z:st.ball.z-0.01,f:drawBall});
  if(st.dog)items.push({z:st.dog.z,f:()=>drawDog(st.dog)});
  items.sort((a,b)=>a.z-b.z);
  if(st.mode!=='menu')drawMarker();
  for(const it of items)it.f();
  drawCharge();
  drawParts(dt);
  drawRain();
  cx.restore();
  if(st.tod==='night'){cx.fillStyle='rgba(10,15,45,.18)';cx.fillRect(0,0,V.w,V.h)}
  drawBanner();
  if(st.phase==='kickoff'&&st.mode==='play'){text('KICK OFF',V.fx+V.fw/2,V.h*0.45,Math.min(V.fw*0.08,44),'#fff','rgba(20,15,30,.8)')}
}

/* ======================= HUD ======================= */
const HUD={show(on){$('hud').classList.toggle('on',on);$('hud').classList.remove('paused');this.last=''},
  last:'',
  update(){
    const tc=save.set.touch&&(V.phone||('ontouchstart' in window));
    const o=owner();const has=!!(o&&o.team===0);
    $('t-act').classList.toggle('show',!!tc&&st.mode==='play');
    $('t-act').textContent=has?'SHOOT':'TACKLE';
    $('t-act').classList.toggle('def',!has);
    $('t-pass').classList.toggle('show',!!tc&&st.mode==='play');
    $('t-pass').textContent=has?'PASS':'SWITCH';
    const pw=$('t-pow');
    pw.classList.toggle('show',!!tc&&st.mode==='play');
    pw.classList.toggle('ready',st.meter>=1);
    pw.innerHTML='POWER<br>SHOT'+(st.meter>=1?'':'<small style="position:absolute;bottom:6px;font:bold 10px Arial">'+Math.floor(st.meter*100)+'%</small>');
    $('h-pow').classList.toggle('ready',st.meter>=1);
    $('h-pow').querySelector('i').style.width=(st.meter*100)+'%';
    const cl=Math.max(0,st.clock);const mm=Math.floor(cl/60),ss=Math.floor(cl%60);
    const clock=mm+':'+String(ss).padStart(2,'0');
    const key=[st.score.join('-'),st.half,clock,Math.round(st.style[0]),st.phase,tc,has,st.ot].join('|');
    if(key===this.last)return;this.last=key;
    $('h-you').textContent=st.score[0];$('h-cpu').textContent=st.score[1];
    const M=MATCHES[st.match]||MATCHES[0];
    $('h-teams').textContent='YOU vs '+M.short;
    $('h-inn').textContent=st.ot?'SUDDEN DEATH':st.half===1?'1ST HALF':'2ND HALF';
    $('h-half').textContent=clock;
    $('h-style').textContent='STYLE '+Math.round(st.style[0]);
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
  title(){st.mode='menu';st.paused=false;HUD.show(false);Snd.music('menu');Snd.stopLoops();bg=null;st.dog=null;
    if(!st.players.length){st.players=makePlayers()}
    st.players.forEach((p,i)=>{p.x=[-16,-8,-1,16,8,1][i];p.z=[6,12.5,8.5,6,12.5,8.5][i];p.face=attackDir(p.team)});
    this.set('s-title','<div class="panel" style="background:transparent;border:0;box-shadow:none;padding:0"><div class="logo"><h1>ALLEY<span class="b">SOCCER</span></h1></div>'+
      '<div class="panel"><p class="sub">3 V 3 SOCCER IN A FENCED ALLEY</p>'+
      '<p class="best">SEASON WINS <b>'+seasonWins()+' / '+NM+'</b> &nbsp;&middot;&nbsp; COINS <b>'+fmt(save.coins)+'</b></p>'+
      '<button class="btn orange" data-a="season">ALLEY SEASON<small>MATCH '+Math.min(save.unlocked,NM)+' OF '+NM+(save.seasonDone?' &middot; CHAMPION':'')+'</small></button>'+
      '<button class="btn green" data-a="endless">ENDLESS ALLEY<small>BEST '+fmt(save.endlessBest)+' WINS IN A ROW</small></button>'+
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
    this.set('s-season','<div class="panel wide"><h2 class="blue">ALLEY SEASON</h2><p class="best">STARS <b>'+totalStars()+' / '+(NM*3)+'</b> &middot; COINS <b>'+fmt(save.coins)+'</b></p>'+h+
      '<button class="btn gray" data-a="title">BACK</button></div>');},
  intro(i){const M=MATCHES[i];this.set('s-intro','<div class="panel"><h2>'+M.name+'</h2><div class="ryard">SEASON MATCH '+(i+1)+' OF '+NM+'</div>'+
      '<p>'+M.desc+'</p><div class="stats"><div>HALVES<b>2 &times; 1:15</b></div><div>DIFFICULTY<b>'+DIFFL[i]+'</b></div>'+
      '<div>TIME OF DAY<b>'+TODN[M.tod]+'</b></div><div>YOUR STARS<b>'+starStr(save.stars[i])+'</b></div></div>'+
      '<p style="font-size:13px">3 v 3. Most goals after two halves wins. A tie goes to sudden death, then style points. Stars: win = ★, win by 2 or 200 style = ★★, win by 3 or a shutout = ★★★.</p>'+
      '<button class="btn green" data-a="play" data-v="'+i+'">KICK OFF</button><button class="btn gray" data-a="season">BACK</button></div>');},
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
      '<div>SEASON WINS<b>'+seasonWins()+' / '+NM+'</b></div><div>STARS<b>'+totalStars()+' / '+(NM*3)+'</b></div>'+
      '<div>GAMES PLAYED<b>'+fmt(save.games)+'</b></div><div>WINS - LOSSES<b>'+fmt(save.wins)+' - '+fmt(save.losses)+'</b></div>'+
      '<div>GOALS SCORED<b>'+fmt(save.goalsFor)+'</b></div><div>GOALS ALLOWED<b>'+fmt(save.goalsAgainst)+'</b></div>'+
      '<div>SHOTS<b>'+fmt(save.shots)+'</b></div><div>SAVES<b>'+fmt(save.saves)+'</b></div>'+
      '<div>SLIDE TACKLES<b>'+fmt(save.tackles)+'</b></div><div>POWER SHOTS<b>'+fmt(save.powerShots)+'</b></div>'+
      '<div>STYLE POINTS<b>'+fmt(save.style)+'</b></div><div>BEST STYLE<b>'+fmt(save.bestStyle)+'</b></div>'+
      '<div>WINDOW HITS<b>'+fmt(save.windows)+'</b></div><div>DUMPSTER HITS<b>'+fmt(save.dumpsters)+'</b></div>'+
      '<div>FIRE ESCAPE HITS<b>'+fmt(save.fireEscapes)+'</b></div><div>BANK SHOT GOALS<b>'+fmt(save.bankGoals)+'</b></div>'+
      '<div>DOG STEALS<b>'+fmt(save.dogSteals)+'</b></div><div>ENDLESS BEST<b>'+fmt(save.endlessBest)+'</b></div>'+
      '</div><button class="btn gray" data-a="title">BACK</button></div>');},
  how(){this.set('s-how','<div class="panel"><h2>HOW TO PLAY</h2><ul class="howto">'+
      '<li><b>Move:</b> you control the player with the yellow arrow. With the ball, that is your ball carrier. Without it, it is your nearest defender.</li>'+
      '<li><b>Shoot:</b> hold SHOOT to charge, let go to shoot. Aim with up or down. A charged shot lifts toward the top corner.</li>'+
      '<li><b>Pass:</b> PASS sends the ball to a teammate. Push the stick to pick the direction.</li>'+
      '<li><b>Defend:</b> TACKLE slide-tackles the ball carrier. SWITCH changes to your other defender.</li>'+
      '<li><b>Walls count:</b> the ball bounces off the brick wall, the chain-link fence and the end walls, like futsal.</li>'+
      '<li><b>Style points:</b> hit a window (+40, a hard shot smashes it for +60), a dumpster (+25) or the fire escape (+35). Score after a wall bounce for a bank shot goal (+75).</li>'+
      '<li><b>Dog:</b> sometimes a dog runs in and runs off with the ball.</li>'+
      '<li><b>Power Shot:</b> the meter fills as you play and earn style. Use it for a fast, hard shot.</li>'+
      '<li><b>Touch:</b> joystick on the left, buttons on the right. <b>Keyboard:</b> move keys, shoot/tackle key, pass/switch key, Power Shot key. <b>Controller:</b> stick moves, A shoot/tackle, B pass/switch, X Power Shot.</li>'+
      '<li><b>Season:</b> 8 matches, two halves each. Win to unlock the next match. <b>Endless:</b> keep playing matches until you lose.</li></ul>'+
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
    this.set('s-pause','<div class="panel"><h2>PAUSED</h2><p>'+(st.mode2==='endless'?'Endless Alley &middot; Match '+(st.endless.round+1):'Season Match '+(st.match+1)+' &middot; '+M.name)+'</p>'+
      '<p class="best">YOU <b>'+st.score[0]+'</b> &middot; '+M.short+' <b>'+st.score[1]+'</b> &middot; STYLE <b>'+Math.round(st.style[0])+'</b></p>'+
      '<button class="btn green" data-a="resume">RESUME</button>'+
      '<div class="row"><button class="btn" data-a="how">HOW TO PLAY</button><button class="btn" data-a="settings">SETTINGS</button></div>'+
      '<button class="btn" data-a="restart">RESTART MATCH</button>'+
      '<button class="btn red" data-a="quit">QUIT</button></div>');},
  resume(){st.paused=false;this.from=null;this.hideAll();HUD.show(true)},
  result(){const r=st.result;if(!r)return;
    const M=MATCHES[st.match];
    const sty='<div class="stats"><div>YOUR STYLE<b>'+fmt(r.style)+'</b></div><div>CPU STYLE<b>'+fmt(r.cpuStyle)+'</b></div>'+
      '<div>SHOTS<b>'+st.stats.shots+'</b></div><div>TACKLES<b>'+st.stats.tackles+'</b></div></div>'+(r.styleWin?'<p>Tied on goals, won on style points!</p>':'');
    if(st.mode2==='endless'&&r.endlessOver){
      this.set('s-result','<div class="panel"><h2 class="red">RUN OVER</h2><div class="ryard">ENDLESS ALLEY</div>'+
        '<div class="scorebig">'+st.endless.round+'</div><p>wins in a row</p>'+(r.newBest?'<div class="newbest">NEW BEST!</div>':'<p class="best">BEST <b>'+fmt(save.endlessBest)+'</b></p>')+
        '<div class="scorebig" style="font-size:36px">'+r.you+'<span>-</span>'+r.cpu+'</div>'+sty+
        '<p class="best">COINS EARNED <b>+'+fmt(st.coinsEarned)+'</b> &middot; TOTAL <b>'+fmt(save.coins)+'</b></p>'+
        (st.dblUsed?'':'<button class="btn orange dblbtn" data-a="dbl">DOUBLE COINS (WATCH AD)</button>')+
        '<div class="row"><button class="btn green" data-a="endless">PLAY AGAIN</button><button class="btn gray" data-a="title">MENU</button></div></div>');return}
    if(st.mode2==='endless'&&r.endlessWin){
      this.set('s-result','<div class="panel"><h2 class="green">YOU WIN!</h2><div class="ryard">ENDLESS ALLEY &middot; '+st.endless.round+' IN A ROW</div>'+
        '<div class="scorebig">'+r.you+'<span>-</span>'+r.cpu+'</div>'+sty+
        '<p class="best">COINS EARNED <b>+'+fmt(st.coinsEarned)+'</b> &middot; TOTAL <b>'+fmt(save.coins)+'</b></p>'+
        (st.dblUsed?'':'<button class="btn orange dblbtn" data-a="dbl">DOUBLE COINS (WATCH AD)</button>')+
        '<button class="btn green" data-a="nextendless">NEXT MATCH</button>'+
        '<button class="btn gray" data-a="title">MENU</button></div>');return}
    const nx=st.match+1;
    this.set('s-result','<div class="panel"><h2 class="'+(r.won?'green':'red')+'">'+(r.won?(st.match===NM-1?'ALLEY CHAMPIONS!':'YOU WIN!'):r.draw?'DRAW':'YOU LOSE')+'</h2>'+
      '<div class="ryard">'+M.name+'</div>'+
      '<div class="scorebig">'+r.you+'<span>-</span>'+r.cpu+'</div>'+
      (r.won?'<div>'+starStr(r.stars)+'</div>':'')+sty+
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
      case 'outfitbuy':{const i=+v;const T=OUTFITS[i];if(i===1){this.toast('Earn 12 stars to unlock the Dumpster Green kit.');return}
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
function humanHasBall(){const o=owner();return !!(o&&o.team===0)}
function pressActionStart(){
  if(st.mode!=='play'||st.paused||st.phase!=='play')return;
  if(humanHasBall()){st.charging=true;st.charge=0.15}
  else {const p=st.players[st.ctrl];if(p&&p.team===0)slideTackle(p)}
}
function pressActionEnd(){
  if(!st.charging)return;st.charging=false;
  const o=owner();if(st.mode!=='play'||st.paused)return;
  if(o&&o.team===0)shoot(o,Math.max(0.25,st.charge),false);
  st.charge=0;
}
function pressPass(){
  if(st.mode!=='play'||st.paused||st.phase!=='play')return;
  if(humanHasBall())passBall(owner());
  else {switchPlayer();st.manualSw=2.5}
}
function usePower(){
  if(st.mode!=='play'||st.paused||st.phase!=='play')return;
  if(st.meter<1){UI.toast('Power Shot is charging: '+Math.floor(st.meter*100)+'%');return}
  const o=owner();if(!o||o.team!==0){UI.toast('Get the ball first to use Power Shot.');return}
  st.meter=0;st.charging=false;st.charge=0;shoot(o,1,true);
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
  const leftSide=e.clientX<V.fx+V.fw*0.55;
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
    if(code===save.keys.pause||code==='Escape'&&save.keys.pause!=='Escape'&&false){e.preventDefault();if(!st.paused)UI.pause();return}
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
window.__als={step:(dt)=>update(dt),st,save:()=>save,startMatch,V,SAVE_KEY,VERSION,Snd,pressActionStart,pressActionEnd,pressPass,usePower,MATCHES,setSave:(s)=>{save=s},persist,UI,render,IN,giveBall};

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
