/* Skye Hop - the little autopilot used by attract/demo mode and by the balance simulation. */
(function () {
  'use strict';
  var SH = window.SH;
  // skill: 0.6 sloppy ... 1 ok ... 2.2 great. Looks at the next cloud and turns toward it with a little human-like noise.
  function Bot(seed, skill) { this.rng = SH.rng((seed >>> 0) * 7 + 1); this.skill = skill || 1; this.cool = 0; }
  Bot.prototype.step = function (G, dt) {
    this.cool -= dt;
    if (this.cool > 0 || G.state !== 'play') return false;
    var h = G.hero, tgt = null, best = 1e9, i, p, dy;
    for (i = 0; i < G.platforms.length; i++) {
      p = G.platforms[i]; if (p.dead) continue; dy = p.y - h.y;
      if (h.vy > 0) { if (dy > 0 && dy < best) { best = dy; tgt = p; } }
      else if (dy < 0 && -dy < best && -dy > 40) { best = -dy; tgt = p; }
    }
    if (!tgt) return false;
    var dx = tgt.x - h.x, noise = (this.rng() - 0.5) * 2 * (140 / this.skill);
    if ((dx + noise) * h.dir < -18) { G.flip(); this.cool = 0.16 + this.rng() * 0.12 / this.skill; return true; }
    return false;
  };
  SH.Bot = Bot;
})();
