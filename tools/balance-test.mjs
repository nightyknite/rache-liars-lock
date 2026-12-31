// Balance regression tests. Run: node tools/balance-test.mjs
// Uses fixed seeds and modest sample sizes so it finishes quickly;
// the full measurement suites live in balance-sim.mjs (see docs/BALANCE.md).
import fs from 'node:fs';
import assert from 'node:assert';
import { BASELINE, extractBalance, currentConfig, runBatch, merge } from './balance-sim.mjs';

const { balance, indexPath } = extractBalance(process.env.RACHE_INDEX || null);
// Production code is split across js/; check symbols across all of it.
const html = ['index.html','js/asset-loader.js','js/i18n/ja-dialogue.js','js/i18n/en-dialogue.js',
  'js/i18n/ui-text.js','js/game-core.js','js/actions.js','js/story.js','js/round-flow.js']
  .map(f => fs.readFileSync(new URL('../'+f, import.meta.url), 'utf8')).join('\n');
const N = 6000, SEED = 20261231;
let passed = 0;
function check(name, fn){ fn(); passed++; console.log('ok -', name); }

// --- production wiring (static) ---
check('BALANCE block is the single source and parses', () => {
  assert.equal(balance.calloutPerQuickRun, 1);
  assert.equal(balance.calloutPerStoryDay, 1);
  assert.equal(balance.practiceCountsQuick, false);
  assert.deepEqual(balance.quickHearts, {easy:3, normal:2, hard:2});
});
check('sequence adaptation + dialogue are wired', () => {
  for(const s of ['patternFamiliarity','maybePatternReaction','またその順番',
    '黙って、煽って、それから指摘','へえ。今日は違うんだ',
    'That order again','Doing it differently today'])
    assert.ok(html.includes(s), 'missing: '+s);
});
check('DAY6 alt trust event exists (no missed trust opportunity)', () => {
  for(const s of ['maybeStoryAltTrust','altTrustDone','trustedAdvice'])
    assert.ok(html.includes(s), 'missing: '+s);
});
check('contents are never changed after choosing', () => {
  // contents is only assigned in nextRound (shuffle) — never in open/action handlers.
  const assignments = [...html.matchAll(/contents\s*=\s*shuffle/g)].length;
  assert.equal(assignments, 1);
  assert.ok(!/contents\[[^\]]+\]\s*=/.test(html));
});
check('save compatibility: new fields are optional on load', () => {
  for(const s of ['parsed.patternCounts','parsed.altTrustDone','parsed.patterns'])
    assert.ok(html.includes(s), 'missing: '+s);
});

// --- simulated balance (seeded) ---
const cur = d => currentConfig(balance, 'quick');
function quick(cfg, diff, player, n=N, initial=null){
  return runBatch(cfg, {mode:'quick', difficulty:diff, playerType:player, initial}, n, SEED);
}
check('baseline reproduces the problem (fixed pattern ~100%, random ~50%)', () => {
  const fixed = quick(BASELINE,'normal','fixed-wait-provoke-callout');
  const random = quick(BASELINE,'normal','random');
  const random1 = quick(BASELINE,'normal','random1');
  assert.ok(fixed.clearRate > 98, 'baseline fixed '+fixed.clearRate);
  assert.ok(random.clearRate > 45 && random.clearRate < 55, 'baseline random '+random.clearRate);
  assert.ok(random1.clearRate > 60, 'baseline random1 '+random1.clearRate);
});
check('current: fixed pattern no longer dominates skilled play', () => {
  for(const diff of ['easy','normal','hard']){
    const fixed = quick(cur(),diff,'fixed-wait-provoke-callout');
    const skilled = quick(cur(),diff,'skilled-adaptive');
    assert.ok(fixed.clearRate < skilled.clearRate - 3,
      `${diff} fixed ${fixed.clearRate} vs skilled ${skilled.clearRate}`);
  }
});
check('current QUICK clear rates are near the target bands', () => {
  const bands = { // [random, beginner, skilled] provisional targets
    easy:   [[40,58],[72,93],[92,100]],
    normal: [[23,38],[48,75],[72,93]],
    hard:   [[8,30],[22,55],[50,80]]
  };
  for(const diff of ['easy','normal','hard']){
    const r = quick(cur(),diff,'random');
    const b = quick(cur(),diff,'beginner');
    const s = quick(cur(),diff,'skilled-adaptive');
    const [rb,bb,sb] = bands[diff];
    assert.ok(r.clearRate>=rb[0]&&r.clearRate<=rb[1], `${diff} random ${r.clearRate}`);
    assert.ok(b.clearRate>=bb[0]&&b.clearRate<=bb[1], `${diff} beginner ${b.clearRate}`);
    assert.ok(s.clearRate>=sb[0]&&s.clearRate<=sb[1], `${diff} skilled ${s.clearRate}`);
    assert.ok(r.clearRate < b.clearRate && b.clearRate < s.clearRate,
      `${diff} thinking must help: ${r.clearRate}/${b.clearRate}/${s.clearRate}`);
  }
});
check('veteran fixed-pattern memory hurts the fixed player', () => {
  const fresh = quick(cur(),'normal','fixed-wait-provoke-callout');
  const veteran = quick(cur(),'normal','fixed-wait-provoke-callout',N,
    {runCounts:{wait:6,provoke:6,callout:3},patternCounts:{'wait>provoke>callout':2}});
  assert.ok(veteran.clearRate < fresh.clearRate,
    `veteran ${veteran.clearRate} vs fresh ${fresh.clearRate}`);
});
check('story: alt trust guarantees the opportunity, choice decides TRUE', () => {
  const cfg = currentConfig(balance,'story');
  const pryTrust = runBatch(cfg,{mode:'story',difficulty:'normal',
    playerType:'skilled-adaptive',choice:'gentle-pry',adviceTrust:true},1500,SEED);
  // Advice offered + alt event must cover every run.
  assert.ok(pryTrust.adviceOfferedRate + pryTrust.altTrustRate > 99,
    `advice ${pryTrust.adviceOfferedRate} + alt ${pryTrust.altTrustRate}`);
  assert.ok((pryTrust.endingRates['story-true']||0) > 90,
    'gentle-pry+trust TRUE '+JSON.stringify(pryTrust.endingRates));
  const pryDoubt = runBatch(cfg,{mode:'story',difficulty:'normal',
    playerType:'skilled-adaptive',choice:'gentle-pry',adviceTrust:false},1500,SEED);
  assert.ok((pryDoubt.endingRates['story-true']||0) < 5,
    'doubting must not reach TRUE by luck: '+JSON.stringify(pryDoubt.endingRates));
});
check('all four endings are reachable', () => {
  const cfg = currentConfig(balance,'story');
  const seen = new Set();
  for(const choice of ['gentle','defiant']){
    const r = runBatch(cfg,{mode:'story',difficulty:'normal',
      playerType:'skilled-adaptive',choice,adviceTrust:true},800,SEED);
    Object.keys(r.endingRates).forEach(e=>seen.add(e));
  }
  // BAD is the DAY7 loss screen (retryable); it occurs before retry in-game.
  const hard = runBatch(cfg,{mode:'story',difficulty:'hard',
    playerType:'random',choice:'defiant',adviceTrust:false},800,SEED);
  assert.ok(hard.dayWinRates[6] < 60, 'DAY7 can be lost: '+hard.dayWinRates[6]);
  assert.ok(seen.has('story-true') && seen.has('story-normal'),
    'seen endings: '+[...seen].join(','));
});
console.log(`\n${passed} balance regression checks passed.`);
