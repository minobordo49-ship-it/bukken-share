/* =====================================================================
   円とベトナムドンの計算機（物件情報ページ共通）

   ページに次の2つを置くと動きます。
     <link rel="stylesheet" href="（このフォルダまでの道）fx.css">
     <script src="（このフォルダまでの道）fx.js" defer></script>

   置き場所の印
     <div data-fx-calc data-jpy="980000"></div>
        … 計算機。data-jpy は最初に入れておく金額（円）。省略すると100万円
     <span class="fx-vnd" data-fx-jpy="980000"></span>
        … 価格の下などに「約1.6億ドン」のようなドン換算を出す
   英語版のページでは <html> に data-fx-lang="en" を付けると、ベトナム語の代わりに英語を並べます。

   レートは、ページを開いたときに無料の為替データ（ExchangeRate-API、1日1回更新）から読み込みます。
   利用の条件として、出典「Rates By Exchange Rate API」とリンクを表示しています（消さないでください）。
   読み込めないときは、下の FALLBACK の値を使います。ときどき新しくしてください。
   ===================================================================== */
(function () {
  'use strict';

  var FALLBACK = { rate: 162.25, asOf: '2026-12-05' };   /* 2026-12-05 の ExchangeRate-API の値（162.246973）を小数2桁にしたもの */
  var LIVE_URL = 'https://open.er-api.com/v6/latest/JPY';
  var PROVIDER = 'Rates By Exchange Rate API';
  var PROVIDER_URL = 'https://www.exchangerate-api.com';
  var CACHE_KEY = 'bukken-fx';
  var CACHE_MS = 6 * 3600 * 1000;

  var L2 = document.documentElement.getAttribute('data-fx-lang') === 'en' ? 'en' : 'vi';
  var calcs = document.querySelectorAll('[data-fx-calc]');
  var spans = document.querySelectorAll('[data-fx-jpy]');
  if (!calcs.length && !spans.length) return;

  /* 文言（日本語と、ベトナム語または英語） */
  var TX = {
    title:   { ja: '円とベトナムドンの計算機', vi: 'Máy tính đổi yên Nhật và đồng Việt Nam', en: 'Yen ⇄ Vietnamese dong calculator' },
    lead:    { ja: 'どちらかに金額を入れると、もう一方を計算します。', vi: 'Nhập số tiền vào một ô, ô còn lại sẽ được tính tự động.', en: 'Enter an amount in either box and the other is calculated.' },
    jpy:     { ja: '日本円', vi: 'Yên Nhật', en: 'Japanese yen' },
    vnd:     { ja: 'ベトナムドン', vi: 'Đồng Việt Nam', en: 'Vietnamese dong' },
    presets: { ja: 'よく使う金額', vi: 'Số tiền thường dùng', en: 'Common amounts' },
    loading: { ja: '最新のレートを読み込んでいます…', vi: 'Đang tải tỷ giá mới nhất…', en: 'Loading the latest rate…' },
    note:    { ja: '参考値です。実際に両替・送金するときは、銀行や両替所のレートと手数料によって金額が変わります。',
               vi: 'Chỉ mang tính tham khảo. Khi đổi tiền hoặc chuyển tiền thực tế, số tiền sẽ thay đổi tùy theo tỷ giá và phí của ngân hàng hoặc nơi đổi tiền.',
               en: 'For reference only. When you actually exchange or send money, the amount will vary with the rate and fees of your bank or exchange service.' }
  };
  var PRESETS = [300000, 1000000, 3000000, 10000000];

  var rate = FALLBACK.rate;
  var asOf = new Date(FALLBACK.asOf + 'T00:00:00+09:00');
  var state = 'loading';   /* loading → live か fallback */

  /* ---------- 数字の書き方 ---------- */
  var n0 = function (n, loc, frac) {
    return Number(n).toLocaleString(loc, { minimumFractionDigits: frac || 0, maximumFractionDigits: frac === undefined ? 2 : frac });
  };
  var loc2 = L2 === 'en' ? 'en-US' : 'vi-VN';
  var ja = {
    jpy: function (n) { return n >= 1e8 ? n0(Math.round(n / 1e6) / 100, 'ja-JP') + '億円' : (n >= 1e4 ? n0(Math.round(n / 1e2) / 100, 'ja-JP') + '万円' : n0(n, 'ja-JP') + '円'); },
    vnd: function (v) { return v >= 1e8 ? n0(Math.round(v / 1e6) / 100, 'ja-JP') + '億ドン' : (v >= 1e4 ? n0(Math.round(v / 1e4), 'ja-JP') + '万ドン' : n0(v, 'ja-JP') + 'ドン'); }
  };
  var other = {
    jpy: function (n) { return L2 === 'en' ? '¥' + n0(n, loc2) : n0(n, loc2) + ' yên'; },
    vnd: function (v) {
      var u = L2 === 'en' ? [' billion VND', ' million VND', ' VND'] : [' tỷ đồng', ' triệu đồng', ' đồng'];
      return v >= 1e9 ? n0(Math.round(v / 1e7) / 100, loc2) + u[0] : (v >= 1e6 ? n0(Math.round(v / 1e5) / 10, loc2) + u[1] : n0(v, loc2) + u[2]);
    }
  };
  var about2 = L2 === 'en' ? 'approx. ' : 'khoảng ';
  var dateJa = function (d) { return d.toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Asia/Tokyo' }); };
  var date2 = function (d) {
    return L2 === 'en'
      ? d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'Asia/Tokyo' })
      : d.toLocaleDateString('vi-VN', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Asia/Tokyo' });
  };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var parse = function (s) { var d = String(s || '').replace(/[^0-9]/g, ''); return d ? Number(d) : 0; };
  var fmtIn = function (n) { return n ? n0(n, 'ja-JP', 0) : ''; };
  var two = function (cls, a, b) {
    return '<span class="ja ' + cls + '">' + a + '</span><span class="vi ' + cls + '"' + (L2 === 'en' ? ' lang="en"' : '') + '>' + b + '</span>';
  };

  /* ---------- 計算機を組み立てる ---------- */
  var widgets = [];
  Array.prototype.forEach.call(calcs, function (box) {
    var start = parse(box.getAttribute('data-jpy')) || 1000000;
    box.className += ' fxc';
    box.innerHTML =
      '<h3 class="fxc__h">' + two('', TX.title.ja, TX.title[L2]) + '</h3>' +
      '<p class="fxc__lead">' + two('', TX.lead.ja, TX.lead[L2]) + '</p>' +
      '<div class="fxc__row">' +
        '<label class="fxc__f"><span class="fxc__lb">' + TX.jpy.ja + ' / ' + TX.jpy[L2] + '</span>' +
          '<span class="fxc__box"><input type="text" inputmode="numeric" autocomplete="off" data-side="jpy" aria-label="' + TX.jpy.ja + '"><b>円 JPY</b></span></label>' +
        '<span class="fxc__eq" aria-hidden="true">⇄</span>' +
        '<label class="fxc__f"><span class="fxc__lb">' + TX.vnd.ja + ' / ' + TX.vnd[L2] + '</span>' +
          '<span class="fxc__box"><input type="text" inputmode="numeric" autocomplete="off" data-side="vnd" aria-label="' + TX.vnd.ja + '"><b>₫ VND</b></span></label>' +
      '</div>' +
      '<p class="fxc__words" aria-live="polite"></p>' +
      '<div class="fxc__chips"><span class="fxc__chipslb">' + TX.presets.ja + ' / ' + TX.presets[L2] + '</span>' +
        PRESETS.map(function (p) { return '<button type="button" data-p="' + p + '">' + ja.jpy(p) + '</button>'; }).join('') +
      '</div>' +
      '<p class="fxc__rate"></p>' +
      '<p class="fxc__src"></p>' +
      '<p class="fxc__note">' + two('', '※ ' + TX.note.ja, '※ ' + TX.note[L2]) + '</p>';

    var w = {
      j: box.querySelector('[data-side="jpy"]'),
      v: box.querySelector('[data-side="vnd"]'),
      words: box.querySelector('.fxc__words'),
      rate: box.querySelector('.fxc__rate'),
      src: box.querySelector('.fxc__src'),
      last: 'jpy'
    };
    w.j.value = fmtIn(start);
    w.j.addEventListener('input', function () { calc(w, 'jpy'); });
    w.v.addEventListener('input', function () { calc(w, 'vnd'); });
    ['blur', 'change'].forEach(function (ev) {
      w.j.addEventListener(ev, function () { w.j.value = fmtIn(parse(w.j.value)); });
      w.v.addEventListener(ev, function () { w.v.value = fmtIn(parse(w.v.value)); });
    });
    Array.prototype.forEach.call(box.querySelectorAll('[data-p]'), function (b) {
      b.addEventListener('click', function () { w.j.value = fmtIn(Number(b.getAttribute('data-p'))); calc(w, 'jpy'); });
    });
    widgets.push(w);
  });

  function calc(w, from) {
    w.last = from;
    var j, v;
    if (from === 'jpy') { j = parse(w.j.value); v = Math.round(j * rate); if (document.activeElement !== w.v) w.v.value = fmtIn(v); }
    else { v = parse(w.v.value); j = Math.round(v / rate); if (document.activeElement !== w.j) w.j.value = fmtIn(j); }
    if (!j || !v) { w.words.innerHTML = ''; return; }
    w.words.innerHTML = from === 'jpy'
      ? two('', ja.jpy(j) + ' ＝ 約' + ja.vnd(v), other.jpy(j) + ' = ' + about2 + other.vnd(v))
      : two('', ja.vnd(v) + ' ＝ 約' + ja.jpy(j), other.vnd(v) + ' = ' + about2 + other.jpy(j));
  }

  function refresh() {
    /* 価格の下のドン換算 */
    Array.prototype.forEach.call(spans, function (el) {
      var n = parse(el.getAttribute('data-fx-jpy'));
      if (!n) return;
      var v = Math.round(n * rate);
      el.innerHTML = two('', '約' + ja.vnd(v) + '（参考）', about2 + other.vnd(v) + (L2 === 'en' ? ' (reference)' : ' (tham khảo)'));
    });
    widgets.forEach(function (w) {
      w.rate.innerHTML = two('', '1円 ＝ ' + n0(rate, 'ja-JP', 2) + 'ドン',
        (L2 === 'en' ? '¥1 = ' + n0(rate, loc2, 2) + ' VND' : '1 yên = ' + n0(rate, loc2, 2) + ' đồng'));
      if (state === 'live') {
        var link = '<a href="' + PROVIDER_URL + '" target="_blank" rel="noopener">' + esc(PROVIDER) + '</a>';
        w.src.innerHTML = two('', '出典：' + link + '（' + dateJa(asOf) + ' 更新）',
          (L2 === 'en' ? 'Source: ' + link + ' (updated ' + date2(asOf) + ')' : 'Nguồn: ' + link + ' (cập nhật ' + date2(asOf) + ')'));
      } else if (state === 'fallback') {
        w.src.innerHTML = two('', dateJa(asOf) + '時点の参考値です（最新のレートを読み込めませんでした）',
          (L2 === 'en' ? 'Reference rate as of ' + date2(asOf) + ' (the latest rate could not be loaded)'
                       : 'Giá trị tham khảo tại thời điểm ' + date2(asOf) + ' (không tải được tỷ giá mới nhất)'));
      } else {
        w.src.innerHTML = two('', TX.loading.ja, TX.loading[L2]);
      }
      calc(w, w.last);
    });
  }

  var sane = function (r) { return typeof r === 'number' && r > 30 && r < 1000; };
  var useLive = function (r, unix) { rate = r; asOf = new Date(unix * 1000); state = 'live'; refresh(); };
  var fallback = function () { if (state !== 'live') { state = 'fallback'; refresh(); } };

  refresh();

  var cached = null;
  try { cached = JSON.parse(window.localStorage.getItem(CACHE_KEY) || 'null'); } catch (e) { cached = null; }
  if (cached && sane(cached.r) && Date.now() - cached.f < CACHE_MS) {
    useLive(cached.r, cached.t);
  } else if (window.fetch) {
    fetch(LIVE_URL)
      .then(function (r) { return r.json(); })
      .then(function (d) {
        var r = d && d.result === 'success' && d.rates ? Number(d.rates.VND) : 0;
        if (!sane(r)) { fallback(); return; }
        try { window.localStorage.setItem(CACHE_KEY, JSON.stringify({ r: r, t: d.time_last_update_unix, f: Date.now() })); } catch (e) { /* 覚えられなくても構いません */ }
        useLive(r, d.time_last_update_unix);
      })
      .catch(fallback);
  } else {
    fallback();
  }
})();
