/* Skye Hop - screens (title, play, game over, initials, leaderboard, options, how to play, credits). */
(function () {
  'use strict';
  var SH = window.SH, U = SH.ui, clamp = SH.clamp, S = SH.screens = {}, I = null;
  var PW = function () { return SH.view.PW; };
  var H = 1280;
  function sfx(n, p) { SH.audio.sfx(n, p); }
  function idle() { return (performance.now() - SH.input.last) / 1000; }
  function colBg(ctx, t, meters, cam) { ctx.save(); ctx.translate(-SH.view.ox, 0); SH.drawBackground(ctx, SH.view.W, H, cam, meters, t); ctx.restore(); }
  function btnCol(ctx, id, x, y, r, t) {} // placeholder for corner buttons

  // corner buttons (mute / fullscreen) shared by menu screens
  function cornerButtons(ctx, scr) {
    var w = PW(); scr.corner = [{ id: 'mute', x: 50, y: 50 }, { id: 'full', x: w - 50, y: 50 }];
    scr.corner.forEach(function (c) {
      ctx.save(); ctx.translate(c.x, c.y); ctx.beginPath(); ctx.arc(0, 0, 32, 0, 7); ctx.fillStyle = 'rgba(6,30,86,.6)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.stroke();
      ctx.strokeStyle = '#fff'; ctx.fillStyle = '#fff'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      if (c.id === 'mute') {
        ctx.beginPath(); ctx.moveTo(-14, -6); ctx.lineTo(-7, -6); ctx.lineTo(2, -14); ctx.lineTo(2, 14); ctx.lineTo(-7, 6); ctx.lineTo(-14, 6); ctx.closePath(); ctx.fill();
        if (SH.audio.muted) { ctx.strokeStyle = '#ff8a7a'; ctx.beginPath(); ctx.moveTo(8, -8); ctx.lineTo(20, 8); ctx.moveTo(20, -8); ctx.lineTo(8, 8); ctx.stroke(); }
        else { ctx.beginPath(); ctx.arc(4, 0, 9, -0.9, 0.9); ctx.stroke(); ctx.beginPath(); ctx.arc(4, 0, 17, -0.9, 0.9); ctx.stroke(); }
      } else {
        ctx.beginPath(); ctx.moveTo(-14, -6); ctx.lineTo(-14, -14); ctx.lineTo(-6, -14); ctx.moveTo(14, -6); ctx.lineTo(14, -14); ctx.lineTo(6, -14);
        ctx.moveTo(-14, 6); ctx.lineTo(-14, 14); ctx.lineTo(-6, 14); ctx.moveTo(14, 6); ctx.lineTo(14, 14); ctx.lineTo(6, 14); ctx.stroke();
      }
      ctx.restore();
    });
  }
  function cornerHit(scr, x, y) {
    if (!scr.corner) return false;
    for (var i = 0; i < scr.corner.length; i++) {
      var c = scr.corner[i]; if ((x - c.x) * (x - c.x) + (y - c.y) * (y - c.y) < 44 * 44) {
        if (c.id === 'mute') SH.audio.toggleMute(); else SH.toggleFullscreen(); sfx('click'); return true;
      }
    }
    return false;
  }
  function drawHero(ctx, img, cx, feetY, h, flip, rot, sq) {
    var w = h * img.width / img.height; ctx.save(); ctx.translate(cx, feetY); ctx.rotate(rot || 0);
    ctx.scale((flip ? -1 : 1) * (1 + (sq || 0) * 0.25), 1 - (sq || 0) * 0.22); ctx.drawImage(img, -w / 2, -h, w, h); ctx.restore();
  }

  // ======================================================== TITLE
  S.title = {
    enter: function () {
      var self = this; this.t = 0; SH.audio.music('menu'); SH.audio.setZone(0);
      this.menu = new U.Menu([
        { kind: 'button', label: 'PLAY', color: 'green', h: 104, size: 58, act: function () { SH.go('play'); } },
        { kind: 'button', label: 'LEADERBOARD', h: 78, act: function () { SH.go('board', { from: 'title' }); } },
        { kind: 'button', label: 'OPTIONS', h: 78, act: function () { SH.go('options'); } },
        { kind: 'button', label: 'HOW TO PLAY', h: 78, act: function () { SH.go('howto'); } },
        { kind: 'button', label: 'CREDITS', h: 78, color: 'orange', act: function () { SH.go('credits'); } }
      ]);
    },
    update: function (dt) {
      this.t += dt;
      // booth: after ATTRACT_IDLE s of nobody touching it, Skye plays by itself (demo), then the leaderboard, then back here.
      // v0.2.1: 14 s (was 30 s). Every screen change resets SH.input.last (main.js swap), so coming back to the title from
      // Options / Credits / Leaderboard / How to Play / QR / Game Over always starts a fresh countdown.
      this.attractIn = Math.max(0, SH.ATTRACT_IDLE - idle());
      if (SH.store.settings.booth && idle() > SH.ATTRACT_IDLE) { SH.input.last = performance.now(); SH.go('demo'); }
    },
    intent: function (n) { return this.menu.intent(n); },
    pointer: function (x, y, type) {
      if (type === 'down' && cornerHit(this, x, y)) return;
      this.menu.pointer(x, y, type);
    },
    draw: function (ctx) {
      var t = this.t, w = PW(), red = SH.reduce(), i, I2 = SH.img;
      colBg(ctx, t, 0, -t * (red ? 12 : 55));
      U.frame(ctx); U.sidePanels(ctx, 'title');
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, H); ctx.clip();
      // sunburst behind the hero
      ctx.save(); ctx.translate(w / 2, 520); ctx.globalCompositeOperation = 'lighter';
      var rg = ctx.createRadialGradient(0, 0, 40, 0, 0, 760); rg.addColorStop(0, 'rgba(255,240,170,.34)'); rg.addColorStop(1, 'rgba(255,240,170,0)'); ctx.fillStyle = rg;
      var rot = red ? 0.2 : t * 0.12;
      for (i = 0; i < 14; i++) { var ra = rot + i * (Math.PI * 2 / 14); ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 760, ra, ra + 0.14); ctx.closePath(); ctx.fill(); }
      ctx.restore();
      // rising sparkles
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      for (i = 0; i < 26; i++) {
        var sx = SH.hash(i * 3.7) * w, base = SH.hash(i * 5.1 + 2) * H, spd = 18 + SH.hash(i + 9) * 40, sz = 14 + SH.hash(i + 4) * 22;
        var sy = red ? base : (((base - t * spd) % H) + H) % H, tw = red ? 0.5 : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 2 + i));
        ctx.globalAlpha = 0.55 * tw; ctx.drawImage(I2.spark, sx - sz / 2, sy - sz / 2, sz, sz);
      }
      ctx.restore();
      // a storm gull flies past now and then (skipped with reduced motion)
      if (!red && I2.gull) {
        var gp = (t % 17) / 17;
        if (gp < 0.22) { var gx = -140 + gp / 0.22 * (w + 280), gw = 170, gh = gw * I2.gull.height / I2.gull.width; ctx.save(); ctx.translate(gx, 395 + Math.sin(t * 3) * 10); ctx.globalAlpha = 0.9; ctx.drawImage(I2.gull, -gw / 2, -gh / 2, gw, gh); ctx.restore(); }
      }
      // drifting side clouds + the hopping hero
      var cl = I2.cloud, drift = red ? 0 : Math.sin(t * 0.35) * 26;
      [[-255, 575, 250, 0.9, 1], [262, 610, 290, 0.8, -1]].forEach(function (c) {
        var cw2 = c[2], ch2 = cw2 * cl.height / cl.width; ctx.globalAlpha = c[3]; ctx.drawImage(cl, w / 2 + c[0] - cw2 / 2 + drift * c[4], c[1] - ch2 * 0.24, cw2, ch2); ctx.globalAlpha = 1;
      });
      var cy = 650, cw = 400, ch = cw * cl.height / cl.width;
      var amp = red ? 28 : 100, ph = (t * 1.25) % 1, hop = Math.sin(ph * Math.PI), sq = red ? 0 : (ph < 0.1 ? (0.1 - ph) * 8 : 0);
      ctx.drawImage(cl, w / 2 - cw / 2, cy - ch * 0.24, cw, ch);
      var hy = cy - hop * amp;
      ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.35; ctx.drawImage(I2.glow, w / 2 - 190, hy - 330, 380, 380); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
      drawHero(ctx, hop > 0.5 || ph < 0.5 ? I2.heroJump : I2.heroFall, w / 2, hy + 4, 250, ph > 0.5, red ? 0 : Math.sin(t * 2) * 0.05, sq);
      ctx.restore();
      U.logo(ctx, w / 2, 170, w - 30, t);
      this.menu.draw(ctx, w / 2, 700, Math.min(560, w - 60), 14, t);
      U.txt(ctx, 'Made by Retrogamingdad', w / 2, 1232, 34, '#ffe27a');
      U.txt(ctx, 'v' + SH.VERSION, w - 24, 1250, 22, 'rgba(255,255,255,.8)', { align: 'right', sw: 3 });
      cornerButtons(ctx, this);
    }
  };

  // ======================================================== DEMO (attract mode: Skye plays by itself)
  var DEMO_SEEDS = [11, 23, 42, 57, 64, 81];
  S.demo = {};
  function installDemo() {
    var D = S.demo, P = S.play;
    D.enter = function () {
      SH.audio.music('menu'); SH.audio.setZone(0);
      var n = SH.session.demoN = (SH.session.demoN || 0) + 1, seed = DEMO_SEEDS[n % DEMO_SEEDS.length];
      var G = this.G = new SH.Game(PW(), seed); G.fx.shield = true; // forgiving, so the demo shows off a good run
      G.onEvent = function (nm, d) { if (nm === 'zone') SH.audio.setZone(d.z); }; // demo is silent except for the music
      this.bot = new SH.Bot(seed, 1.9); this.t = 0; this.paused = false; this.hintT = 99; this.demo = true; this.leaving = false; this.endT = 0;
      this.t0 = performance.now(); SH.session.demoG = G;
    };
    D.leave = function () { SH.session.demoG = null; };
    D.update = function (dt) {
      this.t += dt; var G = this.G;
      this.bot.step(G, dt); G.update(dt);
      if (this.leaving) return;
      if (SH.input.last - this.t0 > 60) { this.leaving = true; SH.go('play'); return; } // any key / tap / pad button starts a real game
      if (G.PW !== PW() || this.t > 38) { this.leaving = true; SH.go('board', { from: 'attract' }); return; }
      if (G.state === 'dead') { this.endT += dt; if (this.endT > 0.6) { this.leaving = true; SH.go('board', { from: 'attract' }); } }
    };
    D.intent = function (n) { if (this.leaving) return; this.leaving = true; if (n === 'back') SH.go('title'); else SH.go('play'); };
    D.pointer = function (x, y, type) { if (type === 'down' && !this.leaving) { this.leaving = true; SH.go('play'); } };
    D.blur = function () {};
    D.hud = P.hud;
    D.draw = function (ctx) {
      P.draw.call(this, ctx);
      var w = PW(), t = this.t;
      var g = ctx.createLinearGradient(0, H - 260, 0, H); g.addColorStop(0, 'rgba(4,20,60,0)'); g.addColorStop(1, 'rgba(4,20,60,.78)'); ctx.fillStyle = g; ctx.fillRect(0, H - 260, w, 260);
      U.txt(ctx, 'TAP  /  PRESS SPACE  /  PRESS A', w / 2, H - 150, 46, '#fff', { alpha: 0.65 + 0.35 * SH.pulse(t, 5), sw: 9 });
      U.txt(ctx, 'TO PLAY!', w / 2, H - 92, 64, '#ffe27a', { alpha: 0.75 + 0.25 * SH.pulse(t, 5), sw: 11 });
      SH.roundRect(ctx, 28, 118, 150, 52, 26); ctx.fillStyle = 'rgba(240,122,16,.95)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.stroke();
      U.txt(ctx, 'DEMO', 103, 145, 36, '#fff', { sw: 6 });
    };
  }

  // ======================================================== QR (scan to play on your phone)
  S.qr = {
    enter: function () { this.t = 0; SH.audio.music('menu'); this.menu = new U.Menu([{ kind: 'button', label: 'BACK', color: 'green', h: 84, act: function () { SH.go('credits'); } }]); },
    update: function (dt) { this.t += dt; },
    intent: function (n) { if (n === 'back') { SH.go('credits'); return; } return this.menu.intent(n); },
    pointer: function (x, y, type) { this.menu.pointer(x, y, type); },
    draw: function (ctx) {
      var t = this.t, w = PW(), q = Math.min(560, w - 80);
      colBg(ctx, t, 0, -t * 30); U.frame(ctx); ctx.fillStyle = 'rgba(4,20,60,.5)'; ctx.fillRect(0, 0, w, H);
      U.txt(ctx, 'PLAY ON YOUR PHONE', w / 2, 120, Math.min(86, (w - 40) / 9.5), '#ffe27a', { sw: 14 });
      U.txt(ctx, 'Point your phone camera at the code', w / 2, 210, 36, '#fff', { sw: 7 });
      U.qr(ctx, w / 2 - q / 2, 270, q);
      var yy = 270 + q + 70;
      U.txt(ctx, 'or open this link:', w / 2, yy, 30, '#bfe6ff', { sw: 5 });
      var url = 'arthur1134.github.io/test-4nrqgz4ne2/skyehop/';
      // v0.2.1: bright white URL inside a dark frosted pill so it reads clearly on any sky
      var us = Math.min(34, (w - 110) / (url.length * 0.5)), uw = U.measure(ctx, url, us), pw2 = Math.min(w - 30, uw + 64), ph2 = us + 30;
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5;
      SH.roundRect(ctx, w / 2 - pw2 / 2, yy + 50 - ph2 / 2, pw2, ph2, ph2 / 2); ctx.fillStyle = 'rgba(3,14,44,.9)'; ctx.fill(); ctx.restore();
      SH.roundRect(ctx, w / 2 - pw2 / 2, yy + 50 - ph2 / 2, pw2, ph2, ph2 / 2); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.stroke();
      U.txt(ctx, url, w / 2, yy + 50, us, '#ffffff', { sw: 0 });
      this.menu.draw(ctx, w / 2, 1120, 360, 10, t);
    }
  };

  // ======================================================== PLAY
  S.play = {
    enter: function (a) {
      SH.audio.music('game'); SH.audio.setZone(0);
      var seed = (a && a.seed) || ((Date.now() ^ (Math.random() * 1e9)) >>> 0);
      this.G = SH.session.G = new SH.Game(PW(), seed); SH.session.last = null;
      var self = this, G = this.G; this.t = 0; this.paused = false; this.hintT = 0;
      G.onEvent = function (n, d) {
        if (n === 'zone') { SH.audio.setZone(d.z); sfx('zone'); }
        else if (n === 'rocketgo') { sfx('rocketgo'); SH.audio.rocket(true); }
        else if (n === 'rocketoff') SH.audio.rocket(false);
        else if (n === 'fall') { sfx('fall'); SH.audio.rocket(false); }
        else if (n === 'hit') { sfx('hit'); SH.audio.rocket(false); }
        else sfx(n, d);
      };
      SH.store.settings.games++; SH.store.save();
      this.pm = new U.Menu([
        { kind: 'button', label: 'RESUME', color: 'green', h: 88, act: function () { self.paused = false; } },
        { kind: 'slider', label: 'Music', val: function () { return SH.store.settings.music; }, set: function (v) { SH.store.settings.music = v; SH.store.save(); SH.audio.applyVol(); } },
        { kind: 'slider', label: 'Sound', val: function () { return SH.store.settings.sfx; }, set: function (v) { SH.store.settings.sfx = v; SH.store.save(); SH.audio.applyVol(); } },
        { kind: 'button', label: 'QUIT TO MENU', color: 'orange', h: 80, act: function () { SH.audio.rocket(false); SH.go('title'); } }
      ]);
    },
    leave: function () { SH.audio.rocket(false); },
    pause: function () { if (this.G.state === 'play') { this.paused = true; this.pm.focus = 0; sfx('click'); } },
    update: function (dt) {
      this.t += dt;
      if (this.paused) return;
      this.hintT += dt;
      this.G.update(dt);
      if (this.G.state === 'dead') SH.go('over', { G: this.G });
    },
    intent: function (n) {
      if (this.paused) { if (n === 'pause' || n === 'back') { this.paused = false; return; } return this.pm.intent(n); }
      if (n === 'action') this.G.flip();
      else if (n === 'pause' || n === 'back') this.pause();
      else if (n === 'left' && this.G.hero.dir > 0) this.G.flip();
      else if (n === 'right' && this.G.hero.dir < 0) this.G.flip();
    },
    blur: function () { this.pause(); },
    pointer: function (x, y, type) {
      if (this.paused) { this.pm.pointer(x, y, type); return; }
      if (type !== 'down') return;
      var w = PW();
      if ((x - (w - 54)) * (x - (w - 54)) + (y - 58) * (y - 58) < 52 * 52) { this.pause(); return; }
      this.G.flip();
    },
    draw: function (ctx) {
      var G = this.G, t = this.t, v = SH.view, w = PW();
      colBg(ctx, t, G.meters, G.camY);
      U.frame(ctx);
      if (v.W - w > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, H); ctx.clip(); }
      var sh = SH.store.settings.shake ? G.shake : 0, sx = (Math.random() - 0.5) * sh, sy = (Math.random() - 0.5) * sh;
      ctx.save(); ctx.translate(sx, -G.camY + sy);
      // best marker
      var bm = SH.store.scores.length ? SH.store.scores[0].m : 0;
      if (bm > 20) {
        var by = -bm * 10;
        if (by > G.camY - 50 && by < G.camY + H + 50) {
          ctx.save(); ctx.setLineDash([22, 16]); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,240,150,.85)'; ctx.beginPath(); ctx.moveTo(0, by); ctx.lineTo(w, by); ctx.stroke(); ctx.restore();
          U.txt(ctx, 'TOP SCORE  ' + SH.fmt(bm) + ' m', 20, by - 24, 28, '#ffe27a', { align: 'left' });
        }
      }
      SH.drawWorld(ctx, G, G.t);
      ctx.restore();
      if (G.fx.rocket > 0 && !SH.reduce()) { // speed lines
        ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
        for (var i = 0; i < 16; i++) { var lx = SH.hash(i * 3.3) * w, ly = ((SH.hash(i * 7.1) * H + t * 2600) % (H + 200)) - 100; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx, ly + 120); ctx.stroke(); }
        ctx.restore();
      }
      if (G.flash > 0) { ctx.fillStyle = (G.flashCol === 'zap' ? 'rgba(225,240,255,' : 'rgba(255,255,255,') + (G.flash * (G.flashCol === 'zap' ? 0.8 : 0.7)) + ')'; ctx.fillRect(0, 0, w, H); }
      this.hud(ctx, G, t);
      if (v.W - w > 0) ctx.restore();
      U.sidePanels(ctx, 'play');
      if (this.paused) {
        ctx.fillStyle = 'rgba(4,20,60,.72)'; ctx.fillRect(0, 0, w, H);
        U.txt(ctx, 'PAUSED', w / 2, 330, 120, '#ffe27a');
        this.pm.draw(ctx, w / 2, 450, Math.min(560, w - 60), 22, t);
      }
    },
    hud: function (ctx, G, t) {
      var w = PW(), i;
      var score = Math.floor(G.score);
      U.txt(ctx, SH.fmt(score), w / 2, 92, 88, '#fff', { sw: 12 });
      U.txt(ctx, SH.fmt(G.meters) + ' m', w / 2, 154, 40, '#bfe6ff', { sw: 7 });
      // pause button
      if (!this.demo) { ctx.save(); ctx.translate(w - 54, 58); ctx.beginPath(); ctx.arc(0, 0, 36, 0, 7); ctx.fillStyle = 'rgba(6,30,86,.65)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.fillRect(-12, -14, 9, 28); ctx.fillRect(4, -14, 9, 28); ctx.restore(); }
      // stars
      ctx.save(); ctx.translate(46, 58); ctx.drawImage(SH.img.star, -26, -26, 52, 52); ctx.restore();
      U.txt(ctx, String(G.starCount), 80, 60, 38, '#ffe27a', { align: 'left', sw: 7 });
      // power-up timers
      var keys = ['rocket', 'magnet', 'double'], col = [], x0;
      keys.forEach(function (k) { if (G.fx[k] > 0) col.push(k); }); if (G.fx.shield) col.push('shield');
      x0 = w / 2 - (col.length - 1) * 40;
      for (i = 0; i < col.length; i++) {
        var k = col[i], cx = x0 + i * 80, cy = 222, frac = k === 'shield' ? 1 : clamp(G.fx[k] / SH.PU_DUR[k], 0, 1);
        ctx.drawImage(SH.img[SH.PU_IMG[k]], cx - 30, cy - 30, 60, 60);
        ctx.fillStyle = 'rgba(5,25,70,.7)'; SH.roundRect(ctx, cx - 28, cy + 36, 56, 10, 5); ctx.fill();
        ctx.fillStyle = SH.PU_COL[k]; SH.roundRect(ctx, cx - 28, cy + 36, Math.max(8, 56 * frac), 10, 5); ctx.fill();
      }
      // combo
      if (G.combo >= 2) {
        var pop = 1 + Math.max(0, 0.35 - (G.t % 100) * 0) * 0;
        U.txt(ctx, 'x' + G.combo, 40, 330, 76 + Math.min(G.combo, 10) * 3, '#fff27a', { align: 'left', sw: 12 });
        U.txt(ctx, 'COMBO', 44, 390, 34, '#ffffff', { align: 'left', sw: 7 });
      }
      // zone banner
      if (G.zoneBanner.t > 0) {
        var a = clamp(Math.min(G.zoneBanner.t, 2.4 - G.zoneBanner.t) * 3, 0, 1);
        // v0.2.1: zone banner lives in its own upper lane (just under the HUD / power-up timers), clear of the power-up toast lane and the hero's popups
        ctx.save(); ctx.globalAlpha = a; var yy = 318 - (1 - a) * 16;
        var zn = G.zoneBanner.name, zs = Math.min(72, (w - 120) / (zn.length * 0.52)), zw = Math.max(U.measure(ctx, zn, zs), U.measure(ctx, 'ENTERING', 28)) + 90;
        SH.roundRect(ctx, w / 2 - zw / 2, yy - 78, zw, 116, 30); ctx.fillStyle = 'rgba(4,20,60,.55)'; ctx.fill();
        ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,226,122,.55)'; ctx.stroke();
        U.txt(ctx, 'ENTERING', w / 2, yy - 50, 28, '#bfe6ff', { sw: 6 });
        U.txt(ctx, zn, w / 2, yy, zs, '#ffe27a', { sw: 12 });
        ctx.restore();
      }
      // v0.2.1: power-up callouts ("STAR MAGNET!" etc.) get a dedicated toast lane below the zone banner
      if (G.puToast && G.puToast.t > 0) {
        var pt = G.puToast, pa = clamp(Math.min(pt.t, 1.6 - pt.t) * 5, 0, 1), ps = Math.min(46, (w - 160) / (pt.s.length * 0.55));
        var tw = U.measure(ctx, pt.s, ps) + 64, ty = 470 + (1 - pa) * 14;
        ctx.save(); ctx.globalAlpha = pa;
        SH.roundRect(ctx, w / 2 - tw / 2, ty - 36, tw, 72, 36); ctx.fillStyle = 'rgba(4,20,60,.72)'; ctx.fill();
        ctx.lineWidth = 4; ctx.strokeStyle = pt.col; ctx.stroke();
        U.txt(ctx, pt.s, w / 2, ty, ps, pt.col, { sw: 8 });
        ctx.restore();
      }
      // hint
      if (G.flips === 0 && this.hintT < 9 && G.state === 'play') {
        var pulse = SH.pulse(t, 6), by = H - 170;
        ctx.save(); ctx.globalAlpha = 0.7 + 0.3 * pulse;
        U.txt(ctx, 'TAP  /  CLICK  /  SPACE  /  A', w / 2, by, 44, '#fff', { sw: 9 });
        U.txt(ctx, 'to turn around!', w / 2, by + 52, 44, '#ffe27a', { sw: 9 });
        ctx.restore();
      }
      if (G.state === 'dying' && G.cause) {
        // nothing extra; screen flash handled above
      }
    }
  };

  // ======================================================== GAME OVER
  S.over = {
    enter: function (a) {
      var self = this, G = this.G = a.G; this.t = 0; SH.audio.music('off'); SH.audio.rocket(false);
      this.score = Math.floor(G.score); this.meters = G.meters;
      this.qual = SH.store.qualifies(this.score);
      this.isBest = this.score > SH.store.best() && this.score > 0;
      SH.session.last = { score: this.score, meters: this.meters };
      sfx(this.isBest ? 'best' : 'over');
      this.menu = new U.Menu([
        { kind: 'button', label: this.qual ? 'ENTER INITIALS' : 'PLAY AGAIN', color: 'green', h: 100, size: 52, act: function () { if (self.t < 0.7) return; if (self.qual) SH.go('name', { score: self.score, meters: self.meters }); else SH.go('play'); } },
        { kind: 'button', label: 'MENU', h: 76, act: function () { if (self.t < 0.5) return; SH.go('title'); } }
      ]);
    },
    update: function (dt) {
      this.t += dt;
      if (SH.store.settings.booth && idle() > 22) { if (this.qual) SH.go('name', { score: this.score, meters: this.meters, auto: true }); else SH.go('title'); }
    },
    intent: function (n) { if (n === 'back') { if (this.t > 0.5) SH.go('title'); return; } if (this.t < 0.5 && n === 'action') return; return this.menu.intent(n); },
    pointer: function (x, y, type) { this.menu.pointer(x, y, type); },
    draw: function (ctx) {
      var t = this.t, w = PW(), G = this.G;
      colBg(ctx, t, G.meters, G.camY - t * 30); U.frame(ctx);
      ctx.fillStyle = 'rgba(4,20,60,.55)'; ctx.fillRect(0, 0, w, H);
      U.sidePanels(ctx, 'over');
      var by = 150;
      U.txt(ctx, this.isBest ? 'NEW TOP SCORE!' : 'GAME OVER', w / 2, by, this.isBest ? 92 : 108, this.isBest ? '#ffe27a' : '#fff', { sw: 16 });
      // v0.2.2: show the exact final run score straight away (the old count-up animation showed a partial number)
      var show = this.score;
      // card
      SH.roundRect(ctx, w / 2 - 290, 230, 580, 520, 36); ctx.fillStyle = 'rgba(6,30,86,.8)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.stroke();
      U.txt(ctx, 'SCORE', w / 2, 290, 40, '#bfe6ff', { sw: 6 });
      U.txt(ctx, SH.fmt(show), w / 2, 375, 120, '#ffe27a', { sw: 16 });
      var rows = [['ALTITUDE', SH.fmt(G.meters) + ' m'], ['STARS', String(G.starCount)], ['PERFECT BOUNCES', String(G.perfects)], ['BEST COMBO', 'x' + G.bestCombo]];
      for (var i = 0; i < rows.length; i++) {
        var yy = 478 + i * 62; U.txt(ctx, rows[i][0], w / 2 - 250, yy, 34, '#fff', { align: 'left', sw: 5 }); U.txt(ctx, rows[i][1], w / 2 + 250, yy, 38, '#ffe27a', { align: 'right', sw: 6 });
      }
      this.menu.draw(ctx, w / 2, 810, Math.min(560, w - 60), 18, t);
      if (this.qual) U.txt(ctx, 'You made the leaderboard!', w / 2, 1090, 44, '#b6ff8a', { sw: 8 });
      else U.txt(ctx, 'Top ' + SH.store.scores.length + ' starts at ' + SH.fmt(SH.store.scores.length ? SH.store.scores[SH.store.scores.length - 1].s : 0), w / 2, 1090, 34, '#bfe6ff', { sw: 6 });
    }
  };

  // ======================================================== INITIALS
  S.name = {
    enter: function (a) {
      this.a = a; this.t = 0; this.slot = 0; this.letters = [0, 0, 0]; this.manual = [false, false, false]; this.acc = 0; this.done = false;
      this.stickLatch = 0; this.lastStep = -9; this.padSeen = null; // v0.2.1: stick flick latch + step debounce
      SH.audio.music('menu'); SH.audio.setZone(0); this.boxes = []; this.lockRect = null;
    },
    lock: function () {
      if (this.done) return;
      sfx('lock'); this.slot++; this.acc = 0;
      if (this.slot >= 3) this.submit();
    },
    submit: function () {
      if (this.done) return; this.done = true;
      var nm = this.letters.map(function (i) { return String.fromCharCode(65 + i); }).join('');
      var rank = SH.store.addScore(nm, this.a.score, this.a.meters);
      SH.go('board', { from: 'game', hl: rank, score: this.a.score });
    },
    step: function (d) { if (this.slot > 2) return; if (this.t - this.lastStep < 0.09) return; this.lastStep = this.t; this.manual[this.slot] = true; this.letters[this.slot] = (this.letters[this.slot] + d + 26) % 26; sfx('letter', { n: this.letters[this.slot] }); },
    update: function (dt) {
      this.t += dt;
      // v0.2.1: letters no longer auto-cycle. They stay still until the player taps an arrow, presses up/down, or flicks the stick.
      this.pollStick();
      if (SH.store.settings.booth && idle() > 22) { var dflt = [18, 10, 24]; for (var q = this.slot; q < 3; q++) this.letters[q] = dflt[q]; this.slot = 3; this.submit(); }
    },
    // gamepad left stick: one step per deliberate flick. Needs a firm push (> 0.7) and must return inside the 0.35 deadzone before it can step again.
    pollStick: function () {
      var pads = navigator.getGamepads ? navigator.getGamepads() : [], y = 0, conn = false, i;
      for (i = 0; i < pads.length; i++) { var p = pads[i]; if (p && p.connected) { conn = true; var ay = (p.axes && p.axes[1]) || 0; if (Math.abs(ay) > Math.abs(y)) y = ay; } }
      if (this.padSeen === null) this.padSeen = conn; // a pad that appears mid-screen may report a held direction: ignore it until centred
      if (!conn) { this.padSeen = false; this.stickLatch = 0; return; }
      if (!this.padSeen) { if (Math.abs(y) < 0.35) this.padSeen = true; return; }
      if (this.stickLatch) { if (Math.abs(y) < 0.35) this.stickLatch = 0; return; }
      if (y < -0.7) { this.stickLatch = -1; this.step(1); }
      else if (y > 0.7) { this.stickLatch = 1; this.step(-1); }
    },
    intent: function (n) {
      if (n === 'action') this.lock();
      else if (n === 'up' || n === 'down') {
        // d-pad steps; stick directions are handled by pollStick (deadzone + flick latch), so ignore the stick duplicates here
        if (this.stickDir(n)) return;
        this.step(n === 'up' ? 1 : -1);
      }
      else if (n === 'left' || n === 'back') { if (this.slot > 0) { this.slot--; this.manual[this.slot] = false; sfx('back'); } }
      else if (n === 'right') this.lock();
    },
    stickDir: function (n) {
      var pads = navigator.getGamepads ? navigator.getGamepads() : [];
      for (var i = 0; i < pads.length; i++) {
        var p = pads[i]; if (!p || !p.connected) continue;
        var b = p.buttons || [], ax = (p.axes && p.axes[1]) || 0;
        var dpad = n === 'up' ? (b[12] && b[12].pressed) : (b[13] && b[13].pressed);
        if (!dpad && Math.abs(ax) > 0.3) return true;
      }
      return false;
    },
    rawKey: function (e) {
      if (/^Key[A-Z]$/.test(e.code) && e.code !== SH.store.settings.keys.action && e.code !== SH.store.settings.keys.action2 && e.code !== SH.store.settings.keys.pause) {
        if (this.slot < 3) { this.letters[this.slot] = e.code.charCodeAt(3) - 65; this.manual[this.slot] = true; this.lock(); } return true;
      }
      return false;
    },
    pointer: function (x, y, type) {
      if (type !== 'down') return;
      // v0.2.2: arrow hit zones are generous pads centred on the active letter's up/down arrows (checked before the lock tap)
      if (this.slot < 3 && this.boxes[this.slot]) {
        var ab = this.boxes[this.slot], acx = ab.x + ab.w / 2;
        if (Math.abs(x - acx) <= ab.w / 2 + 30) {
          if (y >= ab.y - 120 && y <= ab.y - 2) { this.step(1); return; }
          if (y >= ab.y + ab.h + 2 && y <= ab.y + ab.h + 120) { this.step(-1); return; }
        }
      }
      this.lock();
    },
    draw: function (ctx) {
      var t = this.t, w = PW();
      colBg(ctx, t, 0, -t * 40); U.frame(ctx); ctx.fillStyle = 'rgba(4,20,60,.5)'; ctx.fillRect(0, 0, w, H);
      U.sidePanels(ctx, 'name');
      U.txt(ctx, 'ENTER YOUR INITIALS', w / 2, 180, 70, '#ffe27a', { sw: 12 });
      U.txt(ctx, 'Score ' + SH.fmt(this.a.score), w / 2, 262, 56, '#fff', { sw: 10 });
      this.boxes = [];
      for (var i = 0; i < 3; i++) {
        var bw = 150, bh = 190, bx = w / 2 - 255 + i * 180, by = 470, active = i === this.slot && this.slot < 3;
        this.boxes.push({ x: bx, y: by, w: bw, h: bh });
        SH.roundRect(ctx, bx, by, bw, bh, 28); ctx.fillStyle = active ? 'rgba(255,255,255,.95)' : 'rgba(6,30,86,.8)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = i < this.slot ? '#8cec52' : (active ? '#ffc21a' : '#fff'); ctx.stroke();
        U.txt(ctx, String.fromCharCode(65 + this.letters[i]), bx + bw / 2, by + bh / 2 + 6, 140, active ? '#0b4fb0' : '#ffe27a', { sw: active ? 0 : 12 });
        if (active) {
          // v0.2.2: both arrows sit fully outside the letter box with a clear gap, on round touch pads so they are easy to see and tap
          var acx = bx + bw / 2, upC = by - 62, dnC = by + bh + 62;
          ctx.fillStyle = 'rgba(6,30,86,.72)'; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(acx, upC, 42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.arc(acx, dnC, 42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#ffc21a';
          ctx.beginPath(); ctx.moveTo(acx, upC - 22); ctx.lineTo(acx + 30, upC + 18); ctx.lineTo(acx - 30, upC + 18); ctx.closePath(); ctx.fill();
          ctx.beginPath(); ctx.moveTo(acx, dnC + 22); ctx.lineTo(acx + 30, dnC - 18); ctx.lineTo(acx - 30, dnC - 18); ctx.closePath(); ctx.fill();
        }
      }
      var pulse = 0.6 + 0.4 * SH.pulse(t, 7);
      U.txt(ctx, 'PRESS THE BUTTON TO LOCK EACH LETTER', w / 2, 800, 40, '#fff', { alpha: pulse, sw: 8 });
      U.txt(ctx, 'tap the arrows / up & down / space / A to lock', w / 2, 856, 28, '#bfe6ff', { sw: 5 });
    }
  };

  // ======================================================== LEADERBOARD
  S.board = {
    enter: function (a) {
      var self = this; this.a = a || {}; this.t = 0; SH.audio.music('menu'); SH.audio.setZone(0);
      var fromGame = this.a.from === 'game';
      this.menu = new U.Menu(fromGame ? [
        { kind: 'button', label: 'PLAY AGAIN', color: 'green', h: 96, size: 50, act: function () { if (self.t > 0.5) SH.go('play'); } },
        { kind: 'button', label: 'MENU', h: 76, act: function () { SH.go('title'); } }
      ] : [{ kind: 'button', label: 'BACK', h: 84, act: function () { SH.go('title'); } }]);
    },
    update: function (dt) {
      this.t += dt;
      if (SH.store.settings.booth && ((this.a.from === 'attract' && idle() > 10) || (this.a.from === 'game' && idle() > 25))) SH.go('title');
    },
    intent: function (n) { if (n === 'back') { SH.go('title'); return; } return this.menu.intent(n); },
    pointer: function (x, y, type) { if (!this.menu.pointer(x, y, type) && type === 'down' && this.a.from === 'attract') SH.go('title'); },
    draw: function (ctx) {
      var t = this.t, w = PW(), sc = SH.store.scores;
      colBg(ctx, t, 0, -t * 40); U.frame(ctx); ctx.fillStyle = 'rgba(4,20,60,.5)'; ctx.fillRect(0, 0, w, H);
      U.txt(ctx, 'TOP SKYHOPPERS', w / 2, 120, 90, '#ffe27a', { sw: 14 });
      SH.roundRect(ctx, w / 2 - 300, 190, 600, 790, 34); ctx.fillStyle = 'rgba(6,30,86,.82)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.stroke();
      for (var i = 0; i < 10; i++) {
        var yy = 250 + i * 74, e = sc[i], hl = this.a.hl === i;
        if (hl) { SH.roundRect(ctx, w / 2 - 284, yy - 32, 568, 62, 18); ctx.fillStyle = 'rgba(255,226,122,' + (0.25 + 0.2 * Math.sin(t * 8)) + ')'; ctx.fill(); }
        var medal = i === 0 ? '#ffd21a' : i === 1 ? '#dfe6f0' : i === 2 ? '#e6a05a' : '#bfe6ff';
        U.txt(ctx, (i + 1) + '.', w / 2 - 262, yy, 42, medal, { align: 'left', sw: 7 });
        if (e) {
          U.txt(ctx, e.n, w / 2 - 170, yy, 46, '#fff', { align: 'left', sw: 7 });
          U.txt(ctx, SH.fmt(e.s), w / 2 + 270, yy, 46, '#ffe27a', { align: 'right', sw: 7 });
          U.txt(ctx, SH.fmt(e.m) + ' m', w / 2 + 50, yy + 2, 26, '#bfe6ff', { align: 'right', sw: 4 });
        } else U.txt(ctx, '- - -', w / 2 - 170, yy, 40, 'rgba(255,255,255,.4)', { align: 'left', sw: 0 });
      }
      this.menu.draw(ctx, w / 2, 1010, Math.min(520, w - 60), 16, t);
      if (this.a.from === 'attract') U.txt(ctx, 'TAP OR PRESS SPACE TO PLAY', w / 2, 1180, 40, '#fff', { alpha: 0.6 + 0.4 * SH.pulse(t, 6), sw: 8 });
    }
  };

  // ======================================================== OPTIONS
  S.options = {
    enter: function () {
      var self = this, st = SH.store.settings; this.t = 0; SH.audio.music('menu'); this.capture = null; this.clearArm = 0;
      var nm = SH.input.keyName;
      function keyItem(label, id) {
        var it = { kind: 'key', label: label, get: function () { return self.capture === id ? 'PRESS A KEY...' : nm(st.keys[id]); }, act: function () { self.startCapture(id, it); } };
        Object.defineProperty(it, 'capturing', { get: function () { return self.capture === id; } });
        return it;
      }
      this.menu = new U.Menu([
        { kind: 'slider', label: 'Music', val: function () { return st.music; }, set: function (v) { st.music = v; SH.store.save(); SH.audio.applyVol(); } },
        { kind: 'slider', label: 'Sound FX', val: function () { return st.sfx; }, set: function (v) { st.sfx = v; SH.store.save(); SH.audio.applyVol(); sfx('bounce'); } },
        { kind: 'toggle', label: 'Booth auto-reset', get: function () { return st.booth ? 'ON' : 'OFF'; }, act: function () { st.booth = !st.booth; SH.store.save(); } },
        { kind: 'toggle', label: 'Screen shake', get: function () { return st.shake && !st.reduce ? 'ON' : 'OFF'; }, act: function () { st.shake = !st.shake; SH.store.save(); } },
        { kind: 'toggle', label: 'Reduced motion', get: function () { return st.reduce ? 'ON' : 'OFF'; }, act: function () { st.reduce = !st.reduce; SH.store.save(); } },
        { kind: 'button', label: 'TOGGLE FULLSCREEN', act: function () { SH.toggleFullscreen(); } },
        { kind: 'info', label: 'KEYBOARD  (click a row, then press a key)', h: 54, size: 28, fill: '#ffe27a' },
        keyItem('Turn around', 'action'), keyItem('Turn around (2nd key)', 'action2'), keyItem('Pause', 'pause'),
        { kind: 'button', label: 'RESET KEYS', color: 'orange', h: 66, act: function () { var d = SH.store.defaultKeys; st.keys = { action: d.action, action2: d.action2, pause: d.pause }; SH.store.save(); } },
        { kind: 'button', label: 'CLEAR LEADERBOARD', color: 'red', h: 66, act: function () { if (self.clearArm > 0) { SH.store.clearScores(); self.clearArm = 0; sfx('shieldpop'); } else { self.clearArm = 3.5; } } },
        { kind: 'button', label: 'BACK', color: 'green', h: 80, act: function () { SH.go('title'); } }
      ]);
      this.clearItem = this.menu.items[11];
      this.menu.items.forEach(function (it) { if (!it.h && it.kind !== 'info') it.h = 68; });
      this.menu.focus = 0;
    },
    startCapture: function (id, it) {
      var self = this, st = SH.store.settings; this.capture = id;
      SH.input.captureFn = function (code) {
        SH.input.captureFn = null; self.capture = null;
        if (code === 'Escape') { sfx('back'); return; }
        for (var k in st.keys) if (k !== id && st.keys[k] === code) st.keys[k] = st.keys[id]; // swap on conflict
        st.keys[id] = code; SH.store.save(); sfx('lock');
      };
    },
    leave: function () { SH.input.captureFn = null; },
    update: function (dt) { this.t += dt; if (this.clearArm > 0) this.clearArm -= dt; this.clearItem.label = this.clearArm > 0 ? 'TAP AGAIN TO CONFIRM' : 'CLEAR LEADERBOARD'; },
    intent: function (n) { if (this.capture) return; if (n === 'back') { SH.go('title'); return; } return this.menu.intent(n); },
    pointer: function (x, y, type) { if (this.capture) return; this.menu.pointer(x, y, type); },
    draw: function (ctx) {
      var t = this.t, w = PW();
      colBg(ctx, t, 0, -t * 40); U.frame(ctx); ctx.fillStyle = 'rgba(4,20,60,.55)'; ctx.fillRect(0, 0, w, H);
      U.txt(ctx, 'OPTIONS', w / 2, 80, 84, '#ffe27a', { sw: 14 });
      this.menu.draw(ctx, w / 2, 130, Math.min(620, w - 40), 10, t);
      U.txt(ctx, 'Gamepad: A = turn around   Start = pause   B = back', w / 2, 1240, 26, '#bfe6ff', { sw: 4 });
    }
  };

  // ======================================================== HOW TO PLAY
  S.howto = {
    enter: function () { var self = this; this.t = 0; SH.audio.music('menu'); this.menu = new U.Menu([{ kind: 'button', label: 'BACK', color: 'green', h: 84, act: function () { SH.go('title'); } }]); },
    update: function (dt) { this.t += dt; },
    intent: function (n) { if (n === 'back') { SH.go('title'); return; } return this.menu.intent(n); },
    pointer: function (x, y, type) { this.menu.pointer(x, y, type); },
    draw: function (ctx) {
      var t = this.t, w = PW(), I2 = SH.img;
      colBg(ctx, t, 0, -t * 40); U.frame(ctx); ctx.fillStyle = 'rgba(4,20,60,.5)'; ctx.fillRect(0, 0, w, H);
      U.txt(ctx, 'HOW TO PLAY', w / 2, 90, 84, '#ffe27a', { sw: 14 });
      var cardW = Math.min(620, w - 40), cx = w / 2, y = 160;
      function card(h, title, body, drawIcon) {
        SH.roundRect(ctx, cx - cardW / 2, y, cardW, h, 28); ctx.fillStyle = 'rgba(6,30,86,.8)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.stroke();
        U.txt(ctx, title, cx - cardW / 2 + 150, y + 44, 38, '#ffe27a', { align: 'left', sw: 6 });
        U.wrap(ctx, body, cx - cardW / 2 + 150, y + 90, cardW - 180, 28, '#fff');
        drawIcon(cx - cardW / 2 + 72, y + h / 2); y += h + 18;
      }
      card(180, '1. HOP & TURN', 'Skye bounces by itself. Press the ONE button to turn around in mid-air!', function (x, yy) {
        var bob = Math.abs(Math.sin(t * 3)) * 24; drawHero(ctx, I2.heroJump, x, yy + 56 - bob, 110, Math.floor(t * 1.5) % 2 === 0, 0, 0);
      });
      card(180, '2. LAND IN THE MIDDLE', 'Bounce on the middle of a cloud for a PERFECT and build a combo for big points.', function (x, yy) {
        var cw = 120, ch = cw * I2.cloud.height / I2.cloud.width; ctx.drawImage(I2.cloud, x - cw / 2, yy - 10, cw, ch);
        ctx.drawImage(I2.star, x - 22, yy - 62 + Math.sin(t * 4) * 5, 44, 44);
      });
      card(250, '3. POWER-UPS', 'Rocket blasts you up. Shield saves one fall. Magnet pulls stars. x2 doubles points.', function (x, yy) {
        ['pRocket', 'pShield', 'pMagnet', 'pDouble'].forEach(function (k, i) { ctx.drawImage(I2[k], x - 40 + (i % 2) * 52 - 26, yy - 56 + Math.floor(i / 2) * 60, 50, 50); });
      });
      card(180, '4. WATCH THE SKY', 'Higher up, storm gulls fly in (watch the warning!) and gray storm clouds crumble. Reach OUTER SPACE!', function (x, yy) {
        var gw = 110, gh = gw * I2.gull.height / I2.gull.width; ctx.drawImage(I2.gull, x - gw / 2, yy - gh / 2 + Math.sin(t * 5) * 5, gw, gh);
      });
      U.txt(ctx, 'Keyboard: SPACE / ENTER     Touch: tap anywhere', w / 2, y + 28, 28, '#bfe6ff', { sw: 5 });
      U.txt(ctx, 'Gamepad: A button     Change keys in OPTIONS', w / 2, y + 64, 28, '#bfe6ff', { sw: 5 });
      this.menu.draw(ctx, w / 2, 1130, 360, 10, t);
    }
  };

  // ======================================================== CREDITS
  S.credits = {
    enter: function () { this.t = 0; SH.audio.music('menu'); this.menu = new U.Menu([{ kind: 'button', label: 'SCAN TO PLAY ON YOUR PHONE', h: 72, size: 32, act: function () { SH.go('qr'); } }, { kind: 'button', label: 'BACK', color: 'green', h: 84, act: function () { SH.go('title'); } }]); },
    update: function (dt) { this.t += dt; },
    intent: function (n) { if (n === 'back') { SH.go('title'); return; } return this.menu.intent(n); },
    pointer: function (x, y, type) { this.menu.pointer(x, y, type); },
    draw: function (ctx) {
      var t = this.t, w = PW();
      colBg(ctx, t, 0, -t * 40); U.frame(ctx); ctx.fillStyle = 'rgba(4,20,60,.55)'; ctx.fillRect(0, 0, w, H);
      U.txt(ctx, 'CREDITS', w / 2, 100, 90, '#ffe27a', { sw: 14 });
      drawHero(ctx, SH.img.heroJump, w / 2, 400 - Math.abs(Math.sin(t * 3)) * 30, 220, false, 0, 0);
      U.txt(ctx, 'SKYE HOP', w / 2, 460, 70, '#fff', { sw: 12 });
      U.txt(ctx, 'Made by Retrogamingdad', w / 2, 540, Math.min(56, (w - 50) / 11), '#ffe27a', { sw: 10 });
      var lines = ['Game design, art direction and play-testing: Arthur "Retro Gaming Dad"', 'Code, art and sound built with AI assistance (see AI-WORKFLOW-NOTES)', 'Music and sound effects are generated live in code', 'Font: Lilita One (SIL Open Font License)'];
      var small = w < 700, y = small ? 600 : 620; for (var i = 0; i < lines.length; i++) y = U.wrap(ctx, lines[i], small ? 36 : 60, y, small ? w - 72 : w - 120, small ? 25 : 30, '#fff') + (small ? 40 : 50);
      U.txt(ctx, 'v' + SH.VERSION + '  -  A one-button booth mini game', w / 2, 1000, 28, '#bfe6ff', { sw: 5 });
      this.menu.draw(ctx, w / 2, 1040, Math.min(560, w - 60), 10, t);
    }
  };
  installDemo();
})();
