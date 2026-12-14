/* Skye Hop - main loop, view scaling, screen manager. Made by Retrogamingdad. */
(function () {
  'use strict';
  var SH = window.SH, H = SH.H;
  var canvas = document.getElementById('c'), ctx = canvas.getContext('2d');
  SH.session = {};
  SH.query = (function () { var o = {}; location.search.replace(/[?&]([^=&]+)=?([^&]*)/g, function (m, k, v) { o[k] = decodeURIComponent(v); }); return o; })();
  var cur = null, curName = '', pend = null, fade = 0, loading = 0, ready = false, last = 0;

  function resize() {
    var v = SH.view, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var cw = window.innerWidth, ch = window.innerHeight;
    canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr);
    v.cw = cw; v.ch = ch; v.dpr = dpr; v.scale = ch / H; v.H = H; v.W = cw / v.scale;
    v.PW = v.W <= 900 ? v.W : 780; v.ox = (v.W - v.PW) / 2;
    if (SH.session.G) SH.session.G.PW = v.PW;
  }
  window.addEventListener('resize', resize); resize();

  SH.toggleFullscreen = function () {
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen).call(document.documentElement);
    } catch (e) {}
  };

  SH.go = function (name, args) { if (pend) return; pend = { name: name, args: args, t: 0 }; };
  function swap(name, args) {
    if (cur && cur.leave) cur.leave();
    curName = name; cur = SH.screens[name]; SH.input.last = performance.now();
    if (cur.enter) cur.enter(args || {});
  }
  SH.onIntent = function (n) {
    if (!ready || !cur) return;
    if (n === 'pause' && curName !== 'play') n = 'back';
    if (cur.intent) cur.intent(n);
  };
  SH.onRawKey = function (e) { return ready && cur && cur.rawKey ? cur.rawKey(e) : false; };
  SH.onPointer = function (x, y, type) {
    if (!ready || !cur || (pend && type === 'down')) return;
    if (cur.pointer) cur.pointer(x - SH.view.ox, y, type);
  };
  SH.onBlur = function () { if (cur && cur.blur) cur.blur(); };
  SH.input.attach(canvas);

  function frame(now) {
    requestAnimationFrame(frame);
    var dt = Math.min(0.1, (now - last) / 1000 || 0); last = now;
    SH.input.poll();
    var v = SH.view;
    ctx.setTransform(v.dpr * v.scale, 0, 0, v.dpr * v.scale, 0, 0);
    if (!ready) {
      ctx.fillStyle = '#1a5fb4'; ctx.fillRect(0, 0, v.W, H);
      SH.ui.txt(ctx, 'SKYE HOP', v.W / 2, 560, 120, '#ffe27a', { sw: 16 });
      ctx.fillStyle = 'rgba(0,0,0,.35)'; SH.roundRect(ctx, v.W / 2 - 200, 680, 400, 26, 13); ctx.fill();
      ctx.fillStyle = '#ffe27a'; SH.roundRect(ctx, v.W / 2 - 200, 680, Math.max(26, 400 * loading), 26, 13); ctx.fill();
      return;
    }
    // update (small steps keep physics stable)
    var n = Math.max(1, Math.ceil(dt / (1 / 90))), sd = dt / n;
    for (var i = 0; i < n; i++) cur.update(sd);
    if (pend) {
      pend.t += dt; fade = Math.min(1, pend.t / 0.16);
      if (pend.t >= 0.16) { var p = pend; pend = null; swap(p.name, p.args); fade = 1; }
    } else if (fade > 0) fade = Math.max(0, fade - dt / 0.2);
    ctx.save(); ctx.translate(v.ox, 0); cur.draw(ctx); ctx.restore();
    if (fade > 0) { ctx.fillStyle = 'rgba(8,30,80,' + fade + ')'; ctx.fillRect(0, 0, v.W, H); }
  }
  requestAnimationFrame(frame);

  SH.loadFont().then(function () {
    return SH.loadArt(function (p) { loading = p; });
  }).then(function () {
    ready = true; swap(SH.query.screen && SH.screens[SH.query.screen] ? SH.query.screen : 'title');
    SH.audio.applyVol();
  });

  // handy for tests
  SH.debug = { cur: function () { return curName; }, screen: function () { return cur; }, ready: function () { return ready; } };
})();
