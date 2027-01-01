"use strict";
/* テンプレート方式の台詞自動生成。外部サービスなし・無料・無制限。
   部品（切り出し／中身／締め）を気分・関係段階・文脈で組み合わせる。
   既存の手書き台詞を置き換えるのではなく、時々混ぜて反応の幅を広げる。
   手がかりの真偽には関与しない（演出のみ）。 */
var GENERATED_PARTS = {
  ja: {
    idle: {
      open: ["……ねえ。", "……あんた。", "……ふう。", "……暇。", "……おーい。"],
      mid: {
        careless: ["考えてる顔、悪くないよ。", "そのまま寝ちゃいそう。", "鍵のこと、忘れてない？"],
        guarded: ["見てるだけじゃ開かないよ。", "何か企んでる顔してる。", "油断してると思った？"],
        clingy: ["もっとこっち見て。", "置いてかないでよね。", "あたしと話すの、嫌？"]
      },
      close: {
        0: ["……ま、好きにしな。", "退屈しのぎにはなるけど。"],
        1: ["……待ってあげる。少しだけ。", "焦らなくていいよ、たぶん。"],
        2: ["……あんたとなら、待つのも悪くない。", "ずっとここにいてもいいよ。"]
      }
    },
    wait: {
      open: ["……。", "……ん。", "……へえ。"],
      mid: {
        careless: ["黙って見るの、得意だね。", "視線、バレてると思う？"],
        guarded: ["見ても何も出ないよ。", "そんなに見つめないで。"],
        clingy: ["見つめられるの、嫌いじゃない。", "もっと見てていいよ。"]
      },
      close: {
        0: ["……で、どうするの。", "答えは出た？"],
        1: ["……少しは分かった？", "あんたの読み、聞かせて。"],
        2: ["……あたしのこと、分かってきた？", "信じてくれるなら、嬉しいけど。"]
      }
    },
    provoke: {
      open: ["……は？", "……なに。", "……ふうん。"],
      mid: {
        careless: ["煽っても無駄だよ。", "余裕、崩れてないけど。"],
        guarded: ["挑発に乗ると思った？", "そんな手、通用しない。"],
        clingy: ["意地悪。……でも嫌いじゃない。", "もっと構ってくれてもいいのに。"]
      },
      close: {
        0: ["……で、それだけ？", "次、どうするの。"],
        1: ["……少しは効いたかも。", "あんた、意外と意地悪だね。"],
        2: ["……あんたに煽られるの、悪くない。", "もっと本気で来なよ。"]
      }
    },
    ask: {
      open: ["……ん。", "……答えるけど。", "……聞きたいの。"],
      mid: {
        careless: ["素直に答えると思う？", "嘘か本当かは、あんた次第。"],
        guarded: ["答えは保証しないよ。", "疑うなら、疑いな。"],
        clingy: ["あたしの言葉、信じてくれる？", "嘘ついたら、嫌いになる？"]
      },
      close: {
        0: ["……信じるかどうかは自由。", "で、どう読むの。"],
        1: ["……少しは信じてほしいけど。", "あんたの判断、見せて。"],
        2: ["……あんたには、嘘つきたくないな。", "信じてくれたら、嬉しい。"]
      }
    }
  },
  en: {
    idle: {
      open: ["...Hey.", "...You.", "...Haa.", "...Bored.", "...Hello?"],
      mid: {
        careless: ["That thinking face isn't bad.", "You look ready to fall asleep.", "You haven't forgotten the key, right?"],
        guarded: ["Staring won't open it.", "You're plotting something.", "Did you think I'd let my guard down?"],
        clingy: ["Look at me more.", "Don't leave me here.", "Do you hate talking to me?"]
      },
      close: {
        0: ["...Well, do what you want.", "It kills time, at least."],
        1: ["...I'll wait. A little.", "No rush. Probably."],
        2: ["...Waiting with you isn't so bad.", "You can stay here forever."]
      }
    },
    wait: {
      open: ["...", "...Mm.", "...Huh."],
      mid: {
        careless: ["You're good at silent watching.", "Think my gaze gave it away?"],
        guarded: ["Looking won't reveal anything.", "Don't stare so much."],
        clingy: ["I don't hate being watched.", "You can keep looking."]
      },
      close: {
        0: ["...So, what now?", "Got your answer?"],
        1: ["...Figure anything out?", "Let me hear your read."],
        2: ["...Starting to understand me?", "I'd be happy if you trusted me."]
      }
    },
    provoke: {
      open: ["...Huh?", "...What.", "...Hmm."],
      mid: {
        careless: ["Provoking me won't work.", "I'm still perfectly calm."],
        guarded: ["Did you think I'd take the bait?", "That trick won't work on me."],
        clingy: ["Meanie. ...I don't hate it, though.", "You could pay me more attention, you know."]
      },
      close: {
        0: ["...Is that all?", "So, what's next?"],
        1: ["...That might have worked a little.", "You're meaner than you look."],
        2: ["...Being teased by you isn't so bad.", "Come at me for real."]
      }
    },
    ask: {
      open: ["...Mm.", "...I'll answer, but.", "...You want to ask."],
      mid: {
        careless: ["Think I'll answer honestly?", "True or lie is up to you."],
        guarded: ["No guarantees on my answer.", "Doubt me if you want."],
        clingy: ["Will you believe my words?", "Would you hate me if I lied?"]
      },
      close: {
        0: ["...Believe it or not, your choice.", "So, how do you read it?"],
        1: ["...I wish you'd trust me a little.", "Show me your judgment."],
        2: ["...I don't want to lie to you.", "I'd be happy if you believed me."]
      }
    }
  }
};
function generateLine(context){
  var base = GENERATED_PARTS[lang] && GENERATED_PARTS[lang][context];
  if (!base || !base.mid[mood]) return null;
  var rel = Math.min(2, typeof stage === "function" ? stage() : 0);
  var pickIdx = function(arr){ return Math.floor(Math.random() * arr.length); };
  var openIdx = pickIdx(base.open);
  var midIdx = pickIdx(base.mid[mood]);
  var closeIdx = pickIdx(base.close[rel]);
  var fixedMood = mood;
  /* 言語切替時は同じ部品番号で再構築し、再抽選しない */
  return function(){
    var parts = GENERATED_PARTS[lang] && GENERATED_PARTS[lang][context];
    if (!parts || !parts.mid[fixedMood]) return "";
    var sep = lang === "en" ? " " : "";
    return parts.open[Math.min(openIdx, parts.open.length - 1)] + sep +
      parts.mid[fixedMood][Math.min(midIdx, parts.mid[fixedMood].length - 1)] + "\n" +
      parts.close[rel][Math.min(closeIdx, parts.close[rel].length - 1)];
  };
}
