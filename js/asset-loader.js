"use strict";
/* 画像読み込みの一元管理。
   assets-src/ の1画像1ファイルBase64をfetchしてData URIに変換し、キャッシュする。
   公開版はビルドなしで動作する。単一HTML版ではbuild.mjsがData URIへ置換する。 */
var assetCache = {};
var assetPending = {};
function loadAsset(path){
  if (path.indexOf("data:") === 0 || /\.webp$/.test(path)) return Promise.resolve(path);
  if (assetCache[path]) return Promise.resolve(assetCache[path]);
  if (assetPending[path]) return assetPending[path];
  assetPending[path] = fetch(path)
    .then(function(r){ if (!r.ok) throw new Error("asset load failed: " + path); return r.text(); })
    .then(function(b64){
      var uri = "data:image/webp;base64," + b64.trim();
      assetCache[path] = uri;
      delete assetPending[path];
      var im = new Image(); im.src = uri;
      return uri;
    })
    .catch(function(e){ delete assetPending[path]; console.warn(e); return path; });
  return assetPending[path];
}
function preloadAssets(paths){ paths.forEach(function(p){ loadAsset(p); }); }
/* img要素へ素材を設定する。取得済みなら即時、未取得なら取得後に差し替える */
function setAssetImage(img, path){
  if (!img || !path) return;
  if (assetCache[path]){ if (img.getAttribute("src") !== assetCache[path]) img.src = assetCache[path]; return; }
  img.dataset.assetPath = path;
  loadAsset(path).then(function(uri){
    if (img.dataset.assetPath === path) img.src = uri;
  });
}

/* HTML側の data-asset 画像を読み込む。タイトル画像を優先する */
document.addEventListener("DOMContentLoaded", function(){
  var imgs = Array.prototype.slice.call(document.querySelectorAll("img[data-asset]"));
  imgs.sort(function(a, b){
    return (a.id === "titleImg" || a.id === "logoImg" ? 0 : 1) - (b.id === "titleImg" || b.id === "logoImg" ? 0 : 1);
  });
  imgs.forEach(function(img){ setAssetImage(img, img.dataset.asset); });
});
