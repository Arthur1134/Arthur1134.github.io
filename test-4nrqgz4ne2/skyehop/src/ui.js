/* Skye Hop - UI helpers: text, buttons, menus, logo, side panels. */
(function () {
  'use strict';
  var SH = window.SH, clamp = SH.clamp;
  var U = SH.ui = {};
  var FONT = '"Lilita One", "Arial Black", Impact, sans-serif';
  U.font = function (s) { return s + 'px ' + FONT; };

  U.txt = function (ctx, s, x, y, size, fill, o) {
    o = o || {};
    ctx.save();
    ctx.font = U.font(size); ctx.textAlign = o.align || 'center'; ctx.textBaseline = o.base || 'middle'; ctx.lineJoin = 'round';
    if (o.alpha != null) ctx.globalAlpha = o.alpha;
    var sw = o.sw != null ? o.sw : Math.max(3, size * 0.16);
    if (sw > 0) { ctx.lineWidth = sw; ctx.strokeStyle = o.stroke || 'rgba(8,36,92,.92)'; ctx.strokeText(s, x, y + (o.shadow ? 0 : 0)); }
    ctx.fillStyle = fill || '#fff'; ctx.fillText(s, x, y);
    ctx.restore();
  };
  U.measure = function (ctx, s, size) { ctx.save(); ctx.font = U.font(size); var w = ctx.measureText(s).width; ctx.restore(); return w; };

  var COLORS = {
    green: ['#8cec52', '#2fa21f', '#1b6a12'], blue: ['#78ccff', '#2a80e2', '#1b57a9'], orange: ['#ffc24d', '#f07a10', '#a8480a'],
    red: ['#ff8a7a', '#d62a2a', '#8a1414'], gold: ['#fff08a', '#f0b000', '#a86f00'], dark: ['#5a6b8f', '#34456b', '#1f2b48']
  };
  U.pill = function (ctx, x, y, w, h, col, focus, t) {
    var c = COLORS[col] || COLORS.blue, r = h * 0.3, lip = Math.max(5, h * 0.07);
    ctx.save();
    if (focus) { ctx.shadowColor = 'rgba(255,255,255,.95)'; ctx.shadowBlur = 22 + (SH.reduce() ? 0 : Math.sin(t * 8) * 6); }
    SH.roundRect(ctx, x, y + lip, w, h, r); ctx.fillStyle = c[2]; ctx.fill();
    ctx.shadowBlur = 0;
    SH.roundRect(ctx, x, y, w, h, r);
    var g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, c[0]); g.addColorStop(1, c[1]); ctx.fillStyle = g; ctx.fill();
    ctx.lineWidth = focus ? 5 : 3; ctx.strokeStyle = focus ? '#fff' : 'rgba(8,36,92,.55)'; ctx.stroke();
    SH.roundRect(ctx, x + 6, y + 5, w - 12, h * 0.42, r * 0.7); ctx.fillStyle = 'rgba(255,255,255,.26)'; ctx.fill();
    ctx.restore();
  };

  // ---- Menu: vertical list of rows (button / toggle / slider / key)
  function Menu(items) { this.items = items; this.focus = 0; this.rects = []; this.drag = -1; this.t = 0; }
  Menu.prototype.vis = function () { return this.items.filter(function (i) { return !i.hidden; }); };
  Menu.prototype.step = function (d) {
    var n = this.items.length, f = this.focus;
    for (var k = 0; k < n; k++) { f = (f + d + n) % n; if (!this.items[f].hidden && this.items[f].kind !== 'info') break; }
    this.focus = f;
  };
  Menu.prototype.intent = function (name) {
    var it = this.items[this.focus];
    if (name === 'up') { this.step(-1); SH.audio.sfx('move'); return true; }
    if (name === 'down') { this.step(1); SH.audio.sfx('move'); return true; }
    if (!it) return false;
    if (name === 'left' || name === 'right') {
      var d = name === 'left' ? -1 : 1;
      if (it.kind === 'slider') { it.set(clamp(Math.round((it.val() + d * 0.1) * 10) / 10, 0, 1)); SH.audio.sfx('move'); return true; }
      if (it.kind === 'toggle') { it.act(); SH.audio.sfx('click'); return true; }
      return false;
    }
    if (name === 'action') { if (it.kind === 'slider') { return true; } SH.audio.sfx('click'); if (it.act) it.act(); return true; }
    return false;
  };
  Menu.prototype.pointer = function (x, y, type) {
    var i, r;
    if (type === 'up') { this.drag = -1; return false; }
    if (type === 'drag' && this.drag >= 0) { this.setSlider(this.drag, x); return true; }
    for (i = 0; i < this.rects.length; i++) {
      r = this.rects[i]; if (!r || this.items[i].hidden || this.items[i].kind === 'info') continue;
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 8) {
        if (type === 'move') { if (this.focus !== i) { this.focus = i; } return true; }
        if (type === 'down') {
          this.focus = i; var it = this.items[i];
          if (it.kind === 'slider') { this.drag = i; this.setSlider(i, x); } else { SH.audio.sfx('click'); if (it.act) it.act(); }
          return true;
        }
      }
    }
    return false;
  };
  Menu.prototype.setSlider = function (i, x) {
    var r = this.rects[i], it = this.items[i]; if (!r || it.kind !== 'slider') return;
    var bx = r.x + r.w * 0.5, bw = r.w * 0.42; it.set(clamp(Math.round((x - bx) / bw * 20) / 20, 0, 1));
  };
  Menu.prototype.draw = function (ctx, cx, y, w, gap, t) {
    this.t = t; this.rects = [];
    for (var i = 0; i < this.items.length; i++) {
      var it = this.items[i];
      if (it.hidden) { this.rects.push(null); continue; }
      var h = it.h || 76, x = cx - w / 2, f = (i === this.focus) && it.kind !== 'info';
      this.rects.push({ x: x, y: y, w: w, h: h });
      if (it.kind === 'info') { U.txt(ctx, it.label, cx, y + h / 2, it.size || 30, it.fill || '#fff'); y += h + gap; continue; }
      var col = it.color || (it.kind === 'button' ? 'blue' : 'dark');
      var sc = f ? 1.025 : 1;
      ctx.save(); ctx.translate(cx, y + h / 2); ctx.scale(sc, sc); ctx.translate(-cx, -(y + h / 2));
      U.pill(ctx, x, y, w, h, col, f, t);
      var fs = it.size || Math.min(44, h * 0.52);
      if (it.kind === 'button') U.txt(ctx, it.label, cx, y + h * 0.5, fs, '#fff');
      else {
        U.txt(ctx, it.label, x + 28, y + h * 0.5, fs * 0.82, '#fff', { align: 'left' });
        if (it.kind === 'toggle') U.txt(ctx, it.get(), x + w - 28, y + h * 0.5, fs * 0.9, it.get() === 'ON' ? '#b6ff8a' : '#ffb0a0', { align: 'right' });
        else if (it.kind === 'key') U.txt(ctx, it.get(), x + w - 28, y + h * 0.5, fs * 0.82, it.capturing ? '#ffe27a' : '#bfe6ff', { align: 'right' });
        else if (it.kind === 'slider') {
          var bx = x + w * 0.5, bw = w * 0.42, by = y + h * 0.5, v = it.val();
          SH.roundRect(ctx, bx, by - 9, bw, 18, 9); ctx.fillStyle = 'rgba(5,25,70,.65)'; ctx.fill();
          SH.roundRect(ctx, bx, by - 9, Math.max(18, bw * v), 18, 9); ctx.fillStyle = '#ffe27a'; ctx.fill();
          ctx.beginPath(); ctx.arc(bx + bw * v, by, 20, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#1b57a9'; ctx.stroke();
        }
      }
      ctx.restore();
      y += h + gap;
    }
    return y;
  };
  U.Menu = Menu;

  // ---- logo
  var logoBase = null, logoTmp = null, LW = 1040, LH = 360, LOX = 520, LOY = 160;
  function paintLogo(ctx) {
    var size = 150, text = 'SKYE HOP';
    ctx.font = U.font(size); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.lineWidth = 30; ctx.strokeStyle = '#052a63'; ctx.strokeText(text, 0, 8);
    ctx.lineWidth = 22; ctx.strokeStyle = '#0b4fb0'; ctx.strokeText(text, 0, 0);
    var g = ctx.createLinearGradient(0, -size * 0.5, 0, size * 0.5); g.addColorStop(0, '#fffbb8'); g.addColorStop(0.45, '#ffd22a'); g.addColorStop(1, '#ff8a00');
    ctx.fillStyle = g; ctx.fillText(text, 0, 0);
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.strokeText(text, 0, -2);
    // ribbon
    var rt = "THE SKY'S THE LIMIT", rw = U.measure(ctx, rt, 46) + 70;
    ctx.translate(0, 96);
    SH.roundRect(ctx, -rw / 2, -34, rw, 68, 20); ctx.fillStyle = '#052a63'; ctx.fill();
    SH.roundRect(ctx, -rw / 2 + 5, -31, rw - 10, 58, 16); var rg = ctx.createLinearGradient(0, -31, 0, 27); rg.addColorStop(0, '#59b8ff'); rg.addColorStop(1, '#1f6fd6'); ctx.fillStyle = rg; ctx.fill();
    ctx.font = U.font(46); ctx.lineWidth = 7; ctx.strokeStyle = '#052a63'; ctx.strokeText(rt, 0, -2); ctx.fillStyle = '#fff'; ctx.fillText(rt, 0, -2);
  }
  // logo with a slow shine sweep (the sweep and the wobble are skipped with reduced motion)
  U.logo = function (ctx, cx, y, maxW, t) {
    if (!logoBase) {
      logoBase = SH.mk(LW, LH, function (c) { c.translate(LOX, LOY); paintLogo(c); });
      logoTmp = SH.mk(LW, LH, function () {});
    }
    var w = U.measure(ctx, 'SKYE HOP', 150), sc = Math.min(1, maxW / (w + 30)), red = SH.reduce(), src = logoBase;
    if (!red) {
      var c2 = logoTmp.getContext('2d'); c2.globalCompositeOperation = 'source-over'; c2.clearRect(0, 0, LW, LH); c2.drawImage(logoBase, 0, 0);
      var ph = (t % 4.2) / 4.2, bx = -200 + ph * (LW + 400); // the band is idle for part of the loop
      c2.globalCompositeOperation = 'source-atop';
      var g = c2.createLinearGradient(bx - 90, 0, bx + 90, 160); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,.8)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      c2.fillStyle = g; c2.fillRect(0, 0, LW, LH); c2.globalCompositeOperation = 'source-over'; src = logoTmp;
    }
    ctx.save(); ctx.translate(cx, y); ctx.scale(sc, sc); if (!red) ctx.rotate(Math.sin(t * 1.3) * 0.012);
    ctx.drawImage(src, -LOX, -LOY); ctx.restore();
  };
  // ---- QR code (pre-computed in qr-data.js)
  var qrCanvas = null;
  U.qr = function (ctx, x, y, size) { // draws a white card with the QR centred in it; size = card size
    var Q = SH.QR; if (!Q) return;
    if (!qrCanvas) {
      var sc = 8, q = 4, N = Q.n + q * 2;
      qrCanvas = SH.mk(N * sc, N * sc, function (c, w, h) {
        c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.fillStyle = '#041a42';
        for (var r = 0; r < Q.n; r++) for (var k = 0; k < Q.n; k++) if (Q.rows[r].charAt(k) === '1') c.fillRect((k + q) * sc, (r + q) * sc, sc, sc);
      });
    }
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6;
    SH.roundRect(ctx, x, y, size, size, size * 0.04); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore();
    ctx.drawImage(qrCanvas, x, y, size, size);
  };
  U.qrPanel = function (ctx, x, y, w) {
    var qs = w - 110, h = qs + 138; U.panel(ctx, x, y, w, h, 'PLAY ON YOUR PHONE');
    U.qr(ctx, x + 55, y + 78, qs);
    U.txt(ctx, 'Scan with your camera', x + w / 2, y + 78 + qs + 34, 28, '#fff', { sw: 5 });
    return h;
  };

  // ---- side panels for wide (booth) screens
  U.panel = function (ctx, x, y, w, h, title) {
    SH.roundRect(ctx, x, y, w, h, 28); ctx.fillStyle = 'rgba(6,30,86,.62)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.stroke();
    U.txt(ctx, title, x + w / 2, y + 48, Math.min(40, (w - 30) / (title.length * 0.5)), '#ffe27a');
  };
  U.sidePanels = function (ctx, mode, extra) {
    var v = SH.view, side = (v.W - v.PW) / 2;
    if (side < 300) return;
    var pw = Math.min(400, side - 50), lx = (side - pw) / 2, rx = v.W - side + (side - pw) / 2, y = 150, i;
    ctx.save(); ctx.translate(-v.ox, 0); // draw in absolute screen coordinates
    U.panel(ctx, lx, y, pw, 600, 'HOW TO PLAY');
    var tips = [['TAP / SPACE / A', 'Turn around in mid-air'], ['LAND IN THE MIDDLE', 'PERFECT bounces build a combo'], ['GRAB STARS', 'And power-ups: rocket, shield, magnet, x2'], ['DODGE THE STORM GULLS', 'They show a warning first']];
    for (i = 0; i < tips.length; i++) {
      U.txt(ctx, tips[i][0], lx + 28, y + 116 + i * 118, 30, '#fff', { align: 'left' });
      wrap(ctx, tips[i][1], lx + 28, y + 152 + i * 118, pw - 56, 24, 'rgba(220,240,255,.95)');
    }
    U.panel(ctx, rx, y, pw, 600, 'TOP SKYHOPPERS');
    if (mode === 'title' || mode === 'over') U.qrPanel(ctx, rx, y + 620, pw);
    var sc = SH.store.scores;
    for (i = 0; i < Math.min(8, sc.length); i++) {
      var hl = extra && extra.hl === i, yy = y + 104 + i * 62;
      if (hl) { SH.roundRect(ctx, rx + 12, yy - 26, pw - 24, 54, 14); ctx.fillStyle = 'rgba(255,226,122,.35)'; ctx.fill(); }
      U.txt(ctx, (i + 1) + '.', rx + 30, yy, 30, '#bfe6ff', { align: 'left', sw: 4 });
      U.txt(ctx, sc[i].n, rx + 90, yy, 32, '#fff', { align: 'left', sw: 4 });
      U.txt(ctx, SH.fmt(sc[i].s), rx + pw - 28, yy, 32, '#ffe27a', { align: 'right', sw: 4 });
    }
    ctx.restore();
  };
  function wrap(ctx, s, x, y, maxW, size, fill) {
    ctx.save(); ctx.font = U.font(size); var words = s.split(' '), line = '', yy = y;
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) { U.txt(ctx, line, x, yy, size, fill, { align: 'left', sw: 3 }); yy += size * 1.25; line = words[i]; } else line = test;
    }
    if (line) U.txt(ctx, line, x, yy, size, fill, { align: 'left', sw: 3 });
    ctx.restore(); return yy;
  }
  U.wrap = wrap;

  // column frame on wide screens
  U.frame = function (ctx) {
    var v = SH.view, side = (v.W - v.PW) / 2;
    if (side < 4) return;
    ctx.save(); ctx.translate(-v.ox, 0);
    ctx.fillStyle = 'rgba(3,14,44,.42)'; ctx.fillRect(0, 0, side, v.H); ctx.fillRect(v.W - side, 0, side, v.H);
    ctx.fillStyle = 'rgba(255,255,255,.65)'; ctx.fillRect(side - 3, 0, 3, v.H); ctx.fillRect(v.W - side, 0, 3, v.H);
    ctx.restore();
  };
})();
