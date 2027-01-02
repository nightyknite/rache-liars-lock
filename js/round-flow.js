
"use strict";
/* ================= 開ける ================= */
function revealSpots(){
  for (var i = 0; i < 3; i++){
    var result = $("spotResult" + i);
    result.textContent = D.contentNames[contents[i]];
    result.className = "spot-result " + contents[i];
    var label = $("spot" + i).querySelector(".spot-label");
    label.textContent = t("revealChip")(D.spotLabels[i], D.contentNames[contents[i]], false);
    label.className = "spot-label result-" + contents[i];
  }
}

openBtn.addEventListener("click", async function(){
  if (busy || resolved || selected < 0 || choicePending) return;
  if (calloutPicking && typeof cancelCalloutPick === "function") cancelCalloutPick();
  resolved = true; busy = true; updateButtons();
  scrollToStage();
  var spot = selected, content = contents[spot];
  earlyThisRound = actionsUsed() === 1;
  healedThisRound = false;
  /* QUICKの練習ラウンドは錠前・ハート・記録に計上しない。
     反応が素直な練習で1段目を無料で開けられないようにする。 */
  var isPractice = gameMode === "quick" && tutorial &&
    !BALANCE.practiceCountsQuick;
  if (!isPractice){
    if (readHerMood(spot)) runStats.moodReads++;
    if (content === "key") runStats.keys++;
    else if (content === "empty") runStats.empties++;
    else runStats.traps++;
    recordOpenResult(content);
    runSpotOpens.push(spot);
    if (typeof memoryOnOpen === "function") memoryOnOpen(spot, content);
    /* 行動順を覚える。違う順番を使ったラウンドでは古い記憶が薄れる */
    if (roundActions.length >= 2){
      var pat = roundActions.join(">");
      Object.keys(patternCounts).forEach(function(k){
        if (k !== pat){
          patternCounts[k]--;
          if (patternCounts[k] <= 0) delete patternCounts[k];
        }
      });
      patternCounts[pat] = (patternCounts[pat] || 0) + 1;
      if (typeof memoryRecordPattern === "function") memoryRecordPattern(pat);
    }
    if (content === "empty") emptyStreak++;
    else emptyStreak = 0;
  }
  sfx("decide");
  var heartsBeforeOpen = hearts;
  if (!isPractice){ if (content === "key") keyStreak++; else keyStreak = 0; }
  /* 固まる→視線→開く。開く前の姿は中身で変えない（結果を漏らさない） */
  clearActing();
  setExpression("lean"); setActing("act-close", 0);
  await freezeBeat(420);
  await glance(spot, 500, true);
  revealSpots();

  if (content === "key"){
    revealLineKind = "revealRegret";
    revealLineIdx = pickBagIndex("revealRegret", D.revealRegret.length);
    /* 鍵を当てたら、場所ごとの開示画像を優先して表示する */
    setRevealPose(spot === 0 ? "right" : spot === 1 ? "left" : "hair");
    setExpression("surprise");
    showReveal(spot);
    playStageFx("key", spot);
    sfx("keyFound");
    await skippableWait(680);
    await playUnlock();
    var relBefore = stage();
    if (isPractice){ /* 練習では錠前は開かない */ }
    else if (gameMode === "story") storyDayKeys++;
    else locks++;
    if (stage() >= 2) setBgmMode("stage3");
    applyRelationship();
    if (!isPractice && earlyThisRound && hearts < maxHearts &&
        healsUsedRun < (typeof healLimit === "function" ? healLimit() : 1) &&
        typeof earlyHealSupported === "function" && earlyHealSupported(spot)){
      hearts++;
      healsUsedRun++;
      healedThisRound = true;
      showReveal(spot, true);
      var hs = $("heartIcons").children;
      if (hs[hearts - 1]){
        hs[hearts - 1].classList.remove("healed");
        void hs[hearts - 1].offsetWidth;
        hs[hearts - 1].classList.add("healed");
      }
      sfx("heartHeal");
    }
    updateHUD();
    var lockIco = $("lockIcons").children[
      (gameMode === "story" ? storyDayKeys : locks) - 1];
    if (lockIco){
      lockIco.classList.remove("just-opened");
      void lockIco.offsetWidth;
      lockIco.classList.add("just-opened");
      setTimeout(function(){ lockIco.classList.remove("just-opened"); }, 1000);
    }
    var healed = healedThisRound, lockNow = locks;
    if (isPractice){
      setPhase(function(){
        return lang === "ja"
          ? "練習おわり。ここからが本番、錠前は<b>3つ</b>。"
          : "Practice over. Now the real thing — <b>three locks</b>.";
      });
    } else if (gameMode === "story" && typeof storyText === "function"){
      var dk = storyDayKeys, dt = storyTarget;
      setPhase(function(){ return storyText("phaseDayKey")(dk, dt, healed); });
    } else {
      setPhase(function(){ return t("phaseKeyOpened")(lockNow, healed); });
    }
    /* 渋々見せた後は、悔しさと照れ隠しを顔で見せる。
       連続で当てられるほど、動揺と赤面が増す */
    clearRevealPose();
    await actBeat("startle", 520, "act-recoil");
    var keyPicked = pickResultLine("key", relBefore);
    var keyExpr = (gameMode === "quick" && locks >= 3) || keyStreak >= 2 ||
        relBefore >= 2 ? "shyhair" : "pout";
    await speak(function(){ return resultLineText(keyPicked); },
      { expr: keyExpr, waitClick: true, actCls: "act-away",
        blush: keyExpr === "shyhair" ? (keyStreak >= 3 ? 2 : 1) : 0 });
    if (heartsBeforeOpen === 1 && !(gameMode === "quick" && locks >= 3)){
      /* 最後のハートからの逆転でだけ見せる本音 */
      await speak(function(){
        return lang === "ja"
          ? "……最後の1つで当てるなんて。……あんた、ほんとに帰りたかったんだね。……少しだけ、認める。"
          : "...You found it on your last heart. ...You really wanted to go home, huh. ...Fine. I admit it, a little.";
      }, { expr: "shyhair", waitClick: true, autoMs: 1600, blush: 1 });
    } else if (keyStreak >= 3 && !(gameMode === "quick" && locks >= 3)){
      await speak(function(){
        return lang === "ja"
          ? "……もう、やだ。あたしの嘘、全部読まれてる。……次は絶対、騙すから。"
          : "...Ugh. You're reading every lie I tell. ...Next time, I swear I'll fool you.";
      }, { expr: "shyhair", waitClick: true, autoMs: 1500, blush: 2 });
    }
    /* 段が上がる瞬間の幕間：態度の変化を見せてから、ルール解禁を伝える。
       1段目→2段目でイカサマ指摘解禁、2段目→3段目で気分変化の予告 */
    if (gameMode === "quick" && (locks === 1 || locks === 2)){
      var relIdx = locks - 1;
      var interludeIdx = pickBagIndex("relInterlude." + relIdx,
        D.relInterludeLines[relIdx].length);
      var stageLineKind = locks === 1 ? "calloutUnlockLines" : "stage3UnlockLines";
      var stageLineIdx = pickBagIndex(stageLineKind, D[stageLineKind].length);
      playStageFx("rel");
      await speak(function(){
        return D.relInterludeLines[relIdx][interludeIdx] + "\n" +
          D[stageLineKind][stageLineIdx];
      }, { expr: locks === 1 ? "pout" : "shy", waitClick: true });
    }
    if (isPractice){
      showNextButton("next", false);
    } else if (gameMode === "quick" && locks >= 3){
      showEndScreen({
        type: "clear",
        honneIdx: typeof pickHonneForClear === "function"
          ? pickHonneForClear() : pickBagIndex("honne", D.honne.length),
        clearIdx: pickBagIndex("clearLine", D.clearLines.length)
      });
    } else if (gameMode === "story" &&
               typeof storyAfterRound === "function" &&
               await storyAfterRound(content)) {
      /* 日の終わり・最終選択へ遷移済み */
    } else if (gameMode === "story") {
      showNextButton("next", false);
    } else {
      setPhaseText("phaseLocksProgress", locks);
      showNextButton("next", false);
    }
  } else if (content === "empty"){
    revealLineKind = "revealSmug";
    revealLineIdx = pickBagIndex("revealSmug", D.revealSmug.length);
    /* 空：笑いの表情。3段目では柔らかく、終わりが延びるのを喜ぶ温度に */
    setExpression(stage() >= 2 ? "shy" : "laugh");
    showReveal(spot);
    playStageFx("empty", spot);
    poseImg.classList.add("empty-sink");
    sfx("empty");
    var emptyPenalty = false;
    if (!isPractice && BALANCE.emptyStreakPenalty[difficulty] &&
        emptyStreak >= BALANCE.emptyStreakPenalty[difficulty]){
      hearts--; emptyStreak = 0; emptyPenalty = true; updateHUD();
      sfx("heartLost", { delay: 0.2 });
    }
    setPhasePlain("phaseEmpty");
    await skippableWait(520);
    var emptyPicked = pickResultLine("empty", stage());
    await speak(function(){ return resultLineText(emptyPicked); },
      { expr: stage() >= 2 ? "shy" : "laugh", waitClick: true,
        actCls: stage() >= 2 ? null : "act-close",
        blush: stage() >= 2 ? 1 : 0 });
    if (emptyPenalty){
      await speak(function(){
        return lang === "ja"
          ? "……空っぽ2連続。HARDの決まりで、ハート1つもらうね。慎重すぎるのも、ね。"
          : "...Empty twice in a row. HARD rules — I'll take a heart. Too careful has a price.";
      }, { expr: "pout", waitClick: true, autoMs: 1600, actCls: "act-close" });
    }
    if (stage() < 2){
      /* 空っぽを見せた後の、意味ありげな余裕 */
      setExpression("cheek"); setActing("act-sink", 0);
    }
    if (isPractice){
      setPhase(function(){
        return lang === "ja"
          ? "練習おわり。ここからが本番、錠前は<b>3つ</b>。"
          : "Practice over. Now the real thing — <b>three locks</b>.";
      });
      showNextButton("next", false);
    } else if (gameMode === "story" && typeof storyAfterRound === "function" &&
        await storyAfterRound(content)) {
    } else if (hearts <= 0){
      showEndScreen({
        type: "bad",
        gameoverIdx: pickBagIndex("gameoverLine", D.gameoverLines.length)
      });
    } else {
      if (gameMode === "quick") setPhaseText("phaseEmptyNext", locks, hearts);
      showNextButton("next", false);
    }
  } else {
    revealLineKind = "revealSmug";
    revealLineIdx = pickBagIndex("revealSmug", D.revealSmug.length);
    /* 罠：笑いの表情。3段目では心配が勝って、少し困った顔に */
    setExpression(stage() >= 2 ? "pout" : "laugh");
    showReveal(spot);
    if (!isPractice) hearts--;
    updateHUD();
    var lostHeart = $("heartIcons").children[hearts];
    if (lostHeart){
      lostHeart.classList.remove("heart-hit");
      void lostHeart.offsetWidth;
      lostHeart.classList.add("heart-hit");
      setTimeout(function(){ lostHeart.classList.remove("heart-hit"); }, 700);
    }
    playStageFx("trap", spot);
    stageBox.classList.remove("trap-hit");
    void stageBox.offsetWidth;
    stageBox.classList.add("trap-hit");
    sfx("trap");
    sfx("heartLost", { delay: 0.32 });
    setPhasePlain("phaseTrap");
    await skippableWait(420);
    var flavor = pickBagIndex("trapFlavor", D.trapFlavors.length);
    var trapPicked = pickResultLine("trap", stage());
    await speak(function(){
      return D.trapFlavors[flavor] + resultLineText(trapPicked);
    }, { expr: stage() >= 2 ? "shy" : "laugh", waitClick: true,
         actCls: stage() >= 2 ? "act-close" : "act-close act-rise",
         blush: stage() >= 2 ? 1 : 0 });
    if (stage() >= 2 && hearts > 0){
      /* 関係が深まった後は、罠を引いたあんたを少し心配する */
      await speak(function(){
        return lang === "ja"
          ? "……ねえ、大丈夫？　痛かったら、言いなよ。……笑ってないってば。"
          : "...Hey, are you okay? If it hurt, say so. ...I'm not laughing.";
      }, { expr: "shyhair", waitClick: true, autoMs: 1500, blush: 1 });
    } else if (typeof records !== "undefined" && records.traps === 1 && hearts > 0){
      await speak(function(){
        return lang === "ja"
          ? "……初めて罠に引っかかった顔、覚えたよ。……次は、もっと上手く騙すから。"
          : "...I've memorized that face — your first trap. ...I'll fool you even better next time.";
      }, { expr: "cheek", waitClick: true, autoMs: 1500, actCls: "act-sink" });
    }
    if (isPractice){
      setPhase(function(){
        return lang === "ja"
          ? "練習おわり。ここからが本番、錠前は<b>3つ</b>。"
          : "Practice over. Now the real thing — <b>three locks</b>.";
      });
      showNextButton("next", false);
    } else if (gameMode === "story" && typeof storyAfterRound === "function" &&
        await storyAfterRound(content)) {
      /* 日の終わり／BAD ENDへ遷移済み */
    } else if (hearts <= 0){
      showEndScreen({
        type: "bad",
        gameoverIdx: pickBagIndex("gameoverLine", D.gameoverLines.length)
      });
    } else {
      setPhaseText("phaseTrapNext", hearts);
      showNextButton("next", false);
    }
  }
  if (!sameSpotSpecialShown && runSpotOpens.length >= 3 &&
      runSpotOpens[runSpotOpens.length - 1] === spot &&
      runSpotOpens[runSpotOpens.length - 2] === spot &&
      runSpotOpens[runSpotOpens.length - 3] === spot &&
      hearts > 0 && !(gameMode === "quick" && locks >= 3)){
    sameSpotSpecialShown = true;
    await speak(function(){
      return lang === "ja"
        ? "……ねえ、そこばっかり開けてない？　あんたの癖、もう覚えちゃったよ。"
        : "...Hey, don't you keep opening the same spot? I've already memorized your habit.";
    }, { expr: "cheek", waitClick: true, autoMs: 1500, actCls: "act-tilt-r" });
  }
  busy = false; updateButtons();
});

var nextBtnKind = null;
function showNextButton(kind, reset){
  nextBtnKind = kind;
  nextRoundBtn.textContent = kind === "day" && typeof storyText === "function"
    ? storyText("nextDay")
    : t(kind === "again" ? "playAgain" : "nextRound");
  openBtn.classList.add("hidden");
  nextRoundBtn.classList.remove("hidden");
  var revealNext = $("revealNextBtn");
  revealNext.textContent = nextRoundBtn.textContent;
  revealNext.classList.remove("hidden");
  revealNext.onclick = function(){ nextRoundBtn.click(); };
  nextRoundBtn.onclick = function(){
    sfx("decide");
    if (pendingTransition){
      var fn = pendingTransition;
      pendingTransition = null;
      fn();
      return;
    }
    if (reset){
      locks = 0; maxHearts = quickMaxHearts(); hearts = maxHearts; roundCount = 0;
      resetBalanceRunState();
      if (typeof loadPatternMemory === "function") loadPatternMemory();
      resetRunStats();
      updateHUD();
      recordPlayStart();
    }
    nextRound();
  };
}

/* 図鑑への入口（タイトル／クリア画面）の収集率表示 */
function renderCollectionButtons(){
  var label = t("collectionBtn")(honneCollection.length, HONNE_TOTAL);
  $("titleCollectionBtn").textContent = label;
  $("endCollectionBtn").textContent = label;
}
function renderCollection(){
  var count = honneCollection.length;
  $("collectionScreen").setAttribute("aria-label", t("collectionAria"));
  $("collectionTitle").textContent = t("collectionTitle");
  $("collectionRate").textContent = t("collectionRate")(count, HONNE_TOTAL);
  var bar = $("collectionBar");
  bar.setAttribute("aria-valuemax", String(HONNE_TOTAL));
  bar.setAttribute("aria-valuenow", String(count));
  bar.setAttribute("aria-label", t("collectionTitle") + " " + t("collectionRate")(count, HONNE_TOTAL));
  $("collectionBarFill").style.width = (HONNE_TOTAL ? (count / HONNE_TOTAL) * 100 : 0) + "%";
  $("collectionNote").textContent = t("collectionNote");
  var complete = $("collectionComplete");
  complete.textContent = t("collectionComplete");
  complete.classList.toggle("show", count >= HONNE_TOTAL);
  document.querySelector(".collection-head")
    .classList.toggle("complete", count >= HONNE_TOTAL);
  $("collectionBackBtn").textContent =
    t(collectionReturnTo === "end" ? "collectionBackToEnd" : "endBackToTitle");
  $("collectionBackTopBtn").textContent = $("collectionBackBtn").textContent;
  $("endingGalleryTitle").textContent = lang === "en" ? "Endings" : "エンディング";
  var gallery = $("endingGallery"); gallery.innerHTML = "";
  ["story-normal","story-friend","story-bad","story-true","clear","bad"].forEach(function(id){
    var unlocked = typeof memoryData !== "undefined" && memoryData.endings.indexOf(id) >= 0;
    var fig = document.createElement("figure");
    fig.className = unlocked ? "" : "locked";
    var im = document.createElement("img"); im.alt = "";
    if (unlocked) setAssetImage(im, END_IMAGES[id]);
    var cap = document.createElement("figcaption");
    cap.textContent = unlocked ? id.replace("story-","").toUpperCase() + " END" : "？？？";
    fig.appendChild(im); fig.appendChild(cap); gallery.appendChild(fig);
  });
  var grid = $("collectionGrid");
  grid.innerHTML = "";
  for (var i = 0; i < HONNE_TOTAL; i++){
    var collected = honneCollection.indexOf(i) >= 0;
    var card = document.createElement("li");
    card.className = "honne-card " + (collected ? "collected" : "locked") +
      (i === collectionHighlight ? " highlight" : "") +
      (i === collectionHighlight && endState && endState.honneNew ? " is-new" : "");
    var no = document.createElement("span");
    no.className = "honne-no";
    no.textContent = t("collectionNo")(i + 1);
    card.appendChild(no);
    /* 収集済みは開いた錠前（金の傾き）、未収集は閉じた錠前 */
    var lockIco = document.createElement("span");
    lockIco.className = "honne-lock-ico";
    lockIco.setAttribute("aria-hidden", "true");
    lockIco.innerHTML = lockSVG();
    card.appendChild(lockIco);
    if (i === collectionHighlight){
      var badge = document.createElement("span");
      badge.className = "new-badge";
      badge.textContent = (endState && endState.honneNew) ? "NEW" : t("collectionThisTime");
      card.appendChild(badge);
    }
    if (collected){
      var text = document.createElement("p");
      text.className = "honne-text";
      text.textContent = D.honne[i];
      card.appendChild(text);
    } else {
      var hole = document.createElement("div");
      hole.className = "honne-keyhole";
      hole.setAttribute("aria-hidden", "true");
      hole.innerHTML = keyholeSVG();
      card.appendChild(hole);
      var lockedText = document.createElement("p");
      lockedText.className = "honne-locked-text";
      lockedText.textContent = t("collectionLocked");
      card.appendChild(lockedText);
      if (typeof honneHint === "function"){
        var hint = document.createElement("p");
        hint.className = "honne-hint";
        hint.textContent = honneHint(i);
        card.appendChild(hint);
      }
    }
    grid.appendChild(card);
  }
}
function openCollection(from){
  document.body.classList.remove("game-mode", "opening-mode");
  collectionReturnTo = from;
  collectionHighlight = (from === "end" && endState && endState.type === "clear")
    ? endState.honneIdx : -1;
  $("titleScreen").style.display = "none";
  $("endScreen").classList.remove("show");
  $("recordsScreen").classList.remove("show");
  setTitleHud(true);
  renderCollection();
  var screen = $("collectionScreen");
  screen.classList.remove("show");
  void screen.offsetWidth;
  screen.classList.add("show");
  window.scrollTo({ top: 0, behavior: SCROLL_BEHAVIOR });
}
function closeCollection(){
  $("collectionScreen").classList.remove("show");
  collectionHighlight = -1;
  if (collectionReturnTo === "end" && endState){
    setTitleHud(false);
    setBgmMode(endState.type === "clear" ? "clear" : "bad");
    $("endScreen").classList.add("show");
  } else {
    setTitleHud(true);
    setBgmMode("title");
    $("titleScreen").style.display = "block";
    replayTitleEntrance();
  }
  window.scrollTo({ top: 0, behavior: SCROLL_BEHAVIOR });
}
$("titleCollectionBtn").addEventListener("click", function(){
  sfx("decide");
  openCollection("title");
});
$("endCollectionBtn").addEventListener("click", function(){
  sfx("decide");
  openCollection("end");
});
$("collectionBackBtn").addEventListener("click", function(){
  sfx("back");
  closeCollection();
});
$("collectionBackTopBtn").addEventListener("click", function(){
  sfx("back");
  closeCollection();
});
/* ================= 記録と実績の画面 ================= */
function renderRecordsButtons(){
  var label = t("recordsBtn");
  $("titleRecordsBtn").textContent = label;
  $("endRecordsBtn").textContent = label;
}
function renderRecords(){
  var done = records.achievements.length;
  var total = ACHIEVEMENT_IDS.length;
  $("recordsScreen").setAttribute("aria-label", t("recordsAria"));
  $("recordsTitle").textContent = t("recordsTitle");
  $("recordsRate").textContent = t("recordsRate")(done, total);
  var bar = $("recordsBar");
  bar.setAttribute("aria-valuemax", String(total));
  bar.setAttribute("aria-valuenow", String(done));
  bar.setAttribute("aria-label", t("recordsTitle") + " " + t("recordsRate")(done, total));
  $("recordsBarFill").style.width = (total ? (done / total) * 100 : 0) + "%";
  $("recordsNote").textContent = t("recordsNote");
  $("recordsStatsTitle").textContent = t("recordsStatsTitle");
  $("recordsAchTitle").textContent = t("recordsAchTitle");
  $("recordsBackBtn").textContent =
    t(recordsReturnTo === "end" ? "recordsBackToEnd" : "endBackToTitle");
  $("recordsBackTopBtn").textContent = $("recordsBackBtn").textContent;
  var statsEl = $("recordsStats");
  statsEl.innerHTML = "";
  t("recordsStats")({
    plays: records.plays, clears: records.clears, badEnds: records.badEnds,
    bestRounds: records.bestRounds, opens: records.opens,
    keyHits: records.keyHits, traps: records.traps,
    calloutHits: records.calloutHits,
    honneCount: honneCollection.length, honneTotal: HONNE_TOTAL
  }).forEach(function(pair){
    var div = document.createElement("div");
    div.className = "records-stat";
    var dt = document.createElement("dt");
    dt.textContent = pair[0];
    var dd = document.createElement("dd");
    dd.textContent = pair[1];
    div.appendChild(dt);
    div.appendChild(dd);
    statsEl.appendChild(div);
  });
  if (typeof memoryStatsPairs === "function"){
    memoryStatsPairs().forEach(function(pair){
      var div = document.createElement("div");
      div.className = "records-stat";
      var dt = document.createElement("dt");
      dt.textContent = pair[0];
      var dd = document.createElement("dd");
      dd.textContent = pair[1];
      div.appendChild(dt);
      div.appendChild(dd);
      statsEl.appendChild(div);
    });
  }
  var list = $("achievementList");
  list.innerHTML = "";
  t("achievements").forEach(function(ach){
    var unlocked = hasAchievement(ach.id);
    var card = document.createElement("li");
    card.className = "achievement-card " + (unlocked ? "unlocked" : "locked");
    var lockIco = document.createElement("span");
    lockIco.className = "ach-lock-ico";
    lockIco.setAttribute("aria-hidden", "true");
    lockIco.innerHTML = lockSVG();
    card.appendChild(lockIco);
    var body = document.createElement("div");
    body.className = "ach-body";
    var nameRow = document.createElement("div");
    nameRow.className = "ach-name-row";
    var name = document.createElement("h4");
    name.className = "ach-name";
    name.textContent = ach.name;
    nameRow.appendChild(name);
    var status = document.createElement("span");
    status.className = "ach-status";
    status.textContent = t(unlocked ? "achievementDone" : "achievementLocked");
    nameRow.appendChild(status);
    body.appendChild(nameRow);
    var cond = document.createElement("p");
    cond.className = "ach-cond";
    cond.textContent = ach.cond;
    body.appendChild(cond);
    var progress = achievementProgress(ach.id);
    if (progress){
      var row = document.createElement("div");
      row.className = "ach-progress";
      var pBar = document.createElement("div");
      pBar.className = "ach-progress-bar";
      pBar.setAttribute("role", "progressbar");
      pBar.setAttribute("aria-valuemin", "0");
      pBar.setAttribute("aria-valuemax", String(progress[1]));
      pBar.setAttribute("aria-valuenow", String(progress[0]));
      pBar.setAttribute("aria-label", ach.name + " " +
        t("achievementProgress")(progress[0], progress[1]));
      var fill = document.createElement("div");
      fill.className = "ach-progress-fill";
      fill.style.width = (progress[1] ? (progress[0] / progress[1]) * 100 : 0) + "%";
      pBar.appendChild(fill);
      row.appendChild(pBar);
      var pText = document.createElement("span");
      pText.className = "ach-progress-text";
      pText.textContent = t("achievementProgress")(progress[0], progress[1]);
      row.appendChild(pText);
      body.appendChild(row);
    }
    card.appendChild(body);
    list.appendChild(card);
  });
}
function openRecords(from){
  document.body.classList.remove("game-mode", "opening-mode");
  recordsReturnTo = from;
  $("titleScreen").style.display = "none";
  $("endScreen").classList.remove("show");
  $("collectionScreen").classList.remove("show");
  setTitleHud(true);
  renderRecords();
  var screen = $("recordsScreen");
  screen.classList.remove("show");
  void screen.offsetWidth;
  screen.classList.add("show");
  window.scrollTo({ top: 0, behavior: SCROLL_BEHAVIOR });
}
function closeRecords(){
  $("recordsScreen").classList.remove("show");
  if (recordsReturnTo === "end" && endState){
    setTitleHud(false);
    setBgmMode(endState.type === "clear" ? "clear" : "bad");
    $("endScreen").classList.add("show");
  } else {
    setTitleHud(true);
    setBgmMode("title");
    $("titleScreen").style.display = "block";
    replayTitleEntrance();
  }
  window.scrollTo({ top: 0, behavior: SCROLL_BEHAVIOR });
}
$("titleRecordsBtn").addEventListener("click", function(){
  sfx("decide");
  openRecords("title");
});
$("endRecordsBtn").addEventListener("click", function(){
  sfx("decide");
  openRecords("end");
});
$("recordsBackBtn").addEventListener("click", function(){
  sfx("back");
  closeRecords();
});
$("recordsBackTopBtn").addEventListener("click", function(){
  sfx("back");
  closeRecords();
});


/* ================= エンド画面 =================
   クリア（錠前3段）とバッドエンド（ハート0）の専用画面。
   台詞の番号と記録のスナップショットを持ち、言語切替で描き直す。 */
var END_IMAGES = {
  clear: "assets-src/endings/clear.b64",
  bad: "assets-src/endings/bad.b64",
  "story-normal": "assets-src/endings/story-normal.b64",
  "story-friend": "assets-src/endings/story-friend.b64",
  "story-true": "assets-src/endings/story-true.b64",
  "story-bad": "assets-src/endings/story-bad.b64"
};
var END_IMAGE_ALTS = {
  clear: "endClearAlt",
  bad: "endBadAlt",
  "story-normal": "endNormalAlt",
  "story-friend": "endFriendAlt",
  "story-true": "endTrueAlt",
  "story-bad": "endStoryBadAlt"
};
/* エンディング画像はネタバレ防止のため必要になるまで読み込まない */

function showEndScreen(state){
  state.snapshot = {
    rounds: roundCount,
    keys: runStats.keys,
    traps: runStats.traps,
    empties: runStats.empties,
    hearts: hearts,
    locks: locks,
    moodReads: runStats.moodReads
  };
  endState = state;
  var storyEnding = state.type.indexOf("story-") === 0;
  state.honneNew = (state.type === "clear" || (storyEnding && state.honneIdx != null))
    ? recordHonne(state.honneIdx) : false;
  if (!storyEnding) recordRunEnd(state);
  renderCollectionButtons();
  renderRecordsButtons();
  renderEndScreen();
  document.body.classList.remove("game-mode", "opening-mode");
  $("gameScreen").style.display = "none";
  var end = $("endScreen");
  end.classList.remove("show");
  void end.offsetWidth;
  end.classList.add("show");
  window.scrollTo({ top: 0, behavior: SCROLL_BEHAVIOR });
  setBgmMode(state.type === "bad" || state.type === "story-bad" ? "bad"
    : state.type === "story-normal" ? "game" : "clear");
  if (state.type !== "bad" && state.type !== "story-bad"){
    sfx("clear");
    if (state.honneNew) sfx("honneNew", { delay: 0.85 });
  } else {
    sfx("badEnd");
  }
}
function renderEndScreen(){
  if (!endState) return;
  $("endScreen").scrollTop = 0;
  var storyEnding = endState.type.indexOf("story-") === 0;
  var clear = endState.type === "clear" ||
    (storyEnding && endState.type !== "story-bad");
  var storyEnd = storyEnding && typeof storyEndingText === "function"
    ? storyEndingText(endState.type) : null;
  var end = $("endScreen");
  end.classList.toggle("clear", clear);
  end.classList.toggle("bad", !clear);
  end.setAttribute("aria-label", t(clear ? "endClearTitle" : "endBadTitle"));
  end.dataset.ending = endState.type;
  var img = $("endImg");
  setAssetImage(img, END_IMAGES[endState.type] || END_IMAGES[clear ? "clear" : "bad"]);
  img.alt = t(END_IMAGE_ALTS[endState.type] || (clear ? "endClearAlt" : "endBadAlt"));
  $("endLocks").textContent = storyEnd
    ? storyEnd.locksLabel : t("endLocks")(endState.snapshot.locks);
  $("endTitle").textContent = storyEnd
    ? storyEnd.title : t(clear ? "endClearTitle" : "endBadTitle");
  var meta = $("endHonneMeta");
  meta.classList.toggle("show", clear);
  /* 新規本音は鍵穴が開く演出で、コンプリートは金の特別表示で祝う */
  var honneComplete = clear && honneCollection.length >= HONNE_TOTAL;
  var unlockBox = $("endHonneUnlock");
  unlockBox.classList.toggle("show", clear && (endState.honneNew || honneComplete));
  unlockBox.classList.toggle("is-complete", honneComplete);
  if (clear && endState.honneIdx != null){
    $("endHonneNo").textContent = t("collectionNo")(endState.honneIdx + 1);
    $("endNewBadge").style.display = endState.honneNew ? "" : "none";
    $("endCollectionRate").textContent =
      t("endCollectionRate")(honneCollection.length, HONNE_TOTAL);
    $("endHonneUnlockTitle").textContent =
      t(honneComplete ? "honneCompleteTitle" : "honneNewTitle");
    $("endHonneUnlockSub").textContent =
      t(honneComplete ? "honneCompleteSub" : "honneNewSub");
  }
  $("endLine").textContent = storyEnd ? storyEnd.line
    : clear ? D.honne[endState.honneIdx]
    : D.gameoverLines[endState.gameoverIdx];
  $("endSubLine").textContent = storyEnd ? storyEnd.sub
    : clear ? D.clearLines[endState.clearIdx] : "";
  $("endRecordTitle").textContent = t("endRecordTitle");
  var statsEl = $("endStats");
  statsEl.innerHTML = "";
  t("endStats")(endState.snapshot).forEach(function(pair){
    var div = document.createElement("div");
    div.className = "end-stat";
    var dt = document.createElement("dt");
    dt.textContent = pair[0];
    var dd = document.createElement("dd");
    dd.textContent = pair[1];
    div.appendChild(dt);
    div.appendChild(dd);
    statsEl.appendChild(div);
  });
  $("endReplayBtn").textContent = storyEnd ? storyEnd.replay
    : t(clear ? "endReplayClear" : "endReplayBad");
  $("endCollectionBtn").classList.toggle("hidden", !clear || endState.honneIdx == null);
  renderCollectionButtons();
  renderRecordsButtons();
  $("endTitleBtn").textContent = t("endBackToTitle");
}
function hideEndScreen(){
  endState = null;
  var end = $("endScreen");
  end.classList.remove("show", "clear", "bad");
  delete end.dataset.ending;
}
$("endReplayBtn").addEventListener("click", function(){
  sfx("decide");
  if (endState && endState.type.indexOf("story-") === 0 &&
      typeof storyReplayFromEnd === "function"){
    var wasBad = endState.type === "story-bad";
    hideEndScreen();
    storyReplayFromEnd(wasBad);
    return;
  }
  gameMode = "quick";
  runActionCounts = {}; runSpotOpens = [];
  resetBalanceRunState();
  if (typeof loadPatternMemory === "function") loadPatternMemory();
  setBgmMode("game");
  $("collectionScreen").classList.remove("show");
  $("recordsScreen").classList.remove("show");
  hideEndScreen();
  document.body.classList.add("game-mode");
  setTitleHud(false);
  $("gameScreen").style.display = "block";
  started = true;
  locks = 0; maxHearts = quickMaxHearts(); hearts = maxHearts; roundCount = 0;
  resetBalanceRunState();
  if (typeof loadPatternMemory === "function") loadPatternMemory();
  resetRunStats();
  updateHUD();
  recordPlayStart();
  nextRound();
});
$("endTitleBtn").addEventListener("click", function(){
  sfx("back");
  gameMode = "quick";
  setBgmMode("title");
  $("recordsScreen").classList.remove("show");
  hideEndScreen();
  document.body.classList.remove("game-mode", "opening-mode");
  setTitleHud(true);
  $("gameScreen").style.display = "none";
  $("titleScreen").style.display = "block";
  replayTitleEntrance();
  started = false;
  locks = 0; maxHearts = quickMaxHearts(); hearts = maxHearts; roundCount = 0;
  resetBalanceRunState();
  if (typeof loadPatternMemory === "function") loadPatternMemory();
  resetRunStats();
  updateHUD();
  if (typeof renderStoryTitle === "function") renderStoryTitle();
  window.scrollTo({ top: 0, behavior: SCROLL_BEHAVIOR });
});

function playUnlock(){
  return new Promise(function(resolve){
    var overlay = $("unlockOverlay");
    sfx("unlock");
    overlay.classList.remove("show");
    void overlay.offsetWidth;
    overlay.classList.add("show");
    var done = false;
    function finish(){
      if (done) return;
      done = true;
      overlay.removeEventListener("pointerdown", finish);
      overlay.classList.remove("show");
      resolve();
    }
    overlay.addEventListener("pointerdown", finish);
    setTimeout(finish, reduceMotion ? 500 : 1550);
  });
}

/* ================= ラウンド進行 ================= */
async function nextRound(){
  busy = true; resolved = false; selected = -1;
  actionsMax = BALANCE.actions[difficulty] || 3;
  actionsLeft = actionsMax; actionCounts = {}; feintUsed = false; calloutUsed = false;
  roundActions = [];
  calloutPicking = false;
  var pickNote = $("calloutPickNote");
  if (pickNote) pickNote.classList.remove("show");
  healedThisRound = false; earlyThisRound = false; lastOpened = -1;
  revealLineKind = null;
  roundCount++;
  if (gameMode === "story") storyDayRound++;
  tutorial = gameMode === "story"
    ? (storyDay === 1 && storyDayRound === 1)
    : roundCount === 1;
  /* 読み方解説は練習と1段目だけ。以後は手がかりメモに事実だけ残す。
     HARDは練習だけ。ストーリーはDAY1が序盤にあたる */
  roundGuide = difficulty === "hard" ? tutorial
    : difficulty === "easy" && gameMode === "quick" ? tutorial || locks <= 1
    : gameMode === "story" ? storyDay === 1
    : tutorial || locks === 0;
  if (gameMode === "story" && typeof storySaveCheckpoint === "function"){
    storySaveCheckpoint("mid");
  }
  nextRoundBtn.classList.add("hidden");
  openBtn.classList.remove("hidden");
  hideGuide();
  hideReveal();
  contents = shuffle(["key", "empty", "trap"]);
  /* 正解はラウンド開始時に確定し、以後は変更しない */
  var dayMood = gameMode === "story"
    ? [null, null, null, "guarded", null, "clingy", "clingy"][storyDay - 1] : null;
  /* 連勝すると警戒し、連敗すると油断する。気分は姿で見えるので公平 */
  var storyWinStreak = 0, storyLoseStreak = 0;
  if (gameMode === "story" && typeof storyState !== "undefined" &&
      storyState && Array.isArray(storyState.dayWins)){
    for (var wi = storyDay - 2; wi >= 0; wi--){
      if (storyState.dayWins[wi] === true) storyWinStreak++;
      else break;
    }
    for (var li = storyDay - 2; li >= 0; li--){
      if (storyState.dayWins[li] === false) storyLoseStreak++;
      else break;
    }
  }
  mood = tutorial ? "careless"
    : (gameMode === "quick" && roundCount === 2) ||
      (gameMode === "story" && storyDay === 1 && storyDayRound === 2)
      ? pick(["guarded", "clingy"])
    : storyWinStreak >= 2 && Math.random() < 0.65 ? "guarded"
    : storyLoseStreak >= 2 && Math.random() < 0.65
      ? pick(["careless", "clingy"])
    : dayMood && Math.random() < 0.55 ? dayMood
    : pick(["careless", "guarded", "clingy"]);
  moodInitial = mood;
  moodShifted = false; moodShiftFrom = null; moodShiftTo = null;
  var shiftChance = difficulty === "hard" ? 0.65
    : gameMode === "story" && storyDay >= 7 ? 0.6 : 0.5;
  moodShiftPlanned = !tutorial && Math.random() < shiftChance &&
    ((gameMode === "quick" && locks === 2) ||
     (gameMode === "story" && (storyDay >= 4 ||
       (difficulty === "hard" && storyDay >= 3))));
  moodShiftAfter = moodShiftPlanned ? pick([1, 2]) : 0;
  buildSpots();
  resetClues();
  clearStageFx();
  $("gameScreen").classList.remove("clues-open");
  $("gameScreen").classList.remove("callout-picking");
  stageBox.classList.remove("mood-careless", "mood-guarded", "mood-clingy",
    "glance-left", "glance-right", "glance-hair", "idle-tilt", "freeze");
  stageBox.classList.add("mood-" + mood);
  setBgmMode(stage() >= 2 ? "stage3" : "game");
  applyRelationship();
  lastInteractAt = Date.now();
  renderClueToggle();
  if ((gameMode === "quick" && roundCount === 1) ||
      (gameMode === "story" && storyDay === 1 && storyDayRound === 1)){
    calloutHitStreak = 0; keyStreak = 0; sameSpotSpecialShown = false;
  }
  /* 開示画像を解除し、このラウンドの気分の表情（欠伸／警戒／甘え）で始める */
  clearActing();
  clearRevealPose();
  setExpression(moodExpression());
  updateButtons();
  scrollToStage();

  var moodNow = mood;
  var introIdx = pickBagIndex("moodIntro." + moodNow, D.moodIntros[moodNow].length);
  var claimSpot = Math.floor(Math.random() * 3);
  var claim = claimFor(claimSpot, tutorial ? 1 : openingHonestRate());
  var claimLineIdx = pickBagIndex("openingClaim." + claim, D.openingClaims[claim].length);
  pushClue({ type: "opening", box: claimSpot, claim: claim, mood: mood, phase: 0 });
  if (gameMode === "story" && typeof storyText === "function"){
    var sd = storyDay, sdr = storyDayRound, smax = storyMaxRounds,
        sdk = storyDayKeys, sdt = storyTarget;
    setPhase(function(){ return storyText("phaseDayRound")(sd, sdr, smax, sdk, sdt); });
    if (tutorial) showGuide("guidePractice", function(){ return t("guidePracticeIntro"); });
  } else if (tutorial){
    setPhasePlain("phaseRoundPractice");
    showGuide("guidePractice", function(){ return t("guidePracticeIntro"); });
  } else if (roundCount === 2){
    setPhasePlain("phaseRound2");
    if (roundGuide)
      showGuide("guideReading", function(){ return t("guideReadingIntro"); });
  } else {
    setPhaseText("phaseRoundN", roundCount);
  }
  /* 記憶セリフ：クイック開始時と、日の最初のラウンドで一度だけ */
  var memoryLine = null;
  if (typeof pickMemoryLine === "function" &&
      ((gameMode === "quick" && roundCount === 1) ||
       (gameMode === "story" && storyDayRound === 1 && storyDay >= 2 &&
        !window.__storyIntroMemoryShown))){
    memoryLine = pickMemoryLine();
  }
  window.__storyIntroMemoryShown = false;
  /* ラウンド開始の気分の演技。選択できる前に基本姿勢へ戻すので、
     頬杖や髪を触る姿が手がかりに化けることはない。
     久しぶりの復帰では、安堵が照れ隠しに漏れる */
  var daysAway = (typeof sessionPrevPlayedAt !== "undefined" && sessionPrevPlayedAt)
    ? (Date.now() - sessionPrevPlayedAt) / 86400000 : 0;
  if (memoryLine && daysAway >= 3 && roundCount <= 1){
    await actBeat("shyhair", 780, null, 1);
  } else if (mood === "careless"){
    await actBeat("cheek", 640, "act-sink");
  } else if (mood === "clingy"){
    await actBeat("shyhair", 640, "act-close", 1);
  } else {
    await actBeat("lean", 520, "act-close");
  }
  clearActing();
  await speak(function(){
    return (memoryLine ? memoryLine + "\n" : "") +
      D.moodIntros[moodNow][introIdx];
  }, { expr: moodExpression(), waitClick: true });
  await speak(function(){
    return fillSpot(D.openingClaims[claim][claimLineIdx], claimSpot);
  }, { expr: moodExpression(), waitClick: true });
  if (gameMode === "story" && typeof maybeStoryHelpAdvice === "function"){
    await maybeStoryHelpAdvice();
  }
  if (gameMode !== "story") setPhaseText("phaseChoose", tutorial);
  busy = false;
  updateButtons();
}

/* ================= 言語切り替え =================
   進行中のラウンド（中身・気分・手がかり・錠前・ハート）はそのままに、
   表示中の文言だけを現在の言語で描き直す。 */
function applyStaticText(){
  document.documentElement.lang = lang;
  document.title = t("docTitle");
  $("lockLabel").textContent = t("lockLabel");
  $("lockGroup").setAttribute("aria-label", t("lockLabel"));
  $("heartLabel").textContent = t("heartLabel");
  $("heartGroup").setAttribute("aria-label", t("heartLabel"));
  $("soundBtn").textContent = t(soundOn ? "soundOn" : "soundOff");
  $("logoImg").alt = t("logoAlt");
  $("titleImg").alt = t("titleAlt");
  poseImg.alt = t("poseAlt");
  $("subtitle").textContent = t("subtitle");
  $("protoNote").textContent = t("protoNote");
  $("howto").innerHTML = t("howtoHtml");
  $("startBtn").textContent = typeof storyText === "function"
    ? storyText("quickBtn") : t("startBtn");
  if (typeof renderStoryTitle === "function") renderStoryTitle();
  renderCollectionButtons();
  renderRecordsButtons();
  refreshAchievementToasts();
  if ($("collectionScreen").classList.contains("show")) renderCollection();
  if ($("recordsScreen").classList.contains("show")) renderRecords();
  $("openingPill").textContent = t("openingPill");
  $("skipBtn").textContent = t("openingSkip");
  $("openingScreen").setAttribute("aria-label", t("openingAria"));
  $("openingDialogue").setAttribute("aria-label", t("dialogueAria"));
  $("openingImg").alt = t("poseAlt");
  stageBox.setAttribute("aria-label", t("stageAria"));
  dialogueBox.setAttribute("aria-label", t("dialogueAria"));
  nextHint.textContent = t(typing ? "typingHint" : "nextHint");
  $("revealTitle").textContent = t("revealTitle");
  $("revealNote").setAttribute("aria-label", t("revealAria"));
  $("provokeName").textContent = t("provokeName");
  $("waitName").textContent = t("waitName");
  $("calloutName").textContent = t("calloutName");
  $("cluesTitle").textContent = t("cluesTitle");
  clueEmpty.textContent = t("clueEmpty");
  $("clueBox").setAttribute("aria-label", t("cluesAria"));
  $("unlockText").textContent = t("unlockText");
  $("roundLabel").textContent = t("roundLabel");
  $("guideSkipBtn").textContent = t("guideSkip");
  $("revealCloseBtn").setAttribute("aria-label", t("revealCloseAria"));
  $("revealReopenBtn").textContent = t("revealReopen");
  if (typeof storyText === "function"){
    $("revealDetailBtn").textContent = storyText(
      $("revealDetail").classList.contains("show")
        ? "revealDetailClose" : "revealDetailOpen");
  }
  renderSettings();
  renderClueToggle();
  $("langJa").classList.toggle("active", lang === "ja");
  $("langJa").setAttribute("aria-pressed", lang === "ja" ? "true" : "false");
  $("langEn").classList.toggle("active", lang === "en");
  $("langEn").setAttribute("aria-pressed", lang === "en" ? "true" : "false");
  nextRoundBtn.textContent = nextBtnKind === "day" && typeof storyText === "function"
    ? storyText("nextDay")
    : t(nextBtnKind === "again" ? "playAgain" : "nextRound");
  $("revealNextBtn").textContent = nextRoundBtn.textContent;
  if (!currentGuide) $("guideLabel").textContent = t("guideReading");
  renderHowtoBtn();
}
function refreshSpots(){
  for (var i = 0; i < 3; i++){
    var spotEl = $("spot" + i);
    if (!spotEl) continue;
    spotEl.setAttribute("aria-label", t("spotAria")(D.spotNames[i]));
    var label = spotEl.querySelector(".spot-label");
    var result = $("spotResult" + i);
    if (result && result.textContent){
      result.textContent = D.contentNames[contents[i]];
      if (label) label.textContent =
        t("revealChip")(D.spotLabels[i], D.contentNames[contents[i]], false);
    } else if (label){
      label.textContent = D.spotLabels[i];
    }
  }
}
function setLang(next){
  if (next !== "ja" && next !== "en") return;
  lang = next;
  D = DATA[lang];
  try { localStorage.setItem("rache-lang", lang); } catch (e) {}
  applyStaticText();
  updateButtons();
  refreshSpots();
  renderClues();
  if (currentPhaseFn) phaseNote.innerHTML = currentPhaseFn();
  renderGuide();
  refreshDialogue();
  if (openingActive){
    if (openingTyping) showOpeningLine();
    else completeOpeningLine();
  }
  if ($("revealNote").classList.contains("show") && lastOpened >= 0){
    showReveal(lastOpened, true);
  }
  renderEndScreen();
}
$("langJa").addEventListener("click", function(){ sfx("select"); setLang("ja"); });
$("langEn").addEventListener("click", function(){ sfx("select"); setLang("en"); });

/* タイトルでは錠前・ハートを隠し、言語と音だけを残す */
function setTitleHud(on){
  $("hud").classList.toggle("title-mode", on);
}
/* 遊び方はタイトルから開ける形（初期は閉じている） */
/* オーバーレイは祖先のtransformに影響されないようbody直下へ移す */
document.body.appendChild($("howto"));
document.body.appendChild($("settingsPop"));
var howtoOpen = false;
function renderHowtoBtn(){
  $("howtoBtn").textContent = t(howtoOpen ? "howtoBtnClose" : "howtoBtn") + (howtoOpen ? " ▴" : " ▾");
  $("howtoBtn").setAttribute("aria-expanded", howtoOpen ? "true" : "false");
  $("howto").hidden = !howtoOpen;
  if (howtoOpen && !$("howtoCloseBtn")){
    var b = document.createElement("button");
    b.id = "howtoCloseBtn"; b.type = "button"; b.className = "big-btn";
    b.textContent = t("howtoBtnClose");
    b.addEventListener("click", function(){ howtoOpen = false; sfx("back"); renderHowtoBtn(); });
    $("howto").prepend(b);
  }
}
$("howtoBtn").addEventListener("click", function(){
  howtoOpen = !howtoOpen;
  sfx(howtoOpen ? "select" : "back");
  renderHowtoBtn();
  if (howtoOpen){
    setTimeout(function(){
      $("howto").scrollIntoView({ behavior: SCROLL_BEHAVIOR, block: "start" });
    }, 60);
  }
});

$("startBtn").addEventListener("click", function(){
  sfx("decide");
  gameMode = "quick";
  runActionCounts = {}; runSpotOpens = [];
  guideSkipped = false;
  hideEndScreen();
  locks = 0; maxHearts = quickMaxHearts(); hearts = maxHearts; roundCount = 0;
  resetBalanceRunState();
  if (typeof loadPatternMemory === "function") loadPatternMemory();
  resetRunStats();
  updateHUD();
  startOpening();
});
buildSpots();
applyStaticText();
renderClues();
updateButtons();
scheduleBlink();
