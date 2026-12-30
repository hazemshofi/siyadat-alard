/*!
 * =====================================================================
 * سيادة الأرض | Terra Command — محرك البوابة الرسمية الفاخرة v6.0 (GitHub Pages)
 * متصل لحظياً بـ Firebase (/config/app_control • /config/portal_stats • /players • /public_profiles • /announcements)
 * المالك والمطوّر : حازم الشوفي (Hazem Alshoufi) — HAZEM STORE
 * =====================================================================
 */
(function (global) {
  'use strict';

  var DB_URL = 'https://saeada-4af35-default-rtdb.firebaseio.com';
  var WA_EMERGENCY = '963993369150';
  var DEFAULT_SOCIAL = {
    telegram:  'https://t.me/SiyadatAlArd',
    facebook:  'https://www.facebook.com/share/p/1E6fN62X9L/',
    instagram: 'https://www.instagram.com/siyadat.alard?cnvx=bjF1MmxyaGF3aDNs'
  };

  var FEATURES_15 = [
    { ico: '⚔', title: 'أونلاين 1v1 وحروب الكتائب', desc: 'تحدَّ أصدقاءك في مبارزات 1v1 حية، أسِّس كتيبتك الخاصة بدردشة فورية، وتصدَّر التصنيف العالمي.' },
    { ico: '🌍', title: 'عالم مفتوح قارّي وهضاب وجسور', desc: 'خرائط عربية وعالمية شاسعة بضباب الحرب، جسور استراتيجية قابلة للتدمير والترميم، وأنفاق تكتيكية تحت الأرض والبحر.' },
    { ico: '🛡', title: 'طور الصمود اللانهائي (Endless Siege)', desc: 'صمُد أمام موجات متصاعدة وزعماء مدرّعين مع اختيار ميزات تكتيكية بعد كل موجة ومكافآت يومية.' },
    { ico: '🚀', title: 'ترسانة حديثة 60 FPS أوفلاين وأونلاين', desc: 'دبابات، راجمات هيمارس، مروحيات أباتشي، مقاتلات شبحية، غواصات، دفاع جوي C-RAM وليزر، وسكنات دول ومعمار إيبك.' }
  ];

  var FEATURES_16 = [
    { ico: '📖', title: 'طور القصة الجديد: «ملحمة بلاد الصدع»', desc: 'الموسم الأول كاملاً: 5 فصول و12 مهمة تكتيكية على 12 خريطة مستقلة بألغاز الانطفاء والجسور والأنفاق.' },
    { ico: '💻', title: 'سطح مكتب القائد (SADAR-OS)', desc: 'واتساب عمليات تفاعلي بقرارات مصيرية تغيّر مجرى الحرب، فيسبوك لرصد الرأي العام، وأرشيف ملفات سرية!' },
    { ico: '🎬', title: '11 شارة موشن جرافيك سينمائية 60 FPS', desc: 'مشاهد افتتاحية وختامية مبرمجة بالكود مع مؤثرات صوتية مخصصة لكل فصل من فصول القصة.' },
    { ico: '⚔', title: 'الأونلاين 1v1 والكتائب والصمود اللانهائي', desc: 'كل أطوار اللعبة الجماعية والفردية، تخصيص الكتائب التكتيكية، وحفظ سحابي مستقل لطور القصة والعالم الحر.' }
  ];

  var activeLiveVersion = '16.0';
  var activeSocial = {
    telegram: DEFAULT_SOCIAL.telegram,
    facebook: DEFAULT_SOCIAL.facebook,
    instagram: DEFAULT_SOCIAL.instagram
  };

  /* ===== v6.2: BULLETPROOF SECRET OWNER LOCK BYPASS (Memory + SessionStorage + Built-in Modal) ===== */
  var OWNER_BYPASS_KEY = 'siyadat_owner_bypass_v1';
  var OWNER_BYPASS_HASH = '53df994d';
  var ownerBypassMem = false;
  var lastControlSnapshot = null;

  function normalizeSecretInput(str) {
    var s = String(str || '');
    var arDigits = '٠١٢٣٤٥٦٧٨٩';
    var faDigits = '۰۱۲۳۴۵۶۷۸۹';
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      var ai = arDigits.indexOf(ch);
      if (ai >= 0) { out += String(ai); continue; }
      var fi = faDigits.indexOf(ch);
      if (fi >= 0) { out += String(fi); continue; }
      out += ch;
    }
    return out.replace(/\s+/g, '').toLowerCase();
  }

  function hashSecret(str) {
    var s = 'SDR_BYPASS::' + normalizeSecretInput(str) + '::2026';
    var h = 5381;
    for (var i = 0; i < s.length; i++) {
      h = (((h << 5) + h) + s.charCodeAt(i)) | 0;
    }
    return (h >>> 0).toString(16);
  }

  function isOwnerBypassActive() {
    if (ownerBypassMem) return true;
    try {
      if (sessionStorage.getItem(OWNER_BYPASS_KEY) === '1') {
        ownerBypassMem = true;
        return true;
      }
    } catch (e) {}
    return false;
  }

  function setOwnerBypassActive(on) {
    ownerBypassMem = !!on;
    try {
      if (on) sessionStorage.setItem(OWNER_BYPASS_KEY, '1');
      else sessionStorage.removeItem(OWNER_BYPASS_KEY);
    } catch (e) {}
  }

  function extractSecretFromUrl() {
    var key = '';
    // 1. Check query string (?unlock=... or ?key=...)
    try {
      var sp = new URLSearchParams(global.location.search);
      key = sp.get('unlock') || sp.get('key') || '';
    } catch (e) {
      var m = String(global.location.search || '').match(/[?&](?:unlock|key)=([^&]+)/i);
      if (m && m[1]) key = decodeURIComponent(m[1]);
    }
    // 2. Fallback: Check URL hash (#unlock=... or #key=...)
    if (!key) {
      var hm = String(global.location.hash || '').match(/(?:unlock|key)=([^&]+)/i);
      if (hm && hm[1]) {
        try { key = decodeURIComponent(hm[1]); } catch (e2) { key = hm[1]; }
      }
    }
    return key;
  }

  function checkUrlSecretUnlock() {
    try {
      var key = extractSecretFromUrl();
      if (!key) return false;
      var ok = (hashSecret(key) === OWNER_BYPASS_HASH);
      if (ok) setOwnerBypassActive(true);

      // Clean secret parameter from URL bar immediately so it cannot be shared accidentally
      try {
        var sp = new URLSearchParams(global.location.search);
        sp.delete('unlock');
        sp.delete('key');
        var qs = sp.toString();
        var hashClean = String(global.location.hash || '');
        if (/unlock=|key=/i.test(hashClean)) hashClean = '';
        var cleanUrl = global.location.pathname + (qs ? ('?' + qs) : '') + hashClean;
        if (global.history && global.history.replaceState) {
          global.history.replaceState(null, '', cleanUrl);
        }
      } catch (e2) {}
      return ok;
    } catch (e) {
      return false;
    }
  }

  function syncOwnerBypassBar(isPubliclyLocked) {
    var bar = $('owner-bypass-bar');
    var show = isPubliclyLocked && isOwnerBypassActive();
    if (!show) {
      if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
      return;
    }
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'owner-bypass-bar';
      bar.className = 'owner-bypass-bar';
      bar.innerHTML =
        '<span class="owner-bypass-dot"></span>' +
        '<span>👁 معاينة سرية (مغلق للعامة)</span>' +
        '<button type="button" id="btn-owner-relock" class="owner-bypass-relock">🔒 إعادة القفل</button>';
      document.body.appendChild(bar);
      var relockBtn = $('btn-owner-relock');
      if (relockBtn) {
        relockBtn.addEventListener('click', function () {
          setOwnerBypassActive(false);
          syncOwnerBypassBar(false);
          applyAppControl(lastControlSnapshot);
          showToast('🔒 تمت العودة لشاشة القفل العامة.');
        });
      }
    }
  }

  function openSecretUnlockModal() {
    var modal = $('owner-unlock-modal');
    var inp = $('owner-unlock-input');
    if (!modal || !inp) return;
    inp.value = '';
    modal.classList.remove('hidden');
    setTimeout(function () { try { inp.focus(); } catch (e) {} }, 60);
  }

  function closeSecretUnlockModal() {
    var modal = $('owner-unlock-modal');
    if (modal) modal.classList.add('hidden');
  }

  function initSecretLogoTapUnlock() {
    var modal = $('owner-unlock-modal');
    var form  = $('owner-unlock-form');
    var inp   = $('owner-unlock-input');
    var cancelBtn = $('owner-unlock-cancel');

    if (cancelBtn) cancelBtn.addEventListener('click', closeSecretUnlockModal);
    if (modal) {
      modal.addEventListener('click', function (ev) {
        if (ev.target === modal) closeSecretUnlockModal();
      });
    }
    if (form && inp) {
      form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var entered = inp.value;
        if (!entered.trim()) {
          showToast('⚠ اكتب الرمز السري أولاً.');
          return;
        }
        if (hashSecret(entered) === OWNER_BYPASS_HASH) {
          closeSecretUnlockModal();
          setOwnerBypassActive(true);
          applyAppControl(lastControlSnapshot);
          showToast('🔓 تم فتح المعاينة السرية لك فقط — الموقع ما زال مغلقاً للعامة!');
        } else {
          showToast('❌ الرمز غير صحيح — تأكد من كتابته بالإنجليزية بدون أخطاء.');
          inp.select();
        }
      });
    }

    // 5 taps on either the brand/logo row OR the lock title opens the built-in modal reliably
    var targets = [
      document.querySelector('#portal-lock-screen .sign-logo-row'),
      $('lock-sign-title')
    ];
    var tapCount = 0;
    var tapTimer = null;
    for (var ti = 0; ti < targets.length; ti++) {
      if (!targets[ti]) continue;
      targets[ti].addEventListener('click', function (ev) {
        ev.stopPropagation();
        tapCount++;
        clearTimeout(tapTimer);
        tapTimer = setTimeout(function () { tapCount = 0; }, 4500);
        if (tapCount >= 5) {
          tapCount = 0;
          clearTimeout(tapTimer);
          openSecretUnlockModal();
        }
      });
    }
  }

  function $(id) { return document.getElementById(id); }

  var toastTimer = null;
  function showToast(msg) {
    var el = $('portal-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.add('hidden'); }, 3200);
  }

  function parseVerMajor(vStr) {
    var m = String(vStr || '').trim().replace(/^v/i, '').match(/^(\d+)/);
    return m ? (parseInt(m[1], 10) || 0) : 0;
  }

  function fbGet(path, ms) {
    return new Promise(function (resolve, reject) {
      var done = false;
      var t = setTimeout(function () { if (!done) { done = true; reject(new Error('TIMEOUT')); } }, ms || 8000);
      var url = DB_URL + path + (path.indexOf('?') >= 0 ? '' : '.json');
      fetch(url).then(function (r) {
        if (done) return;
        done = true; clearTimeout(t);
        if (!r.ok) { reject(new Error('HTTP_' + r.status)); return; }
        r.json().then(resolve).catch(reject);
      }).catch(function (e) { if (!done) { done = true; clearTimeout(t); reject(e); } });
    });
  }

  function animateNumber(el, targetVal) {
    if (!el) return;
    var end = Math.max(0, Math.floor(Number(targetVal) || 0));
    var dur = 750, t0 = performance.now();
    function tick(now) {
      var p = Math.min(1, (now - t0) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * eased).toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function copyTextSafe(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        return legacyCopy(text);
      });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    } catch (e) {}
  }

  /* ===== 1. CINEMATIC 60 FPS OFFICIAL LOGO INTRO SPLASH ===== */
  function runPortalSplash() {
    var root = $('portal-splash');
    if (!root) return;
    var cv = $('splash-dust-cv'), ctx = cv ? cv.getContext('2d') : null;
    var L1 = root.querySelector('[data-sp="l1"]');
    var L2 = root.querySelector('[data-sp="l2"]');
    var L3 = root.querySelector('[data-sp="l3"]');
    var L4 = root.querySelector('[data-sp="l4"]');
    var draws = root.querySelectorAll('[data-sp-draw="1"]');
    var arcs  = root.querySelectorAll('[data-sp-arc="1"]');
    var sweep = root.querySelector('[data-sp-sweep="1"]');
    var pulse = root.querySelector('[data-sp-pulse="1"]');
    var sheen = root.querySelector('[data-sp-sheen="1"]');
    var tBlk  = $('splash-title-block');
    var pBar  = $('splash-progress-bar');

    function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
    function seg(p, a, b) { return clamp01((p - a) / (b - a)); }
    function easeOutCubic(x) { var u = clamp01(x); return 1 - Math.pow(1 - u, 3); }
    function easeOutBack(x) { var u = clamp01(x), c1 = 1.45, c3 = 2.45; return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); }
    function easeInOutQuart(x) { var u = clamp01(x); return u < 0.5 ? 8 * u * u * u * u : 1 - Math.pow(-2 * u + 2, 4) / 2; }

    var dust = [];
    for (var i = 0; i < 24; i++) {
      dust.push({ x: Math.random(), y: Math.random(), r: 1.5 + Math.random() * 2.5, vy: -0.018 - Math.random() * 0.02, ph: Math.random() * 6.28, gold: i % 2 === 0 });
    }
    if (cv) { cv.width = Math.max(320, global.innerWidth); cv.height = Math.max(320, global.innerHeight); }

    var DURATION = 2.35, t = 0, lastTs = 0, closed = false, titleIn = false;
    function finish() {
      if (closed) return;
      if (!global.__portalGateReady && t < 1.6) return;
      closed = true;
      root.classList.add('is-fade-out');
      setTimeout(function () { if (root && root.parentNode) root.parentNode.removeChild(root); }, 460);
    }
    root.addEventListener('click', finish);
    root.addEventListener('touchstart', finish, { passive: true });

    function frame(ts) {
      if (closed) return;
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts; t += dt;
      var p = clamp01(t / DURATION);

      if (ctx && cv) {
        ctx.clearRect(0, 0, cv.width, cv.height);
        for (var k = 0; k < dust.length; k++) {
          var d = dust[k];
          d.y = (d.y + d.vy * dt + 1) % 1;
          var al = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 3 + d.ph));
          ctx.fillStyle = d.gold ? ('rgba(245,197,66,' + al.toFixed(2) + ')') : ('rgba(45,212,133,' + al.toFixed(2) + ')');
          ctx.beginPath(); ctx.arc(d.x * cv.width, d.y * cv.height, d.r, 0, Math.PI * 2); ctx.fill();
        }
      }

      var p1 = easeOutCubic(seg(p, 0.0, 0.28));
      var p2 = easeOutCubic(seg(p, 0.14, 0.50));
      var p3 = easeOutBack(seg(p, 0.32, 0.62));
      var p4 = easeOutBack(seg(p, 0.42, 0.70));

      for (var di = 0; di < draws.length; di++) draws[di].setAttribute('stroke-dashoffset', ((1 - p1) * 100).toFixed(2));
      for (var ai = 0; ai < arcs.length; ai++) arcs[ai].setAttribute('stroke-dashoffset', ((1 - p2) * 100).toFixed(2));
      if (L1) { L1.setAttribute('opacity', p1.toFixed(3)); L1.setAttribute('transform', 'scale(' + (0.86 + 0.14 * p1).toFixed(4) + ')'); }
      if (L2) { L2.setAttribute('opacity', p2.toFixed(3)); }
      if (sweep) sweep.setAttribute('transform', 'rotate(' + (-75 * (1 - easeOutCubic(seg(p, 0.18, 0.74)))).toFixed(2) + ')');
      if (L3) { L3.setAttribute('opacity', clamp01(p3).toFixed(3)); L3.setAttribute('transform', 'scale(' + (0.7 + 0.3 * p3).toFixed(4) + ')'); }
      if (pulse) { var pr = 12 + (seg(p, 0.44, 0.92) * 28); pulse.setAttribute('r', pr.toFixed(1)); pulse.setAttribute('opacity', Math.max(0, 0.8 - seg(p, 0.44, 0.92) * 0.8).toFixed(2)); }
      if (L4) { L4.setAttribute('opacity', clamp01(p4).toFixed(3)); L4.setAttribute('transform', 'scale(' + (0.45 + 0.55 * p4).toFixed(4) + ')'); }
      if (sheen) {
        var sp = seg(p, 0.58, 0.92);
        if (sp > 0 && sp < 1) {
          sheen.setAttribute('x', (-380 + easeInOutQuart(sp) * 760).toFixed(1));
          sheen.setAttribute('opacity', (Math.sin(sp * Math.PI) * 0.68).toFixed(3));
        } else sheen.setAttribute('opacity', '0');
      }
      if (p > 0.28 && !titleIn && tBlk) { titleIn = true; tBlk.classList.add('is-in'); }
      if (pBar) pBar.style.transform = 'scaleX(' + easeOutCubic(seg(p, 0.25, 0.90)).toFixed(3) + ')';

      if (t >= DURATION + 0.15) { finish(); return; }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ===== 2. ENHANCED 60 FPS TOPOGRAPHIC + RADAR + SONAR LOCKS + PARTICLES CANVAS ===== */
  function startBackgroundRadar() {
    var cv = $('bg-radar-canvas');
    if (!cv) return;
    var ctx = cv.getContext('2d');
    if (!ctx) return;

    var w = 640, h = 480;
    var blips = [];
    for (var i = 0; i < 30; i++) {
      blips.push({
        x: Math.random(), y: Math.random(),
        r: 1.4 + Math.random() * 2.4,
        vy: -0.008 - Math.random() * 0.012,
        ph: Math.random() * 6.28,
        gold: i % 3 === 0
      });
    }

    // 3 living tactical sonar targets that smoothly lock on and relocate
    var targets = [
      { x: 0.18, y: 0.26, life: 0.1, speed: 0.22, gold: false },
      { x: 0.82, y: 0.44, life: 0.5, speed: 0.18, gold: true },
      { x: 0.28, y: 0.74, life: 0.8, speed: 0.20, gold: false }
    ];

    function resize() {
      w = cv.width = Math.max(320, global.innerWidth || 640);
      h = cv.height = Math.max(320, global.innerHeight || 480);
    }
    resize();
    global.addEventListener('resize', resize);

    var t = 0, lastTs = 0;
    function frame(ts) {
      if (!lastTs) lastTs = ts;
      var dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts; t += dt;
      ctx.clearRect(0, 0, w, h);

      // 1. Tactical coordinate grid
      ctx.strokeStyle = 'rgba(45, 212, 133, 0.042)';
      ctx.lineWidth = 1;
      var step = 58;
      ctx.beginPath();
      for (var gx = 0; gx < w; gx += step) { ctx.moveTo(gx, 0); ctx.lineTo(gx, h); }
      for (var gy = 0; gy < h; gy += step) { ctx.moveTo(0, gy); ctx.lineTo(w, gy); }
      ctx.stroke();

      // 2. Flowing Green Land Topographic Contour Waves
      for (var wi = 0; wi < 4; wi++) {
        ctx.strokeStyle = wi % 2 === 0 ? 'rgba(45, 212, 133, 0.075)' : 'rgba(245, 197, 66, 0.052)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        var baseY = h * (0.22 + wi * 0.21);
        for (var x = 0; x <= w; x += 28) {
          var y = baseY + Math.sin(x * 0.007 + t * 0.45 + wi * 1.4) * 26 + Math.cos(x * 0.013 - t * 0.3 + wi) * 12;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // 3. Large Radar Rings + Rotating Sweep
      var cx = w * 0.5, cy = Math.min(h * 0.32, 260);
      var maxR = Math.min(w, h) * 0.65;
      ctx.strokeStyle = 'rgba(45, 212, 133, 0.075)';
      ctx.lineWidth = 1.2;
      for (var rI = 1; rI <= 4; rI++) {
        ctx.beginPath();
        ctx.arc(cx, cy, (maxR * rI) / 4, 0, Math.PI * 2);
        ctx.stroke();
      }
      var sweepAng = t * 0.40;
      ctx.fillStyle = 'rgba(45, 212, 133, 0.05)';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, maxR, sweepAng - 0.44, sweepAng);
      ctx.closePath();
      ctx.fill();

      // 4. Tactical Sonar Lock Targets
      for (var ti = 0; ti < targets.length; ti++) {
        var tg = targets[ti];
        tg.life += dt * tg.speed;
        if (tg.life >= 1) {
          tg.life = 0;
          tg.x = 0.10 + Math.random() * 0.80;
          tg.y = 0.14 + Math.random() * 0.72;
        }
        var tx = tg.x * w, ty = tg.y * h;
        var a = Math.sin(tg.life * Math.PI);
        var col = tg.gold ? '245,197,66' : '45,212,133';
        ctx.strokeStyle = 'rgba(' + col + ',' + (a * 0.32).toFixed(3) + ')';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(tx, ty, 6 + tg.life * 28, 0, Math.PI * 2);
        ctx.stroke();

        // Corner brackets around target
        var br = 11;
        ctx.strokeStyle = 'rgba(' + col + ',' + (a * 0.40).toFixed(3) + ')';
        ctx.beginPath();
        ctx.moveTo(tx - br, ty - 5); ctx.lineTo(tx - br, ty - br); ctx.lineTo(tx - 5, ty - br);
        ctx.moveTo(tx + 5, ty - br); ctx.lineTo(tx + br, ty - br); ctx.lineTo(tx + br, ty - 5);
        ctx.moveTo(tx - br, ty + 5); ctx.lineTo(tx - br, ty + br); ctx.lineTo(tx - 5, ty + br);
        ctx.moveTo(tx + 5, ty + br); ctx.lineTo(tx + br, ty + br); ctx.lineTo(tx + br, ty + 5);
        ctx.stroke();

        ctx.fillStyle = 'rgba(' + col + ',' + (a * 0.65).toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(tx, ty, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Drifting Golden & Emerald Particles
      for (var bi = 0; bi < blips.length; bi++) {
        var b = blips[bi];
        b.y = (b.y + b.vy * dt + 1) % 1;
        var alpha = 0.18 + 0.52 * (0.5 + 0.5 * Math.sin(t * 2.2 + b.ph));
        ctx.fillStyle = b.gold
          ? ('rgba(245, 197, 66, ' + alpha.toFixed(2) + ')')
          : ('rgba(45, 212, 133, ' + alpha.toFixed(2) + ')');
        ctx.beginPath();
        ctx.arc(b.x * w, b.y * h, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ===== 3. SCROLL REVEAL + TOP PROGRESS BEAM + ACTIVE NAV SPY + SCROLL TOP ===== */
  function initScrollRevealAndChrome() {
    var els = document.querySelectorAll('.reveal-el');
    if (!('IntersectionObserver' in global)) {
      for (var i = 0; i < els.length; i++) els[i].classList.add('is-visible');
    } else {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (ent) {
          if (ent.isIntersecting) {
            ent.target.classList.add('is-visible');
            obs.unobserve(ent.target);
          }
        });
      }, { threshold: 0.10 });
      for (var j = 0; j < els.length; j++) obs.observe(els[j]);
    }

    var progBar = $('scroll-progress-bar');
    var topBtn  = $('btn-scroll-top');
    var navLinks = document.querySelectorAll('.qnav-pill[data-sec]');
    var ticking = false;

    function onScrollUpdate() {
      ticking = false;
      var sy = global.scrollY || document.documentElement.scrollTop || 0;
      var docH = Math.max(1, document.documentElement.scrollHeight - global.innerHeight);
      if (progBar) {
        var ratio = Math.max(0, Math.min(1, sy / docH));
        progBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
      }
      if (topBtn) {
        topBtn.classList.toggle('hidden', sy < 360);
      }
      if (navLinks.length) {
        var currentSec = 'download-zone';
        for (var k = 0; k < navLinks.length; k++) {
          var sid = navLinks[k].getAttribute('data-sec');
          var secEl = $(sid);
          if (secEl) {
            var rect = secEl.getBoundingClientRect();
            if (rect.top <= 160) currentSec = sid;
          }
        }
        for (var m = 0; m < navLinks.length; m++) {
          navLinks[m].classList.toggle('is-current', navLinks[m].getAttribute('data-sec') === currentSec);
        }
      }
    }

    global.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScrollUpdate);
      }
    }, { passive: true });
    onScrollUpdate();

    if (topBtn) {
      topBtn.addEventListener('click', function () {
        global.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* ===== 4. v6.0 TRAFFIC SOURCE TRACKING (?src=ig / tg / evo / fb / wa) & ATOMIC ANALYTICS ===== */
  var PORTAL_VISIT_LOGGED = false;
  var PORTAL_UID_KEY = 'siyadat_portal_uid_v1';
  var PORTAL_DAY_KEY = 'siyadat_portal_day_v1';
  var PORTAL_THROTTLE_KEY = 'siyadat_portal_last_hit_v1';
  var PORTAL_SRC_KEY = 'siyadat_portal_src_v1';
  var currentTrafficSource = 'direct';

  function detectTrafficSource() {
    var raw = '';
    try {
      var sp = new URLSearchParams(global.location.search);
      raw = sp.get('src') || sp.get('utm_source') || sp.get('ref') || '';
    } catch (e) {}

    var norm = String(raw || '').toLowerCase().trim().replace(/[^a-z0-9_-]/g, '');
    var aliasMap = {
      instagram: 'ig', insta: 'ig', ig: 'ig',
      telegram: 'tg', tele: 'tg', tg: 'tg',
      facebook: 'fb', fb: 'fb',
      whatsapp: 'wa', wa: 'wa',
      evogaming: 'evo', evo: 'evo',
      youtube: 'yt', yt: 'yt',
      tiktok: 'tt', tt: 'tt'
    };

    if (norm) {
      norm = (aliasMap[norm] || norm).slice(0, 18);
      try { sessionStorage.setItem(PORTAL_SRC_KEY, norm); } catch (e) {}
      currentTrafficSource = norm;
      return norm;
    }

    try {
      var saved = sessionStorage.getItem(PORTAL_SRC_KEY);
      if (saved) { currentTrafficSource = saved; return saved; }
    } catch (e) {}

    // Fallback to document.referrer if available
    try {
      var ref = String(document.referrer || '').toLowerCase();
      if (ref.indexOf('instagram') >= 0) currentTrafficSource = 'ig';
      else if (ref.indexOf('t.me') >= 0 || ref.indexOf('telegram') >= 0) currentTrafficSource = 'tg';
      else if (ref.indexOf('facebook') >= 0 || ref.indexOf('fb.com') >= 0) currentTrafficSource = 'fb';
      else if (ref.indexOf('youtube') >= 0 || ref.indexOf('youtu.be') >= 0) currentTrafficSource = 'yt';
      else currentTrafficSource = 'direct';
    } catch (e) {
      currentTrafficSource = 'direct';
    }
    return currentTrafficSource;
  }

  function getTodayKeyUtc3() {
    var d = new Date();
    function p2(n) { return n < 10 ? ('0' + n) : String(n); }
    return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
  }

  function fbPatchSilent(path, bodyObj) {
    try {
      fetch(DB_URL + path + '.json', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyObj),
        keepalive: true
      }).catch(function () {});
    } catch (e) {}
  }

  function fbPatchPromise(path, bodyObj, ms) {
    return new Promise(function (resolve, reject) {
      var done = false;
      var t = setTimeout(function () { if (!done) { done = true; reject(new Error('TIMEOUT')); } }, ms || 8000);
      fetch(DB_URL + path + '.json', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyObj)
      }).then(function (r) {
        if (done) return;
        done = true; clearTimeout(t);
        if (!r.ok) { reject(new Error('HTTP_' + r.status)); return; }
        r.json().then(resolve).catch(function () { resolve({}); });
      }).catch(function (e) {
        if (!done) { done = true; clearTimeout(t); reject(e); }
      });
    });
  }

  function trackPortalVisitOnce(isLocked) {
    if (isOwnerBypassActive()) return;
    if (PORTAL_VISIT_LOGGED) return;
    PORTAL_VISIT_LOGGED = true;

    var now = Date.now();
    try {
      var prevHit = Number(sessionStorage.getItem(PORTAL_THROTTLE_KEY) || '0');
      if (prevHit > 0 && (now - prevHit) < 60000) return;
      sessionStorage.setItem(PORTAL_THROTTLE_KEY, String(now));
    } catch (e) {}

    var today = getTodayKeyUtc3();
    var srcKey = detectTrafficSource();
    var isLifetimeUnique = false;
    var isDailyUnique = false;
    try {
      if (!localStorage.getItem(PORTAL_UID_KEY)) {
        localStorage.setItem(PORTAL_UID_KEY, 'v_' + now.toString(36));
        isLifetimeUnique = true;
      }
      if (localStorage.getItem(PORTAL_DAY_KEY) !== today) {
        localStorage.setItem(PORTAL_DAY_KEY, today);
        isDailyUnique = true;
      }
    } catch (e) {}

    var inc1 = { '.sv': { increment: 1 } };
    var rootPatch = {
      totalVisits: inc1,
      lastVisitAt: { '.sv': 'timestamp' },
      lastSource: srcKey
    };
    var dayPatch = { visits: inc1 };
    if (isLifetimeUnique) rootPatch.uniqueVisitors = inc1;
    if (isDailyUnique) dayPatch.unique = inc1;
    if (isLocked) {
      rootPatch.lockedVisits = inc1;
      dayPatch.lockedVisits = inc1;
    }

    fbPatchSilent('/config/portal_stats', rootPatch);
    fbPatchSilent('/config/portal_stats/daily/' + today, dayPatch);
    fbPatchSilent('/config/portal_stats/sources/' + srcKey, { visits: inc1, lastAt: { '.sv': 'timestamp' } });
    fbPatchSilent('/config/portal_stats/daily/' + today + '/sources/' + srcKey, { visits: inc1 });
  }

  function trackPortalClick(kind) {
    if (isOwnerBypassActive()) return;
    var today = getTodayKeyUtc3();
    var srcKey = currentTrafficSource || detectTrafficSource();
    var inc1 = { '.sv': { increment: 1 } };
    var rootPatch = { lastClickAt: { '.sv': 'timestamp' } };
    var dayPatch = {};
    var srcPatch = {};

    if (kind === 'apk') {
      rootPatch.apkClicks = inc1;
      dayPatch.apkClicks = inc1;
      srcPatch.apkClicks = inc1;
    } else if (kind === 'tg') {
      rootPatch.tgClicks = inc1;
      dayPatch.tgClicks = inc1;
      srcPatch.tgClicks = inc1;
    } else if (kind === 'card') {
      rootPatch.cardExports = inc1;
      dayPatch.cardExports = inc1;
      srcPatch.cardExports = inc1;
    } else {
      rootPatch.socialClicks = inc1;
      dayPatch.socialClicks = inc1;
      srcPatch.socialClicks = inc1;
    }

    fbPatchSilent('/config/portal_stats', rootPatch);
    fbPatchSilent('/config/portal_stats/daily/' + today, dayPatch);
    fbPatchSilent('/config/portal_stats/sources/' + srcKey, srcPatch);
  }

  /* ===== 5. PORTAL PROTECTION LAYER + SWINGING SIGN + LIVE COUNTDOWN ===== */
  var lockCountdownTimer = null;

  function linkifySafeHtml(txt) {
    var safe = String(txt || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return safe.replace(/(https?:\/\/[^\s<]+)/g, '<a class="ann-inline-link" href="$1" target="_blank" rel="noopener">$1</a>');
  }

  function applyPortalLockState(ctl) {
    var c = (ctl && typeof ctl === 'object') ? ctl : {};
    var lockScreen = $('portal-lock-screen');
    if (!lockScreen) return false;

    var soc = c.socialLinks || DEFAULT_SOCIAL;
    if ($('lsoc-tg')) $('lsoc-tg').href = soc.telegram || DEFAULT_SOCIAL.telegram;
    if ($('lsoc-fb')) $('lsoc-fb').href = soc.facebook || DEFAULT_SOCIAL.facebook;
    if ($('lsoc-ig')) $('lsoc-ig').href = soc.instagram || DEFAULT_SOCIAL.instagram;

    if (!c.portalLocked || isOwnerBypassActive()) {
      document.body.classList.remove('is-portal-locked');
      lockScreen.classList.add('hidden');
      if (lockCountdownTimer) { clearInterval(lockCountdownTimer); lockCountdownTimer = null; }
      syncOwnerBypassBar(!!c.portalLocked);
      return false;
    }
    syncOwnerBypassBar(false);

    document.body.classList.add('is-portal-locked');
    if ($('btn-primary-download')) $('btn-primary-download').setAttribute('href', '#');
    lockScreen.classList.remove('hidden');

    if ($('lock-sign-title')) $('lock-sign-title').textContent = c.portalLockTitle || 'الموقع مغلق مؤقتاً';
    if ($('lock-sign-reason')) {
      $('lock-sign-reason').innerHTML = linkifySafeHtml(c.portalLockReason || 'نستعد حالياً لإطلاق التحديث المنتظر — ترقّبوا الافتتاح في الموعد الموعود!');
    }

    var reopenWrap = $('lock-reopen-wrap');
    var reopenLbl  = $('lock-reopen-label');
    var cdGrid     = $('lock-countdown-grid');
    var targetTs   = Number(c.portalReopenAt || 0);
    var labelStr   = String(c.portalReopenLabel || '').trim();

    if (lockCountdownTimer) { clearInterval(lockCountdownTimer); lockCountdownTimer = null; }

    if (targetTs > 0 || labelStr) {
      if (reopenWrap) reopenWrap.classList.remove('hidden');
      if (reopenLbl) {
        if (labelStr) {
          reopenLbl.textContent = '📅 ' + labelStr;
          reopenLbl.classList.remove('hidden');
        } else if (targetTs > 0) {
          try {
            var dStr = new Date(targetTs).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' });
            reopenLbl.textContent = '📅 الموعد الموعود: ' + dStr;
            reopenLbl.classList.remove('hidden');
          } catch (e) { reopenLbl.classList.add('hidden'); }
        } else {
          reopenLbl.classList.add('hidden');
        }
      }

      if (targetTs > 0 && cdGrid) {
        cdGrid.classList.remove('hidden');
        function pad2(n) { return n < 10 ? ('0' + n) : String(n); }
        function pulseDigit(el, txt) {
          if (!el || el.textContent === txt) return;
          el.textContent = txt;
          el.classList.add('is-tick');
          setTimeout(function () { el.classList.remove('is-tick'); }, 180);
        }
        function tickCd() {
          var diff = Math.max(0, targetTs - Date.now());
          var d = Math.floor(diff / 86400000);
          var h = Math.floor((diff % 86400000) / 3600000);
          var m = Math.floor((diff % 3600000) / 60000);
          var s = Math.floor((diff % 60000) / 1000);
          pulseDigit($('cd-days'),  pad2(d));
          pulseDigit($('cd-hours'), pad2(h));
          pulseDigit($('cd-mins'),  pad2(m));
          pulseDigit($('cd-secs'),  pad2(s));
          if (diff <= 0) {
            clearInterval(lockCountdownTimer); lockCountdownTimer = null;
            if (reopenLbl) { reopenLbl.textContent = '✨ حان الموعد! جاري التحقق من الفتح...'; reopenLbl.classList.remove('hidden'); }
            fbGet('/config/app_control', 7000).then(applyAppControl).catch(function () {});
          }
        }
        tickCd();
        lockCountdownTimer = setInterval(tickCd, 1000);
      } else if (cdGrid) {
        cdGrid.classList.add('hidden');
      }
    } else if (reopenWrap) {
      reopenWrap.classList.add('hidden');
    }
    return true;
  }

  /* ===== 6. LIVE FIREBASE SYNC ===== */
  function renderFeatures(is16) {
    var box = $('features-grid');
    if (!box) return;
    var list = is16 ? FEATURES_16 : FEATURES_15;
    if ($('features-sec-title')) {
      $('features-sec-title').textContent = is16 ? '👑 أبرز إضافات «ملحمة بلاد الصدع»' : '⚔ أبرز مميزات سيادة الأرض';
    }
    box.innerHTML = '';
    list.forEach(function (f) {
      var card = document.createElement('div');
      card.className = 'feat-card';
      card.innerHTML = '<div class="feat-ico">' + f.ico + '</div><div><strong>' + f.title + '</strong><p>' + f.desc + '</p></div>';
      box.appendChild(card);
    });
  }

  function applySocialLinks(soc) {
    var tg = (soc && soc.telegram) || DEFAULT_SOCIAL.telegram;
    var fb = (soc && soc.facebook) || DEFAULT_SOCIAL.facebook;
    var ig = (soc && soc.instagram) || DEFAULT_SOCIAL.instagram;
    activeSocial = { telegram: tg, facebook: fb, instagram: ig };
    if ($('soc-link-tg')) $('soc-link-tg').href = tg;
    if ($('soc-link-fb')) $('soc-link-fb').href = fb;
    if ($('soc-link-ig')) $('soc-link-ig').href = ig;
    if ($('ft-tg')) $('ft-tg').href = tg;
    if ($('ft-fb')) $('ft-fb').href = fb;
    if ($('ft-ig')) $('ft-ig').href = ig;
    if ($('btn-backup-telegram')) $('btn-backup-telegram').href = tg;
  }

  function applyAppControl(ctl) {
    var c = (ctl && typeof ctl === 'object') ? ctl : {};
    lastControlSnapshot = c;
    var lockedNow = applyPortalLockState(c);
    trackPortalVisitOnce(lockedNow);
    if (lockedNow) return;
    var preview16 = false;
    try { preview16 = (new URLSearchParams(global.location.search).get('preview') === '16'); } catch (e) {}
    if (isOwnerBypassActive() && c.portalLocked) preview16 = true;

    var rawVer = String(c.latestVersion || '').trim();
    var maj = parseVerMajor(rawVer);
    var showVer = preview16 ? '16.0' : (rawVer || '15.0');
    var is16Mode = preview16 || (maj >= 16);
    activeLiveVersion = showVer;

    if ($('hdr-ver-pill')) $('hdr-ver-pill').textContent = 'v' + showVer;
    if ($('stat-live-version')) $('stat-live-version').textContent = showVer;
    if ($('dl-btn-title')) $('dl-btn-title').textContent = 'تحميل سيادة الأرض ' + showVer + ' (APK مباشر)';

    if (is16Mode) {
      if ($('hero-edition-badge')) $('hero-edition-badge').textContent = '👑 التحديث الأضخم: ملحمة بلاد الصدع — متاح الآن';
      if ($('hero-title')) $('hero-title').innerHTML = 'انطلق في <span class="gold-txt">ملحمة بلاد الصدع</span> وافرض سيادتك على الأرض';
      if ($('hero-subtitle')) $('hero-subtitle').textContent = 'طور قصة كامل من 5 فصول و12 خريطة مستقلة بسطح مكتب القائد (واتساب القرارات • فيسبوك • الملفات السرية) و11 شارة موشن جرافيك 60 FPS — بالإضافة للأونلاين 1v1 والكتائب والصمود!';
    }
    renderFeatures(is16Mode);

    var soc = c.socialLinks || DEFAULT_SOCIAL;
    applySocialLinks(soc);

    var dlUrl = String(c.updateUrl || '').trim() || soc.telegram || DEFAULT_SOCIAL.telegram;
    if ($('btn-primary-download')) $('btn-primary-download').href = dlUrl;
    if ($('dl-btn-sub')) {
      var isDirectApk = /\.apk(\?|$)/i.test(dlUrl) || dlUrl.indexOf('github.com') >= 0;
      $('dl-btn-sub').textContent = isDirectApk
        ? 'رابط تحميل مباشر وسريع (GitHub Releases) • أندرويد مجاناً'
        : 'مجانية بالكامل • أندرويد • أوفلاين + أونلاين';
    }

    if (c.updateMessage && $('update-note-strip')) {
      $('update-note-strip').textContent = '✨ جديد هذا الإصدار: ' + c.updateMessage;
      $('update-note-strip').classList.remove('hidden');
    }

    if (c.maintenance && $('portal-maint-banner')) {
      if ($('portal-maint-text')) $('portal-maint-text').textContent = c.maintenanceMessage || 'جاري إجراء صيانة وتحسينات سريعة للخوادم — سنعود قريباً!';
      $('portal-maint-banner').classList.remove('hidden');
    }
  }

  function loadLiveStatsAndAnnouncements() {
    fbGet('/config/app_control', 4500).then(function (ctl) { global.__portalGateReady = true; applyAppControl(ctl); }).catch(function () { global.__portalGateReady = true; applyAppControl(null); });

    fbGet('/players.json?shallow=true', 7500).then(function (keysObj) {
      var total = (keysObj && typeof keysObj === 'object') ? Object.keys(keysObj).length : 0;
      if (total > 0) animateNumber($('stat-total-players'), total);
    }).catch(function () {});

    fbGet('/public_profiles', 8500).then(function (pubs) {
      if (!pubs || typeof pubs !== 'object') return;
      var now = Date.now(), onlineCnt = 0;
      for (var u in pubs) {
        if (!Object.prototype.hasOwnProperty.call(pubs, u)) continue;
        var p = pubs[u] && pubs[u].presence;
        if (p && p.lastSeen && (now - Number(p.lastSeen)) <= 150000) onlineCnt++;
      }
      animateNumber($('stat-online-now'), onlineCnt);
    }).catch(function () {});

    fbGet('/announcements', 8000).then(function (annMap) {
      if (!annMap || typeof annMap !== 'object') return;
      var arr = [];
      for (var k in annMap) {
        var a = annMap[k];
        if (a && a.active !== false && a.title) arr.push(a);
      }
      if (!arr.length) return;
      arr.sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
      var top = arr[0];
      if ($('live-ann-title')) $('live-ann-title').textContent = top.title;
      if ($('live-ann-body')) $('live-ann-body').innerHTML = linkifySafeHtml(top.body || '');
      if ($('live-ann-date') && top.createdAt) {
        try { $('live-ann-date').textContent = new Date(top.createdAt).toLocaleDateString('ar-EG'); } catch (e) {}
      }
      if (top.imageData && $('live-ann-img')) {
        $('live-ann-img').src = top.imageData;
        $('live-ann-img').classList.remove('hidden');
      }
      if ($('live-ann-section')) $('live-ann-section').classList.remove('hidden');
    }).catch(function () {});
  }

  /* ===== 7. v6.0 TACTICAL FIELD MANUAL ACCORDION ===== */
  function initTacticsAccordion() {
    var box = $('tactics-accordion');
    if (!box) return;
    var items = box.querySelectorAll('.tac-item');
    for (var i = 0; i < items.length; i++) {
      (function (item) {
        var btn = item.querySelector('.tac-trigger');
        if (!btn) return;
        btn.addEventListener('click', function () {
          var wasOpen = item.classList.contains('is-open');
          for (var j = 0; j < items.length; j++) {
            items[j].classList.remove('is-open');
            var tb = items[j].querySelector('.tac-trigger');
            if (tb) tb.setAttribute('aria-expanded', 'false');
          }
          if (!wasOpen) {
            item.classList.add('is-open');
            btn.setAttribute('aria-expanded', 'true');
          }
        });
      })(items[i]);
    }
  }

  /* ===== 8. v6.0 SADAR-OS COMMANDER ID CARD GENERATOR (1080x640 Canvas 2D) ===== */
  function initCommanderCardStudio() {
    var cv = $('commander-id-canvas');
    if (!cv) return;
    var ctx = cv.getContext('2d');
    if (!ctx) return;

    var BRANCHES = {
      titan:  { title: 'سلاح المدرعات — دبابات تيتان', code: 'ARMOR-TITAN', accent: '#f5c542', accent2: '#2dd485', ico: '🚜', spec: 'اختراق حصون • قصف مزدوج' },
      tunnel: { title: 'سلاح الهندسة — الأنفاق التكتيكية', code: 'ENG-TUNNEL', accent: '#38bdf8', accent2: '#2dd485', ico: '🚇', spec: 'التفاف تحت البحر • تدمير تشويش' },
      apache: { title: 'القوات الجوية — سرب الأباتشي', code: 'AIR-APACHE', accent: '#2dd485', accent2: '#f5c542', ico: '🚁', spec: 'دعم جوي قريب • صيد أهداف' },
      intel:  { title: 'مكتب القيادة — استخبارات SADAR', code: 'CMD-SADAR', accent: '#f5c542', accent2: '#38bdf8', ico: '💻', spec: 'قرارات قيادية • أرشيف سري' }
    };

    var cardState = {
      name: '',
      clan: '',
      branch: 'titan',
      rank: 'قائد كتيبة',
      serial: makeSerial()
    };

    var logoImg = new Image();
    var logoLoaded = false;
    logoImg.crossOrigin = 'anonymous';
    logoImg.onload = function () { logoLoaded = true; drawCard(true); };
    logoImg.src = './logo.png';

    function makeSerial() {
      var n = Math.floor(1000 + Math.random() * 8999);
      var letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
      var ch = letters.charAt(Math.floor(Math.random() * letters.length));
      return 'SDR-' + ch + n;
    }

    function roundRectPath(c, x, y, w, h, r) {
      c.beginPath();
      c.moveTo(x + r, y);
      c.arcTo(x + w, y, x + w, y + h, r);
      c.arcTo(x + w, y + h, x, y + h, r);
      c.arcTo(x, y + h, x, y, r);
      c.arcTo(x, y, x + w, y, r);
      c.closePath();
    }

    // Crisp vector radar emblem fallback matching logo.png (guarantees clean PNG export even on file://)
    function drawVectorEmblem(c, cx, cy, r) {
      c.save();
      c.translate(cx, cy);
      c.fillStyle = '#E8E4DA';
      c.strokeStyle = '#0C1720';
      c.lineWidth = r * 0.08;
      c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.fill(); c.stroke();

      c.fillStyle = 'rgba(43,54,63,0.42)';
      c.beginPath();
      c.moveTo(0, 0);
      c.arc(0, 0, r * 0.94, -Math.PI / 2, -0.4);
      c.closePath();
      c.fill();

      c.strokeStyle = '#0C1720';
      c.lineWidth = 2.5;
      c.beginPath(); c.arc(0, 0, r * 0.54, 0, Math.PI * 2); c.stroke();

      c.strokeStyle = '#268C58';
      c.lineWidth = 3.5;
      c.beginPath(); c.arc(0, 0, r * 0.78, -2.5, -0.8); c.stroke();
      c.beginPath(); c.arc(0, 0, r * 0.78, 0.2, 1.8); c.stroke();

      c.fillStyle = '#F8F6F0';
      c.strokeStyle = '#E5C158';
      c.lineWidth = 4;
      c.beginPath();
      for (var k = 0; k < 6; k++) {
        var ang = -Math.PI / 2 + k * Math.PI / 3;
        var px = Math.cos(ang) * r * 0.22;
        var py = Math.sin(ang) * r * 0.22;
        if (k === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.closePath(); c.fill(); c.stroke();

      c.fillStyle = '#268C58';
      c.beginPath(); c.arc(0, 0, r * 0.08, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#C8A83B';
      c.beginPath(); c.arc(r * 0.24, -r * 0.34, r * 0.08, 0, Math.PI * 2); c.fill();
      c.restore();
    }

    function drawCard(useImg) {
      var W = 1080, H = 640;
      var br = BRANCHES[cardState.branch] || BRANCHES.titan;
      var dispName = cardState.name.trim() || 'القائد السيادي';
      var dispClan = cardState.clan.trim() || 'جمهورية سادار';

      // 1. Deep tactical metallic background
      var bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, '#071726');
      bg.addColorStop(0.52, '#05101b');
      bg.addColorStop(1, '#09241d');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Radial accent glows (pure radial gradients for 60 FPS)
      var g1 = ctx.createRadialGradient(210, 290, 20, 210, 290, 320);
      g1.addColorStop(0, 'rgba(45, 212, 133, 0.20)');
      g1.addColorStop(1, 'rgba(6, 19, 32, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, W, H);

      var g2 = ctx.createRadialGradient(890, 120, 10, 890, 120, 340);
      g2.addColorStop(0, 'rgba(245, 197, 66, 0.16)');
      g2.addColorStop(1, 'rgba(6, 19, 32, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, W, H);

      // Tactical grid & topo waves
      ctx.strokeStyle = 'rgba(45, 212, 133, 0.06)';
      ctx.lineWidth = 1;
      for (var gx = 40; gx < W; gx += 48) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
      for (var gy = 40; gy < H; gy += 48) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }

      for (var wi = 0; wi < 3; wi++) {
        ctx.strokeStyle = wi === 1 ? 'rgba(245, 197, 66, 0.10)' : 'rgba(45, 212, 133, 0.10)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (var wx = 0; wx <= W; wx += 30) {
          var wy = 190 + wi * 145 + Math.sin(wx * 0.008 + wi * 1.6) * 24;
          if (wx === 0) ctx.moveTo(wx, wy); else ctx.lineTo(wx, wy);
        }
        ctx.stroke();
      }

      // Outer & inner military frame
      roundRectPath(ctx, 18, 18, W - 36, H - 36, 26);
      ctx.strokeStyle = br.accent;
      ctx.lineWidth = 3.5;
      ctx.stroke();

      roundRectPath(ctx, 30, 30, W - 60, H - 60, 20);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Top header bar
      roundRectPath(ctx, 32, 32, W - 64, 92, 18);
      ctx.fillStyle = 'rgba(9, 24, 39, 0.92)';
      ctx.fill();
      ctx.fillStyle = br.accent;
      ctx.fillRect(32, 121, W - 64, 3);

      ctx.textBaseline = 'middle';
      ctx.textAlign = 'right';
      ctx.fillStyle = '#f5c542';
      ctx.font = '900 34px system-ui, Tahoma, Arial, sans-serif';
      ctx.fillText('بطاقة القيادة العسكرية — سيادة الأرض', W - 58, 66);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '800 18px system-ui, sans-serif';
      ctx.fillText('TERRA COMMAND • SADAR-OS MILITARY ID', W - 58, 102);

      // Serial chip on top left
      roundRectPath(ctx, 56, 52, 210, 52, 12);
      ctx.fillStyle = 'rgba(6, 17, 27, 0.92)';
      ctx.strokeStyle = br.accent2;
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = br.accent2;
      ctx.font = '900 24px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillText(cardState.serial, 161, 79);

      // Left column: Official Radar Emblem medallion + Branch Code + Barcode
      var embX = 205, embY = 296, embR = 112;
      // Orbit rings around emblem
      ctx.strokeStyle = 'rgba(245, 197, 66, 0.45)';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([12, 8]);
      ctx.beginPath(); ctx.arc(embX, embY, embR + 18, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = br.accent;
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(embX, embY, embR + 5, 0, Math.PI * 2); ctx.stroke();

      if (useImg && logoLoaded && logoImg.naturalWidth > 0) {
        ctx.save();
        ctx.beginPath(); ctx.arc(embX, embY, embR, 0, Math.PI * 2); ctx.clip();
        ctx.drawImage(logoImg, embX - embR, embY - embR, embR * 2, embR * 2);
        ctx.restore();
      } else {
        drawVectorEmblem(ctx, embX, embY, embR);
      }

      // Branch code pill beneath emblem
      roundRectPath(ctx, 74, 434, 262, 46, 12);
      ctx.fillStyle = 'rgba(13, 32, 48, 0.94)';
      ctx.strokeStyle = br.accent;
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = br.accent;
      ctx.font = '900 22px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillText(br.code, 205, 458);

      // Decorative scannable barcode stripes
      var bx = 82;
      for (var bi = 0; bi < 32; bi++) {
        var bw = (bi % 4 === 0) ? 5 : ((bi % 3 === 0) ? 3 : 2);
        ctx.fillStyle = (bi % 5 === 0) ? br.accent : 'rgba(226, 232, 240, 0.55)';
        ctx.fillRect(bx, 496, bw, 32);
        bx += bw + 4.5;
      }

      // Right column: Commander Name, Clan, Branch, Rank, Status
      var rx = W - 62;
      ctx.textAlign = 'right';
      ctx.fillStyle = '#94a3b8';
      ctx.font = '800 21px system-ui, Tahoma, Arial, sans-serif';
      ctx.fillText('الاسم الحركي للقائد', rx, 178);

      // Name plate
      roundRectPath(ctx, 374, 198, W - 434, 86, 16);
      ctx.fillStyle = 'rgba(9, 25, 40, 0.92)';
      ctx.strokeStyle = 'rgba(245, 197, 66, 0.55)';
      ctx.lineWidth = 2.4;
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = br.accent;
      ctx.fillRect(W - 68, 210, 6, 62);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 44px system-ui, Tahoma, Arial, sans-serif';
      ctx.fillText(dispName, W - 88, 243);

      // Clan & Rank dual info boxes
      var boxW = (W - 452) / 2;
      // Right box: Rank
      roundRectPath(ctx, 374 + boxW + 18, 304, boxW, 92, 14);
      ctx.fillStyle = 'rgba(10, 26, 40, 0.88)';
      ctx.strokeStyle = 'rgba(45, 212, 133, 0.42)';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 18px system-ui, Tahoma, Arial, sans-serif';
      ctx.fillText('الرتبة الميدانية', W - 80, 332);
      ctx.fillStyle = '#f5c542';
      ctx.font = '900 27px system-ui, Tahoma, Arial, sans-serif';
      ctx.fillText('★ ' + cardState.rank, W - 80, 368);

      // Left box: Clan / Sector
      roundRectPath(ctx, 374, 304, boxW, 92, 14);
      ctx.fillStyle = 'rgba(10, 26, 40, 0.88)';
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.42)';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 18px system-ui, Tahoma, Arial, sans-serif';
      ctx.fillText('الكتيبة / القطاع', 374 + boxW - 18, 332);
      ctx.fillStyle = '#38bdf8';
      ctx.font = '900 26px system-ui, Tahoma, Arial, sans-serif';
      ctx.fillText(dispClan, 374 + boxW - 18, 368);

      // Specialization banner
      roundRectPath(ctx, 374, 414, W - 434, 114, 16);
      ctx.fillStyle = 'rgba(12, 34, 34, 0.90)';
      ctx.strokeStyle = br.accent2;
      ctx.lineWidth = 2.4;
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = br.accent2;
      ctx.font = '800 19px system-ui, Tahoma, Arial, sans-serif';
      ctx.fillText('التخصص القتالي المعتمد', W - 82, 444);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 28px system-ui, Tahoma, Arial, sans-serif';
      ctx.fillText(br.ico + '  ' + br.title, W - 82, 480);

      ctx.fillStyle = '#cbd5e1';
      ctx.font = '700 18px system-ui, Tahoma, Arial, sans-serif';
      ctx.fillText('المهام: ' + br.spec, W - 82, 511);

      // Footer strip
      roundRectPath(ctx, 32, H - 84, W - 64, 50, 13);
      ctx.fillStyle = 'rgba(5, 14, 23, 0.94)';
      ctx.fill();

      ctx.textAlign = 'right';
      ctx.fillStyle = '#2dd485';
      ctx.font = '800 20px system-ui, Tahoma, Arial, sans-serif';
      ctx.fillText('● معتمد للعمليات — أوفلاين وأونلاين', W - 56, H - 59);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#f5c542';
      ctx.font = '800 20px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillText('hazemshofi.github.io/siyadat-alard', 56, H - 59);
    }

    function getSafePngDataUrl() {
      drawCard(true);
      try {
        return cv.toDataURL('image/png');
      } catch (e) {
        // Fallback to pure vector emblem if browser blocks local file:// canvas export
        drawCard(false);
        return cv.toDataURL('image/png');
      }
    }

    function downloadCardPng() {
      var dataUrl = getSafePngDataUrl();
      var safeName = (cardState.name.trim() || 'Commander').replace(/[^\w\u0600-\u06FF-]+/g, '_').slice(0, 20);
      var fname = 'TerraCommand_ID_' + safeName + '.png';
      var a = document.createElement('a');
      a.href = dataUrl;
      a.download = fname;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      trackPortalClick('card');
      showToast('🪪 تم حفظ بطاقة القائد العسكرية بدقة عالية!');
    }

    function shareCardPng() {
      var dataUrl = getSafePngDataUrl();
      trackPortalClick('card');
      if (navigator.share && global.File) {
        fetch(dataUrl).then(function (r) { return r.blob(); }).then(function (blob) {
          var file = new File([blob], 'TerraCommand_Commander_ID.png', { type: 'image/png' });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            return navigator.share({
              title: 'بطاقتي في سيادة الأرض | Terra Command',
              text: 'اصنع بطاقتك العسكرية وحمّل لعبة سيادة الأرض من الموقع الرسمي:',
              url: global.location.href.split('?')[0],
              files: [file]
            });
          }
          downloadCardPng();
        }).catch(function () { downloadCardPng(); });
      } else {
        downloadCardPng();
      }
    }

    // Bind live inputs
    if ($('cid-name')) {
      $('cid-name').addEventListener('input', function () {
        cardState.name = $('cid-name').value;
        drawCard(true);
      });
    }
    if ($('cid-clan')) {
      $('cid-clan').addEventListener('input', function () {
        cardState.clan = $('cid-clan').value;
        drawCard(true);
      });
    }
    var branchBtns = document.querySelectorAll('#cid-branch-grid .sel-chip');
    for (var bi = 0; bi < branchBtns.length; bi++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          for (var k = 0; k < branchBtns.length; k++) branchBtns[k].classList.remove('is-active');
          btn.classList.add('is-active');
          cardState.branch = btn.getAttribute('data-branch') || 'titan';
          drawCard(true);
        });
      })(branchBtns[bi]);
    }
    var rankBtns = document.querySelectorAll('#cid-rank-grid .sel-chip');
    for (var ri = 0; ri < rankBtns.length; ri++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          for (var k = 0; k < rankBtns.length; k++) rankBtns[k].classList.remove('is-active');
          btn.classList.add('is-active');
          cardState.rank = btn.getAttribute('data-rank') || 'قائد كتيبة';
          drawCard(true);
        });
      })(rankBtns[ri]);
    }
    if ($('btn-cid-download')) $('btn-cid-download').addEventListener('click', downloadCardPng);
    if ($('btn-cid-share')) $('btn-cid-share').addEventListener('click', shareCardPng);
    if ($('btn-cid-reroll')) {
      $('btn-cid-reroll').addEventListener('click', function () {
        cardState.serial = makeSerial();
        drawCard(true);
        showToast('🎲 تم توليد رقم تسلسلي تكتيكي جديد: ' + cardState.serial);
      });
    }

    drawCard(true);
  }

  /* ===== 9. v6.0 DUAL BUG REPORT & SUGGESTION PORTAL (Firebase + WhatsApp/Telegram) ===== */
  function initFeedbackPortal() {
    var form = $('portal-report-form');
    if (!form) return;

    var reportType = 'bug';
    var lastReportText = '';
    var COOLDOWN_KEY = 'siyadat_rep_cooldown_v1';

    var btnBug  = $('btn-rtype-bug');
    var btnIdea = $('btn-rtype-idea');
    var msgEl   = $('rep-message');
    var cntEl   = $('rep-char-count');
    var subBtn  = $('btn-rep-submit');
    var okBox   = $('rep-success-box');

    function setType(t) {
      reportType = t;
      if (btnBug)  btnBug.classList.toggle('is-active', t === 'bug');
      if (btnIdea) btnIdea.classList.toggle('is-active', t === 'idea');
      if (msgEl) {
        msgEl.placeholder = (t === 'bug')
          ? 'اشرح الخطأ بوضوح (في أي مهمة أو موجة ظهر؟ وما الذي حدث؟)...'
          : 'اكتب فكرتك أو الميزة التي تتمنى رؤيتها في التحديثات القادمة...';
      }
    }
    if (btnBug)  btnBug.addEventListener('click', function () { setType('bug'); });
    if (btnIdea) btnIdea.addEventListener('click', function () { setType('idea'); });

    if (msgEl && cntEl) {
      msgEl.addEventListener('input', function () {
        cntEl.textContent = msgEl.value.length + ' / 400';
      });
    }

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var text = (msgEl ? msgEl.value : '').trim();
      if (text.length < 8) {
        showToast('⚠ يرجى كتابة 8 أحرف على الأقل لشرح البلاغ أو الاقتراح.');
        if (msgEl) msgEl.focus();
        return;
      }

      // 30-second anti-spam protection
      var now = Date.now();
      try {
        var prev = Number(localStorage.getItem(COOLDOWN_KEY) || '0');
        if (prev > 0 && (now - prev) < 30000) {
          var waitSec = Math.ceil((30000 - (now - prev)) / 1000);
          showToast('⏳ انتظر ' + waitSec + ' ثانية قبل إرسال تقرير جديد.');
          return;
        }
      } catch (e) {}

      var modeVal = $('rep-mode') ? $('rep-mode').value : 'عام';
      var playerVal = ($('rep-player') ? $('rep-player').value : '').trim() || 'لاعب مجهول';
      var refNum = String(Math.floor(1000 + Math.random() * 8999));
      var refCode = 'REP-' + refNum;
      var repKey = 'rep_' + now.toString(36) + '_' + refNum;

      var payload = {
        ref: refCode,
        type: reportType,
        mode: modeVal,
        player: playerVal.slice(0, 32),
        message: text.slice(0, 400),
        version: activeLiveVersion,
        source: currentTrafficSource || 'direct',
        ua: String(navigator.userAgent || '').slice(0, 120),
        createdAt: { '.sv': 'timestamp' }
      };

      var typeLabel = (reportType === 'bug') ? '🐞 بلاغ خطأ تقني' : '💡 اقتراح ميزة';
      lastReportText =
        '🛡 سيادة الأرض (' + activeLiveVersion + ') — ' + refCode + '\n' +
        'النوع: ' + typeLabel + '\n' +
        'القسم: ' + modeVal + '\n' +
        'اللاعب: ' + playerVal + '\n' +
        'التفاصيل:\n' + text;

      if (subBtn) { subBtn.disabled = true; subBtn.textContent = '⏳ جاري الإرسال لغرفة القيادة...'; }

      var rootInc = { reportsCount: { '.sv': { increment: 1 } }, lastReportAt: { '.sv': 'timestamp' } };
      fbPatchSilent('/config/portal_stats', rootInc);

      fbPatchPromise('/config/portal_stats/reports/' + repKey, payload, 8000).then(function () {
        finishReportSuccess(refCode, true);
      }).catch(function () {
        // Graceful fallback: even if offline, let user hand off via WhatsApp/Telegram immediately
        finishReportSuccess(refCode, false);
      });
    });

    function finishReportSuccess(refCode, savedCloud) {
      try { localStorage.setItem(COOLDOWN_KEY, String(Date.now())); } catch (e) {}
      if (subBtn) {
        subBtn.disabled = false;
        subBtn.innerHTML = '<span class="btn-shine"></span>📡 إرسال لغرفة القيادة الآن';
      }
      if ($('rep-ref-code')) $('rep-ref-code').textContent = '#' + refCode;
      if ($('btn-rep-wa')) {
        $('btn-rep-wa').href = 'https://wa.me/' + WA_EMERGENCY + '?text=' + encodeURIComponent(lastReportText);
      }
      form.classList.add('hidden');
      if (okBox) okBox.classList.remove('hidden');
      showToast(savedCloud
        ? ('✅ تم حفظ التقرير #' + refCode + ' في غرفة القيادة!')
        : ('📶 تعذّر الحفظ السحابي — يمكنك إرساله فوراً عبر واتساب أو تيليغرام!'));
    }

    if ($('btn-rep-tg')) {
      $('btn-rep-tg').addEventListener('click', function () {
        copyTextSafe(lastReportText).then(function () {
          showToast('📋 تم نسخ التقرير! الصقه الآن في قناة أو تعليقات تيليغرام.');
          global.open(activeSocial.telegram || DEFAULT_SOCIAL.telegram, '_blank', 'noopener');
        });
      });
    }

    if ($('btn-rep-new')) {
      $('btn-rep-new').addEventListener('click', function () {
        if (msgEl) msgEl.value = '';
        if (cntEl) cntEl.textContent = '0 / 400';
        if (okBox) okBox.classList.add('hidden');
        form.classList.remove('hidden');
      });
    }
  }

  /* ===== 10. BOOTSTRAP ===== */
  function boot() {
    var unlockedByUrl = checkUrlSecretUnlock();
    detectTrafficSource();
    renderFeatures(false);
    applySocialLinks(DEFAULT_SOCIAL);
    runPortalSplash();
    startBackgroundRadar();
    initScrollRevealAndChrome();
    initTacticsAccordion();
    initCommanderCardStudio();
    initFeedbackPortal();
    initSecretLogoTapUnlock();
    loadLiveStatsAndAnnouncements();
    if (unlockedByUrl) {
      setTimeout(function () {
        showToast('🔓 المعاينة السرية مفعّلة لك فقط — الموقع ما زال مغلقاً للعامة!');
      }, 900);
    }

    var signRig = $('swinging-sign-rig');
    if (signRig) {
      signRig.addEventListener('click', function () {
        signRig.classList.remove('is-nudged');
        void signRig.offsetWidth;
        signRig.classList.add('is-nudged');
      });
    }
    var recheckBtn = $('btn-lock-recheck');
    if (recheckBtn) {
      recheckBtn.addEventListener('click', function () {
        recheckBtn.disabled = true; recheckBtn.textContent = '⏳ جاري التحقق...';
        fbGet('/config/app_control', 7000).then(function (ctl) {
          recheckBtn.disabled = false; recheckBtn.textContent = '🔄 التحقق الآن (هل فُتح الموقع؟)';
          applyAppControl(ctl);
          if (ctl && ctl.portalLocked) showToast('🔒 ما زال الموقع مغلقاً حالياً — تابع صفحاتنا الرسمية!');
          else showToast('🟢 فُتح الموقع! أهلاً بك في سيادة الأرض!');
        }).catch(function () {
          recheckBtn.disabled = false; recheckBtn.textContent = '🔄 التحقق الآن (هل فُتح الموقع؟)';
          showToast('📶 تعذّر التحقق — تأكد من اتصالك بالإنترنت.');
        });
      });
    }
    if ($('btn-primary-download')) {
      $('btn-primary-download').addEventListener('click', function () {
        if (document.body.classList.contains('is-portal-locked')) return;
        trackPortalClick('apk');
      });
    }
    if ($('btn-backup-telegram')) {
      $('btn-backup-telegram').addEventListener('click', function () {
        trackPortalClick('tg');
      });
    }
    ['soc-link-tg', 'soc-link-fb', 'soc-link-ig', 'lsoc-tg', 'lsoc-fb', 'lsoc-ig'].forEach(function (sid) {
      if ($(sid)) $(sid).addEventListener('click', function () { trackPortalClick('social'); });
    });
    var shareBtn = $('btn-copy-portal-link');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        var url = global.location.href.split('?')[0];
        if (navigator.share) {
          navigator.share({ title: 'سيادة الأرض | Terra Command', text: 'حمّل لعبة الاستراتيجية العربية سيادة الأرض مباشرةً!', url: url }).catch(function () {});
        } else {
          copyTextSafe(url).then(function () { showToast('🔗 تم نسخ رابط الموقع الرسمي للمشاركة!'); });
        }
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
