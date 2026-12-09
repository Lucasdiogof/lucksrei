// Link único por app: Android -> Google Play (com referrer de campanha), iPhone/iPad -> App Store, resto -> web.
// Os botões da própria página (gerada por tools/gen-go.js) são o fallback: sem JS ou em robôs ninguém é redirecionado.
(function () {
  var ua = navigator.userAgent || '';
  var q = new URLSearchParams(location.search);
  var ref = [];
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) {
    var v = q.get(k);
    if (v && /^[A-Za-z0-9_.-]{1,40}$/.test(v)) ref.push(k + '=' + v);
  });
  var btn = function (os) { return document.querySelector('[data-os="' + os + '"]'); };
  var android = btn('android');
  if (android && ref.length) android.href += (android.href.indexOf('?') < 0 ? '?' : '&') + 'referrer=' + encodeURIComponent(ref.join('&'));
  if (/bot|crawl|spider|facebookexternalhit|Facebot|Meta-External/i.test(ua)) return;
  var isIos = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/i.test(ua);
  var target = (isAndroid && android) || (isIos && btn('ios')) || btn('web');
  if (target) location.replace(target.href);
})();
