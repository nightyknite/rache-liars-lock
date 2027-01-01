import fs from 'node:fs'; import vm from 'node:vm';
const ctx={console,Math,lang:'ja',mood:'careless',stage:()=>1,pick:a=>a[0]};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync('js/dialogue-generator.js','utf8'),ctx);
for(const c of ['idle','wait','provoke','ask']){
  const fn=ctx.generateLine(c); if(!fn) throw new Error(c);
  const ja=fn(); ctx.lang='en'; const en=fn(); ctx.lang='ja';
  if(ja===en) throw new Error('not localized '+c);
  if(fn()!==ja) throw new Error('redraw '+c);
}
if(ctx.generateLine('nope')!==null) throw new Error('fallback');
console.log('dialogue generator checks passed');
// 結合チェック: 全呼び出し箇所が関数を実行していること
import fs2 from 'node:fs';
for(const f of ['js/actions.js','js/game-core.js']){
  const src=fs2.readFileSync(f,'utf8');
  if(/generated\w* \|\|/.test(src) || /\+ generated\w*[^()]/.test(src.replace(/generated\w*\(\)/g,'')))
    throw new Error('generated line not invoked in '+f);
}
console.log('call-site checks passed');
const core=fs2.readFileSync('js/game-core.js','utf8');
if(!/b\.disabled = busy \|\| resolved \|\| choicePending \|\| calloutPicking/.test(core)) throw new Error('spot disable overwritten');
if(/dialogueOpts\.waitClick\)\{\s*waitResolver = null/.test(core)) throw new Error('refresh skips non-waitClick completion');
console.log('regression checks passed');
