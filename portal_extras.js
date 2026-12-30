/*!
 * =====================================================================
 * سيادة الأرض | Terra Command — وحدة استوديو بطاقات القيادة + الدليل والأسئلة الشائعة للموقع
 * تركب مباشرة فوق الموقع الأصلي بدون أي تعديل على app.js أو style.css
 * =====================================================================
 */
(function (global) {
  'use strict';

  function $(id) { return document.getElementById(id); }

  var toastTimer = null;
  function showPortalToast(msg) {
    var el = $('portal-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.add('hidden'); }, 3000);
  }

  function injectNavPills() {
    var nav = document.querySelector('.quick-nav-links');
    if (!nav || nav.querySelector('a[href="#commander-card-zone"]')) return;

    var aCard = document.createElement('a');
    aCard.href = '#commander-card-zone';
    aCard.className = 'qnav-pill';
    aCard.textContent = '🪪 بطاقة القائد';

    var aGuide = document.createElement('a');
    aGuide.href = '#tactics-faq-zone';
    aGuide.className = 'qnav-pill';
    aGuide.textContent = '🎯 الدليل والأسئلة';

    nav.appendChild(aCard);
    nav.appendChild(aGuide);
  }

  /* ===== 1. COMMANDER ID CARD STUDIO (1080x640 PNG) ===== */
  function createCommanderCardSection() {
    var sec = document.createElement('section');
    sec.id = 'commander-card-zone';
    sec.className = 'portal-section reveal-el is-visible';
    sec.innerHTML =
      '<div class="sec-head">' +
        '<h2>🪪 استوديو بطاقات القيادة — <span dir="ltr">SADAR-OS</span></h2>' +
        '<span class="chip emerald">تصميم PNG فوري</span>' +
      '</div>' +
      '<p class="pext-sub-note">اصنع بطاقتك العسكرية الرسمية بختم «سيادة الأرض» واحفظها بدقة عالية أو شاركها في الستوري والمجموعات:</p>' +
      '<div class="pext-cid-studio">' +
        '<div class="pext-cid-frame"><canvas id="portal-cid-canvas" width="1080" height="640" aria-label="معاينة بطاقة القائد"></canvas></div>' +
        '<div class="pext-grid-2">' +
          '<div class="pext-field"><label for="pcid-name">اسم القائد / اللقب الحركي</label><input id="pcid-name" class="pext-input" type="text" maxlength="24" placeholder="مثال: الصقر الأسود"></div>' +
          '<div class="pext-field"><label for="pcid-clan">الكتيبة أو القطاع (اختياري)</label><input id="pcid-clan" class="pext-input" type="text" maxlength="18" placeholder="مثال: كتيبة الصدع"></div>' +
        '</div>' +
        '<div class="pext-field"><label>التخصص القتالي</label>' +
          '<div id="pcid-branch-grid" class="pext-chip-grid">' +
            '<button type="button" class="pext-sel-chip is-active" data-branch="titan">🚜 مدرعات تيتان</button>' +
            '<button type="button" class="pext-sel-chip" data-branch="tunnel">🚇 مهندس أنفاق</button>' +
            '<button type="button" class="pext-sel-chip" data-branch="apache">🚁 سرب الأباتشي</button>' +
            '<button type="button" class="pext-sel-chip" data-branch="intel">💻 استخبارات SADAR</button>' +
          '</div>' +
        '</div>' +
        '<div class="pext-field"><label>الرتبة الميدانية</label>' +
          '<div id="pcid-rank-grid" class="pext-chip-grid">' +
            '<button type="button" class="pext-sel-chip" data-rank="مقاتل ميداني">★ مقاتل ميداني</button>' +
            '<button type="button" class="pext-sel-chip is-active" data-rank="قائد كتيبة">★★ قائد كتيبة</button>' +
            '<button type="button" class="pext-sel-chip" data-rank="لواء تكتيكي">★★★ لواء تكتيكي</button>' +
            '<button type="button" class="pext-sel-chip" data-rank="مارشال الصدع">👑 مارشال الصدع</button>' +
          '</div>' +
        '</div>' +
        '<div class="pext-actions">' +
          '<button id="btn-pcid-download" class="btn pext-btn-primary" type="button"><span class="btn-shine"></span>📥 تحميل البطاقة (PNG)</button>' +
          '<button id="btn-pcid-share" class="btn pext-btn-secondary" type="button">📤 مشاركة البطاقة</button>' +
          '<button id="btn-pcid-reroll" class="btn pext-btn-ghost" type="button">🎲 رقم جديد</button>' +
        '</div>' +
      '</div>';
    return sec;
  }

  function wireCommanderCardStudio() {
    var cv = $('portal-cid-canvas');
    if (!cv) return;
    var ctx = cv.getContext('2d');
    if (!ctx) return;

    var BRANCHES = {
      titan:  { title: 'سلاح المدرعات — دبابات تيتان', code: 'ARMOR-TITAN', accent: '#f5c542', accent2: '#2dd485', ico: '🚜', spec: 'اختراق حصون • قصف مزدوج' },
      tunnel: { title: 'سلاح الهندسة — الأنفاق التكتيكية', code: 'ENG-TUNNEL', accent: '#38bdf8', accent2: '#2dd485', ico: '🚇', spec: 'التفاف تحت البحر • تدمير تشويش' },
      apache: { title: 'القوات الجوية — سرب الأباتشي', code: 'AIR-APACHE', accent: '#2dd485', accent2: '#f5c542', ico: '🚁', spec: 'دعم جوي قريب • صيد أهداف' },
      intel:  { title: 'مكتب القيادة — استخبارات SADAR', code: 'CMD-SADAR', accent: '#f5c542', accent2: '#38bdf8', ico: '💻', spec: 'قرارات قيادية • أرشيف سري' }
    };

    function makeSerial() {
      var n = Math.floor(1000 + Math.random() * 8999);
      var letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
      return 'SDR-' + letters.charAt(Math.floor(Math.random() * letters.length)) + n;
    }

    var st = { name: '', clan: '', branch: 'titan', rank: 'قائد كتيبة', serial: makeSerial() };
    var logoImg = new Image();
    var logoReady = false;
    logoImg.crossOrigin = 'anonymous';
    logoImg.onload = function () { logoReady = true; drawCard(true); };
    logoImg.src = './logo.png';

    function rr(c, x, y, w, h, r) {
      c.beginPath();
      c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r);
      c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r);
      c.arcTo(x, y, x + w, y, r); c.closePath();
    }

    function drawVectorEmblem(c, cx, cy, r) {
      c.save(); c.translate(cx, cy);
      c.fillStyle = '#E8E4DA'; c.strokeStyle = '#0C1720'; c.lineWidth = r * 0.08;
      c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = 'rgba(43,54,63,0.42)';
      c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r * 0.94, -Math.PI / 2, -0.4); c.closePath(); c.fill();
      c.strokeStyle = '#0C1720'; c.lineWidth = 2.5;
      c.beginPath(); c.arc(0, 0, r * 0.54, 0, Math.PI * 2); c.stroke();
      c.strokeStyle = '#268C58'; c.lineWidth = 3.5;
      c.beginPath(); c.arc(0, 0, r * 0.78, -2.5, -0.8); c.stroke();
      c.beginPath(); c.arc(0, 0, r * 0.78, 0.2, 1.8); c.stroke();
      c.fillStyle = '#F8F6F0'; c.strokeStyle = '#E5C158'; c.lineWidth = 4;
      c.beginPath();
      for (var k = 0; k < 6; k++) {
        var a = -Math.PI / 2 + k * Math.PI / 3;
        var px = Math.cos(a) * r * 0.22, py = Math.sin(a) * r * 0.22;
        if (k === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#268C58'; c.beginPath(); c.arc(0, 0, r * 0.08, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#C8A83B'; c.beginPath(); c.arc(r * 0.24, -r * 0.34, r * 0.08, 0, Math.PI * 2); c.fill();
      c.restore();
    }

    function drawCard(useImg) {
      var W = 1080, H = 640;
      var br = BRANCHES[st.branch] || BRANCHES.titan;
      var dispName = st.name.trim() || 'القائد السيادي';
      var dispClan = st.clan.trim() || 'جمهورية سادار';

      var bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, '#071726'); bg.addColorStop(0.52, '#05101b'); bg.addColorStop(1, '#09241d');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      var g1 = ctx.createRadialGradient(210, 290, 20, 210, 290, 320);
      g1.addColorStop(0, 'rgba(45, 212, 133, 0.20)'); g1.addColorStop(1, 'rgba(6, 19, 32, 0)');
      ctx.fillStyle = g1; ctx.fillRect(0, 0, W, H);

      var g2 = ctx.createRadialGradient(890, 120, 10, 890, 120, 340);
      g2.addColorStop(0, 'rgba(245, 197, 66, 0.16)'); g2.addColorStop(1, 'rgba(6, 19, 32, 0)');
      ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = 'rgba(45, 212, 133, 0.06)'; ctx.lineWidth = 1;
      for (var gx = 40; gx < W; gx += 48) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
      for (var gy = 40; gy < H; gy += 48) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }

      rr(ctx, 18, 18, W - 36, H - 36, 26); ctx.strokeStyle = br.accent; ctx.lineWidth = 3.5; ctx.stroke();
      rr(ctx, 30, 30, W - 60, H - 60, 20); ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)'; ctx.lineWidth = 1.5; ctx.stroke();

      rr(ctx, 32, 32, W - 64, 92, 18); ctx.fillStyle = 'rgba(9, 24, 39, 0.92)'; ctx.fill();
      ctx.fillStyle = br.accent; ctx.fillRect(32, 121, W - 64, 3);

      ctx.textBaseline = 'middle'; ctx.textAlign = 'right';
      ctx.fillStyle = '#f5c542'; ctx.font = '900 34px system-ui, Tahoma, Arial, sans-serif';
      ctx.fillText('بطاقة القيادة العسكرية — سيادة الأرض', W - 58, 66);
      ctx.fillStyle = '#94a3b8'; ctx.font = '800 18px system-ui, sans-serif';
      ctx.fillText('TERRA COMMAND • SADAR-OS MILITARY ID', W - 58, 102);

      rr(ctx, 56, 52, 210, 52, 12); ctx.fillStyle = 'rgba(6, 17, 27, 0.92)'; ctx.strokeStyle = br.accent2; ctx.lineWidth = 2; ctx.fill(); ctx.stroke();
      ctx.textAlign = 'center'; ctx.fillStyle = br.accent2; ctx.font = '900 24px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillText(st.serial, 161, 79);

      var embX = 205, embY = 296, embR = 112;
      ctx.strokeStyle = 'rgba(245, 197, 66, 0.45)'; ctx.lineWidth = 2.5; ctx.setLineDash([12, 8]);
      ctx.beginPath(); ctx.arc(embX, embY, embR + 18, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = br.accent; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(embX, embY, embR + 5, 0, Math.PI * 2); ctx.stroke();

      if (useImg && logoReady && logoImg.naturalWidth > 0) {
        ctx.save(); ctx.beginPath(); ctx.arc(embX, embY, embR, 0, Math.PI * 2); ctx.clip();
        ctx.drawImage(logoImg, embX - embR, embY - embR, embR * 2, embR * 2);
        ctx.restore();
      } else {
        drawVectorEmblem(ctx, embX, embY, embR);
      }

      rr(ctx, 74, 434, 262, 46, 12); ctx.fillStyle = 'rgba(13, 32, 48, 0.94)'; ctx.strokeStyle = br.accent; ctx.lineWidth = 2; ctx.fill(); ctx.stroke();
      ctx.textAlign = 'center'; ctx.fillStyle = br.accent; ctx.font = '900 22px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillText(br.code, 205, 458);

      var bx = 82;
      for (var bi = 0; bi < 32; bi++) {
        var bw = (bi % 4 === 0) ? 5 : ((bi % 3 === 0) ? 3 : 2);
        ctx.fillStyle = (bi % 5 === 0) ? br.accent : 'rgba(226, 232, 240, 0.55)';
        ctx.fillRect(bx, 496, bw, 32); bx += bw + 4.5;
      }

      var rx = W - 62;
      ctx.textAlign = 'right'; ctx.fillStyle = '#94a3b8'; ctx.font = '800 21px system-ui, Tahoma, Arial, sans-serif';
      ctx.fillText('الاسم الحركي للقائد', rx, 178);

      rr(ctx, 374, 198, W - 434, 86, 16); ctx.fillStyle = 'rgba(9, 25, 40, 0.92)'; ctx.strokeStyle = 'rgba(245, 197, 66, 0.55)'; ctx.lineWidth = 2.4; ctx.fill(); ctx.stroke();
      ctx.fillStyle = br.accent; ctx.fillRect(W - 68, 210, 6, 62);
      ctx.fillStyle = '#ffffff'; ctx.font = '900 44px system-ui, Tahoma, Arial, sans-serif';
      ctx.fillText(dispName, W - 88, 243);

      var boxW = (W - 452) / 2;
      rr(ctx, 374 + boxW + 18, 304, boxW, 92, 14); ctx.fillStyle = 'rgba(10, 26, 40, 0.88)'; ctx.strokeStyle = 'rgba(45, 212, 133, 0.42)'; ctx.lineWidth = 2; ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#94a3b8'; ctx.font = '700 18px system-ui, Tahoma, Arial, sans-serif'; ctx.fillText('الرتبة الميدانية', W - 80, 332);
      ctx.fillStyle = '#f5c542'; ctx.font = '900 27px system-ui, Tahoma, Arial, sans-serif'; ctx.fillText('★ ' + st.rank, W - 80, 368);

      rr(ctx, 374, 304, boxW, 92, 14); ctx.fillStyle = 'rgba(10, 26, 40, 0.88)'; ctx.strokeStyle = 'rgba(56, 189, 248, 0.42)'; ctx.lineWidth = 2; ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#94a3b8'; ctx.font = '700 18px system-ui, Tahoma, Arial, sans-serif'; ctx.fillText('الكتيبة / القطاع', 374 + boxW - 18, 332);
      ctx.fillStyle = '#38bdf8'; ctx.font = '900 26px system-ui, Tahoma, Arial, sans-serif'; ctx.fillText(dispClan, 374 + boxW - 18, 368);

      rr(ctx, 374, 414, W - 434, 114, 16); ctx.fillStyle = 'rgba(12, 34, 34, 0.90)'; ctx.strokeStyle = br.accent2; ctx.lineWidth = 2.4; ctx.fill(); ctx.stroke();
      ctx.fillStyle = br.accent2; ctx.font = '800 19px system-ui, Tahoma, Arial, sans-serif'; ctx.fillText('التخصص القتالي المعتمد', W - 82, 444);
      ctx.fillStyle = '#ffffff'; ctx.font = '900 28px system-ui, Tahoma, Arial, sans-serif'; ctx.fillText(br.ico + '  ' + br.title, W - 82, 480);
      ctx.fillStyle = '#cbd5e1'; ctx.font = '700 18px system-ui, Tahoma, Arial, sans-serif'; ctx.fillText('المهام: ' + br.spec, W - 82, 511);

      rr(ctx, 32, H - 84, W - 64, 50, 13); ctx.fillStyle = 'rgba(5, 14, 23, 0.94)'; ctx.fill();
      ctx.textAlign = 'right'; ctx.fillStyle = '#2dd485'; ctx.font = '800 20px system-ui, Tahoma, Arial, sans-serif';
      ctx.fillText('● معتمد للعمليات — أوفلاين وأونلاين', W - 56, H - 59);
      ctx.textAlign = 'left'; ctx.fillStyle = '#f5c542'; ctx.font = '800 20px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillText('hazemshofi.github.io/siyadat-alard', 56, H - 59);
    }

    function getSafePng() {
      drawCard(true);
      try { return cv.toDataURL('image/png'); }
      catch (e) { drawCard(false); return cv.toDataURL('image/png'); }
    }

    function downloadPng() {
      var a = document.createElement('a');
      a.href = getSafePng();
      a.download = 'TerraCommand_ID_' + st.serial + '.png';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      showPortalToast('🪪 تم حفظ بطاقة القائد العسكرية بنجاح!');
    }

    $('pcid-name').addEventListener('input', function () { st.name = this.value; drawCard(true); });
    $('pcid-clan').addEventListener('input', function () { st.clan = this.value; drawCard(true); });

    var bBtns = document.querySelectorAll('#pcid-branch-grid .pext-sel-chip');
    for (var bi = 0; bi < bBtns.length; bi++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          for (var k = 0; k < bBtns.length; k++) bBtns[k].classList.remove('is-active');
          btn.classList.add('is-active'); st.branch = btn.getAttribute('data-branch'); drawCard(true);
        });
      })(bBtns[bi]);
    }
    var rBtns = document.querySelectorAll('#pcid-rank-grid .pext-sel-chip');
    for (var ri = 0; ri < rBtns.length; ri++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          for (var k = 0; k < rBtns.length; k++) rBtns[k].classList.remove('is-active');
          btn.classList.add('is-active'); st.rank = btn.getAttribute('data-rank'); drawCard(true);
        });
      })(rBtns[ri]);
    }
    $('btn-pcid-download').addEventListener('click', downloadPng);
    $('btn-pcid-reroll').addEventListener('click', function () { st.serial = makeSerial(); drawCard(true); showPortalToast('🎲 رقم تسلسلي جديد: ' + st.serial); });
    $('btn-pcid-share').addEventListener('click', function () {
      if (navigator.share && global.File) {
        fetch(getSafePng()).then(function (r) { return r.blob(); }).then(function (blob) {
          var f = new File([blob], 'TerraCommand_ID_' + st.serial + '.png', { type: 'image/png' });
          if (navigator.canShare && navigator.canShare({ files: [f] })) {
            return navigator.share({
              title: 'بطاقتي في سيادة الأرض | Terra Command',
              text: 'اصنع بطاقتك العسكرية وحمّل لعبة سيادة الأرض من الموقع الرسمي:',
              url: global.location.href.split('?')[0],
              files: [f]
            });
          }
          downloadPng();
        }).catch(downloadPng);
      } else {
        downloadPng();
      }
    });

    drawCard(true);
  }

  /* ===== 2. TACTICAL FIELD MANUAL + PLAYER FAQ ACCORDIONS ===== */
  function createTacticsAndFaqSection() {
    var sec = document.createElement('section');
    sec.id = 'tactics-faq-zone';
    sec.className = 'portal-section reveal-el is-visible';

    var TACTICS = [
      { ico: '🛡', title: 'كيف تكسر دروع الحصون (-75% ضرر)؟', body: 'إذا رأيت حصناً محمياً بدرع طاقة سماوي، لا تهدر جيشك في القصف المباشر! ابحث أولاً عن <strong>أبراج التشويش</strong> المرتبطة بالحصن ودمّرها بالمدرعات أو الأباتشي، وفوراً سينهار الدرع ويصبح الحصن مكشوفاً.' },
      { ico: '🚇', title: 'الالتفاف بالأنفاق تحت الأرض والبحر', body: 'عندما تكون الجسور مدمّرة أو تحت قصف بطاريات العدو، استخدم مهندسيك لحفر نفق بين نقطتي <strong>(أ)</strong> و<strong>(ب)</strong> — تعبر وحداتك داخل النفق بأمان <strong>100%</strong> لتضرب خطوط العدو من الخلف.' },
      { ico: '🎛', title: 'تخصيص الكتائب بالنوع (1 / 2 / 3)', body: 'بدل تحريك الجيش كله ككتلة واحدة، خصّص كتيبة <strong>[1]</strong> للدبابات والمهندسين للاقتحام والإصلاح، وكتيبة <strong>[2]</strong> للأباتشي والمقاتلات لصيد الأهداف بعيدة المدى.' },
      { ico: '⚡', title: 'مناورة مدفع الأيون المداري (4.5s)', body: 'عند سماع الإنذار المداري وظهور الحلقة الحمراء، لديك <strong>4.5 ثوانٍ</strong> بالضبط! اسحب دبابات <strong>تيتان</strong> فوراً خارج الدائرة قبل وصول الصفر، ثم أعد الهجوم أثناء إعادة الشحن.' },
      { ico: '💻', title: 'مكتب القائد (SADAR-OS) والانهيار الواقعي', body: 'كل قرار تتخذه في واتساب العمليات يغيّر الشعبية والموارد وتعليقات فيسبوك سادار. وفي الميدان، سقوط معسكر العدو يُسقط قواته وطيرانه واقعياً بلا وحدات خالدة!' }
    ];

    var FAQS = [
      { ico: '📱', title: 'هل أحذف النسخة القديمة أم أثبّت فوقها؟', body: 'يمكنك تثبيت التحديث الجديد مباشرةً فوق النسخة القديمة بدون حذف، وحسابك وتقدّمك محفوظ سحابياً بالكامل. إذا ظهر خطأ «التطبيق غير مثبّت» احذف القديمة فقط وتأكّد من حفظ اسم حسابك وكلمة المرور أولاً.' },
      { ico: '🛡', title: 'ظهرت رسالة الحماية (Play Protect) عند التثبيت!', body: 'هذا طبيعي 100% لأي لعبة APK تُحمّل خارج متجر جوجل. اضغط <strong>«المزيد من التفاصيل»</strong> ثم <strong>«التثبيت على أي حال»</strong> — الملف رسمي وآمن ومجاني بالكامل بدون إعلانات.' },
      { ico: '✈', title: 'هل اللعبة تعمل أوفلاين بدون إنترنت؟', body: 'نعم! طور القصة الكامل، المعركة السريعة، الحملات، وطور الصمود كلها تعمل <strong>أوفلاين 100%</strong> بدون إنترنت. وتحتاج الإنترنت فقط لمبارزات الأونلاين 1v1، الكتائب، والحفظ السحابي.' },
      { ico: '🐞', title: 'كيف أبلّغ عن خطأ تقني أو أقترح ميزة جديدة؟', body: 'أبلغ مباشرةً من زر <strong>«الدعم والبلاغات»</strong> داخل اللعبة (ويرسل تفاصيل جهازك تلقائياً لنحلّه بسرعة)، أو تواصل معنا عبر قناة تيليغرام الرسمية <strong>@SiyadatAlArd</strong>.' }
    ];

    function buildAcc(list, isFaq) {
      return list.map(function (it, idx) {
        return '<div class="pext-acc-item' + (isFaq ? ' is-faq' : '') + (idx === 0 && !isFaq ? ' is-open' : '') + '">' +
          '<button type="button" class="pext-acc-trigger">' +
            '<span class="pext-acc-ico">' + it.ico + '</span>' +
            '<span class="pext-acc-title">' + it.title + '</span>' +
            '<span class="pext-acc-arrow">⌄</span>' +
          '</button>' +
          '<div class="pext-acc-body"><p>' + it.body + '</p></div>' +
        '</div>';
      }).join('');
    }

    sec.innerHTML =
      '<div class="sec-head">' +
        '<h2>🎯 دليل القيادة السريع (بدون حرق)</h2>' +
        '<span class="chip gold">5 أسرار للانتصار</span>' +
      '</div>' +
      '<p class="pext-sub-note">اضغط على أي بطاقة لتعلّم أساسيات التكتيك الميداني فوراً:</p>' +
      '<div class="pext-acc-list" data-acc-group="tactics">' + buildAcc(TACTICS, false) + '</div>' +
      '<div class="sec-head" style="margin-top:8px;">' +
        '<h2>💬 الأسئلة الشائعة والتثبيت</h2>' +
        '<span class="chip cyan">إجابات فورية</span>' +
      '</div>' +
      '<div class="pext-acc-list" data-acc-group="faq">' + buildAcc(FAQS, true) + '</div>';

    var groups = sec.querySelectorAll('.pext-acc-list');
    for (var g = 0; g < groups.length; g++) {
      (function (grp) {
        var items = grp.querySelectorAll('.pext-acc-item');
        for (var i = 0; i < items.length; i++) {
          (function (item) {
            item.querySelector('.pext-acc-trigger').addEventListener('click', function () {
              var wasOpen = item.classList.contains('is-open');
              for (var k = 0; k < items.length; k++) items[k].classList.remove('is-open');
              if (!wasOpen) item.classList.add('is-open');
            });
          })(items[i]);
        }
      })(groups[g]);
    }
    return sec;
  }

  function bootPortalExtras() {
    var shell = document.querySelector('.portal-shell');
    var footer = document.querySelector('.portal-footer');
    if (!shell || $('commander-card-zone')) return;

    injectNavPills();
    var tacSec = createTacticsAndFaqSection();
    var cardSec = createCommanderCardSection();

    if (footer && footer.parentNode === shell) {
      shell.insertBefore(tacSec, footer);
      shell.insertBefore(cardSec, footer);
    } else {
      shell.appendChild(tacSec);
      shell.appendChild(cardSec);
    }
    wireCommanderCardStudio();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootPortalExtras);
  else bootPortalExtras();
})(window);
