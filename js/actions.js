
"use strict";
/* ================= 開けた後のネタバレ =================
   3か所の中身、そのラウンドの気分、手がかり1つ1つが
   気分のルール通りだったかを開示する。 */
function clueLabel(clue){
  var name = clue.box >= 0 ? D.spotNames[clue.box] : "";
  if (clue.type === "opening") return t("labelOpening")(name, D.contentNames[clue.claim]);
  if (clue.type === "ask") return t("labelAsk")(name, D.contentNames[clue.claim]);
  if (clue.type === "provoke"){
    return clue.box >= 0 ? t("labelProvoke")(name) : t("labelProvokeVague");
  }
  if (clue.type === "feint") return t("labelFeint")[clue.signal](name);
  if (clue.type === "wait"){
    return clue.box >= 0 ? t("labelWait")(name) : t("labelWaitVague");
  }
  if (clue.type === "advice"){
    return typeof storyText === "function"
      ? storyText("labelAdvice")(name, D.contentNames[clue.claim]) : name;
  }
  if (clue.type === "callout"){
    if (!roundClues[clue.targetIndex]) return t("labelGeneric");
    return clue.hit
      ? t("labelCalloutHit")(clueLabel(roundClues[clue.targetIndex]))
      : t("labelCalloutMiss")(clueLabel(roundClues[clue.targetIndex]));
  }
  return t("labelGeneric");
}
function clueVerdict(clue){
  var name = clue.box >= 0 ? D.spotNames[clue.box] : "";
  var actual = clue.box >= 0 ? contents[clue.box] : null;
  var keyName = D.spotNames[contents.indexOf("key")];
  var clueMood = clue.mood || mood;
  var moodName = D.moodNames[clueMood];
  if (clue.type === "callout"){
    if (clue.hit && roundClues[clue.targetIndex]){
      return { kind: "true", label: t("vCallout"),
               text: t("verdictCalloutHit")(clueLabel(roundClues[clue.targetIndex])) };
    }
    return { kind: "vague", label: t("vCallout"),
             text: t("verdictCalloutMiss")(roundClues[clue.targetIndex]
               ? clueLabel(roundClues[clue.targetIndex]) : "") };
  }
  if (clue.type === "advice"){
    var adviceTrue = clue.claim === actual;
    return { kind: adviceTrue ? "true" : "bluff",
             label: adviceTrue ? t("vTrue") : t("vLie"),
             text: typeof storyText === "function"
               ? storyText("verdictAdvice")(name, D.contentNames[actual], adviceTrue) : "" };
  }
  if (clue.type === "opening" || clue.type === "ask"){
    var note = "";
    if (clue.type === "ask"){
      var opening = null;
      roundClues.forEach(function(c){ if (c.type === "opening") opening = c; });
      if (opening){
        var openingTrue = opening.claim === contents[opening.box];
        var askTrue = clue.claim === actual;
        var contradicts = (opening.box === clue.box && opening.claim !== clue.claim) ||
          (opening.box !== clue.box && opening.claim === clue.claim);
        if (contradicts){
          note = t("noteContradict")(
            openingTrue && !askTrue ? "ask" :
            !openingTrue && askTrue ? "opening" : "both");
        } else if (opening.box === clue.box && opening.claim === clue.claim){
          note = askTrue ? t("noteAgreeTrue") : t("noteAgreeLie");
        }
      }
    }
    if (clue.claim === actual){
      return { kind: "true", label: t("vTrue"),
               text: t("verdictClaimTrue")(name, D.contentNames[actual], note) };
    }
    return { kind: "bluff", label: t("vLie"),
             text: t("verdictClaimLie")(name, D.contentNames[actual], note) };
  }
  if (clue.type === "provoke"){
    if (clue.box < 0){
      return { kind: "vague", label: t("vNoInfo"), text: t("verdictProvokeVague") };
    }
    if (actual === provokeTargetContent(clueMood)){
      return { kind: "true", label: t("vRule"),
               text: t("verdictProvokeRule")(name, D.contentNames[actual], moodName) };
    }
    return { kind: "bluff", label: t("vOff"),
             text: t("verdictProvokeOff")(name, D.contentNames[actual], moodName,
               D.contentNames[provokeTargetContent(clueMood)]) };
  }
  if (clue.type === "wait"){
    if (clue.box < 0){
      return { kind: "vague", label: t("vNoInfo"), text: t("verdictWaitVague") };
    }
    if (clueMood === "guarded"){
      if (actual !== "key"){
        return { kind: "true", label: t("vRule"),
                 text: t("verdictWaitRuleOff")(name, D.contentNames[actual], keyName) };
      }
      return { kind: "bluff", label: t("vOff"), text: t("verdictWaitOffGuarded")(name) };
    }
    if (actual === "key"){
      return { kind: "true", label: t("vRule"), text: t("verdictWaitRuleKey")(name, moodName) };
    }
    return { kind: "bluff", label: t("vOff"),
             text: t("verdictWaitOff")(name, D.contentNames[actual], keyName, moodName) };
  }
  if (clue.type === "feint"){
    if (clue.signal === "neutral"){
      if (actual === "empty"){
        return { kind: "true", label: t("vTrue"), text: t("verdictFeintNeutralEmpty")(name) };
      }
      return { kind: "vague", label: t("vHidden"),
               text: t("verdictFeintNeutralHidden")(name, D.contentNames[actual]) };
    }
    var ruleContent = clue.signal === "stop" ? feintStopContent(clueMood)
      : (feintStopContent(clueMood) === "key" ? "trap" : "key");
    var signalWord = t("signalWords")[clue.signal];
    if (actual === ruleContent){
      return { kind: "true", label: t("vRule"),
               text: t("verdictFeintRule")(name, D.contentNames[actual], moodName, signalWord) };
    }
    return { kind: "bluff", label: t("vOff"),
             text: t("verdictFeintOff")(name, D.contentNames[actual], moodName,
               D.contentNames[ruleContent], signalWord) };
  }
  return { kind: "vague", label: t("vNoInfo"), text: t("verdictGeneric") };
}
/* その手がかりが、気分のルールで読んだときに
   「どの場所が鍵らしいか」をどれだけ指していたか */
function clueKeyScore(clue){
  var scores = [0, 0, 0];
  if (clue.box < 0 || clue.type === "callout") return scores;
  var clueMood = clue.mood || mood;
  if (clue.type === "feint"){
    if (clue.signal === "stop"){
      scores[clue.box] = clueMood === "careless" ? 2.5 : -2.5;
    } else if (clue.signal === "encourage"){
      scores[clue.box] = clueMood === "careless" ? -2.5 : 2.5;
    } else {
      scores[clue.box] = -1.2;
    }
  } else if (clue.type === "provoke"){
    scores[clue.box] = clueMood === "clingy" ? -1.6 : 1.6;
  } else if (clue.type === "wait"){
    scores[clue.box] = clueMood === "guarded" ? -1.4 : 1.4;
  } else if (clue.claim){
    var weight = clue.type === "advice" ? 1.6 : clue.type === "ask" ? 1.2 : 0.75;
    scores[clue.box] = clue.claim === "key" ? weight : -weight;
  }
  return scores;
}
/* 開けた場所が、このラウンドの気分の読み方で手がかりが
   一番鍵らしく指していた場所と一致していたか（行動なしの勘は数えない） */
/* イカサマ指摘の結果まで含めた読みのスコア。
   当たれば暴いた手がかりを逆に読み、空振りなら
   その時点までの手がかりが全部本当・ルール通りだと強まる */
function effectiveClueScores(){
  var scores = [0, 0, 0];
  roundClues.forEach(function(clue){
    var s = clueKeyScore(clue);
    for (var j = 0; j < 3; j++) scores[j] += s[j];
  });
  roundClues.forEach(function(clue, idx){
    if (clue.type !== "callout") return;
    if (clue.hit && roundClues[clue.targetIndex]){
      var ts = clueKeyScore(roundClues[clue.targetIndex]);
      for (var j = 0; j < 3; j++) scores[j] -= 2 * ts[j];
    } else if (!clue.hit && roundClues[clue.targetIndex]){
      /* 外れても分かるのは、選んだ手がかりが本当だったことだけ */
      var ms = clueKeyScore(roundClues[clue.targetIndex]);
      for (var k = 0; k < 3; k++) scores[k] += 0.8 * ms[k];
    }
  });
  return scores;
}
function readHerMood(opened){
  if (actionsUsed() <= 0) return false;
  var scores = effectiveClueScores();
  return scores[opened] > 0 &&
    scores[opened] >= scores[0] && scores[opened] >= scores[1] && scores[opened] >= scores[2];
}
function showReveal(opened, keepGuide){
  lastOpened = opened;
  if (!keepGuide) hideGuide();
  var keySpot = contents.indexOf("key");
  var openedContent = contents[opened];
  var used = roundClues.filter(function(c){ return c.type !== "opening"; }).length;
  var feintUsedClue = roundClues.some(function(c){ return c.type === "feint"; });
  var moodName = moodShifted
    ? D.moodNames[moodShiftFrom] + " → " + D.moodNames[moodShiftTo]
    : D.moodNames[mood];

  var contentsEl = $("revealContents");
  contentsEl.innerHTML = "";
  for (var i = 0; i < 3; i++){
    var chip = document.createElement("span");
    chip.className = "reveal-chip " + contents[i] + (i === opened ? " opened" : "");
    chip.textContent = t("revealChip")(D.spotLabels[i], D.contentNames[contents[i]], i === opened);
    contentsEl.appendChild(chip);
  }
  $("revealMood").innerHTML = moodShifted
    ? t("revealMoodShiftHead")(D.moodNames[moodShiftFrom], D.moodNames[moodShiftTo])
    : t("revealMoodHead")(moodName);
  $("revealMoodDetail").innerHTML = moodShifted
    ? t("revealMoodRuleLabel")(0, D.moodNames[moodShiftFrom]) + D.moodRules[moodShiftFrom] + "<br>" +
      t("revealMoodRuleLabel")(1, D.moodNames[moodShiftTo]) + D.moodRules[moodShiftTo]
    : D.moodRules[mood];
  $("revealShort").textContent = typeof storyText === "function"
    ? storyText("revealShort")(openedContent, D.spotNames[keySpot],
        D.spotNames[opened], moodName)
    : "";
  var detailBtn = $("revealDetailBtn");
  detailBtn.textContent = typeof storyText === "function"
    ? storyText($("revealDetail").classList.contains("show") ? "revealDetailClose" : "revealDetailOpen")
    : "詳しく見る";
  detailBtn.setAttribute("aria-expanded",
    $("revealDetail").classList.contains("show") ? "true" : "false");
  /* RACHEの悔しがり（鍵）／得意げ（空・罠）の一言。番号で保持し言語切替でも同じ台詞 */
  $("revealRache").textContent = revealLineKind
    ? (lang === "ja"
        ? "RACHE「" + D[revealLineKind][revealLineIdx] + "」"
        : "RACHE: \u201C" + D[revealLineKind][revealLineIdx] + "\u201D")
    : "";

  var list = $("revealList");
  list.innerHTML = "";
  var scores = effectiveClueScores();
  roundClues.forEach(function(clue){
    var verdict = clueVerdict(clue);
    var li = document.createElement("li");
    if (moodShifted){
      var phaseTag = document.createElement("span");
      phaseTag.className = "mood-phase-tag";
      phaseTag.textContent = t("revealClueMood")(clue.phase === 1 ? 1 : 0,
        D.moodNames[clue.mood || mood]);
      li.appendChild(phaseTag);
    }
    var badge = document.createElement("span");
    badge.className = "verdict " + verdict.kind;
    badge.textContent = verdict.label;
    li.appendChild(badge);
    li.appendChild(document.createTextNode(
      clueLabel(clue) + " ― " + verdict.text +
      (clue.exposed ? t("revealExposedSuffix") : "")));
    list.appendChild(li);
  });

  var bestSpot = 0;
  for (var k = 1; k < 3; k++) if (scores[k] > scores[bestSpot]) bestSpot = k;
  var keyClue = null;
  roundClues.forEach(function(clue){
    if (keyClue) return;
    if (clueVerdict(clue).kind === "true" && clueKeyScore(clue)[keySpot] > 0) keyClue = clue;
  });
  var bluffClues = roundClues.filter(function(clue){
    return !clue.exposed && clueVerdict(clue).kind === "bluff" && clueKeyScore(clue)[opened] > 0;
  });
  var trapWarning = null;
  roundClues.forEach(function(clue){
    if (trapWarning) return;
    if (openedContent === "trap" && clueVerdict(clue).kind === "true" &&
        clue.box === opened && clueKeyScore(clue)[opened] < 0) trapWarning = clue;
  });

  var conclusion;
  if (openedContent === "key"){
    if (used === 0){
      conclusion = t("conclKeyLuck");
    } else if (scores[opened] > 0 && bestSpot === opened){
      conclusion = t("conclKeyRead")(D.spotNames[opened],
        keyClue ? clueLabel(keyClue) : null, moodName);
    } else {
      conclusion = t("conclKeyLuckBig")(
        scores[bestSpot] > 0 ? D.spotNames[bestSpot] : null,
        D.spotNames[opened], moodName);
    }
    if (earlyThisRound){
      conclusion += healedThisRound ? t("conclHealed") : t("conclEarlyFull");
    }
  } else {
    conclusion = t("conclKeyWas")(D.spotNames[keySpot]);
    if (used === 0){
      conclusion += t("conclNoActions");
    } else if (trapWarning){
      conclusion += t("conclTrapWarning")(clueLabel(trapWarning), D.spotNames[opened],
        keyClue ? clueLabel(keyClue) : null);
    } else if (bluffClues.length && scores[opened] >= scores[keySpot]){
      conclusion += t("conclBluff")(D.spotNames[opened],
        t("joinAnd")(bluffClues.map(clueLabel)),
        keyClue ? clueLabel(keyClue) : null);
    } else if (scores[keySpot] > scores[opened] && keyClue){
      conclusion += t("conclKeyClue")(clueLabel(keyClue), D.spotNames[opened],
        D.spotNames[keySpot], moodName);
    } else {
      conclusion += t("conclSplit");
    }
    if (!feintUsedClue && used > 0){
      conclusion += t("conclFeintHint");
    }
    if (tutorial){
      conclusion += t("conclTutorialHint");
    }
  }
  $("revealConclusion").innerHTML = conclusion;
  if (!keepGuide){
    $("revealDetail").classList.remove("show");
    var db = $("revealDetailBtn");
    db.textContent = typeof storyText === "function" ? storyText("revealDetailOpen") : "詳しく見る";
    db.setAttribute("aria-expanded", "false");
  }
  /* まず彼女のリアクションを見せてから、解説を出す */
  if (window.__revealTimer) clearTimeout(window.__revealTimer);
  if (keepGuide || reduceMotion){
    $("revealNote").classList.add("show");
  } else {
    window.__revealTimer = setTimeout(function(){
      $("revealNote").classList.add("show");
    }, 2100); /* 解説が彼女のリアクションをすぐ覆わないように */
  }
}
function hideReveal(){
  if (window.__revealTimer) clearTimeout(window.__revealTimer);
  $("revealNote").classList.remove("show");
  $("revealReopenBtn").classList.remove("show");
  $("revealNextBtn").classList.add("hidden");
  $("revealDetail").classList.remove("show");
}
$("revealDetailBtn").addEventListener("click", function(){
  var detail = $("revealDetail");
  var open = detail.classList.toggle("show");
  this.textContent = typeof storyText === "function"
    ? storyText(open ? "revealDetailClose" : "revealDetailOpen") : "詳しく見る";
  this.setAttribute("aria-expanded", open ? "true" : "false");
  sfx(open ? "select" : "back");
});

/* ================= 行動 ================= */
function spendAction(action){
  actionsLeft--;
  actionCounts[action] = (actionCounts[action] || 0) + 1;
  runActionCounts[action] = (runActionCounts[action] || 0) + 1;
  roundActions.push(action);
  if (typeof memoryOnAction === "function") memoryOnAction(action);
  updateButtons();
}
function afterActionNote(){
  var left = actionsLeft, usedFeint = feintUsed, tut = tutorial, used = actionsUsed();
  var cState = calloutState();
  setPhase(function(){ return t("phaseAfterAction")(left, usedFeint, tut, used, cState); });
}
/* 3段目：予定された行動回数の後に一度だけ気分が変わる。
   台詞と表情で知らせ、以後の反応は新しい気分のルールに従う */
async function maybeShiftMood(){
  if (tutorial || moodShifted || !moodShiftPlanned) return;
  if (actionsUsed() !== moodShiftAfter || actionsLeft <= 0 || resolved) return;
  moodShiftFrom = mood;
  mood = pick(["careless", "guarded", "clingy"].filter(function(m){ return m !== mood; }));
  moodShiftTo = mood;
  moodShifted = true;
  renderClues();
  afterActionNote();
  playStageFx("mood");
  sfx("moodShift");
  stageBox.classList.remove("mood-careless", "mood-guarded", "mood-clingy");
  stageBox.classList.add("mood-" + mood);
  await freezeBeat(320);
  /* 気分が変わる瞬間を姿で見せる：油断=頬杖／警戒=乗り出す／甘え=髪を触る */
  await actBeat(mood === "careless" ? "cheek" : mood === "guarded" ? "lean" : "shyhair",
    620, mood === "guarded" ? "act-close" : mood === "careless" ? "act-sink" : null,
    mood === "clingy" ? 1 : 0);
  var newMood = mood;
  var lineIdx = pickBagIndex("moodShift." + newMood, D.moodShiftLines[newMood].length);
  await speak(function(){ return D.moodShiftLines[newMood][lineIdx]; },
    { expr: moodExpression(), waitClick: true });
}

feintBtn.addEventListener("click", async function(){
  if (busy || resolved || actionsLeft <= 0 || selected < 0 || feintUsed) return;
  var spot = selected, content = contents[spot];
  feintUsed = true;
  busy = true; spendAction("feint");
  scrollToStage();
  sfx("feint");
  var spotEl = $("spot" + spot);
  spotEl.classList.add("feinting");
  setTimeout(function(){ spotEl.classList.remove("feinting"); }, 650);

  var signal;
  if (tutorial){
    signal = feintRuleSignal(content);
  } else if (content === "empty"){
    var r = Math.random(), nq = FEINT_EMPTY_NEUTRAL[stage()];
    signal = r < nq ? "neutral" : (r < nq + (1 - nq) / 2 ? "stop" : "encourage");
  } else {
    var r2 = Math.random(), q = adjQ(FEINT_Q[stage()], "feint");
    var rule = feintRuleSignal(content);
    var opposite = rule === "stop" ? "encourage" : "stop";
    signal = r2 < q ? rule : (r2 < q + 0.12 ? "neutral" : opposite);
  }
  var expr = signal === "stop" ? "startle" : signal === "encourage" ? "laugh" : "cheek";
  /* 選ぶふりへの反応：止める=固まって目を見開く／勧める=余裕の笑みで近づく／
     薄い=頬杖で退屈そうに。反応そのものが手がかりなので、姿で先に見せる */
  if (signal === "stop"){
    setExpression("startle"); setActing("act-recoil", 0);
    await freezeBeat(340);
  } else if (signal === "encourage"){
    setExpression("laugh"); setActing("act-close", 0);
    await skippableWait(320);
  } else {
    setExpression("cheek"); setActing("act-sink", 0);
    await skippableWait(320);
  }
  await glance(spot, 560, true);
  pushClue({ type: "feint", box: spot, signal: signal, mood: mood, phase: moodShifted ? 1 : 0 });
  var gestureIdx = pickBagIndex("feintGesture." + signal, D.feintGestures[signal].length);
  var lineIdx = pickBagIndex("feintReaction." + signal, D.feintReactions[signal].length);
  var spotGestureIdx = typeof spotGestureIndex === "function"
    ? spotGestureIndex("feint", spot) : -1;
  await speak(function(){
    return (spotGestureIdx >= 0
      ? spotGestureText("feint", spot, spotGestureIdx)
      : D.feintGestures[signal][gestureIdx]) +
      D.feintReactions[signal][lineIdx];
  }, { expr: expr, waitClick: true });
  if (typeof maybeStoryActionReaction === "function") await maybeStoryActionReaction("feint");
  if (typeof maybeAdaptWarning === "function") await maybeAdaptWarning("feint");
  if (typeof maybePatternReaction === "function") await maybePatternReaction("feint");
  actionGuide(function(){
    var guide = t("guideFeint")[signal];
    return guide ? guide(D.spotNames[spot], tutorial) : "";
  });
  await maybeShiftMood();
  clearActing(); setExpression(moodExpression());
  busy = false; updateButtons(); afterActionNote();
});

askBtn.addEventListener("click", async function(){
  if (busy || resolved || actionsLeft <= 0 || selected < 0) return;
  var spot = selected;
  var fatigue = fatigueOf("ask");
  busy = true; spendAction("ask");
  scrollToStage();
  sfx("ask");
  var honest = tutorial ? 1 : Math.max(0.3, Math.min(0.88, (ASK_HONEST[stage()] + diffAdj() - adaptPenalty("ask")) * (1 - fatigue) + (1 / 3) * fatigue));
  var claim = claimFor(spot, honest);
  var moodRead = askMoodPair(moodShifted ? 1 : 0);
  await glance(spot, 400);
  /* 質問への反応：首を傾けて、言葉を選ぶ間。答えの真偽は姿に出さない */
  await actBeat("normal", 460,
    Math.random() < 0.5 ? "act-tilt-l" : "act-tilt-r");
  pushClue({ type: "ask", box: spot, claim: claim, mood: mood, moodPair: moodRead.pair, phase: moodShifted ? 1 : 0 });
  var gestureIdx = pickBagIndex("askGesture", D.askGestures.length);
  var lineIdx = pickBagIndex("askAnswer." + claim, D.askAnswers[claim].length);
  var askFatigue = !tutorial && fatigue > 0 && Math.random() < 0.6;
  var askFatigueIdx = askFatigue
    ? pickBagIndex("askFatigue", D.askFatigueLines.length) : 0;
  var generatedAsk = Math.random() < 0.3 ? generateLine("ask") : null;
  await speak(function(){
    return D.askGestures[gestureIdx] +
      (askFatigue ? D.askFatigueLines[askFatigueIdx] : "") +
      fillSpot(D.askAnswers[claim][lineIdx], spot) +
      (moodRead.isNew ? "\n" + t("askMoodLine")(moodPairText(moodRead.pair)) : "") +
      (generatedAsk ? "\n" + generatedAsk() : "");
  }, { expr: "normal", waitClick: true });
  actionGuide(function(){ return t("guideAsk"); });
  if (typeof maybeStoryActionReaction === "function") await maybeStoryActionReaction("ask");
  if (typeof maybeAdaptWarning === "function") await maybeAdaptWarning("ask");
  if (typeof maybePatternReaction === "function") await maybePatternReaction("ask");
  await maybeShiftMood();
  clearActing(); setExpression(moodExpression());
  busy = false; updateButtons(); afterActionNote();
});

provokeBtn.addEventListener("click", async function(){
  if (busy || resolved || actionsLeft <= 0) return;
  var fatigue = fatigueOf("provoke");
  busy = true; spendAction("provoke");
  scrollToStage();
  sfx("provoke");
  if (!tutorial && Math.random() < Math.min(0.85, fatigue + adaptPenalty("provoke") * 0.8)){
    pushClue({ type: "provoke", box: -1, claim: null, mood: mood, phase: moodShifted ? 1 : 0 });
    var vagueIdx = pickBagIndex("provokeVague", D.provokeVague.length);
    await speak(function(){ return D.provokeVague[vagueIdx]; },
      { expr: "pout", waitClick: true, actCls: "act-away" });
  } else {
    var targetSpot = contents.indexOf(provokeTargetContent());
    var spot;
    if (tutorial){
      spot = targetSpot;
    } else {
      var q = adjQ(PROVOKE_Q[stage()], "provoke") * (1 - fatigue) + (1 / 3) * fatigue;
      spot = Math.random() < q ? targetSpot
        : pick([0, 1, 2].filter(function(i){ return i !== targetSpot; }));
    }
    await glance(spot, 560, true);
    pushClue({ type: "provoke", box: spot, mood: mood, phase: moodShifted ? 1 : 0 });
    var leadIdx = pickBagIndex("provokeLead", D.provokeLeads.length);
    var slipIdx = pickBagIndex("provokeSlip", D.provokeSlips.length);
    var provokeGestureIdx = typeof spotGestureIndex === "function"
      ? spotGestureIndex("provoke", spot) : -1;
    var generatedProvoke = Math.random() < 0.3 ? generateLine("provoke") : null;
    await speak(function(){
      return (provokeGestureIdx >= 0
        ? spotGestureText("provoke", spot, provokeGestureIdx) : "") +
        D.provokeLeads[leadIdx] +
        fillSpot(D.provokeSlips[slipIdx], spot) +
        (generatedProvoke ? "\n" + generatedProvoke() : "");
    }, { expr: "lean", waitClick: true, actCls: "act-close" });
    if (typeof maybeStoryActionReaction === "function") await maybeStoryActionReaction("provoke");
    if (typeof maybeAdaptWarning === "function") await maybeAdaptWarning("provoke");
    if (typeof maybePatternReaction === "function") await maybePatternReaction("provoke");
    actionGuide(function(){ return t("guideProvoke")(D.spotNames[spot], tutorial); });
  }
  await maybeShiftMood();
  clearActing(); setExpression(moodExpression());
  busy = false; updateButtons(); afterActionNote();
});

waitBtn.addEventListener("click", async function(){
  if (busy || resolved || actionsLeft <= 0) return;
  var fatigue = fatigueOf("wait");
  busy = true; spendAction("wait");
  scrollToStage();
  sfx("wait");
  if (!tutorial && Math.random() < Math.min(0.85, fatigue + adaptPenalty("wait") * 0.5)){
    pushClue({ type: "wait", box: -1, mood: mood, phase: moodShifted ? 1 : 0 });
    var vagueIdx = pickBagIndex("waitVague", D.waitVague.length);
    await speak(function(){ return D.waitVague[vagueIdx]; },
      { expr: "sleepy", waitClick: true, actCls: "act-sink act-sigh" });
  } else {
    var keySpot = contents.indexOf("key");
    var gaze;
    if (tutorial){
      gaze = keySpot;
    } else if (Math.random() < waitMisleadProb()){
      /* 待つことに慣れて、視線でわざと誘導する（指摘で暴ける） */
      gaze = pick([0, 1, 2].filter(function(i){ return i !== keySpot; }));
    } else if (mood === "guarded"){
      /* 警戒：視線はわざと鍵を外す（たまに鍵を見てしまう） */
      var keyProb = ((1 - adjQ(GAZE_Q[stage()], "wait")) / 2) * (1 - fatigue) + (1 / 3) * fatigue;
      gaze = Math.random() < keyProb ? keySpot
        : pick([0, 1, 2].filter(function(i){ return i !== keySpot; }));
    } else {
      var q = adjQ(GAZE_Q[stage()], "wait") * (1 - fatigue) + (1 / 3) * fatigue;
      gaze = Math.random() < q ? keySpot
        : pick([0, 1, 2].filter(function(i){ return i !== keySpot; }));
    }
    /* 間を置いてから視線が動く。警戒の日は一瞬固まってから
       わざと外すので、芝居がかった間と光になる（答えは指さない）。
       視線の先は光らせ、台詞の地の文でも場所名を必ず出す */
    var guarded = mood === "guarded";
    if (guarded){ setExpression("lean"); await freezeBeat(340); }
    else await skippableWait(320);
    showGazeSpot(gaze, guarded);
    await glance(gaze, 1500, true);
    pushClue({ type: "wait", box: gaze, mood: mood, phase: moodShifted ? 1 : 0 });
    var gestureKind = guarded ? "guarded" : gaze === 2 ? "hair" : "plain";
    var gestureArr = guarded ? D.waitGuardedGestures
      : gaze === 2 ? D.waitHairGestures : D.waitGestures;
    var gestureIdx = pickBagIndex("waitGesture." + gestureKind, gestureArr.length);
    var lineIdx = pickBagIndex("waitLine", D.waitLines.length);
    var generatedWait = Math.random() < 0.4 ? generateLine("wait") : null;
    await speak(function(){
      var arr = gestureKind === "guarded" ? D.waitGuardedGestures
        : gestureKind === "hair" ? D.waitHairGestures : D.waitGestures;
      return fillSpot(arr[Math.min(gestureIdx, arr.length - 1)], gaze) +
        (generatedWait ? generatedWait() : D.waitLines[lineIdx]);
    }, { expr: guarded ? "lean" : "sleepy", waitClick: true,
         actCls: guarded ? "act-close" : "act-tap" });
    if (typeof maybeStoryActionReaction === "function") await maybeStoryActionReaction("wait");
    if (typeof maybeAdaptWarning === "function") await maybeAdaptWarning("wait");
    if (typeof maybePatternReaction === "function") await maybePatternReaction("wait");
    actionGuide(function(){ return t("guideWait")(D.spotNames[gaze], tutorial); });
  }
  await maybeShiftMood();
  clearActing(); setExpression(moodExpression());
  busy = false; updateButtons(); afterActionNote();
});

/* イカサマ指摘：まず疑わしい手がかりを1つ選ぶ。選ぶまでは行動を消費しない。
   判定は選んだ手がかりだけ。他の手がかりの真偽は確定しない */
calloutBtn.addEventListener("click", function(){
  if (calloutPicking){
    if (typeof cancelCalloutPick === "function") cancelCalloutPick();
    return;
  }
  if (busy || resolved || actionsLeft <= 0 || calloutState() !== "ready") return;
  if (typeof startCalloutPick === "function") startCalloutPick();
});
