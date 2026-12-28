/*!
 * =====================================================================
 * سيادة الأرض | Terra Command — محرك البوابة الرسمية الفاخرة v2.0 (GitHub Pages)
 * متصل لحظياً بـ Firebase (/config/app_control • /players • /public_profiles • /announcements)
 * يتحوّل تلقائياً بين 15.0 و16.0 من متجر السيادة (صفر تسريب لـ 17)
 * المالك والمطوّر : حازم الشوفي (Hazem Alshoufi) — HAZEM STORE
 * =====================================================================
 */
(function (global) {
  'use strict';

  var DB_URL = 'https://saeada-4af35-default-rtdb.firebaseio.com';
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

  function $(id) { return document.getElementById(id); }

  var toastTimer = null;
  function showToast(msg) {
    var el = $('portal-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.add('hidden'); }, 3000);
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
      if (!global.__portalGateReady && t < 1.6) return; // Prevents flashing download page before Firebase lock check finishes!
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
      if (L2) L2.setAttribute('opacity', p2.toFixed(3));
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

  /* ===== 2. RICH 60 FPS GREEN LAND TOPOGRAPHIC + RADAR + FLOATING PARTICLES CANVAS ===== */
  function startBackgroundRadar() {
    var cv = $('bg-radar-canvas');
    if (!cv) return;
    var ctx = cv.getContext('2d');
    if (!ctx) return;

    var w = 640, h = 480;
    var blips = [];
    for (var i = 0; i < 28; i++) {
      blips.push({
        x: Math.random(), y: Math.random(),
        r: 1.5 + Math.random() * 2.4,
        vy: -0.008 - Math.random() * 0.012,
        ph: Math.random() * 6.28,
        gold: i % 3 === 0
      });
    }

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
        ctx.strokeStyle = wi % 2 === 0 ? 'rgba(45, 212, 133, 0.075)' : 'rgba(245, 197, 66, 0.05)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        var baseY = h * (0.24 + wi * 0.21);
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
      var sweepAng = t * 0.38;
      ctx.fillStyle = 'rgba(45, 212, 133, 0.048)';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, maxR, sweepAng - 0.42, sweepAng);
      ctx.closePath();
      ctx.fill();

      // 4. Drifting Golden & Emerald Particles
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

  /* ===== 3. SCROLL REVEAL OBSERVER ===== */
  function initScrollReveal() {
    var els = document.querySelectorAll('.reveal-el');
    if (!('IntersectionObserver' in global)) {
      for (var i = 0; i < els.length; i++) els[i].classList.add('is-visible');
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (ent) {
        if (ent.isIntersecting) {
          ent.target.classList.add('is-visible');
          obs.unobserve(ent.target);
        }
      });
    }, { threshold: 0.12 });
    for (var j = 0; j < els.length; j++) obs.observe(els[j]);
  }

  /* ===== 4. LIVE FIREBASE SYNC ===== */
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
    if ($('soc-link-tg')) $('soc-link-tg').href = tg;
    if ($('soc-link-fb')) $('soc-link-fb').href = fb;
    if ($('soc-link-ig')) $('soc-link-ig').href = ig;
    if ($('ft-tg')) $('ft-tg').href = tg;
    if ($('ft-fb')) $('ft-fb').href = fb;
    if ($('ft-ig')) $('ft-ig').href = ig;
    if ($('btn-backup-telegram')) $('btn-backup-telegram').href = tg;
  }



  /* ===== v5.0: Silent Atomic Visitor & Download Analytics (/config/portal_stats) ===== */
  var PORTAL_VISIT_LOGGED = false;
  var PORTAL_UID_KEY = 'siyadat_portal_uid_v1';
  var PORTAL_DAY_KEY = 'siyadat_portal_day_v1';
  var PORTAL_THROTTLE_KEY = 'siyadat_portal_last_hit_v1';

  function getTodayKeyUtc3() {
    // Use local date YYYY-MM-DD cleanly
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

  function trackPortalVisitOnce(isLocked) {
    if (PORTAL_VISIT_LOGGED) return;
    PORTAL_VISIT_LOGGED = true;

    // 60-second anti-refresh throttle per browser session so quick reloads don't inflate numbers
    var now = Date.now();
    try {
      var prevHit = Number(sessionStorage.getItem(PORTAL_THROTTLE_KEY) || '0');
      if (prevHit > 0 && (now - prevHit) < 60000) return;
      sessionStorage.setItem(PORTAL_THROTTLE_KEY, String(now));
    } catch (e) {}

    var today = getTodayKeyUtc3();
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
      lastVisitAt: { '.sv': 'timestamp' }
    };
    var dayPatch = {
      visits: inc1
    };
    if (isLifetimeUnique) rootPatch.uniqueVisitors = inc1;
    if (isDailyUnique) dayPatch.unique = inc1;
    if (isLocked) {
      rootPatch.lockedVisits = inc1;
      dayPatch.lockedVisits = inc1;
    }

    fbPatchSilent('/config/portal_stats', rootPatch);
    fbPatchSilent('/config/portal_stats/daily/' + today, dayPatch);
  }

  function trackPortalClick(kind) {
    var today = getTodayKeyUtc3();
    var inc1 = { '.sv': { increment: 1 } };
    var rootPatch = { lastClickAt: { '.sv': 'timestamp' } };
    var dayPatch = {};
    if (kind === 'apk') {
      rootPatch.apkClicks = inc1;
      dayPatch.apkClicks = inc1;
    } else if (kind === 'tg') {
      rootPatch.tgClicks = inc1;
      dayPatch.tgClicks = inc1;
    } else {
      rootPatch.socialClicks = inc1;
      dayPatch.socialClicks = inc1;
    }
    fbPatchSilent('/config/portal_stats', rootPatch);
    fbPatchSilent('/config/portal_stats/daily/' + today, dayPatch);
  }

  /* ===== v4.0: Portal Protection Layer + Charming Swinging Closed Sign + Live Countdown ===== */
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

    if (!c.portalLocked) {
      document.body.classList.remove('is-portal-locked');
      lockScreen.classList.add('hidden');
      if (lockCountdownTimer) { clearInterval(lockCountdownTimer); lockCountdownTimer = null; }
      return false;
    }

    // LOCKED! Hide full portal & neutralize download links as an extra protection layer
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
        function tickCd() {
          var diff = Math.max(0, targetTs - Date.now());
          var d = Math.floor(diff / 86400000);
          var h = Math.floor((diff % 86400000) / 3600000);
          var m = Math.floor((diff % 3600000) / 60000);
          var s = Math.floor((diff % 60000) / 1000);
          if ($('cd-days'))  $('cd-days').textContent  = pad2(d);
          if ($('cd-hours')) $('cd-hours').textContent = pad2(h);
          if ($('cd-mins'))  $('cd-mins').textContent  = pad2(m);
          if ($('cd-secs'))  $('cd-secs').textContent  = pad2(s);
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

  function applyAppControl(ctl) {
    var c = (ctl && typeof ctl === 'object') ? ctl : {};
    var lockedNow = applyPortalLockState(c);
    trackPortalVisitOnce(lockedNow);
    if (lockedNow) return;
    var preview16 = false;
    try { preview16 = (new URLSearchParams(global.location.search).get('preview') === '16'); } catch (e) {}

    var rawVer = String(c.latestVersion || '').trim();
    var maj = parseVerMajor(rawVer);
    var showVer = preview16 ? '16.0' : (rawVer || '15.0');
    var is16Mode = preview16 || (maj >= 16);

    if ($('hdr-ver-pill')) $('hdr-ver-pill').textContent = 'v' + showVer;
    if ($('stat-live-version')) $('stat-live-version').textContent = showVer;
    if ($('dl-btn-title')) $('dl-btn-title').textContent = 'تحميل سيادة الأرض ' + showVer + ' (APK مباشر)';

    if (is16Mode) {
      if ($('hero-edition-badge')) $('hero-edition-badge').textContent = '👑 التحديث الأضخم: ملحمة بلاد الصدع — متاح الآن';
      if ($('hero-title')) $('hero-title').innerHTML = 'انطلق في <span class="gold-txt">ملحمة بلاد الصدع</span> وفرض سيادتك على الأرض';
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

  function boot() {
    renderFeatures(false);
    applySocialLinks(DEFAULT_SOCIAL);
    runPortalSplash();
    startBackgroundRadar();
    initScrollReveal();
    loadLiveStatsAndAnnouncements();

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
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function () { showToast('🔗 تم نسخ رابط الموقع الرسمي للمشاركة!'); }).catch(function () { showToast(url); });
        } else {
          showToast('🔗 الرابط: ' + url);
        }
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
