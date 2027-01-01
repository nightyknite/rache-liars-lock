
"use strict";
/* ============================================================
   大型アップデート：ストーリーモード／記憶／難易度／指摘選択式
   既存セーブ（本音図鑑・記録・音・言語）には触れず、
   記憶・ストーリー・設定は別キーにバージョン付きで保存する。
   破損したデータは初期化して、ゲームが壊れないようにする。
   ============================================================ */
var STORY_TEXT = {
ja: {
  quickBtn: "QUICK PLAY ― 3つの錠前",
  storyBtn: "STORY MODE ― 7日間",
  storyContinue: function(day){ return "STORY MODE ― DAY " + day + " からつづき"; },
  storyAgain: "STORY MODE ― もう一度、7日間",
  storyNew: "ストーリーを最初から",
  storyNewConfirm: "本当に最初から？ もう一度押してね",
  settingsTitleBtn: "設定",
  dayKeysLabel: "今日の鍵",
  calloutPicking: "指摘をやめる",
  calloutPickNote: "疑わしい手がかりを1つ選んでね。",
  calloutCancel: "やめる",
  clueVerifiedTrue: "本当だった",
  clueWaitHair: "待つ：視線→髪の中",
  clueAdvice: function(name, content){ return "助言：" + name + "＝" + content + "（開けないで）"; },
  labelAdvice: function(name, content){ return "ラチェの助言「" + name + "は" + content + "」"; },
  verdictAdvice: function(name, content, wasTrue){
    return wasTrue
      ? "助言は本当だった。" + name + "は本当に" + content + "。彼女は助けようとしていた。"
      : "助言は嘘だった。" + name + "は本当は" + content + "。";
  },
  revealShort: function(content, keyName, openedName, moodName){
    if (content === "key") return "鍵は" + openedName + "。読みが当たったね。";
    if (content === "trap") return "罠だった。鍵は" + keyName + "にあった。";
    return "空っぽ。鍵は" + keyName + "にあった。";
  },
  revealDetailOpen: "手がかりの答え合わせを見る",
  revealDetailClose: "答え合わせを閉じる",
  phaseDayKey: function(keys, target, healed){
    return "今日の鍵 <b>" + keys + " / " + target + "</b>。" +
      (healed ? "<b>ハート+1</b>。" : "");
  },
  phaseDayRound: function(day, round, max, keys, target){
    return "DAY <b>" + day + "</b>・<b>" + round + " / " + max +
      "</b>・鍵 <b>" + keys + " / " + target + "</b>";
  },
  nextDay: "次の日へ",
  difficultyLabel: "難易度",
  difficultyNote: "EASYはQUICKのハート3つ・解説長め。NORMAL/HARDはQUICKのハート2つ。HARDは解説なし・気分変化が強く、空2連続でハート−1。",
  choiceLabel: "どうする？",
  adviceBelieve: "信じる",
  adviceDoubt: "疑う",
  dayRule: function(target, max){
    return "今日は鍵を" + target + "つ、" + max + "勝負以内に。";
  },
  endings: {
    "story-normal": { title: "NORMAL END「おかえりなさい」",
      line: "……おめでと。あんたの鍵、返したからね。もう来なくていいよ。……ほんとに、来なくていいから。",
      sub: "扉が開き、あんたは帰った。振り返ると、管理人は棚の鍵を数え直しながら、少しだけ寂しそうに笑っていた。",
      replay: "もう一度、7日間" },
    "story-friend": { title: "FRIEND END「もう一回だけ」",
      line: "……いいの？　帰れるのに。……じゃ、もう一回だけね。審査は続くけど、二人で。ほんとに一回だけだから。",
      sub: "鍵は棚に置いたまま。管理人の部屋に、椅子が1つ増えた。",
      replay: "もう一度、7日間" },
    "story-bad": { title: "BAD END「また明日」",
      line: "ざんねん。……また明日、来なよ。夢は続くから。待ってるとは言わないけど。",
      sub: "最後の鍵は、まだ彼女の手の中。眠れば、また鍵穴の向こうへ。",
      replay: "DAY 7 をもう一度" },
    "story-true": { title: "TRUE END「最後の鍵」",
      line: "これ、最後の鍵。……あたし自身の鍵。来なかった人の鍵と一緒に、しまい込んでた。渡したら帰っちゃうでしょ。……でも、あんたは返してくれた。",
      sub: "二人は一緒に扉を開けた。止まっていた歯車が、かすかに回り始めた。管理人は部屋を出た。",
      replay: "もう一度、7日間" }
  },
  endingNames: { "story-normal": "おかえりなさい", "story-friend": "もう一回だけ",
    "story-bad": "また明日", "story-true": "最後の鍵", clear: "クイッククリア" }
},
en: {
  quickBtn: "QUICK PLAY — Three Locks",
  storyBtn: "STORY MODE — Seven Days",
  storyContinue: function(day){ return "STORY MODE — Continue from DAY " + day; },
  storyAgain: "STORY MODE — Seven Days, Again",
  storyNew: "Restart the story",
  storyNewConfirm: "Really start over? Tap again",
  settingsTitleBtn: "SETTINGS",
  dayKeysLabel: "Today's keys",
  calloutPicking: "Cancel callout",
  calloutPickNote: "Pick the clue you suspect.",
  calloutCancel: "Cancel",
  clueVerifiedTrue: "Was true",
  clueWaitHair: "Waited: eyes → hair",
  clueAdvice: function(name, content){ return "Advice: " + name + " = " + content.toLowerCase() + " (don't open)"; },
  labelAdvice: function(name, content){ return "her advice that her " + name + " was " + content; },
  verdictAdvice: function(name, content, wasTrue){
    return wasTrue
      ? "Her advice was true. Her " + name + " really was " + content + ". She was trying to help."
      : "Her advice was a lie. Her " + name + " was actually " + content + ".";
  },
  revealShort: function(content, keyName, openedName, moodName){
    if (content === "key") return "The key was in her " + openedName + ". You read her right.";
    if (content === "trap") return "A trap. The key was in her " + keyName + ".";
    return "Empty. The key was in her " + keyName + ".";
  },
  revealDetailOpen: "See how each clue played out",
  revealDetailClose: "Hide the breakdown",
  phaseDayKey: function(keys, target, healed){
    return "Today's keys <b>" + keys + " / " + target + "</b>." +
      (healed ? " <b>Heart +1</b>." : "");
  },
  phaseDayRound: function(day, round, max, keys, target){
    return "DAY <b>" + day + "</b> · <b>" + round + " / " + max +
      "</b> · Keys <b>" + keys + " / " + target + "</b>";
  },
  nextDay: "To the next day",
  difficultyLabel: "Difficulty",
  difficultyNote: "EASY: three QUICK hearts, longer guides. NORMAL/HARD: two QUICK hearts. HARD: no guide, stronger mood shifts, two empties in a row cost a heart.",
  choiceLabel: "What do you do?",
  adviceBelieve: "Believe her",
  adviceDoubt: "Doubt her",
  dayRule: function(target, max){
    return "Today: " + target + " keys within " + max + " matches.";
  },
  endings: {
    "story-normal": { title: "NORMAL END — \"Welcome Home\"",
      line: "...Congrats. I gave your key back, so you don't have to come back. ...Really. You don't.",
      sub: "The door opened and you went home. Looking back, the keeper was recounting the keys on her shelf, smiling a little lonely smile.",
      replay: "Seven days, again" },
    "story-friend": { title: "FRIEND END — \"One More Time\"",
      line: "...Are you sure? You could leave. ...Then one more time. The test goes on — but together. Just one, okay?",
      sub: "The key stayed on the shelf. The keeper's room gained a second chair.",
      replay: "Seven days, again" },
    "story-bad": { title: "BAD END — \"See You Tomorrow\"",
      line: "Too bad. ...Come again tomorrow. The dream goes on. Not that I'll be waiting.",
      sub: "The last key is still in her hand. Sleep, and you'll be beyond the keyhole again.",
      replay: "Retry DAY 7" },
    "story-true": { title: "TRUE END — \"The Last Key\"",
      line: "Here. The last key. ...My own key. I locked it away with the key of the one who never came back. If I gave it to you, you'd leave, right? ...But you gave it back to me.",
      sub: "Together, you opened the door. The stopped gear began, faintly, to turn. The keeper left her room.",
      replay: "Seven days, again" }
  },
  endingNames: { "story-normal": "Welcome Home", "story-friend": "One More Time",
    "story-bad": "See You Tomorrow", "story-true": "The Last Key", clear: "Quick clear" }
}
};
function storyText(key){
  var v = STORY_TEXT[lang][key];
  return v == null ? key : v;
}

/* 場所ごとの仕草。髪は「見る」のではなく、前髪・首・触ろうとする手で表す */
var SPOT_GESTURES = {
ja: {
  0: ["（右手の指先に、ぎゅっと力が入った）\n", "（右手を、少しだけ後ろへ引いた）\n",
      "（右手の指が、落ち着かなく動いた）\n"],
  1: ["（左手を、握り直した）\n", "（左手を、体の陰に隠そうとした）\n",
      "（左手の指先が、白くなるほど握られた）\n"],
  2: ["（前髪を気にして、指で整えた）\n", "（首を傾けて、頭を動かさないようにした）\n",
      "（髪に触ろうとして、手を止めた）\n", "（前髪の端を、そっと押さえた）\n"]
},
en: {
  0: ["(Her right fingertips tensed)\n", "(She pulled her right hand back a little)\n",
      "(The fingers of her right hand fidgeted)\n"],
  1: ["(She re-gripped her left hand)\n", "(She tried to hide her left hand behind her)\n",
      "(Her left fingertips went white from gripping)\n"],
  2: ["(She fussed with her bangs, smoothing them down)\n",
      "(She tilted her neck, careful not to move her head)\n",
      "(She reached for her hair, then stopped)\n",
      "(She pressed the edge of her bangs down, gently)\n"]
}
};
function spotGestureIndex(action, spot){
  var arr = SPOT_GESTURES[lang][spot];
  return pickBagIndex("spotGesture." + spot, arr.length);
}
function spotGestureText(action, spot, idx){
  var arr = SPOT_GESTURES[lang][spot];
  return arr[Math.min(idx, arr.length - 1)];
}

/* ================= 7日間のシナリオ =================
   各日：会話 → ルール提示 → 心理戦 → 勝敗会話 → 関係性変化 → 翌日。
   台詞は {expr, text}。選択肢は関係性（rel）とフラグに残る。 */
var STORY_DAYS = {
ja: [
{ title: "DAY 1「はじめまして、よわよわさん」", target: 2, max: 4,
  intro: [
    { expr: "sleepy", text: "……あんた、誰？　なくしものをした顔してる。" },
    { expr: "normal", text: "まあいいや。暇だったし。……ずっとね。あたしとゲームしよ。" },
    { expr: "laugh", text: "ここは鍵穴の向こう。あんたの鍵も、預かってるかも。右手か、左手か、髪の中。1つは空、1つは罠。" },
    { expr: "pout", text: "決まりで、誰にでもは渡せないの。あたしの様子、よく見なよ。……勝てると思ってんの？" }
  ],
  choice: { options: [
    { label: "「勝ってみせる」", rel: 0, flag: "defiant",
      reply: [{ expr: "laugh", text: "へえ。言うじゃん。……じゃ、容赦しないよ。" }] },
    { label: "笑って席に座る", rel: 1, flag: "gentle1",
      reply: [{ expr: "normal", text: "……なに笑ってんの。ここに来るやつ、みんな泣きそうな顔なのに。変なやつ。……座りなよ。" }] }
  ]},
  win: [
    { expr: "surprise", text: "へえ。ちょっとはやるんだ。審査、一晩目合格。" },
    { expr: "shy", text: "……明日も来れば？　眠れば、またここ。別に、暇だから言ってるだけ。" }
  ],
  lose: [
    { expr: "laugh", text: "ふふっ。よわよわさんだね、あんた。このままじゃ鍵、渡せないなぁ。" },
    { expr: "normal", text: "……明日も来なよ。なくしたもの、思い出すまで付き合ってあげる。" }
  ]
},
{ title: "DAY 2「また来たんだ」", target: 2, max: 4,
  intro: [
    { expr: "normal", text: "……また来たんだ。二晩目。" },
    { expr: "pout", text: "預かりものの鍵はね、本当に必要な人にしか返せない決まりなの。だから審査は続くよ。" },
    { expr: "laugh", text: "あ、そうだ。今日から「イカサマ指摘」していいよ。手がかりを2つ集めてから、疑わしいのを1つ選んでね。" },
    { expr: "normal", text: "当たればその嘘だけ暴ける。外れれば、その手がかりは本当。……管理人の嘘、見抜いてみな。" }
  ],
  choice: { options: [
    { label: "「覚えててくれたんだ」", rel: 1, flag: "noticedMemory",
      reply: [{ expr: "shy", text: "……別に。預かり主の顔は覚える仕事なの。……ほんとだってば。" }] },
    { label: "「今日も勝つよ」", rel: 0, flag: "defiant2",
      reply: [{ expr: "pout", text: "ふーん。じゃあ、あたしも本気の入り口くらいは出す。" }] }
  ]},
  win: [
    { expr: "pout", text: "……くっ。指摘まで使ってくるとか、やりにくいなぁ。" },
    { expr: "normal", text: "明日は、あたしも嘘のつき方を変える。棚の鍵、全部数え直して待ってる。" }
  ],
  lose: [
    { expr: "laugh", text: "ほらね。昨日のはまぐれ。まだ返せないなぁ、あんたの鍵。" },
    { expr: "shy", text: "……でも、また来たのは、ちょっとだけ嬉しい。……ちょっとだけ。" }
  ]
},
{ title: "DAY 3「嘘つきはどっち？」", target: 2, max: 5,
  intro: [
    { expr: "pout", text: "あんたさ、あたしの目ばっか見てない？" },
    { expr: "shy", text: "……片方は鍵穴、片方は歯車。向こう側の住人の印。そんなに気になる？" },
    { expr: "laugh", text: "歯車の目はね、止まった時間を見てるの。……ここ、時計が回らないんだよね。今日は視線でも嘘つくよ。" },
    { expr: "normal", text: "嘘つきはどっちか、見分けてみな。" }
  ],
  choice: { options: [
    { label: "「気になるよ」", rel: 1, flag: "eyesHonest",
      reply: [{ expr: "shy", text: "……っ。そういうの、さらっと言うのやめな。……調子狂う。" }] },
    { label: "「読んでるだけ」", rel: 0, flag: "eyesCold",
      reply: [{ expr: "pout", text: "ふーん。じゃあ、読み違えさせてあげる。" }] }
  ]},
  win: [
    { expr: "surprise", text: "……視線の嘘まで見抜くとか。あんた、ほんとやりにくい。" },
    { expr: "normal", text: "明日は負けない。管理人の本気、見せてあげる。" }
  ],
  lose: [
    { expr: "laugh", text: "あはは、引っかかった。視線って、便利だよね。" },
    { expr: "pout", text: "……でも、あんたが悔しがる顔は、ちょっと好き。内緒。" }
  ]
},
{ title: "DAY 4「今日は負けない」", target: 3, max: 5,
  intro: [
    { expr: "pout", text: "今日は絶対負けない。" },
    { expr: "normal", text: "審査を甘くしたら、決まり破りなの。あんたの得意な手、もう分かってる。対抗するよ。" },
    { expr: "laugh", text: "……その顔、ムカつく。笑ってられるのも今のうちだよ。" },
    { expr: "pout", text: "途中で気分が変わることもある。ついてこれる？" }
  ],
  choice: { options: [
    { label: "「本気なんだね」", rel: 1, flag: "acknowledged",
      reply: [{ expr: "shy", text: "……あんたのせいでしょ。来るやつに本気になるの、久しぶりなんだから。……何年ぶりだろ。" }] },
    { label: "「かかってきな」", rel: 0, flag: "provoked4",
      reply: [{ expr: "laugh", text: "いいよ。その余裕、崩してあげる。" }] }
  ]},
  win: [
    { expr: "pout", text: "……っ、くやしい。ほんとに、くやしい。" },
    { expr: "shy", text: "……でも、楽しかった。……あ、いや。なんでもない。" }
  ],
  lose: [
    { expr: "laugh", text: "ほら、勝った。あたしの本気、どうだった？" },
    { expr: "normal", text: "……明日は、少しだけ話してあげる。昔、鍵を預けに来た人の話。" }
  ]
},
{ title: "DAY 5「ちょっとだけ、昔の話」", target: 2, max: 4,
  intro: [
    { expr: "sleepy", text: "昔もね、こうやって遊んでたんだ。鍵を預けに来た人と。" },
    { expr: "normal", text: "「明日、取りに来る」って笑ってた。……来なかったけどね。鍵も、この銀の首飾りも、置いたまま。" },
    { expr: "shy", text: "……触るな。忘れ物なの。返せないまま、ずっと棚にあるだけ。" },
    { expr: "normal", text: "この部屋の鍵、全部開けたら帰れるって言ったけど。……最後の1つは、ちょっと違うんだ。" }
  ],
  choice: { options: [
    { label: "黙って聞く", rel: 2, flag: "listened",
      reply: [
        { expr: "shy", text: "……聞かないんだ。そういうとこ、ずるい。" },
        { expr: "normal", text: "あの人の鍵と一緒にね、あたしの鍵もしまい込んじゃった。……今のなし。ゲームしよ。" }
      ]},
    { label: "「誰と遊んでたの？」", rel: 0, flag: "pried",
      reply: [
        { expr: "pout", text: "……しつこい。首飾りの話は、もうしない。" },
        { expr: "sleepy", text: "……まあ、いいけど。ゲームしよ。あんたは、明日も来るんでしょ。" }
      ]}
  ]},
  win: [
    { expr: "shy", text: "……あんたの前だと、嘘が下手になる。管理人失格だね。" },
    { expr: "normal", text: "明日も来て。……理由は言わない。来なかった人とは、違うって信じたいだけ。" }
  ],
  lose: [
    { expr: "normal", text: "ふふ。今日はあたしの勝ち。" },
    { expr: "shy", text: "……昔の話、したの久しぶりだった。首飾り、もう隠さない。……ありがと、聞いてくれて。" }
  ]
},
{ title: "DAY 6「終わらなければいいのに」", target: 2, max: 5,
  intro: [
    { expr: "shy", text: "今日は……ゆっくりやろ。六晩目だね。" },
    { expr: "normal", text: "別に急いでないでしょ？　明日で審査も終わり。あんたは帰れて、あたしは……また一人。" },
    { expr: "pout", text: "……終わったら、あんた帰っちゃうんだよね。棚の鍵、数える日々に戻るだけ。" },
    { expr: "laugh", text: "あ、いや。なんでもない。ゲームしよ、ゲーム。" }
  ],
  choice: { options: [
    { label: "「ゆっくりやろう」", rel: 1, flag: "slowDay",
      reply: [{ expr: "shy", text: "……うん。じゃあ、今日は長く遊ぼ。" }] },
    { label: "「勝負は勝負だよ」", rel: 0, flag: "serious6",
      reply: [{ expr: "pout", text: "……分かってる。分かってるけどさ。" }] }
  ]},
  win: [
    { expr: "shy", text: "……明日、最後だね。七晩目。" },
    { expr: "normal", text: "ちゃんと勝ってよ。……あたしのことは、気にしなくていいから。慣れてるし、一人は。" }
  ],
  lose: [
    { expr: "normal", text: "……今日は、あたしの勝ち。でも、なんか嬉しくない。" },
    { expr: "shy", text: "明日も、来てね。最後まで、付き合って。……約束、破らないで。" }
  ]
},
{ title: "DAY 7「最後の鍵」", target: 2, max: 4,
  intro: [
    { expr: "normal", text: "……今日で最後だね。七晩目。" },
    { expr: "pout", text: "ちゃんと勝ってよ。手加減はしない。審査、最後までやるから。" },
    { expr: "shy", text: "……あたしのことは、気にしなくていいから。暇だったし。……ほんとは、ずっと暇だったの。" },
    { expr: "laugh", text: "はじめましての時みたいに、よわよわさんって呼んであげようか？　……もう、呼べないね。目、離さないで。" }
  ],
  choice: null,
  win: [
    { expr: "surprise", text: "……負けた。ほんとに、負けた。" }
  ],
  lose: [
    { expr: "laugh", text: "ざんねん。最後の鍵は、まだあたしのもの。" },
    { expr: "shy", text: "……また明日、来なよ。夢は続くから。待ってるとは言わないけど。" }
  ],
  loseRetry: [
    { expr: "normal", text: "……また来たんだ。来なかった人とは、ほんとに違うね。" },
    { expr: "shy", text: "……来てくれてよかった。今度こそ、ちゃんと勝って。あたしも、覚悟するから。" }
  ]
}
],
en: [
{ title: "DAY 1 — \"Nice to Meet You, Weakling\"", target: 2, max: 4,
  intro: [
    { expr: "sleepy", text: "...Who are you? You've got the face of someone who's lost something." },
    { expr: "normal", text: "Whatever. I was bored. ...For ages. Play a game with me." },
    { expr: "laugh", text: "This is the other side of the keyhole. I might be keeping your key. Right hand, left hand, or hair — one empty, one a trap." },
    { expr: "pout", text: "The rule says I can't hand it to just anyone. Watch how I'm acting. ...Think you can win?" }
  ],
  choice: { options: [
    { label: "\"I'll win. Watch me.\"", rel: 0, flag: "defiant",
      reply: [{ expr: "laugh", text: "Oh? Big talk. ...Then I won't hold back." }] },
    { label: "Smile and sit down", rel: 1, flag: "gentle1",
      reply: [{ expr: "normal", text: "...What are you smiling at? Everyone who comes here looks ready to cry. Weird. ...Fine, sit." }] }
  ]},
  win: [
    { expr: "surprise", text: "Huh. You're not bad. Night one: you pass." },
    { expr: "shy", text: "...Come back tomorrow? Sleep, and you'll be here. Not that I care. I'm just bored." }
  ],
  lose: [
    { expr: "laugh", text: "Hehe. You really are a weakling. I can't hand your key over like this." },
    { expr: "normal", text: "...Come back tomorrow. I'll keep you company until you remember what you lost." }
  ]
},
{ title: "DAY 2 — \"You Came Back\"", target: 2, max: 4,
  intro: [
    { expr: "normal", text: "...You came back. Night two." },
    { expr: "pout", text: "Keys left in my keeping can only go back to someone who truly needs them. That's the rule. So the test goes on." },
    { expr: "laugh", text: "Oh, right. From today, you can call out a bluff. Gather two clues first, then pick the one you suspect." },
    { expr: "normal", text: "Get it right and only that lie is exposed. Get it wrong and only that clue was true. ...See through the keeper, if you can." }
  ],
  choice: { options: [
    { label: "\"You remembered me.\"", rel: 1, flag: "noticedMemory",
      reply: [{ expr: "shy", text: "...I didn't. Remembering the faces of people who leave keys is my job. ...Really." }] },
    { label: "\"I'll win again today.\"", rel: 0, flag: "defiant2",
      reply: [{ expr: "pout", text: "Hmph. Then I'll show you a little of my serious side." }] }
  ]},
  win: [
    { expr: "pout", text: "...Ugh. Using callouts now? You're getting hard to deal with." },
    { expr: "normal", text: "Tomorrow I'll change how I lie. I'll count every key on the shelf while I wait." }
  ],
  lose: [
    { expr: "laugh", text: "See? Yesterday was a fluke. Still can't give your key back." },
    { expr: "shy", text: "...But I'm a little glad you came back. ...Just a little." }
  ]
},
{ title: "DAY 3 — \"Which of Us Is Lying?\"", target: 2, max: 5,
  intro: [
    { expr: "pout", text: "Hey. You keep staring at my eyes, don't you?" },
    { expr: "shy", text: "...One's a keyhole, one's a gear. The mark of someone from this side. That curious?" },
    { expr: "laugh", text: "The gear eye watches stopped time. ...Clocks don't turn in here. Today I'll lie with my gaze, too." },
    { expr: "normal", text: "So — which of us is the liar? Figure it out." }
  ],
  choice: { options: [
    { label: "\"I am curious.\"", rel: 1, flag: "eyesHonest",
      reply: [{ expr: "shy", text: "...Don't say things like that so easily. ...It throws me off." }] },
    { label: "\"I'm just reading you.\"", rel: 0, flag: "eyesCold",
      reply: [{ expr: "pout", text: "Hmph. Then I'll make you misread me." }] }
  ]},
  win: [
    { expr: "surprise", text: "...You saw through my gaze, too? You're really hard to deal with." },
    { expr: "normal", text: "Tomorrow I won't lose. I'll show you the keeper, serious." }
  ],
  lose: [
    { expr: "laugh", text: "Ahaha, you fell for it. Eyes are useful, aren't they?" },
    { expr: "pout", text: "...But I kind of like that frustrated face. Keep that secret." }
  ]
},
{ title: "DAY 4 — \"I Won't Lose Today\"", target: 3, max: 5,
  intro: [
    { expr: "pout", text: "I absolutely won't lose today." },
    { expr: "normal", text: "Going easy on the test would break the rule. I know your favorite moves now. I'll counter them." },
    { expr: "laugh", text: "...That face annoys me. Enjoy smiling while you can." },
    { expr: "pout", text: "My mood might change partway, too. Can you keep up?" }
  ],
  choice: { options: [
    { label: "\"You're serious today.\"", rel: 1, flag: "acknowledged",
      reply: [{ expr: "shy", text: "...It's your fault. It's been ages since I got serious with someone who came here. ...How many years, I wonder." }] },
    { label: "\"Bring it on.\"", rel: 0, flag: "provoked4",
      reply: [{ expr: "laugh", text: "Fine. I'll wipe that confidence off your face." }] }
  ]},
  win: [
    { expr: "pout", text: "...That stings. It really, really stings." },
    { expr: "shy", text: "...But it was fun. ...Ah, no. Forget it." }
  ],
  lose: [
    { expr: "laugh", text: "See? I win. How was my serious side?" },
    { expr: "normal", text: "...Tomorrow, I'll tell you a little. About someone who once left me a key." }
  ]
},
{ title: "DAY 5 — \"A Little About the Past\"", target: 2, max: 4,
  intro: [
    { expr: "sleepy", text: "I used to play like this, a long time ago. With someone who left me a key." },
    { expr: "normal", text: "\"I'll come get it tomorrow,\" they laughed. ...They never did. The key, and this silver necklace, left behind." },
    { expr: "shy", text: "...Don't touch it. It's a forgotten thing. Still on the shelf, never returned." },
    { expr: "normal", text: "I said opening every lock would let you leave. ...But the last one is a little different." }
  ],
  choice: { options: [
    { label: "Listen quietly", rel: 2, flag: "listened",
      reply: [
        { expr: "shy", text: "...You're not asking. That's unfair of you." },
        { expr: "normal", text: "I locked my own key away with theirs, you know. ...Forget I said that. Let's play." }
      ]},
    { label: "\"Who did you play with?\"", rel: 0, flag: "pried",
      reply: [
        { expr: "pout", text: "...Persistent. No more about the necklace." },
        { expr: "sleepy", text: "...Whatever. Let's play. You'll come tomorrow, right?" }
      ]}
  ]},
  win: [
    { expr: "shy", text: "...Around you, I get worse at lying. Some keeper I am." },
    { expr: "normal", text: "Come tomorrow. ...I'm not saying why. I just want to believe you're different from the one who never came." }
  ],
  lose: [
    { expr: "normal", text: "Hehe. I win today." },
    { expr: "shy", text: "...It's been a while since I talked about the past. I won't hide the necklace anymore. ...Thanks for listening." }
  ]
},
{ title: "DAY 6 — \"If Only This Wouldn't End\"", target: 2, max: 5,
  intro: [
    { expr: "shy", text: "Today... let's take it slow. Night six." },
    { expr: "normal", text: "You're not in a hurry, right? Tomorrow the test ends. You go home, and I... am alone again." },
    { expr: "pout", text: "...When it ends, you'll leave, won't you? Back to counting keys on the shelf." },
    { expr: "laugh", text: "Ah, no. Forget it. Let's play. Play!" }
  ],
  choice: { options: [
    { label: "\"Let's take it slow.\"", rel: 1, flag: "slowDay",
      reply: [{ expr: "shy", text: "...Okay. Then let's play for a long time today." }] },
    { label: "\"A match is a match.\"", rel: 0, flag: "serious6",
      reply: [{ expr: "pout", text: "...I know. I know, but still." }] }
  ]},
  win: [
    { expr: "shy", text: "...Tomorrow is the last day. Night seven." },
    { expr: "normal", text: "Win properly, okay? ...Don't worry about me. I'm used to being alone." }
  ],
  lose: [
    { expr: "normal", text: "...I win today. But it doesn't feel good." },
    { expr: "shy", text: "Come tomorrow. Stay with me to the end. ...Don't break your promise." }
  ]
},
{ title: "DAY 7 — \"The Last Key\"", target: 2, max: 4,
  intro: [
    { expr: "normal", text: "...Today is the last day. Night seven." },
    { expr: "pout", text: "Win properly. I won't hold back. The test runs to the end." },
    { expr: "shy", text: "...Don't worry about me. I was bored, that's all. ...The truth is, I was bored for a very long time." },
    { expr: "laugh", text: "Want me to call you 'weakling' again, like the first day? ...I can't, anymore. Don't take your eyes off me." }
  ],
  choice: null,
  win: [
    { expr: "surprise", text: "...I lost. I really lost." }
  ],
  lose: [
    { expr: "laugh", text: "Too bad. The last key is still mine." },
    { expr: "shy", text: "...Come again tomorrow. The dream goes on. Not that I'll be waiting." }
  ],
  loseRetry: [
    { expr: "normal", text: "...You came back. You're really nothing like the one who never did." },
    { expr: "shy", text: "...I'm glad you came. This time, win properly. I'll brace myself, too." }
  ]
}
]
};
function storyDayData(day){
  return STORY_DAYS[lang][Math.min(Math.max(day, 1), 7) - 1];
}

/* ================= 設定（難易度・文字速度・演出軽減） ================= */
var SETTINGS_STORAGE_KEY = "rache-settings-v2";
function saveExtraSettings(){
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify({
      version: 2, difficulty: difficulty,
      textSpeed: textSpeed, reduceMotion: reduceMotion
    }));
  } catch (e) { /* 保存できない環境ではセッション内のみ */ }
}
(function loadExtraSettings(){
  try {
    var parsed = JSON.parse(localStorage.getItem(SETTINGS_STORAGE_KEY) || "null");
    if (!parsed || typeof parsed !== "object") return;
    if (["easy", "normal", "hard"].indexOf(parsed.difficulty) >= 0){
      difficulty = parsed.difficulty;
    }
    if (["instant", "fast", "normal", "slow"].indexOf(parsed.textSpeed) >= 0){
      textSpeed = parsed.textSpeed;
    }
    if (typeof parsed.reduceMotion === "boolean"){
      reduceMotion = parsed.reduceMotion;
      document.body.classList.toggle("reduce-motion", reduceMotion);
    }
  } catch (e) { /* 破損時は既定値のまま */ }
})();
function renderExtraSettings(){
  $("difficultyLabel").textContent = storyText("difficultyLabel");
  $("difficultyNote").textContent = storyText("difficultyNote");
  document.querySelectorAll("#difficultySeg button").forEach(function(b){
    b.classList.toggle("active", b.getAttribute("data-diff") === difficulty);
    b.setAttribute("aria-pressed",
      b.getAttribute("data-diff") === difficulty ? "true" : "false");
  });
  document.querySelectorAll("#langSeg button").forEach(function(b){
    b.classList.toggle("active", b.getAttribute("data-lang") === lang);
    b.setAttribute("aria-pressed",
      b.getAttribute("data-lang") === lang ? "true" : "false");
  });
}
document.querySelectorAll("#difficultySeg button").forEach(function(b){
  b.addEventListener("click", function(){
    difficulty = b.getAttribute("data-diff");
    if (!started && gameMode === "quick"){
      maxHearts = quickMaxHearts(); hearts = maxHearts; updateHUD();
    }
    saveExtraSettings();
    renderSettings();
    sfx("select");
  });
});
document.querySelectorAll("#langSeg button").forEach(function(b){
  b.addEventListener("click", function(){
    sfx("select");
    setLang(b.getAttribute("data-lang"));
  });
});
$("titleSettingsBtn").addEventListener("click", function(e){
  e.stopPropagation();
  var pop = $("settingsPop");
  var open = pop.classList.toggle("show");
  $("settingsBtn").setAttribute("aria-expanded", open ? "true" : "false");
  sfx(open ? "select" : "back");
});

/* ================= 記憶システム =================
   行動履歴だけをブラウザ内に保存し、条件分岐でセリフを変える。
   実際に起きていないことは言わない。同じ記憶セリフは続けて出さない。 */
var MEMORY_STORAGE_KEY = "rache-memory-v2";
function emptyMemory(){
  return {
    version: 2, plays: 0, wins: 0, losses: 0,
    streak: 0, bestStreak: 0, worstStreak: 0,
    spotSelect: [0, 0, 0], spotOpen: [0, 0, 0],
    actions: { feint: 0, ask: 0, provoke: 0, wait: 0, callout: 0 },
    calloutHits: 0, calloutMisses: 0,
    believedOpening: 0, doubtedOpening: 0,
    trustedAdvice: 0, doubtedAdvice: 0, comebackWins: 0,
    choices: {}, secrets: [], endings: [], patterns: {},
    lastPlayedAt: null, lastResult: null,
    memoryLineHistory: []
  };
}
function loadMemory(){
  var m = emptyMemory();
  try {
    var parsed = JSON.parse(localStorage.getItem(MEMORY_STORAGE_KEY) || "null");
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return m;
    ["plays", "wins", "losses", "bestStreak", "worstStreak",
     "calloutHits", "calloutMisses", "believedOpening", "doubtedOpening",
     "trustedAdvice", "doubtedAdvice", "comebackWins"].forEach(function(k){
      m[k] = sanitizeCount(parsed[k]);
    });
    m.streak = (typeof parsed.streak === "number" && isFinite(parsed.streak))
      ? Math.max(-99, Math.min(99, Math.floor(parsed.streak))) : 0;
    ["spotSelect", "spotOpen"].forEach(function(k){
      if (Array.isArray(parsed[k])){
        for (var i = 0; i < 3; i++) m[k][i] = sanitizeCount(parsed[k][i]);
      }
    });
    if (parsed.actions && typeof parsed.actions === "object"){
      Object.keys(m.actions).forEach(function(k){
        m.actions[k] = sanitizeCount(parsed.actions[k]);
      });
    }
    if (parsed.choices && typeof parsed.choices === "object" &&
        !Array.isArray(parsed.choices)){
      m.choices = parsed.choices;
    }
    if (parsed.patterns && typeof parsed.patterns === "object" &&
        !Array.isArray(parsed.patterns)){
      Object.keys(parsed.patterns).slice(0, 24).forEach(function(k){
        if (/^[a-z>]+$/.test(k)) m.patterns[k] = Math.min(9, sanitizeCount(parsed.patterns[k]));
      });
    }
    ["secrets", "endings", "memoryLineHistory"].forEach(function(k){
      if (Array.isArray(parsed[k])){
        m[k] = parsed[k].filter(function(v){ return typeof v === "string"; })
          .slice(-12);
      }
    });
    m.lastPlayedAt = (typeof parsed.lastPlayedAt === "number" &&
      isFinite(parsed.lastPlayedAt)) ? parsed.lastPlayedAt : null;
    m.lastResult = ["win", "lose"].indexOf(parsed.lastResult) >= 0
      ? parsed.lastResult : null;
    return m;
  } catch (e) {
    return m; /* 破損時は初期化して壊れない */
  }
}
var memoryData = loadMemory();
var sessionPrevPlayedAt = memoryData.lastPlayedAt;
var sessionMemoryLineShown = false;
function saveMemory(){
  try {
    localStorage.setItem(MEMORY_STORAGE_KEY, JSON.stringify(memoryData));
  } catch (e) { /* 保存できない環境ではセッション内のみ */ }
}
function memoryOnPlayStart(){
  memoryData.plays++;
  memoryData.lastPlayedAt = Date.now();
  saveMemory();
}
function memoryOnAction(action){
  if (memoryData.actions[action] != null) memoryData.actions[action]++;
  memoryData.lastPlayedAt = Date.now();
  saveMemory();
}
function memoryOnSelectSpot(spot){
  memoryData.spotSelect[spot]++;
  saveMemory();
}
function memoryOnOpen(spot, content){
  memoryData.spotOpen[spot]++;
  if (content === "key"){
    if (hearts === 1) memoryData.comebackWins++; /* 最後のハートでの逆転 */
    memoryData.wins++;
    memoryData.streak = memoryData.streak > 0 ? memoryData.streak + 1 : 1;
    memoryData.bestStreak = Math.max(memoryData.bestStreak, memoryData.streak);
    memoryData.lastResult = "win";
  } else {
    memoryData.losses++;
    memoryData.streak = memoryData.streak < 0 ? memoryData.streak - 1 : -1;
    memoryData.worstStreak = Math.max(memoryData.worstStreak, -memoryData.streak);
    memoryData.lastResult = "lose";
  }
  /* 最初の発言を信じた／疑った（鍵だと言われた場所を開けたか） */
  var opening = null;
  roundClues.forEach(function(c){ if (c.type === "opening") opening = c; });
  if (opening && opening.claim === "key" && !tutorial){
    if (spot === opening.box) memoryData.believedOpening++;
    else memoryData.doubtedOpening++;
  }
  saveMemory();
}
function memoryOnRunEnd(state){
  if (state.type === "clear" && memoryData.endings.indexOf("clear") < 0){
    memoryData.endings.push("clear");
  }
  saveMemory();
}
function memoryRecordChoice(id, value){
  memoryData.choices[id] = value;
  saveMemory();
}
function memoryRecordSecret(id){
  if (memoryData.secrets.indexOf(id) < 0) memoryData.secrets.push(id);
  saveMemory();
}
/* 行動順の長期記憶。次回プレイ開始時に最大2回分だけ引き継ぎ、
   順番を変えるたびに古い順番の記憶は薄れる。 */
function memoryRecordPattern(pat){
  if (!memoryData.patterns) memoryData.patterns = {};
  Object.keys(memoryData.patterns).forEach(function(k){
    if (k !== pat){
      memoryData.patterns[k]--;
      if (memoryData.patterns[k] <= 0) delete memoryData.patterns[k];
    }
  });
  memoryData.patterns[pat] = Math.min(9, (memoryData.patterns[pat] || 0) + 1);
  saveMemory();
}
function loadPatternMemory(){
  patternCounts = {};
  if (memoryData && memoryData.patterns){
    Object.keys(memoryData.patterns).forEach(function(k){
      patternCounts[k] = Math.min(2, memoryData.patterns[k] || 0);
    });
  }
}
function memoryRecordEnding(id){
  if (memoryData.endings.indexOf(id) < 0) memoryData.endings.push(id);
  saveMemory();
}
function favoriteSpot(){
  var total = memoryData.spotSelect[0] + memoryData.spotSelect[1] +
    memoryData.spotSelect[2];
  var best = 0;
  for (var i = 1; i < 3; i++){
    if (memoryData.spotSelect[i] > memoryData.spotSelect[best]) best = i;
  }
  return { spot: best, count: memoryData.spotSelect[best], total: total };
}
function favoriteAction(){
  var best = null, bestN = 0;
  Object.keys(memoryData.actions).forEach(function(k){
    if (memoryData.actions[k] > bestN){ bestN = memoryData.actions[k]; best = k; }
  });
  return { action: best, count: bestN };
}

/* 記憶セリフ：優先順位付き。条件を満たした事実だけを言う */
var MEMORY_LINES = {
ja: {
  absence: ["……久しぶり。棚の鍵、数え終わっちゃった。別に待ってなかったけど。", "……来たんだ。ずいぶん空いたね。来ないかと思った。"],
  returned: ["……おかえり。鍵、返したはずなのに。なんか、また来る気がしてた。", "……また来たんだ。終わったはずなのに。……暇だったし、付き合うよ。"],
  winStreak: ["最近、調子いいじゃん。……悔しい。", "連勝中だね。今日で止めてあげる。"],
  loseStreak: ["最近、負け続きだね。……大丈夫？", "ふふっ。今日は勝てるといいね。"],
  lastLoss: ["前のこと、まだ悔しい？　顔に出てる。", "前はあたしの勝ちだったね。今日はどうかな。"],
  lastWin: ["前は調子悪かっただけ。今日は本気だから。", "前のは、まぐれだと思ってる。"],
  favoriteSpot: function(name){
    return ["また" + name + "？　あんた、ほんとそこ好きだね。",
            name + "ばっか見てるよね、あんた。"];
  },
  provokeHeavy: ["あんた、性格悪いよね。……あたしもだけど。", "また挑発する気？　慣れちゃったよ。"],
  waitHeavy: ["また黙って待つの？　視線、誘導しちゃうよ。", "あんた、待つの好きだね。……見られてる感じ、する。"],
  askHeavy: ["質問ばっか。……あたしの声、聞きたいだけ？", "また聞くの？　嘘も混ぜるよ。"],
  feintHeavy: ["選ぶふり、好きだね。……心臓に悪いんだけど。"],
  calloutSharp: ["ほんと、やりにくいなぁ。少しくらい騙されてくれてもいいじゃん。",
                 "あんたの指摘、鋭いよね。……認めたくないけど。"],
  believed: ["あんた、あたしの言葉を信じがちだよね。……気をつけな。"],
  comeback: ["最後のハートで当てたの、覚えてるよ。……あれは、ちょっと格好よかった。内緒。",
             "追い込まれてから強いよね、あんた。……前もそうだった。"],
  yesterdayWin: ["昨日はあんたの勝ちだったね。……今日は取り返す。",
                 "昨日のこと、まだ悔しい。……今日こそ。"],
  yesterdayLose: ["昨日はあたしの勝ち。……今日も、来てくれたんだ。",
                  "昨日の負け、引きずってない？　顔に出てるよ。……今日は勝てるかもね。"]
},
en: {
  absence: ["...Long time no see. I finished counting the shelf keys. Not that I was waiting.", "...You came. It's been a while. I thought you might not."],
  returned: ["...Welcome back. I gave your key back, didn't I? I had a feeling you'd come again.", "...You came back. Even though it ended. ...I was bored, so fine. I'll play."],
  winStreak: ["You're on a roll lately. ...That stings.", "Winning streak, huh? I'll stop it today."],
  loseStreak: ["You've been losing a lot lately. ...Are you okay?", "Hehe. Hope you win today."],
  lastLoss: ["Still sore about last time? It's on your face.", "I won last time. How about today?"],
  lastWin: ["I was just off my game last time. Today I'm serious.", "Last time was a fluke. I'm sure of it."],
  favoriteSpot: function(name){
    return ["My " + name + " again? You really like that spot.",
            "You keep looking at my " + name + ", don't you?"];
  },
  provokeHeavy: ["You have a nasty personality. ...So do I, though.", "Provoking me again? I'm used to it now."],
  waitHeavy: ["Waiting quietly again? I might lead your eyes astray.", "You like waiting, huh? ...It feels like being watched."],
  askHeavy: ["So many questions. ...Do you just want to hear my voice?", "Asking again? I'll mix in lies, you know."],
  feintHeavy: ["You love fake picks. ...They're bad for my heart."],
  calloutSharp: ["You're really hard to deal with. Let yourself be fooled a little.",
                 "Your callouts are sharp. ...Not that I want to admit it."],
  believed: ["You tend to believe my words, don't you? ...Careful."],
  comeback: ["I remember you finding it on your last heart. ...That was kind of cool. Keep it secret.",
             "You're strong when cornered. ...You were last time, too."],
  yesterdayWin: ["You won yesterday. ...Today I take it back.",
                 "I'm still sore about yesterday. ...Today, for sure."],
  yesterdayLose: ["I won yesterday. ...And you still came back today.",
                  "Still carrying yesterday's loss? It's on your face. ...Maybe you win today."]
}
};
function pickMemoryLine(){
  if (sessionMemoryLineShown && gameMode === "quick") return null;
  var m = memoryData;
  var candidates = [];
  var daysAway = sessionPrevPlayedAt
    ? (Date.now() - sessionPrevPlayedAt) / 86400000 : 0;
  if (gameMode === "story" && storyDay >= 2 && typeof storyState !== "undefined" &&
      storyState && Array.isArray(storyState.dayWins) &&
      typeof storyState.dayWins[storyDay - 2] === "boolean"){
    candidates.push((storyState.dayWins[storyDay - 2]
      ? "yesterdayWin" : "yesterdayLose") + "@" + storyDay);
  }
  if (m.comebackWins >= 1) candidates.push("comeback");
  if (m.plays >= 2 && daysAway >= 3) candidates.push("absence");
  if (m.endings.length > 0 && m.plays >= 2) candidates.push("returned");
  if (m.streak >= 3) candidates.push("winStreak");
  if (m.streak <= -3) candidates.push("loseStreak");
  if (m.lastResult === "lose" && m.losses >= 1) candidates.push("lastLoss");
  if (m.lastResult === "win" && m.wins >= 1) candidates.push("lastWin");
  var fav = favoriteSpot();
  if (fav.count >= 5 && fav.total > 0 && fav.count / fav.total >= 0.4){
    candidates.push("favoriteSpot");
  }
  var fa = favoriteAction();
  if (fa.action === "provoke" && fa.count >= 8) candidates.push("provokeHeavy");
  if (fa.action === "wait" && fa.count >= 8) candidates.push("waitHeavy");
  if (fa.action === "ask" && fa.count >= 8) candidates.push("askHeavy");
  if (fa.action === "feint" && fa.count >= 6) candidates.push("feintHeavy");
  if (m.calloutHits >= 5) candidates.push("calloutSharp");
  if (m.believedOpening >= 5 &&
      m.believedOpening > m.doubtedOpening * 1.5) candidates.push("believed");
  var recent = m.memoryLineHistory.slice(-3);
  for (var i = 0; i < candidates.length; i++){
    var id = candidates[i];
    if (recent.indexOf(id) >= 0) continue;
    var lines = MEMORY_LINES[lang][id.split("@")[0]];
    var arr = typeof lines === "function" ? lines(D.spotNames[fav.spot]) : lines;
    var text = arr[pickBagIndex("memory." + id, arr.length)];
    m.memoryLineHistory.push(id);
    m.memoryLineHistory = m.memoryLineHistory.slice(-12);
    saveMemory();
    sessionMemoryLineShown = true;
    return text;
  }
  return null;
}
function memoryStatsPairs(){
  var ja = lang === "ja";
  var fav = favoriteSpot();
  var fa = favoriteAction();
  var actionNames = ja
    ? { feint: "選ぶふり", ask: "質問", provoke: "挑発", wait: "黙って待つ", callout: "イカサマ指摘" }
    : { feint: "Fake a pick", ask: "Ask", provoke: "Provoke", wait: "Wait", callout: "Call out" };
  var endingNames = storyText("endingNames");
  var endings = memoryData.endings.map(function(id){
    return endingNames[id] || id;
  });
  var last = memoryData.lastPlayedAt
    ? new Date(memoryData.lastPlayedAt).toLocaleDateString(ja ? "ja-JP" : "en-US")
    : "—";
  return [
    [ja ? "よく選ぶ場所" : "Favorite spot",
     fav.count > 0 ? D.spotNames[fav.spot] + "（" + fav.count + (ja ? "回）" : ")") : "—"],
    [ja ? "よく使う行動" : "Favorite action",
     fa.action ? actionNames[fa.action] + "（" + fa.count + (ja ? "回）" : ")") : "—"],
    [ja ? "指摘の成功／失敗" : "Callouts hit / missed",
     memoryData.calloutHits + " / " + memoryData.calloutMisses],
    [ja ? "発言を信じた／疑った" : "Believed / doubted her words",
     memoryData.believedOpening + " / " + memoryData.doubtedOpening],
    [ja ? "助言を信じた／疑った" : "Trusted / doubted her advice",
     memoryData.trustedAdvice + " / " + memoryData.doubtedAdvice],
    [ja ? "連勝・連敗の記録" : "Best streaks",
     ja ? ("連勝" + memoryData.bestStreak + "・連敗" + memoryData.worstStreak)
        : (memoryData.bestStreak + " wins / " + memoryData.worstStreak + " losses")],
    [ja ? "到達した結末" : "Endings reached",
     endings.length ? endings.join(ja ? "、" : ", ") : "—"],
    [ja ? "最後に会った日" : "Last played", last]
  ];
}

/* ================= 本音図鑑：ヒントと入手の優先付け =================
   完全ランダム周回を避け、遊び方や物語と関連する本音を優先して出す */
var HONNE_HINTS = {
ja: [
  "初めてクリアしたときに聞けるかも", "指摘で嘘を何度も暴いたクリアで",
  "何度も通ってクリアすると", "クリアを重ねると、ふと漏らす",
  "早開けで鍵を当て続けたクリアで", "罠を踏まずにクリアすると",
  "通算クリアを重ねると", "ハート満タンでクリアすると",
  "気分変化のラウンドを読み切ったクリアで", "罠知らずのクリアで",
  "常連になってクリアすると", "クリアを重ねると、ふと漏らす",
  "何度も会いに来てクリアすると", "クリアを重ねると、ふと漏らす",
  "反応をよく読んだクリアで", "クリアを重ねると、ふと漏らす",
  "何度も通った先のクリアで", "指摘と読みで勝ち切ったクリアで",
  "ストーリーで帰らず、彼女のもとに残ると", "ストーリーで最後の鍵を彼女に返すと"
],
en: [
  "Maybe on your first clear", "Clear after exposing her lies again and again",
  "Keep coming back and clearing", "She lets it slip after many clears",
  "Clear while finding keys early, again and again", "Clear without stepping on a trap",
  "After many clears in total", "Clear with full hearts",
  "Clear after reading a mood-shift round", "A trap-free clear",
  "Clear once you're a regular", "She lets it slip after many clears",
  "Keep coming to see her and clear", "She lets it slip after many clears",
  "Clear by reading her reactions well", "She lets it slip after many clears",
  "Clear after many visits", "Win through with callouts and reads",
  "Stay with her instead of leaving, in the story", "Give the last key back to her, in the story"
]
};
function honneHint(i){
  return (lang === "ja" ? "ヒント：" : "Hint: ") + HONNE_HINTS[lang][i];
}
function pickHonneForClear(){
  var priority = [];
  if (records.clears === 0) priority.push(0);
  if ((runStats.callouts || 0) >= 2 || records.calloutHits >= 5) priority.push(1, 17);
  if (runStats.traps === 0) priority.push(5, 9);
  if (hearts >= 3) priority.push(7);
  if (records.earlyKeys >= 3) priority.push(4);
  if (records.moodShiftKeys >= 1) priority.push(8);
  if (runStats.moodReads >= 3) priority.push(14);
  if (records.clears >= 9) priority.push(10, 16);
  if (records.clears >= 4) priority.push(6, 12);
  if (records.clears >= 1) priority.push(2, 3, 11, 13, 15);
  for (var i = 0; i < priority.length; i++){
    if (honneCollection.indexOf(priority[i]) < 0) return priority[i];
  }
  /* 残りは未収集を順に。周回しても新しい本音が出やすい */
  var start = records.clears % HONNE_TOTAL;
  for (var k = 0; k < HONNE_TOTAL; k++){
    var idx = (start + k) % HONNE_TOTAL;
    if (honneCollection.indexOf(idx) < 0 && idx !== 18 && idx !== 19) return idx;
  }
  return pickBagIndex("honne", D.honne.length);
}

/* ================= イカサマ指摘：手がかり選択式 ================= */
function startCalloutPick(){
  calloutPicking = true;
  sfx("select");
  var note = $("calloutPickNote");
  note.innerHTML = "";
  note.appendChild(document.createTextNode(storyText("calloutPickNote")));
  var cancel = document.createElement("button");
  cancel.type = "button";
  cancel.className = "callout-cancel-btn";
  cancel.textContent = storyText("calloutCancel");
  cancel.addEventListener("click", function(){ cancelCalloutPick(); });
  note.appendChild(cancel);
  note.classList.add("show");
  $("gameScreen").classList.add("clues-open");
  $("gameScreen").classList.add("callout-picking");
  renderClueToggle();
  renderClues();
  clueList.scrollTop = 0;
  updateButtons();
}
function cancelCalloutPick(){
  if (!calloutPicking) return;
  calloutPicking = false;
  $("calloutPickNote").classList.remove("show");
  /* シートを閉じて行動・決定ボタンを必ず操作可能に戻す */
  $("gameScreen").classList.remove("clues-open");
  $("gameScreen").classList.remove("callout-picking");
  renderClueToggle();
  renderClues();
  updateButtons();
  sfx("back");
}
async function resolveCalloutPick(idx){
  if (!calloutPicking || busy || resolved) return;
  var clue = roundClues[idx];
  if (!isSuspectable(clue)) return;
  calloutPicking = false;
  $("calloutPickNote").classList.remove("show");
  /* 指摘が決まったらシートを閉じ、顔と台詞とボタンを見せる */
  $("gameScreen").classList.remove("clues-open");
  $("gameScreen").classList.remove("callout-picking");
  renderClueToggle();
  calloutUsed = true;
  calloutsUsedRun++;
  busy = true;
  spendAction("callout");
  var hit = isBluffClue(clue);
  if (hit){
    clue.exposed = true;
    justExposedIndex = idx;
    recordCalloutHit();
    memoryData.calloutHits++;
    runStats.callouts = (runStats.callouts || 0) + 1;
  } else {
    clue.verifiedTrue = true;
    memoryData.calloutMisses++;
  }
  saveMemory();
  pushClue({ type: "callout", box: -1, hit: hit, targetIndex: idx,
             mood: mood, phase: moodShifted ? 1 : 0 });
  sfx(hit ? "calloutHit" : "calloutMiss");
  if (hit) calloutHitStreak++; else calloutHitStreak = 0;
  if (hit){
    /* 余裕 → 一瞬の驚き → 動揺 → 強がり。台詞も段階に合わせる */
    setExpression("startle"); setActing("act-recoil", 0);
    await freezeBeat(360);
    playStageFx("callout");
    await speak(function(){
      return lang === "ja" ? "……っ" : "...!";
    }, { expr: "startle", waitClick: true, autoMs: 520, actCls: "act-recoil" });
  } else {
    playStageFx("callout-miss");
  }
  var lineIdx = hit
    ? pickBagIndex("calloutHit", D.calloutHitLines.length)
    : pickBagIndex("calloutMiss", D.calloutMissLines.length);
  var hitExpr = calloutHitStreak >= 2 || stage() >= 2 ? "shyhair" : "pout";
  await speak(function(){
    var lines = hit ? D.calloutHitLines : D.calloutMissLines;
    return lines[lineIdx].split("{clue}").join(clueLabel(roundClues[idx]));
  }, { expr: hit ? hitExpr : "laugh", waitClick: true, autoMs: 1400,
       actCls: hit ? "act-away" : "act-close act-rise",
       blush: hit && hitExpr === "shyhair" ? 1 : 0 });
  if (hit && calloutHitStreak >= 2){
    /* 連続で見破られた時だけの、照れ隠しが漏れる一言 */
    await speak(function(){
      return lang === "ja"
        ? "……なんで、そんなにあたしのこと分かるの。……別に、嬉しくないけど。"
        : "...Why do you read me so well? ...It's not like I'm happy about it.";
    }, { expr: "shyhair", waitClick: true, autoMs: 1500, blush: 2 });
  }
  /* 助言を疑って外れたときは、照れ隠しが漏れる */
  if (!hit && clue.type === "advice"){
    await speak(function(){
      return lang === "ja"
        ? "……は？　助けてあげたのに疑うとか。……勘違いすんな、つまんないだけ。"
        : "...Huh? I was helping you and you doubt me? ...Don't get the wrong idea. I was just bored.";
    }, { expr: "shyhair", waitClick: true, autoMs: 1400, blush: 2 });
  }
  if (typeof maybeStoryActionReaction === "function"){
    await maybeStoryActionReaction("callout");
  }
  if (typeof maybeAdaptWarning === "function") await maybeAdaptWarning("callout");
  if (typeof maybePatternReaction === "function") await maybePatternReaction("callout");
  await maybeShiftMood();
  clearActing(); setExpression(moodExpression());
  busy = false;
  updateButtons();
  afterActionNote();
}

/* ================= ストーリー進行とオートセーブ ================= */
var STORY_STORAGE_KEY = "rache-story-v2";
function emptyStory(){
  return {
    version: 2, day: 1, phase: "dayStart",
    hearts: 3, dayKeys: 0, dayRoundsDone: 0,
    relation: 0, flags: {}, choices: {},
    retryCount: 0, ending: null,
    runActionCounts: {}, totalRounds: 0,
    dayWins: [], helpedDay6: false, updatedAt: null,
    patternCounts: {}, calloutsUsedDay: 0, healsUsedDay: 0,
    emptyStreak: 0, altTrustDone: false, lastDayClose: false
  };
}
function loadStory(){
  var st = emptyStory();
  try {
    var parsed = JSON.parse(localStorage.getItem(STORY_STORAGE_KEY) || "null");
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    if (parsed.version !== 2) return null;
    st.day = Math.min(7, Math.max(1, sanitizeCount(parsed.day) || 1));
    st.phase = ["dayStart", "mid", "completed"].indexOf(parsed.phase) >= 0
      ? parsed.phase : "dayStart";
    st.hearts = Math.min(3, Math.max(1, sanitizeCount(parsed.hearts) || 3));
    st.dayKeys = Math.min(3, sanitizeCount(parsed.dayKeys));
    st.dayRoundsDone = Math.min(5, sanitizeCount(parsed.dayRoundsDone));
    st.relation = Math.min(20, sanitizeCount(parsed.relation));
    if (parsed.flags && typeof parsed.flags === "object") st.flags = parsed.flags;
    if (parsed.choices && typeof parsed.choices === "object") st.choices = parsed.choices;
    st.retryCount = sanitizeCount(parsed.retryCount);
    st.ending = typeof parsed.ending === "string" ? parsed.ending : null;
    if (parsed.runActionCounts && typeof parsed.runActionCounts === "object"){
      st.runActionCounts = parsed.runActionCounts;
    }
    st.totalRounds = sanitizeCount(parsed.totalRounds);
    if (Array.isArray(parsed.dayWins)) st.dayWins = parsed.dayWins.slice(0, 7);
    st.helpedDay6 = !!parsed.helpedDay6;
    if (parsed.patternCounts && typeof parsed.patternCounts === "object" &&
        !Array.isArray(parsed.patternCounts)){
      Object.keys(parsed.patternCounts).slice(0, 24).forEach(function(k){
        if (/^[a-z>]+$/.test(k)){
          st.patternCounts[k] = Math.min(9, sanitizeCount(parsed.patternCounts[k]));
        }
      });
    }
    st.calloutsUsedDay = Math.min(9, sanitizeCount(parsed.calloutsUsedDay));
    st.healsUsedDay = Math.min(9, sanitizeCount(parsed.healsUsedDay));
    st.emptyStreak = Math.min(9, sanitizeCount(parsed.emptyStreak));
    st.altTrustDone = !!parsed.altTrustDone;
    st.lastDayClose = !!parsed.lastDayClose;
    return st;
  } catch (e) {
    return null; /* 破損時は新規扱いにして壊れない */
  }
}
var storyState = loadStory();
var storyDayFlags = {};
function saveStory(){
  if (!storyState) return;
  storyState.updatedAt = Date.now();
  try {
    localStorage.setItem(STORY_STORAGE_KEY, JSON.stringify(storyState));
  } catch (e) { /* 保存できない環境ではセッション内のみ */ }
}
function storySaveCheckpoint(phase){
  if (gameMode !== "story" || !storyState) return;
  storyState.day = storyDay;
  storyState.phase = phase;
  storyState.hearts = hearts;
  storyState.dayKeys = storyDayKeys;
  storyState.dayRoundsDone = phase === "mid"
    ? Math.max(0, storyDayRound - 1) : 0;
  storyState.runActionCounts = runActionCounts;
  storyState.totalRounds = roundCount;
  storyState.patternCounts = patternCounts;
  storyState.calloutsUsedDay = calloutsUsedRun;
  storyState.healsUsedDay = healsUsedRun;
  storyState.emptyStreak = emptyStreak;
  saveStory();
}
function renderStoryTitle(){
  var btn = $("storyBtn");
  var newBtn = $("storyNewBtn");
  if (!btn) return;
  if (storyState && storyState.phase === "completed"){
    btn.textContent = storyText("storyAgain");
    newBtn.classList.add("hidden");
  } else if (storyState && (storyState.day > 1 || storyState.phase === "mid" ||
             storyState.totalRounds > 0)){
    btn.textContent = storyText("storyContinue")(storyState.day);
    newBtn.classList.remove("hidden");
    if (!newBtn.dataset.confirming) newBtn.textContent = storyText("storyNew");
  } else {
    btn.textContent = storyText("storyBtn");
    newBtn.classList.add("hidden");
  }
  if (!newBtn.dataset.confirming) newBtn.textContent = storyText("storyNew");
  $("titleSettingsBtn").textContent = storyText("settingsTitleBtn");
}
function showGameScreen(){
  document.body.classList.remove("opening-mode");
  document.body.classList.add("game-mode");
  setTitleHud(false);
  $("titleScreen").style.display = "none";
  $("openingScreen").classList.remove("show");
  $("collectionScreen").classList.remove("show");
  $("recordsScreen").classList.remove("show");
  hideEndScreen();
  $("gameScreen").style.display = "block";
  started = true;
  window.scrollTo({ top: 0, behavior: SCROLL_BEHAVIOR });
}
/* ストーリー対話の演技は日で変わる：
   DAY1 頬杖で見下ろす／DAY3-4 身を乗り出して本気／DAY5-7 照れ隠しが増える。
   対話中は選択できないので、手の動くポーズも誤ヒントにならない */
function storyDialogueExpr(expr){
  expr = expr || "normal";
  if (expr === "sleepy" && storyDay === 1) return "cheek";
  if (expr === "pout" && storyDay >= 3) return "lean";
  if (expr === "shy" && storyDay >= 5) return "shyhair";
  if (expr === "surprise" && storyDay >= 4) return "startle";
  return expr;
}
async function speakLines(lines, autoMs){
  for (var i = 0; i < lines.length; i++){
    (function(line){
      /* 言語切替でも同じ行の訳が出るよう、番号で引く */
    })(lines[i]);
    var idx = i;
    await speak(function(){
      var day = storyDayData(storyDay);
      var jaDay = STORY_DAYS.ja[Math.min(Math.max(storyDay, 1), 7) - 1];
      var enDay = STORY_DAYS.en[Math.min(Math.max(storyDay, 1), 7) - 1];
      var src = (lines === jaDay.intro || lines === enDay.intro) ? day.intro
        : (lines === jaDay.win || lines === enDay.win) ? day.win
        : (lines === jaDay.lose || lines === enDay.lose) ? day.lose
        : (lines === jaDay.loseRetry || lines === enDay.loseRetry) ? day.loseRetry : lines;
      return src[Math.min(idx, src.length - 1)].text;
    }, { expr: storyDialogueExpr(lines[idx].expr), waitClick: true,
         autoMs: autoMs == null ? 0 : autoMs,
         blush: storyDialogueExpr(lines[idx].expr) === "shyhair" ? 1 : 0 });
  }
}
function showChoices(options){
  return new Promise(function(resolve){
    choicePending = true;
    var panel = $("choicePanel");
    panel.setAttribute("aria-label", storyText("choiceLabel"));
    panel.innerHTML = "";
    var label = document.createElement("div");
    label.className = "choice-label";
    label.textContent = storyText("choiceLabel");
    panel.appendChild(label);
    options.forEach(function(opt, i){
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.textContent = opt.label;
      btn.addEventListener("click", function(){
        sfx("decide");
        panel.classList.remove("show");
        panel.innerHTML = "";
        choicePending = false;
        updateButtons();
        resolve(i);
      });
      panel.appendChild(btn);
    });
    panel.classList.add("show");
    updateButtons();
    /* キーボードでもそのまま選べるよう、最初の選択肢へフォーカスを移す */
    var first = panel.querySelector(".choice-btn");
    if (first) first.focus({ preventScroll: true });
  });
}
async function enterStoryDay(withIntro, decayAdapt){
  if (decayAdapt){
    /* 一晩空くと、彼女の対策も少し緩む。得意な手がずっと封じられないように */
    Object.keys(runActionCounts).forEach(function(k){
      runActionCounts[k] = Math.floor(runActionCounts[k] / 2);
    });
    Object.keys(patternCounts).forEach(function(k){
      patternCounts[k] = Math.floor(patternCounts[k] / 2);
      if (patternCounts[k] <= 0) delete patternCounts[k];
    });
  }
  if (withIntro){
    /* 指摘と回復は1日1回。新しい日でリセットする */
    calloutsUsedRun = 0; healsUsedRun = 0; emptyStreak = 0;
    patternLineShown = {}; patternDeviationShown = false;
  }
  var day = storyDayData(storyDay);
  storyTarget = day.target;
  storyMaxRounds = day.max;
  storyDayFlags = {};
  showGameScreen();
  guideSkipped = false;
  hideReveal();
  applyRelationship();
  updateHUD();
  setBgmMode(stage() >= 2 ? "stage3" : "game");
  if (withIntro){
    busy = true;
    resolved = true;
    buildSpots();
    resetClues();
    clearRevealPose();
    setExpression("normal");
    var intro = day.intro;
    if (storyDay === 7 && storyState.retryCount > 0 && day.loseRetry){
      intro = day.loseRetry.concat(day.intro.slice(2));
    }
    setPhase(function(){
      return storyDayData(storyDay).title + " ― " +
        storyText("dayRule")(storyTarget, storyMaxRounds);
    });
    window.__storyIntroMemoryShown = true;
    await speakLines(intro);
    if (day.choice){
      var picked = await showChoices(day.choice.options);
      var opt = day.choice.options[picked];
      storyState.relation += opt.rel || 0;
      if (opt.flag) storyState.flags[opt.flag] = true;
      storyState.choices["day" + storyDay] = opt.flag || String(picked);
      memoryRecordChoice("day" + storyDay, opt.flag || String(picked));
      if (storyDay === 5) memoryRecordSecret("pastFragment");
      saveStory();
      await speakLines(opt.reply);
    }
    /* 昨日の勝敗など、覚えていることを一言だけ。彼女が時間を共有している証 */
    if (storyDay >= 2 && typeof pickMemoryLine === "function"){
      var memoryLine = pickMemoryLine();
      if (memoryLine) await speakLines([{ expr: "normal", text: memoryLine }]);
    }
    if (storyDay >= 2 && storyState.lastDayClose){
      storyState.lastDayClose = false;
      await speakLines([{ expr: "shy", text: lang === "ja"
        ? "……昨日の接戦、覚えてる。あと少しで、あたしの勝ちだったのに。……今日はどうかな。"
        : "...I remember how close yesterday was. I almost had you. ...How about today?" }]);
    }
    /* 旧セーブ等でDAY6の助言も代替イベントも未体験のままDAY7に来たら救済する */
    if (storyDay >= 7 && !storyState.helpedDay6 && !storyState.altTrustDone &&
        typeof maybeStoryAltTrust === "function"){
      await maybeStoryAltTrust();
    }
    storySaveCheckpoint("dayStart");
  }
  resolved = false;
  nextRound();
}
function startStory(resume){
  gameMode = "story";
  if (!resume || !storyState || storyState.phase === "completed"){
    storyState = emptyStory();
    runActionCounts = {};
    runSpotOpens = [];
    roundCount = 0;
    locks = 0;
    maxHearts = BALANCE.storyHearts;
    hearts = maxHearts;
    resetBalanceRunState();
    loadPatternMemory();
    storyDay = 1;
    storyDayKeys = 0;
    storyDayRound = 0;
    resetRunStats();
    saveStory();
    recordPlayStart();
    enterStoryDay(true);
    return;
  }
  runActionCounts = storyState.runActionCounts || {};
  runSpotOpens = [];
  roundCount = storyState.totalRounds || 0;
  locks = 0;
  maxHearts = BALANCE.storyHearts;
  hearts = storyState.hearts;
  resetBalanceRunState();
  patternCounts = storyState.patternCounts || {};
  if (storyState.phase === "mid"){
    calloutsUsedRun = storyState.calloutsUsedDay || 0;
    healsUsedRun = storyState.healsUsedDay || 0;
    emptyStreak = storyState.emptyStreak || 0;
  }
  storyDay = storyState.day;
  storyDayKeys = storyState.phase === "mid" ? storyState.dayKeys : 0;
  storyDayRound = storyState.phase === "mid" ? storyState.dayRoundsDone : 0;
  resetRunStats();
  memoryData.lastPlayedAt = Date.now();
  saveMemory();
  enterStoryDay(storyState.phase !== "mid");
}
var storyNewConfirming = false;
$("storyBtn").addEventListener("click", function(){
  sfx("decide");
  storyNewConfirming = false;
  delete $("storyNewBtn").dataset.confirming;
  startStory(!!storyState && storyState.phase !== "completed");
});
$("storyNewBtn").addEventListener("click", function(){
  if (!storyNewConfirming){
    storyNewConfirming = true;
    this.dataset.confirming = "1";
    this.textContent = storyText("storyNewConfirm");
    sfx("select");
    return;
  }
  storyNewConfirming = false;
  delete this.dataset.confirming;
  sfx("decide");
  storyState = null;
  startStory(false);
});

/* DAY6：負けそうなプレイヤーを助けるイカサマ（助言） */
async function maybeStoryHelpAdvice(){
  if (storyDay !== 6 || !storyState || storyState.helpedDay6) return;
  if (!(hearts <= 2 || storyDayRound >= 3)) return;
  storyState.helpedDay6 = true;
  var trapSpot = contents.indexOf("trap");
  pushClue({ type: "advice", box: trapSpot, claim: "trap",
             mood: mood, phase: moodShifted ? 1 : 0 });
  await glance(trapSpot, 760, true);
  await speak(function(){
    var name = D.spotNames[trapSpot];
    return lang === "ja"
      ? "……そっちは、やめといたら？　" + name + "は罠。審査にないことしてるけど……また一人になるの、やなの。ほんとだってば。"
      : "...Maybe don't pick that one? My " + D.spotNames[trapSpot] +
        " is the trap. This isn't part of the test, but... I don't want to be alone again. I'm serious.";
  }, { expr: "shyhair", waitClick: true, autoMs: 0, blush: 1 });
  var picked = await showChoices([
    { label: storyText("adviceBelieve") },
    { label: storyText("adviceDoubt") }
  ]);
  if (picked === 0){
    storyState.relation += 2;
    storyState.flags.trustedAdvice = true;
    memoryData.trustedAdvice++;
    await speak(function(){
      return lang === "ja"
        ? "……信じるんだ。は？　勘違いすんな。そんな簡単に負けられたら、あたしがつまんないだけ。……今日は長く遊べるね。"
        : "...You believe me. Huh? Don't get the wrong idea. If you lost that easily, I'd be bored, that's all. ...We can play a long time today.";
    }, { expr: "shy", waitClick: true, autoMs: 0 });
  } else {
    storyState.flags.doubtedAdvice = true;
    memoryData.doubtedAdvice++;
    await speak(function(){
      return lang === "ja"
        ? "……ふーん。疑うんだ。管理人の助言、疑うなんて。まあ、いいけど。……後悔しても知らないよ。"
        : "...Huh. You doubt me. Doubting the keeper's advice, of all things. Fine. ...Don't blame me if you regret it.";
    }, { expr: "pout", waitClick: true, autoMs: 0 });
  }
  memoryRecordChoice("day6Advice", picked === 0 ? "trusted" : "doubted");
  saveMemory();
  saveStory();
}

/* DAY6助言の代替信頼イベント。
   上手に勝って助言が発生しなかった場合でも、信頼を選ぶ機会を失わない。
   機会は保証するが、信じるかどうかはプレイヤーの選択で決まる。 */
async function maybeStoryAltTrust(){
  if (!storyState || storyState.helpedDay6 || storyState.altTrustDone) return;
  storyState.altTrustDone = true;
  storyState.helpedDay6 = true;
  await speak(function(){
    return lang === "ja"
      ? "……ねえ、昨日さ。ほんとは助けようとしてた。審査にないことだから、言えなかったけど。……また一人になるの、やだったの。"
      : "...Hey, about yesterday. I actually wanted to help you. It's not part of the test, so I couldn't say it. ...I just didn't want to be alone again.";
  }, { expr: "shyhair", waitClick: true, autoMs: 0, blush: 1 });
  var picked = await showChoices([
    { label: storyText("adviceBelieve") },
    { label: storyText("adviceDoubt") }
  ]);
  if (picked === 0){
    storyState.relation += 2;
    storyState.flags.trustedAdvice = true;
    memoryData.trustedAdvice++;
    await speak(function(){
      return lang === "ja"
        ? "……信じるんだ。……ありがと。あ、いや。勘違いすんな。……明日、ちゃんと勝ってよ。"
        : "...You believe me. ...Thanks. Ah — no. Don't get the wrong idea. ...Win properly tomorrow, okay?";
    }, { expr: "shy", waitClick: true, autoMs: 0 });
  } else {
    storyState.flags.doubtedAdvice = true;
    memoryData.doubtedAdvice++;
    await speak(function(){
      return lang === "ja"
        ? "……ふーん。疑うんだ。まあ、管理人の言葉だもんね。……後悔しても知らないよ。"
        : "...Huh. You doubt me. Well, I am the keeper, after all. ...Don't blame me if you regret it.";
    }, { expr: "pout", waitClick: true, autoMs: 0 });
  }
  memoryRecordChoice("day6Advice", picked === 0 ? "trusted" : "doubted");
  saveMemory();
  saveStory();
}

/* 適応の予兆：同じ行動を繰り返して対策が強くなる境目で、一度だけ知らせる。
   隠れた数値で急に不利になるのではなく、彼女の態度で分かるようにする */
async function maybeAdaptWarning(action){
  if ((runActionCounts[action] || 0) !== 4) return;
  if (typeof adaptPenalty === "function" && adaptPenalty(action) < 0.06) return;
  await speak(function(){
    return lang === "ja"
      ? "……その手、もう慣れたよ。反応、隠しちゃうかも。……変えてみたら？"
      : "...I'm used to that move now. I might start hiding my reactions. ...Try something else?";
  }, { expr: "lean", waitClick: true, autoMs: 1500, actCls: "act-close" });
}

/* 行動順の記憶への反応。補正が掛かる前に台詞と表情で知らせ、
   順番を変えたときも自然に反応する。1パターンにつき1回だけ。 */
async function maybePatternReaction(action){
  if (tutorial) return;
  var seq = roundActions.join(">");
  var familiar = 0, familiarPat = null;
  Object.keys(patternCounts).forEach(function(pat){
    var parts = pat.split(">");
    if (roundActions.length > parts.length) return;
    for (var i = 0; i < roundActions.length; i++){
      if (roundActions[i] !== parts[i]) return;
    }
    if ((patternCounts[pat] || 0) > familiar){
      familiar = patternCounts[pat] || 0; familiarPat = pat;
    }
  });
  if (familiar >= 1 && familiarPat && !patternLineShown[familiarPat]){
    patternLineShown[familiarPat] = true;
    var specific = familiarPat === "wait>provoke>callout";
    await speak(function(){
      if (lang === "ja"){
        return specific
          ? "……またその順番？　黙って、煽って、それから指摘。でしょ？　さすがに覚えたっての。"
          : "……またその順番？　あんた、意外とワンパターンだよね。反応、隠しちゃうよ。";
      }
      return specific
        ? "...That order again? Wait quietly, provoke me, then call me out. Right? I've memorized it."
        : "...That order again? You're surprisingly predictable. I'll start hiding my reactions.";
    }, { expr: "lean", waitClick: true, autoMs: 1600, actCls: "act-close" });
    return;
  }
  /* 覚えた順番から外れたら、そのことにも気づく */
  if (!patternDeviationShown && roundActions.length >= 2){
    var deviated = Object.keys(patternCounts).some(function(pat){
      var parts = pat.split(">");
      return (patternCounts[pat] || 0) >= 2 &&
        parts[0] === roundActions[0] && parts[1] !== roundActions[1];
    });
    if (deviated){
      patternDeviationShown = true;
      await speak(function(){
        return lang === "ja"
          ? "へえ。今日は違うんだ？　……ちょっと待って。それは聞いてない。"
          : "Huh. Doing it differently today? ...Wait. I didn't see that coming.";
      }, { expr: "surprise", waitClick: true, autoMs: 1500, actCls: "act-recoil" });
    }
  }
}
/* 早開け回復の条件：行動1回で、手がかりが指した場所を当てたときだけ。
   無思考に1行動してランダムに開けるだけでは回復しない。 */
function earlyHealSupported(spot){
  if (actionsUsed() !== 1) return false;
  return roundClues.some(function(cl){
    if (cl.type === "opening" || cl.type === "ask"){
      return cl.box === spot && cl.claim === "key";
    }
    if (cl.type === "advice") return cl.box !== spot && cl.claim === "trap";
    if (cl.type === "wait"){
      return cl.mood === "guarded" ? (cl.box >= 0 && cl.box !== spot)
        : cl.box === spot;
    }
    if (cl.type === "provoke"){
      return cl.mood === "clingy" ? (cl.box >= 0 && cl.box !== spot)
        : cl.box === spot;
    }
    if (cl.type === "feint"){
      return cl.box === spot &&
        ((cl.mood === "careless" && cl.signal === "stop") ||
         (cl.mood !== "careless" && cl.signal === "encourage"));
    }
    return false;
  });
}
function healLimit(){
  return gameMode === "story" ? BALANCE.healCapPerStoryDay
    : BALANCE.healCapPerQuickRun;
}

/* 日ごとの専用反応（同じ行動への反応・対抗の予兆） */
async function maybeStoryActionReaction(action){
  if (gameMode !== "story") return;
  var line = null, expr = "pout";
  if (storyDay === 3 && (actionCounts[action] || 0) >= 2 &&
      !storyDayFlags.sameAction){
    storyDayFlags.sameAction = true;
    line = lang === "ja"
      ? "また同じ手？　あんたの癖、覚えちゃったよ。"
      : "The same move again? I've memorized your habits.";
  } else if (storyDay === 4 && !storyDayFlags.counter){
    var best = null, bestN = 0;
    Object.keys(runActionCounts).forEach(function(k){
      if (runActionCounts[k] > bestN){ bestN = runActionCounts[k]; best = k; }
    });
    if (best === action && bestN >= 4){
      storyDayFlags.counter = true;
      line = lang === "ja"
        ? "その手、対策済み。……でも、観察すれば崩せるよ。"
        : "I have a counter for that move. ...But watch me, and you can break it.";
    }
  } else if (storyDay === 6 && action === "provoke" && !storyDayFlags.sadProvoke){
    storyDayFlags.sadProvoke = true;
    expr = "shy";
    line = lang === "ja"
      ? "……今日は、挑発しないで。……お願い。"
      : "...Don't provoke me today. ...Please.";
  }
  if (line){
    var text = line;
    await speak(function(){ return text; },
      { expr: expr, waitClick: true, autoMs: 1400 });
  }
}

/* 関係性：会話選択と助言への態度が中心。勝敗だけでは決まらない */
function storyRelationScore(){
  if (!storyState) return 0;
  var score = storyState.relation;
  if ((runActionCounts.wait || 0) >= 6) score += 1;      /* 待ってくれた */
  if ((runActionCounts.provoke || 0) <= 2 &&
      (runActionCounts.wait || 0) + (runActionCounts.ask || 0) >= 6) score += 1;
  return score;
}
function storyTrueEligible(){
  return storyRelationScore() >= 6 &&
    !!(storyState.flags.listened || storyState.flags.trustedAdvice);
}
async function storyFinalChoice(){
  var eligible = storyTrueEligible();
  if (eligible){
    await speakLines([
      { expr: "shy", text: lang === "ja"
        ? "……ねえ。最後の鍵、ほんとはあたし自身の鍵なの。来なかった人の鍵と一緒に、しまい込んでた。"
        : "...Hey. The last key is my own. I locked it away with the key of the one who never came back." },
      { expr: "normal", text: lang === "ja"
        ? "あたしが渡さなきゃ開かない。渡したら帰っちゃうでしょ。……でも、あんたになら、渡してもいいかも。"
        : "It won't open unless I hand it over myself. If I do, you'll leave. ...But maybe, with you, it's okay." }
    ]);
    var picked = await showChoices(lang === "ja" ? [
      { label: "鍵を彼女に返して、一緒に扉を開ける" },
      { label: "受け取らず、もう一回だけ残る" },
      { label: "受け取って、帰る" }
    ] : [
      { label: "Give the key back to her, and open the door together" },
      { label: "Don't take it. Stay for one more time" },
      { label: "Take it and leave" }
    ]);
    if (picked === 0) return finishStoryEnding("story-true", 19);
    if (picked === 1) return finishStoryEnding("story-friend", 18);
    return finishStoryEnding("story-normal", 2);
  }
  var nearMiss = storyRelationScore() >= 4;
  var finalLines = [
    { expr: "normal", text: lang === "ja"
      ? "……はい、あんたの鍵。審査、合格。約束通り、帰れるよ。"
      : "...Here. Your key. You passed the test. You can leave, as promised." }
  ];
  if (nearMiss){
    finalLines.push({ expr: "shy", text: lang === "ja"
      ? "……あのね。……ううん、なんでもない。言いかけて、やめた。"
      : "...Hey, I— ...No. Forget it. I almost said something." });
  }
  finalLines.push(
    { expr: "shy", text: lang === "ja"
      ? "……ほんとに帰るの？　あたしはここに残るけど。もう一回だけ、とか、ない？"
      : "...Are you really leaving? I'll stay here, you know. Not even one more time?" });
  await speakLines(finalLines);
  var picked2 = await showChoices(lang === "ja" ? [
    { label: "帰る" },
    { label: "もう一回だけ残る" }
  ] : [
    { label: "Leave" },
    { label: "Stay for one more time" }
  ]);
  if (picked2 === 1) return finishStoryEnding("story-friend", 18);
  return finishStoryEnding("story-normal", 2);
}
function finishStoryEnding(type, honneIdx){
  storyState.ending = type;
  storyState.phase = "completed";
  storyState.day = 7;
  saveStory();
  memoryRecordEnding(type);
  showEndScreen({ type: type, honneIdx: honneIdx });
  renderStoryTitle();
}
function storyEndingText(type){
  var e = storyText("endings")[type];
  if (!e) return null;
  return {
    title: e.title, line: e.line, sub: e.sub, replay: e.replay,
    locksLabel: lang === "ja" ? "7日間の物語" : "A seven-day story"
  };
}
function storyReplayFromEnd(wasBad){
  gameMode = "story";
  if (wasBad && storyState){
    storyDay = 7;
    storyDayKeys = 0;
    storyDayRound = 0;
    hearts = 3;
    storyState.phase = "dayStart";
    storyState.day = 7;
    storyState.hearts = 3;
    storyState.dayKeys = 0;
    storyState.dayRoundsDone = 0;
    storyState.calloutsUsedDay = 0;
    storyState.healsUsedDay = 0;
    maxHearts = BALANCE.storyHearts;
    saveStory();
    enterStoryDay(true);
  } else {
    storyState = null;
    startStory(false);
  }
}
/* ラウンド終了後：日の終わりなら遷移を仕掛けて true を返す */
async function storyAfterRound(content){
  var day = storyDayData(storyDay);
  var dayWon = storyDayKeys >= storyTarget;
  var dayOver = dayWon || hearts <= 0 || storyDayRound >= storyMaxRounds;
  if (!dayOver){
    storySaveCheckpoint("mid");
    /* チェックポイントは次のラウンド開始前として保存し直す */
    storyState.dayRoundsDone = storyDayRound;
    storyState.dayKeys = storyDayKeys;
    storyState.hearts = hearts;
    saveStory();
    return false;
  }
  storyState.dayWins[storyDay - 1] = dayWon;
  storyState.lastDayClose = hearts <= 1 || storyDayRound >= storyMaxRounds ||
    storyDayKeys === storyTarget - 1;
  storyState.patternCounts = patternCounts;
  saveStory();
  if (storyDay >= 7){
    if (dayWon){
      await speakLines(day.win);
      await storyFinalChoice();
    } else {
      storyState.retryCount++;
      storyState.phase = "dayStart";
      storyState.day = 7;
      storyState.hearts = 3;
      storyState.dayKeys = 0;
      storyState.dayRoundsDone = 0;
      storyState.calloutsUsedDay = 0;
      storyState.healsUsedDay = 0;
      saveStory();
      memoryRecordEnding("story-bad");
      await speakLines(day.lose);
      showEndScreen({ type: "story-bad", honneIdx: null });
      renderStoryTitle();
    }
    return true;
  }
  await speakLines(dayWon ? day.win : day.lose);
  if (storyDay === 6 && typeof maybeStoryAltTrust === "function"){
    await maybeStoryAltTrust();
  }
  var nextDay = storyDay + 1;
  var nextHearts = hearts <= 0 ? 2 : Math.min(3, hearts + 1);
  storyState.day = nextDay;
  storyState.phase = "dayStart";
  storyState.hearts = nextHearts;
  storyState.dayKeys = 0;
  storyState.dayRoundsDone = 0;
  saveStory();
  pendingTransition = function(){
    storyDay = nextDay;
    storyDayKeys = 0;
    storyDayRound = 0;
    hearts = nextHearts;
    enterStoryDay(true, true);
  };
  showNextButton("day", false);
  return true;
}
renderStoryTitle();
renderExtraSettings();
