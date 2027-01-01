
"use strict";
/* ================= SVGパーツ ================= */
function gearPath(teeth, rOut, rIn, rHole){
  var cx = 50, cy = 50, d = "", step = Math.PI * 2 / teeth;
  for (var i = 0; i < teeth; i++){
    var a = i * step;
    var pts = [
      [a, rIn], [a + step * 0.28, rIn], [a + step * 0.42, rOut],
      [a + step * 0.72, rOut], [a + step * 0.86, rIn]
    ];
    for (var j = 0; j < pts.length; j++){
      var x = cx + Math.cos(pts[j][0]) * pts[j][1];
      var y = cy + Math.sin(pts[j][0]) * pts[j][1];
      d += (i === 0 && j === 0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1);
    }
  }
  d += "Z";
  d += "M" + (cx - rHole) + " " + cy + "a" + rHole + " " + rHole + " 0 1 0 " + (rHole * 2) + " 0a" + rHole + " " + rHole + " 0 1 0 " + (-rHole * 2) + " 0Z";
  return d;
}
function gearSVG(teeth){
  return '<svg viewBox="0 0 100 100" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" stroke="rgba(10,0,24,.85)" stroke-width="3" d="' + gearPath(teeth || 8, 47, 36, 15) + '"/></svg>';
}
function keyholeSVG(){
  /* 円（中心36,30・半径22）から下部へ、接線方向のベジェで滑らかに繋ぐ一筆の輪郭。
     下部は幅34で下へ少し広がり、底の角は丸める。つなぎ目に角を作らない。 */
  return '<svg viewBox="0 0 72 100" aria-hidden="true"><path fill="currentColor" stroke="rgba(20,0,10,.8)" stroke-width="3" stroke-linejoin="round" d="M36 8A22 22 0 0 1 52.3 44.7C47.3 50.3 50.2 53 53 88Q53 94 47 94H25Q19 94 19 88C21.8 53 24.7 50.3 19.7 44.7A22 22 0 0 1 36 8Z"/></svg>';
}
function keySVG(){
  return '<svg viewBox="0 0 100 60" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round">' +
    '<circle cx="24" cy="30" r="16"/><path d="M38 30h52M76 30v16M90 30v12"/></g></svg>';
}
function lockSVG(){
  return '<svg viewBox="0 0 60 70" aria-hidden="true">' +
    '<path d="M14 32V22a16 16 0 0 1 32 0v10" fill="none" stroke="currentColor" stroke-width="8"/>' +
    '<rect x="6" y="30" width="48" height="36" rx="8" fill="currentColor" stroke="rgba(10,0,24,.85)" stroke-width="3"/>' +
    '<circle cx="30" cy="45" r="6" fill="#160826"/><path d="M27 48h6l2 10h-10z" fill="#160826"/></svg>';
}
function heartSVG(){
  return '<svg viewBox="0 0 100 90" aria-hidden="true"><path fill="currentColor" stroke="rgba(10,0,24,.85)" stroke-width="5" ' +
    'd="M50 84C20 62 6 44 6 27 6 12 17 4 29 4c9 0 17 5 21 13 4-8 12-13 21-13 12 0 23 8 23 23 0 17-14 35-44 57z"/></svg>';
}

/* ================= 要素 ================= */
function $(id){ return document.getElementById(id); }
var REDUCED_MOTION = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
var SCROLL_BEHAVIOR = REDUCED_MOTION ? "auto" : "smooth";
var poseImg = $("poseImg"), stageBox = $("stageBox");
var dialogueBox = $("dialogueBox"), dialogueText = $("dialogueText"), nextHint = $("nextHint");
var phaseNote = $("phaseNote"), spotsEl = $("spots");
var feintBtn = $("feintBtn"), askBtn = $("askBtn"), provokeBtn = $("provokeBtn"), waitBtn = $("waitBtn"), calloutBtn = $("calloutBtn");
var openBtn = $("openBtn"), nextRoundBtn = $("nextRoundBtn");
var clueList = $("clueList"), clueEmpty = $("clueEmpty");

document.querySelectorAll(".bg-gear").forEach(function(el){ el.innerHTML = gearSVG(10); });
$("unlockHole").innerHTML = keyholeSVG();
$("unlockKey").innerHTML = keySVG();
$("endHonneHole").innerHTML = keyholeSVG();
$("endHonneKey").innerHTML = keySVG();
(function makeSparks(){
  var stage = $("unlockStage");
  for (var i = 0; i < 12; i++){
    var s = document.createElement("span");
    s.className = "spark";
    var ang = (i / 12) * Math.PI * 2, dist = 95 + Math.random() * 45;
    s.style.setProperty("--dx", Math.cos(ang) * dist + "px");
    s.style.setProperty("--dy", Math.sin(ang) * dist + "px");
    stage.appendChild(s);
  }
})();
/* タイトルの浮かぶ鍵と、ステージ演出の鍵・きらめきを用意する */
document.querySelectorAll(".floating-key").forEach(function(el){ el.innerHTML = keySVG(); });
$("fxKeyIcon").innerHTML = keySVG();
(function makeFxSparks(){
  var box = $("fxSparks");
  for (var i = 0; i < 14; i++){
    var sp = document.createElement("span");
    var ang = (i / 14) * Math.PI * 2 + Math.random() * 0.35;
    var dist = 58 + Math.random() * 82;
    sp.style.setProperty("--dx", Math.cos(ang) * dist + "px");
    sp.style.setProperty("--dy", Math.sin(ang) * dist * 0.78 + "px");
    sp.style.setProperty("--s", (10 + Math.random() * 12) + "px");
    sp.style.setProperty("--delay", (Math.random() * 0.16) + "s");
    box.appendChild(sp);
  }
})();
/* 結果・変化の演出。spot を渡すとその隠し場所の位置で光る
   （右手=画面左下、左手=画面右下、髪=画面上部） */
var FX_SPOT_POS = [[18, 74], [82, 74], [63, 24]];
var FX_DURATIONS = { key: 1750, trap: 950, empty: 2000, mood: 1450, rel: 1650, callout: 1350, "callout-miss": 950 };
var fxTimers = {};
function playStageFx(name, spot){
  var pos = (typeof spot === "number" && FX_SPOT_POS[spot]) ? FX_SPOT_POS[spot] : [50, 46];
  stageBox.style.setProperty("--fx-x", pos[0] + "%");
  stageBox.style.setProperty("--fx-y", pos[1] + "%");
  var cls = "fx-" + name;
  stageBox.classList.remove(cls);
  void stageBox.offsetWidth;
  stageBox.classList.add(cls);
  if (name === "mood" || name === "rel"){
    dialogueBox.classList.remove("mood-pulse");
    void dialogueBox.offsetWidth;
    dialogueBox.classList.add("mood-pulse");
  }
  clearTimeout(fxTimers[name]);
  fxTimers[name] = setTimeout(function(){
    stageBox.classList.remove(cls);
    if (name === "mood" || name === "rel") dialogueBox.classList.remove("mood-pulse");
  }, FX_DURATIONS[name] || 1200);
}
function clearStageFx(){
  Object.keys(fxTimers).forEach(function(k){ clearTimeout(fxTimers[k]); });
  fxTimers = {};
  stageBox.classList.remove("fx-key", "fx-trap", "fx-empty", "fx-mood", "fx-rel",
    "fx-callout", "fx-callout-miss", "trap-hit");
  dialogueBox.classList.remove("mood-pulse");
  poseImg.classList.remove("empty-sink");
}
/* タイトルに戻るたびロゴ登場を再生する */
function replayTitleEntrance(){
  var hero = $("titleHero");
  if (!hero) return;
  hero.classList.remove("title-enter");
  void hero.offsetWidth;
  hero.classList.add("title-enter");
}

/* 画像は静的な参照で持つ（単一HTML書き出し時にインライン化されるように）。
   表情は両手を握る同じポーズの6コマで、メイン画像そのものが切り替わる。
   鍵を当てたときだけ、場所ごとの開示画像を優先して表示する。 */
var EXPR_IMAGES = {
  normal: "assets-src/expressions/normal.b64",
  laugh: "assets-src/expressions/laugh.b64",
  pout: "assets-src/expressions/pout.b64",
  shy: "assets-src/expressions/shy.b64",
  surprise: "assets-src/expressions/surprise.b64",
  sleepy: "assets-src/expressions/sleepy.b64",
  /* ポーズ差分（同じ構図・同じ切り取りで跳ねを防ぐ）。
     cheek=頬杖・退屈・余裕／lean=身を乗り出す・真剣・警戒
     startle=驚き・固まる・動揺／shyhair=照れ隠し・目をそらす・前髪を触る */
  cheek: "assets-src/poses/cheek.b64",
  lean: "assets-src/poses/lean.b64",
  startle: "assets-src/poses/startle.b64",
  shyhair: "assets-src/poses/shyhair.b64"
};
var REVEAL_IMAGES = {
  right: "assets-src/reveals/right.b64",
  left: "assets-src/reveals/left.b64",
  hair: "assets-src/reveals/hair.b64"
};
/* 瞬きと視線の差分（同じ構図）。手がかりは文章より先に視線で見せる */
var PRESENCE_IMAGES = {
  blink: "assets-src/poses/blink.b64",
  glanceLeft: "assets-src/poses/glanceLeft.b64",
  glanceRight: "assets-src/poses/glanceRight.b64"
};
/* 表情・仕草・開示は演出のタイミングで遅れないよう事前読み込みする */
preloadAssets(Object.values(EXPR_IMAGES).concat(Object.values(PRESENCE_IMAGES), Object.values(REVEAL_IMAGES)));

/* ================= 状態 ================= */
var locks = 0, hearts = 3, roundCount = 0;
var contents = ["key", "empty", "trap"]; /* 隠し場所0,1,2の中身 */
var mood = "careless";                   /* このラウンドの隠れた気分 */
/* 罠の仕掛け（画鋲・びっくり虫など）は罠を開けたときに抽選する */
var selected = -1, actionsLeft = 3, actionCounts = {};
var feintUsed = false;                   /* 選ぶふりは1ラウンドに1回だけ */
var calloutUsed = false;                 /* イカサマ指摘は2段目から、1ラウンドに1回だけ */
/* 3段目：ラウンド途中で一度だけ気分が変わることがある（約5割） */
var moodInitial = "careless", moodShifted = false;
var moodShiftFrom = null, moodShiftTo = null;
var moodShiftPlanned = false, moodShiftAfter = 0; /* 何回目の行動の後に変わるか（1か2） */
var busy = false, resolved = false, started = false;
var tutorial = false;                    /* 1ラウンド目だけ：油断固定で反応が素直に出る */
var roundGuide = false;                  /* このラウンドに読み方解説を付けるか（練習と第1錠の間） */
var roundClues = [];
var justExposedIndex = -1; /* イカサマ指摘で暴いた直後の手がかり（演出用） */
var lastOpened = -1, healedThisRound = false, earlyThisRound = false;
var revealLineKind = null, revealLineIdx = 0; /* ネタバレ時の悔しがり／得意げ台詞 */
/* 今回の記録（エンド画面用）。気分読みは、開けた場所が
   そのラウンドの気分の読み方で手がかりの指す先と一致した回数 */
var runStats = null;
function resetRunStats(){ runStats = { keys: 0, traps: 0, empties: 0, moodReads: 0, stage3Misses: 0 }; }
resetRunStats();
var endState = null; /* { type:"clear"|"bad"|story ending, honneIdx, clearIdx, gameoverIdx, honneNew, snapshot } */
/* ===== 大型アップデートの状態 =====
   gameMode: "quick"（3錠前）| "story"（7日間）。storyDay は1〜7。
   難易度・記憶・ストーリー進行の保存は後段のスクリプトが担う。 */
var gameMode = "quick";
var storyDay = 1, storyDayKeys = 0, storyDayRound = 0, storyTarget = 2, storyMaxRounds = 4;
var difficulty = "normal"; /* easy | normal | hard */
var actionsMax = 3;
var runActionCounts = {};   /* このプレイ通算の行動回数（適応用） */
var runSpotOpens = [];      /* このプレイで開けた場所の履歴 */
/* バランス調整（2026-12-31）：行動順そのものを覚える適応と、
   回復・指摘の使用回数、空連続、最大ハートを明示的に管理する。
   正解位置はラウンド開始時に確定し、選択後に変更しない。 */
var patternCounts = {};     /* "wait>provoke>callout" 等の行動順の回数 */
var roundActions = [];      /* このラウンドの行動順 */
var patternLineShown = {};  /* 順番を指摘する台詞を出したパターン */
var patternDeviationShown = false;
var calloutsUsedRun = 0;    /* QUICKは1プレイ1回、STORYは1日1回 */
var healsUsedRun = 0;       /* QUICKは1プレイ1回、STORYは1日1回 */
var emptyStreak = 0;        /* HARDのみ、空2連続でハート-1 */
var maxHearts = 3;
function quickMaxHearts(){ return difficulty === "easy" ? 3 : 2; }
function resetBalanceRunState(){
  patternCounts = {}; roundActions = []; patternLineShown = {};
  patternDeviationShown = false; calloutsUsedRun = 0;
  healsUsedRun = 0; emptyStreak = 0;
}
var calloutPicking = false; /* 指摘する手がかりを選んでいる最中 */
var choicePending = false;  /* 会話選択肢を表示中 */
var pendingTransition = null; /* 次へボタンで実行する遷移（日の移行など） */
var openingActive = false, openingIndex = 0, openingTyping = false, openingTimer = null;

/* ================= 本音コレクション図鑑 =================
   クリアで表示された本音の番号（0〜19）だけを localStorage に保存する。
   台詞そのものは保存しないので、言語を切り替えれば同じ番号の訳が出る。
   localStorage が使えない環境ではメモリ上だけで保持し、ゲームは壊れない。 */
var HONNE_TOTAL = JA_DATA.honne.length; /* 全20パターン */
var HONNE_STORAGE_KEY = "rache-honne-collection-v1";
function loadHonneCollection(){
  try {
    var raw = localStorage.getItem(HONNE_STORAGE_KEY);
    if (!raw) return [];
    var parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    var seen = {}, list = [];
    parsed.forEach(function(idx){
      if (typeof idx === "number" && idx % 1 === 0 && idx >= 0 && idx < HONNE_TOTAL && !seen[idx]){
        seen[idx] = true;
        list.push(idx);
      }
    });
    return list.sort(function(a, b){ return a - b; });
  } catch (e) {
    return [];
  }
}
var honneCollection = loadHonneCollection();
function saveHonneCollection(){
  try {
    localStorage.setItem(HONNE_STORAGE_KEY, JSON.stringify(honneCollection));
  } catch (e) { /* 保存できない環境ではこのセッション内だけ保持する */ }
}
/* 新規収集なら true。既に持っている本音なら false */
function recordHonne(idx){
  if (typeof idx !== "number" || idx < 0 || idx >= HONNE_TOTAL) return false;
  if (honneCollection.indexOf(idx) >= 0) return false;
  honneCollection.push(idx);
  honneCollection.sort(function(a, b){ return a - b; });
  saveHonneCollection();
  return true;
}
var collectionReturnTo = "title"; /* "title" | "end" */
/* ================= 記録と実績 =================
   本音図鑑（rache-honne-collection-v1）とは別キーに保存し、既存データを壊さない。
   localStorage が使えない環境ではメモリ上だけで保持し、ゲームは壊れない。 */
var RECORDS_STORAGE_KEY = "rache-records-v1";
var ACHIEVEMENT_IDS = [
  "firstClear", "noTrapClear", "earlyKeys3", "callout10", "moodShiftKey",
  "honne10", "honneComplete", "clears10", "fullHeartClear", "stage3Perfect"
];
function emptyRecords(){
  return {
    plays: 0, clears: 0, badEnds: 0, bestRounds: null,
    opens: 0, keyHits: 0, traps: 0, calloutHits: 0,
    earlyKeys: 0, moodShiftKeys: 0, achievements: []
  };
}
function sanitizeCount(v){
  return (typeof v === "number" && isFinite(v) && v > 0) ? Math.floor(v) : 0;
}
function loadRecords(){
  try {
    var raw = localStorage.getItem(RECORDS_STORAGE_KEY);
    if (!raw) return emptyRecords();
    var parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return emptyRecords();
    var r = emptyRecords();
    ["plays", "clears", "badEnds", "opens", "keyHits", "traps",
     "calloutHits", "earlyKeys", "moodShiftKeys"].forEach(function(key){
      r[key] = sanitizeCount(parsed[key]);
    });
    var best = sanitizeCount(parsed.bestRounds);
    r.bestRounds = best > 0 ? best : null;
    if (Array.isArray(parsed.achievements)){
      parsed.achievements.forEach(function(id){
        if (ACHIEVEMENT_IDS.indexOf(id) >= 0 && r.achievements.indexOf(id) < 0){
          r.achievements.push(id);
        }
      });
    }
    return r;
  } catch (e) {
    return emptyRecords();
  }
}
var records = loadRecords();
function saveRecords(){
  try {
    localStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(records));
  } catch (e) { /* 保存できない環境ではこのセッション内だけ保持する */ }
}
function hasAchievement(id){ return records.achievements.indexOf(id) >= 0; }
/* 累計型の実績だけ進捗 [現在, 目標] を返す。一発型は null */
function achievementProgress(id){
  switch (id){
    case "firstClear": return [Math.min(records.clears, 1), 1];
    case "earlyKeys3": return [Math.min(records.earlyKeys, 3), 3];
    case "callout10": return [Math.min(records.calloutHits, 10), 10];
    case "moodShiftKey": return [Math.min(records.moodShiftKeys, 1), 1];
    case "honne10": return [Math.min(honneCollection.length, 10), 10];
    case "honneComplete": return [honneCollection.length, HONNE_TOTAL];
    case "clears10": return [Math.min(records.clears, 10), 10];
    default: return null;
  }
}
/* クリア条件の実績は、クリアした瞬間の文脈（ctx.clear）でのみ判定する */
function achievementConditionMet(id, ctx){
  ctx = ctx || {};
  switch (id){
    case "firstClear": return records.clears >= 1;
    case "noTrapClear": return !!ctx.clear && ctx.traps === 0;
    case "earlyKeys3": return records.earlyKeys >= 3;
    case "callout10": return records.calloutHits >= 10;
    case "moodShiftKey": return records.moodShiftKeys >= 1;
    case "honne10": return honneCollection.length >= 10;
    case "honneComplete": return honneCollection.length >= HONNE_TOTAL;
    case "clears10": return records.clears >= 10;
    case "fullHeartClear": return !!ctx.clear && ctx.hearts >= (ctx.maxHearts || 3);
    case "stage3Perfect": return !!ctx.clear && ctx.stage3Misses === 0;
    default: return false;
  }
}
function achievementText(id){
  var list = t("achievements");
  for (var i = 0; i < list.length; i++){
    if (list[i].id === id) return list[i];
  }
  return { id: id, name: id, cond: "" };
}
/* 達成通知は1つずつ順番に。開封の演出が落ち着いてから出す */
var achievementToastQueue = [];
var achievementToastShowing = false;
var achievementToastScheduled = false;
function renderAchievementToast(el){
  var id = el.getAttribute("data-ach-id");
  el.querySelector(".ach-toast-label").textContent = t("achievementUnlocked");
  el.querySelector(".ach-toast-name").textContent = achievementText(id).name;
}
function refreshAchievementToasts(){
  var toasts = document.querySelectorAll(".achievement-toast");
  for (var i = 0; i < toasts.length; i++) renderAchievementToast(toasts[i]);
}
function showNextAchievementToast(){
  if (achievementToastShowing || !achievementToastQueue.length) return;
  achievementToastShowing = true;
  var id = achievementToastQueue.shift();
  var el = document.createElement("div");
  el.className = "achievement-toast";
  el.setAttribute("data-ach-id", id);
  el.setAttribute("role", "status");
  el.innerHTML =
    '<span class="ach-toast-ico" aria-hidden="true">' + keySVG() + '</span>' +
    '<span class="ach-toast-text">' +
      '<span class="ach-toast-label"></span>' +
      '<span class="ach-toast-name"></span>' +
    '</span>';
  renderAchievementToast(el);
  $("achievementToasts").appendChild(el);
  sfx("achievement");
  requestAnimationFrame(function(){ el.classList.add("show"); });
  setTimeout(function(){
    el.classList.remove("show");
    setTimeout(function(){
      if (el.parentNode) el.parentNode.removeChild(el);
      achievementToastShowing = false;
      showNextAchievementToast();
    }, 380);
  }, 3000);
}
function queueAchievementToast(id){
  achievementToastQueue.push(id);
  if (!achievementToastShowing && !achievementToastScheduled){
    achievementToastScheduled = true;
    setTimeout(function(){
      achievementToastScheduled = false;
      showNextAchievementToast();
    }, 650);
  }
}
function evaluateAchievements(ctx, silent){
  var newly = [];
  ACHIEVEMENT_IDS.forEach(function(id){
    if (!hasAchievement(id) && achievementConditionMet(id, ctx)){
      records.achievements.push(id);
      newly.push(id);
    }
  });
  if (newly.length){
    saveRecords();
    if (!silent) newly.forEach(queueAchievementToast);
  }
  return newly;
}
/* 導入前から集まっていた本音分は、起動時に静かに反映する（通知は出さない） */
evaluateAchievements({}, true);
function recordPlayStart(){
  records.plays++;
  saveRecords();
  if (typeof memoryOnPlayStart === "function") memoryOnPlayStart();
}
/* 開封1回分。locks は開ける前の段数なので、2 のときが3段目 */
function recordOpenResult(content){
  records.opens++;
  if (content === "key"){
    records.keyHits++;
    if (earlyThisRound) records.earlyKeys++;
    if (moodShifted) records.moodShiftKeys++;
  } else if (content === "trap"){
    records.traps++;
  }
  if (stage() === 2 && content !== "key") runStats.stage3Misses++;
  saveRecords();
  evaluateAchievements({});
}
function recordCalloutHit(){
  records.calloutHits++;
  saveRecords();
  evaluateAchievements({});
}
/* エンド画面を出す瞬間に1回だけ記録する */
function recordRunEnd(state){
  if (state._recorded) return;
  state._recorded = true;
  if (state.type === "clear"){
    records.clears++;
    if (!records.bestRounds || roundCount < records.bestRounds){
      records.bestRounds = roundCount;
    }
  } else {
    records.badEnds++;
  }
  saveRecords();
  if (typeof memoryOnRunEnd === "function") memoryOnRunEnd(state);
  evaluateAchievements(state.type === "clear"
    ? { clear: true, traps: runStats.traps, hearts: hearts,
        maxHearts: maxHearts, stage3Misses: runStats.stage3Misses }
    : {});
}
var recordsReturnTo = "title"; /* "title" | "end" */

var collectionHighlight = -1;     /* クリア画面から開いたときの今回の本音 */

function pick(arr){ return arr[Math.floor(Math.random() * arr.length)]; }
/* 台詞の抽選はシャッフルバッグ方式。カテゴリごとに全行を
   シャッフルして1巡するまで使い切り、巡の境目でも直前の行と
   同じ行は引かない。短い間隔で同じ台詞が繰り返されない。
   番号で引くので、言語を切り替えても同じ台詞の訳が出る。 */
var lineBags = {};
function pickBagIndex(key, length){
  if (length <= 1) return 0;
  var bag = lineBags[key];
  if (!bag || bag.size !== length){
    bag = lineBags[key] = { size: length, queue: [], last: -1 };
  }
  if (!bag.queue.length){
    var idx = [];
    for (var i = 0; i < length; i++) idx.push(i);
    bag.queue = shuffle(idx);
    /* 次に引くのは末尾。直前に引いた行なら先頭側と入れ替える */
    if (bag.queue[length - 1] === bag.last){
      var swapAt = Math.floor(Math.random() * (length - 1));
      var tmp = bag.queue[swapAt];
      bag.queue[swapAt] = bag.queue[length - 1];
      bag.queue[length - 1] = tmp;
    }
  }
  bag.last = bag.queue.pop();
  return bag.last;
}
function fillSpot(text, spot){ return text.split("{spot}").join(D.spotNames[spot]); }
function shuffle(arr){
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--){
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
  }
  return a;
}
function actionsUsed(){ return actionsMax - actionsLeft; }

/* ================= 気分システムの確率 =================
   反応は気分のルール寄りの傾向。ルール通りに出る確率を錠前の段数で下げる。
   - 視線（待つ）：油断・甘えは鍵へ、警戒はわざと鍵を外す
   - 挑発で避ける：油断・警戒は鍵、甘えは罠（心配）
   - 選ぶふりで止める：油断は鍵、警戒・甘えは罠（誘い込み／心配）。
     逆の場所では勧めてくる。空では反応が薄いことが多い
   2026-12-31再検証：調整前はNORMALで待つ→挑発→指摘のクリア率が
   ほぼ100%に張り付き、完全ランダムでも約50%、1行動＋ランダムで
   約64%だった。行動順の記憶、指摘・回復の回数制限、練習ラウンドの
   非計上、難易度別ハート等で固定攻略と無思考プレイを抑えた。
   詳細な前後測定は tools/balance-report.md を参照。 */
/* BALANCE-BEGIN: tools/balance-sim.mjs がこのJSONを抽出して使う。
   本番とシミュレーションで数値を二重管理しないための単一の出所。 */
var BALANCE = {
  "gazeQ": [0.68, 0.64, 0.60],
  "provokeQ": [0.74, 0.70, 0.66],
  "feintQ": [0.74, 0.70, 0.66],
  "feintEmptyNeutral": [0.70, 0.66, 0.62],
  "askHonest": [0.72, 0.66, 0.60],
  "openingHonest": 0.50,
  "fatigue": [0, 0.35, 0.6],
  "diffAdj": { "easy": 0.04, "normal": -0.02, "hard": -0.14 },
  "actions": { "easy": 3, "normal": 3, "hard": 3 },
  "quickHearts": { "easy": 3, "normal": 2, "hard": 2 },
  "storyHearts": 3,
  "seqPenalty": [0, 0.08, 0.16, 0.24],
  "calloutPerQuickRun": 1,
  "calloutPerStoryDay": 1,
  "healCapPerQuickRun": 1,
  "healCapPerStoryDay": 1,
  "emptyStreakPenalty": { "easy": 0, "normal": 0, "hard": 2 },
  "practiceCountsQuick": false
};
/* BALANCE-END */
var GAZE_Q = BALANCE.gazeQ;
var PROVOKE_Q = BALANCE.provokeQ;
var FEINT_Q = BALANCE.feintQ;
var FEINT_EMPTY_NEUTRAL = BALANCE.feintEmptyNeutral;
var ASK_HONEST = BALANCE.askHonest;
var OPENING_HONEST = BALANCE.openingHonest;
var FATIGUE = BALANCE.fatigue;

function stage(){
  if (gameMode === "story"){
    return [0, 1, 1, 1, 2, 2, 2][Math.min(Math.max(storyDay, 1), 7) - 1];
  }
  return Math.min(locks, 2);
}
/* 難易度と適応による確率調整。嘘の確率だけを上げるのではなく、
   行動回数・解説・気分変化・適応の強さで難しさを変える */
function diffAdj(){
  return BALANCE.diffAdj[difficulty] || 0;
}
/* 現在の行動順（提案中の行動を含む）が、過去の行動順の先頭と
   どれだけ一致するか。同じ順番を繰り返すほど反応を隠される。
   順番を変えればこの補正は掛からず、古い順番の記憶も薄れる。 */
function patternFamiliarity(action){
  var seq = roundActions.slice();
  if (seq[seq.length - 1] !== action) seq.push(action);
  var familiar = 0;
  Object.keys(patternCounts).forEach(function(pat){
    var parts = pat.split(">");
    if (seq.length > parts.length) return;
    for (var i = 0; i < seq.length; i++){
      if (seq[i] !== parts[i]) return;
    }
    familiar = Math.max(familiar, patternCounts[pat] || 0);
  });
  return familiar;
}
function sequencePenalty(action){
  var familiar = patternFamiliarity(action);
  if (!familiar) return 0;
  var pen = BALANCE.seqPenalty[Math.min(familiar, BALANCE.seqPenalty.length - 1)];
  if (difficulty === "hard") pen *= 1.25;
  if (difficulty === "easy") pen *= 0.6;
  return pen;
}
function adaptPenalty(action){
  var n = runActionCounts[action] || 0;
  var pen = n >= 7 ? 0.10 : n >= 4 ? 0.06 : n >= 3 ? 0.03 : 0;
  if (gameMode === "story" && storyDay >= 4){
    /* DAY4以降：前日まで一番使った行動に対抗してくる */
    var best = null, bestN = 0;
    Object.keys(runActionCounts).forEach(function(k){
      if (runActionCounts[k] > bestN){ bestN = runActionCounts[k]; best = k; }
    });
    if (best === action && bestN >= 3) pen += 0.06;
  }
  if (action !== "callout" && (runActionCounts.callout || 0) >= 3){
    pen += 0.03; /* 指摘を繰り返されると、反応を隠すようになる */
  }
  if (difficulty === "hard") pen *= 1.4;
  if (difficulty === "easy") pen *= 0.5;
  pen += sequencePenalty(action);
  return pen;
}
function adjQ(base, action){
  var q = base + diffAdj() - adaptPenalty(action);
  return Math.max(0.45, Math.min(0.92, q));
}
function openingHonestRate(){
  var r = difficulty === "easy" ? 0.58 : difficulty === "hard" ? 0.44 : OPENING_HONEST;
  if (typeof memoryData !== "undefined" && memoryData &&
      memoryData.believedOpening >= 5 &&
      memoryData.believedOpening > memoryData.doubtedOpening * 1.5){
    r -= 0.08; /* 発言を信じがちな相手には、発言ブラフが増える */
  }
  if (gameMode === "story" && storyDay >= 3) r -= 0.04;
  return Math.max(0.3, Math.min(0.75, r));
}
/* 黙って待つを繰り返すと、視線で意図的に誘導してくる確率 */
function waitMisleadProb(){
  if (tutorial) return 0;
  var n = runActionCounts.wait || 0;
  var prob = n >= 6 ? 0.16 : n >= 4 ? 0.10 : n >= 3 ? 0.05 : 0;
  if (gameMode === "story" && storyDay === 3) prob += 0.08;
  if (difficulty === "hard") prob *= 1.3;
  if (difficulty === "easy") prob *= 0.5;
  return Math.min(0.28, prob);
}
/* 関係性の見た目を現在の錠前の段数に合わせる。
   距離（拡大）・色味・呼吸・名前タグが段で変わる。気分の
   クラス（mood-*）とは別軸で、ラウンドをまたいで持続する */
function applyRelationship(){
  var rel = stage();
  stageBox.classList.remove("rel-0", "rel-1", "rel-2");
  stageBox.classList.add("rel-" + rel);
  /* DAYごとの距離感：1日目は遠く見下ろし、7日目は強がりながらも近い */
  var day = gameMode === "story" ? Math.min(Math.max(storyDay, 1), 7)
    : Math.min(locks + 1, 3) + 1;
  for (var d = 1; d <= 7; d++) stageBox.classList.remove("day-" + d);
  stageBox.classList.add("day-" + day);
  stageBox.setAttribute("data-day", String(day));
  stageBox.setAttribute("data-rel", String(rel));
  dialogueBox.classList.remove("rel-0", "rel-1", "rel-2");
  dialogueBox.classList.add("rel-" + rel);
  dialogueBox.classList.toggle("rel-late", rel >= 2);
}
/* 結果台詞は段ごとの温度を優先しつつ、汎用プールも混ぜて
   繰り返しを避ける。番号で持つので言語切替でも同じ台詞の訳が出る */
function pickResultLine(kind, relStage){
  if (Math.random() < 0.65){
    return { kind: kind, rel: relStage,
      idx: pickBagIndex("relResult." + kind + "." + relStage,
        D.relResultLines[kind][relStage].length) };
  }
  var generic = kind === "key" ? "keyLines" : kind === "empty" ? "emptyLines" : "trapLines";
  return { kind: kind, rel: -1,
    idx: pickBagIndex(kind + "Line", D[generic].length) };
}
function resultLineText(picked){
  if (picked.rel >= 0) return D.relResultLines[picked.kind][picked.rel][picked.idx];
  var generic = picked.kind === "key" ? "keyLines"
    : picked.kind === "empty" ? "emptyLines" : "trapLines";
  return D[generic][picked.idx];
}
function fatigueOf(action){
  var n = actionCounts[action] || 0;
  return FATIGUE[Math.min(n, FATIGUE.length - 1)];
}
function claimFor(spot, honestRate){
  if (Math.random() < honestRate) return contents[spot];
  var others = ["key", "empty", "trap"].filter(function(c){ return c !== contents[spot]; });
  return pick(others);
}
/* 質問の役割：答え方で様子が読める。現在の気分を含む2択まで絞れるが、
   完全には特定できない。同じ局面（気分変化の前後）で繰り返し聞いても
   同じ2択のままなので、2回聞いて1つに絞ることはできない。
   並びは固定順にして、どちらが本当か順序から漏らさない */
var MOOD_ORDER = ["careless", "guarded", "clingy"];
function askMoodPair(phase){
  var prior = null;
  roundClues.forEach(function(c){
    if (!prior && c.type === "ask" && c.phase === phase && c.moodPair) prior = c;
  });
  if (prior) return { pair: prior.moodPair.slice(), isNew: false };
  var other = pick(MOOD_ORDER.filter(function(m){ return m !== mood; }));
  var pair = MOOD_ORDER.filter(function(m){ return m === mood || m === other; });
  return { pair: pair, isNew: true };
}
function moodPairText(pair){
  if (!pair || pair.length !== 2) return "";
  var names = pair.map(function(m){ return D.moodTendencies[m]; });
  return lang === "ja" ? names[0] + "か" + names[1] : names[0] + " or " + names[1];
}
/* 気分のルール：挑発で避ける中身／選ぶふりで止める中身 */
function provokeTargetContent(moodValue){
  return (moodValue || mood) === "clingy" ? "trap" : "key";
}
function feintStopContent(moodValue){
  return (moodValue || mood) === "careless" ? "key" : "trap";
}
function feintRuleSignal(content, moodValue){
  if (content === "empty") return "neutral";
  return content === feintStopContent(moodValue) ? "stop" : "encourage";
}
/* イカサマ指摘で暴ける「ブラフ」：嘘の発言と、気分のルールから
   外れた反応。反応が薄い（ごまかし）・何も漏らさない手がかりは数えない。
   手がかりが出た時点の気分（clue.mood）で判定する */
function isBluffClue(clue){
  if (!clue || clue.box < 0) return false;
  var actual = contents[clue.box];
  var clueMood = clue.mood || mood;
  if (clue.type === "opening" || clue.type === "ask") return clue.claim !== actual;
  if (clue.type === "provoke") return actual !== provokeTargetContent(clueMood);
  if (clue.type === "wait"){
    return clueMood === "guarded" ? actual === "key" : actual !== "key";
  }
  if (clue.type === "feint"){
    return clue.signal !== "neutral" && clue.signal !== feintRuleSignal(actual, clueMood);
  }
  if (clue.type === "advice") return clue.claim !== actual;
  return false;
}
function actionClueCount(){
  return roundClues.filter(function(c){ return c.type !== "opening" && c.type !== "callout"; }).length;
}
/* 指摘できる手がかり：場所が特定でき、真偽が判定できるもの。
   反応が薄い（ごまかし）・何も漏らさない手がかりは指摘できない */
function isSuspectable(clue){
  if (!clue || clue.box < 0 || clue.type === "callout" || clue.exposed) return false;
  if (clue.type === "feint" && clue.signal === "neutral") return false;
  return true;
}
function calloutUnlocked(){
  return gameMode === "story" ? storyDay >= 2 : locks >= 1;
}
function calloutLimit(){
  return gameMode === "story" ? BALANCE.calloutPerStoryDay
    : BALANCE.calloutPerQuickRun;
}
function calloutState(){
  if (!calloutUnlocked()) return "locked";
  if (calloutUsed || calloutsUsedRun >= calloutLimit()) return "used";
  /* 指摘は「集めてから暴く」切り札。行動の手がかりが2つそろうまでは使えない。
     最初の発言だけを即座に暴く最適解を防ぎ、推理の積み重ねを報いる */
  if (actionClueCount() < 2 || !roundClues.some(isSuspectable)) return "needClue";
  return "ready";
}

/* ================= HUD ================= */
function buildHUD(){
  var li = $("lockIcons"); li.innerHTML = "";
  for (var i = 0; i < 3; i++){
    var s = document.createElement("span");
    s.className = "lock-ico"; s.innerHTML = lockSVG();
    li.appendChild(s);
  }
  var hi = $("heartIcons"); hi.innerHTML = "";
  for (var j = 0; j < 3; j++){
    var h = document.createElement("span");
    h.className = "heart-ico"; h.innerHTML = heartSVG();
    hi.appendChild(h);
  }
  var ap = $("actionPips"); ap.innerHTML = "";
  for (var k = 0; k < 4; k++){
    var p = document.createElement("span");
    p.className = "action-pip";
    ap.appendChild(p);
  }
}
function updateHUD(){
  var icons = $("lockIcons").children;
  var openCount = gameMode === "story" ? storyDayKeys : locks;
  for (var i = 0; i < 3; i++){
    icons[i].classList.toggle("open", i < openCount);
    icons[i].style.display =
      (gameMode === "story" && i >= storyTarget) ? "none" : "";
  }
  var hs = $("heartIcons").children;
  for (var j = 0; j < 3; j++){
    hs[j].classList.toggle("lost", j >= hearts);
    hs[j].style.display = j >= maxHearts ? "none" : "";
  }
  var pips = $("actionPips").children;
  for (var k = 0; k < pips.length; k++){
    pips[k].style.display = k < actionsMax ? "" : "none";
    pips[k].classList.toggle("used", k >= actionsLeft);
  }
  $("actionLabel").textContent = t("actionLabel")(actionsLeft);
  if (gameMode === "story"){
    $("lockLabel").textContent = typeof storyText === "function"
      ? storyText("dayKeysLabel") : "今日の鍵";
    $("roundLabel").textContent = "DAY";
    $("roundVal").textContent = storyDay + " / 7";
  } else {
    $("lockLabel").textContent = t("lockLabel");
    $("roundLabel").textContent = t("roundLabel");
    $("roundVal").textContent = roundCount > 0 ? String(roundCount) : "—";
  }
}
buildHUD(); updateHUD();

/* ================= 音（WebAudio合成） =================
   外部ファイルは使わない。BGMは短調のベース＋疎なピアノ風の音＋
   歯車の小さな刻みをループ合成し、効果音もその場で合成する。
   ブラウザの自動再生制限のため、最初のユーザー操作で開始する。
   音が出ない環境（AudioContextなし等）でもゲームは壊れない。 */
var SOUND_STORAGE_KEY = "rache-sound-v1";
function clampVolume(v, fallback){
  return (typeof v === "number" && isFinite(v))
    ? Math.max(0, Math.min(100, Math.round(v))) : fallback;
}
var soundSettings = (function(){
  var def = { bgm: 35, se: 70, muted: false };
  try {
    var raw = localStorage.getItem(SOUND_STORAGE_KEY);
    if (!raw) return def;
    var parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return def;
    return {
      bgm: clampVolume(parsed.bgm, def.bgm),
      se: clampVolume(parsed.se, def.se),
      muted: parsed.muted === true
    };
  } catch (e) { return def; }
})();
var soundOn = !soundSettings.muted;
function saveSoundSettings(){
  try {
    localStorage.setItem(SOUND_STORAGE_KEY, JSON.stringify(soundSettings));
  } catch (e) { /* 保存できない環境ではこのセッション内だけ保持する */ }
}

var audioCtx = null, audioUnlocked = false;
var masterGain = null, bgmGain = null, seGain = null, bgmFilter = null;
var bgmVerb = null, seVerb = null, noiseBuffer = null;
var bgmMode = "title"; /* title | game | stage3 | clear | bad */
var BGM_MODES = {
  title:  { gain: 0.82, filter: 1700, step: 0.42 },
  game:   { gain: 1.00, filter: 2100, step: 0.42 },
  stage3: { gain: 1.14, filter: 2700, step: 0.40 },
  clear:  { gain: 0.92, filter: 3200, step: 0.42 },
  bad:    { gain: 0.55, filter: 950,  step: 0.46 }
};
var bgmDuck = 1, bgmDuckToken = 0;

function bgmTargetGain(){
  if (soundSettings.muted) return 0;
  var v = soundSettings.bgm / 100;
  return Math.pow(v, 1.5) * 0.9 * BGM_MODES[bgmMode].gain * bgmDuck;
}
function seTargetGain(){
  if (soundSettings.muted) return 0;
  return Math.pow(soundSettings.se / 100, 1.4) * 0.9;
}
function applyAudioGains(timeConstant){
  if (!audioCtx || !bgmGain || !seGain) return;
  var now = audioCtx.currentTime, tc = timeConstant || 0.08;
  bgmGain.gain.cancelScheduledValues(now);
  bgmGain.gain.setTargetAtTime(bgmTargetGain(), now, tc);
  seGain.gain.cancelScheduledValues(now);
  seGain.gain.setTargetAtTime(seTargetGain(), now, Math.min(tc, 0.05));
}
function makeImpulse(seconds, decay){
  var rate = audioCtx.sampleRate, len = Math.floor(rate * seconds);
  var buf = audioCtx.createBuffer(2, len, rate);
  for (var ch = 0; ch < 2; ch++){
    var data = buf.getChannelData(ch);
    for (var i = 0; i < len; i++){
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
  }
  return buf;
}
function ensureAudio(){
  if (audioCtx){
    if (audioCtx.state === "suspended"){
      var p = audioCtx.resume();
      if (p && p.catch) p.catch(function(){});
    }
    return true;
  }
  try {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    audioCtx = new AC();
    var comp = audioCtx.createDynamicsCompressor();
    comp.threshold.value = -18; comp.knee.value = 18;
    comp.ratio.value = 4; comp.attack.value = 0.004; comp.release.value = 0.18;
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.9;
    masterGain.connect(comp); comp.connect(audioCtx.destination);
    bgmGain = audioCtx.createGain(); bgmGain.gain.value = 0;
    bgmGain.connect(masterGain);
    seGain = audioCtx.createGain(); seGain.gain.value = seTargetGain();
    seGain.connect(masterGain);
    bgmFilter = audioCtx.createBiquadFilter();
    bgmFilter.type = "lowpass";
    bgmFilter.frequency.value = BGM_MODES[bgmMode].filter;
    bgmFilter.Q.value = 0.4;
    bgmFilter.connect(bgmGain);
    /* 残響はBGM／効果音で別系統にして、音量設定がそれぞれに効くようにする */
    var impulse = makeImpulse(2.4, 2.6);
    bgmVerb = audioCtx.createConvolver(); bgmVerb.buffer = impulse;
    var bgmVerbGain = audioCtx.createGain(); bgmVerbGain.gain.value = 0.5;
    bgmVerb.connect(bgmVerbGain); bgmVerbGain.connect(bgmGain);
    seVerb = audioCtx.createConvolver(); seVerb.buffer = impulse;
    var seVerbGain = audioCtx.createGain(); seVerbGain.gain.value = 0.5;
    seVerb.connect(seVerbGain); seVerbGain.connect(seGain);
    noiseBuffer = audioCtx.createBuffer(1, audioCtx.sampleRate * 2, audioCtx.sampleRate);
    var nd = noiseBuffer.getChannelData(0);
    for (var i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    if (audioCtx.state === "suspended"){
      var p2 = audioCtx.resume();
      if (p2 && p2.catch) p2.catch(function(){});
    }
    return true;
  } catch (e) {
    audioCtx = null;
    return false;
  }
}
function unlockAudio(){
  if (soundSettings.muted) return;
  if (!ensureAudio()) return;
  audioUnlocked = true;
  startBgm();
  applyAudioGains(0.45); /* ふわっと入る */
}
["pointerdown", "keydown"].forEach(function(ev){
  document.addEventListener(ev, function(e){
    /* 最初にミュートを押したときは、一瞬でも鳴らさない */
    var el = e.target;
    if (el && el.closest && el.closest("#soundBtn, #muteBtn")) return;
    unlockAudio();
  }, { capture: true, passive: true });
});
document.addEventListener("visibilitychange", function(){
  if (!audioCtx) return;
  try {
    if (document.hidden){
      if (audioCtx.state === "running") audioCtx.suspend();
    } else if (audioUnlocked && !soundSettings.muted){
      var p = audioCtx.resume();
      if (p && p.catch) p.catch(function(){});
    }
  } catch (e) {}
});
function setBgmMode(mode){
  if (!BGM_MODES[mode]) return;
  bgmMode = mode;
  if (audioCtx && bgmFilter){
    bgmFilter.frequency.setTargetAtTime(
      BGM_MODES[mode].filter, audioCtx.currentTime, 0.6);
  }
  applyAudioGains(0.35);
}
function duckBgm(ms){
  if (!audioCtx) return;
  var token = ++bgmDuckToken;
  bgmDuck = 0.42;
  applyAudioGains(0.05);
  setTimeout(function(){
    if (token !== bgmDuckToken) return;
    bgmDuck = 1;
    applyAudioGains(0.4);
  }, ms || 900);
}

/* ---------- 合成の部品 ---------- */
function midiFreq(m){ return 440 * Math.pow(2, (m - 69) / 12); }
function busDest(bus, raw){
  if (bus === "bgm") return raw ? bgmGain : bgmFilter;
  return seGain;
}
function synthTone(o){
  if (!audioCtx) return;
  try {
    var tm = o.time != null ? o.time : audioCtx.currentTime + (o.delay || 0);
    var dur = o.dur || 0.2, attack = o.attack != null ? o.attack : 0.005;
    var peak = Math.max(o.gain || 0.05, 0.0002);
    var osc = audioCtx.createOscillator(), g = audioCtx.createGain();
    osc.type = o.type || "sine";
    osc.frequency.setValueAtTime(o.freq, tm);
    if (o.freqEnd){
      osc.frequency.exponentialRampToValueAtTime(Math.max(o.freqEnd, 1), tm + dur);
    }
    if (o.detune) osc.detune.value = o.detune;
    g.gain.setValueAtTime(0.0001, tm);
    g.gain.exponentialRampToValueAtTime(peak, tm + attack);
    if (o.hold){
      g.gain.setValueAtTime(peak, tm + attack + o.hold);
    }
    g.gain.exponentialRampToValueAtTime(0.0001, tm + dur);
    var head = osc;
    if (o.filterFreq){
      var f = audioCtx.createBiquadFilter();
      f.type = o.filterType || "lowpass";
      f.frequency.setValueAtTime(o.filterFreq, tm);
      if (o.filterEnd){
        f.frequency.exponentialRampToValueAtTime(Math.max(o.filterEnd, 20), tm + dur);
      }
      f.Q.value = o.q || 0.7;
      osc.connect(f); head = f;
    }
    head.connect(g);
    g.connect(busDest(o.bus, o.raw));
    if (o.verb){
      var send = audioCtx.createGain(); send.gain.value = o.verb;
      g.connect(send); send.connect(o.bus === "bgm" ? bgmVerb : seVerb);
    }
    osc.start(tm); osc.stop(tm + dur + 0.05);
  } catch (e) {}
}
function synthNoise(o){
  if (!audioCtx || !noiseBuffer) return;
  try {
    var tm = o.time != null ? o.time : audioCtx.currentTime + (o.delay || 0);
    var dur = o.dur || 0.1, attack = o.attack != null ? o.attack : 0.003;
    var peak = Math.max(o.gain || 0.03, 0.0002);
    var src = audioCtx.createBufferSource();
    src.buffer = noiseBuffer; src.loop = true;
    src.playbackRate.value = o.rate || 1;
    var f = audioCtx.createBiquadFilter();
    f.type = o.filterType || "bandpass";
    f.frequency.setValueAtTime(o.freq || 1200, tm);
    if (o.freqEnd){
      f.frequency.exponentialRampToValueAtTime(Math.max(o.freqEnd, 20), tm + dur);
    }
    f.Q.value = o.q || 0.8;
    var g = audioCtx.createGain();
    g.gain.setValueAtTime(0.0001, tm);
    g.gain.exponentialRampToValueAtTime(peak, tm + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, tm + dur);
    src.connect(f); f.connect(g);
    g.connect(busDest(o.bus, o.raw));
    if (o.verb){
      var send = audioCtx.createGain(); send.gain.value = o.verb;
      g.connect(send); send.connect(o.bus === "bgm" ? bgmVerb : seVerb);
    }
    src.start(tm, Math.random() * 1.5); src.stop(tm + dur + 0.05);
  } catch (e) {}
}
/* 金属（鍵・錠前・ピアス）の非整数倍音 */
function synthMetal(freq, gain, delay, dur, bus){
  var partials = [1, 2.76, 5.4, 8.9], amps = [1, 0.55, 0.28, 0.12];
  for (var i = 0; i < partials.length; i++){
    synthTone({ bus: bus || "se", freq: freq * partials[i],
      dur: (dur || 0.35) * (1 - i * 0.16), type: "sine",
      gain: gain * amps[i], delay: delay || 0, verb: 0.25 });
  }
}
/* ピアノ風：基音＋倍音の減衰 */
function synthPiano(midi, gain, delay, dur, bus, time){
  var f = midiFreq(midi), d = dur || 2.4;
  synthTone({ bus: bus, time: time, delay: delay, freq: f, dur: d,
    type: "triangle", gain: gain, attack: 0.004,
    filterFreq: 2600, verb: bus === "bgm" ? 0.55 : 0.4 });
  synthTone({ bus: bus, time: time, delay: delay, freq: f * 2, dur: d * 0.55,
    type: "sine", gain: gain * 0.32, attack: 0.003, verb: 0.3 });
  synthTone({ bus: bus, time: time, delay: delay, freq: f * 3, dur: d * 0.3,
    type: "sine", gain: gain * 0.1, attack: 0.002 });
}
function synthBell(midi, gain, delay, dur){
  var f = midiFreq(midi);
  synthTone({ freq: f, dur: dur || 1.4, type: "sine", gain: gain,
    delay: delay, verb: 0.6 });
  synthTone({ freq: f * 2.76, dur: (dur || 1.4) * 0.5, type: "sine",
    gain: gain * 0.25, delay: delay, verb: 0.4 });
}
function synthThump(gain, delay, freq){
  synthTone({ freq: freq || 115, freqEnd: 44, dur: 0.22, type: "sine",
    gain: gain, delay: delay, attack: 0.004 });
  synthNoise({ dur: 0.07, gain: gain * 0.35, delay: delay,
    filterType: "lowpass", freq: 420 });
}
function synthClick(gain, delay, freq){
  synthNoise({ dur: 0.035, gain: gain, delay: delay,
    filterType: "highpass", freq: 2400, q: 0.6 });
  synthMetal(freq || 2900, gain * 0.5, delay, 0.09);
}
function synthJingle(gain, delay){
  var notes = [4200, 5300, 4700, 6100];
  for (var i = 0; i < notes.length; i++){
    synthMetal(notes[i], gain * (1 - i * 0.16), (delay || 0) + i * 0.055, 0.22);
  }
}

/* ---------- 効果音 ---------- */
var lastSfxAt = {};
function sfx(name, opts){
  if (soundSettings.muted) return;
  opts = opts || {};
  var nowMs = Date.now();
  var minGap = name === "dialogue" ? 80 : name === "select" ? 45 : 0;
  if (minGap && lastSfxAt[name] && nowMs - lastSfxAt[name] < minGap) return;
  lastSfxAt[name] = nowMs;
  if (!ensureAudio()) return;
  audioUnlocked = true;
  startBgm();
  var d = opts.delay || 0;
  try {
    switch (name){
      case "select": /* 隠し場所・ボタン選択：小さな木と金属の刻み */
        synthClick(0.05, d, 2600 + (opts.variant || 0) * 420);
        synthTone({ freq: 620 + (opts.variant || 0) * 90, freqEnd: 480,
          dur: 0.07, type: "triangle", gain: 0.035, delay: d });
        break;
      case "decide": /* 決定・開ける：錠前の刻み＋温かい二音 */
        synthClick(0.07, d, 2400);
        synthPiano(62, 0.09, d + 0.03, 0.9, "se");
        synthPiano(69, 0.07, d + 0.1, 1.1, "se");
        break;
      case "back":
        synthTone({ freq: 560, freqEnd: 380, dur: 0.11, type: "triangle",
          gain: 0.04, delay: d });
        break;
      case "dialogue": /* セリフ送り：紙をめくるような控えめな音 */
        synthNoise({ dur: 0.06, gain: 0.016, delay: d,
          filterType: "bandpass", freq: 1900, freqEnd: 1100, q: 0.7 });
        synthTone({ freq: 540, dur: 0.045, type: "sine", gain: 0.012, delay: d });
        break;
      case "feint": /* 選ぶふり：迫る衣擦れ＋鍵の気配 */
        synthNoise({ dur: 0.34, gain: 0.05, delay: d, attack: 0.09,
          filterType: "bandpass", freq: 650, freqEnd: 2400, q: 1.1 });
        synthThump(0.05, d + 0.3, 130);
        synthJingle(0.018, d + 0.34);
        break;
      case "ask": /* 質問：問いかける二音 */
        synthPiano(64, 0.075, d, 1.0, "se");
        synthPiano(69, 0.08, d + 0.16, 1.3, "se");
        break;
      case "provoke": /* 挑発：机を叩く＋意地の短い音 */
        synthThump(0.11, d, 150);
        synthThump(0.08, d + 0.13, 140);
        synthPiano(63, 0.07, d + 0.2, 0.7, "se");
        synthPiano(62, 0.075, d + 0.3, 0.9, "se");
        break;
      case "wait": /* 黙って待つ：歯車の刻みと静けさ */
        synthClick(0.028, d, 2100);
        synthClick(0.022, d + 0.42, 1750);
        synthClick(0.026, d + 0.84, 2100);
        synthNoise({ dur: 0.9, gain: 0.008, delay: d, attack: 0.3,
          filterType: "lowpass", freq: 700 });
        break;
      case "calloutHit": /* イカサマ指摘成功：斬線＋金属の衝突 */
        duckBgm(800);
        synthNoise({ dur: 0.22, gain: 0.09, delay: d, attack: 0.01,
          filterType: "highpass", freq: 900, freqEnd: 5200, q: 0.7 });
        synthMetal(1560, 0.09, d + 0.1, 0.7);
        synthPiano(74, 0.09, d + 0.12, 1.2, "se");
        synthPiano(69, 0.07, d + 0.2, 1.2, "se");
        break;
      case "calloutMiss": /* 空振り：歯車が滑って鈍く落ちる */
        synthNoise({ dur: 0.16, gain: 0.04, delay: d,
          filterType: "bandpass", freq: 1600, freqEnd: 500, q: 1.4 });
        synthTone({ freq: 330, freqEnd: 247, dur: 0.34, type: "triangle",
          gain: 0.055, delay: d + 0.08 });
        synthThump(0.05, d + 0.3, 100);
        break;
      case "moodShift": /* 気分変化：紫の波紋のような揺れ */
        synthTone({ freq: 392, freqEnd: 587, dur: 0.65, type: "sine",
          gain: 0.045, delay: d, attack: 0.16, verb: 0.7 });
        synthTone({ freq: 396, freqEnd: 554, dur: 0.65, type: "sine",
          gain: 0.035, delay: d, attack: 0.16, verb: 0.7 });
        synthBell(74, 0.03, d + 0.34, 1.2);
        break;
      case "keyFound": /* 鍵が現れる：金のきらめき */
        synthJingle(0.035, d);
        synthBell(86, 0.055, d + 0.05, 1.5);
        synthBell(81, 0.045, d + 0.18, 1.4);
        break;
      case "unlock": /* 鍵を差して回し、錠前が開く */
        duckBgm(1500);
        synthMetal(3400, 0.05, d + 0.12, 0.25);          /* 差し込む */
        synthClick(0.08, d + 0.34, 2600);                /* タンブラー */
        synthClick(0.09, d + 0.5, 3100);
        synthClick(0.07, d + 0.64, 2300);
        synthThump(0.13, d + 0.8, 105);                  /* 閂が外れる */
        synthMetal(1180, 0.1, d + 0.8, 0.9);
        synthJingle(0.03, d + 0.86);
        synthPiano(62, 0.085, d + 0.84, 1.8, "se");      /* 開いた和音 */
        synthPiano(66, 0.07, d + 0.94, 1.8, "se");
        synthPiano(69, 0.07, d + 1.04, 2.0, "se");
        synthBell(86, 0.04, d + 1.1, 1.8);
        break;
      case "empty": /* 空：中身のない木の音とため息のような空気 */
        synthTone({ freq: 210, freqEnd: 150, dur: 0.24, type: "triangle",
          gain: 0.07, delay: d, filterFreq: 700 });
        synthNoise({ dur: 0.4, gain: 0.025, delay: d + 0.05, attack: 0.08,
          filterType: "bandpass", freq: 900, freqEnd: 420, q: 0.8 });
        synthPiano(57, 0.05, d + 0.18, 1.1, "se");
        synthPiano(52, 0.045, d + 0.36, 1.3, "se");
        break;
      case "trap": /* 罠発動：ばねの跳ね＋不協和 */
        duckBgm(900);
        synthNoise({ dur: 0.09, gain: 0.12, delay: d,
          filterType: "highpass", freq: 1400 });
        synthTone({ freq: 320, freqEnd: 980, dur: 0.18, type: "square",
          gain: 0.028, delay: d, filterFreq: 2200 });
        synthMetal(880, 0.08, d + 0.05, 0.55);
        synthTone({ freq: 466, dur: 0.4, type: "sawtooth", gain: 0.035,
          delay: d + 0.06, filterFreq: 1500 });
        synthTone({ freq: 622, dur: 0.36, type: "sawtooth", gain: 0.03,
          delay: d + 0.06, filterFreq: 1500 });
        break;
      case "heartLost": /* ハート減少：鼓動が二つ落ちる */
        synthThump(0.16, d, 125);
        synthThump(0.11, d + 0.24, 105);
        synthTone({ freq: 523, freqEnd: 392, dur: 0.5, type: "sine",
          gain: 0.04, delay: d + 0.05, verb: 0.4 });
        break;
      case "heartHeal":
        synthBell(81, 0.05, d, 1.2);
        synthBell(86, 0.045, d + 0.14, 1.4);
        synthPiano(69, 0.06, d + 0.05, 1.4, "se");
        break;
      case "achievement": /* 実績達成：鍵の音＋小さなファンファーレ */
        synthJingle(0.028, d);
        synthPiano(74, 0.08, d + 0.05, 1.1, "se");
        synthPiano(78, 0.08, d + 0.17, 1.1, "se");
        synthPiano(81, 0.085, d + 0.29, 1.5, "se");
        synthBell(86, 0.04, d + 0.42, 1.5);
        break;
      case "honneNew": /* 本音新規獲得：オルゴールのような旋律 */
        synthClick(0.05, d, 3200);
        [74, 78, 81, 86, 81].forEach(function(m, i){
          synthBell(m, 0.055, d + 0.12 + i * 0.19, 1.7);
        });
        synthPiano(62, 0.05, d + 0.12, 2.2, "se");
        synthPiano(69, 0.045, d + 0.5, 2.2, "se");
        break;
      case "clear": /* クリア：温かい長調の上昇 */
        duckBgm(2200);
        [62, 66, 69, 74].forEach(function(m, i){
          synthPiano(m, 0.085, d + i * 0.17, 2.4, "se");
        });
        synthBell(86, 0.05, d + 0.68, 2.2);
        synthJingle(0.025, d + 0.72);
        synthPiano(50, 0.07, d, 2.8, "se");
        break;
      case "badEnd": /* バッドエンド：短調で沈み、歯車が止まる */
        duckBgm(2400);
        synthPiano(62, 0.08, d, 2.2, "se");
        synthPiano(58, 0.075, d + 0.42, 2.2, "se");
        synthPiano(53, 0.07, d + 0.84, 2.8, "se");
        synthClick(0.035, d + 0.2, 1900);
        synthClick(0.03, d + 0.72, 1600);
        synthClick(0.024, d + 1.38, 1300);
        break;
      default:
        synthTone({ freq: 660, dur: 0.07, type: "sine", gain: 0.04, delay: d });
    }
  } catch (e) {}
}

/* ---------- BGM：ダークで気だるいループ ----------
   Dm → B♭ → Gm → A（各2小節、8小節で1巡）。クリア後は長調寄り、
   バッドエンドは疎で暗く。進行の切り替えはコードの境目で行う。 */
var BGM_PROGRESSIONS = {
  minor: [
    { root: 38, tones: [62, 65, 69, 72] },
    { root: 34, tones: [58, 62, 65, 69] },
    { root: 31, tones: [55, 58, 62, 65] },
    { root: 33, tones: [57, 61, 64, 67] }
  ],
  clear: [
    { root: 38, tones: [62, 66, 69, 73] },
    { root: 35, tones: [59, 62, 66, 69] },
    { root: 31, tones: [55, 59, 62, 66] },
    { root: 33, tones: [57, 61, 64, 69] }
  ]
};
/* 疎なピアノ旋律。[和音の何番目か, オクターブ, 密度]
   密度0=常に / 1=通常 / 2=3段目・クリアで追加 */
var BGM_MELODY = {
  2: [3, 0, 1], 7: [2, 0, 0], 10: [1, 0, 1], 14: [2, 1, 2],
  20: [2, 0, 1], 25: [3, 0, 0], 30: [1, 0, 1],
  34: [2, 0, 0], 40: [1, 0, 1], 45: [3, 0, 1],
  52: [1, 0, 1], 55: [2, 0, 0], 60: [3, 0, 1], 62: [2, 0, 2]
};
var bgmTimer = null, bgmStep = 0, bgmNextTime = 0, bgmProgName = "minor";
function scheduleBgmStep(step, tm){
  var chordIdx = Math.floor(step / 16) % 4;
  var inChord = step % 16, inBar = step % 8;
  if (inChord === 0){
    bgmProgName = bgmMode === "clear" ? "clear" : "minor";
  }
  var chord = BGM_PROGRESSIONS[bgmProgName][chordIdx];
  var density = bgmMode === "bad" ? 0
    : (bgmMode === "stage3" || bgmMode === "clear") ? 2 : 1;
  var soft = bgmMode === "title" ? 0.85 : bgmMode === "bad" ? 0.8 : 1;
  /* パッド：ゴシックな持続音 */
  if (inChord === 0){
    for (var i = 0; i < 3; i++){
      [-5, 5].forEach(function(det){
        synthTone({ bus: "bgm", time: tm, freq: midiFreq(chord.tones[i] - 12),
          dur: 6.9, type: "sawtooth", gain: 0.015 * soft, attack: 1.6,
          hold: 3.4, detune: det, filterFreq: 720, verb: 0.35 });
      });
    }
    if (density >= 1 && (chordIdx === 0 || chordIdx === 2)){
      synthPiano(chord.tones[0], 0.045 * soft, 0, 2.6, "bgm", tm);
    }
  }
  /* ベース：短調の土台。裏拍で五度へ寄る */
  if (inChord === 0 || inChord === 8){
    var rootMidi = chord.root + (inChord === 8 ? 12 : 0);
    synthTone({ bus: "bgm", time: tm, freq: midiFreq(rootMidi), dur: 1.7,
      type: "triangle", gain: (inChord === 0 ? 0.15 : 0.08) * soft,
      attack: 0.012, filterFreq: 520 });
    synthTone({ bus: "bgm", time: tm, freq: midiFreq(chord.root), dur: 1.7,
      type: "sine", gain: 0.07 * soft, attack: 0.012 });
  }
  if ((inChord === 7 || inChord === 14) && bgmMode !== "bad"){
    synthTone({ bus: "bgm", time: tm, freq: midiFreq(chord.root + 19),
      dur: 0.55, type: "triangle", gain: 0.055 * soft,
      attack: 0.01, filterFreq: 640 });
  }
  /* ピアノ旋律 */
  var mel = BGM_MELODY[step];
  if (mel && mel[2] <= density){
    var vel = (0.9 + ((step * 37) % 10) / 55) * soft;
    synthPiano(chord.tones[mel[0]] + mel[1] * 12, 0.115 * vel, 0, 2.7, "bgm", tm);
    if (bgmMode === "stage3"){
      /* 3段目は残響のように小さく反復して緊張を足す */
      synthPiano(chord.tones[mel[0]] + mel[1] * 12, 0.035 * vel, 0,
        1.6, "bgm", tm + BGM_MODES.stage3.step * 0.5);
    }
  }
  /* 歯車の刻み：拍ごとに小さく、3段目は裏拍も */
  var tick = inBar % 2 === 0 &&
    (bgmMode !== "bad" || inBar === 0);
  var tickExtra = bgmMode === "stage3" && (inBar === 3 || inBar === 7);
  if (tick || tickExtra){
    var accent = inBar === 0;
    synthNoise({ bus: "bgm", raw: true, time: tm, dur: 0.03,
      gain: (accent ? 0.014 : 0.009) * soft,
      filterType: "highpass", freq: 2600, q: 0.6 });
    synthTone({ bus: "bgm", raw: true, time: tm,
      freq: step % 4 === 0 ? 2450 : 1950, dur: 0.05, type: "sine",
      gain: (accent ? 0.006 : 0.004) * soft });
  }
}
function bgmSchedulerTick(){
  if (!audioCtx) return;
  if (bgmNextTime < audioCtx.currentTime - 0.25){
    bgmNextTime = audioCtx.currentTime + 0.06; /* 遅れを取り戻すときの連打防止 */
  }
  while (bgmNextTime < audioCtx.currentTime + 0.14){
    scheduleBgmStep(bgmStep, bgmNextTime);
    bgmStep = (bgmStep + 1) % 64;
    bgmNextTime += BGM_MODES[bgmMode].step;
  }
}
function startBgm(){
  if (!audioCtx || bgmTimer || soundSettings.muted) return;
  bgmStep = 0;
  bgmNextTime = audioCtx.currentTime + 0.08;
  bgmSchedulerTick();
  bgmTimer = setInterval(bgmSchedulerTick, 42);
}

/* ---------- 音量・ミュートのUI ---------- */
function updateSoundSettingsUI(){
  var bgm = $("bgmVol"), se = $("seVol");
  if (bgm) bgm.value = String(soundSettings.bgm);
  if (se) se.value = String(soundSettings.se);
  if ($("bgmVolVal")) $("bgmVolVal").textContent = soundSettings.bgm + "%";
  if ($("seVolVal")) $("seVolVal").textContent = soundSettings.se + "%";
  var mb = $("muteBtn");
  if (mb){
    mb.textContent = soundSettings.muted ? "ON" : "OFF";
    mb.classList.toggle("active", soundSettings.muted);
    mb.setAttribute("aria-pressed", soundSettings.muted ? "true" : "false");
  }
  var sb = $("soundBtn");
  if (sb){
    sb.textContent = t(soundOn ? "soundOn" : "soundOff");
    sb.setAttribute("aria-pressed", soundOn ? "true" : "false");
  }
}
function setMuted(muted){
  soundSettings.muted = !!muted;
  soundOn = !soundSettings.muted;
  saveSoundSettings();
  updateSoundSettingsUI();
  if (soundSettings.muted){
    applyAudioGains(0.04);
  } else {
    unlockAudio();
    applyAudioGains(0.12);
    sfx("decide");
  }
}
$("soundBtn").addEventListener("click", function(){
  setMuted(!soundSettings.muted);
});
$("muteBtn").addEventListener("click", function(){
  setMuted(!soundSettings.muted);
});
$("bgmVol").addEventListener("input", function(){
  soundSettings.bgm = clampVolume(Number(this.value), soundSettings.bgm);
  saveSoundSettings();
  updateSoundSettingsUI();
  if (!soundSettings.muted){ unlockAudio(); applyAudioGains(0.05); }
});
$("seVol").addEventListener("input", function(){
  soundSettings.se = clampVolume(Number(this.value), soundSettings.se);
  saveSoundSettings();
  updateSoundSettingsUI();
  if (!soundSettings.muted){ unlockAudio(); applyAudioGains(0.03); }
});
$("seVol").addEventListener("change", function(){
  sfx("select"); /* 離したときに試聴 */
});

/* ================= ポーズと表情 =================
   メイン画像そのものが表情コマで切り替わる（気分の様子も表情で伝える）。
   鍵を当てたら場所ごとの開示画像を優先し、次のラウンドまで表情で上書きしない。
   空・罠は笑いの表情コマと台詞で見せる。
   目の歯車と鍵穴はイラストのモチーフだけで、判断材料にはしない。 */
var currentExpression = "normal";
var revealPose = null;
function swapPoseImage(src){
  setAssetImage(poseImg, src);
  poseImg.classList.remove("fade-in");
  void poseImg.offsetWidth;
  poseImg.classList.add("fade-in");
}
function setExpression(name){
  currentExpression = EXPR_IMAGES[name] ? name : "normal";
  if (revealPose) return;
  poseImg.classList.remove("reveal-pose", "hair-pose");
  swapPoseImage(EXPR_IMAGES[currentExpression]);
}
function setRevealPose(name){
  revealPose = REVEAL_IMAGES[name] ? name : null;
  if (!revealPose) return;
  poseImg.classList.add("reveal-pose");
  poseImg.classList.toggle("hair-pose", name === "hair");
  swapPoseImage(REVEAL_IMAGES[revealPose]);
}
function clearRevealPose(){
  revealPose = null;
  poseImg.classList.remove("reveal-pose", "hair-pose");
  swapPoseImage(EXPR_IMAGES[currentExpression]);
}
function moodExpression(){
  /* 選択中の基本姿勢は両手を握ったままの3種だけ。
     油断=半開きで緩い／警戒=身を乗り出して観察／甘え=柔らかく近い。
     頬杖と髪を触るポーズは手が動くので、基本姿勢には使わない
     （誤った手がかりにならないため、一時的な演技でのみ見せる） */
  return mood === "careless" ? "sleepy" : mood === "guarded" ? "lean" : "shy";
}
/* ================= 演技レイヤー =================
   表情コマの切り替えに、距離（act-close/away）・傾き・赤面の段階を
   重ねて、感情の遷移を段階で見せる。演技は必ず基本姿勢へ戻す。 */
var ACT_CLASSES = ["act-close", "act-away", "act-recoil", "act-sink",
  "act-rise", "act-tilt-l", "act-tilt-r", "act-sigh", "act-tap"];
var actToken = 0, actTimer = null;
var calloutHitStreak = 0, keyStreak = 0, sameSpotSpecialShown = false;
function setActing(cls, blush){
  ACT_CLASSES.forEach(function(c){ stageBox.classList.remove(c); });
  if (cls) cls.split(" ").forEach(function(c){
    if (c) stageBox.classList.add(c);
  });
  stageBox.classList.toggle("blush-1", blush === 1);
  stageBox.classList.toggle("blush-2", blush === 2);
}
function clearActing(){
  actToken++;
  if (actTimer){ clearTimeout(actTimer); actTimer = null; }
  setActing(null, 0);
}
/* 一時的な演技：ms後に基本姿勢（気分の表情）へ戻す。
   待機中の仕草に使う。操作が入ったら呼び出し側で clearActing する */
function actPose(name, ms, cls, blush){
  if (revealPose) return;
  var token = ++actToken;
  if (actTimer) clearTimeout(actTimer);
  setExpression(name);
  setActing(cls, blush);
  actTimer = setTimeout(function(){
    if (token !== actToken || revealPose) return;
    setActing(null, 0);
    setExpression(moodExpression());
  }, reduceMotion ? Math.min(ms, 400) : ms);
}
/* 台詞なしの感情ビート。クリックで短縮できる */
async function actBeat(name, ms, cls, blush){
  clearActing();
  setExpression(name);
  setActing(cls, blush);
  await skippableWait(ms);
}

/* ================= 設定（文字速度・演出軽減） ================= */
var textSpeed = "fast";
var reduceMotion = REDUCED_MOTION;
if (reduceMotion) document.body.classList.add("reduce-motion");
function charDelay(ch){
  var base = textSpeed === "instant" ? 0 : textSpeed === "fast" ? 13 :
             textSpeed === "slow" ? 46 : 26;
  if (!base) return 0;
  if (ch === "。" || ch === "？" || ch === "！" || ch === "?" || ch === "!") return base * 8;
  if (ch === "、" || ch === "…") return base * 5;
  if (ch === ",") return base * 3.5;
  if (ch === ".") return base * 2.3;
  if (ch === "\n") return base * 4;
  return base;
}
function renderSettings(){
  $("settingsBtn").textContent = t("settingsBtn");
  $("settingsPop").setAttribute("aria-label", t("settingsAria"));
  $("textSpeedLabel").textContent = t("textSpeedLabel");
  $("motionLabel").textContent = t("motionLabel");
  $("soundLabel").textContent = t("soundLabel");
  $("bgmLabel").textContent = t("bgmLabel");
  $("seLabel").textContent = t("seLabel");
  $("muteLabel").textContent = t("muteLabel");
  $("bgmVol").setAttribute("aria-label", t("bgmLabel"));
  $("seVol").setAttribute("aria-label", t("seLabel"));
  updateSoundSettingsUI();
  document.querySelectorAll("#textSpeedSeg button").forEach(function(b){
    b.textContent = t("speedNames")[b.getAttribute("data-speed")];
    b.classList.toggle("active", b.getAttribute("data-speed") === textSpeed);
  });
  if (typeof renderExtraSettings === "function") renderExtraSettings();
  var mb = $("motionBtn");
  mb.textContent = reduceMotion ? "ON" : "OFF";
  mb.classList.toggle("active", reduceMotion);
  mb.setAttribute("aria-pressed", reduceMotion ? "true" : "false");
}
$("settingsBtn").addEventListener("click", function(e){
  e.stopPropagation();
  var pop = $("settingsPop");
  var open = pop.classList.toggle("show");
  this.setAttribute("aria-expanded", open ? "true" : "false");
  sfx(open ? "select" : "back");
});
$("settingsPop").addEventListener("click", function(e){ e.stopPropagation(); });
document.addEventListener("click", function(){
  $("settingsPop").classList.remove("show");
  $("settingsBtn").setAttribute("aria-expanded", "false");
});
document.querySelectorAll("#textSpeedSeg button").forEach(function(b){
  b.addEventListener("click", function(){
    textSpeed = b.getAttribute("data-speed");
    if (typeof saveExtraSettings === "function") saveExtraSettings();
    renderSettings();
    sfx("select");
  });
});
$("motionBtn").addEventListener("click", function(){
  reduceMotion = !reduceMotion;
  document.body.classList.toggle("reduce-motion", reduceMotion);
  if (typeof saveExtraSettings === "function") saveExtraSettings();
  renderSettings();
  sfx("select");
});

/* ================= 存在感：瞬き・視線・退屈 =================
   視線は手がかりそのもの。文章の前に実際にその場所を見る。
   待機中の視線は手がかりと紛らわしいので手には向けず、瞬きと
   小さな首の傾きだけにする。 */
var glanceToken = 0;
function glance(spot, ms, isClue){
  ms = ms || 650;
  if (reduceMotion || revealPose || !started){
    return new Promise(function(r){ setTimeout(r, Math.min(ms, 90)); });
  }
  var token = ++glanceToken;
  /* 視線の手がかりは横軸。待機・感情の縦の揺れとは混ぜない */
  setActing(null, 0);
  stageBox.classList.remove("glance-left", "glance-right", "glance-hair", "idle-tilt");
  stageBox.classList.add(spot === 0 ? "glance-left" : spot === 1 ? "glance-right" : "glance-hair");
  /* 髪への視線は「前髪を気にする」仕草で。ただし手がかりの時だけ。
     ホバーや選択（プレイヤー起因）では髪を触らせない＝誤ヒント防止 */
  setAssetImage(poseImg, spot === 0 ? PRESENCE_IMAGES.glanceLeft
    : spot === 2 && isClue ? EXPR_IMAGES.shyhair
    : PRESENCE_IMAGES.glanceRight);
  return new Promise(function(resolve){
    setTimeout(function(){
      if (token === glanceToken){
        stageBox.classList.remove("glance-left", "glance-right", "glance-hair");
        if (!revealPose) setAssetImage(poseImg, EXPR_IMAGES[currentExpression]);
      }
      resolve();
    }, ms);
  });
}
/* 黙って待つの視線先を光らせる。台詞が出ている間も残し、
   「どこを見たか」を目と文で結びつけられるようにする。
   警戒の日は薔薇色に瞬く芝居がかった光（気分だけの合図で、
   中身や正解の場所は指さない） */
var gazeSpotTimer = null;
function showGazeSpot(spot, guarded){
  for (var j = 0; j < 3; j++){
    var other = $("spot" + j);
    if (other) other.classList.remove("gaze-lit", "gaze-guarded");
  }
  if (gazeSpotTimer){ clearTimeout(gazeSpotTimer); gazeSpotTimer = null; }
  var el = $("spot" + spot);
  if (!el) return;
  /* 同じ場所を続けて見た時もアニメーションを頭から再生する */
  void el.offsetWidth;
  el.classList.add("gaze-lit");
  if (guarded) el.classList.add("gaze-guarded");
  gazeSpotTimer = setTimeout(function(){
    el.classList.remove("gaze-lit", "gaze-guarded");
    gazeSpotTimer = null;
  }, 2950);
}
function freezeBeat(ms){
  if (reduceMotion) return new Promise(function(r){ setTimeout(r, 60); });
  stageBox.classList.add("freeze");
  return new Promise(function(resolve){
    setTimeout(function(){ stageBox.classList.remove("freeze"); resolve(); }, ms);
  });
}
function skippableWait(ms){
  return new Promise(function(resolve){
    var done = false;
    function finish(){
      if (done) return;
      done = true;
      dialogueBox.removeEventListener("pointerdown", finish);
      stageBox.removeEventListener("pointerdown", finish);
      resolve();
    }
    dialogueBox.addEventListener("pointerdown", finish);
    stageBox.addEventListener("pointerdown", finish);
    setTimeout(finish, reduceMotion ? Math.min(ms, 120) : ms);
  });
}
var lastInteractAt = Date.now();
var boredAt = 0;
var nextIdleGestureAt = Date.now() + 8000;
["pointerdown", "keydown", "touchstart"].forEach(function(ev){
  document.addEventListener(ev, function(){
    lastInteractAt = Date.now();
    /* 操作が入ったら待機の仕草はすぐ畳んで、基本姿勢に戻す。
       頬杖や髪を触る姿のまま開けさせない（誤ヒント防止） */
    if (actTimer && !busy && !resolved){
      clearActing();
      setExpression(moodExpression());
    }
  }, { passive: true });
});
function scheduleBlink(){
  /* 瞬きのリズムも気分で変わる：油断=ゆったり長く閉じる／
     警戒=短く鋭い／甘え=ときどき二度瞬き */
  var base = mood === "careless" ? 3600 : mood === "guarded" ? 1800 : 2600;
  setTimeout(function(){
    scheduleBlink();
    if (reduceMotion || document.hidden || !started || revealPose) return;
    if (currentExpression !== "normal" && currentExpression !== "sleepy") return;
    if (stageBox.classList.contains("freeze")) return;
    var back = EXPR_IMAGES[currentExpression];
    var closedMs = mood === "careless" ? 230 : mood === "guarded" ? 110 : 150;
    setAssetImage(poseImg, PRESENCE_IMAGES.blink);
    setTimeout(function(){
      if (revealPose || poseImg.dataset.assetPath !== PRESENCE_IMAGES.blink) return;
      setAssetImage(poseImg, back);
      if (mood !== "guarded" && Math.random() < 0.18){
        setTimeout(function(){
          if (revealPose || currentExpression !== "normal" &&
              currentExpression !== "sleepy") return;
          setAssetImage(poseImg, PRESENCE_IMAGES.blink);
          setTimeout(function(){
            if (!revealPose && poseImg.dataset.assetPath === PRESENCE_IMAGES.blink){
              setAssetImage(poseImg, EXPR_IMAGES[currentExpression]);
            }
          }, closedMs);
        }, 190);
      }
    }, closedMs);
  }, base + Math.random() * 3400);
}
setInterval(function(){
  if (!started || busy || resolved || typing || waitResolver || openingActive) return;
  if (actTimer) return; /* 仕草の最中は重ねない */
  var idleMs = Date.now() - lastInteractAt;
  if (idleMs > 26000 && Date.now() - boredAt > 30000){
    /* 長時間待機：退屈そうに話しかける。段で温度が変わる */
    boredAt = Date.now();
    lastInteractAt = Date.now();
    nextIdleGestureAt = Date.now() + 9000 + Math.random() * 8000;
    var rel = stage();
    var lines = D.relBoredLines[rel];
    var idx = pickBagIndex("relBored." + rel, lines.length);
    var boredExpr = rel === 0 ? "cheek" : rel === 1 ? "lean" : "shyhair";
    var generated = Math.random() < 0.5 ? generateLine("idle") : null;
    speak(function(){ return generated ? generated() : D.relBoredLines[rel][idx]; },
      { expr: boredExpr, blush: rel >= 2 ? 1 : 0 }).then(function(){
        if (!busy && !resolved) setExpression(moodExpression());
        setActing(null, 0);
      });
  } else if (!reduceMotion && idleMs > 7000 && Date.now() >= nextIdleGestureAt){
    /* 待機の仕草。間隔は毎回ばらつかせ、縦軸と距離だけを使う。
       頬杖・髪を触る・覗き込むポーズは長く放置した時だけ出し、
       操作が入れば即座に基本姿勢へ戻る。手がかりではない */
    nextIdleGestureAt = Date.now() + 7000 + Math.random() * 9000;
    var rel2 = stage();
    var pool = ["sink", "tap", "sigh", "tilt"];
    if (idleMs > 15000){
      if (mood === "careless" || rel2 === 0) pool.push("cheek", "cheek");
      if (mood === "guarded" || rel2 === 1) pool.push("peek");
      if (mood === "clingy" || rel2 >= 2) pool.push("shyhair", "peek");
    }
    var gesture = pool[Math.floor(Math.random() * pool.length)];
    if (gesture === "cheek") actPose("cheek", 2600, "act-sink");
    else if (gesture === "shyhair") actPose("shyhair", 2400, null, 1);
    else if (gesture === "peek") actPose("lean", 2000, "act-close");
    else if (gesture === "tap") actPose(currentExpression, 1100, "act-tap");
    else if (gesture === "sigh") actPose(currentExpression, 1600, "act-sink act-sigh");
    else if (gesture === "tilt"){
      actPose(currentExpression, 1500,
        Math.random() < 0.5 ? "act-tilt-l" : "act-tilt-r");
    } else actPose(currentExpression, 1400, "act-sink");
  }
}, 1000);

/* ================= 台詞表示 =================
   1回の表示は2〜3行を目安に、長い台詞は文ごとに区切って
   ページ送りする。地の文と台詞と解説を一度に積まない。 */
var typing = false, typeTimer = null, fullText = "", waitResolver = null;
var currentDialogueFn = null;
var dialoguePages = [], dialoguePageIndex = 0;
var dialogueOpts = null, dialogueResolve = null;
function renderDialogue(){ return currentDialogueFn ? currentDialogueFn() : ""; }
function splitDialoguePages(text){
  var limit = lang === "ja" ? 76 : 150;
  var lines = text.split("\n").filter(function(l){ return l.trim(); });
  if (text.length <= limit && lines.length <= 2) return [text];
  var units = [];
  lines.forEach(function(line, li){
    var parts = line.match(/[^。！？.!?]+[。！？.!?]*\s*/g) || [line];
    parts.forEach(function(part, pi){
      var t = part.trim();
      if (!t) return;
      units.push({ text: t, br: li > 0 && pi === 0 });
    });
  });
  var pages = [], page = "";
  function pushPage(){ if (page) pages.push(page); page = ""; }
  units.forEach(function(u){
    var t = u.text;
    while (t.length > limit){
      var cut = t.lastIndexOf(lang === "ja" ? "、" : " ", limit);
      if (cut < limit * 0.5) cut = limit;
      var head = t.slice(0, cut + (lang === "ja" ? 1 : 0)).trim();
      if (page) pushPage();
      pages.push(head);
      t = t.slice(cut + 1).trim();
    }
    if (!t) return;
    var sep = !page ? "" : u.br ? "\n" : lang === "ja" ? "" : " ";
    if (page && page.length + sep.length + t.length > limit){
      pushPage();
      page = t;
    } else {
      page += sep + t;
    }
  });
  pushPage();
  if (pages.length > 1){
    var lastPage = pages[pages.length - 1];
    var prevPage = pages[pages.length - 2];
    if (lastPage.length < limit * 0.35 &&
        prevPage.length + lastPage.length <= limit * 1.3){
      pages.splice(pages.length - 2, 2,
        prevPage + (lang === "ja" ? "" : " ") + lastPage);
    }
  }
  return pages.length ? pages : [text];
}
function finishTyping(){
  if (!typing) return;
  if (typeTimer){ clearTimeout(typeTimer); typeTimer = null; }
  typing = false;
  dialogueText.textContent = fullText;
  afterDialoguePage();
}
var autoAdvanceTimer = null;
function clearAutoAdvance(){
  if (autoAdvanceTimer){ clearTimeout(autoAdvanceTimer); autoAdvanceTimer = null; }
}
function afterDialoguePage(){
  dialogueText.scrollTop = 0;
  var opts = dialogueOpts || {};
  var last = dialoguePageIndex >= dialoguePages.length - 1;
  if (opts.waitClick){
    nextHint.textContent = last ? t("nextHint")
      : t("nextHint") + " " + (dialoguePageIndex + 1) + "/" + dialoguePages.length;
    nextHint.classList.remove("typing-hint");
    nextHint.style.visibility = "visible";
    waitResolver = function(){
      nextHint.style.visibility = "hidden";
      if (!last){
        dialoguePageIndex++;
        showDialoguePage();
      } else {
        var r = dialogueResolve; dialogueResolve = null;
        if (r) r();
      }
    };
    /* 読む間だけ置いて自動で進む。タップで早送りもできる */
    var autoMs = opts.autoMs == null ? 1500 : opts.autoMs;
    if (!last && autoMs > 0)
      autoMs = Math.max(autoMs,
        Math.min(4200, 1400 + fullText.length * (lang === "ja" ? 42 : 16)));
    if (autoMs > 0) autoAdvanceTimer = setTimeout(advanceDialogue, autoMs);
  } else {
    nextHint.style.visibility = "hidden";
    var r2 = dialogueResolve; dialogueResolve = null;
    if (r2) r2();
  }
}
function showDialoguePage(){
  var text = dialoguePages[dialoguePageIndex] || "";
  fullText = text;
  dialogueText.textContent = "";
  dialogueText.scrollTop = 0;
  if (textSpeed === "instant"){
    dialogueText.textContent = text;
    typing = false;
    afterDialoguePage();
    return;
  }
  typing = true;
  nextHint.textContent = t("typingHint");
  nextHint.classList.add("typing-hint");
  nextHint.style.visibility = "visible";
  var i = 0;
  (function step(){
    if (!typing) return;
    i++;
    dialogueText.textContent = text.slice(0, i);
    if (i >= text.length){
      typing = false;
      afterDialoguePage();
      return;
    }
    typeTimer = setTimeout(step, charDelay(text[i - 1]));
  })();
}
function speak(textOrFn, opts){
  opts = opts || {};
  clearAutoAdvance();
  /* 台詞が始まったら、待機演技の「基本姿勢へ戻す」予約は取り消す */
  actToken++;
  if (actTimer){ clearTimeout(actTimer); actTimer = null; }
  setActing(opts.actCls || null, opts.blush || 0);
  currentDialogueFn = typeof textOrFn === "function"
    ? textOrFn : function(){ return textOrFn; };
  dialogueOpts = opts;
  return new Promise(function(resolve){
    dialogueResolve = resolve;
    setExpression(opts.expr || "normal");
    dialoguePages = opts.waitClick
      ? splitDialoguePages(renderDialogue()) : [renderDialogue()];
    dialoguePageIndex = 0;
    showDialoguePage();
  });
}
function refreshDialogue(){
  if (!currentDialogueFn) return;
  var wasTyping = typing;
  if (typeTimer){ clearTimeout(typeTimer); typeTimer = null; }
  typing = false;
  dialoguePages = dialogueOpts && dialogueOpts.waitClick
    ? splitDialoguePages(renderDialogue()) : [renderDialogue()];
  dialoguePageIndex = Math.min(dialoguePageIndex, dialoguePages.length - 1);
  fullText = dialoguePages[dialoguePageIndex] || "";
  dialogueText.textContent = fullText;
  dialogueText.scrollTop = 0;
  if (wasTyping) afterDialoguePage();
  else if (waitResolver){
    var last = dialoguePageIndex >= dialoguePages.length - 1;
    nextHint.textContent = last ? t("nextHint")
      : t("nextHint") + " " + (dialoguePageIndex + 1) + "/" + dialoguePages.length;
    nextHint.classList.remove("typing-hint");
    nextHint.style.visibility = "visible";
  }
}
function advanceDialogue(fromUser){
  clearAutoAdvance();
  if (typing){
    if (fromUser) sfx("dialogue");
    finishTyping(); return;
  }
  if (waitResolver){
    if (fromUser) sfx("dialogue");
    var r = waitResolver; waitResolver = null; r();
  }
}
dialogueBox.addEventListener("click", function(){ advanceDialogue(true); });
document.addEventListener("keydown", function(e){
  if ((e.code === "Space" || e.code === "Enter") && (started || openingActive)){
    if (document.activeElement && document.activeElement.tagName === "BUTTON") return;
    e.preventDefault();
    if (openingActive) advanceOpening();
    else if (e.code === "Enter" && !typing && !waitResolver && !busy &&
             !resolved && !choicePending && selected >= 0 && !openBtn.disabled){
      openBtn.click(); /* 台詞待ちでないEnterは、選んだ場所を開ける */
    }
    else advanceDialogue(true);
    return;
  }
  /* キーボード操作：1/2/3で場所、F選ぶふり A質問 P挑発 W待つ C指摘 */
  if (!started || busy || resolved || choicePending || openingActive) return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  var spotKeys = { Digit1: 0, Digit2: 1, Digit3: 2 };
  if (e.code in spotKeys){ selectSpot(spotKeys[e.code]); return; }
  var actionBtns = { KeyF: feintBtn, KeyA: askBtn, KeyP: provokeBtn,
                     KeyW: waitBtn, KeyC: calloutBtn };
  var btn = actionBtns[e.code];
  if (btn && !btn.disabled && !btn.classList.contains("hidden")) btn.click();
});
function wait(ms){ return new Promise(function(r){ setTimeout(r, ms); }); }
function scrollToStage(){ /* 対面レイアウトでは顔が常に見えるのでスクロールしない */ }

/* ================= オープニング =================
   タイトルでスタートを押した直後、本編の前に挟む短い導入。
   右上のスキップでいつでも本編へ飛べる。タップ／クリックで
   台詞送り（表示中なら全文表示）。表情はメイン画像のコマ
   （EXPR_IMAGES の静的な参照）で切り替える。
   エンド画面からの再戦では出さず、そのまま本編に入る。 */
function openingLine(){
  return D.openingLines[Math.min(openingIndex, D.openingLines.length - 1)];
}
function renderOpeningHint(){
  var last = openingIndex >= D.openingLines.length - 1;
  $("openingNextHint").textContent = t(last ? "openingBegin" : "nextHint");
  $("openingProgress").textContent = (openingIndex + 1) + " / " + D.openingLines.length;
}
function completeOpeningLine(){
  if (openingTimer){ clearTimeout(openingTimer); openingTimer = null; }
  openingTyping = false;
  $("openingText").textContent = openingLine().text;
  $("openingNextHint").classList.remove("typing-hint");
  renderOpeningHint();
  $("openingNextHint").style.visibility = "visible";
}
function showOpeningLine(){
  var line = openingLine();
  var img = $("openingImg");
  /* 出会いは頬杖で気だるく、本音の話では前髪を触って照れ隠し */
  var openingExpr = line.expr === "sleepy" ? "cheek"
    : line.expr === "shy" ? "shyhair" : line.expr;
  var src = EXPR_IMAGES[openingExpr] || EXPR_IMAGES.normal;
  if (img.dataset.assetPath !== src){
    setAssetImage(img, src);
    img.classList.remove("fade-in");
    void img.offsetWidth;
    img.classList.add("fade-in");
  }
  renderOpeningHint();
  if (textSpeed !== "instant"){
    $("openingNextHint").textContent = t("typingHint");
    $("openingNextHint").classList.add("typing-hint");
  }
  $("openingNextHint").style.visibility = "visible";
  var text = line.text;
  $("openingText").textContent = "";
  if (textSpeed === "instant"){ completeOpeningLine(); return; }
  openingTyping = true;
  var i = 0;
  function step(){
    if (!openingActive || !openingTyping) return;
    i++;
    $("openingText").textContent = text.slice(0, i);
    if (i >= text.length){ completeOpeningLine(); return; }
    openingTimer = setTimeout(step, charDelay(text[i - 1]));
  }
  step();
}
function advanceOpening(){
  if (!openingActive) return;
  if (openingTyping){ sfx("dialogue"); completeOpeningLine(); return; }
  if (openingIndex < D.openingLines.length - 1){
    openingIndex++;
    sfx("dialogue");
    showOpeningLine();
  } else {
    sfx("decide");
    finishOpening();
  }
}
function startOpening(){
  document.body.classList.remove("game-mode");
  document.body.classList.add("opening-mode");
  openingActive = true;
  openingIndex = 0;
  started = false;
  setTitleHud(true);
  $("collectionScreen").classList.remove("show");
  $("recordsScreen").classList.remove("show");
  $("titleScreen").style.display = "none";
  $("gameScreen").style.display = "none";
  var screen = $("openingScreen");
  screen.classList.remove("show");
  void screen.offsetWidth;
  screen.classList.add("show");
  window.scrollTo({ top: 0, behavior: SCROLL_BEHAVIOR });
  showOpeningLine();
}
function finishOpening(){
  if (!openingActive) return;
  openingActive = false;
  if (openingTimer){ clearTimeout(openingTimer); openingTimer = null; }
  openingTyping = false;
  $("openingScreen").classList.remove("show");
  document.body.classList.remove("opening-mode");
  document.body.classList.add("game-mode");
  setTitleHud(false);
  $("gameScreen").style.display = "block";
  started = true;
  setBgmMode(stage() >= 2 ? "stage3" : "game");
  recordPlayStart();
  nextRound();
}
$("openingScreen").addEventListener("click", advanceOpening);
$("skipBtn").addEventListener("click", function(e){
  e.stopPropagation();
  sfx("decide");
  finishOpening();
});

/* ================= 隠し場所 ================= */
function buildSpots(){
  spotsEl.innerHTML = "";
  for (var i = 0; i < 3; i++){
    (function(i){
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "spot-btn";
      btn.id = "spot" + i;
      btn.setAttribute("aria-label", t("spotAria")(D.spotNames[i]));
      btn.innerHTML =
        '<span class="spot-gaze"></span>' +
        '<span class="spot-ring"></span>' +
        '<span class="spot-eye" aria-hidden="true"><svg viewBox="0 0 48 48">' +
        '<path fill="none" stroke="currentColor" stroke-width="3.6" stroke-linejoin="round" ' +
        'd="M4 24C10 13 17 8 24 8s14 5 20 16c-6 11-13 16-20 16S10 35 4 24Z"/>' +
        '<circle cx="24" cy="24" r="7.5" fill="none" stroke="currentColor" stroke-width="3.6"/>' +
        '<circle cx="24" cy="24" r="3" fill="currentColor"/></svg></span>' +
        '<span class="spot-label">' + D.spotLabels[i] + '</span>' +
        '<span class="spot-result" id="spotResult' + i + '"></span>';
      btn.addEventListener("click", function(){ selectSpot(i); });
      btn.addEventListener("mouseenter", function(){
        if (started && !busy && !resolved) glance(i, 620);
      });
      btn.addEventListener("focus", function(){
        if (started && !busy && !resolved) glance(i, 620);
      });
      spotsEl.appendChild(btn);
    })(i);
  }
}
function selectSpot(i){
  if (busy || resolved || !started || choicePending || calloutPicking) return;
  if (selected !== i && typeof memoryOnSelectSpot === "function") memoryOnSelectSpot(i);
  selected = i;
  sfx("select", { variant: i });
  glance(i, 620);
  for (var j = 0; j < 3; j++){
    $("spot" + j).classList.toggle("selected", j === i);
  }
  updateButtons();
  var spot = i, usedFeint = feintUsed, leftNow = actionsLeft, usedNow = actionsUsed();
  setPhase(function(){ return t("phaseSelected")(D.spotNames[spot], usedFeint, leftNow, usedNow); });
}
var actTipData = {};
function updateButtons(){
  var canAct = started && !busy && !resolved && actionsLeft > 0 && !choicePending && !calloutPicking;
  /* ボタンには名前＋アイコンだけ。押せない理由だけ短く常時表示し、
     説明は「？」のツールチップへ回す（段階的開示） */
  var showReason = started && !busy && !resolved && !choicePending;
  feintBtn.disabled = !canAct || selected < 0 || feintUsed;
  $("feintName").textContent = t("feintNameNone");
  $("feintDesc").textContent = !showReason ? ""
    : feintUsed ? t("feintDescUsed")
    : selected < 0 ? t("feintDescNone")
    : actionsLeft <= 0 ? t("noActionsReason") : "";
  askBtn.disabled = !canAct || selected < 0;
  $("askName").textContent = t("askNameNone");
  $("askDesc").textContent = !showReason ? ""
    : selected < 0 ? t("askDescNone")
    : actionsLeft <= 0 ? t("noActionsReason") : "";
  provokeBtn.disabled = !canAct;
  waitBtn.disabled = !canAct;
  $("provokeDesc").textContent =
    showReason && actionsLeft <= 0 ? t("noActionsReason") : "";
  $("waitDesc").textContent =
    showReason && actionsLeft <= 0 ? t("noActionsReason") : "";
  var cState = calloutState();
  /* 指摘ボタンは最初から同じ場所に出し続ける（後から現れて
     他のボタンがずれることがない）。使えない間は理由を表示 */
  calloutBtn.classList.remove("hidden");
  $("actions").classList.add("callout-unlocked");
  calloutBtn.disabled = (!canAct || cState !== "ready") && !calloutPicking;
  calloutBtn.classList.toggle("ready", canAct && cState === "ready" && !calloutPicking);
  $("calloutName").textContent = calloutPicking && typeof storyText === "function"
    ? storyText("calloutPicking") : t("calloutName");
  $("calloutDesc").textContent = !showReason ? ""
    : cState === "locked"
    ? t(gameMode === "story" ? "calloutDescLockedStory" : "calloutDescLockedQuick")
    : cState === "used" ? t("calloutDescUsed")
    : cState === "needClue" ? (actionClueCount() >= 2 ? t("calloutDescNeedSuspect") : t("calloutDescNeedClue"))
    : actionsLeft <= 0 ? t("calloutDescNoActions") : "";
  /* 説明文はツールチップ用データとして保持する */
  var sep = lang === "ja" ? "。" : " ";
  actTipData = {
    feint: { title: t("feintNameNone"),
      body: (selected >= 0 ? t("feintName")(D.spotNames[selected]) + sep : "") + t("feintDescReady") },
    ask: { title: t("askNameNone"),
      body: (selected >= 0 ? t("askName")(D.spotNames[selected]) + sep : "") + t("askDesc") },
    provoke: { title: t("provokeName"), body: t("provokeDesc") },
    wait: { title: t("waitName"), body: t("waitDesc") },
    callout: { title: t("calloutName"), body: t("calloutTip") }
  };
  var helpBtns = document.querySelectorAll(".act-help");
  for (var h = 0; h < helpBtns.length; h++){
    var hid = helpBtns[h].getAttribute("data-act");
    if (actTipData[hid])
      helpBtns[h].setAttribute("aria-label", t("actHelpLabel")(actTipData[hid].title));
  }
  if (busy || resolved || choicePending) hideActTip();
  else refreshActTip();
  openBtn.disabled = !started || busy || resolved || selected < 0 || choicePending;
  openBtn.textContent = selected < 0 ? t("chooseSpot") : t("spotOpen")[selected];
  for (var j = 0; j < 3; j++){
    var b = $("spot" + j);
    if (b) b.disabled = busy || resolved || choicePending;
  }
  updateHUD();
  updateTutorialHighlight();
}
/* ================= 行動ボタンのツールチップ =================
   「？」タップ／ホバー／フォーカス／長押しで説明を吹き出す。
   スマホにホバーはないので「？」タップが主経路。 */
var actTipOpenId = null, actTipPinned = false, actTipAnchor = null;
function positionActTip(){
  var tip = $("actTip");
  if (!actTipAnchor || !tip.classList.contains("show")) return;
  var r = actTipAnchor.getBoundingClientRect();
  var w = tip.offsetWidth, h = tip.offsetHeight;
  var left = Math.max(8, Math.min(r.right - w, window.innerWidth - w - 8));
  var top = r.top - h - 10;
  if (top < 8) top = r.bottom + 10;
  if (top + h > window.innerHeight - 8)
    top = Math.max(8, window.innerHeight - h - 8);
  tip.style.left = left + "px";
  tip.style.top = top + "px";
}
function refreshActTip(){
  if (!actTipOpenId || !actTipData[actTipOpenId]) return;
  $("actTipTitle").textContent = actTipData[actTipOpenId].title;
  $("actTipBody").textContent = actTipData[actTipOpenId].body;
  positionActTip();
}
function showActTip(id, anchor, pinned){
  if (!actTipData[id]) return;
  actTipOpenId = id; actTipAnchor = anchor;
  actTipPinned = !!pinned;
  var tip = $("actTip");
  tip.classList.add("show");
  tip.setAttribute("aria-hidden", "false");
  var helpBtns = document.querySelectorAll(".act-help");
  for (var i = 0; i < helpBtns.length; i++)
    helpBtns[i].setAttribute("aria-expanded",
      helpBtns[i].getAttribute("data-act") === id ? "true" : "false");
  refreshActTip();
}
function hideActTip(){
  actTipOpenId = null; actTipPinned = false; actTipAnchor = null;
  var tip = $("actTip");
  if (tip){
    tip.classList.remove("show");
    tip.setAttribute("aria-hidden", "true");
  }
  var helpBtns = document.querySelectorAll(".act-help");
  for (var i = 0; i < helpBtns.length; i++)
    helpBtns[i].setAttribute("aria-expanded", "false");
}
(function(){
  var helpBtns = document.querySelectorAll(".act-help");
  var actBtnById = { feint: feintBtn, ask: askBtn, provoke: provokeBtn,
                     wait: waitBtn, callout: calloutBtn };
  helpBtns.forEach(function(help){
    var id = help.getAttribute("data-act");
    help.addEventListener("click", function(e){
      e.stopPropagation();
      if (actTipOpenId === id && actTipPinned) hideActTip();
      else { sfx("select"); showActTip(id, help, true); }
    });
    help.addEventListener("mouseenter", function(){
      if (!actTipPinned) showActTip(id, help, false);
    });
    help.addEventListener("mouseleave", function(){
      if (!actTipPinned) hideActTip();
    });
    help.addEventListener("focus", function(){
      if (!actTipPinned) showActTip(id, help, false);
    });
    help.addEventListener("blur", function(){
      if (!actTipPinned) hideActTip();
    });
    /* 長押しでも説明を出す（押した行動は実行しない） */
    var btn = actBtnById[id];
    if (!btn) return;
    var pressTimer = null, longPressed = false;
    btn.addEventListener("pointerdown", function(){
      longPressed = false;
      pressTimer = setTimeout(function(){
        longPressed = true;
        showActTip(id, help, true);
      }, 520);
    });
    ["pointerup", "pointerleave", "pointercancel"].forEach(function(ev){
      btn.addEventListener(ev, function(){
        if (pressTimer){ clearTimeout(pressTimer); pressTimer = null; }
      });
    });
    btn.addEventListener("click", function(e){
      if (longPressed){
        longPressed = false;
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    }, true);
    btn.addEventListener("contextmenu", function(e){ e.preventDefault(); });
  });
  document.addEventListener("click", function(e){
    if (actTipOpenId && !e.target.closest(".act-wrap")) hideActTip();
  });
  document.addEventListener("keydown", function(e){
    if (e.code === "Escape") hideActTip();
  });
  window.addEventListener("resize", hideActTip);
})();

/* 練習ラウンドは1つずつ光らせて案内する */
var guideSkipped = false;
function updateTutorialHighlight(){
  stageBox.classList.remove("tutorial-spots");
  feintBtn.classList.remove("tutorial-highlight");
  openBtn.classList.remove("tutorial-highlight");
  if (!tutorial || guideSkipped || resolved || !started || busy) return;
  if (selected < 0) stageBox.classList.add("tutorial-spots");
  else if (!feintUsed && actionsUsed() === 0) feintBtn.classList.add("tutorial-highlight");
  else if (actionsLeft <= 0) openBtn.classList.add("tutorial-highlight");
}

/* フェーズ案内は関数で保持し、言語切替時に訳し直す */
var currentPhaseFn = null;
function setPhase(fn){ currentPhaseFn = fn; phaseNote.innerHTML = fn(); }
function setPhaseText(key, a, b, c, d){ setPhase(function(){ return t(key)(a, b, c, d); }); }
function setPhasePlain(key){ setPhase(function(){ return t(key); }); }

/* ================= 解説（読み方） =================
   練習ラウンドと第1錠の間だけ表示する。第2錠以降は事実だけ。 */
var currentGuide = null;
function renderClueToggle(){
  var open = $("gameScreen").classList.contains("clues-open");
  var btn = $("clueToggleBtn");
  btn.textContent = open ? t("clueToggleClose")
    : (currentGuide ? t(currentGuide.labelKey) + "・" + t("cluesTitle") : t("clueToggleOpen"));
  btn.classList.toggle("has-guide", !!currentGuide && !open);
  btn.setAttribute("aria-expanded", open ? "true" : "false");
  $("cluesCloseBtn").setAttribute("aria-label", t("clueToggleClose"));
}
$("clueToggleBtn").addEventListener("click", function(){
  /* 指摘選択中にシートを閉じたら、選択状態も一緒に解除する（行き止まり防止） */
  if (calloutPicking && $("gameScreen").classList.contains("clues-open")){
    cancelCalloutPick();
    return;
  }
  $("gameScreen").classList.toggle("clues-open");
  renderClueToggle();
  sfx($("gameScreen").classList.contains("clues-open") ? "select" : "back");
});
/* スマホではシートが下部のトグルを覆うため、シート内の×でも必ず閉じられる */
$("cluesCloseBtn").addEventListener("click", function(){
  if (calloutPicking){
    cancelCalloutPick();
    return;
  }
  $("gameScreen").classList.remove("clues-open");
  renderClueToggle();
  sfx("back");
});
$("guideSkipBtn").addEventListener("click", function(){
  sfx("back");
  guideSkipped = true;
  hideGuide();
  updateTutorialHighlight();
  renderClueToggle();
});
$("revealCloseBtn").addEventListener("click", function(){
  sfx("back");
  $("revealNote").classList.remove("show");
  $("revealReopenBtn").classList.add("show");
});
$("revealReopenBtn").addEventListener("click", function(){
  sfx("select");
  $("revealNote").classList.add("show");
  $("revealReopenBtn").classList.remove("show");
});
function showGuide(labelKey, textFn){
  if (guideSkipped) return;
  currentGuide = { labelKey: labelKey, textFn: textFn };
  renderGuide();
}
function renderGuide(){
  renderClueToggle();
  if (!currentGuide) return;
  $("guideLabel").textContent = t(currentGuide.labelKey);
  $("guideText").textContent = currentGuide.textFn();
  $("guideNote").classList.add("show");
}
function hideGuide(){
  currentGuide = null;
  $("guideNote").classList.remove("show");
  renderClueToggle();
}
function actionGuide(textFn){
  if (!roundGuide || !textFn) return;
  var done = actionsLeft <= 0;
  showGuide(tutorial ? "guidePractice" : "guideReading", function(){
    return textFn() + (done && tutorial ? t("guidePracticeDone") : "");
  });
}

/* ================= 手がかりログ =================
   読み方（→）は練習と第1錠の間だけ。第2錠以降は事実だけを残す。 */
var lastClueNew = false;
function clueDisplay(clue){
  var name = clue.box >= 0 ? D.spotNames[clue.box] : "";
  var interp = "";
  if (clue.type === "opening"){
    if (roundGuide) interp = claimInterp(clue.box, clue.claim);
    return { text: t("clueOpening")(name, D.contentNames[clue.claim]), interp: interp };
  }
  if (clue.type === "ask"){
    if (roundGuide) interp = askInterp(clue.box, clue.claim);
    return { text: t("clueAsk")(name, D.contentNames[clue.claim],
      clue.moodPair ? moodPairText(clue.moodPair) : ""), interp: interp };
  }
  if (clue.type === "feint"){
    if (roundGuide) interp = t("clueFeintInterp")[clue.signal](name, tutorial);
    return { text: t("clueFeintText")[clue.signal](name), interp: interp };
  }
  if (clue.type === "provoke"){
    if (clue.box >= 0){
      if (roundGuide) interp = t("clueProvokeInterp")(name, tutorial);
      return { text: t("clueProvoke")(name), interp: interp };
    }
    return { text: t("clueProvokeVague"), interp: roundGuide ? t("clueNoInfoInterp") : "" };
  }
  if (clue.type === "wait"){
    if (clue.box >= 0){
      if (roundGuide) interp = t("clueWaitInterp")(name, tutorial);
      if (clue.box === 2 && typeof storyText === "function"){
        return { text: storyText("clueWaitHair"), interp: interp };
      }
      return { text: t("clueWait")(name), interp: interp };
    }
    return { text: t("clueWaitVague"), interp: roundGuide ? t("clueNoInfoInterp") : "" };
  }
  if (clue.type === "advice"){
    return { text: typeof storyText === "function"
      ? storyText("clueAdvice")(name, D.contentNames[clue.claim]) : name, interp: "" };
  }
  if (clue.type === "callout"){
    if (roundClues[clue.targetIndex]){
      return { text: clue.hit
        ? t("clueCalloutHit")(clueLabel(roundClues[clue.targetIndex]))
        : t("clueCalloutMiss")(clueLabel(roundClues[clue.targetIndex])), interp: "" };
    }
    return { text: t("clueGeneric"), interp: "" };
  }
  return { text: t("clueGeneric"), interp: "" };
}
function renderClues(){
  clueList.innerHTML = "";
  clueEmpty.classList.toggle("hidden", roundClues.length > 0);
  $("cluesSub").textContent = roundGuide ? t("cluesSubGuide") : t("cluesSubFacts")(calloutUnlocked());
  roundClues.forEach(function(clue, idx){
    var d = clueDisplay(clue);
    var li = document.createElement("li");
    if (lastClueNew && idx === roundClues.length - 1) li.className = "new";
    if (idx === justExposedIndex) li.className = (li.className + " just-exposed").trim();
    if (clue.type === "wait"){
      /* 待つの手がかり：目の印を付け、視線の先の場所名を札にする。
         解釈（→）が付かない事実だけの段でも場所が一目で分かる */
      li.className = (li.className + " clue-wait" +
        (clue.box < 0 ? " clue-wait-vague" : "")).trim();
      var eye = document.createElement("span");
      eye.className = "clue-eye";
      eye.setAttribute("aria-hidden", "true");
      eye.innerHTML = '<svg viewBox="0 0 48 48">' +
        '<path fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round" ' +
        'd="M4 24C10 13 17 8 24 8s14 5 20 16c-6 11-13 16-20 16S10 35 4 24Z"/>' +
        '<circle cx="24" cy="24" r="7.5" fill="none" stroke="currentColor" stroke-width="4"/>' +
        '<circle cx="24" cy="24" r="3" fill="currentColor"/></svg>';
      li.appendChild(eye);
      var spotName = clue.box >= 0 ? D.spotNames[clue.box] : "";
      var nameAt = spotName ? d.text.indexOf(spotName) : -1;
      if (nameAt >= 0){
        li.appendChild(document.createTextNode(d.text.slice(0, nameAt)));
        var chip = document.createElement("strong");
        chip.className = "clue-spot";
        chip.textContent = spotName;
        li.appendChild(chip);
        li.appendChild(document.createTextNode(
          d.text.slice(nameAt + spotName.length)));
      } else {
        li.appendChild(document.createTextNode(d.text));
      }
    } else {
      li.textContent = d.text;
    }
    if (calloutPicking && isSuspectable(clue)){
      li.className = (li.className + " pickable").trim();
      li.setAttribute("tabindex", "0");
      li.setAttribute("role", "button");
      li.setAttribute("aria-label", d.text);
      (function(idx){
        li.addEventListener("click", function(){
          if (typeof resolveCalloutPick === "function") resolveCalloutPick(idx);
        });
        li.addEventListener("keydown", function(e){
          if (e.code === "Enter" || e.code === "Space"){
            e.preventDefault();
            if (typeof resolveCalloutPick === "function") resolveCalloutPick(idx);
          }
        });
      })(idx);
    }
    if (clue.verifiedTrue){
      var vTag = document.createElement("span");
      vTag.className = "clue-tag verified";
      vTag.textContent = typeof storyText === "function" ? storyText("clueVerifiedTrue") : "本当";
      li.appendChild(vTag);
    }
    if (moodShifted){
      var phaseTag = document.createElement("span");
      phaseTag.className = "clue-tag phase";
      phaseTag.textContent = t(clue.phase === 1 ? "cluePhaseAfter" : "cluePhaseBefore");
      li.appendChild(phaseTag);
    }
    if (clue.exposed){
      var exposedTag = document.createElement("span");
      exposedTag.className = "clue-tag exposed";
      exposedTag.textContent = t("clueExposedTag");
      li.appendChild(exposedTag);
    }
    if (d.interp){
      var span = document.createElement("span");
      span.className = "clue-interp";
      span.textContent = "→ " + d.interp;
      li.appendChild(span);
    }
    clueList.appendChild(li);
  });
  justExposedIndex = -1; /* 演出は暴いた直後の1回だけ */
}
function pushClue(clue){
  roundClues.push(clue);
  lastClueNew = true;
  renderClues();
}
function resetClues(){
  roundClues = [];
  lastClueNew = false;
  renderClues();
}
function claimInterp(spot, claim){
  var name = D.spotNames[spot];
  if (tutorial) return t("claimTutorial")(name, D.contentNames[claim]);
  var base = claim === "key" ? t("claimKey")(name) :
             claim === "trap" ? t("claimTrap")(name) : t("claimEmpty")(name);
  return base + t("claimSuffix");
}
function askInterp(spot, claim){
  var name = D.spotNames[spot];
  if (tutorial) return t("askTutorial")(name, D.contentNames[claim]);
  var opening = null;
  roundClues.forEach(function(c){ if (c.type === "opening") opening = c; });
  if (!opening) return claimInterp(spot, claim);
  var oName = D.spotNames[opening.box], oClaim = D.contentNames[opening.claim];
  if (opening.box === spot && opening.claim === claim){
    return t("askAgree")(oName, oClaim, name, D.contentNames[claim]);
  }
  if (opening.box === spot){
    return t("askContradictSameSpot")(oName, oClaim, name, D.contentNames[claim]);
  }
  if (opening.claim === claim){
    return t("askContradictSameContent")(oName, oClaim);
  }
  var thirdSpot = [0, 1, 2].filter(function(i){ return i !== spot && i !== opening.box; })[0];
  var thirdContent = ["key", "empty", "trap"].filter(function(c){
    return c !== claim && c !== opening.claim;
  })[0];
  return t("askCompatible")(oName, oClaim, D.spotNames[thirdSpot], D.contentNames[thirdContent]);
}
