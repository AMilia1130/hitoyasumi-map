/* Threads・インスタ・LINE の中のブラウザで開いたときに、Safari（Android は Chrome）で開き直すボタンを出す。
   11/26 ユーザー「threadsで開くとうごかない。毎度Safariに手動で切り替える必要あり」
   アプリ内のブラウザは、下に引く操作でブラウザごと閉じたり、位置情報の許可が出なかったりして、地図の操作がうまくいかない。 */
(function () {
  "use strict";
  var ua = navigator.userAgent || "";
  if (!/Barcelona|Instagram|FBAN|FBAV|FB_IAB|Line\//i.test(ua)) return;
  var ios = /iPhone|iPad|iPod/i.test(ua), android = /Android/i.test(ua);
  var here = location.host + location.pathname + location.search + location.hash;
  var href = ios ? "x-safari-https://" + here
           : android ? "intent://" + here + "#Intent;scheme=https;package=com.android.chrome;end"
           : location.href;
  var app = /Barcelona/i.test(ua) ? "Threads" : /Instagram/i.test(ua) ? "インスタ" : /Line\//i.test(ua) ? "LINE" : "アプリ";
  var bar = document.createElement("div");
  bar.setAttribute("role", "note");
  bar.style.cssText = "position:fixed;left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom));z-index:9999;" +
    "display:flex;align-items:center;gap:10px;background:#2A2522;color:#fff;border-radius:14px;padding:10px 12px;" +
    "font:600 13px/1.4 system-ui,-apple-system,'Hiragino Sans',sans-serif;box-shadow:0 4px 16px rgba(0,0,0,.25)";
  bar.innerHTML = '<span style="flex:1">' + app + "の中だと地図が動きにくいです。" + (ios ? "Safari" : "ブラウザ") + "で開くと快適です。</span>" +
    '<a href="' + href + '" style="flex:none;background:#E8644A;color:#fff;text-decoration:none;border-radius:999px;padding:8px 12px;font-weight:700">' +
    (ios ? "Safariで開く" : "ブラウザで開く") + "</a>" +
    '<button type="button" aria-label="とじる" style="flex:none;border:0;background:none;color:#fff;font-size:18px;padding:2px 4px">×</button>';
  bar.querySelector("button").onclick = function () { bar.remove(); };
  function add() { document.body.appendChild(bar); }
  if (document.body) add(); else document.addEventListener("DOMContentLoaded", add);
})();

/* 年末年始（12/28〜1/4）だけ、駅・区市町村のページ（s/・area/）の頭に出すお知らせ。並んでいる時間はふだんの時間なので。
   地図の画面は app.js の seasonNote が出す。休みの日は 2026-12-28 に区の公式ページで確認（杉並区・板橋区・江東区） */
(function () {
  "use strict";
  var d = new Date(), k = (d.getMonth() + 1) * 100 + d.getDate();
  if (k > 104 && k < 1228 || !/\/(s|area)\//.test(location.pathname)) return;
  var lead = document.querySelector(".lead");
  if (!lead) return;
  var p = document.createElement("p");
  p.style.cssText = "margin:0 0 14px;padding:10px 14px;border-radius:14px;background:#FFF1D6;color:#2A2522;font-size:13.5px;line-height:1.6";
  p.innerHTML = "<b>年末年始は、休みの所が多いです。</b>児童館・子育てひろば・区や市の施設は、12/29〜1/3 はほとんどが休みです。お店も時間が変わります。行く前に公式の案内をたしかめてください。" +
    "<br><b>休みの日に、子どもの具合が悪くなったら</b> #8000（東京都は、年末年始は朝8時から翌朝8時まで。看護師や保健師に相談できます）。" +
    '<a href="https://www.fukushi.metro.tokyo.lg.jp/kodomo/sodan/k_soudan" target="_blank" rel="noopener">東京都の案内を見る</a>';
  lead.insertAdjacentElement("afterend", p);
})();
