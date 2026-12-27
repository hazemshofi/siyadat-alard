/*!
 * =====================================================================
 * سيادة الأرض | Terra Command — منطق البوابة الرسمية على GitHub Pages
 * متصل لحظياً بـ Firebase (/config/app_control • /players • /public_profiles • /announcements)
 * يتحوّل تلقائياً من 15.0 إلى 16.0 لحظة نشر التحديث من متجر السيادة (صفر تسريب لـ 17)!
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

  // Current Live Release (15.0) — Zero mention of 16 or 17!
  var FEATURES_15 = [
    { ico: '⚔', title: 'أونلاين 1v1 وحروب الكتائب', desc: 'تحدَّ أصدقاءك في مبارزات 1v1 حية، أسِّس كتيبتك الخاصة بدردشة فورية، وتصدَّر التصنيف العالمي.' },
    { ico: '🌍', title: 'عالم مفتوح قارّي وهضاب وجسور', desc: 'خرائط عربية وعالمية شاسعة بضباب الحرب، جسور استراتيجية قابلة للتدمير والترميم، وأنفاق تكتيكية تحت الأرض والبحر.' },
    { ico: '🛡', title: 'طور الصمود اللانهائي (Endless Siege)', desc: 'صمُد أمام موجات متصاعدة وزعماء مدرّعين مع اختيار ميزات تكتيكية بعد كل موجة ومكافآت يومية.' },
    { ico: '🚀', title: 'ترسانة حديثة 60 FPS أوفلاين وأونلاين', desc: 'دبابات، راجمات هيمارس، مروحيات أباتشي، مقاتلات شبحية، غواصات، دفاع جوي C-RAM وليزر، وسكنات دول ومعمار إيبك.' }
  ];

  // Auto-activates ONLY when Owner publishes latestVersion >= 16.0 in Siyadat Store (or visits ?preview=16)!
  var FEATURES_16 = [
    { ico: '📖', title: 'طور القصة الجديد: «ملحمة بلاد الصدع»', desc: 'الموسم الأول كاملاً: 5 فصول و12 مهمة تكتيكية على 12 خريطة مستقلة بألغاز الانطفاء والجسور والأنفاق.' },
    { ico: '💻', title: 'سطح مكتب القائد (SADAR-OS)', desc: 'واتساب عمليات تفاعلي بقرارات مصيرية تغيّر مجرى الحرب، فيسبوك لرصد الرأي العام، وأرشيف ملفات سرية!' },
    { ico: '🎬', title: '11 شارة موشن جرافيك سينمائية 60 FPS', desc: 'مشاهد افتتاحية وختامية مبرمجة بالكود مع مؤثرات صوتية مخصصة لكل فصل من فصول القصة.' },
    { ico: '⚔', title: 'الأونلاين 1v1 والكتائب والصمود اللانهائي', desc: 'كل أطوار اللعبة الجماعية والفردية، تخصيص الكتائب التكتيكية، وحفظ سحابي مستقل لطور القصة والعالم الحر.' }
  ];

  function $(id) { return document.getElementById(id); }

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
    var start = 0, dur = 650, t0 = performance.now();
    function tick(now) {
      var p = Math.min(1, (now - t0) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(start + (end - start) * eased).toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function renderFeatures(is16) {
    var box = $('features-grid');
    if (!box) return;
    var list = is16 ? FEATURES_16 : FEATURES_15;
    if ($('features-sec-title')) {
      $('features-sec-title').textContent = is16 ? '👑 أبرز إضافات إصدار «ملحمة بلاد الصدع»' : '⚔ أبرز مميزات سيادة الأرض';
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

  function applyAppControl(ctl) {
    var c = (ctl && typeof ctl === 'object') ? ctl : {};
    var preview16 = false;
    try { preview16 = (new URLSearchParams(global.location.search).get('preview') === '16'); } catch (e) {}

    // Never leak 17 on public portal even if tested internally — cap public showcase at 16.0 unless specifically labeled
    var rawVer = String(c.latestVersion || '').trim();
    var maj = parseVerMajor(rawVer);
    var showVer = preview16 ? '16.0' : (rawVer || '15.0');
    var is16Mode = preview16 || (maj >= 16);

    if ($('hdr-ver-pill')) $('hdr-ver-pill').textContent = 'الإصدار ' + showVer;
    if ($('stat-live-version')) $('stat-live-version').textContent = showVer;
    if ($('dl-btn-title')) $('dl-btn-title').textContent = 'تحميل سيادة الأرض ' + showVer + ' (APK مباشر)';

    if (is16Mode) {
      if ($('hero-edition-badge')) $('hero-edition-badge').textContent = '👑 التحديث الأضخم: ملحمة بلاد الصدع — جاهز للتحميل الآن';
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
        : 'مجانية بالكامل • أندرويد • تعمل أوفلاين وأونلاين';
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
    // 1. App Control (Update URL, Version, Maintenance, Social Links)
    fbGet('/config/app_control', 7000).then(function (ctl) {
      applyAppControl(ctl);
    }).catch(function () {
      applyAppControl(null);
    });

    // 2. Fast Total Registered Players Count (?shallow=true fetches keys only!)
    fbGet('/players.json?shallow=true', 7500).then(function (keysObj) {
      var total = (keysObj && typeof keysObj === 'object') ? Object.keys(keysObj).length : 0;
      if (total > 0) animateNumber($('stat-total-players'), total);
    }).catch(function () {});

    // 3. Live Online Players Count (active within last 2.5 minutes)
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

    // 4. Latest Official Active Announcement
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
      if ($('live-ann-body')) $('live-ann-body').textContent = top.body || '';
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

  /* ===== 60 FPS Green Land Topographic & Tactical Radar Sweep Canvas ===== */
  function startBackgroundRadar() {
    var cv = $('bg-radar-canvas');
    if (!cv) return;
    var ctx = cv.getContext('2d');
    if (!ctx) return;

    var w = 640, h = 480;
    var blips = [];
    for (var i = 0; i < 18; i++) {
      blips.push({
        x: Math.random(), y: Math.random(),
        r: 1.8 + Math.random() * 2.4,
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
      lastTs = ts;
      t += dt;

      ctx.clearRect(0, 0, w, h);

      // Subtle tactical grid
      ctx.strokeStyle = 'rgba(45, 212, 133, 0.045)';
      ctx.lineWidth = 1;
      var step = 64;
      ctx.beginPath();
      for (var gx = 0; gx < w; gx += step) { ctx.moveTo(gx, 0); ctx.lineTo(gx, h); }
      for (var gy = 0; gy < h; gy += step) { ctx.moveTo(0, gy); ctx.lineTo(w, gy); }
      ctx.stroke();

      // Concentric Green Land radar rings centered near hero
      var cx = w * 0.5, cy = Math.min(h * 0.34, 280);
      var maxR = Math.min(w, h) * 0.62;
      ctx.strokeStyle = 'rgba(45, 212, 133, 0.08)';
      for (var rI = 1; rI <= 4; rI++) {
        ctx.beginPath();
        ctx.arc(cx, cy, (maxR * rI) / 4, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Rotating radar sweep sector
      var sweepAng = t * 0.42;
      ctx.fillStyle = 'rgba(45, 212, 133, 0.055)';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, maxR, sweepAng - 0.38, sweepAng);
      ctx.closePath();
      ctx.fill();

      // Gentle glowing tactical nodes
      for (var bi = 0; bi < blips.length; bi++) {
        var b = blips[bi];
        var alpha = 0.22 + 0.52 * (0.5 + 0.5 * Math.sin(t * 2.1 + b.ph));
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

  function boot() {
    renderFeatures(false);
    applySocialLinks(DEFAULT_SOCIAL);
    startBackgroundRadar();
    loadLiveStatsAndAnnouncements();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
