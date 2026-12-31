# ゲームバランス検証（シミュレーション）

Node.js だけで実行できます（依存パッケージなし）。通常プレイ時に
テスト処理は実行されません。

## 実行方法

```sh
# 回帰テスト（シード固定・数千回、短時間）
node tools/balance-test.mjs

# QUICK主要条件：調整前後 × 難易度3 × プレイヤー5タイプ
node tools/balance-sim.mjs --suite quick-main --n 100000 --out tools/results/quick-main

# STORY主要条件（日別勝率・結末・TRUE条件・助言/代替イベント）
node tools/balance-sim.mjs --suite story-main --n 20000 --out tools/results/story-main
node tools/balance-sim.mjs --suite story-main --n 20000 --choice gentle-pry --advice trust --out tools/results/story-pry-trust
node tools/balance-sim.mjs --suite story-main --n 20000 --choice gentle-pry --advice doubt --out tools/results/story-pry-doubt

# 全プレイヤータイプ／固定攻略の行動順すべて／改善案の個別比較
node tools/balance-sim.mjs --suite all-players --n 20000 --out tools/results/all-players
node tools/balance-sim.mjs --suite fixed-sequences --n 20000 --out tools/results/fixed-sequences
node tools/balance-sim.mjs --suite variants --n 10000 --out tools/results/variants

# 記録が蓄積した状態（行動順を覚えられている／発言を信じがち）
node tools/balance-sim.mjs --suite quick-main --n 20000 --initial veteran-fixed --out tools/results/quick-veteran
node tools/balance-sim.mjs --suite quick-main --n 20000 --initial accumulated --out tools/results/quick-accumulated
```

`--out` を付けると `<prefix>.json`（再集計用）・`.csv`・`.md` を保存します。
`--seed` で乱数シードを指定でき、同じ条件で再現できます。

## 本番との共通化

現在のバランス数値は `index.html` 内の `BALANCE` JSON ブロックが単一の
出所で、シミュレータはそれを抽出して使います。調整前の数値は
`tools/balance-sim.mjs` の `BASELINE` に残してあります。

プレイヤー役は観測できる情報（開始時の様子・発言・行動の反応・指摘結果）
だけで判断します。内部の正解・気分を直接見る `oracle` は理論上限の
参考として分離しています。

## レポート

測定結果と分析は `tools/balance-report.md` を参照してください。
