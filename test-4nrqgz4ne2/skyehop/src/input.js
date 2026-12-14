/* Skye Hop - input: keyboard (rebindable), gamepad, pointer/touch. */
(function () {
  'use strict';
  var SH = window.SH;
  var I = SH.input = { padPrev: {}, last: 0, captureFn: null, down: {} };
  var NAV = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right' };

  I.keyName = function (code) {
    if (!code) return '?';
    if (code === 'Space') return 'SPACE';
    if (code.indexOf('Key') === 0) return code.slice(3);
    if (code.indexOf('Digit') === 0) return code.slice(5);
    if (code.indexOf('Arrow') === 0) return code.slice(5).toUpperCase();
    if (code.indexOf('Numpad') === 0) return 'NUM ' + code.slice(6).toUpperCase();
    if (code === 'Escape') return 'ESC';
    return code.replace('Left', ' L').replace('Right', ' R').toUpperCase();
  };
  function fire(name, src) { I.last = performance.now(); if (SH.onIntent) SH.onIntent(name, src); }

  window.addEventListener('keydown', function (e) {
    SH.audio.init(); SH.audio.ensureMusic();
    I.last = performance.now();
    if (I.captureFn) { e.preventDefault(); I.captureFn(e.code); return; }
    if (e.code === 'F11') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var block = e.code === 'Space' || e.code.indexOf('Arrow') === 0 || e.code === 'Tab' || e.code === 'Backspace';
    if (block) e.preventDefault();
    if (e.repeat) return;
    I.down[e.code] = true;
    var k = SH.store.settings.keys;
    if (SH.onRawKey && SH.onRawKey(e)) { e.preventDefault(); return; }
    if (e.code === 'KeyF') { SH.toggleFullscreen(); return; }
    if (e.code === 'KeyM') { SH.audio.toggleMute(); return; }
    if (e.code === k.action || e.code === k.action2 || e.code === 'Enter' || e.code === 'NumpadEnter') { e.preventDefault(); fire('action', 'key'); return; }
    if (e.code === k.pause || e.code === 'KeyP') { fire('pause', 'key'); return; }
    if (e.code === 'Escape' || e.code === 'Backspace') { fire('back', 'key'); return; }
    if (NAV[e.code]) fire(NAV[e.code], 'key');
  });
  window.addEventListener('keyup', function (e) { delete I.down[e.code]; });

  // gamepad (A = action, B = back, Start = pause, dpad / left stick = navigate)
  I.poll = function () {
    var pads = navigator.getGamepads ? navigator.getGamepads() : [];
    var cur = {};
    for (var i = 0; i < pads.length; i++) {
      var p = pads[i]; if (!p || !p.connected) continue;
      var b = p.buttons, ax = p.axes || [];
      function bp(n) { return b[n] && (b[n].pressed || b[n].value > 0.6); }
      if (bp(0)) cur.action = 1;
      if (bp(1)) cur.back = 1;
      if (bp(9)) cur.pause = 1;
      if (bp(12) || ax[1] < -0.6) cur.up = 1;
      if (bp(13) || ax[1] > 0.6) cur.down = 1;
      if (bp(14) || ax[0] < -0.6) cur.left = 1;
      if (bp(15) || ax[0] > 0.6) cur.right = 1;
      if (bp(2) || bp(3)) cur.action = 1; // X / Y also work as the one button
    }
    var any = false;
    for (var k in cur) { any = true; if (!I.padPrev[k]) { SH.audio.init(); SH.audio.ensureMusic(); fire(k, 'pad'); } }
    I.padPrev = cur;
    return any;
  };

  // pointer / touch
  I.attach = function (canvas) {
    function pos(e) {
      var r = canvas.getBoundingClientRect(), v = SH.view;
      return { x: (e.clientX - r.left) / r.width * v.W, y: (e.clientY - r.top) / r.height * v.H };
    }
    canvas.addEventListener('pointerdown', function (e) {
      e.preventDefault(); SH.audio.init(); SH.audio.ensureMusic(); I.last = performance.now();
      try { canvas.setPointerCapture(e.pointerId); } catch (x) {}
      var p = pos(e); I.ptr = p; I.isDown = true;
      if (SH.onPointer) SH.onPointer(p.x, p.y, 'down');
    }, { passive: false });
    canvas.addEventListener('pointermove', function (e) {
      var p = pos(e); I.ptr = p;
      if (SH.onPointer) SH.onPointer(p.x, p.y, I.isDown ? 'drag' : 'move');
    });
    function up(e) { var p = pos(e); I.isDown = false; if (SH.onPointer) SH.onPointer(p.x, p.y, 'up'); }
    canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    window.addEventListener('blur', function () { if (SH.onBlur) SH.onBlur(); });
    document.addEventListener('visibilitychange', function () { if (document.hidden && SH.onBlur) SH.onBlur(); });
  };
})();
