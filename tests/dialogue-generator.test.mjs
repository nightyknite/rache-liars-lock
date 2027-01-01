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
