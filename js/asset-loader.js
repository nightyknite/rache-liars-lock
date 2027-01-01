"use strict";
/* 画像読み込みの一元管理。
   assets-src/ の1画像1ファイルBase64をfetchしてData URIに変換し、キャッシュする。
   公開版はビルドなしで動作する。単一HTML版ではbuild.mjsがData URIへ置換する。
   fetchは no-cache で再検証し、差し替え後の古い画像が残らないようにする。 */
var assetCache = {};
var assetPending = {};
function loadAsset(path){
  if (path.indexOf("data:") === 0 || /\.webp$/.test(path)) return Promise.resolve(path);
  if (assetCache[path]) return Promise.resolve(assetCache[path]);
  if (assetPending[path]) return assetPending[path];
  assetPending[path] = fetch(path, { cache: "no-cache" })
    .then(function(r){ if (!r.ok) throw new Error("asset load failed: " + path); return r.text(); })
    .then(function(b64){
      var clean = b64.trim();
      if (!clean || !/^[A-Za-z0-9+/=\s]+$/.test(clean)) throw new Error("invalid asset: " + path);
      var uri = "data:image/webp;base64," + clean;
      var im = new Image();
      im.src = uri;
      var decoded = im.decode ? im.decode() : Promise.resolve();
      return decoded.then(function(){
        assetCache[path] = uri;
        delete assetPending[path];
        return uri;
      });
    })
    .catch(function(e){
      /* 失敗時はキャッシュせず、次回要求で再取得できるようにする。
         呼び出し側は直前の正常な画像を維持する。 */
      delete assetPending[path];
      console.warn(e);
      return null;
    });
  return assetPending[path];
}
function preloadAssets(paths){ paths.forEach(function(p){ loadAsset(p); }); }
/* img要素へ素材を設定する。最新の要求を必ず記録し、
   遅れて完了した古い読み込みが新しい画像を上書きしないようにする。
   読み込みに失敗した場合は直前の正常な画像を維持する。 */
function setAssetImage(img, path){
  if (!img || !path) return;
  img.dataset.assetPath = path;
  if (assetCache[path] || path.indexOf("data:") === 0 || /\.webp$/.test(path)){
    var uri = assetCache[path] || path;
    if (img.getAttribute("src") !== uri) img.src = uri;
    return;
  }
  loadAsset(path).then(function(uri){
    if (uri && img.dataset.assetPath === path){ img.src = uri; return; }
    if (!uri && img.dataset.assetPath === path){
      /* スマホ等で一度失敗しても、少し置いて再取得する */
      setTimeout(function(){
        if (img.dataset.assetPath !== path) return;
        loadAsset(path).then(function(uri2){
          if (uri2 && img.dataset.assetPath === path) img.src = uri2;
        });
      }, 600);
    }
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
