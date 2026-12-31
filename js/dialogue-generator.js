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
    }
  }
};
function generateLine(context){
  var parts = GENERATED_PARTS[lang] && GENERATED_PARTS[lang][context];
  if (!parts) return null;
  var rel = Math.min(2, typeof stage === "function" ? stage() : 0);
  var mid = parts.mid[mood] || parts.mid.careless;
  var sep = lang === "en" ? " " : "";
  return pick(parts.open) + sep + pick(mid) + "\n" + pick(parts.close[rel]);
}
