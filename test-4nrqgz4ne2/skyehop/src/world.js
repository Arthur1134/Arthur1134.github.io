/* Skye Hop - gameplay simulation + world rendering. Made by Retrogamingdad. */
(function () {
  'use strict';
  var SH = window.SH, clamp = SH.clamp, lerp = SH.lerp;
  var H = 1280, G0 = 2300, BOUNCE = 1300, HR = 44, SPRITE_H = 132;
  var ZONES = [
    { name: 'SUNNY SKIES', at: 0, grav: 1 }, { name: 'GOLDEN HOUR', at: 350, grav: 1 }, { name: 'TWILIGHT', at: 800, grav: 1 },
    { name: 'STRATOSPHERE', at: 1300, grav: 0.95 }, { name: 'OUTER SPACE', at: 1900, grav: 0.75 }
  ];
  SH.ZONES = ZONES;
  function zoneAt(m) { var z = 0; for (var i = 0; i < ZONES.length; i++) if (m >= ZONES[i].at) z = i; return z; }
  var PU = ['rocket', 'shield', 'magnet', 'double'];
  var PU_IMG = { rocket: 'pRocket', shield: 'pShield', magnet: 'pMagnet', double: 'pDouble' };
  var PU_COL = { rocket: '#ff5a4a', shield: '#38b6ff', magnet: '#b06aff', double: '#ffc21a' };
  var PU_DUR = { rocket: 1.9, magnet: 10, double: 12 };

  function Game(PW, seed) {
    this.PW = PW; this.seed = seed; this.rng = SH.rng(seed);
    this.t = 0; this.platforms = []; this.stars = []; this.items = []; this.gulls = []; this.parts = []; this.texts = [];
    this.hero = { x: PW / 2, y: 0, vx: 0, vy: 0, dir: this.rng() < 0.5 ? -1 : 1, squash: 0, tilt: 0, trail: 0 };
    this.camY = -H * 0.64; this.alt = 0; this.meters = 0; this.score = 0; this.starCount = 0; this.starChain = 0; this.chainT = 0;
    this.combo = 0; this.bestCombo = 0; this.perfects = 0; this.bounces = 0; this.flips = 0;
    this.fx = { rocket: 0, magnet: 0, double: 0, shield: false };
    this.state = 'play'; this.deadT = 0; this.shake = 0; this.flash = 0; this.zone = 0; this.zoneBanner = { t: 0, name: '' }; this.puToast = null; this.shockT = 0; this.dazeT = 0; this.invuln = 0; this.flashCol = ''; this.zapCount = 0; this.mercyCount = 0;
    this.gullT = 4; this.lastPU = 0; this.genY = 0; this.lastX = PW / 2; this.lastTypes = [];
    this.timeScale = 1; this.cause = '';
    this.onEvent = null;
    this.platforms.push({ x: PW / 2, y: 0, w: Math.min(PW - 70, 640), type: 'normal', ph: 0, crumble: 0, dead: false, home: PW / 2, amp: 0, sp: 0 });
    this.hero.vx = this.hero.dir * this.speedX();
    this.hero.vy = -BOUNCE;
    this.gen(this.camY - 400);
  }
  Game.prototype.ev = function (name, d) { if (this.onEvent) this.onEvent(name, d || {}); };
  Game.prototype.diff = function () { return clamp(this.meters / 2200, 0, 1); };
  // v0.2.1 controls tweak: horizontal speed is in play-column pixels per second, so on a narrower phone column
  // (about 430-600 wide) Skye crosses the screen up to ~1.6x faster than on the wide 780 layout, which reads as
  // slippery/loose. Below a 720-wide column, scale horizontal speed with the column width (floor 0.8) so the
  // screen-relative speed on a phone matches the wide layout. Wide layouts (PW >= 720) are unchanged.
  Game.prototype.speedX = function () { return lerp(320, 380, this.diff()) * clamp(this.PW / 720, 0.8, 1); };
  // v0.2.1 tighter controls: horizontal speed eases toward the new direction at TURN_ACCEL instead of snapping in one frame.
  // The ramp is very fast (a full reversal takes ~45 ms) so turns feel crisp and deliberate rather than floaty, and the
  // lean/tilt catches up twice as fast. Walls still reverse instantly.
  var TURN_ACCEL = 30000;

  // ---- platform patterns: each zone has its own set of little set-pieces mixed in with the random clouds
  var PATTERNS = [
    ['stairs', 'zigzag', 'column'],
    ['fork', 'chain', 'springTower', 'stairs'],
    ['crumbleBridge', 'zigzag', 'springTower', 'fork'],
    ['narrow', 'chain', 'crumbleBridge', 'springTower'],
    ['drift', 'narrow', 'fork', 'springTower']
  ];
  SH.PATTERNS = PATTERNS;

  Game.prototype.gapNow = function (d) { return clamp(lerp(150, 250, Math.min(1, d * 1.15)) * (0.9 + this.rng() * 0.2), 150, 270); };
  Game.prototype.addPlat = function (x, y, w, type, d, pat, o) {
    var PW = this.PW, rng = this.rng; w = Math.max(115, w); o = o || {};
    var p = { x: x, y: y, w: w, type: type, ph: rng() * 6.28, crumble: 0, dead: false, home: x, amp: 0, sp: 0, pat: pat || '' };
    if (type === 'move') {
      p.amp = o.amp || lerp(60, 125, d) * (0.8 + rng() * 0.4); p.sp = o.sp || 0.8 + rng() * 0.7; if (o.ph != null) p.ph = o.ph;
      p.home = clamp(x, p.amp + w / 2 + 30, PW - p.amp - w / 2 - 30); p.x = p.home;
    } else p.x = p.home = clamp(x, w / 2 + 30, PW - w / 2 - 30);
    this.platforms.push(p); this.lastTypes.push(type); if (this.lastTypes.length > 3) this.lastTypes.shift();
    this.lastX = p.home; this.genY = y; return p;
  };
  Game.prototype.starsOver = function (x, y, n) {
    for (var i = 0; i < n; i++) this.stars.push({ x: x + (i - (n - 1) / 2) * 46, y: y - 150 + (n > 1 ? Math.abs(i - (n - 1) / 2) * 18 - 10 : 0), got: false, ph: this.rng() * 6 });
  };
  Game.prototype.maybePU = function (x, y, m, chance) {
    if (m > 70 && this.lastPU - y > 700 && this.rng() < chance) {
      this.items.push({ type: PU[Math.floor(this.rng() * 4)], x: clamp(x + (this.rng() * 2 - 1) * 90, 60, this.PW - 60), y: y - 200, got: false, ph: this.rng() * 6 });
      this.lastPU = y;
    }
  };
  Game.prototype.pattern = function (name, d, z, m) {
    var rng = this.rng, PW = this.PW, w0 = lerp(235, 165, d), gp = this.gapNow(d), y = this.genY, x, p, i, n, dir;
    var lt = this.lastTypes, lastT = lt[lt.length - 1];
    if ((name === 'crumbleBridge' && lastT === 'crumble') || (name === 'springTower' && lastT === 'spring')) name = 'column';
    var lo = PW * 0.29, hi = PW * 0.71;
    switch (name) {
      case 'stairs':
        n = 4; dir = this.lastX < PW / 2 ? 1 : -1; x = this.lastX;
        var step = Math.min(105, (PW - w0 - 60) / (n + 1));
        for (i = 0; i < n; i++) { y -= gp; x += dir * step; p = this.addPlat(x, y, w0 * 1.05, 'normal', d, name); if (i % 2 === 1) this.starsOver(p.x, y, 1 + (i > 2 ? 1 : 0)); }
        break;
      case 'zigzag':
        n = 5; var side = this.lastX < PW / 2 ? 1 : 0;
        for (i = 0; i < n; i++) { y -= gp * 0.97; p = this.addPlat((side ^ (i % 2)) ? hi : lo, y, w0 * 1.05, 'normal', d, name); if (i === 2 || i === 4) this.starsOver(p.x, y, 2); }
        break;
      case 'column':
        n = 3; x = PW / 2 + (rng() - 0.5) * 60;
        for (i = 0; i < n; i++) { y -= gp * 0.9; p = this.addPlat(x + (rng() - 0.5) * 20, y, w0 * 1.25, 'normal', d, name); this.starsOver(p.x, y, 3); }
        this.maybePU(x, y, m, 0.5);
        break;
      case 'fork':
        n = 3;
        for (i = 0; i < n; i++) {
          y -= gp; var sp = rng() < 0.5 ? 0 : 1, sType = z <= 1 ? 'spring' : z === 2 ? (rng() < 0.5 ? 'crumble' : 'spring') : (rng() < 0.5 ? 'move' : 'crumble');
          if (sType === 'crumble' && lastT === 'crumble') sType = 'spring';
          for (var k = 0; k < 2; k++) {
            var xx = k === 0 ? lo : hi, isSp = (k === sp);
            p = this.addPlat(xx, y, w0 * 0.88, isSp ? sType : 'normal', d, name, isSp && sType === 'move' ? { amp: 55, sp: 1 } : null);
            if (isSp) this.starsOver(p.x, y - (sType === 'spring' ? 20 : 0), 2);
          }
          lastT = 'normal';
        }
        break;
      case 'chain':
        n = 4; var amp = lerp(95, 140, d);
        for (i = 0; i < n; i++) { y -= gp * 0.96; p = this.addPlat(PW / 2, y, w0 * 1.12, 'move', d, name, { amp: amp, sp: 1.15, ph: (i % 2) * Math.PI }); if (i === 1 || i === 3) this.starsOver(p.home, y, 1); }
        break;
      case 'springTower':
        y -= gp * 0.9; x = clamp(this.lastX, PW * 0.3, PW * 0.7);
        p = this.addPlat(x, y, 215, 'spring', d, name);
        for (i = 0; i < 5; i++) this.stars.push({ x: x, y: y - 190 - i * 78, got: false, ph: rng() * 6 });
        this.maybePU(x, y - 150, m, 0.35);
        y -= lerp(420, 500, rng()); this.addPlat(clamp(x + (rng() - 0.5) * 220, 150, PW - 150), y, w0 * 1.25, 'normal', d, name);
        break;
      case 'crumbleBridge':
        n = 3; dir = this.lastX < PW / 2 ? 1 : -1; x = this.lastX;
        for (i = 0; i < n; i++) { y -= gp * 0.92; x += dir * 85; this.addPlat(x, y, w0 * 1.1, 'crumble', d, name); }
        y -= gp * 0.95; p = this.addPlat(x + dir * 50, y, w0 * 1.3, 'normal', d, name); this.starsOver(p.x, y, 3);
        break;
      case 'narrow':
        n = 4; x = this.lastX;
        for (i = 0; i < n; i++) { y -= gp * 0.95; x = x + (i % 2 ? -1 : 1) * 105 * (x < PW * 0.3 ? 1 : x > PW * 0.7 ? -1 : 1); p = this.addPlat(x, y, w0 * 0.64, 'normal', d, name); this.starsOver(p.x, y, 1); }
        break;
      case 'drift':
        n = 3;
        for (i = 0; i < n; i++) { y -= Math.min(300, gp + 45); p = this.addPlat(PW / 2, y, w0 * 1.15, 'move', d, name, { amp: 150, sp: 0.85, ph: i * 2.1 }); this.starsOver(p.home, y, 2); }
        break;
    }
    this.cool = 3;
  };

  Game.prototype.gen = function (topY) {
    var rng = this.rng, PW = this.PW;
    while (this.genY > topY) {
      var m = -this.genY / 10, d = clamp(m / 2200, 0, 1);
      if (this.cool === undefined) this.cool = 2;
      if (m > 40 && this.cool <= 0 && rng() < 0.45) {
        var z = zoneAt(m), list = PATTERNS[z];
        this.pattern(list[Math.floor(rng() * list.length)], d, z, m);
        continue;
      }
      this.cool--;
      var gap = lerp(145, 255, Math.min(1, d * 1.15)) * (0.86 + rng() * 0.26);
      if (m < 40) gap = 150 + rng() * 20;
      gap = Math.min(gap, 280);
      var y = this.genY - gap;
      var w = lerp(235, 165, d) * (0.94 + rng() * 0.16); if (m < 60) w = 270;
      var lt = this.lastTypes, r = rng(), type = 'normal';
      var noCrumble = lt[lt.length - 1] === 'crumble' || lt[lt.length - 2] === 'crumble';
      if (m > 60 && r < 0.06 && lt[lt.length - 1] !== 'spring') type = 'spring';
      else if (m > 650 && !noCrumble && r < 0.06 + lerp(0.03, 0.12, d)) type = 'crumble';
      else if (m > 250 && r < 0.3 + lerp(0.04, 0.12, d)) type = 'move';
      var dx = (rng() * 2 - 1) * Math.min(330, PW * 0.45);
      var x = clamp(this.lastX + dx, w / 2 + 30, PW - w / 2 - 30);
      var p = this.addPlat(x, y, w, type, d, '');
      // stars
      if (rng() < 0.42 && type !== 'crumble') this.starsOver(p.home, y, 1 + Math.floor(rng() * 3));
      // power-up
      this.maybePU(x, y, m, 0.2);
    }
  };

  Game.prototype.flip = function () {
    if (this.state !== 'play') return;
    var h = this.hero; h.dir = -h.dir; h.vx = h.dir * this.speedX(); h.tilt = h.dir * 0.14; this.flips++;
    this.puff(h.x, h.y - 20, 4, 'puff', 0.6);
    this.ev('flip');
  };

  Game.prototype.puff = function (x, y, n, kind, sp) {
    if (SH.reduce()) n = Math.ceil(n * 0.35);
    for (var i = 0; i < n && this.parts.length < 500; i++) {
      var a = Math.random() * 6.283, s = (40 + Math.random() * 160) * (sp || 1);
      this.parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 30, life: 0.5 + Math.random() * 0.4, max: 0.9, size: 14 + Math.random() * 16, kind: kind, g: kind === 'puff' ? 60 : 0, rot: Math.random() * 6 });
    }
  };
  Game.prototype.sparks = function (x, y, n, col, sp, size) {
    if (SH.reduce()) n = Math.ceil(n * 0.4);
    for (var i = 0; i < n && this.parts.length < 500; i++) {
      var a = Math.random() * 6.283, s = (80 + Math.random() * 380) * (sp || 1);
      this.parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0.4 + Math.random() * 0.5, max: 0.9, size: (size || 22) * (0.6 + Math.random() * 0.8), kind: 'spark', col: col || '#fff3a0', g: 500, rot: Math.random() * 6 });
    }
  };
  Game.prototype.text = function (x, y, s, col, size) {
    size = size || 44;
    // v0.2.1: stagger a new popup vertically if it would land on top of a recent one (e.g. "PERFECT x2" and "+50")
    for (var pass = 0; pass < 4; pass++) {
      var moved = false;
      for (var i = 0; i < this.texts.length; i++) {
        var o = this.texts[i], gap = (o.size + size) * 0.62;
        if (Math.abs(o.x - x) < 200 && Math.abs(o.y - y) < gap) { y = o.y - gap; moved = true; }
      }
      if (!moved) break;
    }
    this.texts.push({ x: x, y: y, s: s, col: col || '#fff', size: size, life: 1.1, max: 1.1 });
  };
  Game.prototype.addScore = function (v) { var mul = this.fx.double > 0 ? 2 : 1; this.score += v * mul; return v * mul; };

  Game.prototype.land = function (p) {
    var h = this.hero, dx = Math.abs(h.x - p.x), perfect = dx < Math.max(24, p.w * 0.14);
    var spring = p.type === 'spring';
    this.bounces++;
    if (perfect) {
      this.combo++; this.perfects++; if (this.combo > this.bestCombo) this.bestCombo = this.combo;
      if (this.combo >= 2 || true) {
        var pts = this.addScore(50 * Math.min(this.combo, 10));
        this.text(h.x, h.y - 150, this.combo > 1 ? 'PERFECT x' + this.combo : 'PERFECT!', '#fff27a', 46 + Math.min(this.combo, 8) * 2);
      }
      this.sparks(h.x, h.y, 10 + Math.min(this.combo, 10), '#fff7b0', 0.9, 20);
      this.shake = Math.max(this.shake, 4);
      this.ev('perfect', { n: this.combo });
    } else {
      this.combo = 0; this.ev('bounce');
    }
    var bv = BOUNCE + Math.min(this.combo, 8) * 14;
    if (spring) { bv *= 1.5; this.shake = Math.max(this.shake, 9); this.sparks(h.x, h.y, 26, '#ffd1f0', 1.3, 26); this.ev('spring'); this.text(h.x, h.y - 150, 'BOING!', '#ff9ad8', 52); }
    h.vy = -bv; h.y = p.y; h.squash = SH.reduce() ? 0.3 : 1;
    this.puff(h.x, h.y, 7, 'puff', 1);
    if (p.type === 'crumble') { p.crumble = 0.001; this.ev('crumble'); this.zap(p, false); }
  };

  // v0.2.1: storm-cloud zap feedback (top landing or underside bonk)
  Game.prototype.stormBottom = function (p) { // world y of the underside of a storm (crumble) cloud
    var img = SH.img && SH.img.storm, w = p.w * 1.22, h = w * (img ? img.height / img.width : 0.36);
    return p.y + h * (1 - 0.2) * 0.82; // a little above the very lowest pixels so the bonk lines up with the visible cloud belly
  };
  Game.prototype.zap = function (p, under) {
    var h = this.hero;
    this.shockT = 0.75; this.zapCount++;
    if (!SH.reduce()) { this.flash = Math.max(this.flash, 0.55); this.flashCol = 'zap'; }
    this.shake = Math.max(this.shake, 14);
    var zx = h.x, zy = under ? h.y - 120 : h.y - 10;
    for (var i = 0; i < (SH.reduce() ? 3 : 7) && this.parts.length < 500; i++) {
      var a = -Math.PI / 2 + (Math.random() - 0.5) * 2.6, len = 70 + Math.random() * 90;
      this.parts.push({ x: zx, y: zy, vx: 0, vy: 0, life: 0.28 + Math.random() * 0.18, max: 0.46, size: len, kind: 'bolt', ang: a, seed: Math.random() * 100, g: 0, rot: 0 });
    }
    this.sparks(zx, zy, 26, '#fff7a8', 1.5, 24);
    this.sparks(zx, zy, 12, '#9fd8ff', 1.2, 18);
    this.text(h.x, h.y - 175, 'ZAP!', '#fff27a', 54);
    this.ev('zap');
    if (p) p.zapFlash = 0.35;
  };

  Game.prototype.kill = function (cause) {
    if (this.state !== 'play') return;
    this.state = 'dying'; this.cause = cause; this.deadT = 0; this.shake = 16; this.flash = 0.6; this.flashCol = ''; this.combo = 0;
    this.hero.vy = cause === 'gull' ? -400 : this.hero.vy; this.timeScale = SH.reduce() ? 1 : 0.45;
    if (this.fx.rocket > 0) { this.fx.rocket = 0; this.ev('rocketoff'); }
    this.ev(cause === 'gull' ? 'hit' : 'fall');
  };

  Game.prototype.grab = function (type, x, y) {
    if (type === 'shield') this.fx.shield = true; else this.fx[type] = PU_DUR[type];
    if (type === 'rocket') { this.ev('rocketgo'); this.hero.vy = -1500; this.shake = 10; }
    else this.ev(type === 'shield' ? 'shield' : 'power');
    this.sparks(x, y, 22, PU_COL[type], 1, 24);
    // v0.2.1: power-up callouts go to a fixed screen-space toast lane (drawn by the HUD) instead of floating in the world
    this.puToast = { s: { rocket: 'ROCKET!', shield: 'SHIELD!', magnet: 'STAR MAGNET!', double: 'DOUBLE POINTS!' }[type], col: PU_COL[type], t: 1.6 };
  };

  Game.prototype.update = function (rdt) {
    var dt = rdt * this.timeScale, h = this.hero, PW = this.PW, i, p;
    this.t += dt;
    if (this.fx.double > 0) this.fx.double -= dt;
    if (this.fx.magnet > 0) this.fx.magnet -= dt;
    if (this.chainT > 0) { this.chainT -= dt; if (this.chainT <= 0) this.starChain = 0; }
    this.shake *= Math.pow(0.0008, dt); this.flash = Math.max(0, this.flash - dt * 1.5);
    if (SH.reduce()) { this.shake = 0; this.flash = 0; }
    if (this.zoneBanner.t > 0) this.zoneBanner.t -= dt;
    if (this.puToast && this.puToast.t > 0) this.puToast.t -= rdt;
    if (this.shockT > 0) this.shockT -= rdt;
    if (this.dazeT > 0) this.dazeT -= rdt;
    if (this.invuln > 0) this.invuln -= rdt;
    h.squash = Math.max(0, h.squash - dt * 4.5);
    // platforms
    for (i = 0; i < this.platforms.length; i++) {
      p = this.platforms[i];
      if (p.type === 'move') p.x = p.home + Math.sin(this.t * p.sp + p.ph) * p.amp;
      if (p.crumble > 0) { p.crumble += dt; if (p.crumble > 0.5) p.dead = true; }
      if (p.zapFlash > 0) p.zapFlash -= dt;
    }
    if (this.state === 'play') this.moveHero(dt);
    else if (this.state === 'dying') {
      h.vy += G0 * dt; h.y += h.vy * dt; h.x += h.vx * 0.25 * dt; this.deadT += rdt;
      if (this.deadT > 1.15) { this.state = 'dead'; this.timeScale = 1; }
    }
    // camera follows hero upward only
    var target = h.y - H * (this.fx.rocket > 0 ? 0.6 : 0.42);
    if (this.state === 'play' && target < this.camY) this.camY += (target - this.camY) * Math.min(1, dt * (this.fx.rocket > 0 ? 9 : 7));
    this.gen(this.camY - H * 1.3);
    // gulls
    if (this.meters > 650 && this.state === 'play') {
      this.gullT -= dt;
      if (this.gullT <= 0) {
        var d = this.diff(); this.gullT = lerp(9, 5, d) * (0.8 + this.rng() * 0.5);
        var side = this.rng() < 0.5 ? -1 : 1;
        this.gulls.push({ x: side < 0 ? -90 : PW + 90, y: this.camY + H * (0.18 + this.rng() * 0.45), dir: -side, speed: 430 + d * 200, warn: 1.4, hit: false, t: 0 });
        this.ev('warn');
      }
    }
    for (i = this.gulls.length - 1; i >= 0; i--) {
      var g = this.gulls[i]; g.t += dt;
      if (g.warn > 0) { g.warn -= dt; if (g.warn <= 0) this.ev('gull'); continue; }
      g.x += g.dir * g.speed * dt;
      if (g.hit) { g.y -= 300 * dt; g.x += g.dir * 200 * dt; }
      else if (this.state === 'play' && Math.abs(g.x - h.x) < 64 && Math.abs((g.y) - (h.y - 60)) < 58) {
        if (this.fx.rocket > 0) { g.hit = true; this.addScore(150); this.sparks(g.x, g.y, 24, '#ffffff', 1.4, 28); this.text(g.x, g.y - 40, 'SMASH! +150', '#ffd27a', 44); this.ev('smash'); this.shake = 12; }
        else if (this.invuln > 0) { /* still blinking after a shield pop: gull passes through harmlessly */ }
        else if (this.fx.shield) {
          // v0.2.1: shield pop gives a short upward mercy bounce, a dazed face and a blinking invulnerability window
          this.fx.shield = false; g.hit = true; this.sparks(h.x, h.y - 60, 24, '#7fd6ff', 1.2, 26); this.ev('shieldpop'); this.shake = 10;
          h.vy = Math.min(h.vy, -820); this.dazeT = 0.9; this.invuln = 1.3; this.mercyCount++;
          this.text(h.x, h.y - 150, 'POP!', '#8fe3ff', 48);
        }
        else this.kill('gull');
      }
      if (g.x < -200 || g.x > PW + 200 || g.y < this.camY - 300 || g.y > this.camY + H + 300) this.gulls.splice(i, 1);
    }
    // stars + items
    var magnet = this.fx.magnet > 0;
    for (i = 0; i < this.stars.length; i++) {
      var s = this.stars[i]; if (s.got) continue;
      var sdx = h.x - s.x, sdy = (h.y - 60) - s.y, dist = Math.sqrt(sdx * sdx + sdy * sdy);
      if (magnet && dist < 420 && this.state === 'play') { var k = Math.min(1, 1100 * dt / Math.max(dist, 1)); s.x += sdx * k; s.y += sdy * k; }
      if (dist < 62 && this.state === 'play') {
        s.got = true; this.starCount++; this.starChain++; this.chainT = 1.6;
        var pts = this.addScore(25); this.text(s.x, s.y - 30, '+' + pts, '#fff27a', 34);
        this.sparks(s.x, s.y, 7, '#ffe060', 0.7, 16); this.ev('star', { n: this.starChain });
      }
    }
    for (i = 0; i < this.items.length; i++) {
      var it = this.items[i]; if (it.got) continue;
      if (this.state === 'play' && Math.abs(it.x - h.x) < 66 && Math.abs(it.y - (h.y - 60)) < 76) { it.got = true; this.grab(it.type, it.x, it.y); }
    }
    // particles/text
    for (i = this.parts.length - 1; i >= 0; i--) {
      var q = this.parts[i]; q.life -= dt; if (q.life <= 0) { this.parts.splice(i, 1); continue; }
      q.vy += q.g * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.rot += dt * 3;
    }
    for (i = this.texts.length - 1; i >= 0; i--) { var tx = this.texts[i]; tx.life -= dt; tx.y -= 60 * dt; if (tx.life <= 0) this.texts.splice(i, 1); }
    // cleanup far below
    var cut = this.camY + H + 500;
    this.platforms = this.platforms.filter(function (p) { return !p.dead && p.y < cut; });
    this.stars = this.stars.filter(function (s) { return !s.got && s.y < cut; });
    this.items = this.items.filter(function (s) { return !s.got && s.y < cut; });
    // zone
    var nz = zoneAt(this.meters);
    if (nz !== this.zone) {
      this.zone = nz; this.zoneBanner = { t: 2.4, name: ZONES[nz].name }; this.ev('zone', { z: nz });
    }
  };

  Game.prototype.moveHero = function (dt) {
    var h = this.hero, PW = this.PW, i, p, g = G0 * ZONES[this.zone].grav, prevY = h.y;
    // v0.2.1: ease vx toward the target direction (skipped while a rocket is steering itself)
    var tgt = h.dir * this.speedX(), maxStep = TURN_ACCEL * dt;
    if (h.vx < tgt) h.vx = Math.min(tgt, h.vx + maxStep); else if (h.vx > tgt) h.vx = Math.max(tgt, h.vx - maxStep);
    h.x += h.vx * dt;
    var lo = HR + 14, hi = PW - HR - 14;
    if (h.x < lo) { h.x = lo; h.dir = 1; h.vx = this.speedX(); this.ev('wall'); this.puff(h.x - 20, h.y - 50, 3, 'puff', 0.5); }
    else if (h.x > hi) { h.x = hi; h.dir = -1; h.vx = -this.speedX(); this.ev('wall'); this.puff(h.x + 20, h.y - 50, 3, 'puff', 0.5); }
    h.tilt += ((h.dir * 0.14 + clamp(h.vy / 9000, -0.06, 0.1) * h.dir) - h.tilt) * Math.min(1, dt * 22); // v0.2.1: snappier lean on turns
    if (this.fx.rocket > 0) {
      this.fx.rocket -= dt; h.vy += (-1500 - h.vy) * Math.min(1, dt * 8); h.y += h.vy * dt;
      if (Math.random() < (SH.reduce() ? 0.35 : 0.9)) this.parts.push({ x: h.x + (Math.random() - 0.5) * 20, y: h.y + 10, vx: (Math.random() - 0.5) * 80, vy: 260 + Math.random() * 200, life: 0.5, max: 0.5, size: 22 + Math.random() * 18, kind: 'flame', g: 0, rot: 0 });
      if (this.fx.rocket <= 0) { h.vy = -900; this.ev('rocketoff'); this.sparks(h.x, h.y, 14, '#ffcf6a', 1, 20); }
    } else {
      h.vy += g * dt; h.y += h.vy * dt;
      if (h.vy > 0) {
        for (i = 0; i < this.platforms.length; i++) {
          p = this.platforms[i];
          if (p.dead || p.crumble > 0.18) continue;
          if (prevY <= p.y + 6 && h.y >= p.y && Math.abs(h.x - p.x) <= p.w / 2 + 16) { this.land(p); break; }
        }
      }
      // v0.2.1: rising up into the underside of a storm cloud gives a one-time zap (lightning, flash, shocked face, zap sound); flight path unchanged
      if (h.vy < 0) {
        var headPrev = prevY - SPRITE_H * 0.86, headNow = h.y - SPRITE_H * 0.86;
        for (i = 0; i < this.platforms.length; i++) {
          p = this.platforms[i];
          if (p.type !== 'crumble' || p.dead || p.crumble > 0 || p.underZapped) continue;
          var bot = this.stormBottom(p);
          if (Math.abs(h.x - p.x) <= p.w * 0.5 + 10 && headPrev >= bot - 2 && headNow <= bot + 14 && headNow > p.y - 4) {
            p.underZapped = true; this.zap(p, true); break;
          }
        }
      }
      if (h.vy < 0 && !SH.reduce() && Math.random() < dt * 40) this.parts.push({ x: h.x + (Math.random() - 0.5) * 40, y: h.y - 20, vx: 0, vy: 40, life: 0.35, max: 0.35, size: 10 + Math.random() * 8, kind: 'trail', g: 0, rot: 0 });
    }
    // altitude / score
    var alt = Math.max(0, -h.y / 10);
    if (alt > this.alt) { this.addScore((alt - this.alt) * 10); this.alt = alt; this.meters = Math.floor(alt); }
    if (h.y > this.camY + H + 90) {
      if (this.fx.shield) { this.fx.shield = false; h.y = this.camY + H - 40; h.vy = -1650; this.sparks(h.x, h.y, 26, '#7fd6ff', 1.3, 26); this.text(h.x, h.y - 120, 'SAVED!', '#8fe3ff', 56); this.ev('shieldpop'); this.shake = 12; }
      else this.kill('fall');
    }
  };

  // ---------------------------------------------------------------- rendering
  function bgDraw(ctx, W, Hh, img, alpha, yOff) {
    var s = Math.max(W / 720, (Hh + 160) / 1280), w = 720 * s, hh = 1280 * s;
    ctx.globalAlpha = alpha; ctx.drawImage(img, (W - w) / 2, (Hh - hh) / 2 + yOff, w, hh); ctx.globalAlpha = 1;
  }
  var CLOUD_LAYERS = [
    { s: 0.10, a: 0.30, sc: 0.62, n: 5, sp: 330 }, { s: 0.22, a: 0.42, sc: 0.9, n: 4, sp: 420 }, { s: 0.55, a: 0.22, sc: 1.7, n: 3, sp: 560 }
  ];
  SH.drawBackground = function (ctx, W, Hh, camY, meters, t, reduce) {
    var I = SH.img, a = zoneAt(meters - 70), b = zoneAt(meters + 70);
    var yOff = clamp(-camY * 0.012, 0, 80) % 80;
    var red = SH.reduce(); yOff = red ? 0 : (Math.sin(camY * 0.0016) * 40);
    bgDraw(ctx, W, Hh, I['bg' + a], 1, yOff);
    if (a !== b) bgDraw(ctx, W, Hh, I['bg' + b], clamp((meters - (ZONES[b].at - 70)) / 140, 0, 1), yOff);
    var cloudA = clamp(1 - (meters - 1100) / 700, 0, 1); // fade clouds out toward space
    var starA = clamp((meters - 1100) / 800, 0, 1);
    if (starA > 0) {
      ctx.fillStyle = '#fff';
      for (var i = 0; i < 70; i++) {
        var par = 0.04 + SH.hash(i + 9) * 0.3, x = SH.hash(i) * W, y = ((SH.hash(i + 33) * (Hh + 60) - camY * par) % (Hh + 60) + (Hh + 60)) % (Hh + 60) - 30;
        var tw = red ? 0.7 : 0.5 + 0.5 * Math.sin(t * (1 + SH.hash(i + 5) * 2) + i);
        ctx.globalAlpha = starA * (0.35 + 0.6 * tw); var sz = 1.5 + SH.hash(i + 71) * 2.5; ctx.fillRect(x, y, sz, sz);
      }
      ctx.globalAlpha = 1;
    }
    if (cloudA > 0 && I.cloud && I.cloud.width > 8) {
      for (var L = 0; L < CLOUD_LAYERS.length; L++) {
        var lay = CLOUD_LAYERS[L], cw = lay.sc * 300, ch = cw * I.cloud.height / I.cloud.width, span = Hh + ch * 2;
        for (var k = 0; k < lay.n; k++) {
          var sx = SH.hash(L * 31 + k * 7.3) * (W + cw) - cw * 0.5 + (red ? 0 : Math.sin(t * 0.07 + k * 2 + L) * 30);
          var sy = (((SH.hash(L * 17 + k * 3.1) * span - camY * lay.s * (red ? 0.35 : 1)) % span) + span) % span - ch;
          ctx.globalAlpha = lay.a * cloudA; ctx.drawImage(I.cloud, sx - cw / 2, sy, cw, ch);
        }
      }
      ctx.globalAlpha = 1;
    }
  };

  function drawCloudPlat(ctx, p, t) {
    var I = SH.img, img, wf, sfc;
    if (p.type === 'crumble') { img = I.storm; wf = 1.22; sfc = 0.2; }
    else if (p.type === 'spring') { img = I.spring; wf = 1.05; sfc = 0.43; }
    else { var zz = zoneAt(-p.y / 10); img = (I.cloudZ && I.cloudZ[zz]) || I.cloud; wf = 1.28; sfc = 0.24; }
    var w = p.w * wf, h = w * img.height / img.width;
    ctx.save(); ctx.translate(p.x, p.y);
    if (p.crumble > 0) {
      var c = p.crumble / 0.5; ctx.globalAlpha = 1 - c; ctx.translate((Math.random() - 0.5) * 6, c * c * 120); ctx.rotate(c * 0.4);
    }
    if (p.type === 'move') { // wind streaks
      ctx.globalAlpha = 0.5; ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      var dirv = Math.cos(t * p.sp + p.ph) >= 0 ? -1 : 1;
      for (var s = 0; s < 3; s++) { var yy = 12 + s * 14, xx = dirv * (w * 0.5 + 10); ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + dirv * (30 - s * 6), yy); ctx.stroke(); }
      ctx.globalAlpha = 1;
    }
    if (p.type === 'spring' && !SH.reduce()) { var pulse = 1 + Math.sin(t * 5 + p.ph) * 0.025; ctx.scale(pulse, 2 - pulse); }
    if (p.type !== 'crumble' && p.type !== 'spring' && zoneAt(-p.y / 10) >= 3) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.22; ctx.drawImage(I.glow, -w * 0.55, -h * 0.2, w * 1.1, h * 0.9); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
    ctx.drawImage(img, -w / 2, -h * sfc, w, h);
    if (p.zapFlash > 0) { // storm cloud flickers electric after a zap
      ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.min(1, p.zapFlash / 0.35) * 0.75;
      ctx.drawImage(I.glow, -w * 0.6, -h * 0.6, w * 1.2, h * 1.6); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    }
    ctx.restore();
  }

  function drawHero(ctx, G, t) {
    var h = G.hero, I = SH.img, img = I.heroJump;
    if (G.fx.rocket > 0) img = I.heroRocket; else if (G.state !== 'play' || h.vy > 420) img = I.heroFall;
    var sh = SPRITE_H, sw = sh * img.width / img.height;
    var sq = h.squash, sx = 1 + sq * 0.28 - clamp(-h.vy / 9000, 0, 0.12), sy = 1 - sq * 0.26 + clamp(-h.vy / 7000, 0, 0.15);
    ctx.save(); ctx.translate(h.x, h.y + 4);
    if (G.state === 'dying') ctx.rotate(SH.reduce() ? 0.35 * h.dir : G.deadT * 6 * h.dir);
    else ctx.rotate(h.tilt);
    ctx.scale(sx * (h.dir > 0 ? -1 : 1), sy);
    if (G.fx.rocket > 0) { ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.55; ctx.drawImage(I.glow, -150, -190, 300, 300); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
    var blink = G.invuln > 0 && !SH.reduce() && Math.floor(G.invuln * 14) % 2 === 0;
    if (blink) ctx.globalAlpha = 0.35;
    if (G.shockT > 0 && Math.floor(G.shockT * 24) % 2 === 0) { ctx.shadowColor = '#fff7a0'; ctx.shadowBlur = 28; }
    ctx.drawImage(img, -sw / 2, -sh, sw, sh);
    ctx.shadowBlur = 0;
    // face overlays are drawn in sprite space (sprite faces left)
    if (G.shockT > 0) { // shocked / zapped: spiky hair-raising jitter, X eyes, zig-zag mouth, crackling arcs
      var fy = -sh * 0.60, ex1 = -sw * 0.13, ex2 = sw * 0.07, er = sh * 0.055;
      ctx.lineCap = 'round';
      ctx.fillStyle = 'rgba(255,255,240,.92)';
      [ex1, ex2].forEach(function (ex) { ctx.beginPath(); ctx.arc(ex, fy, er * 1.5, 0, 7); ctx.fill(); });
      ctx.strokeStyle = '#1b2a55'; ctx.lineWidth = 4;
      [ex1, ex2].forEach(function (ex) { ctx.beginPath(); ctx.moveTo(ex - er, fy - er); ctx.lineTo(ex + er, fy + er); ctx.moveTo(ex + er, fy - er); ctx.lineTo(ex - er, fy + er); ctx.stroke(); });
      var my = fy + sh * 0.13, mx = (ex1 + ex2) / 2;
      ctx.beginPath(); ctx.moveTo(mx - er * 2.2, my); for (var zi = 1; zi <= 4; zi++) ctx.lineTo(mx - er * 2.2 + zi * er * 1.1, my + (zi % 2 ? er * 0.8 : -er * 0.8)); ctx.stroke();
      if (!SH.reduce()) {
        ctx.strokeStyle = '#fff27a'; ctx.lineWidth = 3; ctx.shadowColor = '#9fd8ff'; ctx.shadowBlur = 10;
        for (var ai = 0; ai < 3; ai++) {
          var aa = G.t * 30 + ai * 2.1, ax = Math.cos(aa) * sw * 0.62, ay = -sh * 0.55 + Math.sin(aa) * sh * 0.5;
          ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax + 10, ay - 8); ctx.lineTo(ax + 4, ay - 16); ctx.lineTo(ax + 16, ay - 24); ctx.stroke();
        }
        ctx.shadowBlur = 0;
      }
    } else if (G.dazeT > 0) { // dazed after a shield pop: little circling stars over the head (keeps the funny surprised face)
      var da = SH.reduce() ? 0 : G.t * 7;
      for (var di = 0; di < 3; di++) {
        var dang = da + di * 2.094, dxs = Math.cos(dang) * sw * 0.34, dys = -sh * 1.02 + Math.sin(dang) * sh * 0.07;
        ctx.save(); ctx.translate(dxs, dys); ctx.globalAlpha = (blink ? 0.5 : 1) * clamp(G.dazeT / 0.3, 0, 1);
        ctx.drawImage(I.star, -13, -13, 26, 26); ctx.restore();
      }
    }
    ctx.globalAlpha = 1;
    ctx.restore();
    if (G.fx.shield) {
      var pulse = 1 + Math.sin(t * 6) * 0.04, r = 92 * pulse;
      ctx.save(); ctx.translate(h.x, h.y - 62);
      var g = ctx.createRadialGradient(0, 0, r * 0.4, 0, 0, r); g.addColorStop(0, 'rgba(120,210,255,0.05)'); g.addColorStop(1, 'rgba(120,210,255,0.5)');
      ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(210,245,255,0.9)'; ctx.stroke();
      ctx.beginPath(); ctx.arc(-r * 0.35, -r * 0.4, r * 0.25, 3.6, 4.6); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.stroke();
      ctx.restore();
    }
  }

  SH.drawWorld = function (ctx, G, t) {
    var I = SH.img, i;
    for (i = 0; i < G.platforms.length; i++) { var p = G.platforms[i]; if (p.y > G.camY - 200 && p.y < G.camY + H + 200) drawCloudPlat(ctx, p, t); }
    // stars
    for (i = 0; i < G.stars.length; i++) {
      var s = G.stars[i]; if (s.got || s.y < G.camY - 80 || s.y > G.camY + H + 80) continue;
      var pul = 1 + Math.sin(t * 5 + s.ph) * 0.09, sz = 58 * pul;
      ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.5; ctx.drawImage(I.glow, s.x - 50, s.y - 50, 100, 100); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
      ctx.save(); ctx.translate(s.x, s.y + Math.sin(t * 3 + s.ph) * 4); ctx.rotate(Math.sin(t * 2 + s.ph) * 0.2); ctx.drawImage(I.star, -sz / 2, -sz / 2, sz, sz); ctx.restore();
    }
    for (i = 0; i < G.items.length; i++) {
      var it = G.items[i]; if (it.got || it.y < G.camY - 100 || it.y > G.camY + H + 100) continue;
      var by = it.y + Math.sin(t * 3 + it.ph) * 8;
      ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.6; ctx.drawImage(I.glow, it.x - 80, by - 80, 160, 160); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(I[PU_IMG[it.type]], it.x - 40, by - 40, 80, 80);
    }
    for (i = 0; i < G.gulls.length; i++) {
      var gl = G.gulls[i], gi = I.gull, gw = 190, gh = gw * gi.height / gi.width;
      if (gl.warn > 0) { // warning marker on the edge
        var ex = gl.dir > 0 ? 44 : G.PW - 44, bl = (Math.floor(t * 8) % 2) ? 1 : 0.45;
        ctx.save(); ctx.globalAlpha = bl; ctx.translate(ex, gl.y); ctx.fillStyle = '#ffd21a'; ctx.strokeStyle = '#7a1a00'; ctx.lineWidth = 6; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(34, 28); ctx.lineTo(-34, 28); ctx.closePath(); ctx.stroke(); ctx.fill();
        ctx.fillStyle = '#7a1a00'; ctx.font = '40px "Lilita One", sans-serif'; ctx.textAlign = 'center'; ctx.fillText('!', 0, 22); ctx.restore(); continue;
      }
      ctx.save(); ctx.translate(gl.x, gl.y + Math.sin(t * 9 + i) * 6); ctx.scale(gl.dir > 0 ? 1 : -1, 1); if (gl.hit) ctx.rotate(0.5 + t * 8);
      ctx.drawImage(gi, -gw / 2, -gh / 2, gw, gh); ctx.restore();
    }
    drawHero(ctx, G, t);
    // particles
    for (i = 0; i < G.parts.length; i++) {
      var q = G.parts[i], a = clamp(q.life / q.max, 0, 1);
      if (q.kind === 'puff') {
        ctx.globalAlpha = a * 0.8; var r = q.size * (1.6 - a * 0.6); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(q.x, q.y, r, 0, 7); ctx.fill();
      } else if (q.kind === 'spark') {
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a; ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.rot);
        var ss = q.size * (0.5 + a); ctx.drawImage(I.spark, -ss / 2, -ss / 2, ss, ss); ctx.restore();
        ctx.globalAlpha = a * 0.5; ctx.drawImage(I.glow, q.x - ss, q.y - ss, ss * 2, ss * 2); ctx.globalCompositeOperation = 'source-over';
      } else if (q.kind === 'flame') {
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a; var fr = q.size * (0.6 + a * 0.6);
        ctx.fillStyle = a > 0.5 ? '#ffe27a' : '#ff6a2a'; ctx.beginPath(); ctx.arc(q.x, q.y, fr, 0, 7); ctx.fill(); ctx.globalCompositeOperation = 'source-over';
      } else if (q.kind === 'bolt') {
        ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a;
        ctx.strokeStyle = '#fffbd0'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.shadowColor = '#8fd0ff'; ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.moveTo(q.x, q.y);
        for (var sgi = 1; sgi <= 5; sgi++) {
          var fr = sgi / 5, off = (SH.hash(q.seed + sgi) - 0.5) * 26 * (sgi < 5 ? 1 : 0);
          ctx.lineTo(q.x + Math.cos(q.ang) * q.size * fr + Math.cos(q.ang + 1.57) * off, q.y + Math.sin(q.ang) * q.size * fr + Math.sin(q.ang + 1.57) * off);
        }
        ctx.stroke(); ctx.shadowBlur = 0; ctx.globalCompositeOperation = 'source-over';
      } else if (q.kind === 'trail') {
        ctx.globalAlpha = a * 0.35; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(q.x, q.y, q.size * a + 3, 0, 7); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    for (i = 0; i < G.texts.length; i++) {
      var tx = G.texts[i], ta = clamp(tx.life / 0.4, 0, 1), pop = 1 + clamp((tx.max - tx.life) * -4 + 0.5, 0, 0.5) * 0;
      ctx.save(); ctx.globalAlpha = ta; ctx.font = tx.size + 'px "Lilita One", Arial Black, sans-serif'; ctx.textAlign = 'center'; ctx.lineJoin = 'round';
      var halfW = ctx.measureText(tx.s).width / 2 + 8, txx = clamp(tx.x, halfW, G.PW - halfW); // keep popup text inside the play column
      // v0.2.1: floating popups (PERFECT, +25, ...) never sit on top of the zone banner lane or the power-up toast lane
      var tyy = tx.y, sy = tx.y - G.camY, th = tx.size * 0.6;
      if (G.zoneBanner.t > 0 && sy + th > 244 && sy - th < 376) tyy = G.camY + 384 + th;
      if (G.puToast && G.puToast.t > 0 && sy + th > 414 && sy + th > 432 && sy - th < 508) tyy = Math.max(tyy, G.camY + 508 + th);
      ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(10,40,100,.9)'; ctx.strokeText(tx.s, txx, tyy); ctx.fillStyle = tx.col; ctx.fillText(tx.s, txx, tyy); ctx.restore();
      continue;
    }
  };

  SH.Game = Game; SH.zoneAt = zoneAt; SH.PU_IMG = PU_IMG; SH.PU_COL = PU_COL; SH.PU_DUR = PU_DUR;
  SH.HERO_H = SPRITE_H;
})();
