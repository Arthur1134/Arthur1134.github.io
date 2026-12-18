/* Skye Hop - core helpers. Made by Retrogamingdad. */
(function () {
  'use strict';
  var SH = window.SH = window.SH || {};
  SH.VERSION = '0.2.1';
  SH.ATTRACT_IDLE = 14; // v0.2.1: title-screen idle seconds before the attract demo (was 30)
  SH.H = 1280; // logical height; logical width depends on the window aspect
  SH.view = { W: 720, H: 1280, PW: 720, ox: 0, scale: 1, cw: 720, ch: 1280, dpr: 1 };
  SH.clamp = function (v, a, b) { return v < a ? a : (v > b ? b : v); };
  SH.lerp = function (a, b, t) { return a + (b - a) * t; };
  SH.rng = function (seed) { // mulberry32
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  SH.hash = function (n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  SH.fmt = function (n) { return String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
  // reduced-motion option: true when the player turned it on (or their system asks for it)
  SH.reduce = function () { return !!(SH.store && SH.store.settings && SH.store.settings.reduce); };
  SH.pulse = function (t, speed) { return SH.reduce() ? 1 : 0.5 + 0.5 * Math.sin(t * speed); };
  SH.errors = [];
  window.addEventListener('error', function (e) { SH.errors.push(String(e.message)); });
})();
