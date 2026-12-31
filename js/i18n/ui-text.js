
"use strict";
/* ============================================================
   UI文言（日本語／英語）
   ============================================================ */
var UI = {
ja: {
  docTitle: "RACHE：LIAR'S LOCK（ラチェと嘘つきの鍵）",
  lockLabel: "心の錠前", heartLabel: "ハート",
  soundOn: "音 ON", soundOff: "音 OFF",
  logoAlt: "RACHE ロゴ", titleAlt: "大きな歯車に腰掛けて頬杖をつくRACHEの全身", poseAlt: "RACHE",
  subtitle: "ラチェと嘘つきの鍵",
  protoNote: "鍵穴の向こうで、嘘つきの管理人と3つの隠し場所。",
  howtoBtn: "遊び方", howtoBtnClose: "遊び方を閉じる",
  howtoHtml:
    '<h2>勝ち方</h2>' +
    '<p>鍵は<b>右手・左手・髪の中</b>のどこか。残りは空と<span class="trap-word"><b>罠</b></span>。鍵を3回当てると本音が聞ける。罠でハート−1、0で終了。QUICKの練習ラウンドは錠前・ハートに計上しない。</p>' +
    '<h2>流れ</h2>' +
    '<ul><li>RACHEの<b>様子</b>を見る（気分で反応の意味が変わる）</li>' +
    '<li>場所を選ぶ（選ぶだけでは開かない）</li>' +
    '<li><b>行動3回まで</b>で手がかりを集める</li>' +
    '<li>一番鍵らしい場所を開ける。行動1回で、手がかりが指した場所を当てると<b>ハート+1</b>（QUICKは1プレイ1回、STORYは1日1回）</li></ul>' +
    '<h2>様子と反応</h2>' +
    '<div class="mood-table">' +
    '<div class="mood-row"><span class="mood-look">欠伸して、気が緩んでいる</span><br>視線→<b>鍵</b>／挑発で避ける→<b>鍵</b>／選ぶふりで止める→<b>鍵</b></div>' +
    '<div class="mood-row"><span class="mood-look">身構えて、目つきが鋭い</span><br>視線は<b>鍵を外す</b>／挑発で避ける→<b>鍵</b>／選ぶふりで止める→<span class="trap-word"><b>罠</b></span></div>' +
    '<div class="mood-row"><span class="mood-look">距離が近くて、そわそわ</span><br>視線→<b>鍵</b>／挑発で避ける→<span class="trap-word"><b>罠</b></span>／選ぶふりで止める→<span class="trap-word"><b>罠</b></span></div>' +
    '</div>' +
    '<p>反応は傾向で、確定ではない。違う種類の手がかりを合わせよう。待機中の仕草は手がかりではない。</p>' +
    '<h2>行動</h2>' +
    '<ul><li><b>選ぶふり</b>（1回だけ）：一番強い反応。止める／勧めるの意味は気分で逆</li>' +
    '<li><b>質問する</b>：中身を聞く。様子が2択に絞れる</li>' +
    '<li><b>挑発する</b>：避けている場所を口走る</li>' +
    '<li><b>黙って待つ</b>：視線の先が光る</li>' +
    '<li><b>イカサマ指摘</b>（2段目から）：手がかり2つ集めて、疑わしい1つを指摘。QUICKは1プレイ1回、STORYは1日1回だけ使える切り札</li></ul>' +
    '<p>解説は練習と1段目（EASYは2段目まで）だけ。以後は手がかりメモに事実だけ残る。同じ行動・同じ行動順の繰り返しは、彼女に覚えられて反応が薄くなる。順番を変えると記憶も薄れる。</p>' +
    '<h2>錠前が開くと</h2>' +
    '<ul><li><b>2段目</b>：イカサマ指摘が解禁</li>' +
    '<li><b>3段目</b>：途中で気分が変わることがある（台詞で知らせる）</li>' +
    '<li>開くほど、距離が近づく</li></ul>' +
    '<h2>モード・難易度</h2>' +
    '<p><b>STORY</b>は7晩、ハート3つ。選択で結末が変わる。<b>QUICK</b>は錠前3つ。EASYはハート3つ・解説長め、NORMAL/HARDはハート2つ。HARDは解説なし・気分変化が強く、空2連続でハート−1。</p>' +
    '<h2>その他</h2>' +
    '<p>本音図鑑（全20）・記録・実績はタイトルから。音量は設定から。</p>' +
    '<h2>キー</h2>' +
    '<p><b>1・2・3</b>場所／<b>F</b>選ぶふり <b>A</b>質問 <b>P</b>挑発 <b>W</b>待つ <b>C</b>指摘／<b>Enter・Space</b>台詞送り</p>',
  startBtn: "彼女の前に座る",
  openingPill: "オープニング", openingSkip: "スキップ ▸▸",
  openingBegin: "はじめる ▸", openingAria: "オープニング。タップで台詞を進める",
  stageAria: "RACHEの隠し場所", dialogueAria: "台詞を進める", nextHint: "つぎへ ▸",
  typingHint: "タップで全文 ▸", roundLabel: "ラウンド",
  settingsBtn: "設定", settingsAria: "設定", textSpeedLabel: "文字の速さ",
  speedNames: { instant: "一括", fast: "速い", normal: "普通", slow: "ゆっくり" },
  motionLabel: "演出を軽くする",
  soundLabel: "音", bgmLabel: "BGMの音量", seLabel: "効果音の音量", muteLabel: "ミュート",
  clueToggleOpen: "手がかり", clueToggleClose: "閉じる",
  guideSkip: "解説を閉じる",
  revealCloseAria: "ネタバレを閉じる", revealReopen: "ネタバレを見る",
  boredLines: [
    "……まだ？　あたしの顔、そんなに面白い？",
    "考えてるフリ？　……寝てないよね、あんた。",
    "ねえ。指、動いてないよ。……迷ってる顔も悪くないけど。",
    "ふぁ……。あんたが悩むほど、あたしは暇になるんだけど。",
    "……見つめ合ってるだけじゃ、鍵は出てこないよ。",
    "どうしたの。あたしの嘘、そんなに難しい？"
  ],
  boredLinesLate: [
    "……まだいるんだ。……別に、急かしてないけど。……ちょっとだけ、待ってる。",
    "ねえ。あんたが悩んでる顔、もう見慣れた。……嫌いじゃないよ。",
    "……次も来るんでしょ。だったら、早く決めて。……あ、いや。ゆっくりでいい。",
    "ふふ。あたしに見惚れてる？　……冗談。……半分だけ。"
  ],
  guidePractice: "練習中", guideReading: "読み方",
  revealTitle: "ネタバレ", revealAria: "開けた後のネタバレ",
  revealMoodHead: function(name){ return "今回の気分：<span class=\"mood-name\">" + name + "</span>"; },
  feintNameNone: "選ぶふりをする",
  feintName: function(name){ return "「" + name + "、見せて」と迫るふり"; },
  askNameNone: "質問する",
  askName: function(name){ return "「" + name + "には何がある？」"; },
  provokeName: "挑発する", provokeDesc: "意地になって、避けている場所を口走る。避けるのが鍵か罠かは気分次第。",
  waitName: "黙って待つ", waitDesc: "視線が向く場所が光る。鍵を見る日と、わざと外す日がある。",
  calloutName: "イカサマ指摘",
  calloutDescReady: "",
  calloutDescLockedQuick: "錠前1段で解禁",
  calloutDescLockedStory: "DAY2で解禁",
  calloutDescNeedClue: "手がかり2つで解禁",
  calloutDescNeedSuspect: "指摘できる手がかりなし",
  calloutDescNoActions: "行動なし",
  calloutDescUsed: "使用済み（1回まで）",
  calloutTip: "疑わしい手がかりを1つ指摘する。当たればその手がかりだけ嘘、外れれば本当。手がかり2つ集めてから。QUICKは1プレイ1回、STORYは1日1回だけの切り札。",
  noActionsReason: "行動なし",
  actHelpLabel: function(name){ return name + "の説明"; },
  cluesTitle: "手がかり",
  cluesSubGuide: "→は読み方",
  cluesSubFacts: function(calloutUnlocked){ return "事実だけ"; },
  clueEmpty: "まだ何もない。",
  cluesAria: "このラウンドの手がかり",
  unlockText: "錠前が開いた",
  actionLabel: function(left){ return left > 0 ? "行動 あと" + left + "回" : "行動はここまで"; },
  chooseSpot: "場所を選んでね",
  spotOpen: ["右手を開く", "左手を開く", "髪を見せて"],
  feintDescUsed: "使用済み（1回まで）",
  feintDescReady: "迫るふりをして反応を見る。一番強い手がかり。止める／勧めるの意味は気分で逆になる。1ラウンド1回。",
  feintDescNone: "場所を選んでね",
  askDesc: "中身を聞く。答えは嘘のことも。答え方で様子が2択に絞れる。",
  askDescNone: "場所を選んでね",
  spotAria: function(name){ return name + "を選ぶ"; },
  nextRound: "次のラウンドへ", playAgain: "もう一度遊ぶ",
  endClearTitle: "心の錠前が、開いた",
  endBadTitle: "今日は、ここまで",
  endClearAlt: "照れながら、掌の金の鍵を差し出すRACHE",
  endBadAlt: "立ち上がって振り返り、手を振るRACHE",
  endStoryBadAlt: "深い紫の部屋で頬杖をつき、半目で気だるげに小さく手を振るRACHE。机には金の鍵とカードとサイコロ",
  endNormalAlt: "少し冷たい薄紫の光の中で、頬杖をつきながら反対の手で小さく手を振り、寂しそうに微笑むRACHEの大写し。机にはマグカップが一つと本とランタン、隅に小さな鍵",
  endFriendAlt: "暖かい橙の光の中で、机に両肘をついて身を乗り出し、両手で頬を支えて微笑むRACHEの大写し。机には湯気の立つ二つのマグカップ",
  endTrueAlt: "朝の光の中で、胸の前で金の鍵を両手に抱え、涙ぐんで照れ笑いするRACHEの大写し。机には湯気の立つ二つのマグカップと本とランタン",
  endLocks: function(locks){ return "心の錠前 " + locks + " / 3段"; },
  endRecordTitle: "今回の記録",
  endReplayClear: "もう一回だけ",
  endReplayBad: "もう一回挑む",
  endBackToTitle: "タイトルへ戻る",
  collectionBtn: function(count, total){ return "本音図鑑 " + count + "/" + total; },
  collectionTitle: "本音コレクション",
  collectionAria: "本音コレクション図鑑",
  collectionRate: function(count, total){ return count + " / " + total; },
  collectionNote: "クリアのたび、本音が1つ残る。全20。",
  collectionComplete: "コンプリート！ RACHEの本音、全部聞けたね。",
  collectionLocked: "？？？",
  collectionNo: function(n){ return "No." + (n < 10 ? "0" : "") + n; },
  collectionBackToEnd: "クリア画面へ戻る",
  collectionThisTime: "今回の本音",
  honneNewTitle: "新しい本音、聞けたね",
  honneNewSub: "鍵穴が開いて、本音図鑑に1つ増えた。",
  honneCompleteTitle: "本音、コンプリート",
  honneCompleteSub: "20個全部。RACHEの本音、全部聞けたね。",
  recordsBtn: "記録・実績",
  recordsTitle: "記録と実績",
  recordsAria: "記録と実績",
  recordsRate: function(done, total){ return "実績 " + done + " / " + total; },
  recordsNote: "通算の記録と実績。",
  recordsStatsTitle: "通算記録",
  recordsAchTitle: "実績",
  recordsBackToEnd: "エンド画面へ戻る",
  achievementUnlocked: "実績達成",
  achievementDone: "達成",
  achievementLocked: "未達成",
  achievementProgress: function(cur, goal){ return cur + " / " + goal; },
  recordsStats: function(r){
    var acc = r.opens ? Math.round(r.keyHits / r.opens * 100) : 0;
    var honneRate = r.honneTotal ? Math.round(r.honneCount / r.honneTotal * 100) : 0;
    return [
      ["通算プレイ", r.plays + "回"],
      ["クリア", r.clears + "回"],
      ["バッドエンド", r.badEnds + "回"],
      ["最少ラウンドクリア", r.bestRounds ? r.bestRounds + "回" : "—"],
      ["鍵的中率", acc + "%（" + r.keyHits + "/" + r.opens + "回）"],
      ["罠を引いた回数", r.traps + "回"],
      ["イカサマ指摘の成功", r.calloutHits + "回"],
      ["本音収集率", honneRate + "%（" + r.honneCount + "/" + r.honneTotal + "）"]
    ];
  },
  achievements: [
    { id: "firstClear", name: "最初の鍵", cond: "初めてクリアする" },
    { id: "noTrapClear", name: "罠知らず", cond: "罠を一度も踏まずにクリアする" },
    { id: "earlyKeys3", name: "早開けの勘", cond: "行動を1回だけ使って鍵を累計3回当てる" },
    { id: "callout10", name: "嘘は見逃さない", cond: "イカサマ指摘を累計10回成功させる" },
    { id: "moodShiftKey", name: "変わる心も読める", cond: "気分が変化したラウンドで鍵を当てる" },
    { id: "honne10", name: "本音、半分", cond: "本音を10種類集める" },
    { id: "honneComplete", name: "本音コンプリート", cond: "本音を20種類すべて集める" },
    { id: "clears10", name: "常連さん", cond: "通算10回クリアする" },
    { id: "fullHeartClear", name: "無傷の帰り道", cond: "ハート満タンでクリアする" },
    { id: "stage3Perfect", name: "最後の錠前、一発", cond: "3段目で一度も外さずにクリアする" }
  ],
  endCollectionRate: function(count, total){ return "図鑑 " + count + "/" + total; },
  endStats: function(s){ return [
    ["ラウンド数", s.rounds + "回"],
    ["鍵を当てた回数", s.keys + "回"],
    ["罠を引いた回数", s.traps + "回"],
    ["空だった回数", s.empties + "回"],
    ["残りハート", s.hearts + "つ"],
    ["気分を読めた回数", s.moodReads + "回"]
  ]; },
  phaseSelected: function(name, feintUsed, left, used){
    if (left <= 0) return "<b>" + name + "</b>を開ける？";
    if (used === 1) return "<b>" + name + "</b>。手がかりが指した場所なら、今当てて<b>ハート+1</b>。";
    return "<b>" + name + "</b>。行動するか、開けてね。";
  },
  phaseAfterAction: function(left, feintUsed, tut, used, calloutState){
    if (left <= 0) return "<b>1か所開けて</b>。";
    if (used === 1) return "手がかりが指した場所を今当てれば<b>ハート+1</b>（回数制限あり）。";
    return "行動あと<b>" + left + "回</b>。";
  },
  phaseKeyOpened: function(locks, healed){
    return "鍵だ。錠前<b>" + locks + "段</b>。" + (healed ? " <b>ハート+1</b>。" : "");
  },
  phaseLocksProgress: function(locks){ return "錠前<b>" + locks + " / 3段</b>。"; },
  phaseEmpty: "空っぽ。ミス。",
  phaseEmptyNext: function(locks, hearts){ return "錠前<b>" + locks + "段</b>・ハート<b>" + hearts + "</b>。"; },
  phaseTrap: "罠。ハート<b>−1</b>。",
  phaseTrapNext: function(hearts){ return "ハート残り<b>" + hearts + "</b>。"; },
  phaseRoundPractice: "練習ラウンド。",
  phaseRound2: "ラウンド<b>2</b>。本番。",
  phaseRoundN: function(n){ return "ラウンド<b>" + n + "</b>。"; },
  phaseChoose: function(tut){ return "隠し場所を選んでね。"; },
  guidePracticeIntro: "練習だよ。光ってるところを触ってみて。反応は素直に出る。",
  guideReadingIntro: "様子が変わる日がある。開始時の様子で読み替えてね。",
  guidePracticeDone: " 一番鍵らしい場所を開けよう。",
  guideFeint: {
    stop: function(name, tut){
      return tut
        ? "止めたね。緩んだ日は鍵で止める。" + name + "が鍵寄り。"
        : "止めたね。緩んだ日は鍵寄り、身構えた日・近い日は罠寄り。";
    },
    encourage: function(name, tut){
      return tut
        ? "勧めたね。緩んだ日は罠を勧める。" + name + "は避け寄り。"
        : "勧めたね。緩んだ日は罠寄り、身構えた日・近い日は鍵寄り。";
    },
    neutral: function(name, tut){
      return "反応なし。空寄りだけど、ごまかしもある。";
    }
  },
  guideAsk: "答えと、様子の2択を見てね。",
  askMoodLine: function(pair){ return "（答え方で様子が読めた。" + pair + "――そのどちらかだ）"; },
  guideProvoke: function(name, tut){
    return tut
      ? "避けたね。緩んだ日は鍵を避ける。" + name + "が鍵寄り。"
      : "避けたね。緩んだ日・身構えた日は鍵寄り、近い日は罠寄り。";
  },
  guideWait: function(name, tut){
    return tut
      ? "視線は" + name + "。緩んだ日は鍵を見る。"
      : "視線は" + name + "。身構えた日だけ、わざと鍵を外す。";
  },
  clueOpening: function(name, content){ return "発言：" + name + "＝" + content; },
  clueAsk: function(name, content, pair){ return "質問：" + name + "＝" + content + (pair ? "（様子：" + pair + "）" : ""); },
  claimTutorial: function(name, content){ return "発言は素直。"; },
  claimKey: function(name){ return "本当なら鍵。単独で決めない。"; },
  claimTrap: function(name){ return "本当なら罠。嘘なら鍵か空。"; },
  claimEmpty: function(name){ return "本当なら空。嘘なら鍵か罠。"; },
  claimSuffix: "",
  askTutorial: function(name, content){ return "答えも素直。"; },
  askAgree: function(oName, oClaim, name, claim){
    return "最初の発言と一致。本当寄り。";
  },
  askContradictSameSpot: function(oName, oClaim, name, claim){
    return "最初の発言と矛盾。答えが本音寄り。";
  },
  askContradictSameContent: function(oName, oClaim){
    return "最初の発言と矛盾。どちらか嘘。";
  },
  askCompatible: function(oName, oClaim, thirdName, thirdContent){
    return "両立する。両方本当なら" + thirdName + "＝" + thirdContent + "。";
  },
  clueFeintText: {
    stop: function(name){ return "選ぶふり（" + name + "）：止めた"; },
    encourage: function(name){ return "選ぶふり（" + name + "）：勧めた"; },
    neutral: function(name){ return "選ぶふり（" + name + "）：反応なし"; }
  },
  clueFeintInterp: {
    stop: function(name, tut){
      return tut ? name + "が鍵寄り。"
        : "緩んだ日は鍵寄り、身構えた日・近い日は罠寄り。";
    },
    encourage: function(name, tut){
      return tut ? name + "は罠寄り。"
        : "緩んだ日は罠寄り、身構えた日・近い日は鍵寄り。";
    },
    neutral: function(name){ return name + "は空寄り。ごまかしもある。"; }
  },
  clueProvoke: function(name){ return "挑発：" + name + "を避けた"; },
  clueProvokeInterp: function(name, tut){
    return tut ? name + "が鍵寄り。"
      : "緩んだ日・身構えた日は鍵寄り、近い日は罠寄り。";
  },
  clueProvokeVague: "挑発：反応なし",
  clueWait: function(name){ return "待つ：視線→" + name; },
  clueWaitInterp: function(name, tut){
    return tut ? name + "が鍵寄り。"
      : "身構えた日だけ鍵を外す。それ以外は鍵寄り。";
  },
  clueWaitVague: "待つ：視線動かず",
  clueCalloutHit: function(label){ return "指摘：" + label + "は嘘"; },
  clueCalloutMiss: function(label){ return "指摘：" + label + "は本当"; },
  clueExposedTag: "嘘だった",
  cluePhaseBefore: "変化前", cluePhaseAfter: "変化後",
  clueNoInfoInterp: "情報なし。別の行動を。",
  clueGeneric: "手がかり",
  revealChip: function(name, content, opened){ return name + "：" + content + (opened ? "（開けた）" : ""); },
  labelOpening: function(name, content){ return "最初の発言「" + name + "は" + content + "」"; },
  labelAsk: function(name, content){ return "質問の答え「" + name + "は" + content + "」"; },
  labelProvoke: function(name){ return "挑発で" + name + "を避けたこと"; },
  labelProvokeVague: "挑発への反応",
  labelFeint: {
    stop: function(name){ return name + "を選ぶふりで止めようとしたこと"; },
    encourage: function(name){ return name + "を選ぶふりで勧めてきたこと"; },
    neutral: function(name){ return name + "を選ぶふりで反応が薄かったこと"; }
  },
  labelWait: function(name){ return "視線が" + name + "へ泳いだこと"; },
  labelWaitVague: "黙って待っても視線が動かなかったこと",
  labelCalloutHit: function(label){ return "イカサマ指摘で暴いた" + label; },
  labelCalloutMiss: function(label){ return "イカサマ指摘で確かめた" + label + "（本当だった）"; },
  labelGeneric: "手がかり",
  vTrue: "本当", vLie: "嘘", vRule: "気分通り", vOff: "外れ",
  vNoInfo: "情報なし", vHidden: "ごまかし", vCallout: "指摘",
  verdictClaimTrue: function(name, content, note){ return "本当だった。" + name + "は本当に" + content + "。" + note; },
  verdictClaimLie: function(name, content, note){ return "嘘だった。" + name + "は本当は" + content + "。" + note; },
  noteContradict: function(which){
    return "最初の発言とは矛盾していて、嘘だったのは" +
      (which === "ask" ? "質問の答えの方" : which === "opening" ? "最初の発言の方" : "両方") + "。";
  },
  noteAgreeTrue: "最初の発言と一致していたし、その通り本当だった。",
  noteAgreeLie: "最初の発言と一致していたが、2回とも同じ嘘だった。",
  verdictProvokeVague: "慣れて何も漏らさなかった。中身の手がかりにはならない。",
  verdictProvokeRule: function(name, content, moodName){
    return "気分のルール通り。" + moodName + "の日は" + content + "を避ける。避けた" + name + "は" + content + "だった。";
  },
  verdictProvokeOff: function(name, content, moodName, ruleContent){
    return "ルールから外れた。" + moodName + "の日は" + ruleContent + "を避けるはずが、" + name + "（" + content + "）を避けた。ごまかしだね。";
  },
  verdictWaitVague: "慣れて視線は動かなかった。中身の手がかりにはならない。",
  verdictWaitRuleKey: function(name, moodName){
    return "気分のルール通り。" + moodName + "の日は視線が鍵へ向く。見た" + name + "が鍵だった。";
  },
  verdictWaitRuleOff: function(name, content, keyName){
    return "気分のルール通り。警戒の日は視線をわざと鍵から外す。見た" + name + "は" + content + "で、鍵は" + keyName + "だった。";
  },
  verdictWaitOff: function(name, content, keyName, moodName){
    return "ルールから外れた。" + moodName + "の日は視線が鍵へ向くはずが、" + name + "（" + content + "）へ泳いだ。鍵は" + keyName + "だった。";
  },
  verdictWaitOffGuarded: function(name){
    return "ルールから外れた。警戒の日は鍵を外すはずが、鍵の" + name + "をまっすぐ見た。";
  },
  verdictFeintRule: function(name, content, moodName, signalWord){
    return "気分のルール通り。" + moodName + "の日は" + content + "で" + signalWord + "。" + name + "は" + content + "だった。";
  },
  verdictFeintOff: function(name, content, moodName, ruleContent, signalWord){
    return "ルールから外れた。" + moodName + "の日は" + ruleContent + "で" + signalWord + "はずが、" + name + "（" + content + "）でそうした。ごまかしだね。";
  },
  verdictFeintNeutralEmpty: function(name){ return "素直な反応。" + name + "は空だったから、反応が薄かった。"; },
  verdictFeintNeutralHidden: function(name, content){ return name + "は" + content + "だったのに、反応を薄くしてごまかした。"; },
  signalWords: { stop: "止めに入る", encourage: "勧めてくる" },
  verdictGeneric: "何も漏らさなかった。中身の手がかりにはならない。",
  verdictCalloutHit: function(label){ return "指摘が当たった。" + label + "は嘘だったので、逆に読むのが正解。"; },
  verdictCalloutMiss: function(label){ return "指摘は外れた。" + label + "は本当だった。他は分からないまま。"; },
  revealMoodShiftHead: function(fromName, toName){
    return "今回の気分：<span class=\"mood-name\">" + fromName + " → " + toName + "</span>（途中で変化）";
  },
  revealMoodRuleLabel: function(phase, moodName){ return (phase === 0 ? "変化前" : "変化後") + "・" + moodName + "："; },
  revealClueMood: function(phase, moodName){ return (phase === 0 ? "変化前" : "変化後") + "・" + moodName; },
  revealExposedSuffix: "（イカサマ指摘で暴いた）",
  conclKeyLuck: "当たったけど、これは<b>運</b>。行動なしで開けたので、読んだとは言えない。次は様子と反応を見てね。",
  conclKeyRead: function(openedName, keyClueLabel, moodName){
    return "<b>読みが当たった。</b>" + moodName + "の読み方で、手がかりは" + openedName + "を鍵らしく指していた" +
      (keyClueLabel ? "（" + keyClueLabel + "が気分のルール通りだった）" : "") + "。その読み方で合っている。";
  },
  conclKeyLuckBig: function(bestName, openedName, moodName){
    return "当たったけど、<b>運が大きかった</b>。" + moodName + "の読み方では、手がかりは" +
      (bestName ? bestName + "を指していて、" + openedName + "は強く指していなかった"
                : openedName + "を強く指していなかった") +
      "。上の答え合わせで、ルール通りの手がかりを確認してね。";
  },
  conclKeyWas: function(keyName){ return "鍵は<b>" + keyName + "</b>にあった。"; },
  conclNoActions: "行動なしで開けたので、ただの運。次は様子を見て、手がかりを集めてね。",
  conclTrapWarning: function(warnLabel, openedName, keyClueLabel){
    return "でも" + warnLabel + "は、" + openedName + "が罠だと知らせるルール通りのサインだった。" +
      (keyClueLabel ? keyClueLabel + "を信じていれば" : "別の場所を選んでいれば") + "当たっていた。";
  },
  conclBluff: function(openedName, bluffLabels, keyClueLabel){
    return "<b>ごまかしに引っかかった。</b>" + bluffLabels + "が" + openedName + "を鍵らしく見せたけど、嘘かルール外れだった。" +
      (keyClueLabel ? keyClueLabel + "を信じていれば当たっていた。"
                    : "鍵を強く指す手がかりはなかった。次は違う行動を組み合わせよう。");
  },
  conclKeyClue: function(keyClueLabel, openedName, keyName, moodName){
    return keyClueLabel + "を信じていれば当たっていた。" + moodName + "の読み方では、開けた" + openedName + "より" + keyName + "が鍵らしく指されていた。";
  },
  conclSplit: "手がかりが割れていて、決め手が薄かった。次は開始時の様子を思い出して、違う種類の行動を組み合わせよう。",
  conclFeintHint: " 選ぶふりは一番強い手がかり。次は気になる場所に使ってね。",
  conclTutorialHint: " 練習では反応も発言も全部本当でルール通りだった。",
  conclHealed: " 行動1回で当てたので<b>ハートが1回復</b>した。",
  conclEarlyFull: " 行動1回で当てた。ハートは満タンだったので回復なし。",
  joinAnd: function(labels){ return labels.join("と"); }
},
en: {
  docTitle: "RACHE: LIAR'S LOCK (The Liar's Key)",
  lockLabel: "Heart locks", heartLabel: "Hearts",
  soundOn: "Sound ON", soundOff: "Sound OFF",
  logoAlt: "RACHE logo", titleAlt: "RACHE in full, sitting on a huge gear with her chin in her hand", poseAlt: "RACHE",
  subtitle: "The Liar's Key",
  protoNote: "Beyond the keyhole: a lying keeper, three hiding spots.",
  howtoBtn: "How to play", howtoBtnClose: "Close how to play",
  howtoHtml:
    '<h2>How to win</h2>' +
    '<p>The key is in her <b>right hand, left hand, or hair</b>. The rest are empty and a <span class="trap-word"><b>trap</b></span>. Find the key 3 times to hear how she really feels. A trap costs 1 heart; at 0 it ends. The QUICK practice round does not count toward locks or hearts.</p>' +
    '<h2>One round</h2>' +
    '<ul><li>Watch <b>how she acts</b> — her mood changes what reactions mean</li>' +
    '<li>Pick a spot (picking does not open it)</li>' +
    '<li>Use <b>up to 3 actions</b> to gather clues</li>' +
    '<li>Open the likeliest key spot. Find it with one action, at the spot a clue pointed to, for <b>+1 heart</b> (once per QUICK run, once per STORY day)</li></ul>' +
    '<h2>Mood and reactions</h2>' +
    '<div class="mood-table">' +
    '<div class="mood-row"><span class="mood-look">Yawning, loose and drowsy</span><br>Eyes → <b>key</b> / avoids → <b>key</b> / stops a fake pick → <b>key</b></div>' +
    '<div class="mood-row"><span class="mood-look">On guard, eyes sharp</span><br>Eyes <b>avoid the key</b> / avoids → <b>key</b> / stops a fake pick → <span class="trap-word"><b>trap</b></span></div>' +
    '<div class="mood-row"><span class="mood-look">Close and fidgety</span><br>Eyes → <b>key</b> / avoids → <span class="trap-word"><b>trap</b></span> / stops a fake pick → <span class="trap-word"><b>trap</b></span></div>' +
    '</div>' +
    '<p>Reactions are tendencies, not certainties. Combine different kinds of clues. Idle gestures are not clues.</p>' +
    '<h2>Actions</h2>' +
    '<ul><li><b>Fake a pick</b> (once): your strongest reaction; stopping vs. encouraging flips with her mood</li>' +
    '<li><b>Ask her</b>: what is inside — narrows her mood to two</li>' +
    '<li><b>Provoke her</b>: she blurts out the spot she avoids</li>' +
    '<li><b>Wait in silence</b>: where her eyes drift lights up</li>' +
    '<li><b>Call out a bluff</b> (from the 2nd lock): gather 2 clues, then call out the one you suspect. Once per QUICK run, once per STORY day — a trump card</li></ul>' +
    '<p>Guides appear only in practice and the first lock (EASY: through the second); after that the memo keeps facts only. Repeating one action — or the same order of actions — lets her memorize you and hide her reactions. Changing your order lets the memory fade.</p>' +
    '<h2>As locks open</h2>' +
    '<ul><li><b>2nd lock</b>: Call out a bluff unlocks</li>' +
    '<li><b>3rd lock</b>: her mood may change partway (she announces it)</li>' +
    '<li>Each lock brings her closer</li></ul>' +
    '<h2>Modes and difficulty</h2>' +
    '<p><b>STORY</b> runs seven nights with three hearts; choices change the ending. <b>QUICK</b> is three locks. EASY has three QUICK hearts and longer guides; NORMAL/HARD have two. HARD has no guide, stronger mood shifts, and two empties in a row cost a heart.</p>' +
    '<h2>More</h2>' +
    '<p>Confessions (20), records, and achievements are on the title screen. Volume lives in Settings.</p>' +
    '<h2>Keys</h2>' +
    '<p><b>1 / 2 / 3</b> spots · <b>F</b> fake pick <b>A</b> ask <b>P</b> provoke <b>W</b> wait <b>C</b> call out · <b>Enter / Space</b> advance</p>',
  startBtn: "Take your seat across from her",
  openingPill: "OPENING", openingSkip: "Skip ▸▸",
  openingBegin: "Begin ▸", openingAria: "Opening. Tap to advance the dialogue",
  stageAria: "RACHE's hiding spots", dialogueAria: "Advance dialogue", nextHint: "Next ▸",
  typingHint: "Tap for full text ▸", roundLabel: "Round",
  settingsBtn: "Settings", settingsAria: "Settings", textSpeedLabel: "Text speed",
  speedNames: { instant: "Instant", fast: "Fast", normal: "Normal", slow: "Slow" },
  motionLabel: "Reduce effects",
  soundLabel: "Sound", bgmLabel: "BGM volume", seLabel: "Sound effects", muteLabel: "Mute",
  clueToggleOpen: "Clues", clueToggleClose: "Close",
  guideSkip: "Hide guide",
  revealCloseAria: "Close the reveal", revealReopen: "View the reveal",
  boredLines: [
    "...Still deciding? Is my face really that interesting?",
    "Pretending to think? ...You're not asleep, are you?",
    "Hey. Your finger isn't moving. ...Your lost face isn't bad, though.",
    "Yawn... The longer you agonize, the more bored I get.",
    "...Staring at each other won't make the key appear.",
    "What's wrong? Are my lies really that hard?"
  ],
  boredLinesLate: [
    "...You're still here. ...I'm not rushing you. ...I'm just, waiting a little.",
    "Hey. I'm used to your agonizing face by now. ...I don't hate it.",
    "...You'll come back next time, right? Then decide already. ...No, take your time.",
    "Heh. Mesmerized by me? ...Kidding. ...Half kidding."
  ],
  guidePractice: "Practice", guideReading: "Reading her",
  revealTitle: "The reveal", revealAria: "Reveal after opening",
  revealMoodHead: function(name){ return "This round's mood: <span class=\"mood-name\">" + name + "</span>"; },
  feintNameNone: "Fake a pick",
  feintName: function(name){ return "Fake it: \"Show me your " + name + "\""; },
  askNameNone: "Ask her",
  askName: function(name){ return "\"What's in your " + name + "?\""; },
  provokeName: "Provoke her", provokeDesc: "Worked up, she blurts out the spot she avoids. Key or trap depends on her mood.",
  waitName: "Wait in silence", waitDesc: "Where her eyes drift lights up. Some days she looks at the key, some days she looks away on purpose.",
  calloutName: "Call out a bluff",
  calloutDescReady: "",
  calloutDescLockedQuick: "After the 1st lock",
  calloutDescLockedStory: "From DAY 2",
  calloutDescNeedClue: "Needs 2 clues",
  calloutDescNeedSuspect: "No clue to call out",
  calloutDescNoActions: "No actions left",
  calloutDescUsed: "Used (once only)",
  calloutTip: "Call out one clue you suspect. Right: only that clue was a lie. Wrong: only that clue was true. Needs 2 clues. Once per QUICK run, once per STORY day — a trump card.",
  noActionsReason: "No actions left",
  actHelpLabel: function(name){ return name + " — what it does"; },
  cluesTitle: "Clues",
  cluesSubGuide: "→ = how to read it",
  cluesSubFacts: function(calloutUnlocked){ return "Facts only"; },
  clueEmpty: "Nothing yet.",
  cluesAria: "Clues from this round",
  unlockText: "A lock opened",
  actionLabel: function(left){ return left > 0 ? "Actions left: " + left : "No actions left"; },
  chooseSpot: "Pick a spot",
  spotOpen: ["Open her right hand", "Open her left hand", "Show me your hair"],
  feintDescUsed: "Used (once only)",
  feintDescReady: "Press her and watch her react — your strongest clue. Stopping vs. encouraging flips meaning with her mood. Once per round.",
  feintDescNone: "Pick a spot first",
  askDesc: "Ask what's inside. She may lie, but how she answers narrows her mood to two.",
  askDescNone: "Pick a spot first",
  spotAria: function(name){ return "Select her " + name; },
  nextRound: "Next round", playAgain: "Play again",
  endClearTitle: "The locks on her heart are open",
  endBadTitle: "That's it for today",
  endClearAlt: "RACHE, blushing, holding out the gold key in her palm",
  endBadAlt: "RACHE standing up, looking back and waving",
  endStoryBadAlt: "RACHE resting her cheek on one hand in a deep purple room, giving a small, listless wave with half-lidded eyes, a gold key, cards, and dice on the desk",
  endNormalAlt: "A close-up of RACHE resting her cheek on one hand and giving a small wave with the other, smiling wistfully in cool pale-purple light, with one mug, books, and a lantern on the desk and a small key in the corner",
  endFriendAlt: "A close-up of RACHE leaning over the desk on both elbows, chin in her hands and smiling in warm orange light, with two steaming mugs before her",
  endTrueAlt: "A close-up of RACHE clutching a gold key in both hands before her chest, smiling shyly through tears in the morning light, with two steaming mugs, books, and a lantern on the desk",
  endLocks: function(locks){ return "Heart locks: " + locks + " / 3"; },
  endRecordTitle: "This run",
  endReplayClear: "One more time",
  endReplayBad: "Try once more",
  endBackToTitle: "Back to title",
  collectionBtn: function(count, total){ return "Confessions " + count + "/" + total; },
  collectionTitle: "Confession Collection",
  collectionAria: "Confession collection",
  collectionRate: function(count, total){ return count + " / " + total; },
collectionNote: "Each clear leaves one confession. 20 in all.",
  collectionComplete: "Complete! You've heard everything RACHE really feels.",
  collectionLocked: "???",
  collectionNo: function(n){ return "No." + (n < 10 ? "0" : "") + n; },
  collectionBackToEnd: "Back to clear screen",
  collectionThisTime: "This time",
  honneNewTitle: "A new confession",
  honneNewSub: "The keyhole opened — one more for your collection.",
  honneCompleteTitle: "Confession complete",
  honneCompleteSub: "All 20. You've heard everything RACHE really feels.",
  recordsBtn: "Records",
  recordsTitle: "Records & Achievements",
  recordsAria: "Records and achievements",
  recordsRate: function(done, total){ return "Achievements " + done + " / " + total; },
  recordsNote: "Your record and achievements.",
  recordsStatsTitle: "All-time record",
  recordsAchTitle: "Achievements",
  recordsBackToEnd: "Back to end screen",
  achievementUnlocked: "Achievement unlocked",
  achievementDone: "Done",
  achievementLocked: "Locked",
  achievementProgress: function(cur, goal){ return cur + " / " + goal; },
  recordsStats: function(r){
    var acc = r.opens ? Math.round(r.keyHits / r.opens * 100) : 0;
    var honneRate = r.honneTotal ? Math.round(r.honneCount / r.honneTotal * 100) : 0;
    return [
      ["Total plays", String(r.plays)],
      ["Clears", String(r.clears)],
      ["Bad ends", String(r.badEnds)],
      ["Fewest rounds to clear", r.bestRounds ? String(r.bestRounds) : "—"],
      ["Key accuracy", acc + "% (" + r.keyHits + "/" + r.opens + ")"],
      ["Traps sprung", String(r.traps)],
      ["Bluffs called out", String(r.calloutHits)],
      ["Confessions collected", honneRate + "% (" + r.honneCount + "/" + r.honneTotal + ")"]
    ];
  },
  achievements: [
    { id: "firstClear", name: "The First Key", cond: "Clear the game for the first time" },
    { id: "noTrapClear", name: "Never Sprung", cond: "Clear without springing a single trap" },
    { id: "earlyKeys3", name: "Early Instinct", cond: "Find the key using exactly one action, 3 times in total" },
    { id: "callout10", name: "No Lie Gets Past You", cond: "Successfully call out a bluff 10 times in total" },
    { id: "moodShiftKey", name: "Reading a Changing Heart", cond: "Find the key in a round where her mood changed" },
    { id: "honne10", name: "Half Her Heart", cond: "Collect 10 different confessions" },
    { id: "honneComplete", name: "Every Confession", cond: "Collect all 20 confessions" },
    { id: "clears10", name: "A Regular Now", cond: "Clear the game 10 times in total" },
    { id: "fullHeartClear", name: "Home Without a Scratch", cond: "Clear with full hearts" },
    { id: "stage3Perfect", name: "Final Lock, First Try", cond: "Clear without a single miss on the third lock" }
  ],
  endCollectionRate: function(count, total){ return "Collection " + count + "/" + total; },
  endStats: function(s){ return [
    ["Rounds", String(s.rounds)],
    ["Keys found", String(s.keys)],
    ["Traps sprung", String(s.traps)],
    ["Empty spots", String(s.empties)],
    ["Hearts left", String(s.hearts)],
    ["Times you read her mood", String(s.moodReads)]
  ]; },
  phaseSelected: function(name, feintUsed, left, used){
    if (left <= 0) return "Open her <b>" + name + "</b>?";
    if (used === 1) return "Her <b>" + name + "</b>. If a clue pointed here, the key now = <b>+1 heart</b>.";
    return "Her <b>" + name + "</b> — act, or open it.";
  },
  phaseAfterAction: function(left, feintUsed, tut, used, calloutState){
    if (left <= 0) return "<b>Open one spot.</b>";
    if (used === 1) return "Find the key where a clue pointed, now, for <b>+1 heart</b> (limited uses).";
    return "<b>" + left + "</b> action" + (left > 1 ? "s" : "") + " left.";
  },
  phaseKeyOpened: function(locks, healed){
    return "The key. Lock <b>" + locks + "</b> open." +
      (healed ? " <b>+1 heart</b>." : "");
  },
  phaseLocksProgress: function(locks){
    return "Locks <b>" + locks + " / 3</b>.";
  },
  phaseEmpty: "Empty. A miss.",
  phaseEmptyNext: function(locks, hearts){ return "Locks <b>" + locks + "</b> · Hearts <b>" + hearts + "</b>."; },
  phaseTrap: "A trap. <b>−1 heart</b>.",
  phaseTrapNext: function(hearts){ return "Hearts left: <b>" + hearts + "</b>."; },
  phaseRoundPractice: "Practice round.",
  phaseRound2: "Round <b>2</b>. For real.",
  phaseRoundN: function(n){ return "Round <b>" + n + "</b>."; },
  phaseChoose: function(tut){ return "Pick a hiding spot."; },
  guidePracticeIntro: "Practice. Tap the highlighted spots. Her reactions come out straight.",
  guideReadingIntro: "How she acts can change now. Re-read reactions by her opening mood.",
  guidePracticeDone: " Open the likeliest key spot.",
  guideFeint: {
    stop: function(name, tut){
      return tut
        ? "She stopped you. On loose days she stops you on the key. Her " + name + " leans key."
        : "She stopped you. Loose days: key. On-guard or close days: trap.";
    },
    encourage: function(name, tut){
      return tut
        ? "She encouraged you. On loose days she encourages the trap. Avoid her " + name + "."
        : "She encouraged you. Loose days: trap. On-guard or close days: key.";
    },
    neutral: function(name, tut){
      return "No reaction. Leans empty — but she can cover up.";
    }
  },
  guideAsk: "Check her answer — and the two moods it leaves.",
  askMoodLine: function(pair){ return "(How she answered gave her away: " + pair + " — one of the two.)"; },
  guideProvoke: function(name, tut){
    return tut
      ? "She avoided it. On loose days she avoids the key. Her " + name + " leans key."
      : "She avoided it. Loose or on-guard days: key. Close days: trap.";
  },
  guideWait: function(name, tut){
    return tut
      ? "Her eyes went to her " + name + ". On loose days she looks at the key."
      : "Her eyes went to her " + name + ". Only on on-guard days does she look away from the key.";
  },
  clueOpening: function(name, content){ return "Said: " + name + " = " + content.toLowerCase(); },
  clueAsk: function(name, content, pair){ return "Asked: " + name + " = " + content.toLowerCase() + (pair ? " (mood: " + pair + ")" : ""); },
  claimTutorial: function(name, content){ return "Her words are straight."; },
  claimKey: function(name){ return "If true, the key. Don't decide on this alone."; },
  claimTrap: function(name){ return "If true, the trap. If a lie, key or empty."; },
  claimEmpty: function(name){ return "If true, empty. If a lie, key or trap."; },
  claimSuffix: "",
  askTutorial: function(name, content){ return "Her answer is straight."; },
  askAgree: function(oName, oClaim, name, claim){
    return "Matches her opening statement. Leans true.";
  },
  askContradictSameSpot: function(oName, oClaim, name, claim){
    return "Contradicts her opening statement. The answer leans true.";
  },
  askContradictSameContent: function(oName, oClaim){
    return "Contradicts her opening statement. One is a lie.";
  },
  askCompatible: function(oName, oClaim, thirdName, thirdContent){
    return "Fits together. If both true: " + thirdName + " = " + thirdContent.toLowerCase() + ".";
  },
  clueFeintText: {
    stop: function(name){ return "Fake pick (" + name + "): stopped you"; },
    encourage: function(name){ return "Fake pick (" + name + "): encouraged you"; },
    neutral: function(name){ return "Fake pick (" + name + "): no reaction"; }
  },
  clueFeintInterp: {
    stop: function(name, tut){
      return tut ? "Her " + name + " leans key."
        : "Loose days: key. On-guard or close days: trap.";
    },
    encourage: function(name, tut){
      return tut ? "Her " + name + " leans trap."
        : "Loose days: trap. On-guard or close days: key.";
    },
    neutral: function(name){ return "Her " + name + " leans empty. Cover-ups happen."; }
  },
  clueProvoke: function(name){ return "Provoked: avoided her " + name; },
  clueProvokeInterp: function(name, tut){
    return tut ? "Her " + name + " leans key."
      : "Loose or on-guard days: key. Close days: trap.";
  },
  clueProvokeVague: "Provoked: no reaction",
  clueWait: function(name){ return "Waited: eyes → " + name; },
  clueWaitInterp: function(name, tut){
    return tut ? "Her " + name + " leans key."
      : "Only on-guard days look away from the key; otherwise key.";
  },
  clueWaitVague: "Waited: eyes didn't move",
  clueCalloutHit: function(label){ return "Callout: " + label + " was a lie"; },
  clueCalloutMiss: function(label){ return "Callout: " + label + " was true"; },
  clueExposedTag: "Was a lie",
  cluePhaseBefore: "Before shift", cluePhaseAfter: "After shift",
  clueNoInfoInterp: "No info. Try a different action.",
  clueGeneric: "Clue",
  revealChip: function(name, content, opened){ return name + ": " + content + (opened ? " (opened)" : ""); },
  labelOpening: function(name, content){ return "her opening statement that her " + name + " is " + enContent(content); },
  labelAsk: function(name, content){ return "her answer that her " + name + " is " + enContent(content); },
  labelProvoke: function(name){ return "the way she avoided her " + name + " when provoked"; },
  labelProvokeVague: "her reaction to being provoked",
  labelFeint: {
    stop: function(name){ return "the way she tried to stop your fake pick on her " + name; },
    encourage: function(name){ return "the way she encouraged your fake pick on her " + name; },
    neutral: function(name){ return "her flat reaction to your fake pick on her " + name; }
  },
  labelWait: function(name){ return "the way her eyes drifted to her " + name; },
  labelWaitVague: "her eyes not moving while you waited",
  labelCalloutHit: function(label){ return "your callout exposing " + label; },
  labelCalloutMiss: function(label){ return "your callout on " + label + " (it was true)"; },
  labelGeneric: "that clue",
  vTrue: "True", vLie: "Lie", vRule: "On-rule", vOff: "Off-rule",
  vNoInfo: "No info", vHidden: "Cover-up", vCallout: "Callout",
  verdictClaimTrue: function(name, content, note){ return "It was true. Her " + name + " really is " + enContent(content) + "." + note; },
  verdictClaimLie: function(name, content, note){ return "It was a lie. Her " + name + " is actually " + enContent(content) + "." + note; },
  noteContradict: function(which){
    return " It contradicted her opening statement, and the lie was " +
      (which === "ask" ? "her answer to your question" : which === "opening" ? "her opening statement" : "both of them") + ".";
  },
  noteAgreeTrue: " It matched her opening statement, and it really was true.",
  noteAgreeLie: " It matched her opening statement, but both times it was the same lie.",
  verdictProvokeVague: "She was used to it and gave nothing away. No clue about the contents.",
  verdictProvokeRule: function(name, content, moodName){
    return "On-rule for her mood. On " + moodName + " days she avoids " + enContent(content) + ". Her " + name + " she avoided was " + enContent(content) + ".";
  },
  verdictProvokeOff: function(name, content, moodName, ruleContent){
    return "Off-rule. On " + moodName + " days she should avoid " + enContent(ruleContent) + ", but she blurted out avoiding her " + name + " (" + content.toLowerCase() + "). A cover-up.";
  },
  verdictWaitVague: "She was used to it and her eyes didn't move. No clue about the contents.",
  verdictWaitRuleKey: function(name, moodName){
    return "On-rule for her mood. On " + moodName + " days her eyes go to the key. Her " + name + " she looked at held the key.";
  },
  verdictWaitRuleOff: function(name, content, keyName){
    return "On-rule for her mood. On Guarded days she deliberately looks away from the key. Her " + name + " she looked at was " + enContent(content) + ", and the key was in her " + keyName + ".";
  },
  verdictWaitOff: function(name, content, keyName, moodName){
    return "Off-rule. On " + moodName + " days her eyes should go to the key, but they drifted to her " + name + " (" + content.toLowerCase() + "). The key was in her " + keyName + ".";
  },
  verdictWaitOffGuarded: function(name){
    return "Off-rule. On Guarded days she should look away from the key, but she looked right at her " + name + " holding it.";
  },
  verdictFeintRule: function(name, content, moodName, signalWord){
    return "On-rule for her mood. On " + moodName + " days she " + signalWord + " on " + enContent(content) + ". Her " + name + " was " + enContent(content) + ".";
  },
  verdictFeintOff: function(name, content, moodName, ruleContent, signalWord){
    return "Off-rule. On " + moodName + " days she should " + signalWord + " on " + enContent(ruleContent) + ", but she did it on her " + name + " (" + content.toLowerCase() + "). A cover-up.";
  },
  verdictFeintNeutralEmpty: function(name){ return "A genuine reaction. Her " + name + " was empty, so her reaction was flat."; },
  verdictFeintNeutralHidden: function(name, content){ return "Her " + name + " was " + enContent(content) + ", but she kept her reaction flat to cover it up."; },
  signalWords: { stop: "steps in", encourage: "encourages you" },
  verdictGeneric: "She gave nothing away. No clue about the contents.",
  verdictCalloutHit: function(label){ return "Your callout landed. " + enCap(label) + " was a lie or bluff, so reading that clue in reverse was right."; },
  verdictCalloutMiss: function(label){ return "Your callout missed. " + enCap(label) + " was true; the other clues stayed unknown."; },
  revealMoodShiftHead: function(fromName, toName){
    return "This round's mood: <span class=\"mood-name\">" + fromName + " \u2192 " + toName + "</span> (changed partway)";
  },
  revealMoodRuleLabel: function(phase, moodName){ return (phase === 0 ? "Before" : "After") + " \u00b7 " + moodName + ": "; },
  revealClueMood: function(phase, moodName){ return (phase === 0 ? "Before" : "After") + " \u00b7 " + moodName; },
  revealExposedSuffix: " (exposed by your callout)",
  conclKeyLuck: "You got it, but that was <b>luck</b>. You opened it without using any actions, so it wasn't a read. Next time, read how she's acting and her reactions first.",
  conclKeyRead: function(openedName, keyClueLabel, moodName){
    return "<b>Your read was right.</b> Reading her the " + moodName + " way, the clues pointed to her " + openedName + " as the most likely key" +
      (keyClueLabel ? " (" + keyClueLabel + " was on-rule for her mood)" : "") + ". Keep reading her that way.";
  },
  conclKeyLuckBig: function(bestName, openedName, moodName){
    return "You got it, but <b>luck played a big part</b>. Reading her the " + moodName + " way, the clues " +
      (bestName ? "pointed to her " + bestName + " and didn't strongly point to her " + openedName
                : "didn't strongly point to her " + openedName) +
      ". Check which clues above were on-rule, and learn how they look next time.";
  },
  conclKeyWas: function(keyName){ return "The key was in her <b>" + keyName + "</b>. "; },
  conclNoActions: "You opened it without using any actions, so it was pure chance. Next time, read how she's acting and gather clues with your actions first.",
  conclTrapWarning: function(warnLabel, openedName, keyClueLabel){
    return "But " + warnLabel + " was an on-rule sign warning that her " + openedName + " was the trap. If you had heeded that warning and " +
      (keyClueLabel ? "trusted " + keyClueLabel : "picked another spot") + ", you would have got it.";
  },
  conclBluff: function(openedName, bluffLabels, keyClueLabel){
    return "<b>You fell for a cover-up.</b> " + enCap(bluffLabels) + " made her " + openedName + " look like the key, but that was a lie or off-rule. " +
      (keyClueLabel ? "Trusting " + keyClueLabel + " would have got it."
                    : "There was no strong on-rule clue pointing to the key, so combine different actions next time.");
  },
  conclKeyClue: function(keyClueLabel, openedName, keyName, moodName){
    return "Trusting " + keyClueLabel + " would have got it. Reading her the " + moodName + " way, her " + keyName +
      " was pointed to as more likely to hold the key than her " + openedName + " you opened.";
  },
  conclSplit: "The clues were split, with nothing decisive pointing to the key. Next time, remember how she acted at the start and combine different kinds of actions (fake pick, contradictions when asking, the spot she avoids when provoked, where her eyes go while waiting).",
  conclFeintHint: " Fake a pick is your once-only, strongest clue, so use it on the spot you're most curious about next time.",
  conclTutorialHint: " In the practice round every reaction and statement was true and on-rule, so trusting the lines above as-is would have got it.",
  conclHealed: " Finding it with a single action <b>recovered 1 heart</b>.",
  conclEarlyFull: " You found it with a single action. Your hearts were full, so no recovery.",
  joinAnd: function(labels){ return labels.join(" and "); }
}
};

var DATA = { ja: JA_DATA, en: EN_DATA };
/* 言語の初期値：保存済みの選択があればそれ、なければブラウザの言語 */
var lang = (function(){
  try {
    var saved = localStorage.getItem("rache-lang");
    if (saved === "ja" || saved === "en") return saved;
  } catch (e) {}
  var nav = (navigator.language || "en").toLowerCase();
  return nav.indexOf("ja") === 0 ? "ja" : "en";
})();
var D = DATA[lang];
function t(key){ return UI[lang][key]; }
