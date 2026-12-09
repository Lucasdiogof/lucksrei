// Link único: Android -> Google Play (com referrer de campanha), iPhone/iPad -> App Store, resto -> web.
// shortcut: os botões da página são o fallback; sem JS ou em robôs ninguém é redirecionado.
(function () {
  var ua = navigator.userAgent || '';
  var q = new URLSearchParams(location.search);
  var ref = [];
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) {
    var v = q.get(k);
    if (v && /^[A-Za-z0-9_.-]{1,40}$/.test(v)) ref.push(k + '=' + v);
  });
  var android = document.getElementById('android');
  if (ref.length) android.href += '&referrer=' + encodeURIComponent(ref.join('&'));
  var isIos = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/i.test(ua);
  var bot = /bot|crawl|spider|facebookexternalhit|Facebot|Meta-External/i.test(ua);
  if (bot) return;
  var target = isAndroid ? android : isIos ? document.getElementById('ios') : document.getElementById('web');
  location.replace(target.href);
})();
