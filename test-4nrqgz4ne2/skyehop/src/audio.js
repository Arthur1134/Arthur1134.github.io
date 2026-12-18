/* Skye Hop - audio. All sound effects and music are synthesized in code with WebAudio (original, no sample files).
   Final music will later be swapped for tracks from Arthur's own sound packs. Made by Retrogamingdad. */
(function () {
  'use strict';
  var SH = window.SH;
  var A = SH.audio = { ctx: null, muted: false, zone: 0, mode: 'off' };
  var master, musicG, sfxG, comp, noiseBuf, delaySend, rocketNode = null;
  var timer = 0, nextT = 0, step = 0, bar = 0;

  A.init = function () {
    if (A.ctx) { if (A.ctx.state === 'suspended') A.ctx.resume(); return; }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    var c = A.ctx = new AC();
    comp = c.createDynamicsCompressor();
    master = c.createGain(); musicG = c.createGain(); sfxG = c.createGain();
    musicG.connect(master); sfxG.connect(master); master.connect(comp); comp.connect(c.destination);
    // echo bus for sparkle
    var d = c.createDelay(1); d.delayTime.value = 0.3;
    var fb = c.createGain(); fb.gain.value = 0.32;
    var lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400;
    delaySend = c.createGain(); delaySend.gain.value = 0.35;
    delaySend.connect(d); d.connect(lp); lp.connect(fb); fb.connect(d); lp.connect(musicG);
    // noise buffer
    noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate);
    var ch = noiseBuf.getChannelData(0);
    for (var i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
    A.applyVol();
  };
  A.applyVol = function () {
    if (!A.ctx) return;
    var s = SH.store.settings;
    master.gain.value = A.muted ? 0 : 1;
    musicG.gain.value = 0.55 * s.music;
    sfxG.gain.value = 0.9 * s.sfx;
  };
  A.toggleMute = function () { A.muted = !A.muted; A.applyVol(); return A.muted; };

  function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function tone(f, t, d, type, v, dest, o) {
    o = o || {};
    var c = A.ctx, os = c.createOscillator(), g = c.createGain();
    os.type = type; os.frequency.setValueAtTime(f, t);
    if (o.to) os.frequency.exponentialRampToValueAtTime(o.to, t + d);
    if (o.detune) os.detune.value = o.detune;
    var a = o.a || 0.004;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(v, t + a);
    if (o.hold) { g.gain.setValueAtTime(v, t + d - o.rel); g.gain.linearRampToValueAtTime(0.0001, t + d); }
    else g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    os.connect(g);
    var out = g;
    if (o.lp) { var lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = o.lp; g.connect(lp); out = lp; }
    out.connect(dest);
    if (o.send) out.connect(delaySend);
    os.start(t); os.stop(t + d + 0.05);
  }
  function noise(t, d, v, ftype, f0, f1, dest) {
    var c = A.ctx, s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter();
    s.buffer = noiseBuf; f.type = ftype; f.frequency.setValueAtTime(f0, t);
    if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    s.connect(f); f.connect(g); g.connect(dest);
    s.start(t, Math.random() * 0.5); s.stop(t + d + 0.05);
  }

  var last = {};
  A.sfx = function (name, p) {
    if (!A.ctx || A.muted) return;
    p = p || {};
    var c = A.ctx, t = c.currentTime + 0.005, d = sfxG;
    if (last[name] && t - last[name] < 0.035) return; last[name] = t;
    switch (name) {
      case 'flip': tone(520, t, 0.07, 'sine', 0.22, d, { to: 880 }); break;
      case 'bounce': tone(300, t, 0.14, 'sine', 0.32, d, { to: 560 }); noise(t, 0.06, 0.07, 'lowpass', 1800, 400, d); break;
      case 'perfect': var n = Math.min(p.n || 1, 8); var b = 72 + n;
        tone(hz(b), t, 0.28, 'triangle', 0.22, d, { send: 1 }); tone(hz(b + 7), t + 0.07, 0.3, 'triangle', 0.2, d, { send: 1 }); tone(hz(b + 12), t + 0.14, 0.4, 'sine', 0.2, d, { send: 1 }); break;
      case 'spring': tone(180, t, 0.45, 'sine', 0.4, d, { to: 900 }); tone(360, t, 0.4, 'triangle', 0.15, d, { to: 1500 }); break;
      case 'star': var k = Math.min(p.n || 0, 10); tone(hz(84 + k), t, 0.18, 'sine', 0.22, d, { send: 1 }); tone(hz(91 + k), t + 0.05, 0.22, 'sine', 0.18, d, { send: 1 }); break;
      case 'power': [0, 4, 7, 12, 16].forEach(function (s, i) { tone(hz(72 + s), t + i * 0.06, 0.25, 'square', 0.1, d, { lp: 2600, send: 1 }); }); break;
      case 'shield': tone(660, t, 0.4, 'sine', 0.25, d, { to: 1320 }); tone(990, t + 0.05, 0.35, 'triangle', 0.15, d, { send: 1 }); break;
      case 'shieldpop': noise(t, 0.25, 0.25, 'bandpass', 3000, 600, d); tone(800, t, 0.2, 'sine', 0.25, d, { to: 200 }); break;
      case 'rocketgo': noise(t, 0.6, 0.3, 'lowpass', 400, 2400, d); tone(110, t, 0.6, 'sawtooth', 0.2, d, { to: 330, lp: 900 }); break;
      case 'gull': tone(900, t, 0.12, 'sawtooth', 0.14, d, { to: 1500, lp: 3000 }); tone(1500, t + 0.14, 0.18, 'sawtooth', 0.14, d, { to: 700, lp: 3000 }); break;
      case 'warn': tone(880, t, 0.1, 'square', 0.1, d, { lp: 2000 }); tone(880, t + 0.16, 0.1, 'square', 0.1, d, { lp: 2000 }); break;
      case 'smash': noise(t, 0.3, 0.35, 'lowpass', 3000, 200, d); tone(200, t, 0.25, 'square', 0.2, d, { to: 60, lp: 1200 }); break;
      case 'zap': noise(t, 0.22, 0.32, 'highpass', 1800, 5200, d); tone(1400, t, 0.16, 'sawtooth', 0.16, d, { to: 180, lp: 4000 }); tone(90, t + 0.02, 0.28, 'square', 0.16, d, { to: 45, lp: 700 }); [0.05, 0.1, 0.15].forEach(function (o, i) { noise(t + o, 0.05, 0.18, 'bandpass', 4000 - i * 900, 1500, d); }); break;
      case 'crumble': noise(t, 0.35, 0.2, 'bandpass', 900, 200, d); break;
      case 'wall': tone(240, t, 0.06, 'sine', 0.12, d, { to: 330 }); break;
      case 'fall': tone(900, t, 0.9, 'sine', 0.3, d, { to: 90 }); break;
      case 'hit': noise(t, 0.3, 0.3, 'lowpass', 2500, 150, d); tone(300, t, 0.3, 'sawtooth', 0.22, d, { to: 70, lp: 1000 }); break;
      case 'over': [0, -3, -5, -8, -12].forEach(function (s, i) { tone(hz(67 + s), t + 0.25 + i * 0.2, 0.5, 'triangle', 0.22, d, { lp: 1800, send: 1 }); }); break;
      case 'best': [0, 4, 7, 12, 7, 12, 16, 19].forEach(function (s, i) { tone(hz(72 + s), t + i * 0.09, 0.35, 'square', 0.12, d, { lp: 3000, send: 1 }); }); break;
      case 'zone': noise(t, 0.9, 0.18, 'bandpass', 300, 3500, d); [0, 7, 12].forEach(function (s, i) { tone(hz(65 + s), t + i * 0.1, 0.8, 'sine', 0.2, d, { send: 1 }); }); break;
      case 'click': tone(700, t, 0.05, 'triangle', 0.18, d, { to: 500 }); break;
      case 'move': tone(500, t, 0.04, 'sine', 0.12, d); break;
      case 'back': tone(420, t, 0.07, 'triangle', 0.16, d, { to: 300 }); break;
      case 'letter': tone(900 + (p.n || 0) * 8, t, 0.03, 'square', 0.05, d, { lp: 2500 }); break;
      case 'lock': tone(hz(79), t, 0.2, 'triangle', 0.25, d, { send: 1 }); break;
    }
  };

  A.rocket = function (on) {
    if (!A.ctx) return;
    var c = A.ctx;
    if (on && !rocketNode) {
      var s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter();
      s.buffer = noiseBuf; s.loop = true; f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 0.7;
      g.gain.value = 0.0001; g.gain.linearRampToValueAtTime(0.22, c.currentTime + 0.15);
      s.connect(f); f.connect(g); g.connect(sfxG); s.start();
      rocketNode = { s: s, g: g };
    } else if (!on && rocketNode) {
      var n = rocketNode; rocketNode = null;
      n.g.gain.cancelScheduledValues(c.currentTime); n.g.gain.setValueAtTime(n.g.gain.value, c.currentTime); n.g.gain.linearRampToValueAtTime(0.0001, c.currentTime + 0.25);
      n.s.stop(c.currentTime + 0.3);
    }
  };

  // ---------------- music ----------------
  var PROG = [[0, [0, 4, 7]], [7, [0, 4, 7]], [9, [0, 3, 7]], [5, [0, 4, 7]]];
  var PROG_B = [[5, [0, 4, 7]], [0, [0, 4, 7]], [7, [0, 4, 7]], [9, [0, 3, 7]]]; // second 4-bar section (v0.2)
  var MOTIFS = [[2, 3, 4, 3, 2, 1], [4, 5, 4, 3, 2, 3]]; // lead phrases (steps on the pentatonic scale), so the tune is memorable
  var motifIdx = 0;
  var ZKEY = [0, 2, 4, 5, 7];
  var ARP = [0, 1, 2, 1, 2, 3, 2, 1];
  var PENT = [0, 2, 4, 7, 9];
  var LEAD_STEPS = { 0: 1, 3: 1, 6: 1, 8: 1, 11: 1, 14: 1 };
  var leadNote = 2;

  function playStep(t, s) {
    var inten = A.mode === 'game' ? (A.zone >= 1 ? 2 : 1) : 0;
    var key = 60 + ZKEY[Math.min(A.zone, 4)];
    var ch = ((bar >> 2) & 1 ? PROG_B : PROG)[bar % 4], root = key + ch[0], tones = ch[1];
    var sd = 60 / (A.mode === 'game' ? 124 : 104) / 4;
    if (s === 0) {
      tones.forEach(function (iv, i) {
        tone(hz(root - 12 + iv), t, sd * 16, 'triangle', 0.07, musicG, { a: 0.5, hold: 1, rel: 0.9, lp: 1400, detune: i * 4 });
        tone(hz(root - 12 + iv), t, sd * 16, 'sine', 0.05, musicG, { a: 0.6, hold: 1, rel: 0.9, detune: -6 });
      });
    }
    if (s % 2 === 0 && (inten > 0 || s % 4 === 0)) {
      var idx = ARP[(s / 2) % 8], iv = idx === 3 ? 12 : tones[idx % 3];
      tone(hz(root + 12 + iv), t, 0.24, 'triangle', inten ? 0.1 : 0.07, musicG, { lp: 3200, send: 1 });
    }
    if (inten > 0) {
      if (s === 0 || s === 6 || s === 8 || s === 14) tone(hz(root - 24), t, sd * 3, 'sine', 0.3, musicG, { a: 0.01 });
      if (inten >= 1 && (s % 8 === 0 || (inten >= 2 && s % 4 === 0))) tone(130, t, 0.16, 'sine', 0.32, musicG, { to: 42 });
      if (s % 4 === 2) noise(t, 0.04, 0.05, 'highpass', 7000, 0, musicG);
      if (inten >= 2 && (s === 4 || s === 12)) noise(t, 0.12, 0.07, 'bandpass', 1700, 0, musicG);
      if (inten >= 2 && s % 2 === 1 && Math.random() < 0.5) noise(t, 0.025, 0.025, 'highpass', 9000, 0, musicG);
      if (inten >= 1 && bar % 2 === 1 && LEAD_STEPS[s] && Math.random() < 0.7) {
        var mo = MOTIFS[(bar >> 1) % 2];
        leadNote = Math.random() < 0.8 ? mo[motifIdx++ % mo.length] : SH.clamp(leadNote + (Math.floor(Math.random() * 3) - 1), 0, 9);
        var oct = Math.floor(leadNote / 5), pn = PENT[leadNote % 5];
        tone(hz(key + 24 + oct * 12 + pn), t, 0.3, 'sine', 0.13, musicG, { send: 1 });
      }
    }
  }
  function tick() {
    if (!A.ctx || A.mode === 'off') return;
    var sd = 60 / (A.mode === 'game' ? 124 : 104) / 4;
    while (nextT < A.ctx.currentTime + 0.15) {
      if (nextT >= A.ctx.currentTime - 0.05) playStep(Math.max(nextT, A.ctx.currentTime), step);
      nextT += sd; step++;
      if (step >= 16) { step = 0; bar++; }
    }
  }
  A.music = function (mode) { // 'menu' | 'game' | 'off'
    if (A.mode === mode) return;
    A.mode = mode;
    if (!A.ctx) return;
    if (mode === 'off') { clearInterval(timer); timer = 0; return; }
    if (!timer) { nextT = A.ctx.currentTime + 0.1; step = 0; timer = setInterval(tick, 30); }
    else { step = 0; bar = 0; nextT = A.ctx.currentTime + 0.1; }
  };
  A.setZone = function (z) { A.zone = z; };
  A.ensureMusic = function () { // call after init when mode was set before a user gesture
    if (A.ctx && A.mode !== 'off' && !timer) { var m = A.mode; A.mode = 'off'; A.music(m); }
  };
})();
