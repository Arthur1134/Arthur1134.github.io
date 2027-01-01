/* =====================  CUL-DE-SAC SLUGGERS  v1.0.8  =====================
   Arcade home run derby in a suburban backyard. Timing swings, combos, distance
   meter, backyard bonus targets and power pitches. Original canvas art; music and
   sound effects edited from Arthur's licensed AudioHero library. */
(()=>{
'use strict';
const VERSION='1.0.8';
const QS=new URLSearchParams(location.search);
const cv=document.getElementById('c'),cx=cv.getContext('2d');
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
const TAU=Math.PI*2;
const rnd=(a,b)=>a+Math.random()*(b-a);
const fmt=n=>Math.round(n).toLocaleString('en-US');
const FONT="Bangers, 'Arial Black', Impact, sans-serif";

/* ---------- save (no periods in keys: RUN appStorage rejects dotted keys) ---------- */
const SAVE_KEY='culDeSacSluggers_v1';
const DEFKEYS={swing:'Space',pause:'Escape',left:'KeyA',right:'KeyD'};
const TOUCHDEV=(navigator.maxTouchPoints||0)>0||('ontouchstart' in window);
const defSave=()=>({v:1,best:0,coins:0,rounds:0,totalHR:0,longest:0,bestCombo:0,
  set:{music:true,sfx:true,vib:true,swingBtn:true},keys:Object.assign({},DEFKEYS),tut:{done:false},yard:0,yards:[0],yardBest:[0,0,0,0],up:{power:0,sweet:0,luck:0},coinsEarnedTotal:0,bonusHits:0});
function loadSaveFrom(raw){
  try{const s=JSON.parse(raw!=null?raw:localStorage.getItem(SAVE_KEY));
    if(s&&s.v===1){const d=defSave(),o=Object.assign(d,s);
      o.set=Object.assign(defSave().set,s.set||{});o.keys=Object.assign({},DEFKEYS,s.keys||{});o.tut=Object.assign(defSave().tut,s.tut||{});
      o.best=Math.max(0,+o.best||0);o.coins=Math.max(0,+o.coins||0);
      o.up=Object.assign(defSave().up,s.up||{});for(const k in o.up)o.up[k]=clamp(o.up[k]|0,0,3);
      o.yards=Array.isArray(s.yards)?[...new Set([0,...s.yards.map(x=>x|0).filter(x=>x>=0&&x<4)])]:[0];
      o.yard=o.yards.includes(s.yard|0)?(s.yard|0):0;
      o.yardBest=[0,1,2,3].map(i=>Math.max(0,+((s.yardBest||[])[i])||0));return o}}catch(e){}
  return defSave()}
let save=loadSaveFrom(null);
let saveTimer=0;
function persist(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(save))}catch(e){}try{if(window.__cloudQueue)window.__cloudQueue()}catch(e){}}
function persistSoon(){clearTimeout(saveTimer);saveTimer=setTimeout(persist,200)}
/* ---------- progression: backyards + bat upgrades ---------- */
const YARDS=[
  {name:'SUNNY CUL-DE-SAC',desc:'The classic backyard. Friendly pitches.',cost:0,pitch:1,win:1,mult:1,time:'day'},
  {name:'GOLDEN HOUR',desc:'Sunset glow. Quicker pitches, +25% points.',cost:800,pitch:0.88,win:0.95,mult:1.25,time:'sunset'},
  {name:'POOL PARTY NIGHT',desc:'Under the lights. Fast pitches, tighter timing, +50% points.',cost:2000,pitch:0.78,win:0.88,mult:1.5,time:'night'},
  {name:'CHAMPIONSHIP',desc:'The big one. Fastest pitches, tightest timing, double points.',cost:4000,pitch:0.7,win:0.82,mult:2,time:'champ'}];
const UPS={
  power:{name:'POWER BAT',desc:'+4% hit distance per level',costs:[300,700,1400]},
  sweet:{name:'SWEET SPOT',desc:'+10% wider timing windows per level',costs:[300,700,1400]},
  luck:{name:'LUCKY CHARM',desc:'+20% coins per level',costs:[250,600,1200]}};
const yard=()=>YARDS[save.yard]||YARDS[0];
const upSpeed=()=>1+0.04*(save.up.power||0);
const upWin=()=>1+0.10*(save.up.sweet||0);
const upCoins=()=>1+0.20*(save.up.luck||0);
const COIN_RATE=0.4; // v1.0.5: coin gain slowed by 60%
function vib(ms){if(save.set.vib&&navigator.vibrate)try{navigator.vibrate(ms)}catch(e){}}

/* ---------- audio: recorded music + SFX ---------- */
const SFX={click:'ui-click',crack:'bat-crack',perfect:'bat-perfect',swing:'swing',pitch:'pitch',catch:'catch',garage:'garage-door',
  roof:'roof',fence:'fence-bounce',furniture:'furniture',grill:'grill',clothesline:'clothesline',window:'window-break',splash:'pool-splash',
  powerup:'powerup',fire:'fire-bat',giant:'giant-ball',dog:'dog-bark',cheer:'crowd-cheer',cheerbig:'crowd-cheer-big',applause:'applause',
  doorbell:'doorbell',win:'win',bounce:'ground-bounce'};
const MUSIC={menu:'menu-loop',play:'play-loop'};
const Snd={ctx:null,bufs:{},master:null,musG:null,sfxG:null,cur:null,curName:null,want:null,loading:{},
  init(){if(this.ctx)return;try{this.ctx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){this.ctx=null;return}
    this.master=this.ctx.createGain();this.master.connect(this.ctx.destination);
    this.musG=this.ctx.createGain();this.musG.gain.value=save.set.music?0.42:0;this.musG.connect(this.master);
    this.sfxG=this.ctx.createGain();this.sfxG.gain.value=save.set.sfx?0.9:0;this.sfxG.connect(this.master);
    this.loadAll()},
  async load(name,file){if(this.bufs[name]||this.loading[name])return;this.loading[name]=true;
    try{const r=await fetch('audio/'+file);const a=await r.arrayBuffer();this.bufs[name]=await this.ctx.decodeAudioData(a)}catch(e){}
    this.loading[name]=false;if(this.want&&MUSIC[this.want]===name)this.music(this.want)},
  loadAll(){for(const k in SFX)this.load(k,'cds-sfx-'+SFX[k]+'.ogg');for(const k in MUSIC)this.load(MUSIC[k],'cds-music-'+MUSIC[k]+'.ogg')},
  resume(){this.init();if(this.ctx&&this.ctx.state!=='running')this.ctx.resume().catch(()=>{});if(this.want&&!this.cur)this.music(this.want)},
  play(k,vol,rate){if(!this.ctx||!save.set.sfx)return;const b=this.bufs[k];if(!b)return;
    try{const s=this.ctx.createBufferSource();s.buffer=b;s.playbackRate.value=rate||1;const g=this.ctx.createGain();g.gain.value=vol==null?1:vol;s.connect(g);g.connect(this.sfxG);s.start()}catch(e){}},
  music(which){this.want=which;if(!this.ctx)return;const name=MUSIC[which];if(this.curName===name&&this.cur)return;
    const b=this.bufs[name];if(!b)return;
    if(this.cur){const old=this.cur;try{old.g.gain.setTargetAtTime(0,this.ctx.currentTime,0.25);setTimeout(()=>{try{old.s.stop()}catch(e){}},900)}catch(e){}}
    try{const s=this.ctx.createBufferSource();s.buffer=b;s.loop=true;const g=this.ctx.createGain();g.gain.value=0;g.gain.setTargetAtTime(1,this.ctx.currentTime,0.4);s.connect(g);g.connect(this.musG);s.start();this.cur={s,g};this.curName=name}catch(e){}},
  setMusic(on){if(this.musG)this.musG.gain.setTargetAtTime(on?0.42:0,this.ctx.currentTime,0.05)},
  setSfx(on){if(this.sfxG)this.sfxG.gain.setTargetAtTime(on?0.9:0,this.ctx.currentTime,0.02)},
  duck(on){if(this.musG&&save.set.music)this.musG.gain.setTargetAtTime(on?0.08:0.42,this.ctx.currentTime,0.1)}};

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

/* ======================= world layout (feet) =======================
   x = left/right (+right), y = up, z = distance from home plate toward the back fence. */
const FENCE_Z=80,FENCE_H=8;
const WD={
  garage:{x0:-44,x1:-23,z0:24,z1:58,wallH:11.5,ridge:18.5},
  line:{z:52,x0:-16,x1:17,y:7},
  grill:{x:20,z:70},
  chairs:[{x:27,z:66},{x:31.5,z:73}],
  pool:{x0:27,x1:49,z0:84,z1:114},
  houses:[
    {x0:-46,x1:-19,z0:92,wallH:15,ridge:23,col:'#f2d27a',roof:'#8b5a3c',win:[-37,-28]},
    {x0:-15,x1:13,z0:95,wallH:16,ridge:25,col:'#e8e2d2',roof:'#5b6470',win:[-9,-1]},
    {x0:20,x1:48,z0:122,wallH:15,ridge:23,col:'#a9d3ea',roof:'#6b4a3a',win:[28,37]}],
  moundZ:40};

/* ======================= game state ======================= */
const st={mode:'menu',paused:false,anim:0,shake:0,flash:0,flashCol:'#fff',
  pitchNo:0,totalPitches:10,extraUsed:false,dblUsed:false,score:0,combo:0,maxCombo:0,hrs:0,longest:0,results:[],coinsEarned:0,
  phase:'idle',phaseT:0,pitch:null,ball:null,swingAnim:0,swung:false,swingFollow:0,
  trail:[],parts:[],floats:[],props:{},banner:null,meter:null,cam:{back:0,up:0},
  fireBat:0,bx:0,bxT:0,roundsDone:0,tutT:0,hitStop:0,lastHit:null,shot:null,slowmo:1,dogT:-1,endPending:false};
function resetProps(){st.props={line:false,grill:false,chair0:false,chair1:false,garageDent:0,win:[false,false,false],fenceShake:0}}
resetProps();

/* ======================= projection ======================= */
const V={w:0,h:0,dpr:1,fx:0,fw:0,s:1,horizon:0,zc:34,yc:24,plateY:0,phone:true};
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
  V.plateY=h*(V.phone?0.71:0.75);
  V.s=V.fw*0.47*(FENCE_Z+V.zc)/50;
  V.horizon=V.plateY-V.yc*V.s/V.zc;
  $('h-swing').classList.toggle('on',st.mode==='play'&&save.set.swingBtn&&V.phone);
  HUD.moveBtns();
  bg=null}
window.addEventListener('resize',resize);
function proj(x,y,z){const d=z+V.zc+st.cam.back;const k=V.s/d;return {x:V.fx+V.fw/2+x*k,y:V.horizon+(V.yc+st.cam.up-y)*k,k}}
function quad(pts,fill,stroke,lw){cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y));cx.closePath();if(fill){cx.fillStyle=fill;cx.fill()}if(stroke){cx.strokeStyle=stroke;cx.lineWidth=lw||1;cx.stroke()}}
function ell(x,y,rx,ry,fill){cx.beginPath();cx.ellipse(x,y,Math.max(0.1,rx),Math.max(0.1,ry),0,0,TAU);cx.fillStyle=fill;cx.fill()}
function rrect(x,y,w,h,r,fill){r=Math.min(r,w/2,h/2);cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w,y,x+w,y+h,r);cx.arcTo(x+w,y+h,x,y+h,r);cx.arcTo(x,y+h,x,y,r);cx.arcTo(x,y,x+w,y,r);cx.closePath();if(fill){cx.fillStyle=fill;cx.fill()}}
function text(t,x,y,size,fill,stroke,align){cx.font=`${size}px ${FONT}`;cx.textAlign=align||'center';cx.textBaseline='middle';
  if(stroke){cx.lineJoin='round';cx.lineWidth=size*0.2;cx.strokeStyle=stroke;cx.strokeText(t,x,y)}cx.fillStyle=fill;cx.fillText(t,x,y)}

/* ======================= background ======================= */
let bg=null;
function buildBg(){
  const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const g=c.getContext('2d');
  g.setTransform(V.dpr,0,0,V.dpr,0,0);
  const T=yard().time;const SK={day:['#2a80dc','#74b9f1','#d3edff'],sunset:['#3b2a78','#d4577a','#ffb36b'],night:['#050a24','#0f2255','#27427e'],champ:['#0d1746','#2a3f8f','#6f86cf']}[T];
  const sky=g.createLinearGradient(0,0,0,V.horizon+V.h*0.12);sky.addColorStop(0,SK[0]);sky.addColorStop(0.6,SK[1]);sky.addColorStop(1,SK[2]);
  g.fillStyle=sky;g.fillRect(0,0,V.w,V.h);
  if(T==='night'||T==='champ'){let sd=7;const rr=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
    for(let i=0;i<90;i++){const x=rr()*V.w,y=rr()*V.horizon*0.95,s=rr()*1.4+0.4;g.globalAlpha=0.35+rr()*0.65;g.fillStyle='#fff';g.beginPath();g.arc(x,y,s,0,TAU);g.fill()}g.globalAlpha=1;
    if(T==='night'){const mx=V.w*0.84,my=V.h*0.07;g.fillStyle='#f4f1d8';g.beginPath();g.arc(mx,my,Math.min(26,V.w*0.05),0,TAU);g.fill();g.fillStyle=SK[0];g.globalAlpha=.0;g.beginPath();g.arc(mx-8,my-5,Math.min(22,V.w*0.042),0,TAU);g.fill();g.globalAlpha=1}}
  const sx=V.w*(T==='sunset'?0.5:0.84),sy=V.h*(T==='sunset'?0.2:0.07);const sg=g.createRadialGradient(sx,sy,4,sx,sy,V.w*0.28);sg.addColorStop(0,'rgba(255,252,220,1)');sg.addColorStop(0.12,'rgba(255,242,180,.9)');sg.addColorStop(1,'rgba(255,242,180,0)');
  g.fillStyle=sg;g.fillRect(0,0,V.w,V.h);
  // side areas on desktop get a darker grass later; fill base grass
  g.fillStyle={day:'#4a9430',sunset:'#4c7a2c',night:'#1f4a2a',champ:'#2f6b34'}[T];g.fillRect(0,V.horizon,V.w,V.h);
  return c}
function drawClouds(t){
  for(let i=0;i<4;i++){const sp=6+i*2;const x=((i*0.29*V.w+t*sp)%(V.w+300))-150,y=V.h*(0.04+0.04*i)+Math.sin(t*0.3+i)*4;const s=(0.7+0.2*i)*(V.fw/420+0.3);
    const T=yard().time;cx.fillStyle={day:'rgba(255,255,255,.88)',sunset:'rgba(255,196,170,.8)',night:'rgba(120,140,190,.35)',champ:'rgba(200,210,240,.55)'}[T];for(const [dx,dy,r] of [[0,0,26],[24,-10,22],[48,0,24],[20,8,22]]){cx.beginPath();cx.arc(x+dx*s,y+dy*s,r*s,0,TAU);cx.fill()}}}

/* ======================= scene ======================= */
function drawGround(){
  const far=proj(0,0,300);
  const gg=cx.createLinearGradient(0,far.y,0,V.h);gg.addColorStop(0,'#63b040');gg.addColorStop(0.5,'#4f9c32');gg.addColorStop(1,'#3d8226');
  cx.fillStyle=gg;cx.fillRect(0,far.y,V.w,V.h-far.y);
  for(let z=-30;z<300;z+=10){if((((z+30)/10)|0)%2)continue;const a=proj(-300,0,z),b=proj(-300,0,z+10),c2=proj(300,0,z+10),d=proj(300,0,z);
    quad([a,d,c2,b],'rgba(255,255,255,.06)')}
  const p=proj(0,0,-1);ell(p.x,p.y,12*p.k,5.6*p.k,'#c89a62');ell(p.x,p.y,9.5*p.k,4.4*p.k,'#d8ab72');
  const m=proj(0,0,WD.moundZ);ell(m.x,m.y,9*m.k,4*m.k,'#c89a62');ell(m.x,m.y-0.4*m.k,2.2*m.k,0.8*m.k,'#f4f0e6');
  const hp=[proj(-0.7,0.02,1),proj(0.7,0.02,1),proj(0.7,0.02,-0.2),proj(0,0.02,-1),proj(-0.7,0.02,-0.2)];quad(hp,'#fbfbf7','#cfcfc4',1);
  // flower beds along side fences
  for(const sx of [-47,47])for(let z=0;z<76;z+=7){const q=proj(sx,0,z);const cols=['#ff6b9d','#ffd23c','#ff7b3c','#c084fc'];ell(q.x,q.y-0.8*q.k,1.4*q.k,1.1*q.k,'#2f6e26');ell(q.x+0.3*q.k,q.y-1.4*q.k,0.5*q.k,0.5*q.k,cols[((z/7)|0)%4])}}
function fencePanel(x0,z0,x1,z1,hgt,col){const a=proj(x0,0,z0),b=proj(x1,0,z1),c=proj(x1,hgt,z1),d=proj(x0,hgt,z0);quad([a,b,c,d],col,'rgba(0,0,0,.18)',1)}
function drawSideFences(){fencePanel(-50,-12,-50,FENCE_Z,FENCE_H,'#b98a55');fencePanel(50,-12,50,FENCE_Z,FENCE_H,'#b98a55')}
function drawBackFence(){
  const hgt=FENCE_H,sh=st.props.fenceShake>0?Math.sin(st.props.fenceShake*50)*0.3*st.props.fenceShake:0;
  const n=40;for(let i=0;i<n;i++){const x0=-50+i*100/n,x1=x0+100/n-0.25;
    const col=i%2?'#c9975f':'#c08e56';
    const a=proj(x0,0,FENCE_Z),b=proj(x1,0,FENCE_Z),c=proj(x1,hgt+sh,FENCE_Z),d=proj(x0,hgt+sh,FENCE_Z);
    quad([a,b,c,d],col);
    const m=proj((x0+x1)/2,hgt+0.7+sh,FENCE_Z);quad([d,c,m],'#cda06a');
    cx.strokeStyle='rgba(90,55,25,.35)';cx.lineWidth=1;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(d.x,d.y);cx.stroke()}
  for(const yy of [2,6]){const a=proj(-50,yy,FENCE_Z-0.1),b=proj(50,yy,FENCE_Z-0.1);cx.strokeStyle='#9c6b3c';cx.lineWidth=Math.max(1,0.5*a.k);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}
  for(const [x,t] of [[-30,'85 FT'],[0,'80 FT'],[30,'85 FT']]){const p=proj(x,4.3,FENCE_Z-0.2);const w=9*p.k,h=3*p.k;rrect(p.x-w/2,p.y-h/2,w,h,h*0.25,'#1f6b3a');
    cx.strokeStyle='#fff';cx.lineWidth=Math.max(1,0.15*p.k);cx.strokeRect(p.x-w/2+h*0.15,p.y-h/2+h*0.15,w-h*0.3,h-h*0.3);
    text(t,p.x,p.y+h*0.05,h*0.62,'#fff',null)}}
function drawHouse(hs,i){
  const {x0,x1,z0,wallH,ridge}=hs;
  const a=proj(x0,0,z0),b=proj(x1,0,z0),c=proj(x1,wallH,z0),d=proj(x0,wallH,z0);
  quad([a,b,c,d],hs.col,'rgba(0,0,0,.15)',1);
  cx.save();cx.beginPath();[a,b,c,d].forEach((p,k)=>k?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y));cx.closePath();cx.clip();
  cx.strokeStyle='rgba(0,0,0,.06)';cx.lineWidth=1;for(let y=1.5;y<wallH;y+=1.6){const p=proj(x0,y,z0),q=proj(x1,y,z0);cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}
  cx.restore();
  const r0=proj(x0-1.5,wallH,z0-0.5),r1=proj(x1+1.5,wallH,z0-0.5),r2=proj(x1+1.5,ridge,z0+12),r3=proj(x0-1.5,ridge,z0+12);
  quad([r0,r1,r2,r3],hs.roof,'rgba(0,0,0,.2)',1);
  const [wx0,wx1]=hs.win;const broken=st.props.win[i];
  const w0=proj(wx0,5,z0-0.1),w1=proj(wx1,5,z0-0.1),w2=proj(wx1,11,z0-0.1),w3=proj(wx0,11,z0-0.1);
  const lit=(yard().time==='night'||yard().time==='champ');quad([w0,w1,w2,w3],broken?'#2a3140':(lit?'#ffe08a':'#bfe6ff'),'#ffffff',Math.max(2,0.5*w0.k));
  const mx=proj((wx0+wx1)/2,5,z0-0.1),my=proj((wx0+wx1)/2,11,z0-0.1);cx.strokeStyle='#fff';cx.lineWidth=Math.max(1,0.35*w0.k);cx.beginPath();cx.moveTo(mx.x,mx.y);cx.lineTo(my.x,my.y);cx.stroke();
  const h0=proj(wx0,8,z0-0.1),h1=proj(wx1,8,z0-0.1);cx.beginPath();cx.moveTo(h0.x,h0.y);cx.lineTo(h1.x,h1.y);cx.stroke();
  if(broken){cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=1.2;const cc=proj((wx0+wx1)/2,8,z0-0.1);
    for(let k=0;k<7;k++){const an=k/7*TAU;cx.beginPath();cx.moveTo(cc.x,cc.y);cx.lineTo(cc.x+Math.cos(an)*(w1.x-w0.x)*0.48,cc.y+Math.sin(an)*(w0.y-w3.y)*0.48);cx.stroke()}}
  else{cx.fillStyle='rgba(255,255,255,.35)';quad([proj(wx0+0.6,5.6,z0-0.1),proj(wx0+2.4,5.6,z0-0.1),proj(wx0+4.6,10.4,z0-0.1),proj(wx0+2.8,10.4,z0-0.1)])}
  if(i!==1){const dx=(x0+x1)/2+(i===0?7:-7);const d0=proj(dx-2,0,z0-0.1),d1=proj(dx+2,0,z0-0.1),d2=proj(dx+2,7.5,z0-0.1),d3=proj(dx-2,7.5,z0-0.1);quad([d0,d1,d2,d3],i===0?'#b23a3a':'#3b5b8a','#fff',Math.max(1,0.3*d0.k))}}
function drawTrees(){
  for(const [x,z,s] of [[-58,100,1.1],[54,104,1.2],[-62,60,0.9],[60,50,0.95],[4,128,1.3]]){
    const b=proj(x,0,z),t=proj(x,22*s,z);cx.strokeStyle='#6b4a2b';cx.lineWidth=Math.max(2,2.2*s*b.k);cx.beginPath();cx.moveTo(b.x,b.y);cx.lineTo(t.x,t.y+6*s*b.k);cx.stroke();
    const sway=Math.sin(st.anim*0.8+x)*0.6*b.k;
    for(const [dx,dy,r,c] of [[0,0,11,'#2f7d32'],[-6,3,8,'#3a8f3a'],[6,3,8,'#368a36'],[0,-6,8,'#49a347'],[-3,-2,7,'#3f9a3d']]){cx.beginPath();cx.arc(t.x+dx*s*b.k+sway,t.y+dy*s*b.k,r*s*b.k,0,TAU);cx.fillStyle=c;cx.fill()}}}
function drawGarage(){
  const g=WD.garage;const {x0,x1,z0,z1,wallH,ridge}=g;const xm=(x0+x1)/2;
  quad([proj(x1,0,z0),proj(x1,0,z1),proj(x1,wallH,z1),proj(x1,wallH,z0)],'#d9c7a3','rgba(0,0,0,.15)',1);
  // side door on yard-facing wall
  quad([proj(x1+0.05,0,z1-8),proj(x1+0.05,0,z1-4),proj(x1+0.05,7.5,z1-4),proj(x1+0.05,7.5,z1-8)],'#8a5a3a');
  quad([proj(x0,0,z0),proj(x1,0,z0),proj(x1,wallH,z0),proj(x0,wallH,z0)],'#efe1c2','rgba(0,0,0,.15)',1);
  const d0=proj(x0+3,0,z0-0.05),d1=proj(x1-3,0,z0-0.05);
  quad([d0,d1,proj(x1-3,8.6,z0-0.05),proj(x0+3,8.6,z0-0.05)],'#f7f7f2','#b9b3a4',Math.max(1,0.25*d0.k));
  for(let y=2;y<8.6;y+=1.7){const a=proj(x0+3,y,z0-0.06),b=proj(x1-3,y,z0-0.06);cx.strokeStyle='#cfc9ba';cx.lineWidth=Math.max(1,0.15*a.k);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}
  for(let x=x0+6;x<x1-3;x+=3.6){const a=proj(x,7,z0-0.06),b=proj(x,8.3,z0-0.06);const w=1.6*a.k;cx.fillStyle='#9fd3f0';cx.fillRect(a.x-w/2,b.y,w,a.y-b.y)}
  if(st.props.garageDent>0){const p=proj((x0+x1)/2+2,4.5,z0-0.08);cx.strokeStyle='rgba(80,70,60,.6)';cx.lineWidth=2;for(let k=0;k<5;k++){const an=k/5*TAU+0.3;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x+Math.cos(an)*2.2*p.k,p.y+Math.sin(an)*1.6*p.k);cx.stroke()}}
  // gable triangle on front
  quad([proj(x0,wallH,z0),proj(x1,wallH,z0),proj(xm,ridge,z0)],'#e6d6b4','rgba(0,0,0,.12)',1);
  // roof slopes
  quad([proj(x0-1.5,wallH,z0-1.5),proj(x1+1.2,wallH,z0-1.5),proj(x1+1.2,ridge,z0-1.5),proj(x0-1.5,ridge,z0-1.5)].slice(0,2).concat([proj(xm,ridge,z0-1.5)]),'#7a5140');
  quad([proj(x1+1.2,wallH,z0-1.5),proj(x1+1.2,wallH,z1+1.5),proj(xm,ridge,z1+1.5),proj(xm,ridge,z0-1.5)],'#6f4a39','rgba(0,0,0,.2)',1);
  quad([proj(x0-1.5,wallH,z0-1.5),proj(x0-1.5,wallH,z1+1.5),proj(xm,ridge,z1+1.5),proj(xm,ridge,z0-1.5)],'#7d5442','rgba(0,0,0,.2)',1);
  cx.strokeStyle='rgba(0,0,0,.12)';cx.lineWidth=1;
  for(let k=1;k<6;k++){const t=k/6;const y=lerp(wallH,ridge,t);const xa=lerp(x1+1.2,xm,t);const a=proj(xa,y,z0-1.5),b=proj(xa,y,z1+1.5);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
function drawClothesline(){
  const L=WD.line;const p0=proj(L.x0,0,L.z),p1=proj(L.x0,L.y+1,L.z),q0=proj(L.x1,0,L.z),q1=proj(L.x1,L.y+1,L.z);
  cx.strokeStyle='#8a8f98';cx.lineWidth=Math.max(2,0.35*p0.k);cx.lineCap='round';cx.beginPath();cx.moveTo(p0.x,p0.y);cx.lineTo(p1.x,p1.y);cx.stroke();cx.beginPath();cx.moveTo(q0.x,q0.y);cx.lineTo(q1.x,q1.y);cx.stroke();
  for(const p of [p1,q1]){cx.beginPath();cx.moveTo(p.x-1.2*p.k,p.y);cx.lineTo(p.x+1.2*p.k,p.y);cx.stroke()}
  const down=st.props.line;const a=proj(L.x0,L.y,L.z),b=proj(L.x1,L.y,L.z);
  const cols=['#ff6b6b','#ffd93d','#6bcBff','#ffffff','#b388ff','#7bed9f'];
  cx.strokeStyle=down?'rgba(230,230,230,.6)':'#f0f0f0';cx.lineWidth=Math.max(1,0.12*p0.k);
  if(!down){cx.beginPath();cx.moveTo(a.x,a.y);cx.quadraticCurveTo((a.x+b.x)/2,(a.y+b.y)/2+0.5*a.k,b.x,b.y);cx.stroke();
    for(let i=0;i<6;i++){const x=lerp(L.x0+3,L.x1-3,i/5);const t=proj(x,L.y-0.1,L.z);const sw=Math.sin(st.anim*2+i)*0.3;
      const w=3.2*t.k,h=(3.4+(i%2))*t.k;cx.save();cx.translate(t.x,t.y);cx.rotate(sw*0.15);cx.fillStyle=cols[i];cx.fillRect(-w/2,0,w,h);
      cx.fillStyle='rgba(0,0,0,.08)';cx.fillRect(-w/2,h*0.8,w,h*0.2);cx.fillStyle='#c49a6c';cx.fillRect(-w*0.35,-0.4*t.k,0.3*t.k,0.6*t.k);cx.fillRect(w*0.25,-0.4*t.k,0.3*t.k,0.6*t.k);cx.restore()}}
  else{const g0=proj(L.x0,0.1,L.z+2),g1=proj(L.x1,0.1,L.z+3);cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(g0.x+4*g0.k,g0.y);cx.quadraticCurveTo((g0.x+g1.x)/2,g0.y+2*g0.k,g1.x-3*g1.k,g1.y);cx.lineTo(b.x,b.y);cx.stroke();
    for(let i=0;i<6;i++){const x=lerp(L.x0+3,L.x1-3,i/5);const t=proj(x,0.05,L.z+2.5+(i%2));ell(t.x,t.y,2.2*t.k,0.8*t.k,cols[i])}}}
function drawGrill(){
  const G0=WD.grill,tip=st.props.grill;const p=proj(G0.x,0,G0.z);const k=p.k;
  cx.save();cx.translate(p.x,p.y);if(tip)cx.rotate(1.35);
  cx.strokeStyle='#2b2b2b';cx.lineWidth=Math.max(1,0.25*k);cx.beginPath();cx.moveTo(-1.4*k,0);cx.lineTo(-1.1*k,-3.2*k);cx.moveTo(1.4*k,0);cx.lineTo(1.1*k,-3.2*k);cx.stroke();
  cx.beginPath();cx.ellipse(0,-3.6*k,2.4*k,1.9*k,0,0,Math.PI);cx.fillStyle='#2f3136';cx.fill();
  cx.beginPath();cx.ellipse(0,-3.7*k,2.4*k,0.7*k,0,0,TAU);cx.fillStyle='#44474d';cx.fill();
  cx.beginPath();cx.ellipse(0,-5.0*k,2.4*k,1.5*k,0,Math.PI,TAU);cx.fillStyle='#3a3d43';cx.fill();
  cx.fillStyle='#c0c4cc';cx.fillRect(-0.3*k,-6.8*k,0.6*k,0.5*k);
  if(!tip){ell(-1.4*k,-0.3*k,0.4*k,0.4*k,'#111');ell(1.4*k,-0.3*k,0.4*k,0.4*k,'#111')}
  cx.restore();
  if(tip){for(let i=0;i<3;i++){const t=(st.anim*0.6+i*0.33)%1;cx.globalAlpha=(1-t)*0.5;ell(p.x+(i-1)*1.2*k-t*2*k,p.y-2*k-t*7*k,(1+t*2)*k,(1+t*2)*k,'#d9d9d9')}cx.globalAlpha=1;
    for(const dx of [-3.5,4.2]){const b=proj(G0.x+dx,0.1,G0.z+1.5);ell(b.x,b.y,1*b.k,0.4*b.k,'#d9a066');ell(b.x,b.y-0.3*b.k,0.8*b.k,0.25*b.k,'#6b3a1e')}}}
function drawChair(i){
  const C=WD.chairs[i],tip=st.props['chair'+i];const p=proj(C.x,0,C.z),k=p.k;
  cx.save();cx.translate(p.x,p.y);if(tip)cx.rotate(i?-1.3:1.3);
  cx.fillStyle='#f7f7f7';
  cx.beginPath();cx.moveTo(-2*k,-1.6*k);cx.lineTo(2*k,-1.6*k);cx.lineTo(1.7*k,-2.2*k);cx.lineTo(-1.7*k,-2.2*k);cx.closePath();cx.fill();
  cx.beginPath();cx.moveTo(-1.8*k,-2.2*k);cx.lineTo(-2.1*k,-5.6*k);cx.lineTo(2.1*k,-5.6*k);cx.lineTo(1.8*k,-2.2*k);cx.closePath();cx.fill();
  cx.strokeStyle='#c5c9d2';cx.lineWidth=1;for(let s=1;s<4;s++){cx.beginPath();cx.moveTo(-1.9*k,(-2.2-s*0.85)*k);cx.lineTo(1.9*k,(-2.2-s*0.85)*k);cx.stroke()}
  cx.strokeStyle='#d7dae0';cx.lineWidth=Math.max(1,0.25*k);cx.beginPath();cx.moveTo(-1.7*k,-1.8*k);cx.lineTo(-2*k,0);cx.moveTo(1.7*k,-1.8*k);cx.lineTo(2*k,0);cx.stroke();
  cx.restore()}
function drawPool(){
  const P=WD.pool;
  quad([proj(P.x0-2,0.05,P.z0-2),proj(P.x1+2,0.05,P.z0-2),proj(P.x1+2,0.05,P.z1+2),proj(P.x0-2,0.05,P.z1+2)],'#e6dcc6','#c9bda5',1);
  const a=proj(P.x0,0.06,P.z0),b=proj(P.x1,0.06,P.z0),c=proj(P.x1,0.06,P.z1),e=proj(P.x0,0.06,P.z1);
  const wg=cx.createLinearGradient(0,c.y,0,a.y);wg.addColorStop(0,'#3fc1f0');wg.addColorStop(1,'#1b86d6');
  quad([a,b,c,e],wg,'#ffffff',Math.max(1.5,0.4*a.k));
  cx.save();cx.beginPath();[a,b,c,e].forEach((p,k)=>k?cx.lineTo(p.x,p.y):cx.moveTo(p.x,p.y));cx.closePath();cx.clip();
  cx.strokeStyle='rgba(255,255,255,.35)';cx.lineWidth=1.5;
  for(let i=0;i<5;i++){const z=P.z0+2+i*3;const p=proj(P.x0+1,0.07,z),q=proj(P.x1-1,0.07,z);cx.beginPath();for(let x=p.x;x<q.x;x+=6){cx.lineTo(x,p.y+Math.sin(x*0.08+st.anim*3+i)*1.5)}cx.stroke()}
  cx.restore();
  const f=proj(P.x0+4,0.08,P.z0+4);cx.lineWidth=Math.max(2,0.8*f.k);cx.strokeStyle='#ff5d73';cx.beginPath();cx.ellipse(f.x,f.y,2*f.k,0.9*f.k,0,0,TAU);cx.stroke();
  const u=proj(P.x1+1.5,0,P.z1+1),k=u.k;cx.strokeStyle='#ddd';cx.lineWidth=Math.max(1,0.25*k);cx.beginPath();cx.moveTo(u.x,u.y);cx.lineTo(u.x,u.y-9*k);cx.stroke();
  for(let i=0;i<6;i++){cx.beginPath();cx.moveTo(u.x,u.y-9*k);cx.arc(u.x,u.y-7.5*k,5*k,Math.PI+i*Math.PI/6,Math.PI+(i+1)*Math.PI/6);cx.closePath();cx.fillStyle=i%2?'#ff5d73':'#fff';cx.fill()}}
function drawHedges(){
  for(const [x,z] of [[-20,86],[15,86]]){const p=proj(x,0,z);const k=p.k;for(const [dx,dy,r] of [[0,2.2,2.6],[-2.4,1.8,2],[2.4,1.8,2]]){ell(p.x+dx*k,p.y-dy*k,r*k,r*0.85*k,'#357a2e');ell(p.x+dx*k-0.5*k,p.y-dy*k-0.6*k,r*0.6*k,r*0.45*k,'#4a9a3c')}}}

/* ---------- characters (v1.0.1: redrawn as illustrated adult players, pass 2) ---------- */
const CH_OL='rgba(26,20,38,.6)';
function chGrad(x0,y0,x1,y1,stops){const g=cx.createLinearGradient(x0,y0,x1,y1);stops.forEach(s=>g.addColorStop(s[0],s[1]));return g}
function chStroke(pts,col,lw){cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.strokeStyle=col;cx.lineWidth=lw;cx.lineCap='round';cx.lineJoin='round';cx.stroke()}
function chPolyPath(pts){cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath()}
// One continuous tapered limb through all joints (no joint circles). pts [[x,y]], ws [half widths]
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
// tapered limb with optionally rounded caps: caps 'start'|'end'|'both'|undefined
function chLimb2(pts,ws,c,shade,ol,olw,caps){
  const {Lf,Rt,Nn}=chChainGeo(pts,ws);const n=pts.length;
  const cs=caps==='start'||caps==='both', ce=caps==='end'||caps==='both';
  const ang=(p,q)=>Math.atan2(q[1]-p[1],q[0]-p[0]);
  cx.beginPath();cx.moveTo(Lf[0][0],Lf[0][1]);
  for(let i=1;i<n;i++)cx.lineTo(Lf[i][0],Lf[i][1]);
  if(ce){const a=ang(pts[n-1],Lf[n-1]);cx.arc(pts[n-1][0],pts[n-1][1],ws[n-1],a,a-Math.PI,true)}
  else cx.lineTo(Rt[n-1][0],Rt[n-1][1]);
  for(let i=n-2;i>=0;i--)cx.lineTo(Rt[i][0],Rt[i][1]);
  if(cs){const a=ang(pts[0],Rt[0]);cx.arc(pts[0][0],pts[0][1],ws[0],a,a-Math.PI,true)}
  cx.closePath();
  const p0=pts[0],w0=ws[0],n0=Nn[0];
  const g=cx.createLinearGradient(p0[0]+n0[0]*w0,p0[1]+n0[1]*w0,p0[0]-n0[0]*w0,p0[1]-n0[1]*w0);
  g.addColorStop(0,c);g.addColorStop(0.5,c);g.addColorStop(1,shade);
  cx.fillStyle=g;cx.fill();
  if(ol){cx.strokeStyle=ol;cx.lineWidth=olw;cx.lineJoin='round';cx.stroke()}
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
  return {Lf,Rt,Nn}}
// point on limb centreline at fraction t, offset sideways by o (fraction of width)
function chAlong(pts,t){const seg=(pts.length-1)*t,i=Math.min(pts.length-2,Math.floor(seg)),f=seg-i;return [pts[i][0]+(pts[i+1][0]-pts[i][0])*f,pts[i][1]+(pts[i+1][1]-pts[i][1])*f]}
function chSide(geo,pts,t,o){const c=chAlong(pts,t);const i=Math.min(pts.length-1,Math.round((pts.length-1)*t));const n=geo.Nn[i];const w=(geo.Lf,1);return [c,n]}

function drawPitcher(){
  const m=proj(0.6,0,WD.moundZ+1),k=m.k;const ph=st.phase;
  cx.save();cx.translate(m.x,m.y);
  ell(0,0,2.3*k,0.6*k,'rgba(0,0,0,.18)');
  const wind=ph==='windup'?Math.sin(Math.min(1,st.phaseT/0.75)*Math.PI):0;
  const rel=(ph==='pitch')?Math.min(1,st.phaseT/0.35):0;
  const S=k,u=v=>v*S,ol=Math.max(0.6,0.055*S);
  const SK='#e7b58a',SKS='#bf8358',SKH='#f5cfaa',NAVY='#24345c',NAVYS='#141e3a',NAVYL='#38497a',ORG='#f08a24',ORGS='#bf5f16',ORGH='#ffb15a';
  // ---- adult proportions: ~7.3 heads tall, total ~12.6 units ----
  const liftKx=0.62+wind*0.5, liftKy=-3.55+wind*1.35;       // lifted knee
  const liftAx=0.72+wind*1.25, liftAy=-0.12-wind*1.75;      // lifted ankle
  // cleats
  const cleat=(x,y,rot)=>{cx.save();cx.translate(u(x),u(y));cx.rotate(rot||0);
    chPolyPath([[u(-0.3),u(-0.42)],[u(0.26),u(-0.44)],[u(0.62),u(-0.1)],[u(0.6),u(0.06)],[u(-0.34),u(0.06)]]);
    cx.fillStyle=chGrad(0,u(-0.44),0,u(0.06),[[0,'#3c414d'],[1,'#13151b']]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
    chStroke([[u(-0.3),u(0.05)],[u(0.58),u(0.05)]],'#cfd3db',Math.max(0.5,0.05*S));cx.restore()};
  cleat(-1.0,-0.05,0);
  cleat(liftAx+0.05,liftAy+0.02,wind*0.9);
  // hips / pants
  chPolyPath([[u(-1.08),u(-6.75)],[u(1.08),u(-6.75)],[u(1.18),u(-5.55)],[u(0.12),u(-5.75)],[u(0),u(-6.15)],[u(-0.12),u(-5.75)],[u(-1.18),u(-5.55)]]);
  cx.fillStyle=chGrad(u(-1.1),0,u(1.1),0,[[0,NAVYS],[0.4,NAVY],[0.7,NAVYL],[1,NAVYS]]);cx.fill();
  chStroke([[u(-1.08),u(-6.75)],[u(-1.18),u(-5.6)]],CH_OL,ol);chStroke([[u(1.08),u(-6.75)],[u(1.18),u(-5.6)]],CH_OL,ol);
  // legs
  const legL=[[u(-0.58),u(-6.0)],[u(-0.8),u(-3.55)],[u(-0.95),u(-0.35)]];
  const legR=[[u(0.58),u(-6.0)],[u(liftKx),u(liftKy)],[u(liftAx),u(liftAy-0.2)]];
  const gL=chChain(legL,[u(0.66),u(0.46),u(0.3)],NAVY,NAVYS,CH_OL,ol);
  const gR=chChain(legR,[u(0.66),u(0.46),u(0.3)],NAVY,NAVYS,CH_OL,ol);
  // pant folds
  for(const [lg,g] of [[legL,gL],[legR,gR]]){
    const a=chAlong(lg,0.18),b=chAlong(lg,0.42);chStroke([a,b],'rgba(255,255,255,.10)',Math.max(0.5,0.07*S));
    const c=chAlong(lg,0.55),d=chAlong(lg,0.72);chStroke([[c[0]-u(0.12),c[1]],[d[0]-u(0.1),d[1]]],'rgba(0,0,0,.18)',Math.max(0.5,0.05*S))}
  // stirrups: white socks on lower leg with navy band on top
  const sock=(lg,lift)=>{const a=chAlong(lg,0.66),b=chAlong(lg,0.8),c=chAlong(lg,1.0);
    chChain([a,b,c],[u(0.38),u(0.35),u(0.31)],'#f4f4f2','#c6c9d1',CH_OL,ol*0.8);
    const a2=chAlong(lg,0.66),b2=chAlong(lg,0.75);
    chChain([a2,b2],[u(0.39),u(0.37)],NAVYL,NAVYS);
    chStroke([[b2[0]-u(0.3),b2[1]],[b2[0]+u(0.3),b2[1]]],'#f08a24',Math.max(0.5,0.06*S))};
  sock(legL);sock(legR);
  const lean=rel*0.1;cx.save();cx.rotate(lean);
  // torso: broad shoulders, narrower waist (athletic V)
  chPolyPath([[u(-1.95),u(-10.05)],[u(-1.45),u(-10.62)],[u(-0.5),u(-10.82)],[u(0.5),u(-10.82)],[u(1.45),u(-10.62)],[u(1.95),u(-10.05)],
    [u(1.62),u(-9.2)],[u(1.22),u(-8.0)],[u(1.12),u(-6.6)],[u(-1.12),u(-6.6)],[u(-1.22),u(-8.0)],[u(-1.62),u(-9.2)]]);
  cx.fillStyle=chGrad(u(-1.9),u(-10.6),u(1.9),u(-6.8),[[0,ORGH],[0.42,ORG],[1,ORGS]]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
  // chest/fold shading
  chStroke([[u(-0.7),u(-9.4)],[u(-0.82),u(-7.4)]],'rgba(110,45,0,.22)',Math.max(0.5,0.06*S));
  chStroke([[u(0.75),u(-9.2)],[u(0.85),u(-7.2)]],'rgba(110,45,0,.2)',Math.max(0.5,0.05*S));
  chStroke([[u(-1.3),u(-10.25)],[u(0),u(-10.45)],[u(1.3),u(-10.25)]],'rgba(255,255,255,.22)',Math.max(0.5,0.08*S));
  // V collar
  chPolyPath([[u(-0.4),u(-10.8)],[0,u(-9.95)],[u(0.4),u(-10.8)],[u(0.22),u(-10.86)],[0,u(-10.25)],[u(-0.22),u(-10.86)]]);cx.fillStyle='#fff4e0';cx.fill();
  // hem stripe + number
  cx.fillStyle='rgba(255,255,255,.9)';cx.fillRect(u(-1.14),u(-7.3),u(2.28),u(0.2));
  cx.fillStyle='#fff';cx.font='bold '+Math.max(5,0.95*S)+'px Arial';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('21',0,u(-8.55));
  // belt
  cx.fillStyle='#2a2118';cx.fillRect(u(-1.14),u(-6.78),u(2.28),u(0.28));cx.fillStyle='#d9b24a';cx.fillRect(u(-0.14),u(-6.8),u(0.28),u(0.32));
  // neck
  chChain([[0,u(-10.6)],[0,u(-11.25)]],[u(0.34),u(0.32)],SK,SKS);
  // glove arm (screen left), bent, glove in front of chest
  const gl=[[u(-1.62),u(-10.1)],[u(-2.12),u(-8.65)],[u(-1.25-rel*0.3),u(-8.55+rel*0.5)]];
  chChain([gl[0],gl[1]],[u(0.5),u(0.4)],ORG,ORGS,CH_OL,ol);            // sleeve
  chChain([gl[1],gl[2]],[u(0.34),u(0.3)],SK,SKS,CH_OL,ol);             // forearm
  cx.save();cx.translate(gl[2][0]-u(0.25),gl[2][1]+u(0.05));
  cx.beginPath();cx.ellipse(0,0,u(0.82),u(0.92),0.1,0,TAU);cx.fillStyle=chGrad(u(-0.8),u(-0.9),u(0.8),u(0.9),[[0,'#b5763c'],[0.6,'#8b5526'],[1,'#5a3514']]);cx.fill();
  cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
  cx.beginPath();cx.ellipse(u(0.05),u(0.08),u(0.36),u(0.42),0,0,TAU);cx.fillStyle='#6a3d1a';cx.fill();
  chStroke([[u(-0.5),u(-0.6)],[u(-0.22),u(-0.12)]],'#d9a066',Math.max(0.5,0.05*S));
  chStroke([[u(0.28),u(-0.66)],[u(0.42),u(-0.32)]],'#3d220c',Math.max(0.5,0.05*S));
  chStroke([[u(-0.62),u(0.35)],[u(-0.2),u(0.7)],[u(0.35),u(0.62)]],'rgba(40,20,5,.35)',Math.max(0.5,0.05*S));
  cx.restore();
  // throwing arm (screen right)
  const sh=[u(1.62),u(-10.1)];
  let elb=[u(2.3),u(-8.95-wind*0.2)], hnd=[u(2.55+wind*0.35),u(-9.05-wind*2.85)];
  if(rel>0){elb=[u(2.25-rel*1.2),u(-9.1+rel*0.9)];hnd=[u(1.75-rel*2.7),u(-8.75+rel*1.5)]}
  chChain([sh,elb],[u(0.5),u(0.38)],ORG,ORGS,CH_OL,ol);
  chChain([elb,hnd],[u(0.32),u(0.25)],SK,SKS,CH_OL,ol);
  // hand
  cx.beginPath();cx.ellipse(hnd[0],hnd[1],u(0.28),u(0.3),0,0,TAU);cx.fillStyle=SK;cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol*0.8;cx.stroke();
  if((ph==='windup'||ph==='ready')&&wind<0.92){ell(hnd[0]+u(0.05),hnd[1]-u(0.32),u(0.32),u(0.32),'#fff');cx.strokeStyle='#c9ccd4';cx.lineWidth=ol*0.6;cx.beginPath();cx.arc(hnd[0]+u(0.05),hnd[1]-u(0.32),u(0.32),0,TAU);cx.stroke()}
  // ---- head: smaller, angular adult face ----
  cx.save();cx.translate(0,u(-11.2));cx.scale(0.86,0.86);cx.translate(0,u(11.2)); // smaller adult head (~7.3 heads tall)
  const hy0=-12.0; // centre of head
  // ears
  cx.beginPath();cx.ellipse(u(-0.86),u(hy0+0.05),u(0.16),u(0.26),0,0,TAU);cx.fillStyle=SKS;cx.fill();
  cx.beginPath();cx.ellipse(u(0.86),u(hy0+0.05),u(0.16),u(0.26),0,0,TAU);cx.fillStyle=SKS;cx.fill();
  // skull with defined jaw and chin
  chPolyPath([[u(-0.84),u(hy0-0.45)],[u(-0.8),u(hy0-0.85)],[u(-0.4),u(hy0-1.02)],[u(0.4),u(hy0-1.02)],[u(0.8),u(hy0-0.85)],
    [u(0.84),u(hy0-0.45)],[u(0.8),u(hy0+0.2)],[u(0.66),u(hy0+0.62)],[u(0.36),u(hy0+0.92)],[u(0),u(hy0+1.0)],
    [u(-0.36),u(hy0+0.92)],[u(-0.66),u(hy0+0.62)],[u(-0.8),u(hy0+0.2)]]);
  cx.fillStyle=chGrad(u(-0.85),u(hy0-1),u(0.85),u(hy0+1),[[0,SKH],[0.55,SK],[1,SKS]]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
  // cheekbone / jaw shading
  chStroke([[u(-0.66),u(hy0+0.18)],[u(-0.55),u(hy0+0.52)],[u(-0.3),u(hy0+0.8)]],'rgba(120,60,30,.22)',Math.max(0.5,0.05*S));
  chStroke([[u(0.7),u(hy0+0.2)],[u(0.58),u(hy0+0.55)]],'rgba(120,60,30,.18)',Math.max(0.5,0.05*S));
  // sideburns / hair
  chPolyPath([[u(-0.84),u(hy0-0.6)],[u(-0.88),u(hy0+0.12)],[u(-0.68),u(hy0+0.08)],[u(-0.68),u(hy0-0.6)]]);cx.fillStyle='#3e2614';cx.fill();
  chPolyPath([[u(0.84),u(hy0-0.6)],[u(0.88),u(hy0+0.12)],[u(0.68),u(hy0+0.08)],[u(0.68),u(hy0-0.6)]]);cx.fillStyle='#3e2614';cx.fill();
  // brows (angled, heavier)
  chPolyPath([[u(-0.6),u(hy0-0.3)],[u(-0.18),u(hy0-0.36)],[u(-0.18),u(hy0-0.25)],[u(-0.58),u(hy0-0.2)]]);cx.fillStyle='#34200f';cx.fill();
  chPolyPath([[u(0.6),u(hy0-0.3)],[u(0.18),u(hy0-0.36)],[u(0.18),u(hy0-0.25)],[u(0.58),u(hy0-0.2)]]);cx.fillStyle='#34200f';cx.fill();
  // eyes: smaller, almond
  for(const sx of [-1,1]){cx.beginPath();cx.ellipse(u(sx*0.37),u(hy0-0.08),u(0.14),u(0.075),0,0,TAU);cx.fillStyle='#f6f2ea';cx.fill();
    cx.beginPath();cx.arc(u(sx*0.37+0.01),u(hy0-0.08),u(0.065),0,TAU);cx.fillStyle='#2a2118';cx.fill();
    chStroke([[u(sx*0.37-0.15),u(hy0-0.13)],[u(sx*0.37+0.15),u(hy0-0.14)]],'#2a1a10',Math.max(0.5,0.035*S))}
  // nose: bridge + defined base
  chStroke([[u(-0.03),u(hy0-0.12)],[u(-0.08),u(hy0+0.3)],[u(0.1),u(hy0+0.34)]],SKS,Math.max(0.6,0.05*S));
  chStroke([[u(-0.12),u(hy0+0.36)],[u(0.12),u(hy0+0.37)]],'rgba(110,55,30,.45)',Math.max(0.5,0.035*S));
  // mouth: small, firm
  chStroke([[u(-0.22),u(hy0+0.6)],[u(0.02),u(hy0+0.62)],[u(0.24),u(hy0+0.58)]],'#8a4a3a',Math.max(0.6,0.045*S));
  chStroke([[u(-0.12),u(hy0+0.76)],[u(0.12),u(hy0+0.77)]],'rgba(120,60,30,.22)',Math.max(0.5,0.035*S));
  // cap: crown + brim
  chPolyPath([[u(-0.9),u(hy0-0.5)],[u(-0.88),u(hy0-1.0)],[u(-0.45),u(hy0-1.28)],[u(0.45),u(hy0-1.28)],[u(0.88),u(hy0-1.0)],[u(0.9),u(hy0-0.5)],[u(0),u(hy0-0.66)]]);
  cx.fillStyle=chGrad(u(-0.9),u(hy0-1.3),u(0.9),u(hy0-0.5),[[0,'#ef4a4a'],[0.5,'#d62828'],[1,'#9e1b1b']]);cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
  chPolyPath([[u(-0.92),u(hy0-0.52)],[u(-1.55),u(hy0-0.42)],[u(-1.58),u(hy0-0.2)],[u(-0.3),u(hy0-0.36)],[u(0.92),u(hy0-0.5)],[0,u(hy0-0.66)]]);
  cx.fillStyle='#b51f1f';cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
  cx.fillStyle='#fff';cx.font='bold '+Math.max(4,0.48*S)+'px Arial';cx.fillText('C',u(0.02),u(hy0-0.92));
  cx.restore();
  cx.restore();
  cx.restore()}

function drawBatter(){
  // Before the swing, the batter loads and strides as the pitch comes in.
  // Once the swing starts, swingAnim runs from contact through the follow-through, so the bat meets the ball right away.
  let sw=0;const a=st.swingAnim||0;
  if(a>0)sw=lerp(0.40,1,clamp(a,0,1));
  else if(st.phase==='pitch'&&st.ball&&!st.swung){const u=st.ball.t/st.ball.dur;sw=clamp((u-0.30)/0.62,0,1)*0.30}
  else if((st.phase==='ready'||st.phase==='windup')&&st.pitchNo>0)sw=0;
  swingPose(sw)}
// v1.0.6: batter drawn from behind, three-quarter back, facing the pitcher, like the Wii Sports Baseball stance.
// The camera is behind home plate, so we see his back, the bat held up beside the head on the plate side,
// and both feet. Phases: stance, load, stride, contact, extension, follow-through.
// Pose keys: t = swing progress, hx/hy = hands, ba = bat angle (radians, -PI/2 is straight up),
// hip = hip shift (+ toward the plate), cr = crouch (lowers the hips), fx = front (left) foot x,
// bx = back (right) foot x, fl = front foot lift, bp = back foot pivot onto the toe,
// tw = torso turn, hd = head turn toward the pitcher.
const SWING_KEYS=[
  {t:0.00,hx:1.42,hy:-13.15,ba:-1.68,hip:0.00,cr:0.85,fx:-1.28,bx:1.34,fl:0,   bp:0,   tw:0.00,hd:0.00},
  {t:0.14,hx:1.62,hy:-13.48,ba:-1.92,hip:-0.18,cr:1.00,fx:-1.18,bx:1.38,fl:0.48,bp:0,   tw:-0.04,hd:0.00},
  {t:0.30,hx:1.38,hy:-13.10,ba:-1.62,hip:-0.04,cr:0.90,fx:-1.52,bx:1.32,fl:0.04,bp:0.06,tw:0.02,hd:0.00},
  {t:0.46,hx:2.15,hy:-10.35,ba:-0.08,hip:0.30,cr:0.62,fx:-1.48,bx:1.10,fl:0,   bp:0.50,tw:0.30,hd:0.00},
  {t:0.64,hx:1.70,hy:-11.40,ba:-0.90,hip:0.42,cr:0.48,fx:-1.46,bx:0.86,fl:0,   bp:0.82,tw:0.55,hd:0.00},
  {t:0.82,hx:-0.05,hy:-12.70,ba:-2.30,hip:0.30,cr:0.36,fx:-1.42,bx:0.50,fl:0,   bp:1.00,tw:0.80,hd:0.00},
  {t:1.00,hx:-1.05,hy:-12.55,ba:-2.95,hip:0.16,cr:0.30,fx:-1.40,bx:0.22,fl:0,   bp:1.00,tw:1.00,hd:0.00}];
function swingPoseAt(sw){
  sw=clamp(sw,0,1);let i=0;while(i<SWING_KEYS.length-2&&sw>SWING_KEYS[i+1].t)i++;
  const a=SWING_KEYS[i],b=SWING_KEYS[i+1];let f=(sw-a.t)/(b.t-a.t);f=clamp(f,0,1);f=f*f*(3-2*f);
  const o={};for(const k in a)o[k]=lerp(a[k],b[k],f);return o}
function swingPose(sw){
  const p=proj(-3.6+(st.bx||0),0,-0.6),k=p.k*0.66;
  const S=k,u=v=>v*S,ol=Math.max(0.6,0.055*S);
  const SK='#e6b386',SKS='#bf835a',SKH='#f4cba2',BLU='#2a68e6',BLUS='#173f9e',BLUH='#5b93ff',PANT='#eeeeea',PANTS='#b9bdc7',HELM='#1e3a8a',HELMS='#12245c',HELMH='#3b63c9';
  const P=swingPoseAt(sw);
  const hipX=P.hip, hipDrop=P.cr, tw=P.tw;
  cx.save();cx.translate(p.x,p.y);
  ell(u(hipX),0,3.1*k,0.78*k,'rgba(0,0,0,.2)');

  // ---- cleats seen from behind: heel toward the camera, toe pointing away and slightly out ----
  const shoe=(x,y,side,pivot)=>{
    cx.save();cx.translate(u(x),u(y));
    if(pivot){cx.translate(0,u(-0.02));cx.rotate(-pivot*0.38);}
    const s=side; // -1 left foot, +1 right foot
    chPolyPath([
      [u(-0.46),u(-0.18)],[u(-0.40),u(-0.78)],[u(-0.18),u(-1.02)],[u(0.22),u(-1.00)],
      [u(0.48),u(-0.72)],[u(0.50+s*0.10),u(-0.16)],[u(0.42),u(0.10)],[u(-0.42),u(0.10)]]);
    cx.fillStyle=chGrad(0,u(-1.0),0,u(0.1),[[0,'#3a404c'],[1,'#14161c']]);cx.fill();
    cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
    chStroke([[u(-0.40),u(0.06)],[u(0.40),u(0.06)]],'#d5d8e0',Math.max(0.5,0.05*S));
    chStroke([[u(-0.16),u(-0.72)],[u(0.18),u(-0.70)]],'rgba(255,255,255,.22)',Math.max(0.5,0.045*S));
    for(let i=0;i<3;i++)chStroke([[u(-0.22+i*0.22),u(0.08)],[u(-0.22+i*0.22),u(0.20)]],'#9aa0aa',Math.max(0.5,0.035*S));
    cx.restore()};

  const legTop=-6.55+hipDrop;
  const drawLeg=(lg,shade)=>{
    chChain(lg,[u(0.72),u(0.52),u(0.34)],shade? '#e4e6eb':PANT, shade?'#b0b5c0':PANTS, CH_OL, ol);
    const a=chAlong(lg,0.16),b=chAlong(lg,0.46);
    chStroke([[a[0]+u(0.16),a[1]],[b[0]+u(0.12),b[1]]],'rgba(255,255,255,.45)',Math.max(0.5,0.06*S));
    const s0=chAlong(lg,0.72),s1=chAlong(lg,0.86),s2=chAlong(lg,1.0);
    chChain([s1,s2],[u(0.36),u(0.34)],'#f7f7f5','#d0d3da');
    chChain([s0,s1],[u(0.40),u(0.38)],HELM,HELMS);
    chStroke([[s1[0]-u(0.32),s1[1]],[s1[0]+u(0.32),s1[1]]],'#f28c28',Math.max(0.5,0.06*S))};

  // back foot (right): heel lifts and the foot turns onto the toe as the hips open
  const piv=P.bp;
  const backAnkleX=P.bx-0.02-piv*0.10;
  const backAnkleY=-0.62-piv*0.95;
  const kneeBend=Math.min(P.cr,1.15);
  // front leg (left): lifts in the load, short stride, then plants and straightens
  const frontAnkleX=P.fx;
  const frontAnkleY=-0.58-P.fl;
  const straighten=clamp((sw-0.30)/0.40,0,1);
  const frontKneeX=lerp(P.fx+0.16-kneeBend*0.04, P.fx+0.22, straighten);
  const backKneeX=lerp(P.bx-0.16+kneeBend*0.04, P.bx-0.02, piv);

  const legF=[[u(-0.62+hipX),u(legTop)],[u(frontKneeX+hipX*0.25),u(-3.45+hipDrop*0.45-P.fl*0.25)],[u(frontAnkleX),u(frontAnkleY)]];
  const legB=[[u(0.62+hipX),u(legTop)],[u(backKneeX+hipX*0.2),u(-3.40+hipDrop*0.45)],[u(backAnkleX),u(backAnkleY)]];
  drawLeg(legF,true);
  drawLeg(legB,false);
  shoe(frontAnkleX, -0.02-P.fl, -1, 0);
  shoe(backAnkleX, -0.02-piv*0.85, 1, piv);

  // hips / seat, seen from behind
  const hw=1.26;
  cx.save();cx.translate(u(hipX),u(hipDrop));cx.translate(0,u(-7.48));cx.rotate(tw*0.30);cx.translate(0,-u(-7.48));
  chPolyPath([[u(-hw),u(-7.55)],[u(hw),u(-7.55)],[u(hw-0.04),u(-5.95)],[u(0.16),u(-6.22)],[u(-0.16),u(-6.22)],[u(-hw+0.04),u(-5.95)]]);
  cx.fillStyle=chGrad(u(-hw),0,u(hw),0,[[0,PANTS],[0.45,PANT],[1,'#d5d8df']]);cx.fill();
  chStroke([[u(-hw),u(-7.52)],[u(-hw-0.04),u(-5.9)]],CH_OL,ol);
  chStroke([[u(hw),u(-7.52)],[u(hw+0.04),u(-5.9)]],CH_OL,ol);
  chStroke([[u(0),u(-6.2)],[u(0.04),u(-7.15)]],'rgba(80,90,110,.28)',Math.max(0.5,0.05*S));
  cx.restore();

  // upper body turns at the waist and stays joined to the pants
  const waistY=-7.48+hipDrop;
  cx.save();cx.translate(u(hipX),u(hipDrop));cx.translate(0,u(-7.48));cx.rotate(tw*0.22);cx.translate(0,-u(-7.48));

  // torso from behind: broad shoulders, narrower waist, back of the jersey
  const twc=clamp(tw,0,1);
  const sh=2.15-twc*0.55;
  const shL2=sh-twc*0.25, shR2=sh+twc*0.10;
  chPolyPath([
    [u(-shL2),u(-11.85+twc*0.22)],[u(-shL2+0.45),u(-12.55+twc*0.18)],[u(-0.55-twc*0.35),u(-12.78)],[u(0.55-twc*0.30),u(-12.78-twc*0.10)],[u(shR2-0.45-twc*0.25),u(-12.55-twc*0.12)],[u(shR2-twc*0.15),u(-11.85-twc*0.18)],
    [u(shR2-0.28),u(-10.7)],[u(1.42-twc*0.10),u(-9.2)],[u(1.32),u(-7.42)],
    [u(-1.32),u(-7.42)],[u(-1.42+twc*0.10),u(-9.2)],[u(-shL2+0.28),u(-10.7+twc*0.15)]]);
  cx.fillStyle=chGrad(u(-sh),u(-12.7),u(sh),u(-7.5),[[0,BLUH],[0.42,BLU],[1,BLUS]]);cx.fill();
  cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
  // spine fold and shoulder seam
  chStroke([[u(-0.05),u(-12.15)],[u(0.02),u(-8.1)]],'rgba(10,30,90,.22)',Math.max(0.5,0.06*S));
  chStroke([[u(-sh+0.35),u(-11.55)],[u(sh-0.35),u(-11.55)]],'rgba(255,255,255,.22)',Math.max(0.5,0.07*S));
  // back number
  cx.fillStyle='#f4f7ff';cx.font='bold '+Math.max(7,1.7*S)+'px Arial';cx.textAlign='center';cx.textBaseline='middle';
  cx.fillText('7',u(0.02+twc*0.42),u(-10.05));
  // belt
  cx.fillStyle='#23201c';cx.fillRect(u(-1.34),u(-7.70),u(2.68),u(0.34));
  cx.fillStyle='#d9b24a';cx.fillRect(u(-0.18),u(-7.74),u(0.36),u(0.40));

  // head stays looking out at the pitcher while the shoulders turn through the swing
  cx.save();cx.translate(0,u(-12.7));cx.rotate(-tw*0.50);cx.translate(0,-u(-12.7));
  // neck
  chChain([[u(0),u(-12.55)],[u(P.hd*0.4),u(-13.15)]],[u(0.40),u(0.38)],SK,SKS);

  // head from behind: back of the helmet, both ear flaps, no face
  const hx0=P.hd*0.55, hy0=-14.22;
  cx.beginPath();cx.ellipse(u(hx0-1.02),u(hy0+0.18),u(0.22),u(0.32),0,0,TAU);cx.fillStyle=SKS;cx.fill();
  cx.beginPath();cx.ellipse(u(hx0+1.02),u(hy0+0.18),u(0.22),u(0.32),0,0,TAU);cx.fillStyle=SK;cx.fill();
  cx.beginPath();cx.ellipse(u(hx0),u(hy0+0.05),u(1.02),u(1.18),0,0,TAU);
  cx.fillStyle=chGrad(u(hx0-1),u(hy0-1.2),u(hx0+1),u(hy0+1.1),[[0,HELMH],[0.45,HELM],[1,HELMS]]);cx.fill();
  cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
  // ear flaps
  chPolyPath([[u(hx0-1.08),u(hy0-0.15)],[u(hx0-0.78),u(hy0-0.05)],[u(hx0-0.72),u(hy0+0.72)],[u(hx0-1.05),u(hy0+0.62)]]);
  cx.fillStyle=HELMS;cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
  chPolyPath([[u(hx0+1.08),u(hy0-0.15)],[u(hx0+0.78),u(hy0-0.05)],[u(hx0+0.72),u(hy0+0.72)],[u(hx0+1.05),u(hy0+0.62)]]);
  cx.fillStyle=HELMS;cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
  // helmet ridge
  chStroke([[u(hx0-0.15),u(hy0-1.05)],[u(hx0),u(hy0+0.85)]],'rgba(8,20,60,.28)',Math.max(0.5,0.06*S));
  chStroke([[u(hx0-0.55),u(hy0-0.85)],[u(hx0-0.15),u(hy0-1.02)],[u(hx0+0.35),u(hy0-0.82)]],'rgba(255,255,255,.32)',Math.max(0.6,0.07*S));
  // hair at the nape
  chPolyPath([[u(hx0-0.42),u(hy0+0.78)],[u(hx0+0.42),u(hy0+0.78)],[u(hx0+0.28),u(hy0+1.08)],[u(hx0-0.28),u(hy0+1.08)]]);
  cx.fillStyle='#3a2412';cx.fill();
  cx.restore();

  // ---- arms and bat ----
  const hx=u(P.hx), hy=u(P.hy);
  const arm=(sh,el,hd,ws,far)=>{
    const Pp=[sh,[(sh[0]+el[0])/2,(sh[1]+el[1])/2],el,[(el[0]+hd[0])/2,(el[1]+hd[1])/2],hd];
    chLimb2(Pp,ws,far?'#d39f74':SK,SKS,CH_OL,ol,'both');
    const S2=[Pp[0],Pp[1],Pp[2],[Pp[2][0]+(Pp[3][0]-Pp[2][0])*0.18,Pp[2][1]+(Pp[3][1]-Pp[2][1])*0.18]];
    chLimb2(S2,[ws[0]*1.15,ws[1]*1.12,ws[2]*1.08,ws[2]*1.02],far?'#2456c4':BLU,BLUS,null,0,'start');
    const g=chChainGeo(S2,[ws[0]*1.15,ws[1]*1.12,ws[2]*1.08,ws[2]*1.02]);
    chStroke(g.Lf,CH_OL,ol);chStroke(g.Rt,CH_OL,ol);chStroke([g.Lf[3],g.Rt[3]],CH_OL,ol*0.9)};
  const elbow=(sx,sy,bend,side)=>{const mx=(sx+hx)/2,my=(sy+hy)/2;const dx=hx-sx,dy=hy-sy;const L=Math.hypot(dx,dy)||1;return [mx+(-dy/L)*bend*side,my+(dx/L)*bend*side]};
  const ext=clamp((sw-0.30)/0.28,0,1);
  const bend=u(1.05-0.55*ext);
  // left shoulder (front arm) and right shoulder (back arm)
  const shL=[u(-1.55+twc*0.30),u(-11.55+twc*0.20)], shR=[u(1.55-twc*0.55),u(-11.55-twc*0.15)];
  // v1.0.8: each arm ends in its own glove on the bat handle. The left (front) hand grips
  // nearer the knob, the right (back) hand just above it, spaced along the bat so both read clearly.
  const bcx=Math.cos(P.ba), bsy=Math.sin(P.ba);
  const lhx=hx-bcx*u(0.40), lhy=hy-bsy*u(0.40);   // left hand, toward the knob
  const rhx=hx+bcx*u(0.42), rhy=hy+bsy*u(0.42);   // right hand, toward the barrel
  const elbowTo=(sx,sy,gx,gy,bend,side)=>{const mx=(sx+gx)/2,my=(sy+gy)/2;const dx=gx-sx,dy=gy-sy;const L=Math.hypot(dx,dy)||1;return [mx+(-dy/L)*bend*side,my+(dx/L)*bend*side]};
  // left elbow: out to the batter's left and a little down, so the forearm visibly climbs to the left glove
  const eL0=elbowTo(shL[0],shL[1],lhx,lhy,bend,-1);
  const eL=eL0;
  const eR=elbowTo(shR[0],shR[1],rhx,rhy,bend*0.85,1);
  arm(shL,eL,[lhx,lhy],[u(0.58),u(0.50),u(0.42),u(0.34),u(0.28)],true);
  arm(shR,eR,[rhx,rhy],[u(0.62),u(0.54),u(0.46),u(0.36),u(0.30)],false);

  // bat first, then gloves over the handle so the hands stay on the bat
  cx.save();cx.translate(hx,hy);cx.rotate(P.ba);
  const bl=8.0*k;const bgc=cx.createLinearGradient(0,0,bl,0);bgc.addColorStop(0,'#8a5a2b');bgc.addColorStop(0.3,'#c68a4a');bgc.addColorStop(1,'#e0a866');
  cx.fillStyle=bgc;cx.beginPath();cx.moveTo(-0.35*k,-0.22*k);cx.lineTo(bl*0.6,-0.34*k);cx.lineTo(bl,-0.72*k);cx.lineTo(bl,0.72*k);cx.lineTo(bl*0.6,0.34*k);cx.lineTo(-0.35*k,0.22*k);cx.closePath();cx.fill();
  cx.strokeStyle='rgba(60,35,15,.55)';cx.lineWidth=ol*0.7;cx.stroke();
  cx.beginPath();cx.ellipse(-0.28*k,0,0.16*k,0.28*k,0,0,TAU);cx.fillStyle='#6e4520';cx.fill();
  if(st.fireBat>0){cx.globalCompositeOperation='lighter';for(let i=0;i<8;i++){const fx=bl*(0.3+0.7*i/8),fy=Math.sin(st.anim*20+i)*0.4*k;const r=(0.8+0.5*Math.sin(st.anim*15+i*2))*k;const fg=cx.createRadialGradient(fx,fy,0,fx,fy,r*1.6);fg.addColorStop(0,'rgba(255,240,150,.9)');fg.addColorStop(0.5,'rgba(255,120,20,.6)');fg.addColorStop(1,'rgba(255,60,0,0)');cx.fillStyle=fg;cx.beginPath();cx.arc(fx,fy,r*1.6,0,TAU);cx.fill()}cx.globalCompositeOperation='source-over'}
  cx.restore();

  // v1.0.8: two separate batting gloves wrapped around the handle, left hand below right hand
  const glove=(gx,gy,fill)=>{
    cx.save();cx.translate(gx,gy);cx.rotate(P.ba+Math.PI/2);
    cx.beginPath();cx.ellipse(0,0,u(0.36),u(0.46),0,0,TAU);cx.fillStyle=fill;cx.fill();cx.strokeStyle=CH_OL;cx.lineWidth=ol;cx.stroke();
    for(const ky of [-0.16,0.02,0.20])chStroke([[-u(0.26),u(ky)],[u(0.26),u(ky)]],'#b9bec9',Math.max(0.5,0.035*S));
    cx.restore()};
  glove(lhx,lhy,'#e6e9ef');
  glove(rhx,rhy,'#f4f4f6');

  cx.restore(); // torso
  cx.restore(); // batter

  // swing trail follows the bat barrel
  if(sw>0&&sw<1){cx.save();cx.globalAlpha=(1-sw)*0.5;cx.strokeStyle=st.fireBat>0?'#ff9a1f':'#ffffff';cx.lineWidth=Math.max(3,0.7*k);cx.beginPath();
    let started=false;
    for(let v=Math.max(0.40,sw-0.22);v<=sw+0.0001;v+=0.02){const q=swingPoseAt(v);
      const lx=u(q.hx)+Math.cos(q.ba)*blTrail(k), ly=u(q.hy)+Math.sin(q.ba)*blTrail(k);
      const waistAbs=-7.48+q.cr, rot=q.tw*0.22;
      const rx=lx, ry=ly-u(waistAbs);
      const tx=p.x+u(q.hip)+rx*Math.cos(rot)-ry*Math.sin(rot), ty=p.y+u(waistAbs)+rx*Math.sin(rot)+ry*Math.cos(rot);
      if(!started){cx.moveTo(tx,ty);started=true}else cx.lineTo(tx,ty)}
    cx.stroke();cx.restore()}
}
function blTrail(k){return 8.0*k}
function drawBallAt(b){
  const p=proj(b.x,b.y,b.z);const r=Math.max(b.mode==='pitch'?4.5:5.5,b.r*p.k)*(b.r>0.3?1.5:1);
  if(b.y>0.05){const s=proj(b.x,0.02,b.z);cx.globalAlpha=clamp(0.35-b.y*0.004,0.08,0.35);ell(s.x,s.y,b.r*s.k*1.2,b.r*s.k*0.45,'#000');cx.globalAlpha=1}
  const g=cx.createRadialGradient(p.x-r*0.35,p.y-r*0.35,r*0.1,p.x,p.y,r);g.addColorStop(0,'#ffffff');g.addColorStop(0.7,'#f1f1ea');g.addColorStop(1,'#c9c9bf');
  if(b.glow){cx.save();cx.shadowColor=b.glow;cx.shadowBlur=r*2.2}
  ell(p.x,p.y,r,r,b.glow==='#ffd23c'?'#fff3b0':g);
  if(b.glow)cx.restore();
  if(r>4){cx.strokeStyle='#d33';cx.lineWidth=Math.max(1,r*0.12);cx.beginPath();cx.arc(p.x-r*0.9,p.y,r*0.9,-0.9,0.9);cx.stroke();cx.beginPath();cx.arc(p.x+r*0.9,p.y,r*0.9,Math.PI-0.9,Math.PI+0.9);cx.stroke()}
  return p}

/* ---------- time-of-day tint + decorations per backyard ---------- */
function drawYardFx(){
  const T=yard().time;
  if(T==='sunset'){cx.fillStyle='rgba(255,120,40,.10)';cx.fillRect(0,0,V.w,V.h)}
  if(T==='night'||T==='champ'){
    cx.fillStyle=T==='night'?'rgba(8,14,50,.34)':'rgba(10,16,60,.22)';cx.fillRect(0,0,V.w,V.h);
    // stadium light poles behind the back fence corners, with light cones
    for(const sx of [-46,46]){const base=proj(sx,0,FENCE_Z+3),top=proj(sx,46,FENCE_Z+3),k=base.k;
      cx.save();cx.globalCompositeOperation='lighter';
      const lg=cx.createRadialGradient(top.x,top.y,2,top.x,top.y,40*k);lg.addColorStop(0,'rgba(255,250,220,.55)');lg.addColorStop(1,'rgba(255,250,220,0)');
      cx.fillStyle=lg;cx.fillRect(top.x-40*k,top.y-40*k,80*k,80*k);cx.restore();
      cx.strokeStyle='#3b4252';cx.lineWidth=Math.max(2,0.7*k);cx.beginPath();cx.moveTo(base.x,base.y);cx.lineTo(top.x,top.y);cx.stroke();
      rrect(top.x-4.5*k,top.y-3.2*k,9*k,3.4*k,0.6*k,'#2a2f3a');
      for(let i=0;i<4;i++){ell(top.x+(-3.3+i*2.2)*k,top.y-1.6*k,0.8*k,0.8*k,'#fffbe0')}}}
  if(T==='champ'){ // pennant strings across the yard
    const cols=['#ff4d4d','#ffd23c','#4dabff','#ffffff','#7bed9f'];
    for(const [z,y] of [[FENCE_Z+1,FENCE_H+9]]){cx.strokeStyle='rgba(255,255,255,.7)';cx.lineWidth=1.5;
      const a=proj(-50,y,z),c=proj(50,y,z);cx.beginPath();cx.moveTo(a.x,a.y);cx.quadraticCurveTo((a.x+c.x)/2,(a.y+c.y)/2+1.5*a.k,c.x,c.y);cx.stroke();
      for(let i=0;i<15;i++){const x=-47+i*6.7;const sag=Math.sin((i/14)*Math.PI)*1.2;const p=proj(x,y-sag,z);const w=2.2*p.k,hh=3.2*p.k;
        cx.fillStyle=cols[i%cols.length];cx.beginPath();cx.moveTo(p.x-w/2,p.y);cx.lineTo(p.x+w/2,p.y);cx.lineTo(p.x,p.y+hh);cx.closePath();cx.fill()}}}}

/* ======================= particles & floating text ======================= */
function burst(x,y,z,col,n,spd,life,size){for(let i=0;i<n;i++){const a=Math.random()*TAU,e=rnd(-0.3,1.2);const v=spd*rnd(0.3,1);
  st.parts.push({x,y,z,vx:Math.cos(a)*v,vy:Math.abs(Math.sin(a))*v*e+spd*0.3,vz:Math.sin(a)*v*0.6,life:life*rnd(0.7,1.2),max:life,col:Array.isArray(col)?col[i%col.length]:col,size:(size||0.5)*rnd(0.7,1.3),g:1})}}
function ring(x,y,z,col,size){st.parts.push({ring:true,x,y,z,life:0.45,max:0.45,col,size})}
function floatText(txt,x,y,z,col,size){st.floats.push({txt,x,y,z,life:1.3,max:1.3,col:col||'#fff',size:size||1})}
function drawParts(dt){
  for(let i=st.parts.length-1;i>=0;i--){const p=st.parts[i];p.life-=dt;if(p.life<=0){st.parts.splice(i,1);continue}
    const k=p.life/p.max;
    if(p.ring){const q=proj(p.x,p.y,p.z);cx.globalAlpha=k;cx.strokeStyle=p.col;cx.lineWidth=3*k+1;cx.beginPath();cx.arc(q.x,q.y,p.size*q.k*(1-k)+4,0,TAU);cx.stroke();cx.globalAlpha=1;continue}
    p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.g)p.vy-=40*dt;if(p.y<0){p.y=0;p.vy*=-0.3}
    const q=proj(p.x,p.y,p.z);cx.globalAlpha=Math.min(1,k*1.5);cx.fillStyle=p.col;
    if(p.fire){cx.globalCompositeOperation='lighter'}
    cx.beginPath();cx.arc(q.x,q.y,Math.max(1,p.size*q.k*(0.4+0.6*k)),0,TAU);cx.fill();cx.globalCompositeOperation='source-over'}
  cx.globalAlpha=1;
  for(let i=st.floats.length-1;i>=0;i--){const f=st.floats[i];f.life-=dt;if(f.life<=0){st.floats.splice(i,1);continue}
    const q=proj(f.x,f.y,f.z);const age=1-f.life/f.max;const sz=Math.max(14,2.6*q.k)*f.size*(age<0.15?0.6+age/0.15*0.5:1.1-Math.min(0.1,age-0.15));
    cx.globalAlpha=Math.min(1,f.life*2.5);text(f.txt,q.x,q.y-age*40,sz,f.col,'rgba(40,20,0,.75)')}
  cx.globalAlpha=1}

/* ======================= pitching & swinging ======================= */
const POW={fire:{name:'FLAMING BAT',col:'#ff7a1a'},giant:{name:'GIANT BALL',col:'#5cc8ff'},star:{name:'LUCKY STAR',col:'#ffd23c'}};
function pitchPlan(n){
  // n is 1-based pitch number
  const types=['fast','slow','fast','curve','fast','slow','curve','fast','change','fast'];
  let type=types[(n-1)%types.length];if(n>10)type=Math.random()<0.5?'fast':'curve';
  let power=null;if(n===3)power='giant';else if(n===6)power='fire';else if(n===9)power='star';else if(n>10&&Math.random()<0.34)power=['giant','fire','star'][(Math.random()*3)|0];
  const speed={fast:1.0,slow:1.32,curve:1.12,change:1.45}[type];
  // v1.0.2: pitches 3+ can go inside (toward the batter, negative x), middle or outside, so moving the batter matters.
  // Pitches 1-2 stay down the middle so the first swings play like before.
  let spot=type==='curve'?rnd(-0.6,0.6):rnd(-0.35,0.35);
  if(n>2){const r=Math.random();spot=r<0.36?rnd(-2.1,-1.3):r<0.72?rnd(1.3,2.1):rnd(-0.4,0.4)}
  return {type,power,dur:speed*rnd(0.95,1.05)*yard().pitch,targetX:spot,spot:spot<-1?'inside':spot>1?'outside':'middle'}}
function startPitch(){
  st.pitchNo++;
  if(st.pitchNo>st.totalPitches){endRound();return}
  st.pitch=pitchPlan(st.pitchNo);st.phase='ready';st.phaseT=0;st.swung=false;st.swingAnim=0;st.ball=null;st.trail=[];st.shot=null;st.meter=null;st.lastHit=null;
  st.fireBat=0;resetPropsSoft();
  HUD.update()}
function resetPropsSoft(){/* props stay knocked over for the round; reset between rounds */}
const CONTACT_Z=1.0;
function releasePitch(){
  const p=st.pitch;st.phase='pitch';st.phaseT=0;
  const glow=p.power?POW[p.power].col:null;
  st.ball={x:0.8,y:5.6,z:WD.moundZ-1,vx:0,vy:0,vz:0,r:p.power==='giant'?0.62:0.24,glow,star:p.power==='star',mode:'pitch',t:0,dur:p.dur};
  st.ball.x0=0.8;st.ball.y0=5.6;st.ball.z0=WD.moundZ-1;
  Snd.play('pitch',0.5)}
function updatePitchBall(dt){
  const b=st.ball,p=st.pitch;b.t+=dt;const u=clamp(b.t/b.dur,0,1.6);
  b.z=lerp(b.z0,CONTACT_Z,u);
  const curve=p.type==='curve'?Math.sin(u*Math.PI)*1.6:0;
  b.x=lerp(b.x0,p.targetX,u)+curve*(1-u*0.3);
  b.y=lerp(b.y0,2.9,u)+Math.sin(u*Math.PI)*1.1-(p.type==='change'?u*u*0.8:0);
  if(b.t>b.dur+0.2&&!st.swung){ // taken pitch = strike
    st.swung=true;strikeOut('STRIKE!',true)}
  else if(b.t>b.dur+0.2&&st.swung){/* miss already handled */}}
function timingWindows(){const giant=st.pitch&&st.pitch.power==='giant';const m=yard().win*upWin();return {perfect:(giant?0.075:0.045)*m,good:(giant?0.15:0.105)*m,ok:(giant?0.24:0.175)*m}}
/* ---------- v1.0.2: batter left/right movement ---------- */
const BOX_RANGE=2.3;      // feet the batter can shift either way inside the batter's box
const MOVE_SPEED=5.4;     // feet per second
const REACH_FULL=1.05;    // pitch within this of the batter's spot: full timing result
const REACH_EDGE=1.9;     // within this: contact, but one grade worse; beyond: out of reach
const heldKeys=new Set();
const touchMove={left:false,right:false};
let padMoveX=0;
function moveAxis(){
  let d=0;
  const K=save.keys;
  if(heldKeys.has(K.left)||(K.left!=='ArrowLeft'&&K.swing!=='ArrowLeft'&&K.pause!=='ArrowLeft'&&heldKeys.has('ArrowLeft')))d-=1;
  if(heldKeys.has(K.right)||(K.right!=='ArrowRight'&&K.swing!=='ArrowRight'&&K.pause!=='ArrowRight'&&heldKeys.has('ArrowRight')))d+=1;
  if(touchMove.left)d-=1;if(touchMove.right)d+=1;
  d+=padMoveX;
  return clamp(d,-1,1)}
function updateBatterMove(dt){
  if(st.bx==null)st.bx=0;
  const canMove=st.phase==='ready'||st.phase==='windup'||st.phase==='pitch';
  const d=canMove?moveAxis():0;
  if(d)st.bx=clamp(st.bx+d*MOVE_SPEED*dt,-BOX_RANGE,BOX_RANGE)}
function clearMoveInput(){heldKeys.clear();touchMove.left=touchMove.right=false}
function pitchReach(){const px=st.pitch?st.pitch.targetX:0;return Math.abs(px-(st.bx||0))}
function swing(){
  if(st.mode!=='play'||st.paused||Ads.busy)return;
  if(st.phase==='result'){skipResult();return}
  if(st.phase==='flight'){st.ff=true;return}
  if(st.swung)return;
  if(st.phase==='ready'||st.phase==='windup'){ // early swing before pitch: whiff
    st.swung=true;st.swingAnim=0.001;Snd.play('swing',0.8);strikeOut('TOO EARLY!',false);return}
  if(st.phase!=='pitch'||!st.ball)return;
  st.swung=true;st.swingAnim=0.001;Snd.play('swing',0.8);
  const b=st.ball;const dt=b.t-b.dur;const W=timingWindows();const ad=Math.abs(dt);
  st.meter={dt,q:ad<=W.perfect?'perfect':ad<=W.good?'good':ad<=W.ok?'ok':'miss',W};
  if(ad>W.ok){strikeOut(dt<0?'EARLY!':'LATE!',false);return}
  // v1.0.2: where the batter stands decides whether the bat can meet this pitch
  const reach=pitchReach();st.meter.reach=reach;
  if(reach>REACH_EDGE){st.meter.q='miss';strikeOut('OUT OF REACH!',false);return}
  if(reach>REACH_FULL){st.meter.off=true;
    if(st.meter.q==='ok'){st.meter.q='miss';strikeOut('OFF THE END!',false);return}
    st.meter.q=st.meter.q==='perfect'?'good':'ok'}
  contact(dt,st.meter.q)}
// v1.0.8: the miss tip depends on where the batter stands. If he is already as far as the box
// allows toward the pitch, don't tell him to move toward it; say which way the pitch went instead.
function reachTip(){
  const px=st.pitch?st.pitch.targetX:0, bx=st.bx||0;
  const dx=px-bx;
  const side=dx<0?'inside':'outside';
  const atLimitToward = dx<0 ? bx<=-BOX_RANGE+0.12 : dx>0 ? bx>=BOX_RANGE-0.12 : true;
  if(Math.abs(dx)<=REACH_EDGE) return 'Good spot, time the swing';
  if(atLimitToward) return 'Too far '+side+' to reach from here';
  return dx<0?'Move left toward the pitch':'Move right toward the pitch'}
function strikeOut(label,taken){
  st.phase='result';st.shot=null;st.phaseT=0;st.combo=0;
  st.results.push({hr:false,pts:0,dist:0});
  const locMiss=label==='OUT OF REACH!'||label==='OFF THE END!';
  st.banner={title:taken?'STRIKE!':label==='TOO EARLY!'||locMiss?label:'SWING & MISS!',sub:taken?'You didn\'t swing':locMiss?reachTip():label,col:'#f87171',t:0};
  Snd.play(taken?'catch': 'swing',0.9,taken?1:1.2);vib(40);
  if(st.ball){st.ball.mode='caught';st.ball.x=2.2;st.ball.y=2.2;st.ball.z=-1.5}
  HUD.update()}

/* hit: compute launch */
function contact(dt,q){
  const b=st.ball;const p=st.pitch;
  const fire=p.power==='fire',star=p.power==='star',giant=p.power==='giant';
  let quality=q==='perfect'?1:q==='good'?0.8:0.55;
  let speed=(44+quality*30)*rnd(0.98,1.02)*upSpeed();
  let elev;
  if(q==='perfect')elev=rnd(29,33);else if(q==='good')elev=dt<0?rnd(20,26):rnd(34,41);else elev=dt<0?rnd(4,12):rnd(52,64);
  // direction: early = pull to left field, late = push right
  let az=clamp(dt*125,-30,30)+rnd(-1.5,1.5);
  if(fire){speed*=1.18;elev=clamp(elev,26,36)}
  if(star){speed*=1.07}
  const er=elev*Math.PI/180,ar=az*Math.PI/180;
  b.vx=Math.sin(ar)*Math.cos(er)*speed;b.vy=Math.sin(er)*speed;b.vz=Math.cos(ar)*Math.cos(er)*speed;
  b.mode='fly';b.x=-0.6;b.z=CONTACT_Z;b.y=3.0;
  st.phase='flight';st.phaseT=0;st.ff=false;st.slowmo=q==='perfect'?0.35:1;
  st.hitStop=q==='perfect'?0.07:0.03;
  st.shot={grounder:elev<15,maxY:3.0,landT:null,q,dt,bonus:[],bonusPts:0,hr:false,maxZ:0,dist:0,landed:false,hits:0,fire,star,giant,pool:false,t:0,bounces:0,settled:0,mult:star?2:1};
  st.trail=[];
  const cp=proj(b.x,b.y,b.z);
  if(q==='perfect'){Snd.play('perfect',1);st.shake=10;st.flash=0.35;st.flashCol='#fff';vib([20,30,40]);ring(b.x,b.y,b.z,'#fff',6);floatText('PERFECT!',b.x,b.y+3,b.z+2,'#ffd23c',1.3)}
  else{Snd.play('crack',q==='good'?0.95:0.7,q==='good'?1:0.9);st.shake=q==='good'?6:3;vib(25);if(q==='good')floatText(dt<0?'GOOD':'GOOD',b.x,b.y+3,b.z+2,'#fff',1)}
  if(fire){Snd.play('fire',0.8)}
  if(giant)burst(b.x,b.y,b.z,'#bfe9ff',10,10,0.5,0.5);
  if(q==='ok')floatText(elev<15?'GROUNDER':'POP UP',b.x,b.y+3,b.z+2,'#e2e8f0',0.9);
  st.fireBat=fire?3:0;
  HUD.update()}

/* ======================= ball flight physics ======================= */
const BR=0.24;
function addBonus(key,label,pts,x,y,z,col){
  const s=st.shot;if(!s||s.bonus.includes(key))return;s.bonus.push(key);s.bonusPts+=pts;
  floatText(label+' +'+pts,x,y+2,z,col||'#ffd23c',1.05)}
function stepFlight(dt){
  const b=st.ball,s=st.shot;if(!b||!s)return;
  const sub=6,h=dt/sub;
  for(let i=0;i<sub;i++){
    if(b.mode!=='fly'&&b.mode!=='roll')break;
    b.vy+=-32.174*h;
    const drag=0.0026;const sp=Math.hypot(b.vx,b.vy,b.vz);b.vx-=b.vx*sp*drag*h;b.vz-=b.vz*sp*drag*h;b.vy-=b.vy*sp*drag*h;
    const pz=b.z;
    b.x+=b.vx*h;b.y+=b.vy*h;b.z+=b.vz*h;
    s.t+=h;
    // trail
    st.trailT=(st.trailT||0)+h;if(st.trailT>0.02){st.trailT=0;st.trail.push({x:b.x,y:b.y,z:b.z,fire:s.fire});if(st.trail.length>40)st.trail.shift()}
    if(s.fire&&Math.random()<0.6)st.parts.push({x:b.x,y:b.y,z:b.z,vx:rnd(-3,3),vy:rnd(0,4),vz:rnd(-3,3),life:0.4,max:0.4,col:Math.random()<0.5?'#ffb13c':'#ff5a1f',size:0.7,fire:true});
    // ---- back fence
    if(pz<FENCE_Z&&b.z>=FENCE_Z){
      const f=(FENCE_Z-pz)/(b.z-pz);const yy=b.y-(b.y)*0+ 0; 
      if(b.y<=FENCE_H+b.r){b.z=FENCE_Z-b.r-0.05;b.vz=-Math.abs(b.vz)*0.35;b.vx*=0.7;st.props.fenceShake=0.5;Snd.play('fence',0.9);burst(b.x,b.y,FENCE_Z,'#c9975f',6,8,0.5,0.5)}
      else if(!s.hr){s.hr=true;s.crossX=b.x;Snd.play(s.q==='perfect'?'cheerbig':'cheer',0.8);banner('HOME RUN!',null,'#ffd23c')}}
    if(b.z<FENCE_Z&&pz>=FENCE_Z&&b.y<=FENCE_H){b.z=FENCE_Z+b.r+0.05;b.vz=Math.abs(b.vz)*0.35}
    // side fences
    if(Math.abs(b.x)>50-b.r&&b.y<FENCE_H&&b.z<FENCE_Z){b.x=Math.sign(b.x)*(50-b.r);b.vx=-b.vx*0.4;Snd.play('fence',0.6)}
    // ---- garage
    garageCollide(b,s);
    // ---- clothesline
    const L=WD.line;
    if(!st.props.line&&Math.abs(b.z-L.z)<1.2+b.r&&b.x>L.x0&&b.x<L.x1&&b.y<L.y+1.2+b.r){st.props.line=true;addBonus('line','CLOTHESLINE!',150,b.x,L.y,L.z,'#fff');
      Snd.play('clothesline',0.9);burst(b.x,L.y-1,L.z,['#ff6b6b','#ffd93d','#6bcBff','#fff','#b388ff'],16,10,1.0,0.8);b.vz*=0.9}
    // ---- grill
    const G0=WD.grill;
    if(!st.props.grill&&b.y<5&&Math.hypot(b.x-G0.x,b.z-G0.z)<2.6+b.r){st.props.grill=true;addBonus('grill','GRILL SHOT!',125,G0.x,5,G0.z,'#ffb13c');
      Snd.play('grill',1);burst(G0.x,3,G0.z,['#555','#888','#d9a066','#ff7a1a'],14,12,0.9,0.6);st.shake=5;
      const nx=(b.x-G0.x),nz=(b.z-G0.z),d=Math.hypot(nx,nz)||1;b.vx+=nx/d*8;b.vz=Math.abs(b.vz)*0.85+4}
    // ---- chairs
    WD.chairs.forEach((C,ci)=>{if(!st.props['chair'+ci]&&b.y<5.6&&Math.hypot(b.x-C.x,b.z-C.z)<2.6+b.r){st.props['chair'+ci]=true;addBonus('chair'+ci,'LAWN CHAIR!',100,C.x,5.6,C.z,'#fff');
      Snd.play('furniture',0.9);burst(C.x,2,C.z,['#fff','#ddd'],8,10,0.7,0.6);b.vz=Math.abs(b.vz)*0.88}});
    // ---- beyond fence: windows, pool, houses
    if(b.z>FENCE_Z)beyondFence(b,s,h);
    // ---- pool: ball drops into the neighbor's pool
    if(b.z>FENCE_Z&&inPoolCheck(b)&&b.y<=b.r+0.6&&b.vy<0&&b.mode!=='pool'){s.pool=true;s.landed=true;s.landX=b.x;s.landZ=b.z;b.mode='pool';b.y=0.1;
      if(!s.hr){s.hr=true}
      Snd.play('splash',1);burst(b.x,0.3,b.z,['#bfe9ff','#fff','#6fd3ff'],26,16,1.1,0.7);addBonus('pool',"NEIGHBOR'S POOL!",300,b.x,3,b.z,'#7fe3ff');st.dogT=3;Snd.play('dog',0.7);break}
    // ---- ground
    if(b.y<=b.r){
      b.y=b.r;
      if(!s.landed){s.landed=true;s.landX=b.x;s.landZ=b.z;
        if(s.pool){} else if(b.z>FENCE_Z&&s.hr){} }
      const inPool=inPoolCheck(b);
      if(inPool){s.pool=true;b.mode='pool';b.vy=0;Snd.play('splash',1);burst(b.x,0.3,b.z,['#bfe9ff','#fff','#6fd3ff'],26,16,1.1,0.7);addBonus('pool',"NEIGHBOR'S POOL!",300,b.x,3,b.z,'#7fe3ff');st.dogT=3;Snd.play('dog',0.7);break}
      if(b.vy<-6){b.vy=-b.vy*0.38;b.vx*=0.7;b.vz*=0.7;s.bounces++;Snd.play('bounce',clamp(-b.vy/30,0.2,0.8));burst(b.x,0.1,b.z,'#8fbf5a',5,5,0.4,0.4)}
      else{b.vy=0;b.mode='roll';const fr=Math.pow(0.25,h);b.vx*=fr;b.vz*=fr;
        if(Math.hypot(b.vx,b.vz)<2.5){s.settled+=h}else s.settled=0}}
    if(s.t>9)break;
    if(s.landed&&s.landT==null)s.landT=s.t;
    if(s.landed&&s.hr&&b.z>FENCE_Z+4&&s.landT!=null&&s.t>s.landT+0.9){s.settled=1;break}
  }
  s.maxZ=Math.max(s.maxZ,b.z);s.maxY=Math.max(s.maxY||0,b.y);
  const done=b.mode==='pool'||s.settled>0.35||s.t>9||(b.mode==='roll'&&Math.hypot(b.vx,b.vz)<2.5&&s.settled>0.35);
  if(done&&st.phase==='flight')finishShot()}
function inPoolCheck(b){const P=WD.pool;return b.x>P.x0&&b.x<P.x1&&b.z>P.z0&&b.z<P.z1}
function garageCollide(b,s){
  const g=WD.garage;const r=b.r;
  // front face (garage door) at z=z0, x in [x0,x1]
  if(b.x>g.x0-r&&b.x<g.x1+r&&b.y<g.wallH+r){
    if(b.vz>0&&b.z+r>=g.z0&&b.z<g.z0+3){b.z=g.z0-r-0.05;b.vz=-Math.abs(b.vz)*0.62;b.vx+=6;st.props.garageDent++;Snd.play('garage',1);st.shake=6;
      addBonus('garage','GARAGE DOOR!',100,b.x,b.y+2,g.z0,'#fff');burst(b.x,b.y,g.z0,'#f7f7f2',8,9,0.5,0.5);return}
    if(b.vz<0&&b.z-r<=g.z1&&b.z>g.z1-3&&b.x<g.x1){b.z=g.z1+r;b.vz=Math.abs(b.vz)*0.5}}
  // yard-facing side wall x=x1
  if(b.z>g.z0&&b.z<g.z1&&b.y<g.wallH+r&&b.x<g.x1+r&&b.x>g.x1-3){b.x=g.x1+r+0.05;b.vx=Math.abs(b.vx)*0.6+3;Snd.play('garage',0.8);st.props.garageDent++;
    addBonus('garage','GARAGE WALL!',100,b.x,b.y+2,b.z,'#fff')}
  // roof: right slope from ridge (xm) down to x1+1.2 ; check if ball is above roof and inside footprint
  const xm=(g.x0+g.x1)/2;
  if(b.x>g.x0-1.5&&b.x<g.x1+1.2&&b.z>g.z0-1.5&&b.z<g.z1+1.5){
    const dx=Math.abs(b.x-xm);const half=(g.x1+1.2-xm);
    const roofY=lerp(g.ridge,g.wallH,clamp(dx/half,0,1));
    if(b.y<roofY+r&&b.y>g.wallH-1.5){
      b.y=roofY+r+0.05;if(b.vy<0)b.vy=-b.vy*0.45+6;b.vx+=(b.x>xm?1:-1)*10;b.vz=Math.abs(b.vz)*0.9;
      Snd.play('roof',1);addBonus('roof','OFF THE ROOF!',175,b.x,roofY+3,b.z,'#ffb13c');burst(b.x,roofY,b.z,'#7a5140',8,8,0.5,0.5);st.shake=5}}
}
function beyondFence(b,s,h){
  WD.houses.forEach((H,i)=>{
    if(b.x>H.x0&&b.x<H.x1&&b.z+b.r>=H.z0&&b.z<H.z0+4){
      const [w0,w1]=H.win;
      if(b.x>w0&&b.x<w1&&b.y>5&&b.y<11){if(!st.props.win[i]){st.props.win[i]=true;Snd.play('window',1);burst(b.x,b.y,H.z0,['#bfe6ff','#fff','#dff4ff'],18,12,0.9,0.5);
          addBonus('win'+i,'WINDOW BREAKER!',250,b.x,b.y+2,H.z0,'#bfe6ff');st.shake=7;st.dogT=3;Snd.play('dog',0.7)}
        b.vz*=0.5}
      else if(b.y<H.wallH){b.z=H.z0-b.r-0.05;b.vz=-Math.abs(b.vz)*0.35;Snd.play('fence',0.7)}
    }
    // roof of house
    if(b.x>H.x0-1.5&&b.x<H.x1+1.5&&b.z>H.z0&&b.z<H.z0+12&&b.y>H.wallH-1){
      const roofY=lerp(H.wallH,H.ridge,(b.z-H.z0)/12);
      if(b.y<roofY+b.r+0.3&&b.vy<=0.5){
        b.y=roofY+b.r;
        if(b.vy<-7){b.vy=-b.vy*0.4;b.vz*=0.8;Snd.play('roof',0.9);addBonus('hroof'+i,'ROOFTOP!',150,b.x,roofY+3,b.z,'#ffb13c')}
        else{ // settle and roll down the front slope, then drop off the roof edge
          b.vy=0;b.vz-=22*h;b.vx*=Math.pow(0.6,h);addBonus('hroof'+i,'ROOFTOP!',150,b.x,roofY+3,b.z,'#ffb13c');
          if(b.z<=H.z0+0.2){b.z=H.z0-0.3;b.vy=-2;b.vz=-Math.max(4,Math.abs(b.vz)*0.5)}}}}
  });
}
function banner(title,sub,col){st.banner={title,sub,col,t:0,fly:true}}

/* ======================= scoring ======================= */
function finishShot(){
  const s=st.shot,b=st.ball;
  st.phase='result';st.phaseT=0;st.slowmo=1;st.ff=false;
  const lx=s.landed?s.landX:b.x,lz=s.landed?s.landZ:b.z;
  const dist=Math.max(0,Math.hypot(lx,lz));
  s.dist=dist;
  let pts=0,title='',col='#fff';
  if(s.hr){st.combo++;st.hrs++;st.maxCombo=Math.max(st.maxCombo,st.combo);
    const mult=1+0.25*(st.combo-1);
    pts=Math.round(((100+dist*2.2)*mult*s.mult)+s.bonusPts*s.mult);
    title=dist>=400?'MONSTER BLAST!':s.q==='perfect'?'PERFECT HOME RUN!':'HOME RUN!';col='#ffd23c';
    st.longest=Math.max(st.longest,dist);Snd.play('applause',0.6)}
  else{st.combo=0;pts=Math.round(dist*0.4)+s.bonusPts;title=s.landed&&lz<25?'WEAK HIT':(b.z>=FENCE_Z-1?'OFF THE FENCE!':((s.grounder||(s.maxY||0)<9)?'GROUND OUT':'FLY OUT'));col='#e2e8f0';  // v1.0.8: ground balls are ground outs
    if(s.bonusPts>0)title='NICE SHOT!';Snd.play('bounce',0.5,0.8)}
  pts=Math.round(pts*yard().mult);s.pts=pts;st.score+=pts;
  if(s.bonus.length)st.bonusHits=(st.bonusHits||0)+s.bonus.length;
  st.results.push({hr:s.hr,pts,dist});
  st.banner={title,sub:(s.hr?'':'') ,col,t:0,result:true};
  st.meter&&(st.meter.show=true);
  vib(s.hr?[30,40,60]:20);
  HUD.update()}
function skipResult(){if(st.phase==='result'&&st.phaseT>0.5){st.phaseT=99}}

/* ======================= round flow ======================= */
function startRound(){
  Object.assign(st,{pitchNo:0,totalPitches:10,extraUsed:false,dblUsed:false,score:0,combo:0,maxCombo:0,hrs:0,longest:0,results:[],coinsEarned:0,endPending:false,bonusHits:0,yardNewBest:false,awardedCoins:0,awardedHR:0,awardedBonus:0,countedRound:false});
  resetProps();bg=null;st.mode='play';st.paused=false;st.banner=null;st.bx=0;clearMoveInput();
  UI.hideAll();HUD.show(true);Snd.music('play');
  resize();
  startPitch()}
async function endRound(){
  st.phase='idle';st.ball=null;
  let coins=Math.round(st.score/10*upCoins()*COIN_RATE);if(st.dblUsed)coins*=2;st.coinsEarned=coins;
  const newBest=st.score>save.best;if(newBest)save.best=st.score;
  const yb=save.yard|0;st.yardNewBest=st.score>(save.yardBest[yb]||0);if(st.yardNewBest)save.yardBest[yb]=st.score;
  save.coins+=Math.max(0,coins-(st.awardedCoins||0));st.awardedCoins=Math.max(st.awardedCoins||0,coins);
  save.bonusHits=(save.bonusHits||0)+Math.max(0,(st.bonusHits||0)-(st.awardedBonus||0));st.awardedBonus=st.bonusHits||0;
  if(!st.countedRound){save.rounds++;st.countedRound=true}
  save.totalHR+=Math.max(0,st.hrs-(st.awardedHR||0));st.awardedHR=st.hrs;save.longest=Math.max(save.longest,Math.round(st.longest));save.bestCombo=Math.max(save.bestCombo,st.maxCombo);
  persist();
  HUD.show(false);st.mode='result';
  Snd.play(newBest?'win':'applause',0.8);
  UI.result(newBest)}

/* ======================= HUD ======================= */
const HUD={moveBtns(){const on=st.mode==='play'&&(V.phone||TOUCHDEV);for(const id of ['h-left','h-right']){const e=$(id);if(e)e.classList.toggle('on',on)}},
  show(on){$('hud').classList.toggle('on',on);$('h-swing').classList.toggle('on',on&&save.set.swingBtn&&V.phone);this.moveBtns()},
  update(){
    $('h-score').querySelector('b').textContent=fmt(st.score);
    $('h-round').querySelector('b').textContent=Math.min(st.pitchNo,st.totalPitches)+' / '+st.totalPitches;
    const d=$('h-dots');let h='';for(let i=0;i<st.totalPitches;i++){const r=st.results[i];h+='<i class="'+(r?(r.hr?'hr':'out'):'')+'"></i>'}
    if(d.innerHTML!==h)d.innerHTML=h;
    const c=$('h-combo');c.classList.toggle('on',st.combo>=2);c.textContent=st.combo>=2?'COMBO x'+st.combo+'  (+'+Math.round(25*(st.combo-1))+'%)':'';
    const p=$('h-pow');const pw=st.pitch&&st.pitch.power&&st.phase!=='idle'?POW[st.pitch.power]:null;
    p.classList.toggle('on',!!pw&&st.mode==='play');if(pw){p.textContent=pw.name+(st.pitch.power==='star'?' x2':'');p.style.borderColor=pw.col;p.style.color=pw.col}
  }};

/* ======================= UI screens ======================= */
const credit='<div class="credit">Made by Retrogamingdad</div>';
const keyName=c=>({'Space':'Space','Escape':'Esc','Enter':'Enter','ArrowLeft':'Left','ArrowRight':'Right','ArrowUp':'Up','ArrowDown':'Down'}[c]||(c.length===1?c.toUpperCase():c.replace('Key','')));
const UI={cur:null,sel:0,keyWait:null,from:null,
  hideAll(){for(const el of document.querySelectorAll('.scr'))el.classList.remove('on');this.cur=null},
  set(id,html){this.hideAll();const el=$(id);el.innerHTML=html;el.classList.add('on');this.cur=id;this.sel=0;this.mark()},
  buttons(){return this.cur?[...$(this.cur).querySelectorAll('.btn,.tog,.keyrow .btn')].filter(b=>!b.disabled):[]},
  mark(){const bs=this.buttons();bs.forEach((b,i)=>b.classList.toggle('sel',this.usingKeys&&i===this.sel))},
  move(d){const bs=this.buttons();if(!bs.length)return;this.usingKeys=true;this.sel=(this.sel+d+bs.length)%bs.length;this.mark();Snd.play('click',0.4,1.2)},
  activate(){const bs=this.buttons();if(bs.length){this.usingKeys=true;bs[clamp(this.sel,0,bs.length-1)].click()}},
  toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(this.tt);this.tt=setTimeout(()=>e.classList.remove('on'),2200)},
  title(){st.mode='menu';st.phase='idle';st.ball=null;HUD.show(false);Snd.music('menu');bg=null;
    this.set('s-title',`<div class="panel" style="background:transparent;border:0;box-shadow:none;padding:0"><div class="logo"><h1>CUL-DE-SAC<span class="b">SLUGGERS</span></h1></div>
      <div class="panel"><p class="sub">HOME RUN DERBY WITH A BACKYARD TWIST</p>
      <p class="best">BEST SCORE <b>${fmt(save.best)}</b> &nbsp;&middot;&nbsp; COINS <b>${fmt(save.coins)}</b></p>
      <button class="btn orange" data-a="yards">PLAY<small>${yard().name}</small></button>
      <div class="row"><button class="btn green" data-a="shop">BAT SHOP</button><button class="btn" data-a="stats">RECORDS</button></div>
      <div class="row"><button class="btn" data-a="how">HOW TO PLAY</button><button class="btn" data-a="settings">SETTINGS</button></div>
      ${credit}<div class="tiny">v${VERSION} &middot; Retro Gaming Dad</div></div></div>`);resize()},
  yards(){let h='';
    YARDS.forEach((Y,i)=>{const un=save.yards.includes(i);const sel=save.yard===i;
      h+=`<div class="ycard ${sel?'cur':''} ${un?'':'locked'}"><div class="ythumb t-${Y.time}"><span>${i+1}</span></div><div class="yinfo"><b>${Y.name}</b><small>${Y.desc}</small><small class="yb">Best: ${fmt(save.yardBest[i]||0)} &middot; x${Y.mult} points</small></div>
        ${un?`<button class="btn ${sel?'orange':'green'} ybtn" data-a="yardplay" data-v="${i}">PLAY</button>`:`<button class="btn ybtn ${save.coins>=Y.cost?'orange':'gray'}" data-a="yardbuy" data-v="${i}" ${save.coins>=Y.cost?'':'disabled'}>${fmt(Y.cost)} COINS</button>`}</div>`});
    this.set('s-yards',`<div class="panel wide"><h2 class="blue">CHOOSE YOUR BACKYARD</h2><p class="best">COINS <b>${fmt(save.coins)}</b></p><div class="ylist">${h}</div>
      <button class="btn gray" data-a="title">BACK</button>${credit}</div>`)},
  shop(){let h='';
    for(const k of ['power','sweet','luck']){const U=UPS[k],lv=save.up[k]|0;const pips=[0,1,2].map(i=>`<i class="${i<lv?'on':''}"></i>`).join('');
      const maxed=lv>=3;const cost=maxed?0:U.costs[lv];
      h+=`<div class="ycard"><div class="yinfo"><b>${U.name}</b><small>${U.desc}</small><span class="pips">${pips}</span></div>
        ${maxed?'<span class="maxed">MAX</span>':`<button class="btn ybtn ${save.coins>=cost?'orange':'gray'}" data-a="buyup" data-v="${k}" ${save.coins>=cost?'':'disabled'}>${fmt(cost)} COINS</button>`}</div>`}
    this.set('s-shop',`<div class="panel wide"><h2>BAT SHOP</h2><p class="best">COINS <b>${fmt(save.coins)}</b></p><div class="ylist">${h}</div>
      <p class="tiny">Earn coins by playing rounds. Watch the ad on the results screen to double them.</p>
      <button class="btn gray" data-a="title">BACK</button>${credit}</div>`)},
  stats(){this.set('s-stats',`<div class="panel"><h2 class="blue">RECORDS</h2><div class="stats">
      <div>BEST SCORE<b>${fmt(save.best)}</b></div><div>COINS<b>${fmt(save.coins)}</b></div>
      <div>ROUNDS PLAYED<b>${fmt(save.rounds)}</b></div><div>TOTAL HOME RUNS<b>${fmt(save.totalHR)}</b></div>
      <div>LONGEST HIT<b>${fmt(save.longest)} ft</b></div><div>BEST COMBO<b>x${Math.max(1,save.bestCombo)}</b></div>
      <div class="wide">BACKYARD BONUSES HIT<b>${fmt(save.bonusHits||0)}</b></div>
      ${YARDS.map((Y,i)=>`<div class="wide" style="display:flex;justify-content:space-between;padding:6px 10px"><span>${Y.name}</span><b style="font-size:16px">${save.yards.includes(i)?fmt(save.yardBest[i]||0):'LOCKED'}</b></div>`).join('')}</div>
      <button class="btn gray" data-a="title">BACK</button>${credit}</div>`)},
  how(){this.set('s-how',`<div class="panel"><h2 class="blue">HOW TO PLAY</h2><ul class="howto">
      <li><b>Tap</b> anywhere (or press <b>${keyName(save.keys.swing)}</b> / controller <b>A</b>) to swing as the pitch reaches the plate.</li>
      <li><b>Move left and right</b> in the batter's box with <b>${keyName(save.keys.left)}</b> / <b>${keyName(save.keys.right)}</b> or the arrow keys, the controller stick or D-pad, or the on-screen arrows. From pitch 3 on, pitches can go inside or outside, so move toward the pitch to meet it. A pitch that is too far away is a weaker hit or a miss.</li>
      <li>Swing right on time for a <b>PERFECT</b> hit. Early swings pull the ball left, late swings push it right.</li>
      <li>Hit it over the back fence for a <b>HOME RUN</b>. Longer home runs score more.</li>
      <li>Backyard bonuses: <b>garage door</b>, <b>garage roof</b>, <b>clothesline</b>, <b>grill</b>, <b>lawn chairs</b>, neighbors' <b>windows</b> and the <b>neighbor's pool</b>!</li>
      <li>Power pitches: <b>Flaming Bat</b> (harder hits), <b>Giant Ball</b> (bigger timing window), <b>Lucky Star</b> (double points).</li>
      <li>Home runs in a row build a <b>combo</b> bonus. Each round is 10 pitches.</li>
      <li>Earn <b>coins</b> to unlock 3 more backyards (tougher pitches, bigger point multipliers) and buy <b>Bat Shop</b> upgrades.</li></ul>
      <button class="btn gray" data-a="${this.from==='pause'?'pause':'title'}">BACK</button>${credit}</div>`)},
  settings(){const t=(k,l)=>`<div class="tog" data-a="tog" data-v="${k}"><span>${l}</span><span class="v ${save.set[k]?'':'off'}">${save.set[k]?'ON':'OFF'}</span></div>`;
    this.set('s-settings',`<div class="panel"><h2>SETTINGS</h2>${t('music','Music')}${t('sfx','Sound effects')}${t('vib','Vibration')}${t('swingBtn','SWING button on phones')}
      <button class="btn" data-a="keys">KEYBOARD KEYS</button>
      <button class="btn gray" data-a="${this.from==='pause'?'pause':'title'}">BACK</button>${credit}<div class="tiny">Cul-de-Sac Sluggers v${VERSION} &middot; Retro Gaming Dad</div></div>`)},
  keys(){const row=(k,l)=>`<div class="keyrow ${this.keyWait===k?'wait':''}"><span>${l}</span><button class="btn" data-a="rebind" data-v="${k}">${this.keyWait===k?'PRESS A KEY...':keyName(save.keys[k])}</button></div>`;
    this.set('s-keys',`<div class="panel"><h2 class="blue">KEYBOARD KEYS</h2><p>Tap a key button, then press the new key.</p>${row('swing','Swing')}${row('left','Move left')}${row('right','Move right')}${row('pause','Pause')}
      <button class="btn gray" data-a="keyreset">RESET KEYS</button><button class="btn" data-a="settings">BACK</button>${credit}</div>`)},
  pause(){if(st.mode!=='play')return;st.paused=true;this.from='pause';
    this.set('s-pause',`<div class="panel"><h2>PAUSED</h2><p>Score <b>${fmt(st.score)}</b> &middot; Pitch ${Math.min(st.pitchNo,st.totalPitches)} / ${st.totalPitches}</p>
      <button class="btn green" data-a="resume">RESUME</button><div class="row"><button class="btn" data-a="how">HOW TO PLAY</button><button class="btn" data-a="settings">SETTINGS</button></div>
      <button class="btn red" data-a="quit">QUIT TO MENU</button>${credit}</div>`)},
  resume(){this.hideAll();this.from=null;st.paused=false},
  result(newBest){const hr=st.hrs;const canExtra=!st.extraUsed;
    const nextLock=YARDS.findIndex((Y,i)=>!save.yards.includes(i));
    this.set('s-result',`<div class="panel wood"><h2 class="${newBest?'':'green'}">${newBest?'NEW BEST!':'ROUND OVER'}</h2>${newBest?'<div class="newbest">NEW HIGH SCORE</div>':''}
      <p class="ryard">${yard().name}${yard().mult>1?` &middot; x${yard().mult}`:''}${st.yardNewBest&&!newBest?' &middot; NEW YARD BEST!':''}</p>
      <p style="font-size:18px">SCORE <b style="font-size:34px;color:#ea580c">${fmt(st.score)}</b></p>
      <div class="stats"><div>HOME RUNS<b>${hr} / ${st.results.length}</b></div><div>LONGEST<b>${Math.round(st.longest)} ft</b></div><div>BEST COMBO<b>x${Math.max(1,st.maxCombo)}</b></div><div>COINS EARNED<b>${fmt(st.coinsEarned)}</b></div><div class="wide">BACKYARD BONUSES<b>${st.bonusHits||0}</b></div></div>
      <p class="best" style="margin:4px 0">TOTAL COINS <b>${fmt(save.coins)}</b>${nextLock>=0?` &middot; next yard: ${fmt(YARDS[nextLock].cost)}`:''}</p>
      ${canExtra?'<button class="btn green" data-a="extra">&#9654; WATCH AD: +3 PITCHES</button>':''}
      ${!st.dblUsed?`<button class="btn dblbtn" data-a="dbl">&#9654; WATCH AD: DOUBLE COINS (+${fmt(st.coinsEarned)})</button>`:''}
      <button class="btn orange" data-a="again">PLAY AGAIN</button><div class="row"><button class="btn" data-a="yards">BACKYARDS</button><button class="btn gray" data-a="title">MAIN MENU</button></div>${credit}</div>`)},
  async action(a,v){
    if(a!=='rebind')Snd.play('click',0.6);
    switch(a){
      case 'play':this.yards();break;
      case 'yards':this.from=null;st.paused=false;this.yards();break;
      case 'shop':this.shop();break;
      case 'stats':this.stats();break;
      case 'yardplay':save.yard=+v;persist();startRound();break;
      case 'yardbuy':{const i=+v,Y=YARDS[i];if(!save.yards.includes(i)&&save.coins>=Y.cost){save.coins-=Y.cost;save.yards.push(i);save.yard=i;persist();Snd.play('powerup',0.9);this.toast(Y.name+' UNLOCKED!');}this.yards();break}
      case 'buyup':{const U=UPS[v],lv=save.up[v]|0;if(lv<3&&save.coins>=U.costs[lv]){save.coins-=U.costs[lv];save.up[v]=lv+1;persist();Snd.play('powerup',0.9);this.toast(U.name+' LEVEL '+(lv+1)+'!')}this.shop();break}
      case 'how':if(this.cur!=='s-pause')this.from=this.from==='pause'?'pause':null;this.how();break;
      case 'settings':if(this.cur==='s-pause')this.from='pause';else if(this.cur==='s-title')this.from=null;this.settings();break;
      case 'keys':this.keys();break;
      case 'title':this.from=null;if(st.mode==='result'){st.roundsDone++;if(st.roundsDone%2===0)await Ads.interstitial('round_end','Round break')}this.title();break;
      case 'back':this.title();break;
      case 'tog':save.set[v]=!save.set[v];persist();if(v==='music')Snd.setMusic(save.set.music);if(v==='sfx')Snd.setSfx(save.set.sfx);if(v==='vib'&&save.set.vib)vib(30);this.settings();break;
      case 'rebind':this.keyWait=v;this.keys();break;
      case 'keyreset':save.keys=Object.assign({},DEFKEYS);persist();syncKeyLabels();this.keyWait=null;this.keys();break;
      case 'resume':this.resume();break;
      case 'pause':this.pause();break;
      case 'quit':st.paused=false;this.from=null;this.title();break;
      case 'again':startRound();break;
      case 'extra':{const ok=await Ads.rewarded('extra_pitches','+3 pitches');if(ok){st.extraUsed=true;st.totalPitches+=3;st.pitchNo--;st.mode='play';this.hideAll();HUD.show(true);startPitch()}break}
      case 'dbl':{const ok=await Ads.rewarded('double_coins','Double coins');if(ok){st.dblUsed=true;save.coins+=st.coinsEarned;st.awardedCoins=st.coinsEarned*2;st.coinsEarned*=2;persist();UI.result(false)}break}
    }},
};
document.getElementById('ui').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;Snd.resume();UI.action(b.dataset.a,b.dataset.v)});
$('h-pause').addEventListener('click',e=>{e.stopPropagation();Snd.resume();UI.pause()});
$('h-swing').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();Snd.resume();swing()});
cv.addEventListener('pointerdown',e=>{Snd.resume();if(st.mode==='play'&&!st.paused)swing()});
for(const [id,dir] of [['h-left','left'],['h-right','right']]){const el=$(id);if(!el)continue;
  const off=e=>{touchMove[dir]=false;el.classList.remove('held');if(e)e.stopPropagation()};
  el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();Snd.resume();touchMove[dir]=true;el.classList.add('held');if(st.mode==='play'&&!st.paused&&(st.phase==='ready'||st.phase==='windup'||st.phase==='pitch'))st.bx=clamp((st.bx||0)+(dir==='left'?-0.3:0.3),-BOX_RANGE,BOX_RANGE);try{el.setPointerCapture(e.pointerId)}catch(_){}});
  el.addEventListener('pointerup',off);el.addEventListener('pointercancel',off);el.addEventListener('lostpointercapture',off);
  el.addEventListener('contextmenu',e=>e.preventDefault())}

/* keyboard */
window.addEventListener('keydown',e=>{Snd.resume();
  if(UI.keyWait){e.preventDefault();if(e.code!=='Escape'){const k=UI.keyWait;for(const o of Object.keys(DEFKEYS)){if(o!==k&&save.keys[o]===e.code)save.keys[o]=save.keys[k]}save.keys[k]=e.code;persist()}
    clearMoveInput();
    UI.keyWait=null;UI.keys();syncKeyLabels();return}
  const code=e.code;
  if(UI.cur){
    if(code==='ArrowDown'||code==='ArrowRight'||code==='Tab'){e.preventDefault();UI.move(1)}
    else if(code==='ArrowUp'||code==='ArrowLeft'){e.preventDefault();UI.move(-1)}
    else if(code==='Enter'||code==='Space'||code==='NumpadEnter'){e.preventDefault();if(!e.repeat)UI.activate()}
    else if(code==='Escape'&&UI.cur==='s-pause')UI.resume();
    return}
  if(st.mode==='play'){
    if(code===save.keys.pause||code==='Escape'&&save.keys.pause!=='Escape'&&false){UI.pause();return}
    if(code===save.keys.swing){e.preventDefault();if(!e.repeat)swing();return}
    if(code===save.keys.left||code===save.keys.right||code==='ArrowLeft'||code==='ArrowRight'){e.preventDefault();heldKeys.add(code)}
  }});
window.addEventListener('keyup',e=>{heldKeys.delete(e.code)});
window.addEventListener('blur',()=>clearMoveInput());

/* controller */
const padPrev={};
function pollPad(){padMoveX=0;const gps=navigator.getGamepads?navigator.getGamepads():[];for(const gp of gps){if(!gp)continue;
  const btn=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed);const ax=gp.axes[1]||0,axx=gp.axes[0]||0;
  const now={a:btn(0),b:btn(1),start:btn(9),up:btn(12)||ax<-0.5,down:btn(13)||ax>0.5,left:btn(14)||axx<-0.5,right:btn(15)||axx>0.5};
  if(!UI.cur&&st.mode==='play'){const dz=Math.abs(axx)>0.22?axx:0;padMoveX=btn(14)?-1:btn(15)?1:dz}else padMoveX=0;
  const prev=padPrev[gp.index]||{};
  const hit=k=>now[k]&&!prev[k];
  if(hit('a')||hit('start')||hit('up')||hit('down'))Snd.resume();
  if(UI.cur){if(hit('down')||hit('right'))UI.move(1);if(hit('up')||hit('left'))UI.move(-1);if(hit('a'))UI.activate();if(hit('b')||hit('start')){if(UI.cur==='s-pause')UI.resume()}}
  else if(st.mode==='play'){if(hit('start')||hit('b'))UI.pause();else if(hit('a'))swing()}
  padPrev[gp.index]=now}}

/* ======================= update ======================= */
function update(dt){
  st.anim+=dt;
  pollPad();
  if(st.shake>0)st.shake=Math.max(0,st.shake-dt*30);
  if(st.flash>0)st.flash=Math.max(0,st.flash-dt);
  if(st.props.fenceShake>0)st.props.fenceShake=Math.max(0,st.props.fenceShake-dt);
  if(st.fireBat>0)st.fireBat-=dt;
  if(st.dogT>0){st.dogT-=dt}
  if(st.swingAnim>0){st.swingAnim+=dt*5;if(st.swingAnim>=1){st.swingAnim=st.phase==='flight'||st.phase==='result'?1:0}}
  if(st.mode!=='play'||st.paused){clearMoveInput();return}
  updateBatterMove(dt);
  // camera eases back while ball flies far
  let tb=0,tu=0;if(st.ball&&(st.phase==='flight'||st.phase==='result')&&st.ball.mode!=='pitch'){tb=clamp((st.ball.z-30)*0.2,0,22);tu=clamp(st.ball.y*0.2,0,16)}
  if(st.phase==='ready'||st.phase==='windup'||st.phase==='pitch'){tb=0;tu=0}
  st.cam.back+=(tb-st.cam.back)*Math.min(1,dt*2.2);st.cam.up+=(tu-st.cam.up)*Math.min(1,dt*2.2);
  if(st.slowmo<1){st.slowmo=Math.min(1,st.slowmo+dt*1.2)}
  st.phaseT+=dt;
  switch(st.phase){
    case 'ready':if(st.phaseT>0.8){st.phase='windup';st.phaseT=0}break;
    case 'windup':if(st.phaseT>0.75)releasePitch();break;
    case 'pitch':updatePitchBall(dt);break;
    case 'flight':{
      if(st.hitStop>0){st.hitStop-=dt;break}
      let sdt=dt*st.slowmo;if(st.ff)sdt=dt*2.5;
      stepFlight(sdt);break}
    case 'result':{
      const wait=st.shot&&st.results.length&&st.banner&&st.banner.result?2.6:1.3;
      if(st.phaseT>wait){st.banner=null;st.swingAnim=0;startPitch()}
      break}
  }
  if(st.banner)st.banner.t+=dt;
  HUD.update()}

/* ======================= render ======================= */
function drawTrail(){
  if(st.trail.length<2)return;
  for(let i=1;i<st.trail.length;i++){const a=proj(st.trail[i-1].x,st.trail[i-1].y,st.trail[i-1].z),b=proj(st.trail[i].x,st.trail[i].y,st.trail[i].z);
    const k=i/st.trail.length;cx.globalAlpha=k*0.55;cx.strokeStyle=st.trail[i].fire?(i%2?'#ff7a1a':'#ffd23c'):'#ffffff';cx.lineWidth=Math.max(1.5,(st.trail[i].fire?1.4:0.7)*b.k*k+1);
    cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}
  cx.globalAlpha=1}
function drawDog(){if(st.dogT<=0)return;const t=3-st.dogT;const x=lerp(50,30,clamp(t/1.2,0,1));const p=proj(x,0,84),k=p.k;const hop=Math.abs(Math.sin(st.anim*14))*0.6;
  cx.save();cx.translate(p.x,p.y-hop*k);
  ell(0,-1.2*k,1.8*k,1*k,'#b5793b');ell(1.8*k,-2.2*k,0.9*k,0.8*k,'#c98a48');ell(2.5*k,-2*k,0.4*k,0.3*k,'#3b2a1a');
  cx.strokeStyle='#b5793b';cx.lineWidth=Math.max(1,0.35*k);cx.beginPath();cx.moveTo(-1*k,-0.6*k);cx.lineTo(-1.1*k,0.3*k);cx.moveTo(1*k,-0.6*k);cx.lineTo(1.1*k,0.3*k);cx.stroke();
  cx.restore();
  if(st.dogT>1.2)text('WOOF!',p.x,p.y-4.5*k,Math.max(12,1.8*k),'#fff','rgba(0,0,0,.6)')}
function drawAimRing(){
  if(st.phase!=='pitch'||!st.ball||st.swung)return;
  const b=st.ball;const u=b.t/b.dur;if(u<0.35)return;
  const p=proj(st.pitch.targetX,2.9,CONTACT_Z);
  const k=clamp((u-0.35)/0.65,0,1.3);
  const R=lerp(70,16,Math.min(1,k))*(V.fw/420+0.2);
  cx.strokeStyle=u>0.9&&u<1.1?'#ffd23c':'rgba(255,255,255,.85)';cx.lineWidth=3;cx.beginPath();cx.arc(p.x,p.y,R,0,TAU);cx.stroke();
  cx.strokeStyle='rgba(255,255,255,.5)';cx.lineWidth=2;cx.beginPath();cx.arc(p.x,p.y,16*(V.fw/420+0.2),0,TAU);cx.stroke()}
function drawMeter(){
  const m=st.meter;if(!m||st.phase!=='result'&&st.phase!=='flight')return;
  const w=Math.min(V.fw*0.62,300),h=14,x=V.fx+V.fw/2-w/2,y=V.h*(V.phone?0.80:0.84);
  rrect(x-3,y-3,w+6,h+6,8,'rgba(10,30,60,.7)');
  const span=0.26;const X=t=>x+w/2+clamp(t/span,-1,1)*w/2;
  cx.fillStyle='#f87171';cx.fillRect(x,y,w,h);
  cx.fillStyle='#fbbf24';cx.fillRect(X(-m.W.ok),y,X(m.W.ok)-X(-m.W.ok),h);
  cx.fillStyle='#4ade80';cx.fillRect(X(-m.W.good),y,X(m.W.good)-X(-m.W.good),h);
  cx.fillStyle='#fff';cx.fillRect(X(-m.W.perfect),y,X(m.W.perfect)-X(-m.W.perfect),h);
  const mx=X(m.dt);cx.fillStyle='#1e293b';cx.fillRect(mx-2,y-6,4,h+12);
  text(m.q==='miss'&&m.reach>REACH_EDGE?'OUT OF REACH':m.q==='miss'&&m.off?'OFF THE END':m.off&&m.q!=='miss'?'OFF-CENTER '+(m.q==='good'?'GOOD':'HIT'):m.q==='perfect'?'PERFECT':m.q==='good'?'GOOD':m.q==='ok'?(m.dt<0?'EARLY':'LATE'):(m.dt<0?'WAY EARLY':'WAY LATE'),V.fx+V.fw/2,y-16,20,m.q==='perfect'?'#ffd23c':'#fff','rgba(0,0,0,.6)')}
function drawBanner(){
  const b=st.banner;if(!b)return;
  const pop=Math.min(1,b.t*5);const sc=pop<1?0.6+pop*0.5-(pop>0.7?(pop-0.7)*0.33:0):1;
  const cxp=V.fx+V.fw/2,cy=V.h*0.36;
  cx.save();cx.translate(cxp,cy);cx.scale(sc,sc);cx.rotate(-0.04);
  let size=Math.min(V.fw*0.15,76);
  cx.font=`${size}px ${FONT}`;const tw=cx.measureText(b.title).width;if(tw>V.fw*0.9)size*=V.fw*0.9/tw;
  text(b.title,0,0,size,b.col,'#7c2d12');
  cx.restore();
  if(b.result&&st.shot){
    const s=st.shot;const y=cy+size*0.9;
    if(s.hr||s.dist>0)text(Math.round(s.dist)+' FT',cxp,y,Math.min(V.fw*0.1,48),'#fff','#1e3a8a');
    const last=st.results[st.results.length-1];
    if(last)text('+'+fmt(last.pts),cxp,y+size*0.75,Math.min(V.fw*0.08,38),'#4ade80','#14532d');
    if(s.bonus.length)text(s.bonus.length+' BACKYARD BONUS'+(s.bonus.length>1?'ES':''),cxp,y+size*1.35,Math.min(V.fw*0.055,24),'#ffe08a','#78350f')}
  else if(b.sub)text(b.sub,cxp,cy+Math.min(V.fw*0.12,60),Math.min(V.fw*0.06,28),'#fff','rgba(0,0,0,.6)')}
function drawPitchLabel(){
  if(st.mode!=='play')return;
  if((st.phase==='ready'||st.phase==='windup')&&st.pitch){
    const names={fast:'FASTBALL',slow:'SLOW PITCH',curve:'CURVEBALL',change:'CHANGE-UP'};
    const y=V.h*0.47;
    if(st.pitch.power){const P=POW[st.pitch.power];text(P.name+' PITCH!',V.fx+V.fw/2,y,Math.min(V.fw*0.1,46),P.col,'rgba(40,20,0,.8)');
      const hint={fire:'Harder, farther hits!',giant:'Bigger timing window!',star:'Double points!'}[st.pitch.power];text(hint,V.fx+V.fw/2,y+Math.min(V.fw*0.08,36),Math.min(V.fw*0.05,22),'#fff','rgba(0,0,0,.6)')}
    else if(st.pitchNo<=2||st.pitch.type!=='fast')text(names[st.pitch.type],V.fx+V.fw/2,y,Math.min(V.fw*0.07,32),'#fff','rgba(0,0,0,.55)')}
  if(!save.tut.done&&st.pitchNo<=2&&(st.phase==='windup'||st.phase==='pitch')){
    text(V.phone?'TAP WHEN THE RING MEETS THE BALL':'PRESS '+keyName(save.keys.swing)+' WHEN THE RING MEETS THE BALL',V.fx+V.fw/2,V.h*0.88,Math.min(V.fw*0.045,20),'#fff','rgba(0,0,0,.6)')}
  if(st.pitchNo>=3&&st.pitchNo<=4&&(st.phase==='windup'||st.phase==='pitch')&&st.pitch&&st.pitch.spot&&st.pitch.spot!=='middle'){
    text(V.phone?'USE THE ARROWS TO MOVE TOWARD THE PITCH':'MOVE WITH '+keyName(save.keys.left)+' / '+keyName(save.keys.right)+' TOWARD THE PITCH',V.fx+V.fw/2,V.h*0.88,Math.min(V.fw*0.045,20),'#ffe08a','rgba(0,0,0,.6)')}}
function render(){
  if(!bg)bg=buildBg();
  cx.setTransform(1,0,0,1,0,0);cx.drawImage(bg,0,0);
  cx.setTransform(V.dpr,0,0,V.dpr,0,0);
  drawClouds(st.anim);
  const sh=st.shake;cx.save();if(sh>0)cx.translate(rnd(-sh,sh),rnd(-sh,sh));
  drawGround();
  drawTrees();
  WD.houses.forEach(drawHouse);
  drawPool();drawHedges();
  drawSideFences();
  drawBackFence();
  drawGarage();
  // depth order for mid props: far to near
  drawClothesline();drawChair(1);drawChair(0);drawGrill();drawDog();
  // Depth order: a hit ball that has rolled or flown past the pitcher is behind him, so draw it first.
  const ballBehindPitcher=!!st.ball&&st.ball.mode!=='pitch'&&st.ball.z>WD.moundZ+1;
  const ballBehindBatter=!!st.ball&&st.ball.mode!=='pitch'&&st.ball.z>-0.6;
  if(ballBehindPitcher){drawTrail();drawBallAt(st.ball)}
  drawPitcher();
  if(st.ball&&st.ball.mode!=='pitch'&&!ballBehindPitcher)drawTrail();
  if(ballBehindBatter&&!ballBehindPitcher)drawBallAt(st.ball);
  if(st.ball&&st.ball.mode!=='caught'||st.ball&&st.phase==='result'&&st.ball.mode==='caught'){}
  drawBatter();
  if(st.ball&&!ballBehindBatter)drawBallAt(st.ball);
  drawAimRing();
  drawParts(1/60);
  cx.restore();
  drawYardFx();
  if(st.flash>0){cx.globalAlpha=st.flash*1.6;cx.fillStyle=st.flashCol;cx.fillRect(0,0,V.w,V.h);cx.globalAlpha=1}
  if(st.mode==='play'){drawPitchLabel();drawMeter();drawBanner()}
  // desktop side shading
  if(!V.phone&&V.fx>0){cx.fillStyle='rgba(10,40,20,.25)';cx.fillRect(0,0,V.fx,V.h);cx.fillRect(V.fx+V.fw,0,V.fx,V.h)}
}

/* ---------- main loop ---------- */
let last=performance.now(),fpsN=0,fpsT=0;
function frame(now){let dt=Math.min(0.05,(now-last)/1000);last=now;fpsN++;fpsT+=dt;if(fpsT>=1){window.__fps=fpsN/fpsT;fpsN=0;fpsT=0}
  try{update(dt);render()}catch(e){if(!window.__err){window.__err=String(e&&e.stack||e);console.error(e)}}
  requestAnimationFrame(frame)}
function syncKeyLabels(){try{$('k-swing').textContent=keyName(save.keys.swing);$('k-pause').textContent=keyName(save.keys.pause)}catch(e){}}
syncKeyLabels();resize();UI.title();requestAnimationFrame(frame);
try{CGAnalytics.trackFunnelStep(1,'boot','main',1)}catch(e){}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(st.mode==='play'&&!st.paused)UI.pause();if(Snd.ctx&&Snd.ctx.state==='running')Snd.ctx.suspend().catch(()=>{})}else if(Snd.ctx)Snd.ctx.resume().catch(()=>{})});
document.addEventListener('pointerdown',()=>Snd.resume(),{passive:true});
window.__cds={step:(dt)=>update(dt),st,save:()=>save,swing,startRound,V,proj,SAVE_KEY,VERSION,pitchReach,REACH_FULL,REACH_EDGE,BOX_RANGE};

/* ---------- RUN cloud save (RUN appStorage; keys must NOT contain periods) ---------- */
(function(){
const CLOUD={st:'off',timer:0,pending:null};
function cloudScore(o){try{return (+o.best||0)+(+o.coins||0)/100+(+o.rounds||0)/1000}catch(e){return 0}}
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
