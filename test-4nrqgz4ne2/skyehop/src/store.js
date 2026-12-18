/* Skye Hop - settings + leaderboard (localStorage keys have no periods). */
(function () {
  'use strict';
  var SH = window.SH;
  var K_SCORES = 'skyClimber_v1_scores';
  var K_SET = 'skyClimber_v1_settings';
  var mem = {};
  function get(k) { try { var s = window.localStorage.getItem(k); if (s == null) return mem[k] || null; return JSON.parse(s); } catch (e) { return mem[k] || null; } }
  function set(k, v) { mem[k] = v; try { window.localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function sysReduce() { try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } }
  var DEF_KEYS = { action: 'Space', action2: 'Enter', pause: 'Escape' };
  var seeds = [
    { n: 'SKY', s: 26000, m: 1500, seed: 1 }, { n: 'PIP', s: 18000, m: 1100, seed: 1 },
    { n: 'ZAP', s: 12000, m: 800, seed: 1 }, { n: 'MOE', s: 7500, m: 520, seed: 1 },
    { n: 'LEE', s: 4000, m: 300, seed: 1 }
  ];
  var st = SH.store = {};
  var saved = get(K_SET) || {};
  st.settings = {
    music: typeof saved.music === 'number' ? saved.music : 0.7,
    sfx: typeof saved.sfx === 'number' ? saved.sfx : 0.9,
    shake: saved.shake !== false,
    booth: saved.booth !== false,
    reduce: typeof saved.reduce === 'boolean' ? saved.reduce : sysReduce(),
    keys: { action: (saved.keys && saved.keys.action) || DEF_KEYS.action, action2: (saved.keys && saved.keys.action2) || DEF_KEYS.action2, pause: (saved.keys && saved.keys.pause) || DEF_KEYS.pause },
    games: saved.games || 0
  };
  st.defaultKeys = DEF_KEYS;
  st.save = function () { set(K_SET, st.settings); };
  st.scores = (function () {
    var s = get(K_SCORES);
    if (!Array.isArray(s)) s = seeds.map(function (x) { return { n: x.n, s: x.s, m: x.m, seed: 1 }; });
    return s.filter(function (e) { return e && typeof e.s === 'number'; });
  })();
  function sortTrim() { st.scores.sort(function (a, b) { return b.s - a.s; }); st.scores = st.scores.slice(0, 10); }
  sortTrim();
  st.saveScores = function () { set(K_SCORES, st.scores); };
  st.qualifies = function (score) { if (score <= 0) return false; return st.scores.length < 10 || score > st.scores[st.scores.length - 1].s; };
  st.best = function () { return st.scores.length ? st.scores[0].s : 0; };
  st.addScore = function (name, score, meters) {
    var e = { n: name, s: Math.floor(score), m: Math.floor(meters), t: Date.now() };
    st.scores.push(e); sortTrim(); st.saveScores();
    return st.scores.indexOf(e); // -1 if it fell off the board
  };
  st.clearScores = function () {
    st.scores = seeds.map(function (x) { return { n: x.n, s: x.s, m: x.m, seed: 1 }; });
    st.saveScores();
  };
})();
