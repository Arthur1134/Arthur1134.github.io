(()=>{
/* =====================  NEON VECTOR SQUAD  v1.0.3  =====================
   Retro Gaming Dad - Made by Retrogamingdad.
   Neon vector gate-runner shooter. Original vector art + procedural WebAudio synth.
   No test / unlock-all flags exist in this build. */
'use strict';
const VERSION='1.0.3';
const QS=new URLSearchParams(location.search);
const TOOL=!!window.NVS_TOOL_MODE;
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, rnd=(a,b)=>a+Math.random()*(b-a);
const TAU=Math.PI*2;
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const fmt=n=>{n=Math.round(n);return n>=100000?(n/1000).toFixed(0)+'K':n>=10000?(n/1000).toFixed(1)+'K':String(n)};
const todayKey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const dayNum=()=>{const d=new Date();return Math.floor(new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()/86400000)};

/* ---------- save ---------- */
const OLD_SAVE_KEY='neonVectorSquad.v1';
const SAVE_KEY='neonVectorSquad_v1';   /* no periods: RUN appStorage rejects dotted keys */
const defSave=()=>({v:1,coins:0,prog:1,stars:{},up:{squad:0,dmg:0,rate:0,luck:0,magnet:0},
  set:{music:true,sfx:true,vib:true},daily:{last:-1,streak:0},tut:{done:false,seen:{}},
  stats:{plays:0,wins:0,bosses:0,best:0,kills:0},firstPlay:Date.now()});
function readLocalRaw(){let r=null;try{r=localStorage.getItem(SAVE_KEY);if(r==null){r=localStorage.getItem(OLD_SAVE_KEY);if(r!=null)localStorage.setItem(SAVE_KEY,r)}}catch(e){}return r}
function loadSave(){return loadSaveFrom(null)}
function loadSaveFrom(raw){
  try{const s=JSON.parse(raw!=null?raw:readLocalRaw());
    if(s&&s.v===1){const d=defSave();
      const o=Object.assign(d,s,{up:Object.assign(d.up,s.up||{}),set:Object.assign(d.set,s.set||{}),daily:Object.assign(d.daily,s.daily||{}),tut:Object.assign(d.tut,s.tut||{}),stats:Object.assign(d.stats,s.stats||{}),stars:s.stars||{}});
      o.prog=clamp(o.prog|0,1,25);o.coins=Math.max(0,o.coins|0);
      for(const k in SHOP)o.up[k]=clamp(o.up[k]|0,0,SHOP[k].cost.length);
      if(!o.tut.seen)o.tut.seen={};return o}}catch(e){}
  return defSave()}
function writeSave(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(save))}catch(e){}cloudQueue()}
function cloudQueue(){try{if(window.__cloudQueue)window.__cloudQueue()}catch(e){}}
const SHOP={
  squad:{name:'Starting Squad',ic:'👥',desc:'+2 soldiers at the start of every level',cost:[40,70,110,160,230,320,430,570,740,950,1200,1500]},
  dmg:{name:'Bolt Damage',ic:'⚡',desc:'+10% damage for every bolt',cost:[50,90,140,210,300,420,570,760,1000,1300]},
  rate:{name:'Fire Rate',ic:'🔁',desc:'+7% faster firing',cost:[50,90,140,210,300,420,570,760]},
  luck:{name:'Gate Luck',ic:'🍀',desc:'Gates start higher, red gates start weaker',cost:[60,120,200,320,480,700]},
  magnet:{name:'Coin Magnet',ic:'🧲',desc:'+15% coins and a wider pickup pull',cost:[45,90,160,260,400]}
};
let save=loadSave();
const vib=ms=>{try{if(save.set.vib&&navigator.vibrate)navigator.vibrate(ms)}catch(e){}};

/* ---------- audio: procedural WebAudio synthwave + chip SFX ---------- */
const Snd=(()=>{
  let ac=null,pending=null,master,musG,sfxG,noise,timer=null,cur=null,step=0,nextT=0,lastShoot=0,duck=1,drumB,synthB,padB,dly,fbG,echoG;
  const mf=m=>440*Math.pow(2,(m-69)/12);
  const SCALE=[0,2,3,5,7,8,10];// natural minor
  /* ---------- v1.0.1 music: full-length arranged synthwave songs (generated at runtime, no audio files) ----------
     Each song chains sections (intro / verse / pre / chorus / break / solo / bridge / outro). Sections change the
     chord progression, instrumentation and intensity, so one loop lasts ~70-105 s. The outro leads back into the
     intro, so the loop point is musical. */
  const MIN=[0,2,3,5,7,8,10],HARM=[0,2,3,5,7,8,11],PHRY=[0,1,3,5,7,8,10],DOR=[0,2,3,5,7,9,10],MAJ=[0,2,4,5,7,9,11];
  const Q3={m:[0,3,7],M:[0,4,7],d:[0,3,6]};
  const CH=(off,q)=>({off,iv:Q3[q||'m'],sev:(q==='M'?11:10)});
  const S=(bars,name,ch,o)=>Object.assign({bars,name,ch},o);
  const SONGS={
    title:{bpm:96,root:45,scale:MIN,seed:11,sections:[
      S(4,'intro',[CH(0),CH(-4),CH(-5),CH(-2)],{drums:0,bass:4,arp:1,pad:1}),
      S(8,'verse',[CH(0),CH(-4),CH(3),CH(-2)],{drums:1,bass:1,arp:1,pad:1,lead:1,motif:0}),
      S(8,'chorus',[CH(-5),CH(-2),CH(0),CH(-4)],{drums:2,bass:1,arp:1,pad:1,lead:1,stab:1,motif:1}),
      S(4,'break',[CH(-4),CH(-5)],{drums:0,bass:0,arp:0,pad:1,lead:0.5,motif:2}),
      S(8,'verse2',[CH(0),CH(-4),CH(3),CH(-2)],{drums:2,bass:3,arp:1,pad:1,lead:1,counter:1,motif:0}),
      S(4,'outro',[CH(-5),CH(-2)],{drums:1,bass:1,arp:1,pad:1,fill:1})]},
    w1:{bpm:118,root:45,scale:MIN,seed:21,sections:[
      S(4,'intro',[CH(0)],{drums:1,bass:2,arp:1,pad:1}),
      S(8,'verse',[CH(0),CH(-4),CH(3),CH(-2)],{drums:2,bass:1,arp:1,pad:1,lead:1,motif:0}),
      S(4,'pre',[CH(-5),CH(-2)],{drums:2,bass:2,arp:1,pad:1,lead:0.5,stab:1,motif:2,fill:1}),
      S(8,'chorus',[CH(-5),CH(-2),CH(0),CH(-4)],{drums:3,bass:1,arp:1,pad:1,lead:1,stab:1,motif:1}),
      S(4,'break',[CH(-4),CH(3)],{drums:0,bass:0,arp:0,pad:1,lead:1,motif:2}),
      S(8,'solo',[CH(0),CH(-4),CH(3),CH(-2)],{drums:3,bass:3,arp:1,pad:1,lead:1,counter:1,solo:1,motif:0}),
      S(8,'chorus2',[CH(-5),CH(-2),CH(0),CH(-4)],{drums:3,bass:1,arp:1,pad:1,lead:1,stab:1,counter:1,motif:1})]},
    w2:{bpm:110,root:43,scale:DOR,seed:32,sections:[
      S(4,'intro',[CH(0),CH(5,'M')],{drums:0,bass:4,arp:1,pad:1,lead:0.5,motif:2}),
      S(8,'verse',[CH(0),CH(5,'M'),CH(-2,'M'),CH(0)],{drums:2,bass:3,arp:1,pad:1,lead:1,motif:0}),
      S(8,'chorus',[CH(-4,'M'),CH(5,'M'),CH(0),CH(-2,'M')],{drums:2,bass:1,arp:1,pad:1,lead:1,stab:1,motif:1}),
      S(8,'bridge',[CH(3,'M'),CH(-2,'M'),CH(0),CH(5,'M')],{drums:1,bass:1,arp:1,pad:1,lead:1,counter:1,motif:2}),
      S(8,'chorus2',[CH(-4,'M'),CH(5,'M'),CH(0),CH(-2,'M')],{drums:3,bass:3,arp:1,pad:1,lead:1,stab:1,counter:1,motif:1}),
      S(4,'outro',[CH(0),CH(5,'M')],{drums:1,bass:4,arp:1,pad:1,fill:1})]},
    w3:{bpm:126,root:47,scale:MIN,seed:43,sections:[
      S(4,'intro',[CH(0,'M')],{drums:2,bass:2,arp:1}),
      S(8,'verse',[CH(0,'M'),CH(-3,'M'),CH(-5,'M'),CH(-2,'M')],{drums:2,bass:3,arp:1,pad:1,lead:1,motif:0}),
      S(8,'chorus',[CH(-5,'M'),CH(-2,'M'),CH(0,'M'),CH(-3,'M')],{drums:3,bass:1,arp:1,pad:1,lead:1,stab:1,motif:1}),
      S(4,'break',[CH(-3,'M'),CH(-5,'M')],{drums:1,bass:0,arp:1,pad:1,lead:0.5,motif:2}),
      S(8,'solo',[CH(0,'M'),CH(-3,'M'),CH(-5,'M'),CH(-2,'M')],{drums:3,bass:3,arp:1,pad:1,lead:1,counter:1,solo:1,motif:0}),
      S(8,'chorus2',[CH(-5,'M'),CH(-2,'M'),CH(0,'M'),CH(-3,'M')],{drums:4,bass:1,arp:1,pad:1,lead:1,stab:1,counter:1,motif:1}),
      S(4,'outro',[CH(-5,'M'),CH(-2,'M')],{drums:2,bass:2,arp:1,pad:1,fill:1})]},
    w4:{bpm:128,root:42,scale:PHRY,seed:54,sections:[
      S(4,'intro',[CH(0),CH(1,'M')],{drums:1,bass:2,pad:1}),
      S(8,'verse',[CH(0),CH(1,'M'),CH(0),CH(-2)],{drums:3,bass:2,arp:1,pad:1,lead:1,motif:0}),
      S(8,'chorus',[CH(1,'M'),CH(0),CH(-4,'M'),CH(-2)],{drums:3,bass:3,arp:1,pad:1,lead:1,stab:1,motif:1}),
      S(4,'break',[CH(-4,'M'),CH(1,'M')],{drums:0,bass:4,arp:1,pad:1,lead:0.5,motif:2}),
      S(8,'verse2',[CH(0),CH(1,'M'),CH(0),CH(-2)],{drums:3,bass:2,arp:1,pad:1,lead:1,counter:1,solo:1,motif:0}),
      S(8,'chorus2',[CH(1,'M'),CH(0),CH(-4,'M'),CH(-2)],{drums:4,bass:3,arp:1,pad:1,lead:1,stab:1,counter:1,motif:1}),
      S(4,'outro',[CH(1,'M'),CH(0)],{drums:2,bass:2,arp:1,pad:1,fill:1})]},
    w5:{bpm:132,root:44,scale:HARM,seed:65,sections:[
      S(4,'intro',[CH(0),CH(-1,'M')],{drums:2,bass:2,arp:1,pad:1}),
      S(8,'verse',[CH(0),CH(-1,'M'),CH(-5),CH(-2)],{drums:3,bass:2,arp:1,pad:1,lead:1,motif:0}),
      S(4,'pre',[CH(-5),CH(-1,'M')],{drums:3,bass:2,arp:1,pad:1,lead:0.5,stab:1,motif:2,fill:1}),
      S(8,'chorus',[CH(-5),CH(-1,'M'),CH(0),CH(-4,'M')],{drums:4,bass:1,arp:1,pad:1,lead:1,stab:1,motif:1}),
      S(4,'break',[CH(-4,'M'),CH(-5)],{drums:0,bass:0,arp:0,pad:1,lead:1,motif:2}),
      S(8,'solo',[CH(0),CH(-1,'M'),CH(-5),CH(-2)],{drums:3,bass:3,arp:1,pad:1,lead:1,counter:1,solo:1,motif:0}),
      S(8,'chorus2',[CH(-5),CH(-1,'M'),CH(0),CH(-4,'M')],{drums:4,bass:1,arp:1,pad:1,lead:1,stab:1,counter:1,motif:1})]},
    boss:{bpm:140,root:40,scale:PHRY,seed:77,sections:[
      S(4,'intro',[CH(0)],{drums:2,bass:2,pad:1}),
      S(8,'verse',[CH(0),CH(1,'M'),CH(0),CH(-2)],{drums:3,bass:2,arp:1,pad:1,lead:1,motif:0}),
      S(8,'chorus',[CH(-4,'M'),CH(-2),CH(0),CH(1,'M')],{drums:4,bass:2,arp:1,pad:1,lead:1,stab:1,motif:1}),
      S(4,'break',[CH(0),CH(1,'M')],{drums:1,bass:4,pad:1,lead:0.5,motif:2}),
      S(8,'verse2',[CH(0),CH(1,'M'),CH(0),CH(-2)],{drums:4,bass:3,arp:1,pad:1,lead:1,counter:1,solo:1,motif:0}),
      S(8,'chorus2',[CH(-4,'M'),CH(-2),CH(0),CH(1,'M')],{drums:4,bass:2,arp:1,pad:1,lead:1,stab:1,counter:1,motif:1}),
      S(4,'outro',[CH(1,'M'),CH(0)],{drums:3,bass:2,arp:1,pad:1,fill:1})]},
    final:{bpm:150,root:38,scale:HARM,seed:88,sections:[
      S(4,'intro',[CH(0),CH(-1,'M')],{drums:3,bass:2,arp:1,pad:1}),
      S(8,'verse',[CH(0),CH(-1,'M'),CH(0),CH(-2)],{drums:4,bass:2,arp:1,pad:1,lead:1,motif:0}),
      S(8,'chorus',[CH(-5),CH(-1,'M'),CH(-4,'M'),CH(-2)],{drums:4,bass:3,arp:1,pad:1,lead:1,stab:1,motif:1}),
      S(4,'break',[CH(-4,'M'),CH(-5)],{drums:1,bass:0,arp:1,pad:1,lead:1,motif:2}),
      S(8,'verse2',[CH(0),CH(-1,'M'),CH(0),CH(-2)],{drums:4,bass:2,arp:1,pad:1,lead:1,counter:1,solo:1,motif:0}),
      S(8,'bridge',[CH(-5),CH(-4,'M'),CH(-1,'M'),CH(-2)],{drums:3,bass:3,arp:1,pad:1,lead:1,counter:1,motif:2}),
      S(8,'chorus2',[CH(-5),CH(-1,'M'),CH(-4,'M'),CH(-2)],{drums:4,bass:2,arp:1,pad:1,lead:1,stab:1,counter:1,motif:1}),
      S(4,'outro',[CH(-1,'M'),CH(0)],{drums:4,bass:2,arp:1,pad:1,fill:1})]},
    win:{bpm:120,root:48,scale:MAJ,seed:99,sections:[
      S(4,'intro',[CH(0,'M'),CH(7,'M')],{drums:1,bass:1,arp:1,pad:1}),
      S(8,'verse',[CH(0,'M'),CH(7,'M'),CH(9,'m'),CH(5,'M')],{drums:2,bass:1,arp:1,pad:1,lead:1,motif:0}),
      S(8,'chorus',[CH(5,'M'),CH(7,'M'),CH(0,'M'),CH(9,'m')],{drums:2,bass:1,arp:1,pad:1,lead:1,stab:1,motif:1}),
      S(8,'verse2',[CH(0,'M'),CH(7,'M'),CH(9,'m'),CH(5,'M')],{drums:2,bass:3,arp:1,pad:1,lead:1,counter:1,motif:0}),
      S(4,'outro',[CH(5,'M'),CH(7,'M')],{drums:1,bass:4,arp:1,pad:1})]}
  };
  const TR=SONGS;
  const built={};
  function song(name){if(built[name])return built[name];const t=SONGS[name],r=mulberry(t.seed),bars=[];
    t.sections.forEach((sec,si)=>{for(let b=0;b<sec.bars;b++)bars.push({sec,si,bIn:b,lastBar:b===sec.bars-1,firstBar:b===0,ch:sec.ch[b%sec.ch.length]})});
    const total=bars.length;
    // three 2-bar motifs: rhythm templates + a seeded stepwise scale-degree walk; bar 2 answers bar 1
    const R1=[[1,0,0,1,0,0,1,0,1,0,0,0,1,0,1,0],[1,0,1,0,0,1,0,0,1,0,0,1,0,1,0,0],[1,0,0,0,1,0,1,0,0,0,1,0,0,1,0,0]];
    const R2=[[0,0,1,0,1,0,0,1,0,0,1,0,1,0,0,0],[1,0,0,1,0,1,0,0,0,1,0,0,1,0,1,0],[0,0,1,0,0,0,1,0,1,0,0,1,0,0,1,0]];
    const motifs=[];
    for(let m=0;m<3;m++){const ph=[];let deg=4+Math.floor(r()*3);
      for(let bar=0;bar<2;bar++){const rh=(bar===0?R1:R2)[Math.floor(r()*3)];
        for(let s=0;s<16;s++){if(!rh[s]){ph.push(null);continue}deg=clamp(deg+Math.floor(r()*5)-2,1,12);ph.push(deg)}}
      if(m!==2)for(let s=16;s<28;s++)ph[s]=ph[s-16];
      motifs.push(ph)}
    return built[name]={bars,total,steps:total*16,motifs,secs:total*16*60/t.bpm/4}}
  const degSemi=(sc,d)=>sc[((d%7)+7)%7]+12*Math.floor(d/7);
  function snapChord(t,deg,ch){const sc=t.scale;let best=deg,bd=99;for(let d=deg-2;d<=deg+2;d++){const semi=((degSemi(sc,d))%12+12)%12;
      if(ch.iv.some(iv=>(((ch.off+iv)%12)+12)%12===semi)){const dd=Math.abs(d-deg);if(dd<bd){bd=dd;best=d}}}
    return best}
  function init(){
    if(ac)return;try{ac=new (window.AudioContext||window.webkitAudioContext)()}catch(e){ac=null;return}
    master=ac.createGain();master.gain.value=0.8;
    const comp=ac.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;
    master.connect(comp);comp.connect(ac.destination);
    musG=ac.createGain();musG.gain.value=save.set.music?0.32:0;musG.connect(master);
    sfxG=ac.createGain();sfxG.gain.value=save.set.sfx?0.55:0;sfxG.connect(master);
    noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    setupBuses();
  }
  function resume(){init();if(ac&&ac.state==='suspended')ac.resume().catch(()=>{});if(ac&&pending){const p=pending;pending=null;play(p)}}
  function env(g,t,a,peak,dec,end){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+a+dec);}
  function tone(dest,type,f,t,dur,vol,opt){
    const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);
    if(opt&&opt.to)o.frequency.exponentialRampToValueAtTime(Math.max(20,opt.to),t+dur);
    if(opt&&opt.det)o.detune.value=opt.det;
    let n=o;if(opt&&opt.lp){const fl=ac.createBiquadFilter();fl.type='lowpass';fl.frequency.setValueAtTime(opt.lp,t);if(opt.lpTo)fl.frequency.exponentialRampToValueAtTime(opt.lpTo,t+dur);fl.Q.value=opt.q||1;o.connect(fl);n=fl}
    n.connect(g);g.connect(dest);env(g,t,opt&&opt.a||0.005,vol,dur);o.start(t);o.stop(t+dur+0.05)}
  function nz(dest,t,dur,vol,hp,lp){const s=ac.createBufferSource();s.buffer=noise;const g=ac.createGain();let n=s;
    if(hp){const f=ac.createBiquadFilter();f.type='highpass';f.frequency.value=hp;n.connect(f);n=f}
    if(lp){const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;n.connect(f);n=f}
    n.connect(g);g.connect(dest);env(g,t,0.002,vol,dur);s.start(t,Math.random()*0.5);s.stop(t+dur+0.05)}
  // buses: drums (dry) + music synths (with a tempo-synced dotted-8th stereo-ish echo) -> musG
  function setupBuses(){
    drumB=ac.createGain();drumB.gain.value=1;drumB.connect(musG);
    synthB=ac.createGain();synthB.gain.value=1;synthB.connect(musG);
    dly=ac.createDelay(1.5);dly.delayTime.value=0.3;fbG=ac.createGain();fbG.gain.value=0.32;
    const dlp=ac.createBiquadFilter();dlp.type='lowpass';dlp.frequency.value=3200;
    synthB.connect(dly);dly.connect(dlp);dlp.connect(fbG);fbG.connect(dly);
    echoG=ac.createGain();echoG.gain.value=0.28;dlp.connect(echoG);echoG.connect(musG);
    padB=ac.createGain();padB.gain.value=1;padB.connect(synthB);
  }
  function kick(t,v){tone(drumB,'sine',160,t,0.22,v||1,{to:38});nz(drumB,t,0.012,0.25,2500);
    if(padB){padB.gain.cancelScheduledValues(t);padB.gain.setValueAtTime(0.45,t);padB.gain.linearRampToValueAtTime(1,t+0.22)}}
  function snare(t,v){nz(drumB,t,0.16,v||0.5,1400,7000);tone(drumB,'triangle',210,t,0.09,0.35*(v||0.5)/0.5,{to:150})}
  function hat(t,v,open){nz(drumB,t,open?0.22:0.035,v,7500)}
  function crash(t,v){nz(drumB,t,1.4,v||0.3,4500);nz(drumB,t,0.5,0.12,1500,5000)}
  function pad(t,dur,notes,vol){for(const n of notes)for(const det of[-9,9]){const o=ac.createOscillator(),g=ac.createGain(),f=ac.createBiquadFilter();
      o.type='sawtooth';o.frequency.value=mf(n);o.detune.value=det;f.type='lowpass';f.frequency.setValueAtTime(700,t);f.frequency.linearRampToValueAtTime(1500,t+dur*0.5);f.frequency.linearRampToValueAtTime(800,t+dur);
      o.connect(f);f.connect(g);g.connect(padB);
      g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(vol,t+Math.min(0.6,dur*0.3));g.gain.setValueAtTime(vol,t+dur*0.8);g.gain.linearRampToValueAtTime(0.0001,t+dur+0.08);
      o.start(t);o.stop(t+dur+0.12)}}
  function leadNote(t,dur,n,vol,bright){const o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain(),f=ac.createBiquadFilter();
    o.type='sawtooth';o2.type='square';o.frequency.value=mf(n);o2.frequency.value=mf(n);o2.detune.value=7;
    const lfo=ac.createOscillator(),lg=ac.createGain();lfo.frequency.value=5.2;lg.gain.value=9;lfo.connect(lg);lg.connect(o.detune);lg.connect(o2.detune);lfo.start(t+0.15);lfo.stop(t+dur+0.1);
    f.type='lowpass';f.frequency.setValueAtTime(bright?3800:2400,t);f.frequency.exponentialRampToValueAtTime(900,t+dur);f.Q.value=2;
    const o2g=ac.createGain();o2g.gain.value=0.3;o.connect(f);o2.connect(o2g);o2g.connect(f);f.connect(g);g.connect(synthB);
    g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(vol,t+0.02);g.gain.setValueAtTime(vol,t+dur*0.7);g.gain.exponentialRampToValueAtTime(0.0001,t+dur+0.05);
    o.start(t);o2.start(t);o.stop(t+dur+0.1);o2.stop(t+dur+0.1)}
  function schedStep(t){
    const tr=TR[cur];if(!tr)return;const sg=song(cur);const i=step%sg.steps,bar=Math.floor(i/16),s=i%16;
    const B=sg.bars[bar],sec=B.sec,ch=B.ch,sd=60/tr.bpm/4,barLen=sd*16;
    const root=tr.root+ch.off;           // bass root (midi)
    const chordN=ch.iv.map(iv=>root+12+iv);
    const dr=sec.drums||0;
    // section markers
    if(B.firstBar&&s===0&&bar>0)crash(t,0.22);
    if(bar===0&&s===0&&step>0)crash(t,0.18);
    // riser into the next section on its last bar
    if(B.lastBar&&s===0&&bar<sg.total-1){const nx=sg.bars[bar+1].sec;if((nx.drums||0)>(dr)){const src=ac.createBufferSource();src.buffer=noise;const f=ac.createBiquadFilter(),g=ac.createGain();
        f.type='bandpass';f.frequency.setValueAtTime(600,t);f.frequency.exponentialRampToValueAtTime(6000,t+barLen);f.Q.value=1.2;src.connect(f);f.connect(g);g.connect(drumB);
        g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.22,t+barLen*0.95);g.gain.linearRampToValueAtTime(0.0001,t+barLen);src.start(t);src.stop(t+barLen+0.05)}}
    // ---- drums
    const fill=sec.fill&&B.lastBar;
    if(dr>=1&&(s===0||s===8))kick(t,0.95);
    if(dr>=2&&(s===4||s===12))kick(t,0.8);
    if(dr>=4&&(s===6||s===14)&&!fill)kick(t,0.55);
    if(dr>=1&&(s===4||s===12))snare(t,dr>=3?0.55:0.4);
    if(dr>=1&&s%2===0&&dr<3)hat(t,0.07);
    if(dr>=3&&!fill)hat(t,s%2?0.07:0.1);
    if(dr>=2&&s%4===2)hat(t,0.12,1);
    if(fill&&s>=8)snare(t,0.25+(s-8)*0.05);
    if(B.lastBar&&s>=12&&!fill&&dr>=2&&(sg.bars[(bar+1)%sg.total].sec!==sec))snare(t,0.2+(s-12)*0.08);
    // ---- bass
    const bs=sec.bass||0;let bn=null,bd=sd*1.6;
    if(bs===1&&s%2===0)bn=root+(s%4===2?12:0);
    if(bs===2){bn=root+((s%4===3)?12:0);bd=sd*0.9}
    if(bs===3&&[0,3,6,8,10,14].includes(s))bn=root+([6,14].includes(s)?12:0);
    if(bs===4&&(s===0||s===8)){bn=root;bd=sd*7}
    if(bn!=null){tone(synthB,'sawtooth',mf(bn),t,bd,0.26,{lp:380+dr*140,lpTo:170,q:5});tone(drumB,'sine',mf(bn-12),t,bd,0.22)}
    // ---- pad
    if(sec.pad&&s===0)pad(t,barLen*(B.lastBar&&sg.bars[(bar+1)%sg.total].ch!==ch?1:1),chordN.concat([chordN[0]+12]),0.035);
    // ---- arp (16ths through chord tones, two octaves)
    if(sec.arp){const seq=[0,1,2,3,2,1,0,1];const k=seq[s%8];const oct=(Math.floor(s/8)%2)*12+ (s>=12?12:0);
      const n=root+24+(k<3?ch.iv[k]:12)+oct;tone(synthB,'square',mf(n),t,sd*0.75,0.035,{lp:2600})}
    // ---- stabs (off-beat chords)
    if(sec.stab&&(s===2||s===6||s===10||s===14))for(const n of chordN)tone(synthB,'sawtooth',mf(n+12),t,sd*1.1,0.035,{lp:2800,lpTo:900,q:3})
    // ---- lead
    if(sec.lead){const ph=sg.motifs[sec.motif||0];const k=((B.bIn%2)*16)+s;let d=ph[k];
      if(d!=null){if(s%4===0||k%8===0)d=snapChord(tr,d,ch);
        // rests in sparse sections
        if(sec.lead<1&&(k%4!==0))d=null;
        if(d!=null){const n=tr.root+24+degSemi(tr.scale,d)+(sec.solo?12:0);
          // note length: until next motif note, capped
          let len=2;while(len<6&&ph[(k+len)%32]==null)len++;
          leadNote(t,sd*len*0.95,n,sec.solo?0.16:0.14,!!sec.solo)}}}
    // ---- counter melody in later sections: sustained 3rds above chord
    if(sec.counter&&(s===0||s===8)){const n=root+24+ch.iv[1]+(s===8?12:0);tone(synthB,'triangle',mf(n),t,sd*7,0.07,{a:0.08})}
  }
  function tick(){if(!ac||!cur)return;const tr=TR[cur];const sd=60/tr.bpm/4;
    while(nextT<ac.currentTime+0.15){schedStep(nextT);nextT+=sd;step++}}
  function play(name){if(!ac){pending=name;return}if(cur===name)return;cur=name;step=0;nextT=ac.currentTime+0.06;
    if(dly&&TR[name])dly.delayTime.setTargetAtTime(60/TR[name].bpm*0.75,ac.currentTime,0.05);
    if(!timer)timer=setInterval(tick,25)}
  function stop(){cur=null;pending=null}
  function setMusic(on){if(musG&&ac)musG.gain.setTargetAtTime(on?0.32:0,ac.currentTime,0.05)}
  function setSfx(on){if(sfxG&&ac)sfxG.gain.setTargetAtTime(on?0.55:0,ac.currentTime,0.05)}
  // v1.0.1 SFX helpers: filtered sweeps, FM bells, chords, noise sweeps
  function swp(dest,t,dur,vol,type,f0,f1,q){const s=ac.createBufferSource();s.buffer=noise;const f=ac.createBiquadFilter(),g=ac.createGain();
    f.type=type;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;s.connect(f);f.connect(g);g.connect(dest);
    env(g,t,0.005,vol,dur);s.start(t,Math.random()*0.5);s.stop(t+dur+0.05)}
  function bell(dest,t,f,dur,vol){const c=ac.createOscillator(),m=ac.createOscillator(),mg=ac.createGain(),g=ac.createGain();
    c.frequency.value=f;m.frequency.value=f*2.76;mg.gain.setValueAtTime(f*2.2,t);mg.gain.exponentialRampToValueAtTime(1,t+dur);
    m.connect(mg);mg.connect(c.frequency);c.connect(g);g.connect(dest);env(g,t,0.003,vol,dur);c.start(t);m.start(t);c.stop(t+dur+0.05);m.stop(t+dur+0.05)}
  function chord(dest,t,fs,dur,vol,type,stag){fs.forEach((f,k)=>tone(dest,type||'triangle',f,t+k*(stag||0),dur,vol))}
  function vib(dest,type,f,t,dur,vol,rate,depth,to){const o=ac.createOscillator(),g=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();
    o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);l.frequency.value=rate;lg.gain.value=depth;l.connect(lg);lg.connect(o.frequency);
    o.connect(g);g.connect(dest);env(g,t,0.01,vol,dur);o.start(t);l.start(t);o.stop(t+dur+0.05);l.stop(t+dur+0.05)}
  const lastSfx={};
  function sfx(name,arg){
    if(!ac||!save.set.sfx)return;const t=ac.currentTime+0.005,G=sfxG;
    switch(name){
      case 'shoot':{if(t-lastShoot<0.06)return;lastShoot=t;const f=arg||880;
        if(f===880){tone(G,'square',1200,t,0.06,0.05,{to:600,lp:4000})}                                  // pistol: clean blip
        else if(f===700){for(const d of[-14,0,14])tone(G,'sawtooth',950,t,0.07,0.028,{to:480,det:d,lp:3000})} // spread: fat triple
        else if(f===1100){if(t-(lastSfx.rapid||-1)<0.1)return;lastSfx.rapid=t;tone(G,'square',1900,t,0.025,0.04,{to:1200});nz(G,t,0.015,0.03,5000)} // rapid: tiny ticks
        else if(f===600){tone(G,'sawtooth',420,t,0.16,0.06,{to:180,lp:1800,q:6});tone(G,'sine',1500,t,0.12,0.04,{to:900})}  // laser: resonant pew
        else{vib(G,'sine',700,t,0.12,0.07,28,90,1500)}                                                    // homing: warbling rise
        break}
      case 'rail':tone(G,'sawtooth',2200,t,0.35,0.16,{to:70,lp:6000,lpTo:400,q:4});swp(G,t,0.3,0.2,'bandpass',5000,600,3);tone(G,'sine',90,t,0.3,0.4,{to:35});break;
      case 'hit':{const f=300+Math.random()*80;tone(G,'square',f,t,0.035,0.05,{to:f*0.5});nz(G,t,0.03,0.05,3000);break}
      case 'gateup':{const k=Math.min(arg||0,24);bell(G,t,660*Math.pow(2,k/24),0.12,0.1);break}
      case 'flip':swp(G,t,0.18,0.15,'bandpass',400,3000,2);[523,659,784,1046].forEach((f,k)=>bell(G,t+0.06+k*0.05,f,0.25,0.12));break;
      case 'good':[523,659,784].forEach((f,k)=>tone(G,'triangle',f,t,0.35,0.12));bell(G,t+0.05,1568,0.4,0.1);swp(G,t,0.3,0.06,'highpass',3000,8000);break;
      case 'bad':tone(G,'sawtooth',260,t,0.35,0.2,{to:80,lp:900,q:5});tone(G,'sawtooth',275,t,0.35,0.16,{to:84,lp:900,det:20});tone(G,'square',130,t+0.05,0.2,0.08,{to:60});break;
      case 'cage':nz(G,t,0.05,0.35,2500);tone(G,'square',1800,t,0.03,0.08,{to:900});[392,494,587,784].forEach((f,k)=>bell(G,t+0.08+k*0.06,f,0.35,0.13));swp(G,t+0.05,0.4,0.08,'bandpass',800,4000,2);break;
      case 'weapon':swp(G,t,0.35,0.18,'bandpass',300,5000,2);[0,4,7,12,16].forEach((s,k)=>tone(G,'sawtooth',440*Math.pow(2,s/12),t+k*0.05,0.12,0.09,{lp:3500}));bell(G,t+0.28,1760,0.5,0.12);break;
      case 'coin':bell(G,t,1568,0.08,0.09);bell(G,t+0.05,2093,0.22,0.09);break;
      case 'boom':nz(G,t,0.5,0.55,0,900);tone(G,'sine',140,t,0.45,0.7,{to:30});swp(G,t,0.25,0.25,'bandpass',2500,300,1);for(let k=0;k<4;k++)nz(G,t+0.08+k*0.07,0.03,0.12,2000);break;
      case 'bigboom':nz(G,t,1.3,0.8,0,600);tone(G,'sine',100,t,1.1,0.9,{to:22});nz(G,t+0.12,0.9,0.4,0,1500);tone(G,'sine',60,t+0.25,0.9,0.6,{to:20});for(let k=0;k<6;k++)nz(G,t+0.2+k*0.12,0.05,0.15,1500);break;
      case 'warn':[0,0.22].forEach(d=>{tone(G,'square',740,t+d,0.14,0.1,{lp:2500});tone(G,'square',988,t+d+0.07,0.12,0.09,{lp:2500})});break;
      case 'slam':nz(G,t,0.4,0.55,0,500);tone(G,'sine',90,t,0.4,0.85,{to:28});tone(G,'triangle',55,t,0.5,0.4);swp(G,t,0.15,0.2,'lowpass',1500,200);break;
      case 'zap':for(let k=0;k<5;k++)tone(G,'sawtooth',2400-k*300+Math.random()*200,t+k*0.02,0.04,0.07,{to:400});swp(G,t,0.18,0.1,'highpass',2000,7000);break;
      case 'lose':tone(G,'sawtooth',240,t,0.08,0.12,{to:120});break;
      case 'click':tone(G,'triangle',1400,t,0.035,0.09,{to:1000});nz(G,t,0.012,0.04,4000);break;
      case 'card':swp(G,t,0.3,0.08,'bandpass',1000,6000,3);[880,1108,1318,1760].forEach((f,k)=>bell(G,t+k*0.05,f,0.4,0.1));break;
      case 'win':[523,659,784,1046].forEach((f,k)=>tone(G,'square',f,t+k*0.1,0.16,0.11,{lp:4000}));[523,659,784,1046].forEach(f=>tone(G,'sawtooth',f,t+0.42,0.8,0.06,{det:8,lp:3000}));bell(G,t+0.42,2093,0.9,0.08);crash2(G,t+0.42);break;
      case 'defeat':[392,370,349,311,262].forEach((f,k)=>{tone(G,'triangle',f,t+k*0.18,0.3,0.2);tone(G,'sawtooth',f/2,t+k*0.18,0.3,0.06,{lp:800})});break;
      case 'buy':bell(G,t,1318,0.12,0.1);bell(G,t+0.07,1760,0.3,0.1);nz(G,t,0.04,0.1,3000);break;
        tone(G,'square',70,t,0.8,0.15,{to:38,lp:400});swp(G,t,0.9,0.18,'bandpass',300,900,2);break;
      case 'roar':vib(G,'sawtooth',110,t,0.9,0.3,9,18,50);vib(G,'sawtooth',113,t,0.9,0.22,7,14,52);tone(G,'square',70,t,0.8,0.15,{to:38,lp:400});swp(G,t,0.9,0.18,'bandpass',300,900,2);nz(G,t,0.6,0.1,0,600);break;
      case 'shield':tone(G,'sine',500,t,0.35,0.2,{to:1400});tone(G,'sine',760,t,0.35,0.1,{to:1900});bell(G,t+0.02,2400,0.3,0.05);break;
    }
  }
  function crash2(G,t){nz(G,t,0.8,0.12,5000)}
  /* tool-only: render a music loop or SFX to an AudioBuffer (used to export asset WAVs) */
  function renderOffline(kind,name,secs,arg){
    const sr=32000,oac=new OfflineAudioContext(1,Math.ceil(sr*secs),sr);const sv={ac,master,musG,sfxG,noise,cur,step,lastShoot,drumB,synthB,padB,dly,fbG,echoG};
    ac=oac;master=ac.createGain();master.gain.value=0.8;const comp=ac.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;master.connect(comp);comp.connect(ac.destination);
    musG=ac.createGain();musG.gain.value=0.32;musG.connect(master);sfxG=ac.createGain();sfxG.gain.value=0.55;sfxG.connect(master);
    noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const dd=noise.getChannelData(0);for(let i=0;i<dd.length;i++)dd[i]=Math.random()*2-1;
    setupBuses();
    if(kind==='music'){cur=name;step=0;const sd=60/TR[name].bpm/4;let t=0.01;while(t<secs-0.3){schedStep(t);t+=sd;step++}}
    else{const sset=save.set.sfx;save.set.sfx=true;lastShoot=-1;sfx(name,arg);save.set.sfx=sset}
    const p=oac.startRendering();ac=sv.ac;master=sv.master;musG=sv.musG;sfxG=sv.sfxG;noise=sv.noise;cur=sv.cur;step=sv.step;lastShoot=sv.lastShoot;({drumB,synthB,padB,dly,fbG,echoG}=sv);return p}
  return{init,resume,play,stop,sfx,setMusic,setSfx,get ctx(){return ac},TR,renderOffline,songInfo:(name)=>{const g=song(name);return{bars:g.total,secs:g.secs,sections:TR[name].sections.map(x=>x.name+'('+x.bars+')').join(' > ')}}}
})();

/* ---------- data: worlds, weapons, cards ---------- */
const WORLDS=[
  {name:'GRID CITY',col:'#19f0ff',col2:'#ff3df0',sky:['#05020f','#1a0638'],sun:'#ff3df0',boss:'OVERLORD HEX',type:'hex',music:'w1',
   lv:['NEON ON-RAMP','GRID LOCK','HEX STREET','UPLINK','MOTHERSHIP'],minis:['HEX SCOUT','HEX GUNSHIP','HEX CARRIER','HEX DREADNOUGHT'],
   blurb:'Wireframe skyline, first gates. An invader mothership owns the sky.'},
  {name:'ASTEROID DRIFT',col:'#ffa63d',col2:'#3dff8a',sky:['#06030a','#2a1004'],sun:'#ff7a1f',boss:'ROCK REAPER',type:'saucer',music:'w2',
   lv:['DUST LANE','SPLIT ROCK','ORBIT RUN','DEBRIS FIELD','REAPER RING'],minis:['REAPER PROBE','REAPER SKIFF','REAPER CUTTER','REAPER HAULER'],
   blurb:'Splitting rocks and a beam-sweeping saucer.'},
  {name:'PINBALL NEBULA',col:'#ff3df0',col2:'#ffe23d',sky:['#0b0214','#3a0632'],sun:'#ffe23d',boss:'TILTRON',type:'flipper',music:'w3',
   lv:['BUMPER BAY','TILT ALLEY','MULTIBALL','RAMP ROAD','TILT TITAN'],minis:['FLIPPER BOT','BUMPER BRUTE','PLUNGER PRIME','TILT TWIN'],
   blurb:'Bounce balls and a titan that swats whole lanes.'},
  {name:'SERPENT CIRCUIT',col:'#3dff8a',col2:'#19f0ff',sky:['#020a06','#03281a'],sun:'#3dff8a',boss:'BYTE WYRM',type:'worm',music:'w4',
   lv:['TRACE LINE','BUS LANE','LOGIC LOOP','STACK OVERFLOW','WYRM NEST'],minis:['BIT WORM','BYTE CRAWLER','NIBBLE COIL','CACHE SERPENT'],
   blurb:'A segment worm weaves and drops mines.'},
  {name:'VECTOR CORE',col:'#ff2b5a',col2:'#b04dff',sky:['#0a0106','#330414'],sun:'#ff2b5a',boss:'VECTOR PRIME',type:'prime',music:'w5',
   lv:['RED ZONE','CORE BREACH','FIREWALL','LAST GATE','VECTOR PRIME'],minis:['PRIME SENTRY','PRIME WARDEN','PRIME LANCER','PRIME AVATAR'],
   blurb:'The final run. Three-phase final boss.'}
];
const WEAPONS=[
  {id:'pistol',name:'PISTOL',col:'#19f0ff',iv:0.24,dmg:1.0,spd:46,shape:'bolt',lanes:2},
  {id:'spread',name:'SPREAD',col:'#3dff8a',iv:0.27,dmg:1.35,spd:42,shape:'chev',lanes:5,fan:0.55},
  {id:'rapid',name:'RAPID',col:'#ffd23c',iv:0.11,dmg:0.64,spd:55,shape:'dash',lanes:2},
  {id:'laser',name:'LASER',col:'#ff3df0',iv:0.30,dmg:2.06,spd:60,shape:'beam',lanes:3,pierce:3},
  {id:'homing',name:'HOMING',col:'#ff8a1f',iv:0.26,dmg:2.06,spd:34,shape:'orb',lanes:3,home:1},
  {id:'rail',name:'RAILGUN',col:'#ffffff',glow:'#7fd8ff',iv:0.62,dmg:5.7,spd:0,shape:'rail',lanes:1,pierce:99}
];
const CARDS=[
  {id:'squad',ic:'👥',name:'Reinforcements',desc:'+6 soldiers at the start of each level',w:10},
  {id:'dmg',ic:'⚡',name:'Overcharge',desc:'+15% bolt damage',w:10},
  {id:'rate',ic:'🔁',name:'Hair Trigger',desc:'+12% fire rate',w:9},
  {id:'luck',ic:'🍀',name:'Lucky Gates',desc:'Blue gates start +3, red gates 30% weaker',w:8},
  {id:'cage',ic:'🔓',name:'Jailbreak',desc:'Cages free +50% more soldiers',w:7},
  {id:'shield',ic:'🛡️',name:'Aegis',desc:'Blocks the first 2 boss hits each level',w:7},
  {id:'armory',ic:'📦',name:'Armory',desc:'Start each level one weapon tier higher',w:6},
  {id:'slayer',ic:'🎯',name:'Giant Slayer',desc:'+25% damage to bosses',w:8},
  {id:'pierce',ic:'➹',name:'Piercing Bolts',desc:'Bolts pass through one extra target',w:6},
  {id:'coin',ic:'🪙',name:'Treasure Hunter',desc:'+30% coins this run',w:7},
  {id:'crit',ic:'💥',name:'Critical Hits',desc:'15% chance for triple damage',w:6},
  {id:'medic',ic:'➕',name:'Field Medic',desc:'Boss fights: +1 soldier every 2 seconds',w:4,rare:1},
  {id:'xgate',ic:'✖️',name:'Gate Master',desc:'Multiply gates get +1',w:4,rare:1},
  {id:'wide',ic:'↔️',name:'Tight Formation',desc:'Hazards and boss hits take 25% fewer soldiers',w:6}
];
const DAILY=[30,45,60,80,100,130,200];
const lvIndex=(w,l)=>(w-1)*5+l;          // 1..25
const lvFromIndex=i=>({w:Math.floor((i-1)/5)+1,l:(i-1)%5+1});

/* ---------- level generator ---------- */
const MS=[0.25,1/3,0.5,2,3,4,5],MSL=['÷4','÷3','÷2','x2','x3','x4','x5'];
const gateGood=g=>g.op==='add'?g.v>0:g.v>=3;
const gateLabel=g=>g.op==='add'?(g.v>0?'+'+g.v:String(g.v)):MSL[g.v];
function genLevel(w,l){
  const idx=lvIndex(w,l),d=idx-1,R=mulberry(idx*7919+13);
  const ri=(a,b)=>Math.floor(a+R()*(b-a+1)),pick=a=>a[Math.floor(R()*a.length)];
  const E=35*Math.pow(1.1,d),dpsE=4.17*Math.pow(E,0.8)*(1+0.04*d);
  const lv={w,l,idx,d,ents:[],walls:[],L:0,E,dpsE,gc:52*Math.pow(E,-0.2)};
  lv.mc=lv.gc*Math.max(6,E*0.2);
  const Ent=o=>{lv.ents.push(o);return o};
  const goodAdd=()=>Math.max(2,Math.round(E*(0.12+R()*0.16)));
  const badAdd=()=>-Math.max(2,Math.round(E*(0.18+R()*0.2)*(0.6+0.4*clamp(zNow/(lv.L||400)*1.7,0,1))));
  let zNow=0;const early=()=>0.4+0.6*clamp(zNow/(lv.L||400)*1.7,0,1);
  const mobC=(m)=>Math.max(3,Math.round(E*(0.22+R()*0.2)*(m||1)*early()));
  const hpE=13*Math.pow(E,-0.2);
  const gate=(z,side,op,v)=>Ent({k:'gate',z,side,op,v,v0:v,charge:0,used:false});
  const mob=(z,x,m)=>{const c=mobC(m);return Ent({k:'mob',z,x,c,c0:c,hpE,acc:0,w:0.1+0.012*Math.sqrt(c),spd:2.5+d*0.06})};
  const block=(z,x)=>{const hp=Math.round(dpsE*1.5*early());return Ent({k:'block',z,x,hp,maxhp:hp,w:0.22,loss:Math.max(3,Math.round(E*0.3))})};
  const cage=(z,x,m)=>{const hp=Math.round(dpsE*1.0*early());return Ent({k:'cage',z,x,hp,maxhp:hp,reward:Math.max(3,Math.round(E*0.16*(m||1))),w:0.2})};
  const crate=(z,x)=>{const hp=Math.round(dpsE*0.75*early());return Ent({k:'crate',z,x,hp,maxhp:hp,w:0.2})};
  const coins=(z,x,n,dx)=>{for(let i=0;i<n;i++)Ent({k:'coin',z:z+i*3,x:clamp(x+(dx||0)*i,-0.85,0.85),v:1})};
  const laser=(z,side)=>Ent({k:'laser',z,x0:side<0?-1:side>0?0:-1,x1:side<0?0:side>0?1:1,per:2.2-Math.min(0.8,d*0.03),ph:R()*2,used:false});
  const pairChoice=z=>{ // classic good vs bad, or two goods of different size
    const r=R();const s=R()<0.5?-1:1;
    if(r<0.5){gate(z,s,'add',goodAdd());gate(z,-s,'add',badAdd())}
    else if(r<0.68){gate(z,s,'mul',R()<0.06+d*0.004?4:3);gate(z,-s,'add',R()<0.6?badAdd():goodAdd())}
    else if(r<0.84){gate(z,s,'add',goodAdd());gate(z,-s,'mul',2)}
    else{const v=goodAdd();gate(z,s,'add',v);gate(z,-s,'add',Math.max(1,Math.round(v*0.4)))}
  };
  if(idx===1){ // hand-made tutorial run
    gate(40,-1,'add',5);gate(40,1,'add',-3);
    gate(72,0,'add',-4);
    coins(90,0,5,0);
    cage(108,0.4,1.4);
    mob(138,-0.3,0.9);
    crate(166,-0.4);
    lv.walls.push({z0:196,z1:256,safe:-1});
    gate(206,-1,'add',4);coins(214,-0.5,4,0);
    mob(222,0.5,0.8);gate(240,1,'mul',3);cage(232,0.55,0.8);coins(246,0.5,5,0);
    gate(280,-1,'mul',3);gate(280,1,'add',6);
    lv.L=310;return lv}
  const L=Math.round(280+l*16+w*14);lv.L=L;
  const nCrate=Math.min(4,1+Math.floor(d/6));const crateZ=[];for(let i=0;i<nCrate;i++)crateZ.push(60+i*(L-120)/Math.max(1,nCrate));
  let z=34,ci=0,lastBranch=-999,last='';
  gate(z,-1,'add',goodAdd());gate(z,1,'add',R()<0.5?goodAdd():badAdd());z+=30;
  while(z<L-40){zNow=z;
    if(ci<crateZ.length&&z>=crateZ[ci]){zNow=z;crate(z,R()<0.5?-0.45:0.45);if(R()<0.6)mob(z+10,R()*1.2-0.6,0.7);ci++;z+=28;last='crate';continue}
    const pool=['pair','pair','pair','mob','mob','block','cage','full','coins'];
    if(d>=2)pool.push('laser');if(d>=1&&z-lastBranch>110&&z<L-90)pool.push('branch','branch');
    if(d>=4)pool.push('mob','double');
    let p=pick(pool);if(p===last&&p!=='pair')p='pair';last=p;
    switch(p){
      case 'pair':pairChoice(z);if(R()<0.4)coins(z+8,R()*1.4-0.7,4,0);z+=28;break;
      case 'mob':mob(z,R()*1.4-0.7);if(d>6&&R()<0.4)mob(z+6,R()*1.4-0.7,0.6);z+=26;break;
      case 'double':mob(z,-0.5,0.8);mob(z+4,0.5,0.8);z+=28;break;
      case 'block':{const x=R()*1.2-0.6;block(z,x);if(R()<0.5)block(z+2,x>0?x-0.7:x+0.7);coins(z+6,-x,4,0);z+=26;break}
      case 'cage':{const x=R()*1.2-0.6;cage(z,x);if(d>3&&R()<0.6)mob(z+12,x*0.5,0.6);z+=28;break}
      case 'full':gate(z,0,'add',R()<0.6?badAdd():-Math.round(goodAdd()*0.6));z+=26;break;
      case 'coins':coins(z,R()*1.4-0.7,6,(R()-0.5)*0.12);z+=22;break;
      case 'laser':laser(z,R()<0.5?-1:1);z+=24;break;
      case 'branch':{ // split track: SAFE side vs GREEDY side
        const s=R()<0.5?-1:1,z0=z,z1=z+64;lv.walls.push({z0,z1,safe:s});lastBranch=z;
        gate(z0+10,s,'add',goodAdd());coins(z0+18,s*0.5,4,0);gate(z0+44,s,'add',Math.round(goodAdd()*0.6));
        mob(z0+12,-s*0.5,1.1);cage(z0+26,-s*0.5,1.2);gate(z0+42,-s,'mul',3);coins(z0+50,-s*0.5,6,0);
        if(d>8)block(z0+32,-s*0.5);
        z=z1+18;break}
    }
  }
  {const s=R()<0.5?-1:1;gate(L-22,s,'mul',3);gate(L-22,-s,'add',Math.round(goodAdd()*1.6))}
  return lv;
}

/* ---------- ads wrapper (RUN Ads SDK via rundot-ads.js -> window.NVSAds) ----------
   Inside the RUN host the real SDK is used. Outside (local file, Pages, desktop) a short visible
   placeholder runs so every ad flow can be tested; it never blocks progress. ?noads=1 skips placeholders. */
const RunAds={
  sdk(){return window.NVSAds||null},
  isRun(){try{const s=this.sdk();return !!(s&&typeof s.isRunHost==='function'&&s.isRunHost())}catch(e){return false}},
  async rewardedAvailable(){if(this.isRun()){try{return !!(await this.sdk().isRewardedReady())}catch(e){return false}}return true},
  async showRewarded(id,name){
    Snd.stop();let ok=false;
    if(this.isRun()){try{ok=!!(await this.sdk().showRewarded({adDisplayId:id,adDisplayName:name||id}))}catch(e){ok=false}}
    else ok=await this._fake('rewarded',name||id);
    track('rewarded_ad',{placement:id,earned:ok});resumeMusic();return ok},
  async showInterstitial(id,name){
    Snd.stop();let ok=false;
    if(this.isRun()){try{ok=!!(await this.sdk().showInterstitial({adDisplayId:id,adDisplayName:name||id}))}catch(e){ok=false}}
    else ok=await this._fake('interstitial',name||id);
    resumeMusic();return ok},
  _fake(kind,name){
    if(QS.get('noads')||TOOL)return Promise.resolve(kind==='rewarded');
    return new Promise(res=>{const ov=document.getElementById('adov'),bar=document.getElementById('adbar');
      document.getElementById('adkind').textContent=kind==='rewarded'?'REWARDED AD PREVIEW':'AD BREAK PREVIEW';
      document.getElementById('adname').textContent=name;ov.classList.add('on');
      const dur=kind==='rewarded'?2200:1400,t0=performance.now();
      const f=()=>{const p=(performance.now()-t0)/dur;bar.style.width=Math.min(100,p*100)+'%';if(p<1)requestAnimationFrame(f);else{ov.classList.remove('on');res(kind==='rewarded')}};f()})}
};
function track(name,payload){try{const a=window.NVSAnalytics;if(a&&typeof a.recordCustomEvent==='function'){const r=a.recordCustomEvent(name,payload||{});if(r&&r.catch)r.catch(()=>{})}}catch(e){}}

/* ---------- run + level state ---------- */
let run=null,G=null,paused=false;
function newRun(){return{cards:{},picked:[],coins:0,levels:0}}
const cardN=id=>run&&run.cards[id]||0;
function stats(){
  return{start:8+save.up.squad*2+cardN('squad')*6,
    dmg:(1+save.up.dmg*0.10)*(1+cardN('dmg')*0.15),
    rate:(1+save.up.rate*0.07)*(1+cardN('rate')*0.12),
    luck:save.up.luck+cardN('luck')*3,redCut:Math.max(0.3,1-save.up.luck*0.06-cardN('luck')*0.3),
    coin:(1+save.up.magnet*0.15)*(1+cardN('coin')*0.3),magnet:0.16+save.up.magnet*0.05,
    tier:Math.min(5,cardN('armory')),slayer:1+cardN('slayer')*0.25,pierce:cardN('pierce'),crit:Math.min(0.45,cardN('crit')*0.15),
    medic:cardN('medic'),xgate:cardN('xgate'),wide:Math.pow(0.75,cardN('wide')),shield:cardN('shield')*2,cage:1+cardN('cage')*0.5}
}
function startLevel(idx){
  const {w,l}=lvFromIndex(idx);const lv=genLevel(w,l);const st=stats();st.start+=Math.floor((idx-1)*1.2);
  // apply gate luck to the generated gates
  for(const e of lv.ents)if(e.k==='gate'){
    if(e.op==='add'){if(e.v>0)e.v+=st.luck+Math.round(st.luck*0.03*lv.E);else e.v=Math.min(-1,Math.round(e.v*st.redCut))}
    else if(e.v>=3)e.v=Math.min(6,e.v+st.xgate);
    e.vmax=e.op==='add'?(e.v>0?e.v+Math.max(3,Math.round(e.v*0.6)):Math.max(2,Math.round(-e.v*0.5))):(e.v>=3?e.v:3)}
  G={idx,w,l,d:idx-1,lv,ents:lv.ents,walls:lv.walls,L:lv.L,dist:0,speed:0,vmax:10+Math.min(3,(idx-1)*0.1),
    phase:'run',t:0,st,sq:{n:st.start,x:0,tx:0,w:0.1,peak:st.start,inv:0},tier:st.tier,fireT:0,
    bul:[],parts:[],texts:[],rails:[],zones:[],proj:[],boss:null,bossAsked:false,revived:false,
    picked:0,shake:0,flash:0,flashCol:'#fff',ts:1,slowT:0,hint:null,hintT:0,shields:st.shield,medT:0,endT:0,kills:0,
    wcol:WORLDS[w-1].col,result:null,x2:false};
  G.sq.w=sqWidth(G.sq.n);
  save.stats.plays++;writeSave();
  track('level_start',{level:idx});
  if(!TOOL)Snd.play(WORLDS[w-1].music);
  if(idx===1)showHint('drag','DRAG LEFT / RIGHT TO STEER\nYour squad fires on its own');
  return G}
function sqWidth(n){return clamp(0.07+0.024*Math.sqrt(n),0.08,0.46)}
function showHint(key,text){if(save.tut.seen[key]||TOOL&&!window.NVS_HINTS)return;save.tut.seen[key]=1;writeSave();if(!G)return;if(G.hintT>0.6){G.hintQ=G.hintQ||[];G.hintQ.push(text);return}G.hint=text;G.hintT=3.4;G.slowT=1.2}

/* ---------- helpers ---------- */
function addText(x,z,s,col,size){G.texts.push({x,z,s,col,size:size||1,t:0})}
function burst(x,z,col,n,spd,life){if(G.parts.length>700)n=Math.min(n,6);for(let i=0;i<n;i++){const a=Math.random()*TAU,s=(spd||1)*(0.3+Math.random());G.parts.push({x,z,vx:Math.cos(a)*s*0.9,vz:Math.sin(a)*s*3,vy:Math.random()*s*30,y:0,col,t:0,life:(life||0.6)*(0.6+Math.random()*0.6)})}}
function shake(a){G.shake=Math.max(G.shake,a)}
function flash(c,a){G.flashCol=c;G.flash=Math.max(G.flash,a||0.3)}
function setSquad(n,why){const sq=G.sq;const old=sq.n;if(G.logOn)G.logOn.push([Math.round(G.dist),why||'',old,Math.round(n)]);sq.n=clamp(Math.round(n),0,9999);sq.peak=Math.max(sq.peak,sq.n);sq.w=sqWidth(Math.max(1,sq.n));if(sq.n<old&&!(why&&why.startsWith('gate'))){vib(30)}return sq.n-old}
function hurt(k,why){ // remove k soldiers (boss & hazards); shields & formation card apply
  if(k<=0||G.sq.inv>0)return 0;
  if(why==='boss'&&G.shields>0){G.shields--;addText(G.sq.x,1,'BLOCKED!','#19f0ff',1.2);Snd.sfx('shield');flash('#19f0ff',0.2);return 0}
  if(why!=='mob')k=Math.max(1,Math.round(k*G.st.wide));
  const lost=-setSquad(G.sq.n-k);if(lost>0){addText(G.sq.x,0.5,'-'+lost,'#ff2b5a',1);burst(G.sq.x,0.3,'#ff2b5a',Math.min(24,4+lost),1.2);Snd.sfx('lose');shake(5)}
  return lost}
function overlap(a0,a1,b0,b1){return Math.max(0,Math.min(a1,b1)-Math.max(a0,b0))}
function gateRange(g){
  const wl=wallAt(g.z);
  if(g.side===0)return[-1,1];
  return g.side<0?[-1,wl?-0.06:0]:[wl?0.06:0,1]}
function wallAt(z){for(const wl of G.walls)if(z>=wl.z0&&z<=wl.z1)return wl;return null}
function weapon(){return WEAPONS[G.tier]}

/* ---------- firing ---------- */
function volleyDamage(){return G.st.dmg*weapon().dmg*Math.pow(Math.max(1,G.sq.n),0.8)}
function fire(dt){
  const wp=weapon(),sq=G.sq;if(sq.n<=0)return;
  G.fireT-=dt*G.st.rate;if(G.fireT>0)return;G.fireT+=wp.iv;if(G.fireT<0)G.fireT=0;
  const total=volleyDamage();
  if(wp.shape==='rail'){railShot(total);Snd.sfx('rail');return}
  const lanes=Math.max(1,Math.min(wp.lanes,1+Math.floor(Math.log2(sq.n+1)/1.2)));
  const per=total/lanes;
  for(let i=0;i<lanes;i++){
    const f=lanes===1?0:i/(lanes-1)-0.5;
    const b={x:sq.x+f*sq.w*1.4+(Math.random()-0.5)*sq.w*0.3,z:0.6,vx:0,vz:wp.spd,dmg:per,wp:G.tier,pierce:(wp.pierce||0)+G.st.pierce,hit:null,t:0};
    if(wp.fan)b.vx=f*wp.fan*3;
    G.bul.push(b)}
  Snd.sfx('shoot',[880,700,1100,600,500][G.tier]||880);
}
function railShot(total){
  const sq=G.sq,x=sq.x;let maxZ=G.boss?G.boss.z+2:58;
  // hits everything in its lane (pierce all), gates included
  const hw=0.07+sq.w*0.25;
  for(const e of G.ents){const rz=e.z-G.dist;if(rz<0.5||rz>maxZ)continue;
    if(e.k==='gate'){if(e.used)continue;const r=gateRange(e);if(x>=r[0]&&x<=r[1])hitGate(e,total)}
    else if(e.k!=='coin'&&e.k!=='laser'&&Math.abs(e.x-x)<(e.w||0.15)+hw)hitEnt(e,total,x,rz)}
  for(const p of G.proj)if(p.hp&&Math.abs(p.x-x)<p.r+hw)hitProj(p,total);
  if(G.boss&&G.boss.on)hitBoss(total,x,hw);
  G.rails.push({x,z:maxZ,t:0});shake(2);
}
function dmgRoll(d){if(G.st.crit&&Math.random()<G.st.crit)return d*3;return d}
function hitGate(g,dmg){
  dmg=dmgRoll(dmg);if(g.v>=g.vmax){g.pulse=0.05;return}g.charge+=dmg;const cost=g.op==='add'?G.lv.gc:G.lv.mc;let ch=0;
  while(g.charge>=cost){g.charge-=cost;const was=gateGood(g);
    if(g.v>=g.vmax){g.charge=0;break}
    if(g.op==='add'){g.v+=1;if(g.v===0)g.v=1}else{g.v+=1}
    ch++;if(!was&&gateGood(g)){Snd.sfx('flip');burst(gateCX(g),g.z-G.dist,'#19f0ff',18,1.4);addText(gateCX(g),g.z-G.dist,'FLIP!','#19f0ff',1.3);if(!save.tut.seen.flipped){save.tut.seen.flipped=1}}}
  if(ch){g.pulse=0.15;if(Math.random()<0.4)Snd.sfx('gateup',Math.min(20,g.op==='add'?g.v:g.v*4))}
}
const gateCX=g=>{const r=gateRange(g);return (r[0]+r[1])/2};
function hitEnt(e,dmg,x,rz){
  dmg=dmgRoll(dmg);e.flash=0.08;
  if(e.k==='mob'){e.acc+=dmg;const k=Math.floor(e.acc/e.hpE);if(k>0){e.acc-=k*e.hpE;e.c-=k;G.kills+=k;burst(e.x,rz,'#ff2b5a',Math.min(5,k),0.8,0.4);if(e.c<=0){e.dead=true;burst(e.x,rz,'#ff2b5a',14,1.4);Snd.sfx('boom');save.stats.kills+=e.c0}else e.w=0.1+0.018*Math.sqrt(e.c)}}
  else{e.hp-=dmg;if(Math.random()<0.25)Snd.sfx('hit');
    if(e.hp<=0){e.dead=true;
      if(e.k==='cage'){const n=Math.round(e.reward*G.st.cage);setSquad(G.sq.n+n);addText(e.x,rz,'+'+n+' FREED','#3dff8a',1.3);burst(e.x,rz,'#3dff8a',22,1.3);Snd.sfx('cage');G.freed=(G.freed||0)+n}
      else if(e.k==='crate'){evolve(e.x,rz)}
      else{burst(e.x,rz,'#ffa63d',18,1.3);Snd.sfx('boom');shake(3)}}}
}
function evolve(x,rz){
  if(G.tier<WEAPONS.length-1){G.tier++;const wp=weapon();addText(x,rz,wp.name+'!',wp.col,1.6);burst(x,rz,wp.col,30,1.6);Snd.sfx('weapon');flash(wp.col,0.25);vib(40)}
  else{const n=Math.round(G.lv.E*0.15);setSquad(G.sq.n+n);addText(x,rz,'MAX POWER +'+n,'#ffd23c',1.4);Snd.sfx('good')}
}
function hitProj(p,dmg){p.hp-=dmg;p.flash=0.08;if(p.hp<=0){p.dead=true;burst(p.x,p.z,'#ffa63d',12,1.1);Snd.sfx('hit');if(p.split){for(const s of[-1,1])G.proj.push({kind:'rock',x:p.x,z:p.z,vx:s*1.1,vz:p.vz*1.2,r:p.r*0.6,hp:p.maxhp*0.3,maxhp:p.maxhp*0.3,kill:p.kill*0.6,rot:0})}}}
function hitBoss(dmg,x,hw){
  const b=G.boss;if(!b||!b.on||b.dead)return false;
  let hitbox=false;
  if(b.type==='worm'){for(const s of b.segs)if(Math.abs(s.x-x)<0.2+hw){hitbox=true;break}}
  else hitbox=Math.abs(b.x-x)<b.bw+hw;
  if(!hitbox)return false;
  dmg=dmgRoll(dmg)*G.st.slayer*(b.armor||1);b.hp-=dmg;b.flash=0.06;b.dmgAcc=(b.dmgAcc||0)+dmg;
  if(Math.random()<0.15)Snd.sfx('hit');
  if(b.hp<=0&&!b.dead)bossDie();
  return true}

/* ---------- main update ---------- */
function update(dtReal){
  if(!G||paused)return;
  if(G.slowT>0){G.slowT-=dtReal;G.ts=lerp(G.ts,0.35,0.2)}else G.ts=lerp(G.ts,1,0.08);
  if(G.phase==='bossdie')G.ts=0.45;
  const dt=Math.min(0.05,dtReal)*G.ts;G.t+=dt;
  if(G.hintT>0){G.hintT-=dtReal;if(G.hintT<=0.6&&G.hintQ&&G.hintQ.length){G.hint=G.hintQ.shift();G.hintT=3.4;G.slowT=1.0}}
  const sq=G.sq;
  // steering
  if(input.kx)sq.tx=clamp(sq.tx+input.kx*2.6*dtReal,-1,1);if(!isFinite(sq.tx))sq.tx=isFinite(sq.x)?sq.x:0;
  let lim=1-sq.w*0.7;sq.tx=clamp(sq.tx,-lim,lim);
  const wl=wallAt(G.dist+0.5);let tx=sq.tx;
  if(wl){if(sq.side==null)sq.side=sq.x<0?-1:1;const m=0.08+sq.w*0.7;tx=sq.side<0?Math.min(tx,-m):Math.max(tx,m)}else sq.side=null;
  sq.x+=clamp(tx-sq.x,-7*dt,7*dt);
  if(sq.inv>0)sq.inv-=dt;
  // scrolling
  if(G.phase==='run'){G.speed=Math.min(G.vmax,G.speed+G.vmax*dt*1.5);G.dist+=G.speed*dt;
    if(G.dist>=G.L-4&&!G.bossAsked){G.bossAsked=true;askBoss();return}
    if(G.dist>=G.L){G.phase='bossin';spawnBoss()}}
  else{G.speed=Math.max(0,G.speed-G.vmax*dt*1.2);G.dist+=G.speed*dt}
  fire(dt);
  updBullets(dt);updEnts(dt);
  if(G.boss)updBoss(dt);
  updFx(dt);
  if(G.phase==='bossdie'){G.endT-=dtReal;if(G.endT<=0)levelWon()}
  if(sq.n<=0&&G.phase!=='lost'&&G.phase!=='won'&&G.phase!=='bossdie'){levelLost()}
}
function updBullets(dt){
  const B=G.bul;const bossZ=G.boss&&G.boss.on?G.boss.z:999;
  for(let i=B.length-1;i>=0;i--){const b=B[i];b.t+=dt;const z0=b.z;
    if(WEAPONS[b.wp].home){const tg=homingTarget(b);if(tg){const dx=tg.x-b.x;b.vx=lerp(b.vx,clamp(dx*4,-3,3),0.15)}}
    b.z+=b.vz*dt;b.x+=b.vx*dt;
    if(b.z>Math.min(60,bossZ+1.5)||Math.abs(b.x)>1.15){if(b.z>bossZ-1&&G.boss&&G.boss.on)hitBoss(b.dmg,b.x,0.05);B.splice(i,1);continue}
    let gone=false;
    for(const e of G.ents){if(e.dead||e.k==='coin'||e.k==='laser')continue;const rz=e.z-G.dist;if(rz<z0-0.5||rz>b.z+0.5)continue;
      if(e===b.hit)continue;
      if(e.k==='gate'){if(e.used)continue;const r=gateRange(e);if(b.x>=r[0]&&b.x<=r[1]){hitGate(e,b.dmg);gone=true;break}continue}
      if(Math.abs(e.x-b.x)<(e.w||0.15)+0.04){hitEnt(e,b.dmg,b.x,rz);b.hit=e;if(b.pierce>0){b.pierce--;continue}gone=true;break}}
    if(!gone)for(const p of G.proj){if(!p.hp||p.dead)continue;if(p.z>=z0-0.6&&p.z<=b.z+0.6&&Math.abs(p.x-b.x)<p.r+0.04){hitProj(p,b.dmg);gone=true;break}}
    if(gone)B.splice(i,1)}
}
function homingTarget(b){let best=null,bd=9;for(const e of G.ents){if(e.dead||(e.k!=='mob'&&e.k!=='block'&&e.k!=='cage'&&e.k!=='crate'))continue;const rz=e.z-G.dist;if(rz<b.z||rz>b.z+30)continue;const d=Math.abs(e.x-b.x)+rz*0.02;if(d<bd){bd=d;best=e}}
  if(!best&&G.boss&&G.boss.on)best=G.boss.type==='worm'?G.boss.segs[0]:G.boss;return best}
function updEnts(dt){
  const sq=G.sq;const E=G.ents;
  for(let i=E.length-1;i>=0;i--){const e=E[i];if(e.flash>0)e.flash-=dt;if(e.pulse>0)e.pulse-=dt;
    if(e.dead){E.splice(i,1);continue}
    if(e.k==='mob'){e.z-=e.spd*dt;if(G.boss&&G.boss.on)e.z-=e.spd*dt*0.5}
    const rz=e.z-G.dist;
    if(rz<35&&!save.tut.seen[e.k]&&!TOOL)hintFor(e);
    if(rz<-3){E.splice(i,1);continue}
    if(e.k==='gate'){if(!e.used&&rz<=0){
        const sib=E.filter(o=>o.k==='gate'&&o.z===e.z&&!o.used);
        let chosen=null;for(const g of sib){const r=gateRange(g);if(sq.x>=r[0]-0.001&&sq.x<=r[1]+0.001){chosen=g;break}}
        for(const g of sib)g.used=true;
        if(chosen)applyGate(chosen)}continue}
    if(e.k==='coin'){if(rz<0.8&&rz>-0.5&&Math.abs(e.x-sq.x)<sq.w+G.st.magnet){e.dead=true;G.picked+=1;Snd.sfx('coin');burst(e.x,0.4,'#ffd23c',4,0.6,0.3)}continue}
    if(e.k==='laser'){if(!e.used&&rz<=0.2){e.used=true;if(laserOn(e)){const ov=overlap(sq.x-sq.w,sq.x+sq.w,e.x0,e.x1)/(2*sq.w);if(ov>0){hurt(Math.ceil(sq.n*0.3*ov),'hazard');Snd.sfx('zap');flash('#ff2b5a',0.2)}}}continue}
    if(rz<=0.4&&!e.touched){ // contact with squad
      if(Math.abs(e.x-sq.x)<e.w+sq.w*0.8){e.touched=true;
        if(e.k==='mob'){const k=Math.min(sq.n,e.c);hurt(k,'mob');e.c-=k;if(e.c<=0)e.dead=true;burst(e.x,0.5,'#ff2b5a',20,1.3);Snd.sfx('boom');shake(6)}
        else if(e.k==='block'){const k=Math.ceil(e.loss*e.hp/e.maxhp);hurt(Math.min(sq.n,k),'hazard');e.dead=true;burst(e.x,0.5,'#ffa63d',18,1.3);Snd.sfx('boom');shake(6)}
        else if(e.k==='cage'||e.k==='crate'){e.dead=true;burst(e.x,0.5,'#8899aa',12,1);addText(e.x,1,'MISSED','#8899aa',0.9)}}}
  }
}
const laserOn=e=>((G.t+e.ph)%e.per)<e.per*0.5;
function applyGate(g){
  const sq=G.sq,n=sq.n;let nn;
  if(g.op==='add')nn=n+g.v;else nn=Math.floor(n*MS[g.v]);
  if(g.op==='mul'&&g.v<3)nn=Math.max(nn,n>0?1:0);
  const diff=setSquad(Math.max(0,nn),'gate:'+gateLabel(g));
  if(gateGood(g)){Snd.sfx('good');burst(sq.x,0.6,'#19f0ff',22,1.4);flash('#19f0ff',0.12)}else{Snd.sfx('bad');burst(sq.x,0.6,'#ff2b5a',22,1.4);flash('#ff2b5a',0.2);shake(4);vib(40)}
  addText(sq.x,1.5,(diff>=0?'+':'')+diff,gateGood(g)?'#7ff8ff':'#ff6b8a',1.5);
}
function hintFor(e){
  const H={gate:['gate','SHOOT GATES TO RAISE THEIR NUMBER\nthen steer through the best one'],
    mob:['mob','RED SQUAD! Shoot it down\nbefore it reaches you'],cage:['cage','SHOOT THE CAGE\nto free more soldiers'],
    crate:['crate','SHOOT THE WEAPON CRATE\nto evolve your bolts'],block:['block','BARRIER! Shoot it or steer around it'],
    laser:['laser','LASER FENCE blinks on and off\nslip past when it is dark']};
  if(e.k==='gate'&&!gateGood(e)&&!save.tut.seen.red){showHint('red','RED GATES HURT\nkeep shooting to flip them blue');save.tut.seen.gate=1;return}
  const h=H[e.k];if(h)showHint(h[0],h[1]);
  if(!save.tut.seen.branch&&wallAt(G.dist+30))showHint('branch','SPLIT AHEAD: SAFE lane or GREEDY lane\nmore danger = more reward');
}
function updFx(dt){
  for(let i=G.parts.length-1;i>=0;i--){const p=G.parts[i];p.t+=dt;if(p.t>p.life){G.parts.splice(i,1);continue}p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=p.vy*dt;p.vy-=60*dt}
  for(let i=G.texts.length-1;i>=0;i--){const t=G.texts[i];t.t+=dt;if(t.t>1.1)G.texts.splice(i,1)}
  for(let i=G.rails.length-1;i>=0;i--){G.rails[i].t+=dt;if(G.rails[i].t>0.18)G.rails.splice(i,1)}
  G.shake=Math.max(0,G.shake-dt*30);G.flash=Math.max(0,G.flash-dt*1.6);
}

/* ---------- bosses ---------- */
const BOSS_POOL={hex:['lanes','rain','minions'],saucer:['rocks','sweep','volley'],flipper:['flip','balls','lanes'],worm:['mines','volley','sweep'],
  prime:[['lanes','volley','rain'],['spiral','rocks','minions','flip'],['spiral','lanes','sweep','flip','volley','balls']]};
/* boss HP = target fight seconds x measured squad damage-per-second on arrival (balance sim, tests/calib.py) */
const BOSS_DPS=[105, 194, 229, 346, 1502, 390, 422, 487, 1439, 1884, 1117, 1378, 2290, 2209, 3326, 1241, 2094, 2095, 2217, 3588, 2774, 4262, 4854, 4519, 6989];
function bossHP(d,tier,type){const TM={hex:[1.2,1.1],saucer:[1.2,1.4],flipper:[1.0,0.72],worm:[1.3,1.35],prime:[1.15,1]}[type||'hex'][tier===4?1:0];const T=d===0?9:tier===4?(d===24?22:13+d*0.2):12+tier*1.5+d*0.15;return Math.round(T*BOSS_DPS[d]*1.0*(d===0?1:TM))}
function spawnBoss(){
  const W=WORLDS[G.w-1],tier=G.l===5?4:G.l-1,type=W.type;
  const hp=bossHP(G.d,tier,type);
  const b={type,tier,name:tier===4?W.boss:W.minis[tier],hp,maxhp:hp,x:0,tx:0,z:64,tz:type==='worm'?17:20,
    bw:{hex:0.75,saucer:0.5,flipper:0.85,worm:0.2,prime:0.62}[type]*(tier===4?1:0.85),size:tier===4?1:0.72+tier*0.05,
    atkT:2.2,phase:1,on:false,t:0,flash:0,last:'',segs:[],emit:null,armor:1,rage:false,moveT:0};
  if(type==='worm'){const n=tier===4?12:7+tier;for(let i=0;i<n;i++)b.segs.push({x:0,z:b.tz+i*0.9,i})}
  G.boss=b;G.zones=[];G.proj=[];
  if(!TOOL)Snd.play(G.w===5&&tier===4?'final':'boss');Snd.sfx('roar');shake(8);
  if(!save.tut.seen.boss&&!TOOL)setTimeout(()=>{if(G&&G.boss)showHint('boss','BOSS! Watch for RED ZONES\nslide sideways to dodge')},1400);
}
function bossInterval(b){let iv=[2.7,2.4,2.2,2.0,1.85][b.tier]-0.07*(G.w-1);if(b.rage)iv*=0.78;if(b.type==='prime')iv-=0.1*(b.phase-1);return Math.max(1.05,iv)}
function bossPool(b){if(b.type==='prime')return BOSS_POOL.prime[b.phase-1];const p=BOSS_POOL[b.type];return b.tier===0?p.slice(0,2):b.tier===1?[p[0],p[2]]:p}
function updBoss(dt){
  const b=G.boss;b.t+=dt;if(b.flash>0)b.flash-=dt;
  if(!b.on){b.z=lerp(b.z,b.tz,dt*1.6);if(b.type==='worm')b.segs.forEach((s,i)=>s.z=b.z+i*0.9);if(Math.abs(b.z-b.tz)<0.6&&!b.dead){b.on=true;G.phase='boss';G.bossT0=G.t;G.arriveN=G.sq.n}return}
  if(b.dead){return}
  // movement
  b.moveT-=dt;
  if(b.type==='hex'){if(b.moveT<=0){b.moveT=0.9;b.tx=clamp(b.tx+(Math.random()<0.5?-0.25:0.25),-0.45,0.45)}b.x=lerp(b.x,b.tx,dt*8)}
  else if(b.type==='worm'){const hx=Math.sin(b.t*1.25)*0.62;b.x=hx;b.segs[0].x=hx;for(let i=1;i<b.segs.length;i++){const s=b.segs[i];s.x=Math.sin((b.t-i*0.22)*1.25)*0.62;s.z=b.tz+i*0.9+Math.sin(b.t*2+i)*0.25}}
  else{if(b.moveT<=0){b.moveT=1.6+Math.random();b.tx=rnd(-0.45,0.45)}b.x=lerp(b.x,b.tx,dt*1.4)}
  // phases / rage
  const f=b.hp/b.maxhp;
  if(b.type==='prime'){const ph=f>0.66?1:f>0.33?2:3;if(ph!==b.phase){b.phase=ph;b.armor=0;b.armorT=1.4;b.atkT=1.8;G.zones=[];Snd.sfx('roar');flash('#ff2b5a',0.5);shake(12);addText(0,b.z*0.5,'PHASE '+ph,'#ff2b5a',2)}}
  else if(b.tier===4&&!b.rage&&f<0.5){b.rage=true;Snd.sfx('roar');flash('#ff2b5a',0.35);shake(10);addText(0,b.z*0.5,'RAGE!','#ff2b5a',2)}
  if(b.armorT>0){b.armorT-=dt;if(b.armorT<=0)b.armor=1}
  // medic card
  if(G.st.medic){G.medT+=dt;if(G.medT>=2){G.medT-=2;setSquad(G.sq.n+G.st.medic);addText(G.sq.x,1,'+'+G.st.medic,'#3dff8a',0.8)}}
  // attacks
  b.atkT-=dt;if(b.atkT<=0){const pool=bossPool(b);let a=pool[Math.floor(Math.random()*pool.length)];if(a===b.last&&pool.length>1)a=pool[(pool.indexOf(a)+1)%pool.length];b.last=a;bossAttack(b,a);b.atkT=bossInterval(b)}
  if(b.emit){const e=b.emit;e.t-=dt;e.c-=dt;while(e.c<=0&&e.t>0){e.c+=e.rate;e.a+=0.55;for(const s of[-1,1])G.proj.push({kind:'orb',x:b.x+Math.sin(e.a)*0.3*s,z:b.z-1,vx:Math.sin(e.a)*1.3*s,vz:-13,r:0.07,kill:0.02})}if(e.t<=0)b.emit=null}
  updZones(dt);updProj(dt);
}
function zoneWarn(b){return Math.max(0.62,1.25-0.05*(G.w-1)-0.06*b.tier-(b.rage?0.12:0))}
function bossAttack(b,a){
  const w=G.w,d=G.d,tier=b.tier;
  switch(a){
    case 'lanes':{const k=clamp(1+Math.floor(tier/2)+(b.rage?1:0)+(w>=4?1:0)-(tier===0?1:0),1,3);const L=[0,1,2,3].sort(()=>Math.random()-0.5).slice(0,k);
      for(const i of L)G.zones.push({x0:-1+i*0.5,x1:-0.5+i*0.5,warn:zoneWarn(b),t:0,kind:'slam',pct:0.3});Snd.sfx('warn');break}
    case 'flip':{const s=G.sq.x<0?-1:1,side=Math.random()<0.7?s:-s;G.zones.push({x0:side<0?-1:-0.1,x1:side<0?0.1:1,warn:zoneWarn(b)+0.1,t:0,kind:'flip',side,pct:0.28});Snd.sfx('warn');break}
    case 'sweep':{const dir=Math.random()<0.5?1:-1;G.zones.push({x0:0,x1:0,w:0.42,dir,warn:0.85,t:0,kind:'sweep',dur:1.7-0.1*Math.min(4,tier),pct:0.25,hitDone:false});Snd.sfx('warn');break}
    case 'rain':{const n=4+tier+Math.floor(w/2);for(let i=0;i<n;i++)G.proj.push({kind:'bomb',x:rnd(-0.9,0.9),z:b.z-1+Math.random()*3,vx:0,vz:-(11+w),r:0.08,kill:0.025,hp:G.lv.dpsE*0.12,maxhp:G.lv.dpsE*0.12});break}
    case 'minions':{const n=tier>=3?2:1;for(let i=0;i<n;i++){const c=Math.max(3,Math.round(G.lv.E*0.18*(0.8+Math.random()*0.4)));G.ents.push({k:'mob',z:G.dist+b.z-2,x:rnd(-0.7,0.7),c,c0:c,hpE:13*Math.pow(G.lv.E,-0.2),acc:0,w:0.1+0.012*Math.sqrt(c),spd:4})}break}
    case 'rocks':{const n=2+(tier>=2?1:0)+(b.rage?1:0);for(let i=0;i<n;i++){const hp=G.lv.dpsE*(0.7+tier*0.12);G.proj.push({kind:'rock',x:rnd(-0.7,0.7),z:b.z-1+i*2,vx:rnd(-0.3,0.3),vz:-(8+w*0.6),r:0.17,hp,maxhp:hp,kill:0.04,split:true,rot:0})}break}
    case 'volley':{const n=5+tier+(b.rage?2:0);const ax=G.sq.x;for(let i=0;i<n;i++){const f=i/(n-1)-0.5;G.proj.push({kind:'orb',x:b.x,z:b.z-1,vx:(ax-b.x)/1.2+f*1.6,vz:-15-w*0.5,r:0.07,kill:0.022})}Snd.sfx('zap');break}
    case 'balls':{const n=2+(tier>=3?1:0);for(let i=0;i<n;i++)G.proj.push({kind:'ball',x:rnd(-0.6,0.6),z:b.z-1,vx:(Math.random()<0.5?-1:1)*rnd(1.1,1.7),vz:-(7+w*0.5),r:0.12,kill:0.035,bounce:true});break}
    case 'mines':{const n=4+tier;for(let i=0;i<n;i++){const s=b.segs[Math.floor(Math.random()*b.segs.length)]||b;G.proj.push({kind:'mine',x:clamp(s.x+rnd(-0.2,0.2),-0.9,0.9),z:s.z,vx:0,vz:-(4.5+w*0.3),r:0.1,kill:0.035,hp:G.lv.dpsE*0.25,maxhp:G.lv.dpsE*0.25})}break}
    case 'spiral':b.emit={t:1.5,rate:0.12,c:0,a:Math.random()*3};Snd.sfx('zap');break;
  }
}
function updZones(dt){
  const sq=G.sq;
  for(let i=G.zones.length-1;i>=0;i--){const z=G.zones[i];z.t+=dt;
    if(z.kind==='sweep'){if(z.t>=z.warn){const p=(z.t-z.warn)/z.dur;const c=z.dir>0?lerp(-1.2,1.2,p):lerp(1.2,-1.2,p);z.x0=c-z.w/2;z.x1=c+z.w/2;
        if(!z.hitDone){const ov=overlap(sq.x-sq.w,sq.x+sq.w,z.x0,z.x1)/(2*sq.w);if(ov>0.25){z.hitDone=true;hurt(Math.ceil(sq.n*z.pct*ov),'boss');flash('#ff2b5a',0.2);Snd.sfx('zap')}}
        if(p>=1)G.zones.splice(i,1)}continue}
    if(z.t>=z.warn&&!z.hit){z.hit=true;const ov=overlap(sq.x-sq.w,sq.x+sq.w,z.x0,z.x1)/(2*sq.w);
      Snd.sfx('slam');shake(9);burst((z.x0+z.x1)/2,2,'#ff2b5a',16,2);
      if(ov>0){hurt(Math.ceil(sq.n*z.pct*ov),'boss');flash('#ff2b5a',0.3);vib(60)}}
    if(z.t>z.warn+0.4)G.zones.splice(i,1)}
}
function updProj(dt){
  const sq=G.sq;
  for(let i=G.proj.length-1;i>=0;i--){const p=G.proj[i];if(p.flash>0)p.flash-=dt;if(p.dead){G.proj.splice(i,1);continue}
    p.z+=p.vz*dt;p.x+=p.vx*dt;if(p.rot!=null)p.rot+=dt*2;
    if(p.bounce&&Math.abs(p.x)>0.92){p.x=clamp(p.x,-0.92,0.92);p.vx*=-1}
    if(Math.abs(p.x)>1.3){G.proj.splice(i,1);continue}
    if(p.z<=0.5){if(Math.abs(p.x-sq.x)<sq.w+p.r){hurt(Math.max(1,Math.ceil(sq.n*p.kill)),'boss');burst(p.x,0.5,'#ff2b5a',10,1.2);G.proj.splice(i,1);continue}
      if(p.z<-2)G.proj.splice(i,1)}}
}
function bossDie(){const b=G.boss;b.dead=true;b.hp=0;G.phase='bossdie';G.endT=2.0;G.zones=[];G.proj=[];G.ents=G.ents.filter(e=>e.k!=='mob');
  Snd.sfx('bigboom');shake(16);flash('#ffffff',0.8);vib(120);save.stats.bosses++;
  for(let i=0;i<6;i++)setTimeout(()=>{if(G&&G.boss){burst(G.boss.x+rnd(-0.5,0.5),G.boss.z+rnd(-1,1),[G.wcol,'#ffffff','#ff3df0','#ffd23c'][i%4],34,2.6,1.1);Snd.sfx('boom');shake(10)}},i*260);
  track('boss_defeat',{level:G.idx})}

/* ---------- rendering (neon vector, additive glow) ---------- */
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
let CW=0,CH=0,DPR=1,PS=1,OX=0,OY=0,PW=540,PH=960,HOR=160,PY=770,HALFW=230,CX=270,SIDE=0;
const DZ=13;
function resize(){
  DPR=Math.min(window.devicePixelRatio||1,QS.get('lowres')?1:2);CW=window.innerWidth;CH=window.innerHeight;
  cv.width=Math.round(CW*DPR);cv.height=Math.round(CH*DPR);
  if(CW/CH<0.75){PS=CW/PW;PH=clamp(PW*CH/CW,860,1220);PS=Math.min(CW/PW,CH/PH);OX=(CW-PW*PS)/2;OY=(CH-PH*PS)/2}
  else{PH=960;PS=CH/PH;OX=(CW-PW*PS)/2;OY=0}
  SIDE=OX/PS;HOR=PH*0.17;PY=PH-185;CX=PW/2;bgCache=null}
window.addEventListener('resize',resize);
function P(x,z){const k=DZ/(Math.max(z,-DZ*0.6)+DZ);return[CX+x*HALFW*k,HOR+(PY-HOR)*k,k]}
/* sprite cache */
function mkSprite(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');fn(g,w,h);return c}
const SPR={};
function glowSpr(col,draw,sz,soft){return mkSprite(sz,sz,(g,w,h)=>{g.translate(w/2,h/2);g.shadowColor=col;g.shadowBlur=sz*(soft?0.07:0.18);g.strokeStyle=col;g.fillStyle=col;g.lineWidth=sz*0.06;g.lineJoin='round';g.lineCap='round';draw(g,sz);g.shadowBlur=sz*0.05;draw(g,sz)})}
function soldierShape(g,s){const u=s*0.16;g.beginPath();g.moveTo(0,-u*1.6);g.lineTo(u*1.1,u*1.3);g.lineTo(0,u*0.6);g.lineTo(-u*1.1,u*1.3);g.closePath();const fs=g.fillStyle;g.fillStyle='#04121c';g.fill();g.fillStyle=fs;g.stroke();g.beginPath();g.arc(0,-u*2.3,u*0.55,0,TAU);g.fill()}
function buildSprites(){
  SPR.sol=glowSpr('#19f0ff',soldierShape,48,1);
  SPR.solw=glowSpr('#ffffff',soldierShape,48,1);
  SPR.foe=glowSpr('#ff2b5a',(g,s)=>{const u=s*0.16;g.beginPath();g.moveTo(-u*1.1,-u*1.2);g.lineTo(u*1.1,-u*1.2);g.lineTo(0,u*1.5);g.closePath();const fs=g.fillStyle;g.fillStyle='#1c0408';g.fill();g.fillStyle=fs;g.stroke();g.beginPath();g.arc(0,-u*2.1,u*0.55,0,TAU);g.fill()},48,1);
  SPR.coin=glowSpr('#ffd23c',(g,s)=>{const u=s*0.22;g.beginPath();g.moveTo(0,-u);g.lineTo(u*0.7,0);g.lineTo(0,u);g.lineTo(-u*0.7,0);g.closePath();g.stroke();g.globalAlpha=0.35;g.fill();g.globalAlpha=1},40);
  SPR.bolt=WEAPONS.map(wp=>glowSpr(wp.glow||wp.col,(g,s)=>{const u=s*0.12;g.strokeStyle=wp.col;g.fillStyle=wp.col;
    if(wp.shape==='bolt'){g.lineWidth=u*0.9;g.beginPath();g.moveTo(0,-u*2.6);g.lineTo(0,u*2.6);g.stroke()}
    else if(wp.shape==='chev'){g.lineWidth=u*0.7;g.beginPath();g.moveTo(-u*1.6,u);g.lineTo(0,-u*1.4);g.lineTo(u*1.6,u);g.stroke()}
    else if(wp.shape==='dash'){g.lineWidth=u*0.6;g.beginPath();g.moveTo(0,-u*1.4);g.lineTo(0,u*1.4);g.stroke()}
    else if(wp.shape==='beam'){g.lineWidth=u*0.7;g.beginPath();g.moveTo(0,-u*3.6);g.lineTo(0,u*3.6);g.stroke()}
    else if(wp.shape==='orb'){g.lineWidth=u*0.5;g.beginPath();g.arc(0,0,u*1.2,0,TAU);g.stroke();g.beginPath();g.arc(0,0,u*0.5,0,TAU);g.fill()}
    else{g.lineWidth=u;g.beginPath();g.moveTo(0,-u*3);g.lineTo(0,u*3);g.stroke()}},64));
}
let bgCache=null,bgKey='';
function glowStroke(col,lw,a){ctx.strokeStyle=col;ctx.globalAlpha=(a||1)*0.22;ctx.lineWidth=lw*3.2;ctx.stroke();ctx.globalAlpha=(a||1);ctx.lineWidth=lw;ctx.stroke();ctx.globalAlpha=1}
function line(x1,y1,x2,y2){ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2)}
function ntext(s,x,y,size,col,align,glow){ctx.font='bold '+Math.round(size)+'px "Trebuchet MS",Arial,sans-serif';ctx.textAlign=align||'center';ctx.textBaseline='middle';
  ctx.lineJoin='round';ctx.strokeStyle=glow||col;ctx.globalAlpha=0.35;ctx.lineWidth=size*0.32;ctx.strokeText(s,x,y);ctx.globalAlpha=1;ctx.lineWidth=Math.max(2,size*0.12);ctx.strokeStyle='rgba(0,0,0,.65)';ctx.strokeText(s,x,y);ctx.fillStyle=col;ctx.fillText(s,x,y)}
function drawBG(w){
  const W=WORLDS[w-1],key=w+':'+PH+':'+SIDE;
  if(!bgCache||bgKey!==key){bgKey=key;bgCache=mkSprite(Math.ceil((PW+SIDE*2)),Math.ceil(PH),(g,cw,ch)=>{
    const gr=g.createLinearGradient(0,0,0,HOR+40);gr.addColorStop(0,W.sky[0]);gr.addColorStop(1,W.sky[1]);g.fillStyle=gr;g.fillRect(0,0,cw,ch);
    const R=mulberry(w*31);for(let i=0;i<120;i++){g.fillStyle='rgba(255,255,255,'+(0.2+R()*0.6)+')';g.fillRect(R()*cw,R()*HOR*1.1,R()<0.1?2:1,R()<0.1?2:1)}
    const sx=cw/2,sy=HOR-6;g.save();g.beginPath();g.rect(0,0,cw,HOR);g.clip();
    const sg=g.createLinearGradient(0,sy-90,0,sy);sg.addColorStop(0,W.sun);sg.addColorStop(1,W.col2);g.fillStyle=sg;g.shadowColor=W.sun;g.shadowBlur=40;
    g.beginPath();g.arc(sx,sy,78,Math.PI,0);g.fill();g.shadowBlur=0;g.fillStyle=W.sky[1];for(let i=0;i<6;i++){const y=sy-8-i*11;g.fillRect(sx-90,y,180,2+i*0.6)}
    g.strokeStyle=W.col;g.globalAlpha=0.55;g.lineWidth=1.5;g.shadowColor=W.col;g.shadowBlur=8;
    if(w===1){let x=0;while(x<cw){const bw=18+R()*40,bh=20+R()*70;g.strokeRect(x,HOR-bh,bw,bh);for(let yy=HOR-bh+6;yy<HOR-4;yy+=9)for(let xx=x+4;xx<x+bw-4;xx+=8)if(R()<0.35){g.fillStyle=W.col2;g.fillRect(xx,yy,3,3)}x+=bw+4+R()*10}}
    else if(w===2){for(let i=0;i<14;i++){const ax=R()*cw,ay=20+R()*(HOR-40),r=6+R()*20;g.beginPath();for(let j=0;j<7;j++){const a=j/7*TAU,rr=r*(0.7+R()*0.4);g.lineTo(ax+Math.cos(a)*rr,ay+Math.sin(a)*rr)}g.closePath();g.stroke()}}
    else if(w===3){for(let i=0;i<9;i++){const ax=R()*cw,ay=30+R()*(HOR-50),r=8+R()*16;g.beginPath();g.arc(ax,ay,r,0,TAU);g.stroke();g.beginPath();g.arc(ax,ay,r*0.5,0,TAU);g.stroke()}}
    else if(w===4){for(let i=0;i<16;i++){let x=R()*cw,y=HOR;g.beginPath();g.moveTo(x,y);for(let j=0;j<4;j++){y-=10+R()*25;g.lineTo(x,y);x+=(R()<0.5?-1:1)*(8+R()*18);y-=8;g.lineTo(x,y)}g.stroke();g.beginPath();g.arc(x,y,3,0,TAU);g.stroke()}}
    else{for(let i=0;i<5;i++){g.beginPath();g.arc(sx,sy,100+i*40,Math.PI,0);g.stroke()}for(let i=0;i<12;i++){const a=Math.PI+i/11*Math.PI;line2(g,sx+Math.cos(a)*90,sy+Math.sin(a)*90,sx+Math.cos(a)*300,sy+Math.sin(a)*300)}}
    g.restore();g.shadowBlur=0;
    g.fillStyle='#03010a';g.fillRect(0,HOR,cw,ch-HOR);
  })}
  ctx.drawImage(bgCache,-SIDE,0,PW+SIDE*2,PH);
}
function line2(g,a,b,c,d){g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()}
function drawTrack(){
  const W=WORLDS[G.w-1],col=W.col,far=420;
  const [lx0,ly0]=P(-1.08,-1.2),[rx0]=P(1.08,-1.2),[lx1,ly1]=P(-1.08,far),[rx1]=P(1.08,far);
  const gr=ctx.createLinearGradient(0,ly1,0,PH);gr.addColorStop(0,'#05020c');gr.addColorStop(1,'#0c0622');
  ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(lx0,PH+40);ctx.lineTo(lx1,ly1);ctx.lineTo(rx1,ly1);ctx.lineTo(rx0,PH+40);ctx.fill();
  ctx.globalCompositeOperation='lighter';
  // cross lines
  const off=G.dist%4;ctx.strokeStyle=col;
  for(let z=-off-4;z<90;z+=4){const [a,y,k]=P(-1,z),[b]=P(1,z);if(y>PH+20)continue;ctx.globalAlpha=Math.min(0.5,k*0.9);ctx.lineWidth=Math.max(1,2.2*k);line(a,y,b,y);ctx.stroke()}
  ctx.globalAlpha=1;
  for(const x of[-0.5,0,0.5]){const [a,b]=P(x,-1.3),[c,d]=P(x,far);line(a,b,c,d);glowStroke(col,1.2,0.35)}
  for(const x of[-1,1]){const [a,b]=P(x,-1.3),[c,d]=P(x,far);line(a,b,c,d);glowStroke(W.col2,3,0.95)}
  // horizon glow + side pylons
  const hg=ctx.createLinearGradient(0,HOR-4,0,HOR+60);hg.addColorStop(0,W.col2);hg.addColorStop(1,'rgba(0,0,0,0)');ctx.globalAlpha=0.35;ctx.fillStyle=hg;ctx.fillRect(-SIDE,HOR-2,PW+SIDE*2,60);ctx.globalAlpha=1;
  const po=G.dist%10;
  for(let z=60-po;z>-2;z-=10){for(const s of[-1,1]){const [x,y,k]=P(s*1.22,z);const h=150*k;line(x,y,x,y-h);glowStroke(col,Math.max(1,3*k),Math.min(1,k*2));ctx.fillStyle=W.col2;ctx.globalAlpha=Math.min(1,k*2);ctx.fillRect(x-5*k,y-h-5*k,10*k,10*k);ctx.globalAlpha=1}}
  ctx.globalCompositeOperation='source-over';
}
function drawWall(wl){
  const z0=wl.z0-G.dist,z1=wl.z1-G.dist;if(z1<-1||z0>70)return;
  const a=Math.max(-1,z0),b=Math.min(70,z1);const [x1,y1,k1]=P(0,a),[x2,y2,k2]=P(0,b);
  ctx.fillStyle='rgba(255,255,255,0.07)';ctx.beginPath();ctx.moveTo(x1-8*k1,y1);ctx.lineTo(x1-8*k1,y1-60*k1);ctx.lineTo(x2,y2-60*k2);ctx.lineTo(x2,y2);ctx.fill();
  ctx.globalCompositeOperation='lighter';line(x1,y1-60*k1,x2,y2-60*k2);glowStroke('#ffffff',2,0.8);line(x1,y1,x2,y2);glowStroke('#ffffff',2,0.6);ctx.globalCompositeOperation='source-over';
  if(z0>3&&wl.safe){const s=wl.safe;const [sx,sy,k]=P(s*0.5,z0),[gx,gy]=P(-s*0.5,z0);const fs=clamp(58*k,10,30);ctx.globalAlpha=clamp((z0-3)/4,0,1);
    ntext('SAFE',sx,sy-70*k,fs,'#3dff8a');ntext('GREEDY',gx,gy-70*k,fs,'#ffd23c','center','#ff9a1f');ctx.globalAlpha=1}
}
function drawGate(g){
  const rz=g.z-G.dist;if(rz>66||rz<-1.5)return;const r=gateRange(g),good=gateGood(g);
  const [x0,y,k]=P(r[0]+0.03,rz),[x1]=P(r[1]-0.03,rz);const h=170*k*(g.pulse>0?1.06:1);
  const col=good?'#1e9bff':'#ff2b5a',lc=good?'#7ff0ff':'#ff8aa6';
  ctx.fillStyle=good?'rgba(30,140,255,0.28)':'rgba(255,40,80,0.30)';if(g.used)ctx.globalAlpha=0.3;ctx.fillRect(x0,y-h,x1-x0,h);ctx.globalAlpha=1;
  ctx.globalCompositeOperation='lighter';ctx.beginPath();ctx.rect(x0,y-h,x1-x0,h);glowStroke(col,Math.max(1.5,5*k),g.used?0.3:1);
  ctx.globalCompositeOperation='source-over';
  if(!g.used){ntext(gateLabel(g),(x0+x1)/2,y-h*0.55,Math.max(9,96*k),'#ffffff','center',lc);
    const cost=g.op==='add'?G.lv.gc:G.lv.gc*14;const p=clamp(g.charge/cost,0,1);if(p>0.02&&k>0.18){ctx.fillStyle=lc;ctx.fillRect(x0+6*k,y-h*0.14,(x1-x0-12*k)*p,5*k)}}
}
function drawMob(e){const rz=e.z-G.dist;if(rz>66||rz<-1)return;const [x,y,k]=P(e.x,rz);
  const n=Math.min(e.c,42),rad=e.w*HALFW*k,sz=40*k*1.15;
  for(let i=0;i<n;i++){const a=i*2.39996,rr=rad*Math.sqrt((i+0.5)/n);const px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr*0.45-6*k;
    ctx.drawImage(e.flash>0?SPR.solw:SPR.foe,px-sz/2,py-sz,sz,sz)}
  bubble(String(e.c),x,y-rad*0.5-70*k,Math.max(11,46*k),'#ff2b5a')}
function bubble(s,x,y,size,col){ctx.font='bold '+Math.round(size)+'px Arial';const w=ctx.measureText(s).width+size*0.9;ctx.fillStyle='rgba(5,5,20,.85)';rr(x-w/2,y-size*0.65,w,size*1.3,size*0.6);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=Math.max(1.5,size*0.1);ctx.stroke();ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,x,y+1)}
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function drawBox(e,col,label,sub){const rz=e.z-G.dist;if(rz>66||rz<-1)return;const [x,y,k]=P(e.x,rz);const s=e.w*HALFW*k,h=s*1.6;
  ctx.fillStyle='rgba(10,5,25,.75)';ctx.fillRect(x-s,y-h,s*2,h);
  ctx.globalCompositeOperation='lighter';ctx.beginPath();ctx.rect(x-s,y-h,s*2,h);const c=e.flash>0?'#ffffff':col;glowStroke(c,Math.max(1.4,4*k));
  if(e.k==='cage'){for(let i=1;i<5;i++){line(x-s+i*s*0.4,y-h,x-s+i*s*0.4,y);glowStroke(c,Math.max(1,2.4*k),0.8)}}
  if(e.k==='crate'){line(x-s,y-h,x+s,y);glowStroke(c,Math.max(1,2*k),0.5);line(x+s,y-h,x-s,y);glowStroke(c,Math.max(1,2*k),0.5)}
  ctx.globalCompositeOperation='source-over';
  if(e.k==='cage'){const n=Math.min(6,e.reward);for(let i=0;i<n;i++){const sz=34*k;ctx.drawImage(SPR.sol,x-s*0.7+i*(s*1.4/Math.max(1,n-1))-sz/2,y-h*0.3-sz,sz,sz)}}
  ntext(label,x,y-h-30*k,Math.max(10,52*k),'#fff','center',col);
  if(sub)ntext(sub,x,y-h*0.5,Math.max(8,38*k),col);
  const p=e.hp/e.maxhp;ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(x-s,y+5*k,s*2,8*k);ctx.fillStyle=col;ctx.fillRect(x-s,y+5*k,s*2*p,8*k)}
function drawLaser(e){const rz=e.z-G.dist;if(rz>66||rz<-1)return;const [a,y,k]=P(e.x0+0.02,rz),[b]=P(e.x1-0.02,rz);const on=laserOn(e)&&!e.used;
  ctx.fillStyle='#ff2b5a';ctx.fillRect(a-5*k,y-80*k,10*k,80*k);ctx.fillRect(b-5*k,y-80*k,10*k,80*k);
  ctx.globalCompositeOperation='lighter';
  for(const hh of[25,50,72]){line(a,y-hh*k,b,y-hh*k);if(on)glowStroke('#ff2b5a',Math.max(1.5,5*k));else{ctx.setLineDash([6*k,8*k]);glowStroke('#ff2b5a',Math.max(1,1.5*k),0.3);ctx.setLineDash([])}}
  ctx.globalCompositeOperation='source-over'}
function drawSquad(){
  const sq=G.sq,[x,y,k]=P(sq.x,0);const n=Math.min(sq.n,180);if(n<=0)return;
  const rad=sq.w*HALFW*k,sz=44*k*clamp(1.15-n/220,0.62,1);const t=G.t;const spr=sq.inv>0&&Math.floor(t*12)%2?SPR.solw:SPR.sol;
  for(let i=n-1;i>=0;i--){const a=i*2.39996,r=rad*Math.sqrt((i+0.5)/n);const bob=Math.sin(t*14+i)*2;
    const px=x+Math.cos(a)*r,py=y+Math.sin(a)*r*0.42+bob;ctx.drawImage(spr,px-sz/2,py-sz,sz,sz)}
  bubble(fmt(sq.n),x,y-rad*0.45-62,30,'#19f0ff');
  if(G.shields>0){ctx.globalCompositeOperation='lighter';ctx.beginPath();ctx.ellipse(x,y-14,rad+20,(rad+20)*0.5,0,0,TAU);glowStroke('#19f0ff',2,0.4+0.2*Math.sin(t*5));ctx.globalCompositeOperation='source-over'}
}
function drawBullets(){
  ctx.globalCompositeOperation='lighter';
  for(const b of G.bul){const [x,y,k]=P(b.x,b.z);const s=64*k*1.3;ctx.drawImage(SPR.bolt[b.wp],x-s/2,y-s/2-30*k,s,s)}
  for(const r of G.rails){const [x0,y0]=P(r.x,0.4),[x1,y1]=P(r.x,r.z);const a=1-r.t/0.18;line(x0,y0-20,x1,y1-30*DZ/(r.z+DZ));glowStroke('#7fd8ff',10*a+2,a);line(x0,y0-20,x1,y1-30*DZ/(r.z+DZ));ctx.strokeStyle='#fff';ctx.lineWidth=3*a;ctx.stroke()}
  ctx.globalCompositeOperation='source-over'}
function drawZones(){
  const b=G.boss;const zf=b?b.z:30;
  for(const z of G.zones){
    let x0=z.x0,x1=z.x1;
    if(z.kind==='sweep'&&z.t<z.warn){const ex=z.dir>0?-1:1;const [ax,ay]=P(ex,1),[bx,by]=P(ex*0.2,1);ctx.globalCompositeOperation='lighter';line(ax,ay,bx,by);glowStroke('#ff2b5a',4,0.5+0.5*Math.sin(z.t*30));ctx.globalCompositeOperation='source-over';ntext(z.dir>0?'>>>':'<<<',(ax+bx)/2,ay-30,30,'#ff2b5a');continue}
    const [a0,ay0]=P(x0,-0.8),[a1]=P(x1,-0.8),[b0,by]=P(x0,zf),[b1]=P(x1,zf);
    const warn=z.t<z.warn;const blink=warn?(0.25+0.25*Math.sin(z.t*(10+z.t*14))):1-(z.t-z.warn)/0.4;
    ctx.fillStyle=warn?'rgba(255,30,70,'+(0.18+blink*0.4)+')':'rgba(255,200,220,'+Math.max(0,blink*0.8)+')';
    ctx.beginPath();ctx.moveTo(a0,ay0);ctx.lineTo(b0,by);ctx.lineTo(b1,by);ctx.lineTo(a1,ay0);ctx.closePath();ctx.fill();
    ctx.globalCompositeOperation='lighter';glowStroke('#ff2b5a',2.5,0.9);ctx.globalCompositeOperation='source-over';
    if(warn&&z.kind!=='sweep'){const [mx,my]=P((x0+x1)/2,2.5);ntext('!',mx,my-20,40,'#ff2b5a')}
    if(z.kind==='flip'){const ang=warn?-0.5:0.35;const [px,py]=P(z.side<0?-0.95:0.95,3);ctx.save();ctx.translate(px,py-30);ctx.rotate(z.side<0?ang:-ang);ctx.scale(z.side<0?1:-1,1);
      ctx.beginPath();ctx.moveTo(0,-14);ctx.lineTo(330,-4);ctx.arc(330,6,10,-Math.PI/2,Math.PI/2);ctx.lineTo(0,26);ctx.arc(0,6,20,Math.PI/2,-Math.PI/2);ctx.globalCompositeOperation='lighter';glowStroke('#ffe23d',4);ctx.restore();ctx.globalCompositeOperation='source-over'}
  }}
function drawProj(){
  for(const p of G.proj){const [x,y,k]=P(p.x,p.z);const [fx,fy]=P(p.x,Math.max(0.2,p.z));
    const R=p.r*HALFW*k*1.4,h=(p.kind==='mine'||p.kind==='ball'?R:60*k);
    ctx.fillStyle='rgba(255,30,70,.25)';ctx.beginPath();ctx.ellipse(fx,fy,R*1.2,R*0.4,0,0,TAU);ctx.fill();
    const c=p.flash>0?'#fff':p.kind==='rock'?'#ffa63d':p.kind==='ball'?'#e8f6ff':p.kind==='mine'?'#ff2b5a':p.kind==='bomb'?'#ff5a3d':'#ff3df0';
    ctx.globalCompositeOperation='lighter';ctx.beginPath();
    if(p.kind==='rock'){for(let j=0;j<8;j++){const a=j/8*TAU+p.rot,q=R*(0.75+0.25*Math.sin(j*2.7));ctx.lineTo(x+Math.cos(a)*q,y-h+Math.sin(a)*q)}ctx.closePath()}
    else if(p.kind==='bomb'){ctx.moveTo(x,y-h-R*1.4);ctx.lineTo(x+R,y-h);ctx.lineTo(x,y-h+R*1.4);ctx.lineTo(x-R,y-h);ctx.closePath()}
    else if(p.kind==='mine'){for(let j=0;j<16;j++){const a=j/16*TAU,q=R*(j%2?0.6:1.1);ctx.lineTo(x+Math.cos(a)*q,y-h+Math.sin(a)*q)}ctx.closePath()}
    else ctx.arc(x,y-h,R,0,TAU);
    glowStroke(c,Math.max(1.5,3.5*k*2));ctx.globalCompositeOperation='source-over';
    if(p.hp&&p.kind==='rock'&&k>0.25){ctx.fillStyle=c;ctx.fillRect(x-R,y-h+R+4,2*R*(p.hp/p.maxhp),3)}}
}
function drawBoss(){
  const b=G.boss;if(!b)return;const [x,y,k]=P(b.x,b.z);const S=780*k*b.size;const W=WORLDS[G.w-1];
  const t=G.t;const fl=b.flash>0&&Math.floor(t*24)%3===0;const col=fl?'#ffffff':W.col2,c2=fl?'#ffffff':W.col;
  const dying=b.dead;if(dying&&Math.floor(t*20)%2)return;
  ctx.save();ctx.translate(x,y-S*0.32);{const bg=ctx.createRadialGradient(0,0,S*0.05,0,0,S*0.55);bg.addColorStop(0,'rgba(3,1,10,0.92)');bg.addColorStop(0.7,'rgba(3,1,10,0.7)');bg.addColorStop(1,'rgba(3,1,10,0)');ctx.fillStyle=bg;ctx.beginPath();ctx.ellipse(0,0,S*0.6,S*0.42,0,0,TAU);ctx.fill()}ctx.globalCompositeOperation='lighter';const lw=Math.max(2,S*0.012);
  if(b.type==='hex'){ // invader mothership: original pixel-crab silhouette under a saucer hull
    const pat=['00100000100','00010001000','00111111100','01101110110','11111111111','10111111101','10100000101','00011011000'];
    const alt=['00100000100','10010001001','10111111101','11101110111','11111111111','01111111110','00100000100','01000000010'];
    const P2=Math.floor(t*2)%2?alt:pat;const u=S/16;
    ctx.beginPath();ctx.ellipse(0,-u*5.2,u*7.5,u*1.6,0,0,TAU);glowStroke(c2,lw);ctx.beginPath();ctx.ellipse(0,-u*6.3,u*3,u*1.6,0,Math.PI,0);glowStroke(c2,lw);
    for(let i=0;i<9;i++){const a=t*3+i/9*TAU;ctx.fillStyle=W.col2;ctx.globalAlpha=0.5+0.5*Math.sin(a);ctx.fillRect(Math.cos(i/9*TAU)*u*6.5-2,-u*5.2+Math.sin(i/9*TAU)*u*1.2-2,4,4)}ctx.globalAlpha=1;
    ctx.beginPath();for(let r=0;r<8;r++)for(let c=0;c<11;c++)if(P2[r][c]==='1')ctx.rect((c-5.5)*u,(r-3.5)*u,u*0.86,u*0.86);glowStroke(col,lw*0.8);
    ctx.fillStyle='#ff2b5a';ctx.fillRect(-2.6*u,-0.5*u,u*0.86,u*0.86);ctx.fillRect(1.6*u,-0.5*u,u*0.86,u*0.86);
  }else if(b.type==='saucer'){const u=S/16;
    ctx.beginPath();ctx.ellipse(0,0,u*8,u*2.2,0,0,TAU);glowStroke(col,lw);ctx.beginPath();ctx.ellipse(0,-u*1.2,u*3.6,u*3.2,0,Math.PI,0);glowStroke(c2,lw);
    ctx.beginPath();ctx.ellipse(0,u*0.8,u*5,u*1,0,0,Math.PI);glowStroke(col,lw*0.7);
    for(let i=0;i<10;i++){const a=t*2+i/10*TAU;ctx.fillStyle=i%2?W.col:W.col2;ctx.fillRect(Math.cos(a)*u*6.5-3,Math.sin(a)*u*1.4-3,6,6)}
    for(let i=0;i<5;i++){const a=t*0.8+i/5*TAU;const rx=Math.cos(a)*u*10,ry=Math.sin(a)*u*3-u;ctx.beginPath();for(let j=0;j<7;j++){const aa=j/7*TAU+t,q=u*(0.9+0.3*Math.sin(j*3+i));ctx.lineTo(rx+Math.cos(aa)*q,ry+Math.sin(aa)*q)}ctx.closePath();glowStroke('#ffa63d',lw*0.7)}
    ctx.beginPath();ctx.arc(0,-u*2.2,u*0.9,0,TAU);glowStroke('#ff2b5a',lw)}
  else if(b.type==='flipper'){const u=S/16;
    ctx.beginPath();ctx.moveTo(-u*4,u*3);ctx.lineTo(-u*5,-u*4);ctx.lineTo(u*5,-u*4);ctx.lineTo(u*4,u*3);ctx.closePath();glowStroke(col,lw);
    ctx.beginPath();ctx.rect(-u*3,-u*3,u*6,u*2.4);glowStroke(c2,lw*0.8);ntext('TILT',0,-u*1.8,u*1.6,'#ffe23d');
    for(const s of[-1,1]){ctx.beginPath();ctx.arc(s*u*6.2,-u*4,u*1.6,0,TAU);glowStroke('#ffe23d',lw);ctx.beginPath();ctx.arc(s*u*6.2,-u*4,u*0.7,0,TAU);glowStroke(col,lw*0.7);
      const swing=Math.sin(t*3+s)*0.25;ctx.save();ctx.translate(s*u*4.5,u*2.5);ctx.rotate(s*(0.5+swing));ctx.beginPath();ctx.moveTo(0,-u*0.8);ctx.lineTo(s*u*6,-u*0.3);ctx.lineTo(s*u*6,u*0.3);ctx.lineTo(0,u*0.8);ctx.closePath();glowStroke(c2,lw);ctx.restore()}
    ctx.beginPath();ctx.arc(-u*1.4,u*0.7,u*0.6,0,TAU);ctx.arc(u*1.4,u*0.7,u*0.6,0,TAU);glowStroke('#ff2b5a',lw)}
  else if(b.type==='prime'){const u=S/16;const pc=['#ff2b5a','#b04dff','#ffe23d'][b.phase-1];const cc=fl?'#fff':pc;
    for(let r=0;r<3;r++){const n=[3,6,8][r],R=u*(3+r*2.4),rot=t*(r%2?-0.6:0.8)*(1+b.phase*0.3);ctx.beginPath();for(let j=0;j<=n;j++){const a=rot+j/n*TAU;ctx.lineTo(Math.cos(a)*R,Math.sin(a)*R*0.8)}glowStroke(r===1?W.col2:cc,lw)}
    ctx.beginPath();ctx.arc(0,0,u*1.6,0,TAU);glowStroke(cc,lw*1.4);ctx.beginPath();ctx.arc(Math.sin(t)*u*0.5,0,u*0.6,0,TAU);ctx.fillStyle=cc;ctx.fill();
    if(b.armor===0){ctx.beginPath();ctx.arc(0,0,u*9,0,TAU);glowStroke('#19f0ff',lw,0.6)}}
  ctx.restore();ctx.globalCompositeOperation='source-over';
}
function drawWorm(){const b=G.boss;if(!b||b.type!=='worm')return;const W=WORLDS[G.w-1];if(b.dead&&Math.floor(G.t*20)%2)return;
  ctx.globalCompositeOperation='lighter';
  for(let i=b.segs.length-1;i>=0;i--){const s=b.segs[i];const [x,y,k]=P(s.x,s.z);const S=900*k*b.size,r=S*(i===0?0.15:0.115-i*0.003);const yy=y-S*0.25;
    const c=b.flash>0&&Math.floor(G.t*24)%3===0?'#fff':(i===0?W.col2:W.col);ctx.beginPath();for(let j=0;j<=6;j++){const a=j/6*TAU+G.t*(i%2?1:-1);ctx.lineTo(x+Math.cos(a)*r,yy+Math.sin(a)*r)}glowStroke(c,Math.max(2,S*0.01));
    if(i===0){ctx.beginPath();ctx.moveTo(x-r*0.9,yy+r*0.6);ctx.lineTo(x-r*1.5,yy+r*1.6);ctx.moveTo(x+r*0.9,yy+r*0.6);ctx.lineTo(x+r*1.5,yy+r*1.6);glowStroke(c,Math.max(2,S*0.01));ctx.fillStyle='#ff2b5a';ctx.fillRect(x-r*0.45,yy-r*0.2,r*0.25,r*0.25);ctx.fillRect(x+r*0.2,yy-r*0.2,r*0.25,r*0.25)}}
  ctx.globalCompositeOperation='source-over'}
function drawParticles(){ctx.globalCompositeOperation='lighter';for(const p of G.parts){const [x,y,k]=P(p.x,p.z);const a=1-p.t/p.life;ctx.globalAlpha=a;ctx.fillStyle=p.col;const s=Math.max(1.5,7*k);ctx.fillRect(x-s/2,y-p.y*k*3-s/2-20*k,s,s)}ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  for(const t of G.texts){const [x,y,k]=P(t.x,t.z);const a=1-Math.max(0,t.t-0.6)/0.5;ctx.globalAlpha=clamp(a,0,1);ntext(t.s,x,y-90*k-t.t*60,Math.max(16,30*t.size*Math.max(0.6,k*1.6)),'#ffffff','center',t.col);ctx.globalAlpha=1}}
function drawHUD(){
  const W=WORLDS[G.w-1];const top=Math.max(8,(window.visualViewport?0:0))+10;
  // pause button
  ctx.fillStyle='rgba(5,10,30,.7)';rr(PW-58,top,46,46,10);ctx.fill();ctx.strokeStyle=W.col;ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#fff';ctx.fillRect(PW-43,top+13,6,20);ctx.fillRect(PW-31,top+13,6,20);
  if(G.boss&&G.boss.on||G.phase==='bossdie'){const b=G.boss;const p=clamp(b.hp/b.maxhp,0,1);
    ntext(b.name,20,top+12,20,'#ffffff','left','#ff2b5a');ctx.fillStyle='rgba(0,0,0,.6)';rr(20,top+26,PW-100,16,8);ctx.fill();
    const gr=ctx.createLinearGradient(20,0,PW-80,0);gr.addColorStop(0,'#ff2b5a');gr.addColorStop(1,'#ff3df0');ctx.fillStyle=gr;rr(20,top+26,Math.max(16,(PW-100)*p),16,8);ctx.fill();
    ntext(Math.ceil(p*100)+'%',20+(PW-100)/2,top+34,13,'#fff')}
  else{ntext(G.w+'-'+G.l+'  '+W.lv[G.l-1],20,top+12,19,'#ffffff','left',W.col);
    const p=clamp(G.dist/G.L,0,1);ctx.fillStyle='rgba(0,0,0,.6)';rr(20,top+28,PW-120,10,5);ctx.fill();ctx.fillStyle=W.col;rr(20,top+28,Math.max(10,(PW-120)*p),10,5);ctx.fill();
    ntext('☠',PW-92,top+33,18,'#ff2b5a')}
  ntext('◆ '+G.picked,20,top+62,18,'#ffd23c','left','#ff9a1f');
  // weapon chip
  const wp=weapon();ctx.fillStyle='rgba(5,10,30,.72)';rr(14,PH-58,150,40,12);ctx.fill();ctx.strokeStyle=wp.glow||wp.col;ctx.lineWidth=2;ctx.stroke();
  ctx.drawImage(SPR.bolt[G.tier],18,PH-60,44,44);ntext(wp.name,100,PH-38,17,'#fff','center',wp.glow||wp.col);
  if(G.shields>0)ntext('🛡 '+G.shields,PW-60,PH-38,18,'#19f0ff');
  if(G.hint&&G.hintT>0){const a=clamp(G.hintT,0,1);ctx.globalAlpha=a;const lines=G.hint.split('\n');ctx.fillStyle='rgba(4,2,18,.82)';rr(30,PH*0.24,PW-60,30+lines.length*30,14);ctx.fill();ctx.strokeStyle='#ffd23c';ctx.lineWidth=2;ctx.stroke();
    lines.forEach((s,i)=>ntext(s,PW/2,PH*0.24+30+i*30,i===0?22:17,i===0?'#ffffff':'#ffe9a8','center',i===0?'#ff9a1f':'#000'));ctx.globalAlpha=1}
  if(G.phase==='bossin'&&G.boss&&!G.boss.on){const a=0.5+0.5*Math.sin(G.t*10);ctx.globalAlpha=a;ntext('WARNING',PW/2,PH*0.42,56,'#ffffff','center','#ff2b5a');ctx.globalAlpha=1;ntext(G.boss.name,PW/2,PH*0.42+52,28,'#ffffff','center','#ff2b5a')}
}
function drawSide(){
  if(SIDE<170)return;const W=G?WORLDS[G.w-1]:WORLDS[0];
  const lx=-SIDE+24,rx=PW+24,wd=SIDE-48;
  ctx.globalCompositeOperation='lighter';line(0,0,0,PH);glowStroke(W.col,2,0.6);line(PW,0,PW,PH);glowStroke(W.col,2,0.6);ctx.globalCompositeOperation='source-over';
  ntext('NEON',lx+wd/2,70,Math.min(56,wd*0.22),'#ffffff','center','#19f0ff');ntext('VECTOR SQUAD',lx+wd/2,118,Math.min(34,wd*0.12),'#ffffff','center','#ff3df0');
  if(G){const wp=weapon();ntext('WEAPON',lx+wd/2,200,16,'#8fb6ff');ntext(wp.name,lx+wd/2,228,26,'#fff','center',wp.glow||wp.col);
    ntext('SQUAD '+fmt(G.sq.n),lx+wd/2,280,24,'#fff','center','#19f0ff');ntext('BEST THIS LEVEL '+fmt(G.sq.peak),lx+wd/2,310,14,'#8fb6ff');
    if(run&&run.picked.length){ntext('RUN CARDS',lx+wd/2,370,16,'#8fb6ff');const ids=run.picked.slice(-10);ids.forEach((id,i)=>{const c=CARDS.find(c=>c.id===id);ntext(c.ic+' '+c.name,lx+wd/2,400+i*26,15,'#e8d8ff','center','#b04dff')})}}
  ntext('CONTROLS',rx+wd/2,200,16,'#8fb6ff');
  ['Mouse drag / touch drag: steer','A D or ← →: steer','Esc or P: pause','Squad fires automatically'].forEach((s,i)=>ntext(s,rx+wd/2,232+i*28,Math.min(16,wd*0.075),'#cfe8ff'));
  ntext('Made by Retrogamingdad',rx+wd/2,PH-60,Math.min(20,wd*0.09),'#ffd23c','center','#ff9a1f');ntext('v'+VERSION,rx+wd/2,PH-34,13,'#7f9fca');
}
function render(){
  ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle='#05020f';ctx.fillRect(0,0,CW,CH);
  let sx=0,sy=0;if(G&&G.shake>0&&!(save.set.vib===false&&false)){sx=(Math.random()-0.5)*G.shake;sy=(Math.random()-0.5)*G.shake}
  ctx.setTransform(DPR*PS,0,0,DPR*PS,DPR*(OX+sx*PS),DPR*(OY+sy*PS));
  ctx.save();ctx.beginPath();ctx.rect(-SIDE-2,0,PW+SIDE*2+4,PH);ctx.clip();
  if(!G){drawBG(menuWorld);drawAttract();ctx.restore();return}
  drawBG(G.w);
  ctx.save();ctx.beginPath();ctx.rect(0,0,PW,PH);ctx.clip();
  drawTrack();drawZones();
  for(const wl of G.walls)drawWall(wl);
  const list=G.ents.slice().sort((a,b)=>b.z-a.z);
  if(G.boss){drawBoss();drawWorm()}
  drawProj();
  for(const e of list){switch(e.k){case 'gate':drawGate(e);break;case 'mob':drawMob(e);break;
    case 'block':drawBox(e,'#ffa63d',String(Math.ceil(e.hp)));break;
    case 'cage':drawBox(e,'#3dff8a','+'+Math.round(e.reward*G.st.cage),Math.ceil(e.hp)+'');break;
    case 'crate':drawBox(e,(WEAPONS[Math.min(5,G.tier+1)]).col,G.tier<5?WEAPONS[G.tier+1].name:'POWER',Math.ceil(e.hp)+'');break;
    case 'coin':{const rz=e.z-G.dist;if(rz>60||rz<-1)break;const [x,y,k]=P(e.x,rz);const s=60*k*(0.8+0.2*Math.sin(G.t*6+e.z));ctx.drawImage(SPR.coin,x-s/2,y-s-14*k,s,s);break}
    case 'laser':drawLaser(e);break}}
  drawBullets();drawSquad();drawParticles();
  if(G.flash>0){ctx.globalAlpha=Math.min(0.5,G.flash);ctx.fillStyle=G.flashCol;ctx.fillRect(0,0,PW,PH);ctx.globalAlpha=1}
  if(!(TOOL&&window.NVS_NOHUD))drawHUD();ctx.restore();if(!(TOOL&&(window.NVS_NOHUD||window.NVS_NOSIDE)))drawSide();ctx.restore();
}
/* title-screen attract mode: a demo squad running the grid */
let menuWorld=1,attractT=0;
function drawAttract(){attractT+=1/60;const W=WORLDS[menuWorld-1];
  const fake={w:menuWorld,dist:attractT*8};const sv=G;G=Object.assign({walls:[]},fake);drawTrack();G=sv;
  const n=36;for(let i=0;i<n;i++){const a=i*2.39996,r=60*Math.sqrt((i+0.5)/n);const [x,y,k]=P(Math.sin(attractT*0.7)*0.4,0);ctx.drawImage(SPR.sol,x+Math.cos(a)*r-22,y+Math.sin(a)*r*0.42-44+Math.sin(attractT*14+i)*2,44,44)}
  ctx.globalCompositeOperation='lighter';for(let i=0;i<8;i++){const z=((attractT*40+i*7)%55);const [x,y,k]=P(Math.sin(attractT*0.7)*0.4+(i%3-1)*0.1,z);const s=64*k*1.3;ctx.drawImage(SPR.bolt[0],x-s/2,y-s/2-30*k,s,s)}ctx.globalCompositeOperation='source-over'}

/* ---------- UI screens (DOM) ---------- */
const $=id=>document.getElementById(id);
const SCR=['s-title','s-map','s-shop','s-daily','s-settings','s-how','s-pause','s-cards','s-result','s-revive','s-bossask','s-confirm'];
let curScr=null,backTo='s-title',mapWorld=1;
function show(id){for(const s of SCR)$(s).classList.toggle('on',s===id);curScr=id}
function hideAll(){for(const s of SCR)$(s).classList.remove('on');curScr=null}
function btn(label,cls,fn,sub){const b=document.createElement('button');b.className='btn '+(cls||'');b.innerHTML=label+(sub?'<small>'+sub+'</small>':'');b.onclick=e=>{e.stopPropagation();Snd.resume();Snd.sfx('click');fn()};return b}
function panel(id,html){const s=$(id);s.innerHTML='';const p=document.createElement('div');p.className='panel';p.innerHTML=html||'';s.appendChild(p);return p}
function toast(msg,ms){const t=$('toast');t.textContent=msg;t.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.display='none',ms||1800)}
function resumeMusic(){if(!G&&!TOOL)Snd.play('title');else if(G&&!TOOL)Snd.play(G.boss?(G.w===5&&G.boss.tier===4?'final':'boss'):WORLDS[G.w-1].music)}
function dailyReady(){return save.daily.last!==dayNum()}
function goTitle(){G=null;paused=false;show('s-title');buildTitle();if(!TOOL)Snd.play('title')}
function buildTitle(){
  const p=panel('s-title',`<h1>NEON<br><span class="m">VECTOR</span> SQUAD</h1><div class="sub">GATE RUNNER • SHOOTER</div><p class="coins">◆ ${fmt(save.coins)} coins</p>`);
  p.appendChild(btn('▶ PLAY','',()=>{show('s-map');buildMap()},'World '+lvFromIndex(save.prog).w+' • Level '+lvFromIndex(save.prog).l));
  const r=document.createElement('div');r.className='row';
  r.appendChild(btn('⬆ UPGRADES','pink',()=>{backTo='s-title';show('s-shop');buildShop()}));
  r.appendChild(btn((dailyReady()?'🎁 ':'')+'DAILY','gold',()=>{show('s-daily');buildDaily()},dailyReady()?'Ready!':'Come back tomorrow'));
  p.appendChild(r);const r2=document.createElement('div');r2.className='row';
  r2.appendChild(btn('⚙ SETTINGS','',()=>{backTo='s-title';show('s-settings');buildSettings()}));
  r2.appendChild(btn('? HOW TO PLAY','',()=>{backTo='s-title';show('s-how');buildHow()}));p.appendChild(r2);
  p.insertAdjacentHTML('beforeend',`<div class="credit">Made by Retrogamingdad</div><div class="tiny">v${VERSION} • Retro Gaming Dad</div>`);
}
function buildMap(){
  const W=WORLDS[mapWorld-1];
  const p=panel('s-map',`<h2>SELECT LEVEL</h2><p class="coins">◆ ${fmt(save.coins)}</p>`);
  const tabs=document.createElement('div');tabs.className='wtabs';
  WORLDS.forEach((w,i)=>{const lock=save.prog<lvIndex(i+1,1);const t=document.createElement('div');t.className='wtab'+(mapWorld===i+1?' on':'')+(lock?' lock':'');t.textContent=(lock?'🔒 ':'')+(i+1);t.style.borderColor=mapWorld===i+1?w.col:'';
    t.onclick=()=>{if(lock){toast('Beat '+WORLDS[i-1].boss+' to unlock');return}Snd.sfx('click');mapWorld=i+1;menuWorld=mapWorld;buildMap()};tabs.appendChild(t)});
  p.appendChild(tabs);
  p.insertAdjacentHTML('beforeend',`<div style="font:bold 22px Arial;color:#fff;text-shadow:0 0 10px ${W.col}">WORLD ${mapWorld}: ${W.name}</div><p style="font-size:13px">${W.blurb}</p>`);
  const g=document.createElement('div');g.className='lvls';
  for(let l=1;l<=5;l++){const idx=lvIndex(mapWorld,l),lock=idx>save.prog,st=save.stars[idx]||0;const d=document.createElement('div');d.className='lvl'+(l===5?' boss':'')+(lock?' lock':'');
    d.innerHTML=(lock?'🔒':(l===5?'☠':l))+'<small>'+(st?'★'.repeat(st)+'☆'.repeat(3-st):(lock?'':'NEW'))+'</small>';
    d.onclick=()=>{if(lock){toast('Clear the level before it first');return}Snd.resume();Snd.sfx('click');run=newRun();begin(idx)};g.appendChild(d)}
  p.appendChild(g);
  p.insertAdjacentHTML('beforeend',`<p style="font-size:12px;color:#9cc4ff">Each level ends in a boss. Clear levels in a row to stack upgrade cards (they last until the world boss falls).<br>Level 5 is the world boss: <b style="color:#ff6b8a">${W.boss}</b></p>`);
  const r=document.createElement('div');r.className='row';r.appendChild(btn('⬆ UPGRADES','pink',()=>{backTo='s-map';show('s-shop');buildShop()}));r.appendChild(btn('◀ BACK','',goTitle));p.appendChild(r);
}
function buildShop(){
  const p=panel('s-shop',`<h2>UPGRADES</h2><p class="coins">◆ ${fmt(save.coins)} coins</p><p style="font-size:12px">Permanent. Earn coins by clearing levels.</p>`);
  for(const k in SHOP){const s=SHOP[k],lv=save.up[k],max=s.cost.length,cost=s.cost[lv];
    const d=document.createElement('div');d.className='shopi';
    d.innerHTML=`<div style="font-size:26px">${s.ic}</div><div class="t"><b>${s.name}</b><div><small>${s.desc}</small></div><div class="pips">${'■'.repeat(lv)}${'□'.repeat(max-lv)}</div></div>`;
    const b=btn(lv>=max?'MAX':'◆ '+fmt(cost),lv>=max||save.coins<cost?'dim gold':'gold',()=>{if(lv>=max)return;if(save.coins<cost){toast('Need '+(cost-save.coins)+' more coins');return}
      save.coins-=cost;save.up[k]++;writeSave();Snd.sfx('buy');buildShop()});d.appendChild(b);p.appendChild(d)}
  p.appendChild(btn('◀ BACK','',()=>{show(backTo);if(backTo==='s-map')buildMap();else buildTitle()}));
}
function buildDaily(){
  const today=dayNum(),ready=dailyReady();let streak=save.daily.streak;if(save.daily.last<today-1)streak=0;
  const p=panel('s-daily',`<h2 class="gold">DAILY REWARD</h2><p>Come back every day. Day 7 pays the most.</p>`);
  const g=document.createElement('div');g.className='daily';
  for(let i=0;i<7;i++){const got=i<streak%7||(streak>0&&streak%7===0&&!ready),cur=ready&&i===streak%7;const d=document.createElement('div');d.className='dd'+(got&&!cur?' got':'')+(cur?' today':'');d.innerHTML='DAY '+(i+1)+'<b>◆'+DAILY[i]+'</b>';g.appendChild(d)}
  p.appendChild(g);
  if(ready){const amt=DAILY[streak%7];
    const claim=x=>{save.daily.streak=streak+1;save.daily.last=today;save.coins+=amt*x;writeSave();Snd.sfx('win');toast('+'+amt*x+' coins!');buildDaily()};
    p.appendChild(btn('CLAIM ◆ '+amt,'gold',()=>claim(1)));
    p.appendChild(btn('📺 CLAIM x2 ◆ '+amt*2,'green',()=>{RunAds.showRewarded('daily_double','Double Daily Reward').then(ok=>{if(ok)claim(2);else{toast('Ad not available - claimed x1');claim(1)}})},'Watch a short ad'));}
  else p.insertAdjacentHTML('beforeend','<p class="coins">Claimed today ✓ Streak: '+save.daily.streak+' days</p>');
  p.appendChild(btn('◀ BACK','',goTitle));
}
function buildSettings(){
  const p=panel('s-settings','<h2>SETTINGS</h2>');
  const tog=(k,label)=>{const d=document.createElement('div');d.className='tog';const on=save.set[k];d.innerHTML=label+'<span class="v'+(on?'':' off')+'">'+(on?'ON':'OFF')+'</span>';
    d.onclick=()=>{save.set[k]=!save.set[k];writeSave();Snd.resume();if(k==='music')Snd.setMusic(save.set.music);if(k==='sfx')Snd.setSfx(save.set.sfx);if(k==='vib'&&save.set.vib)vib(40);Snd.sfx('click');buildSettings()};p.appendChild(d)};
  tog('music','🎵 Music');tog('sfx','🔊 Sound effects');tog('vib','📳 Vibration');
  p.appendChild(btn('↺ REPLAY TUTORIAL TIPS','',()=>{save.tut.seen={};writeSave();toast('Tips will show again')}));
  p.appendChild(btn('⚠ RESET PROGRESS','pink',()=>confirmBox('Erase all coins, upgrades and level progress?',()=>{const keep=save.set;save=defSave();save.set=keep;writeSave();toast('Progress reset');goTitle()},'s-settings')));
  p.appendChild(btn('◀ BACK','',()=>{show(backTo);if(backTo==='s-title')buildTitle();if(backTo==='s-pause')buildPause()}));
}
function confirmBox(msg,yes,ret){const p=panel('s-confirm','<h2 class="red">ARE YOU SURE?</h2><p>'+msg+'</p>');const r=document.createElement('div');r.className='row';
  r.appendChild(btn('YES','pink',yes));r.appendChild(btn('NO','',()=>{show(ret);if(ret==='s-settings')buildSettings()}));p.appendChild(r);show('s-confirm')}
function buildHow(){
  const p=panel('s-how',`<h2>HOW TO PLAY</h2><ul class="howto">
  <li><b>Drag</b> left/right (finger or mouse) to steer. Keys: A/D or arrows. Your squad <b>fires automatically</b>.</li>
  <li><b style="color:#7ff0ff">Shoot gates</b> to raise their number. <b style="color:#ff6b8a">Red gates</b> climb toward zero and <b>flip blue</b> if you shoot them enough.</li>
  <li>Steer through the gate you want. <b>+</b> adds soldiers, <b>x</b> multiplies, red takes them away.</li>
  <li><b style="color:#3dff8a">Cages</b>: shoot them open to free soldiers. <b style="color:#ff3df0">Weapon crates</b>: shoot them to evolve your bolts: Pistol → Spread → Rapid → Laser → Homing → Railgun.</li>
  <li><b>Split lanes</b>: SAFE is calm, GREEDY has more danger and bigger rewards.</li>
  <li>Every level ends in a <b style="color:#ff6b8a">boss</b>. Slide out of <b>red zones</b> and dodge shots. Rocks and mines can be shot down.</li>
  <li>After each win pick <b>1 of 3 upgrade cards</b> for this run. Spend coins on permanent upgrades.</li></ul>`);
  p.appendChild(btn('◀ BACK','',()=>{show(backTo);if(backTo==='s-title')buildTitle();if(backTo==='s-pause')buildPause()}));
}
function buildPause(){
  const p=panel('s-pause',`<h2>PAUSED</h2><p>${G?('World '+G.w+'-'+G.l+' • '+WORLDS[G.w-1].lv[G.l-1]):''}</p>`);
  p.appendChild(btn('▶ RESUME','green',()=>setPause(false)));
  p.appendChild(btn('↺ RESTART LEVEL','',()=>{const idx=G.idx;begin(idx)},'Keeps this run\'s cards'));
  p.appendChild(btn('⚙ SETTINGS','',()=>{backTo='s-pause';show('s-settings');buildSettings()}));
  p.appendChild(btn('? HOW TO PLAY','',()=>{backTo='s-pause';show('s-how');buildHow()}));
  p.appendChild(btn('✕ QUIT TO MAP','pink',()=>{G=null;paused=false;run=null;show('s-map');buildMap();Snd.play('title')}));
  p.insertAdjacentHTML('beforeend','<div class="credit">Made by Retrogamingdad</div>');
}
function setPause(v){if(TOOL||!G||G.phase==='won'||G.phase==='lost')return;paused=v;if(v){show('s-pause');buildPause()}else{hideAll();last=performance.now()}}
function begin(idx){hideAll();paused=false;startLevel(idx);mapWorld=G.w;menuWorld=G.w}
/* v1.0.3: the SQUAD x2 offer only counts a deliberate tap on its visible button.
   A finger that was already steering when the offer popped up, and is then lifted over the
   button, used to 'click' it and start the ad (squad doubled without choosing it). */
let bossOfferShownAt=0,bossOfferPress=null;
function bossOfferVisible(b){const sc=$('s-bossask');if(!sc.classList.contains('on')||curScr!=='s-bossask')return false;
  if(!b||!b.isConnected)return false;const cs=getComputedStyle(sc);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity<0.1)return false;
  const r=b.getBoundingClientRect();if(r.width<4||r.height<4)return false;
  const top=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !!top&&(top===b||b.contains(top))}
function bossOfferAcceptOk(b){const p=bossOfferPress;bossOfferPress=null;
  if(!bossOfferVisible(b))return false;
  if(performance.now()-bossOfferShownAt<450)return false;          /* ignore taps meant for steering */
  if(!p||p.btn!==b||p.t<bossOfferShownAt)return false;             /* press must start on the button after it appeared */
  return true}
document.addEventListener('pointerdown',e=>{bossOfferPress=null;const sc=$('s-bossask');if(!sc.classList.contains('on'))return;
  const b=e.target&&e.target.closest?e.target.closest('#s-bossask button'):null;if(b)bossOfferPress={btn:b,t:performance.now()}},true);
document.addEventListener('pointercancel',()=>{bossOfferPress=null},true);
function askBoss(){
  if(TOOL){return}
  const b=WORLDS[G.w-1],tier=G.l===5?4:G.l-1,name=tier===4?b.boss:b.minis[tier];
  RunAds.rewardedAvailable().then(av=>{if(!av||!G||G.sq.n<=0)return;
    paused=true;bossOfferShownAt=performance.now();bossOfferPress=null;const p=panel('s-bossask',`<div style="background:rgba(4,1,14,.86);border:2px solid #ff2b5a;border-radius:16px;padding:14px;box-shadow:0 0 20px rgba(255,43,90,.6)"><h2 class="red">BOSS AHEAD</h2><p style="font:bold 20px Arial;color:#fff">${name}</p><p>Your squad: <b>${G.sq.n}</b></p></div>`);
    const box=p.firstChild;let left=8;const go=()=>{clearInterval(tm);hideAll();paused=false;last=performance.now()};
    const x2b=btn('📺 SQUAD x2','green',()=>{if(!bossOfferAcceptOk(x2b))return;clearInterval(tm);RunAds.showRewarded('boss_squad_x2','Squad x2 Before Boss').then(ok=>{if(ok&&G){const n=G.sq.n;setSquad(Math.min(9999,n*2));G.x2=true;addText(G.sq.x,1.5,'SQUAD x2!','#3dff8a',1.6);Snd.sfx('good');burst(G.sq.x,0.5,'#3dff8a',30,1.6)}go()})},'Watch a short ad: '+G.sq.n+' → '+G.sq.n*2);box.appendChild(x2b);
    const fb=btn('⚔ FIGHT! ('+left+')','pink',go);box.appendChild(fb);
    const tm=setInterval(()=>{left--;fb.firstChild.textContent='⚔ FIGHT! ('+left+')';if(left<=0)go()},1000);
    show('s-bossask')})
}
function levelReward(win){
  const st=G.st;const base=Math.round((22+G.d*7)*(G.l===5?1.6:1));
  const surv=win?Math.round(Math.sqrt(G.sq.n)*3):0;const coins=G.picked*(1+Math.floor(G.d/5));
  const prog=clamp(G.dist/G.L,0,1),bd=G.boss?1-clamp(G.boss.hp/G.boss.maxhp,0,1):0;const lb=Math.round(base*(0.35*prog+0.45*bd));const raw=win?base+surv+coins:lb+coins;
  return{base:win?base:lb,surv,coins,total:Math.round(raw*st.coin)}}
function levelWon(){
  if(G.phase==='won')return;G.phase='won';const idx=G.idx;
  const rw=levelReward(true);save.coins+=rw.total;const first=save.prog<=idx;
  if(idx<25)save.prog=Math.max(save.prog,idx+1);else save.beaten=true;
  const stars=1+(G.sq.n>=G.sq.peak*0.35?1:0)+(G.sq.n>=G.sq.peak*0.65?1:0);save.stars[idx]=Math.max(save.stars[idx]||0,stars);
  save.stats.wins++;save.stats.best=Math.max(save.stats.best,G.sq.peak);writeSave();if(run)run.levels++;
  G.result={win:true,rw,stars,first};track('level_clear',{level:idx,squad:G.sq.n,stars});
  Snd.sfx('win');if(!TOOL)Snd.play('win');if(!TOOL)showResult();
}
function levelLost(){
  if(!G.revived&&!TOOL){G.phase='lost';G.prevPhase=G.boss?'boss':'run';showRevive();return}
  finalLose()}
function finalLose(){G.phase='lost';const rw=levelReward(false);save.coins+=rw.total;writeSave();G.result={win:false,rw};track('level_fail',{level:G.idx,dist:Math.round(G.dist)});Snd.sfx('defeat');if(!TOOL){Snd.stop();showResult()}}
function showRevive(){
  Snd.sfx('defeat');Snd.stop();
  const p=panel('s-revive',`<h2 class="red">SQUAD DOWN!</h2><p>Revive with half of your best squad (${Math.max(8,Math.ceil(G.sq.peak*0.5))} soldiers)?</p>`);
  let left=9;let done=false;const fin=()=>{done=true;clearInterval(tm)};
  p.appendChild(btn('📺 REVIVE','green',()=>{fin();RunAds.showRewarded('revive','Revive Squad').then(ok=>{if(ok&&G){G.revived=true;setSquad(Math.max(8,Math.ceil(G.sq.peak*0.5)));G.sq.inv=2.5;G.proj=[];G.zones=[];
      G.ents=G.ents.filter(e=>!(e.k==='mob'&&e.z-G.dist<10));G.phase=G.prevPhase;if(G.phase==='boss'&&!G.boss)G.phase='run';hideAll();paused=false;last=performance.now();Snd.sfx('good');resumeMusic()}else{toast('Ad not available');finalLose()}})},'Watch a short ad'));
  const nb=btn('NO THANKS ('+left+')','',()=>{fin();finalLose()});p.appendChild(nb);
  const tm=setInterval(()=>{if(done)return;left--;nb.firstChild.textContent='NO THANKS ('+left+')';if(left<=0){fin();finalLose()}},1000);
  show('s-revive')}
function showResult(){
  const r=G.result,rw=r.rw,W=WORLDS[G.w-1];let doubled=false;
  const final=r.win&&G.idx===25;
  const p=panel('s-result',r.win?`<h2 class="gold">${final?'VECTOR PRIME DEFEATED!':G.l===5?'WORLD CLEAR!':'LEVEL CLEAR!'}</h2><div style="font-size:34px;color:#ffd23c;text-shadow:0 0 10px #ff9a1f">${'★'.repeat(r.stars)}${'☆'.repeat(3-r.stars)}</div>`:`<h2 class="red">SQUAD LOST</h2><p>${G.boss?(G.boss.name+' had '+Math.ceil(G.boss.hp/G.boss.maxhp*100)+'% left'):'Reached '+Math.round(clamp(G.dist/G.L,0,1)*100)+'% of the track'}</p>`);
  const rows=r.win?[['Clear bonus',rw.base],['Survivors ('+G.sq.n+')',rw.surv],['Coins picked up',rw.coins]]:[['Distance bonus',rw.base],['Coins picked up',rw.coins]];
  p.insertAdjacentHTML('beforeend','<div style="text-align:left;margin:8px auto;max-width:300px">'+rows.map(x=>`<div style="display:flex;justify-content:space-between"><span>${x[0]}</span><b>+${x[1]}</b></div>`).join('')+`<div style="display:flex;justify-content:space-between;border-top:1px solid #345;margin-top:4px;padding-top:4px"><span>TOTAL</span><b class="coins" id="rtot">◆ ${rw.total}</b></div></div>`);
  if(final)p.insertAdjacentHTML('beforeend','<p style="color:#fff">You beat all 5 worlds. The grid is safe!<br>Replay any level to chase 3 stars.</p><div class="credit">Thanks for playing! Made by Retrogamingdad</div>');
  if(rw.total>0){const xb=btn('📺 COINS x2  (+'+rw.total+')','green',()=>{if(doubled)return;RunAds.showRewarded('coins_x2','Double Coins').then(ok=>{if(ok&&!doubled){doubled=true;save.coins+=rw.total;writeSave();Snd.sfx('buy');$('rtot').textContent='◆ '+rw.total*2+' (x2)';xb.classList.add('dim');xb.firstChild.textContent='COINS DOUBLED!'}})},'Watch a short ad');p.appendChild(xb)}
  if(r.win&&!final){p.appendChild(btn('NEXT ▶','pink',()=>{const next=G.idx+1,wc=G.l===5;const go=()=>{if(wc)run=newRun();showCards(next)};if(wc){RunAds.showInterstitial('world_clear','Between Worlds').then(go)}else go()},G.l===5?'World '+(G.w+1)+': '+WORLDS[G.w].name:'Pick an upgrade card'))}
  if(!r.win)p.appendChild(btn('↺ RETRY','pink',()=>{run=newRun();begin(G.idx)},'Starts a fresh run'));
  p.appendChild(btn('⬆ UPGRADES','gold',()=>{backTo='s-result';show('s-shop');buildShopFromResult()}));
  p.appendChild(btn('MAP','',()=>{const w=G.w;G=null;run=null;mapWorld=w;show('s-map');buildMap();Snd.play('title')}));
  show('s-result')}
function buildShopFromResult(){buildShop();const s=$('s-shop');const b=s.querySelector('.btn:last-child');b.onclick=()=>{Snd.sfx('click');show('s-result')}}
function rollCards(){const pool=CARDS.slice(),out=[];while(out.length<3&&pool.length){let tot=0;for(const c of pool)tot+=c.w;let r=Math.random()*tot;let i=0;for(;i<pool.length;i++){r-=pool[i].w;if(r<=0)break}out.push(pool.splice(Math.min(i,pool.length-1),1)[0])}return out}
function showCards(next){
  const {w,l}=lvFromIndex(next);
  const p=panel('s-cards',`<h2>PICK AN UPGRADE</h2><p>Lasts until the end of this world. Next: ${w}-${l} ${WORLDS[w-1].lv[l-1]}</p>`);
  const c=document.createElement('div');c.className='cards';
  for(const cd of rollCards()){const d=document.createElement('div');d.className='card'+(cd.rare?' rare':'');d.innerHTML=`<div class="ic">${cd.ic}</div><b>${cd.name}</b><span>${cd.desc}</span>${run&&run.cards[cd.id]?'<span style="color:#ffd23c">Have x'+run.cards[cd.id]+'</span>':''}`;
    d.onclick=()=>{Snd.sfx('card');if(!run)run=newRun();run.cards[cd.id]=(run.cards[cd.id]||0)+1;run.picked.push(cd.id);begin(next)};c.appendChild(d)}
  p.appendChild(c);
  if(run&&run.picked.length)p.insertAdjacentHTML('beforeend','<p style="font-size:12px;color:#9cc4ff">Run so far: '+run.picked.map(id=>CARDS.find(c=>c.id===id).ic).join(' ')+'</p>');
  show('s-cards')}

/* ---------- input ---------- */
const input={kx:0,drag:null,keys:{}};
function toLogical(cx,cy){return[(cx-OX)/PS,(cy-OY)/PS]}
cv.addEventListener('pointerdown',e=>{Snd.resume();if(!G||paused||G.phase==='won'||G.phase==='lost')return;
  const [lx,ly]=toLogical(e.clientX,e.clientY);
  if(lx>PW-66&&lx<PW+4&&ly<74){setPause(true);return}
  input.drag={id:e.pointerId,sx:e.clientX,tx:G.sq.tx};try{cv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
cv.addEventListener('pointermove',e=>{const d=input.drag;if(!d||!G||d.id!==e.pointerId)return;G.sq.tx=clamp(d.tx+(e.clientX-d.sx)/(PS*HALFW)*1.2,-1,1);e.preventDefault()});
const endDrag=e=>{if(input.drag&&input.drag.id===e.pointerId)input.drag=null};
cv.addEventListener('pointerup',endDrag);cv.addEventListener('pointercancel',endDrag);
window.addEventListener('keydown',e=>{Snd.resume();input.keys[e.code]=true;
  if(e.code==='Escape'||e.code==='KeyP'){if(G&&!paused)setPause(true);else if(G&&paused&&curScr==='s-pause')setPause(false)}
  updKeys()});
window.addEventListener('keyup',e=>{input.keys[e.code]=false;updKeys()});
function updKeys(){const k=input.keys;input.kx=((k.ArrowRight||k.KeyD)?1:0)-((k.ArrowLeft||k.KeyA)?1:0)}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G&&!paused&&(G.phase==='run'||G.phase==='boss'||G.phase==='bossin'))setPause(true)});
window.addEventListener('blur',()=>{input.keys={};input.kx=0});
/* ---------- loop ---------- */
let last=performance.now(),fpsAcc=0,fpsN=0,fps=60;
function frame(now){const dt=Math.min(0.1,(now-last)/1000);last=now;fpsAcc+=dt;fpsN++;if(fpsAcc>=1){fps=fpsN/fpsAcc;fpsAcc=0;fpsN=0}
  try{update(dt);render()}catch(err){console.error(err)}
  requestAnimationFrame(frame)}
/* ---------- boot ---------- */
resize();buildSprites();
if(!TOOL){goTitle();
  document.addEventListener('pointerdown',function f(){Snd.resume();if(!G)Snd.play('title');document.removeEventListener('pointerdown',f)},{once:true});
  requestAnimationFrame(frame)}
/* read-only status for automated checks (no cheats: it cannot change progress) */
window.__NVS=Object.freeze({get fps(){return fps},get version(){return VERSION},
  state(){return G?{idx:G.idx,phase:G.phase,n:G.sq.n,peak:G.sq.peak,x:G.sq.x,dist:G.dist,L:G.L,tier:G.tier,boss:G.boss?{name:G.boss.name,hp:G.boss.hp,maxhp:G.boss.maxhp,on:G.boss.on}:null,paused,zones:G.zones.length,proj:G.proj.length}:{screen:curScr,paused}},
  get screen(){return curScr},saveData(){return JSON.parse(JSON.stringify(save))}});
if(TOOL)window.__NVS_TOOL={get G(){return G},set run(v){run=v},get run(){return run},startLevel,update,render,genLevel,stats,newRun,WEAPONS,WORLDS,CARDS,MS,gateGood,gateRange,wallAt,laserOn,bossHP,P,get save(){return save},setSave(s){save=s},resize,drawBG,
  Snd,showCards,show,hideAll,begin};


/* ---------- RUN cloud save (RUN appStorage; keys must NOT contain periods) ---------- */
(function(){
const CLOUD={st:'off',timer:0,pending:null,last:null};
function cloudScore(o){try{let s=(o.prog|0)*100+(+o.coins||0)/1000;const st=o.stars||{};for(const k in st)s+=(+st[k]||0);for(const k in (o.up||{}))s+=(o.up[k]|0);return s}catch(e){return 0}}
function cloudBusy(){try{return !!G||!!document.querySelector('#adov.on')}catch(e){return false}}
function cloudRefresh(){try{if(curScr==='s-title')goTitle()}catch(e){}}
function api(){try{const A=window.RundotGameAPI;const host=window.NVSAds;if(!A||!A.appStorage||!host||!host.isRunHost||!host.isRunHost())return null;return A.appStorage}catch(e){return null}}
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
