/* Games to Test - Gameplay Recorder (phone side) v1.1.1 - Retro Gaming Dad
   Adds a REC button to every game hosted on this site. Tapping it opens the game full screen,
   records the game's canvas (+ its WebAudio sound) with MediaRecorder, and shows a floating,
   draggable Stop button (not part of the recording). Clips are kept in IndexedDB on the phone and
   uploaded in chunks to the Gameplay Recorder receiver on Arthur's PC whenever it can be reached.
   The receiver address + secret token are entered once per phone (or by scanning the pairing QR
   code on the PC) and live only in this phone's localStorage - never in this public repo. */
(function () {
  'use strict';
  var VER = '1.1.1';
  var LS = { url: 'gttRecUrl', tok: 'gttRecToken', sent: 'gttRecSent', pos: 'gttRecStopPos' };
  var CHUNK = 4 * 1024 * 1024;      // upload piece size (stays far below tunnel body limits)
  var VBPS = 8000000;               // ~8 Mbps video - good for editing
  var ABPS = 192000;
  var FPS = 60;
  var MIN_SHORT = 720, MAX_LONG = 1920;
  var RETRY_MS = 60000;
  // Games whose screens are built from web page parts (no game canvas) - can't be recorded here.
  var NO_REC = ['bakerycases', 'cassetterack', 'dicewar'];
  // Games that draw the action on a canvas but put some menus / score boxes in page parts:
  // the action is recorded, those boxes are not. (Folder names under test-4nrqgz4ne2/.)
  var PARTIAL = ['cometgolf', 'neonvectorsquad', 'skylinecourier', 'tinytidepools', 'gearshift'];

  /* ---------------- styles ---------------- */
  var css = '' +
    'li.gttr{display:flex;gap:8px;align-items:stretch}li.gttr>a{flex:1 1 0;min-width:0}li.gttr>a.gttr-alt{flex:0 0 auto;min-width:0;padding:0 10px}' +
    '.gttr-btn{flex:0 0 58px;border:0;border-radius:14px;background:#3a1630;color:#fff;font:700 .7rem system-ui,Roboto,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;letter-spacing:.06em}' +
    '.gttr-btn:active{background:#5a2048}.gttr-btn i{width:16px;height:16px;border-radius:50%;background:#ff3b3b;box-shadow:0 0 0 3px rgba(255,59,59,.25);display:block}' +
    '#gttr-bar{max-width:720px;margin:10px auto 0;padding:0 12px;box-sizing:border-box}' +
    '#gttr-bar>div{display:flex;align-items:center;gap:10px;background:#1d1740;border:1px solid #3a2f73;border-radius:12px;padding:8px 10px;font-size:.82rem;color:#cfc9ef}' +
    '#gttr-bar b{color:#fff}#gttr-bar .sp{flex:1}#gttr-bar button{border:0;border-radius:9px;background:#3a2f73;color:#fff;padding:7px 10px;font:600 .8rem system-ui,Roboto,sans-serif}' +
    '#gttr-dot{width:9px;height:9px;border-radius:50%;background:#777;flex:0 0 9px}#gttr-dot.on{background:#4cd964}#gttr-dot.off{background:#ff9f0a}' +
    '#gttr-note{font-size:.72rem;color:#8f89b3;margin:6px 4px 0}' +
    '#gttr-ov{position:fixed;inset:0;z-index:2147483646;background:#000}#gttr-ov iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:#000}' +
    '#gttr-stop{position:fixed;z-index:2147483647;top:12px;right:12px;display:flex;align-items:center;gap:7px;padding:7px 11px 7px 9px;border-radius:999px;background:rgba(20,10,20,.72);border:2px solid rgba(255,80,80,.9);color:#fff;font:700 13px system-ui,Roboto,sans-serif;touch-action:none;user-select:none;-webkit-user-select:none;box-shadow:0 2px 10px rgba(0,0,0,.5)}' +
    '#gttr-stop .d{width:11px;height:11px;border-radius:50%;background:#ff3b3b;animation:gttrb 1s steps(2,start) infinite}#gttr-stop .sq{width:12px;height:12px;background:#fff;border-radius:2px;margin-left:3px}' +
    '@keyframes gttrb{to{visibility:hidden}}' +
    '#gttr-toast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:2147483647;background:#231c47;color:#fff;border:1px solid #5a4fa0;border-radius:12px;padding:10px 14px;font:500 .85rem system-ui,Roboto,sans-serif;max-width:88vw;box-shadow:0 4px 18px rgba(0,0,0,.5);opacity:0;transition:opacity .25s;pointer-events:none}' +
    '#gttr-toast.show{opacity:1}' +
    '#gttr-dlg{border:1px solid #3a2f73;border-radius:16px;background:#1d1740;color:#eee;width:min(92vw,520px);padding:16px;box-sizing:border-box}#gttr-dlg::backdrop{background:rgba(0,0,0,.6)}' +
    '#gttr-dlg h3{margin:0 0 10px;font-size:1.1rem}#gttr-dlg label{display:block;font-size:.8rem;color:#a9a3c9;margin:10px 0 4px}' +
    '#gttr-dlg input{width:100%;box-sizing:border-box;border-radius:9px;border:1px solid #3a2f73;background:#14102a;color:#fff;padding:9px;font:inherit}' +
    '#gttr-dlg .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}#gttr-dlg button{border:0;border-radius:9px;background:#3a2f73;color:#fff;padding:9px 12px;font:600 .85rem system-ui,Roboto,sans-serif}' +
    '#gttr-dlg button.p{background:#ff7a1a}#gttr-dlg .msg{font-size:.8rem;color:#ffb347;min-height:1.2em;margin-top:8px}' +
    '#gttr-dlg ul.cl{display:block;padding:0;margin:8px 0 0;max-height:40vh;overflow:auto}#gttr-dlg ul.cl li{display:flex;align-items:center;gap:6px;padding:7px 0;border-top:1px solid #2c2457;font-size:.8rem}' +
    '#gttr-dlg ul.cl li span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#gttr-dlg ul.cl button{padding:6px 8px;font-size:.75rem}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------------- helpers ---------------- */
  function $(id) { return document.getElementById(id); }
  function el(tag, attrs, html) { var e = document.createElement(tag); if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function stamp(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + '_' + pad(d.getHours()) + '-' + pad(d.getMinutes()) + '-' + pad(d.getSeconds()); }
  function mmss(ms) { var s = Math.floor(ms / 1000); return Math.floor(s / 60) + ':' + pad(s % 60); }
  function mb(b) { return (b / 1048576).toFixed(b < 10485760 ? 1 : 0) + ' MB'; }
  function safeName(s) { return String(s).replace(/[\\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60) || 'Game'; }
  var toastT;
  function toast(msg, ms) {
    var t = $('gttr-toast'); if (!t) { t = el('div', { id: 'gttr-toast' }); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, ms || 4000);
  }
  function cfg() { return { url: (localStorage.getItem(LS.url) || '').trim().replace(/\/+$/, ''), tok: (localStorage.getItem(LS.tok) || '').trim() }; }
  function b64urlDecode(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return decodeURIComponent(escape(atob(s))); }

  /* pairing link from the PC: ...testers/#pair=<base64url {"u":url,"t":token}> */
  (function readPair() {
    var m = /[#&]pair=([A-Za-z0-9_\-]+)/.exec(location.hash || '');
    if (!m) return;
    try {
      var p = JSON.parse(b64urlDecode(m[1]));
      if (p.u) localStorage.setItem(LS.url, String(p.u));
      if (p.t) localStorage.setItem(LS.tok, String(p.t));
      setTimeout(function () { toast('Recorder paired with your PC \u2714'); }, 300);
    } catch (e) { setTimeout(function () { toast('That pairing link did not work - try scanning again.'); }, 300); }
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; }
  })();

  /* ---------------- IndexedDB (clips + 1-second parts) ---------------- */
  var dbP;
  function db() {
    if (!dbP) dbP = new Promise(function (res, rej) {
      var r = indexedDB.open('gtt-recorder', 1);
      r.onupgradeneeded = function () {
        var d = r.result;
        if (!d.objectStoreNames.contains('clips')) d.createObjectStore('clips', { keyPath: 'id' });
        if (!d.objectStoreNames.contains('parts')) { var p = d.createObjectStore('parts', { keyPath: ['clip', 'seq'] }); p.createIndex('clip', 'clip'); }
      };
      r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); };
    });
    return dbP;
  }
  function tx(stores, mode, fn) {
    return db().then(function (d) {
      return new Promise(function (res, rej) {
        var t = d.transaction(stores, mode), out; t.oncomplete = function () { res(out); }; t.onerror = t.onabort = function () { rej(t.error); };
        out = fn(t);
        if (out && typeof out.then !== 'function' && 'onsuccess' in out) { var rq = out; rq.onsuccess = function () { out = rq.result; }; }
      });
    });
  }
  function putClip(c) { return tx(['clips'], 'readwrite', function (t) { t.objectStore('clips').put(c); }); }
  function allClips() { return tx(['clips'], 'readonly', function (t) { return t.objectStore('clips').getAll(); }).then(function (a) { return (a || []).sort(function (x, y) { return x.startedAt - y.startedAt; }); }); }
  function putPart(clip, seq, blob) { return tx(['parts'], 'readwrite', function (t) { t.objectStore('parts').put({ clip: clip, seq: seq, blob: blob }); }); }
  function getParts(clip) { return tx(['parts'], 'readonly', function (t) { return t.objectStore('parts').index('clip').getAll(clip); }).then(function (a) { return (a || []).sort(function (x, y) { return x.seq - y.seq; }); }); }
  function delClip(id) {
    return tx(['clips', 'parts'], 'readwrite', function (t) {
      t.objectStore('clips').delete(id);
      t.objectStore('parts').delete(IDBKeyRange.bound([id, -Infinity], [id, Infinity]));
    });
  }
  function clipBlob(c) { return getParts(c.id).then(function (ps) { return new Blob(ps.map(function (p) { return p.blob; }), { type: (c.mime || 'video/webm').split(';')[0] }); }); }
  function extFor(mime) { return /mp4/.test(mime || '') ? 'mp4' : 'webm'; }

  /* clips left "recording" (page was killed) become normal waiting clips */
  function recoverClips() {
    return allClips().then(function (cs) {
      return Promise.all(cs.filter(function (c) { return c.status === 'recording' && (!active || active.id !== c.id); }).map(function (c) {
        return getParts(c.id).then(function (ps) {
          if (!ps.length) return delClip(c.id);
          c.status = 'done'; c.size = ps.reduce(function (s, p) { return s + p.blob.size; }, 0);
          c.durationMs = c.durationMs || ps.length * 1000; c.recovered = true; return putClip(c);
        });
      }));
    });
  }

  /* ---------------- status bar + settings ---------------- */
  var netState = 'unset'; // unset | on | off
  function buildBar() {
    var hdr = document.querySelector('header'); if (!hdr) return;
    var bar = el('div', { id: 'gttr-bar' },
      '<div><span id="gttr-dot"></span><span id="gttr-txt">Recorder</span><span class="sp"></span><button id="gttr-set" type="button">\u2699 Recorder</button></div>' +
      '<p id="gttr-note">\u25cf REC records web test copies. Games that open on RUN (or have no REC): use Android\u2019s Screen record. REC* = some menus/score boxes won\u2019t be in the clip.</p>');
    hdr.parentNode.insertBefore(bar, hdr.nextSibling);
    $('gttr-set').onclick = openSettings;
  }
  function renderStatus() {
    var t = $('gttr-txt'); if (!t) return;
    allClips().then(function (cs) {
      var w = cs.filter(function (c) { return c.status === 'done'; });
      var bytes = w.reduce(function (s, c) { return s + (c.size || 0); }, 0);
      var sent = +localStorage.getItem(LS.sent) || 0;
      var pc = netState === 'on' ? 'PC online' : netState === 'off' ? 'PC offline' : 'PC not set up';
      t.innerHTML = '<b>' + w.length + '</b> clip' + (w.length === 1 ? '' : 's') + ' waiting' + (w.length ? ' (' + mb(bytes) + ')' : '') + ' \u00b7 <b>' + sent + '</b> sent \u00b7 ' + (uploading ? 'sending\u2026' : pc);
      var d = $('gttr-dot'); d.className = netState === 'on' ? 'on' : netState === 'off' ? 'off' : '';
      if ($('gttr-dlg') && $('gttr-dlg').open) renderClipList(cs);
    });
  }
  function openSettings() {
    var d = $('gttr-dlg');
    if (!d) {
      d = el('dialog', { id: 'gttr-dlg' },
        '<h3>\ud83c\udfa5 Gameplay Recorder</h3>' +
        '<div style="font-size:.8rem;color:#a9a3c9">Easiest: on your PC open <b>Gameplay Recorder - Pair Phone</b> and scan the code. Or paste the details here once.</div>' +
        '<label for="gttr-url">PC receiver address</label><input id="gttr-url" type="url" placeholder="https://....trycloudflare.com" autocomplete="off">' +
        '<label for="gttr-tok">Secret token</label><input id="gttr-tok" type="password" placeholder="from the Pair Phone page" autocomplete="off">' +
        '<div class="row"><button class="p" id="gttr-save" type="button">Save &amp; test</button><button id="gttr-send" type="button">Send clips now</button><button id="gttr-close" type="button">Close</button></div>' +
        '<div class="msg" id="gttr-msg"></div>' +
        '<div style="font-size:.85rem;margin-top:10px;font-weight:600">Clips waiting on this phone</div><ul class="cl" id="gttr-list"></ul>' +
        '<div style="font-size:.7rem;color:#6f6993;margin-top:10px">Recorder v' + VER + '</div>');
      document.body.appendChild(d);
      $('gttr-close').onclick = function () { d.close(); };
      $('gttr-save').onclick = function () {
        localStorage.setItem(LS.url, $('gttr-url').value.trim()); localStorage.setItem(LS.tok, $('gttr-tok').value.trim());
        $('gttr-msg').textContent = 'Testing\u2026';
        ping().then(function (ok) { $('gttr-msg').textContent = ok === true ? 'Connected to your PC \u2714' : ok; if (ok === true) uploadAll(); });
      };
      $('gttr-send').onclick = function () { $('gttr-msg').textContent = 'Sending\u2026'; uploadAll().then(function () { $('gttr-msg').textContent = netState === 'on' ? 'Done.' : 'PC not reachable right now - clips stay on the phone.'; }); };
    }
    var c = cfg(); $('gttr-url').value = c.url; $('gttr-tok').value = c.tok; $('gttr-msg').textContent = '';
    renderStatus(); if (!d.open) d.showModal();
  }
  function renderClipList(cs) {
    var ul = $('gttr-list'); if (!ul) return;
    var w = cs.filter(function (c) { return c.status === 'done'; });
    ul.innerHTML = w.length ? '' : '<li><span>None - everything has been sent.</span></li>';
    w.forEach(function (c) {
      var li = el('li', null, '<span>' + esc(c.game) + ' \u00b7 ' + esc(c.stamp.replace('_', ' ')) + ' \u00b7 ' + mmss(c.durationMs || 0) + ' \u00b7 ' + mb(c.size || 0) + '</span>');
      var sv = el('button', { type: 'button' }, 'Save to phone'); sv.onclick = function () { saveToPhone(c); };
      var dl = el('button', { type: 'button' }, 'Delete'); dl.onclick = function () { if (confirm('Delete this clip from the phone? It has not been sent to the PC.')) delClip(c.id).then(renderStatus); };
      li.appendChild(sv); li.appendChild(dl); ul.appendChild(li);
    });
  }
  function saveToPhone(c) {
    clipBlob(c).then(function (b) {
      var u = URL.createObjectURL(b), a = el('a', { href: u, download: safeName(c.game) + '_' + c.stamp + '.' + extFor(c.mime) });
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
    });
  }

  /* ---------------- upload to the PC receiver ---------------- */
  function api(path, opts, timeoutMs) {
    var c = cfg(); opts = opts || {};
    var ac = new AbortController(), tm = setTimeout(function () { ac.abort(); }, timeoutMs || 20000);
    opts.headers = Object.assign({ 'X-Rec-Token': c.tok }, opts.headers || {});
    opts.signal = ac.signal; opts.cache = 'no-store'; opts.mode = 'cors';
    return fetch(c.url + path, opts).finally(function () { clearTimeout(tm); });
  }
  function ping() {
    var c = cfg();
    if (!c.url || !c.tok) { netState = 'unset'; renderStatus(); return Promise.resolve('Enter the PC address and token first.'); }
    if (!/^https:\/\//i.test(c.url) && !/^http:\/\/(localhost|127\.0\.0\.1)/i.test(c.url)) { return Promise.resolve('The address must start with https://'); }
    return api('/api/ping').then(function (r) {
      if (r.status === 401) { netState = 'off'; renderStatus(); return 'The PC says the token is wrong.'; }
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json().then(function (j) { netState = j && j.app === 'GameplayRecorder' ? 'on' : 'off'; renderStatus(); return netState === 'on' ? true : 'That address is not the Gameplay Recorder.'; });
    }).catch(function () { netState = 'off'; renderStatus(); return 'Can\u2019t reach your PC right now (is it on? did its address change? scan the pair code again).'; });
  }
  var uploading = false;
  function uploadAll() {
    if (uploading || active) return Promise.resolve();
    var c = cfg(); if (!c.url || !c.tok) { netState = 'unset'; renderStatus(); return Promise.resolve(); }
    uploading = true; renderStatus();
    return ping().then(function (ok) {
      if (ok !== true) return;
      return allClips().then(function (cs) {
        var w = cs.filter(function (x) { return x.status === 'done'; });
        return w.reduce(function (p, clip) { return p.then(function () { return uploadOne(clip); }); }, Promise.resolve());
      });
    }).catch(function (e) { netState = 'off'; console.warn('[recorder] upload paused:', e); })
      .finally(function () { uploading = false; renderStatus(); });
  }
  function uploadOne(c) {
    return clipBlob(c).then(function (blob) {
      var n = Math.max(1, Math.ceil(blob.size / CHUNK));
      return api('/api/clip/' + c.id + '/status').then(function (r) { if (!r.ok) throw new Error('status ' + r.status); return r.json(); }).then(function (s) {
        if (s.done) return s;
        var have = {}; (s.received || []).forEach(function (i) { have[i] = 1; });
        var seq = Promise.resolve();
        for (var i = 0; i < n; i++) (function (i) {
          if (have[i]) return;
          seq = seq.then(function () {
            var part = blob.slice(i * CHUNK, Math.min(blob.size, (i + 1) * CHUNK));
            return api('/api/clip/' + c.id + '/chunk/' + i, { method: 'PUT', headers: { 'Content-Type': 'application/octet-stream' }, body: part }, 180000)
              .then(function (r) { if (!r.ok) throw new Error('chunk ' + i + ' HTTP ' + r.status); });
          });
        })(i);
        return seq.then(function () {
          return api('/api/clip/' + c.id + '/finish', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ game: c.game, stamp: c.stamp, durationMs: c.durationMs || 0, mime: c.mime, size: blob.size, chunks: n, width: c.width, height: c.height, fps: c.fps, audio: !!c.audio })
          }, 120000).then(function (r) { if (!r.ok) return r.text().then(function (t) { throw new Error('finish HTTP ' + r.status + ' ' + t); }); return r.json(); });
        });
      }).then(function (res) {
        if (!res || !(res.ok || res.done)) throw new Error('receiver did not confirm');
        localStorage.setItem(LS.sent, String((+localStorage.getItem(LS.sent) || 0) + 1));
        return delClip(c.id).then(function () { renderStatus(); toast('Clip sent to PC: ' + c.game + ' \u2714', 3000); });
      });
    });
  }

  /* ---------------- recording session ---------------- */
  var active = null;
  function pickMime() {
    var list = ['video/webm;codecs=h264,opus', 'video/webm;codecs=vp8,opus', 'video/webm;codecs=vp9,opus', 'video/webm', 'video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4'];
    for (var i = 0; i < list.length; i++) if (window.MediaRecorder && MediaRecorder.isTypeSupported(list[i])) return list[i];
    return '';
  }

  /* Patch the game's audio (same-site iframe) so everything it plays to the speakers is also
     copied into a MediaStream we can record. Works for WebAudio games (all of Arthur's canvas
     games) and same-site <audio>/<video> elements. */
  function hookGame(w, onStream, onFrame) {
    if (!w || w.__gttrHooked) return; w.__gttrHooked = true;
    try {
      var AN = w.AudioNode, ADN = w.AudioDestinationNode; if (!AN || !ADN) return;
      var proto = AN.prototype, oc = proto.connect, od = proto.disconnect, taps = new w.WeakMap();
      var tapFor = function (ctx) {
        if (!ctx || typeof ctx.createMediaStreamDestination !== 'function') return null;
        var t = taps.get(ctx); if (!t) { t = ctx.createMediaStreamDestination(); taps.set(ctx, t); onStream(t.stream); }
        return t;
      };
      proto.connect = function (dest) {
        var r = oc.apply(this, arguments);
        if (dest instanceof ADN) { try { var t = tapFor(this.context); if (t) oc.call(this, t, arguments[1] || 0); } catch (e) { } }
        return r;
      };
      proto.disconnect = function (dest) {
        var r = od.apply(this, arguments);
        try { var t = taps.get(this.context); if (t && (arguments.length === 0 || dest instanceof ADN)) od.call(this, t); } catch (e) { }
        return r;
      };
      // copy the canvases right after each game frame is drawn (WebGL buffers are only readable then)
      if (onFrame && w.requestAnimationFrame) {
        var oraf = w.requestAnimationFrame;
        w.requestAnimationFrame = function (cb) {
          return oraf.call(w, function (ts) { try { cb(ts); } finally { try { onFrame(); } catch (e) { } } });
        };
      }
      var MP = w.HTMLMediaElement && w.HTMLMediaElement.prototype, op = MP && MP.play, mctx = null;
      if (op) MP.play = function () {
        try {
          if (!this.__gttrSrc) {
            var u = this.currentSrc || this.src || '';
            var same = !u || /^(blob|data):/i.test(u) || new w.URL(u, w.location.href).origin === w.location.origin;
            if (same && u) {
              mctx = mctx || new (w.AudioContext || w.webkitAudioContext)();
              var s = mctx.createMediaElementSource(this); s.connect(mctx.destination); this.__gttrSrc = s;
              if (mctx.state !== 'running') mctx.resume();
            }
          }
        } catch (e) { }
        return op.apply(this, arguments);
      };
    } catch (e) { console.warn('[recorder] game hook failed', e); }
  }

  function startRecording(game, url) {
    if (active) return;
    if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) { toast('This browser can\u2019t record. Use Android\u2019s Screen record.'); return; }
    var mime = pickMime();
    var id = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
    var ov = el('div', { id: 'gttr-ov' });
    var fr = el('iframe', { allow: 'autoplay; fullscreen; gamepad; screen-wake-lock', title: game });
    var pill = el('div', { id: 'gttr-stop', role: 'button', 'aria-label': 'Stop recording' }, '<span class="d"></span><span class="tm">0:00</span><span class="sq"></span>');
    ov.appendChild(fr); ov.appendChild(pill); document.body.appendChild(ov); // pill lives inside the fullscreen overlay but outside the recorded canvas
    try { var p = JSON.parse(localStorage.getItem(LS.pos) || 'null'); if (p) { pill.style.left = Math.min(p.x, innerWidth - 90) + 'px'; pill.style.top = Math.min(p.y, innerHeight - 40) + 'px'; pill.style.right = 'auto'; } } catch (e) { }
    var s = active = { id: id, game: game, ov: ov, fr: fr, pill: pill, mime: mime, t0: 0, seq: 0, writes: Promise.resolve(), stopped: false, audio: false };
    try { if (ov.requestFullscreen) ov.requestFullscreen({ navigationUI: 'hide' }).catch(function () { }); } catch (e) { }
    try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then(function (l) { s.wake = l; }).catch(function () { }); } catch (e) { }
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { }
    try { history.pushState({ gttr: 1 }, ''); s.pushed = true; } catch (e) { }

    // audio mixer (created inside the Record tap so it is allowed to run)
    var AC = window.AudioContext || window.webkitAudioContext;
    s.mix = new AC(); s.mixDest = s.mix.createMediaStreamDestination(); s.mix.resume();
    s.audioSrcs = [];
    var onStream = function (stream) { try { var src = s.mix.createMediaStreamSource(stream); src.connect(s.mixDest); s.audioSrcs.push(src); s.audio = true; } catch (e) { console.warn('[recorder] mix failed', e); } };
    var tryHook = function () {
      try { var w = fr.contentWindow; if (w && w.location.href !== 'about:blank' && w.document) hookGame(w, onStream, function () { gameFrame(); }); } catch (e) { }
    };
    s.hookTimer = setInterval(tryHook, 4);
    fr.addEventListener('load', function () { tryHook(); clearInterval(s.hookTimer); try { fr.contentWindow.focus(); } catch (e) { } });
    fr.src = url;

    // video compositor: copies every visible game canvas into one recording canvas
    var out = document.createElement('canvas'), g = out.getContext('2d', { alpha: false });
    s.out = out; var list = [], lastScan = 0, waited = 0;
    var scan = function (doc) {
      var vw = doc.documentElement.clientWidth || fr.clientWidth, vh = doc.documentElement.clientHeight || fr.clientHeight, minA = vw * vh * 0.02;
      var cs = Array.prototype.slice.call(doc.querySelectorAll('canvas')).map(function (c, i) {
        var r = c.getBoundingClientRect(), cst = doc.defaultView.getComputedStyle(c);
        return { c: c, i: i, r: r, z: parseInt(cst.zIndex, 10) || 0, vis: c.width > 0 && c.height > 0 && r.width > 1 && r.height > 1 && cst.visibility !== 'hidden' && cst.display !== 'none' && +cst.opacity > 0.01, pix: /pixel|crisp/.test(cst.imageRendering) };
      }).filter(function (o) { return o.vis && o.r.right > 0 && o.r.bottom > 0 && o.r.left < vw && o.r.top < vh; });
      cs.sort(function (a, b) { return a.z - b.z || a.i - b.i; });
      return { all: cs, big: cs.filter(function (o) { return o.r.width * o.r.height >= minA; }), vw: vw, vh: vh };
    };
    var bbox = function (arr, vw, vh) {
      var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      arr.forEach(function (o) { x0 = Math.min(x0, o.r.left); y0 = Math.min(y0, o.r.top); x1 = Math.max(x1, o.r.right); y1 = Math.max(y1, o.r.bottom); });
      x0 = Math.max(0, x0); y0 = Math.max(0, y0); x1 = Math.min(vw, x1); y1 = Math.min(vh, y1);
      return { x: x0, y: y0, w: Math.max(1, x1 - x0), h: Math.max(1, y1 - y0) };
    };
    var info = null, lastGameDraw = 0;
    var gameFrame = function () { if (s.stopped) return; var now = performance.now(); lastGameDraw = now; draw(now); };
    var frame = function (now) {
      if (s.stopped) return;
      s.raf = requestAnimationFrame(frame);
      if (performance.now() - lastGameDraw > 120) draw(performance.now()); // game idle: keep the video ticking
    };
    var draw = function (now) {
      var doc; try { doc = fr.contentDocument; } catch (e) { doc = null; }
      if (!doc || !doc.documentElement) return;
      if (!info || now - lastScan > 400) { info = scan(doc); lastScan = now; }
      if (!info.big.length) {
        if (!s.rec) { waited = s.firstTry ? now - s.firstTry : (s.firstTry = now, 0); if (waited > 9000 && fr.contentDocument && fr.contentDocument.readyState === 'complete') { stopRecording('nocanvas'); } }
        return;
      }
      var bb = bbox(info.big, info.vw, info.vh);
      if (!s.rec) {
        // fix the output size once: native canvas resolution, at least 720p, at most 1920 on the long side
        var main = info.big.reduce(function (a, b) { return a.r.width * a.r.height >= b.r.width * b.r.height ? a : b; });
        var sc = Math.max(1, main.c.width / main.r.width);
        var W = bb.w * sc, H = bb.h * sc, k = 1;
        if (Math.min(W, H) < MIN_SHORT) k = MIN_SHORT / Math.min(W, H);
        if (Math.max(W, H) * k > MAX_LONG) k = MAX_LONG / Math.max(W, H);
        out.width = Math.round(W * k / 2) * 2; out.height = Math.round(H * k / 2) * 2;
        s.width = out.width; s.height = out.height; s.fps = FPS;
        beginRecorder();
      }
      var f = Math.min(out.width / bb.w, out.height / bb.h), ox = (out.width - bb.w * f) / 2, oy = (out.height - bb.h * f) / 2;
      g.fillStyle = '#000'; g.fillRect(0, 0, out.width, out.height);
      for (var i = 0; i < info.all.length; i++) {
        var o = info.all[i], r = o.c.getBoundingClientRect();
        g.imageSmoothingEnabled = !o.pix;
        try { g.drawImage(o.c, ox + (r.left - bb.x) * f, oy + (r.top - bb.y) * f, r.width * f, r.height * f); } catch (e) { }
      }
      // v1.1.0: also draw the game's web-page parts (menus, buttons, HUD, result panels)
      if (dom.img && dom.img.naturalWidth) {
        g.imageSmoothingEnabled = true;
        try { g.drawImage(dom.img, ox + (0 - bb.x) * f, oy + (0 - bb.y) * f, dom.vw * f, dom.vh * f); } catch (e) { }
      }
    };
    /* v1.1.0: snapshot of the game's DOM overlay (everything except its canvases), refreshed a few
       times a second and whenever the page changes. Done by drawing a cloned, style-inlined copy of
       the page through an SVG <foreignObject>, so no extra library is needed. */
    var dom = { img: null, vw: 0, vh: 0, busy: false, last: 0, dirty: true, obs: null, obsDoc: null, fails: 0, ms: 0, count: 0 };
    s.dom = dom;
    /* v1.1.1: same overlay snapshot (menus, buttons, HUD, result panels drawn over the game canvas),
       but cheap. v1.1.0 copied every computed style of every element into the clone (hundreds of
       properties x every element) several times a second, and that blocked the page for ~100-250 ms
       each time, which made the game stutter while recording. Now the clone keeps the game's own
       stylesheets, and only the few things that stylesheets can't carry over are copied:
       inline styles, form values, scroll positions, and the look of each <canvas> (hidden, so the
       real canvas pixels recorded separately show through). Snapshots are spaced out based on how
       long they take, and are skipped when nothing on the page changed. */
    var dom = { img: null, vw: 0, vh: 0, busy: false, last: 0, dirty: true, obs: null, obsDoc: null, fails: 0, ms: 0, count: 0, skipped: 0, css: '', cssDoc: null, cssAt: 0, log: [] };
    s.dom = dom;
    var FORM = { INPUT: 1, TEXTAREA: 1, SELECT: 1, OPTION: 1 };
    var cssText = function (doc) {
      var out = [], sheets = doc.styleSheets;
      for (var i = 0; i < sheets.length; i++) {
        var rules; try { rules = sheets[i].cssRules; } catch (e) { continue; }
        if (!rules) continue;
        for (var j = 0; j < rules.length; j++) out.push(rules[j].cssText);
      }
      // constructed stylesheets (adoptedStyleSheets) are not in doc.styleSheets
      try { var ad = doc.adoptedStyleSheets || []; for (var k = 0; k < ad.length; k++) { var r2 = ad[k].cssRules; for (var q = 0; q < r2.length; q++) out.push(r2[q].cssText); } } catch (e) { }
      return out.join('\n');
    };
    var snapDOM = function (doc) {
      var vw = doc.documentElement.clientWidth || fr.clientWidth, vh = doc.documentElement.clientHeight || fr.clientHeight;
      var now = performance.now();
      if (dom.cssDoc !== doc || now - dom.cssAt > 2000) { dom.css = cssText(doc); dom.cssDoc = doc; dom.cssAt = now; }
      var src = [doc.documentElement].concat(Array.prototype.slice.call(doc.documentElement.querySelectorAll('*')));
      var root = doc.documentElement.cloneNode(true);
      var dst = [root].concat(Array.prototype.slice.call(root.querySelectorAll('*')));
      for (var i = 0; i < src.length && i < dst.length; i++) {
        var e = src[i], d = dst[i], tag = e.tagName;
        if (FORM[tag]) {
          if (tag === 'INPUT') { if (e.type === 'checkbox' || e.type === 'radio') { if (e.checked) d.setAttribute('checked', ''); else d.removeAttribute('checked'); } else if (e.type !== 'file') d.setAttribute('value', e.value); }
          else if (tag === 'TEXTAREA') d.textContent = e.value;
          else if (tag === 'OPTION') { if (e.selected) d.setAttribute('selected', ''); else d.removeAttribute('selected'); }
        }
        if (e.scrollTop) d.setAttribute('data-gttr-st', e.scrollTop);
        if (e.scrollLeft) d.setAttribute('data-gttr-sl', e.scrollLeft);
        if (tag === 'CANVAS') {
          // keep the canvas box (so layout stays the same) but make it invisible in the overlay
          var cs = doc.defaultView.getComputedStyle(e), r = e.getBoundingClientRect(), st = 'visibility:hidden!important;';
          d.setAttribute('style', (e.getAttribute('style') || '') + ';' + st + 'width:' + r.width + 'px;height:' + r.height + 'px;box-sizing:border-box;');
          if (!d.getAttribute('width')) d.setAttribute('width', e.width);
          if (!d.getAttribute('height')) d.setAttribute('height', e.height);
        }
      }
      Array.prototype.forEach.call(root.querySelectorAll('script,noscript,link[rel="stylesheet"]'), function (x) { x.remove(); });
      Array.prototype.forEach.call(root.querySelectorAll('[id^="gttr"]'), function (x) { x.remove(); });
      var styleEl = doc.createElement('style');
      styleEl.textContent = dom.css + '\ncanvas{visibility:hidden!important}\n*{animation:none!important;transition:none!important}\nhtml,body{background:transparent!important;background-color:transparent!important;background-image:none!important}';
      root.appendChild(styleEl);
      root.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml');
      var html = new XMLSerializer().serializeToString(root);
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + vw + '" height="' + vh + '"><foreignObject width="100%" height="100%">' + html + '</foreignObject></svg>';
      return new Promise(function (res, rej) {
        var img = new Image();
        img.onload = function () { res({ img: img, vw: vw, vh: vh }); };
        img.onerror = function () { rej(new Error('overlay snapshot failed')); };
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      });
    };
    var domTick = function () {
      if (s.stopped || dom.busy || dom.fails > 5) return;
      var now = performance.now();
      // wait at least 250 ms, and at least 12x the last snapshot's cost, before the next one
      var gap = Math.max(250, Math.min(2000, dom.ms * 12));
      if (now - dom.last < gap) return;
      if (!dom.dirty && now - dom.last < Math.max(1500, gap)) return;
      var doc; try { doc = fr.contentDocument; } catch (e) { doc = null; }
      if (!doc || !doc.body || doc.readyState === 'loading') return;
      if (dom.obsDoc !== doc) {
        try { if (dom.obs) dom.obs.disconnect(); } catch (e) { }
        dom.obsDoc = doc; dom.dirty = true; dom.cssDoc = null;
        try {
          dom.obs = new MutationObserver(function () { dom.dirty = true; });
          dom.obs.observe(doc.documentElement, { subtree: true, childList: true, attributes: true, characterData: true });
          doc.addEventListener('transitionend', function () { dom.dirty = true; }, true);
          doc.addEventListener('animationend', function () { dom.dirty = true; }, true);
          doc.addEventListener('scroll', function () { dom.dirty = true; }, true);
        } catch (e) { }
      }
      var run = function () {
        if (s.stopped) { dom.busy = false; return; }
        dom.dirty = false; dom.last = performance.now();
        var t0 = dom.last;
        snapDOM(doc).then(function (r) {
          dom.img = r.img; dom.vw = r.vw; dom.vh = r.vh; dom.busy = false; dom.count++; dom.ms = performance.now() - t0;
          dom.log.push([Math.round(t0), Math.round(dom.ms)]);
        }).catch(function (e) { dom.busy = false; dom.fails++; console.warn('[recorder] overlay snapshot failed', e); });
      };
      dom.busy = true;
      // do the snapshot when the browser is idle if possible (never waits more than 300 ms)
      if (window.requestIdleCallback) window.requestIdleCallback(run, { timeout: 300 }); else run();
    };
    s.domTimer = setInterval(domTick, 100);
    var beginRecorder = function () {
      var vtrack = out.captureStream(FPS).getVideoTracks()[0];
      var stream = new MediaStream([vtrack].concat(s.mixDest.stream.getAudioTracks()));
      var rec;
      try { rec = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: VBPS, audioBitsPerSecond: ABPS } : { videoBitsPerSecond: VBPS }); }
      catch (e) { rec = new MediaRecorder(stream); }
      s.mime = rec.mimeType || mime || 'video/webm';
      s.rec = rec; s.t0 = performance.now(); s.startDate = new Date();
      s.clip = { id: id, game: game, stamp: stamp(s.startDate), startedAt: s.startDate.getTime(), mime: s.mime, status: 'recording', size: 0, durationMs: 0, width: out.width, height: out.height, fps: FPS, audio: true };
      s.writes = putClip(s.clip);
      rec.ondataavailable = function (ev) {
        if (!ev.data || !ev.data.size) return;
        var q = s.seq++, b = ev.data; s.clip.size += b.size;
        s.writes = s.writes.then(function () { return putPart(id, q, b); }).catch(function (e) { s.writeErr = e; });
      };
      rec.onstop = function () { finishClip(); };
      rec.start(1000);
      s.tick = setInterval(function () { var tm = pill.querySelector('.tm'); if (tm) tm.textContent = mmss(performance.now() - s.t0); }, 250);
    };
    s.raf = requestAnimationFrame(frame);

    // draggable stop pill (tap = stop)
    var sx, sy, px, py, moved = false, down = false;
    pill.addEventListener('pointerdown', function (e) { down = true; moved = false; sx = e.clientX; sy = e.clientY; var r = pill.getBoundingClientRect(); px = r.left; py = r.top; pill.setPointerCapture(e.pointerId); e.preventDefault(); });
    pill.addEventListener('pointermove', function (e) {
      if (!down) return; var dx = e.clientX - sx, dy = e.clientY - sy;
      if (!moved && Math.abs(dx) + Math.abs(dy) < 10) return; moved = true;
      pill.style.right = 'auto'; pill.style.left = Math.max(0, Math.min(innerWidth - pill.offsetWidth, px + dx)) + 'px'; pill.style.top = Math.max(0, Math.min(innerHeight - pill.offsetHeight, py + dy)) + 'px';
    });
    pill.addEventListener('pointerup', function () {
      if (!down) return; down = false;
      if (moved) { try { localStorage.setItem(LS.pos, JSON.stringify({ x: parseInt(pill.style.left, 10), y: parseInt(pill.style.top, 10) })); } catch (e) { } }
      else stopRecording('user');
    });
  }

  function stopRecording(why) {
    var s = active; if (!s || s.stopped) return; s.stopped = true; s.why = why;
    cancelAnimationFrame(s.raf); clearInterval(s.tick); clearInterval(s.hookTimer); clearInterval(s.domTimer); try { s.dom && s.dom.obs && s.dom.obs.disconnect(); } catch (e) { }
    if (s.rec && s.rec.state !== 'inactive') { s.durationMs = performance.now() - s.t0; try { s.rec.requestData(); } catch (e) { } s.rec.stop(); }
    else finishClip();
  }
  function finishClip() {
    var s = active; if (!s) return;
    var close = function () {
      try { if (document.fullscreenElement) document.exitFullscreen().catch(function () { }); } catch (e) { }
      try { s.wake && s.wake.release(); } catch (e) { }
      try { s.mix && s.mix.close(); } catch (e) { }
      s.fr.src = 'about:blank'; s.ov.remove();
      if (s.pushed && s.why !== 'back') { try { history.back(); } catch (e) { } }
      active = null;
    };
    if (!s.clip) { close(); if (s.why === 'nocanvas') toast('This game draws with web page parts instead of a canvas, so it can\u2019t be recorded here. Use Android\u2019s Screen record.', 6500); return; }
    s.writes.then(function () {
      s.clip.status = 'done'; s.clip.durationMs = Math.round(s.durationMs || (performance.now() - s.t0)); s.clip.audio = s.audio;
      return putClip(s.clip);
    }).then(function () {
      close();
      toast(s.writeErr ? 'Clip saved, but the phone storage had a problem - use Save to phone to be safe.' : 'Clip saved (' + mmss(s.clip.durationMs) + '). Sending to your PC when it\u2019s online\u2026', 4500);
      renderStatus(); setTimeout(uploadAll, 500);
    }).catch(function (e) { close(); toast('Could not save the clip: ' + e, 6000); });
  }
  window.addEventListener('popstate', function () { if (active) stopRecording('back'); });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden' && active) stopRecording('hidden');
    if (document.visibilityState === 'visible' && !active) uploadAll();
  });
  window.addEventListener('pagehide', function () { if (active) stopRecording('hidden'); });
  window.addEventListener('online', function () { uploadAll(); });

  /* ---------------- REC buttons ---------------- */
  function decorate() {
    var base = new URL('../', location.href).href; // test-4nrqgz4ne2/
    var links = document.querySelectorAll('ul > li > a[href]');
    Array.prototype.forEach.call(links, function (a) {
      var u; try { u = new URL(a.getAttribute('href'), location.href); } catch (e) { return; }
      if (u.origin !== location.origin || u.href.indexOf(base) !== 0 || /\/testers\//.test(u.pathname)) return;
      var folder = (u.href.slice(base.length).split(/[\/?#]/)[0] || '').toLowerCase();
      if (NO_REC.indexOf(folder) >= 0) return;
      var partial = PARTIAL.indexOf(folder) >= 0;
      var bEl = a.querySelector('b'); var name = (bEl ? bEl.textContent : a.textContent).replace(/\s*\(web test copy\)\s*$/i, '').trim();
      // only show REC if the hosted copy really exists here
      fetch(u.href, { method: 'HEAD', cache: 'no-store' }).then(function (r) {
        if (!r.ok) return;
        var li = a.parentNode; li.classList.add('gttr');
        var b = el('button', { type: 'button', class: 'gttr-btn', 'aria-label': 'Record ' + name, title: partial ? 'Menus and score boxes in this game are not in the clip' : 'Record gameplay' }, '<i></i>' + (partial ? 'REC*' : 'REC'));
        b.onclick = function () { startRecording(name, u.href); };
        li.appendChild(b);
      }).catch(function () { });
    });
  }

  function init() {
    buildBar(); decorate();
    recoverClips().then(renderStatus).then(function () { setTimeout(uploadAll, 800); });
    setInterval(function () { if (!document.hidden) uploadAll(); }, RETRY_MS);
    window.GTTRecorder = { version: VER, start: startRecording, stop: stopRecording, upload: uploadAll, clips: allClips, settings: openSettings };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
