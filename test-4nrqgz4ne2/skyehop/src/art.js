/* Skye Hop - art loading + procedural sprites. */
(function () {
  'use strict';
  var SH = window.SH;
  SH.img = {};
  var FILES = {
    bg0: 'bg1.jpg', bg1: 'bg2.jpg', bg2: 'bg3.jpg', bg3: 'bg4.jpg', bg4: 'bg5.jpg',
    heroJump: 'hero-jump.png', heroFall: 'hero-fall.png', heroRocket: 'hero-rocket.png', gull: 'gull.png',
    cloud: 'cloud-white.png', storm: 'cloud-storm.png', spring: 'cloud-spring.png'
  };
  SH.mk = function (w, h, fn) { var c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); return c; };

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  SH.roundRect = roundRect;

  function starPath(ctx, cx, cy, R, r) {
    ctx.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R;
      ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
    }
    ctx.closePath();
  }
  function orb(ctx, s, c1, c2) {
    var g = ctx.createRadialGradient(s * 0.4, s * 0.3, s * 0.05, s / 2, s / 2, s * 0.5);
    g.addColorStop(0, c1); g.addColorStop(1, c2);
    ctx.beginPath(); ctx.arc(s / 2, s / 2, s * 0.46, 0, 7); ctx.fillStyle = g; ctx.fill();
    ctx.lineWidth = s * 0.05; ctx.strokeStyle = '#fff'; ctx.stroke();
    ctx.beginPath(); ctx.arc(s / 2, s / 2, s * 0.485, 0, 7); ctx.lineWidth = s * 0.02; ctx.strokeStyle = 'rgba(0,30,80,.55)'; ctx.stroke();
  }
  function buildProcedural() {
    var I = SH.img;
    I.star = SH.mk(96, 96, function (ctx) {
      starPath(ctx, 48, 50, 42, 19); var g = ctx.createLinearGradient(0, 8, 0, 92); g.addColorStop(0, '#fff7a8'); g.addColorStop(1, '#ffb800');
      ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.strokeStyle = '#c46a00'; ctx.stroke();
      starPath(ctx, 48, 50, 26, 11); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fill();
    });
    I.glow = SH.mk(128, 128, function (ctx) {
      var g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
    });
    I.spark = SH.mk(64, 64, function (ctx) {
      ctx.translate(32, 32); ctx.fillStyle = '#fff'; ctx.beginPath();
      for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4, r = i % 2 ? 6 : 30; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
      ctx.closePath(); ctx.fill();
    });
    var S = 96;
    I.pRocket = SH.mk(S, S, function (ctx) {
      orb(ctx, S, '#ff9a8a', '#d6202a');
      ctx.translate(48, 48); ctx.rotate(0.6);
      ctx.fillStyle = '#ffd23a'; ctx.beginPath(); ctx.moveTo(-8, 22); ctx.lineTo(0, 40); ctx.lineTo(8, 22); ctx.fill();
      ctx.fillStyle = '#f2f6ff'; ctx.beginPath(); ctx.ellipse(0, 4, 13, 28, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#e02a2a'; ctx.beginPath(); ctx.moveTo(-12, -10); ctx.quadraticCurveTo(0, -42, 12, -10); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-12, 14); ctx.lineTo(-24, 28); ctx.lineTo(-10, 26); ctx.fill(); ctx.beginPath(); ctx.moveTo(12, 14); ctx.lineTo(24, 28); ctx.lineTo(10, 26); ctx.fill();
      ctx.fillStyle = '#4aa8ff'; ctx.beginPath(); ctx.arc(0, 0, 6, 0, 7); ctx.fill();
    });
    I.pShield = SH.mk(S, S, function (ctx) {
      orb(ctx, S, '#9ff0ff', '#1d8fd6');
      ctx.translate(48, 50); ctx.beginPath(); ctx.moveTo(0, -28); ctx.lineTo(24, -18); ctx.quadraticCurveTo(24, 16, 0, 30); ctx.quadraticCurveTo(-24, 16, -24, -18); ctx.closePath();
      ctx.fillStyle = '#fff'; ctx.fill(); ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(16, -13); ctx.quadraticCurveTo(16, 10, 0, 22); ctx.closePath(); ctx.fillStyle = '#38b6ff'; ctx.fill();
    });
    I.pMagnet = SH.mk(S, S, function (ctx) {
      orb(ctx, S, '#d9b0ff', '#7a2fd0');
      ctx.translate(48, 50); ctx.lineWidth = 15; ctx.lineCap = 'butt'; ctx.strokeStyle = '#e8283a';
      ctx.beginPath(); ctx.arc(0, -2, 20, Math.PI, 0); ctx.lineTo(20, 20); ctx.moveTo(-20, -2); ctx.lineTo(-20, 20); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.fillRect(-27.5, 16, 15, 12); ctx.fillRect(12.5, 16, 15, 12);
    });
    I.pDouble = SH.mk(S, S, function (ctx) {
      orb(ctx, S, '#fff1a0', '#f0a000');
      ctx.font = '44px "Lilita One", Arial Black, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineWidth = 7; ctx.strokeStyle = '#a85a00'; ctx.lineJoin = 'round'; ctx.strokeText('x2', 48, 52); ctx.fillStyle = '#fff'; ctx.fillText('x2', 48, 52);
    });
  }

  function buildTints() {
    var I = SH.img, TINT = [null, 'rgba(255,165,80,.40)', 'rgba(185,110,255,.45)', 'rgba(110,225,255,.40)', 'rgba(80,255,205,.36)'];
    I.cloudZ = TINT.map(function (c) {
      if (!c) return I.cloud;
      return SH.mk(I.cloud.width, I.cloud.height, function (ctx, w, h) { ctx.drawImage(I.cloud, 0, 0); ctx.globalCompositeOperation = 'source-atop'; ctx.fillStyle = c; ctx.fillRect(0, 0, w, h); });
    });
  }
  SH.loadArt = function (onProgress) {
    return new Promise(function (resolve) {
      var keys = Object.keys(FILES), n = 0;
      function done() { n++; if (onProgress) onProgress(n / keys.length); if (n === keys.length) { buildProcedural(); buildTints(); resolve(); } }
      keys.forEach(function (k) {
        var im = new Image();
        im.onload = function () { SH.img[k] = im; done(); };
        im.onerror = function () { console.warn('image failed', FILES[k]); SH.img[k] = SH.mk(8, 8, function () {}); done(); };
        im.src = 'assets/img/' + FILES[k];
      });
    });
  };
  SH.loadFont = function () {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    return Promise.race([document.fonts.load('40px "Lilita One"'), new Promise(function (r) { setTimeout(r, 1500); })]);
  };
})();
