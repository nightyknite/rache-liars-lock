// RACHE: LIAR'S LOCK — game balance simulator (Node.js, no dependencies)
// Mechanics mirror index.html: contents/mood are fixed at round start and
// never changed after the player chooses. Player policies only use
// observable information, except the clearly separated 'oracle' policy.
// Current balance numbers are extracted from the BALANCE JSON block in
// js/game-core.js so production and simulation share one source of truth.
export function RNG(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const MOODS=['careless','guarded','clingy'], CONTENTS=['key','empty','trap'];
const PERMS=[]; for(const a of CONTENTS)for(const b of CONTENTS)for(const c of CONTENTS)if(new Set([a,b,c]).size===3)PERMS.push([a,b,c]);
export const BASE={
 gazeQ:[.72,.68,.64],provokeQ:[.78,.74,.70],feintQ:[.78,.74,.70],feintEmptyNeutral:[.70,.66,.62],askHonest:[.76,.70,.64],openingHonest:.5,
 fatigue:[0,.35,.6], diffAdj:{easy:.06,normal:0,hard:-.07}, actions:{easy:4,normal:3,hard:3}, hearts:{easy:3,normal:3,hard:3}, targetLocks:3,
 healRule:'early1', healCap:Infinity, emptyStreakPenalty:0, // consecutive empties causing heart loss if >0 threshold
 seqPenalty:[0,0,0,0], seqVague:0, seqDecayDay:.5,
 shiftChance:{easy:.5,normal:.5,hard:.65}, storyShiftDay7:.6,
 calloutMinActionClues:2, calloutPerRun:Infinity, calloutCooldown:0, storyCalloutPerDay:false, practiceCounts:true, maxRounds:Infinity,
};
function clone(o){return JSON.parse(JSON.stringify(o,(k,v)=>v===Infinity?'__inf':v),(k,v)=>v==='__inf'?Infinity:v)}
export function merge(base,over={}){const o=clone(base);for(const[k,v]of Object.entries(over)){if(v&&typeof v==='object'&&!Array.isArray(v))o[k]={...o[k],...v};else o[k]=v}return o}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function stageOf(s){return s.mode==='story'?[0,1,1,1,2,2,2][s.day-1]:Math.min(s.locks,2)}
function diffAdj(c,s){return c.diffAdj[s.difficulty]}
function adaptPenalty(c,s,action){
 const n=s.runCounts[action]||0;let pen=n>=7?.10:n>=4?.06:n>=3?.03:0;
 if(s.mode==='story'&&s.day>=4){let best=null,bn=0;for(const[k,v]of Object.entries(s.runCounts))if(v>bn){bn=v;best=k}if(best===action&&bn>=3)pen+=.06}
 if(action!=='callout'&&(s.runCounts.callout||0)>=3)pen+=.03;
 if(s.difficulty==='hard')pen*=1.4;if(s.difficulty==='easy')pen*=.5;
 // sequence familiarity: current round actions + proposed action as prefix
 const seq=s.roundActions[s.roundActions.length-1]===action?[...s.roundActions]:[...s.roundActions,action];
 let familiar=0;
 for(const [pat,count] of Object.entries(s.patternCounts||{})){
   const p=pat.split('>');
   if(seq.length<=p.length && seq.every((x,i)=>x===p[i])) familiar=Math.max(familiar,count);
   // also exact repeated prefix from previous rounds stored as patterns of full rounds
 }
 if(familiar>0){
   const idx=Math.min(familiar,c.seqPenalty.length-1);
   pen+=c.seqPenalty[idx]*(s.difficulty==='hard'?1.25:s.difficulty==='easy'?.6:1);
 }
 return pen;
}
function adjQ(c,s,base,action){return clamp(base+diffAdj(c,s)-adaptPenalty(c,s,action),.45,.92)}
function openingRate(c,s){let r=s.difficulty==='easy'?.58:s.difficulty==='hard'?.44:c.openingHonest;if(s.memory.believed>=5&&s.memory.believed>s.memory.doubted*1.5)r-=.08;if(s.mode==='story'&&s.day>=3)r-=.04;return clamp(r,.3,.75)}
function waitMislead(c,s){if(s.tutorial)return 0;const n=s.runCounts.wait||0;let p=n>=6?.16:n>=4?.10:n>=3?.05:0;if(s.mode==='story'&&s.day===3)p+=.08;if(s.difficulty==='hard')p*=1.3;if(s.difficulty==='easy')p*=.5;return Math.min(.28,p)}
function provokeTarget(m){return m==='clingy'?'trap':'key'}
function feintStop(m){return m==='careless'?'key':'trap'}
function feintRule(content,m){return content==='empty'?'neutral':content===feintStop(m)?'stop':'encourage'}
function isBluff(clue,contents){const actual=contents[clue.box],m=clue.mood;
 if(clue.type==='opening'||clue.type==='ask'||clue.type==='advice')return clue.claim!==actual;
 if(clue.type==='provoke')return actual!==provokeTarget(m);
 if(clue.type==='wait')return m==='guarded'?actual==='key':actual!=='key';
 if(clue.type==='feint')return clue.signal!=='neutral'&&clue.signal!==feintRule(actual,m);
 return false;}
function suspectable(cl){return cl.box>=0&&cl.type!=='callout'&&!cl.exposed&&!(cl.type==='feint'&&cl.signal==='neutral')}
function claimFor(rng,contents,spot,honest){if(rng()<honest)return contents[spot];const o=CONTENTS.filter(x=>x!==contents[spot]);return o[Math.floor(rng()*2)]}

// likelihood of clue given contents and assumed mood-at-clue (clue.moodAssumed or clue.mood for skilled known)
function clueLikelihood(c,s,clue,contents,moodAssumed){
 const m=moodAssumed||clue.mood; const actual=contents[clue.box];
 // reconstruct parameters at time of clue stored in clue.params
 const p=clue.params||{};
 if(clue.type==='opening'||clue.type==='advice'){
   const h=clue.type==='advice'?1:(p.honest??.5);
   return clue.claim===actual?h:(1-h)/2;
 }
 if(clue.type==='ask'){
   const h=p.honest??.7; let lik=clue.claim===actual?h:(1-h)/2;
   if(clue.moodPair) lik*= clue.moodPair.includes(m)?1:1e-9; // pair generated containing true mood; other uniformly one of remaining: factor .5 if m in pair approx cancels
   return lik;
 }
 if(clue.type==='wait'){
   if(clue.box<0)return 1; // vague prob independent of contents approx
   const keySpot=contents.indexOf('key');const fat=p.fatigue||0;const q=p.q??.68;const mis=p.mislead||0;
   let pk;
   if(m==='guarded')pk=((1-q)/2)*(1-fat)+(1/3)*fat;else pk=q*(1-fat)+(1/3)*fat;
   // mislead: gaze uniformly non-key
   let prob = clue.box===keySpot ? (1-mis)*pk : (1-mis)*(1-pk)/2 + mis/2;
   return Math.max(prob,1e-9);
 }
 if(clue.type==='provoke'){
   if(clue.box<0)return 1;
   const targetSpot=contents.indexOf(provokeTarget(m));const fat=p.fatigue||0;const q=p.q??.74;
   const qq=q*(1-fat)+(1/3)*fat;
   return clue.box===targetSpot?qq:(1-qq)/2;
 }
 if(clue.type==='feint'){
   if(actual==='empty'){const nq=p.neutral??.66;return clue.signal==='neutral'?nq:(1-nq)/2}
   const q=p.q??.74, rule=feintRule(actual,m), opp=rule==='stop'?'encourage':'stop';
   return clue.signal===rule?q:clue.signal==='neutral'?.12:Math.max(1-q-.12,1e-9);
 }
 if(clue.type==='callout'){
   const target=s.clues[clue.targetIndex]; if(!target)return 1;
   // bluff evaluated with target clue's mood (assumed = m if same phase; use clue.targetMoodAssumed)
   const tm=clue.targetMoodAssumed||target.mood;
   const bluff=isBluff({...target,mood:tm},contents);
   return bluff===clue.hit?1:1e-9;
 }
 return 1;
}
function posterior(c,s,moodAssumed){
 // moodAssumed: function(clue)->mood or fixed mood for current; for past clues use stored observedMood unless beginner misread all
 const weights=PERMS.map(contents=>{
   let w=1;
   for(const clue of s.clues){
     let m;
     if(typeof moodAssumed==='function')m=moodAssumed(clue);
     else if(moodAssumed)m=moodAssumed;
     else m=clue.observedMood||clue.mood;
     const cc={...clue};
     if(clue.type==='callout'){const t=s.clues[clue.targetIndex];cc.targetMoodAssumed=typeof moodAssumed==='function'?moodAssumed(t):(moodAssumed||t.observedMood||t.mood)}
     w*=clueLikelihood(c,s,cc,contents,m);
   }
   return w;
 });
 const sum=weights.reduce((a,b)=>a+b,0)||1;
 const spotProb=[0,1,2].map(i=>{const o={key:0,empty:0,trap:0};PERMS.forEach((p,j)=>o[p[i]]+=weights[j]/sum);return o});
 return {weights:weights.map(w=>w/sum),spotProb};
}
function bestSpot(post,rng,hearts){
 let best=0,bv=-1;
 for(let i=0;i<3;i++){const v=post.spotProb[i].key - (hearts<=1?.35:.12)*post.spotProb[i].trap + rng()*1e-9;if(v>bv){bv=v;best=i}}
 return best;
}
function chooseCalloutTarget(c,s,moodAssumed,rng,mode='optimal'){
 const idx=s.clues.map((cl,i)=>i).filter(i=>suspectable(s.clues[i]));
 if(!idx.length)return -1;
 if(mode==='random')return idx[Math.floor(rng()*idx.length)];
 const post=posterior(c,s,moodAssumed);
 let best=idx[0],bv=-1;
 for(const i of idx){
   const t=s.clues[i];
   const m=typeof moodAssumed==='function'?moodAssumed(t):(moodAssumed||t.observedMood||t.mood);
   let ev=0;
   for(const hit of [true,false]){
     let ph=0;const spotKey=[0,0,0];
     PERMS.forEach((contents,j)=>{
       if(isBluff({...t,mood:m},contents)===hit){
         ph+=post.weights[j];
         spotKey[contents.indexOf('key')]+=post.weights[j];
       }
     });
     if(ph>1e-9)ev+=ph*(Math.max(...spotKey)/ph);
   }
   if(ev>bv){bv=ev;best=i}
 }
 return best;
}

function doAction(c,s,rng,action,player){
 // returns clue or null; assumes legal checked by caller mostly
 const stage=stageOf(s);
 const fatigue=c.fatigue[Math.min(s.actionCounts[action]||0,2)];
 s.actionsLeft--; s.actionCounts[action]=(s.actionCounts[action]||0)+1; s.runCounts[action]=(s.runCounts[action]||0)+1;
 s.roundActions.push(action); s.metrics.actions++; s.metrics.actionUse[action]=(s.metrics.actionUse[action]||0)+1;
 const phase=s.moodShifted?1:0;
 const baseClue={type:action,mood:s.mood,observedMood:s.mood,phase};
 let clue=null;
 if(action==='feint'){
   s.feintUsed=true;
   const spot=player.chooseSpotForAction?player.chooseSpotForAction(c,s,rng,'feint'):Math.floor(rng()*3);
   const content=s.contents[spot];let signal;
   if(s.tutorial)signal=feintRule(content,s.mood);
   else if(content==='empty'){const nq=c.feintEmptyNeutral[stage];const r=rng();signal=r<nq?'neutral':r<nq+(1-nq)/2?'stop':'encourage'}
   else{const q=adjQ(c,s,c.feintQ[stage],'feint');const rule=feintRule(content,s.mood);const opp=rule==='stop'?'encourage':'stop';const r=rng();signal=r<q?rule:r<q+.12?'neutral':opp}
   clue={...baseClue,box:spot,signal,params:{q:adjQ(c,s,c.feintQ[stage],'feint'),neutral:c.feintEmptyNeutral[stage]}};
 }else if(action==='ask'){
   const spot=player.chooseSpotForAction?player.chooseSpotForAction(c,s,rng,'ask'):Math.floor(rng()*3);
   const honest=s.tutorial?1:clamp((c.askHonest[stage]+diffAdj(c,s)-adaptPenalty(c,s,'ask'))*(1-fatigue)+(1/3)*fatigue,.3,.88);
   const claim=claimFor(rng,s.contents,spot,honest);
   let pair=s.clues.find(cl=>cl.type==='ask'&&cl.phase===phase&&cl.moodPair)?.moodPair;
   if(!pair){const others=MOODS.filter(m=>m!==s.mood);const other=others[Math.floor(rng()*2)];pair=MOODS.filter(m=>m===s.mood||m===other)}
   clue={...baseClue,box:spot,claim,moodPair:pair,params:{honest}};
 }else if(action==='provoke'){
   const vagueP=s.tutorial?0:Math.min(.85,fatigue+adaptPenalty(c,s,'provoke')*.8);
   if(rng()<vagueP)clue={...baseClue,box:-1,claim:null,params:{fatigue,q:adjQ(c,s,c.provokeQ[stage],'provoke')}};
   else{const target=s.contents.indexOf(provokeTarget(s.mood));let spot;
     if(s.tutorial)spot=target;else{const q=adjQ(c,s,c.provokeQ[stage],'provoke')*(1-fatigue)+(1/3)*fatigue;spot=rng()<q?target:[0,1,2].filter(i=>i!==target)[Math.floor(rng()*2)]}
     clue={...baseClue,box:spot,params:{fatigue,q:adjQ(c,s,c.provokeQ[stage],'provoke')}}}
 }else if(action==='wait'){
   const vagueP=s.tutorial?0:Math.min(.85,fatigue+adaptPenalty(c,s,'wait')*.5);
   if(rng()<vagueP)clue={...baseClue,box:-1,params:{fatigue,q:adjQ(c,s,c.gazeQ[stage],'wait'),mislead:waitMislead(c,s)}};
   else{const keySpot=s.contents.indexOf('key');let gaze;
     if(s.tutorial)gaze=keySpot;
     else if(rng()<waitMislead(c,s))gaze=[0,1,2].filter(i=>i!==keySpot)[Math.floor(rng()*2)];
     else if(s.mood==='guarded'){const kp=((1-adjQ(c,s,c.gazeQ[stage],'wait'))/2)*(1-fatigue)+(1/3)*fatigue;gaze=rng()<kp?keySpot:[0,1,2].filter(i=>i!==keySpot)[Math.floor(rng()*2)]}
     else{const q=adjQ(c,s,c.gazeQ[stage],'wait')*(1-fatigue)+(1/3)*fatigue;gaze=rng()<q?keySpot:[0,1,2].filter(i=>i!==keySpot)[Math.floor(rng()*2)]}
     clue={...baseClue,box:gaze,params:{fatigue,q:adjQ(c,s,c.gazeQ[stage],'wait'),mislead:waitMislead(c,s)}}}
 }else if(action==='callout'){
   s.calloutUsed=true;s.calloutsUsedRun=(s.calloutsUsedRun||0)+1;s.lastCalloutRound=s.roundCount;
   const targetIdx=player.chooseCallout?player.chooseCallout(c,s,rng):chooseCalloutTarget(c,s,null,rng);
   if(targetIdx<0){clue={...baseClue,box:-1,hit:false,targetIndex:-1}}
   else{const hit=isBluff(s.clues[targetIdx],s.contents);
     if(hit)s.clues[targetIdx].exposed=true;else s.clues[targetIdx].verifiedTrue=true;
     s.metrics.callouts++;if(hit)s.metrics.calloutHits++;
     clue={...baseClue,box:-1,hit,targetIndex:targetIdx};
   }
 }
 if(clue)s.clues.push(clue);
 // mood shift after action
 if(!s.tutorial&&!s.moodShifted&&s.moodShiftPlanned&& (s.actionsMax-s.actionsLeft)===s.moodShiftAfter && s.actionsLeft>0){
   const others=MOODS.filter(m=>m!==s.mood);s.mood=others[Math.floor(rng()*2)];s.moodShifted=true;s.metrics.moodShifts++;
 }
 return clue;
}
function legalActions(c,s){
 const acts=[];
 if(s.actionsLeft<=0)return acts;
 if(!s.feintUsed)acts.push('feint');
 acts.push('ask','provoke','wait');
 const unlocked=s.mode==='story'?s.day>=2:s.locks>=1;
 const actionClues=s.clues.filter(cl=>cl.type!=='opening'&&cl.type!=='callout').length;
 if(unlocked&&!s.calloutUsed&&(s.calloutsUsedRun||0)<c.calloutPerRun&&(!c.calloutCooldown||s.roundCount-(s.lastCalloutRound||-99)>=c.calloutCooldown)&&actionClues>=c.calloutMinActionClues&&s.clues.some(suspectable))acts.push('callout');
 return acts;
}

// Players: decide(s) returns {action} or {open:spot}; chooseSpotForAction, chooseCallout
function makePlayer(type,rng){
 const seqMap={
  'fixed-wait-provoke-callout':['wait','provoke','callout'],
  'fixed-wait-ask-callout':['wait','ask','callout'],
  'fixed-ask-wait-provoke':['ask','wait','provoke'],
  'fixed-feint-wait-provoke':['feint','wait','provoke'],
  'fixed-ask-provoke-callout':['ask','provoke','callout'],
  'fixed-wait-wait-wait':['wait','wait','wait'],
  'fixed-provoke-provoke-provoke':['provoke','provoke','provoke'],
  'fixed-ask-ask-ask':['ask','ask','ask'],
 };
 if(type.startsWith('fixed-seq:'))seqMap[type]=type.slice(10).split('>');
 const isFixed=!!seqMap[type];
 let beginnerMood=null, beginnerMoodRound=-1;
 const player={
  type,
  chooseSpotForAction(c,s,rng,action){
    if(type==='oracle')return s.contents.indexOf('key');
    // skilled/fixed/beginner: spot with highest key prob (feint/ask there), beginner sometimes random
    if(type==='beginner'&&rng()<.35)return Math.floor(rng()*3);
    const post=posterior(c,s,player.moodAssumed(c,s,rng));
    return bestSpot(post,rng,s.hearts);
  },
  moodAssumed(c,s,rng){
    if(type==='beginner'){
      if(beginnerMoodRound!==s.roundCount){
        beginnerMoodRound=s.roundCount;
        // 25% misread mood (but ask pair can correct partially in posterior via moodPair likelihood if assumed in pair)
        beginnerMood=rng()<.38?MOODS[Math.floor(rng()*3)]:s.moodInitialObserved;
      }
      // if mood shifted, beginner notices 70%
      return (clue)=>{
        if(clue.phase===1)return rng()<0?clue.observedMood:clue.observedMood; // observed after shift announcement; simplify known
        return beginnerMood;
      };
    }
    return null; // use observed
  },
  chooseCallout(c,s,rng){
    if(type==='beginner')return chooseCalloutTarget(c,s,player.moodAssumed(c,s,rng),rng,rng()<.5?'random':'optimal');
    return chooseCalloutTarget(c,s,player.moodAssumed(c,s,rng),rng,'optimal');
  },
  decide(c,s,rng){
    const legal=legalActions(c,s);
    const used=s.actionsMax-s.actionsLeft;
    if(type==='random')return {open:Math.floor(rng()*3)};
    if(type==='random1'){
      if(used===0)return {action:legal[Math.floor(rng()*legal.length)]};
      return {open:Math.floor(rng()*3)};
    }
    if(type==='always-right')return {open:0};
    if(type==='always-left')return {open:1};
    if(type==='always-hair')return {open:2};
    if(type==='believe-opening'){
      const o=s.clues.find(cl=>cl.type==='opening');
      if(o.claim==='key')return {open:o.box};
      // if claim trap/empty, pick other randomly (believes not key there)
      const others=[0,1,2].filter(i=>i!==o.box);return {open:others[Math.floor(rng()*2)]};
    }
    if(type==='doubt-opening'){
      const o=s.clues.find(cl=>cl.type==='opening');
      if(o.claim==='key'){const others=[0,1,2].filter(i=>i!==o.box);return {open:others[Math.floor(rng()*2)]}}
      return {open:o.box};
    }
    if(type==='oracle')return {open:s.contents.indexOf('key')};
    if(isFixed){
      const seq=seqMap[type];
      // adapt-aware variant handled by skilled; fixed blindly follows, substituting wait if illegal
      if(used<seq.length){
        let a=seq[used];
        if(!legal.includes(a)){
          // if callout unavailable, open if already 2 clues? Fixed pattern attempts: substitute ask/wait not used
          if(a==='callout'&&used>=2){/* open below */}
          else a=legal.find(x=>x!=='callout')||legal[0];
          if(a&&!(seq[used]==='callout'&&used>=2))return {action:a};
        }else return {action:a};
      }
      const post=posterior(c,s,null);
      return {open:bestSpot(post,rng,s.hearts)};
    }
    if(type==='beginner'){
      // gaze-centered, partial clue use, rarely callout, stops after 2 actions often
      const post=posterior(c,s,player.moodAssumed(c,s,rng));
      const bestP=Math.max(...post.spotProb.map(x=>x.key));
      if(used===0){
        const r=rng();
        return {action:r<.55?'wait':r<.75?'ask':r<.9?'provoke':'feint'};
      }
      if(used===1){
        if(rng()<.30)return {open:rng()<.18?Math.floor(rng()*3):bestSpot(post,rng,s.hearts)};
        const opts=legal.filter(a=>a!=='callout');
        return {action:opts[Math.floor(rng()*opts.length)]};
      }
      if(used===2){
        if(legal.includes('callout')&&rng()<.18)return {action:'callout'};
        // gaze-centered opening choice
        const waitClue=[...s.clues].reverse().find(cl=>cl.type==='wait'&&cl.box>=0);
        if(waitClue&&rng()<.55){
          // beginner knows guarded gaze avoids key imperfectly
          if(beginnerMood==='guarded'&&rng()<.6){const others=[0,1,2].filter(i=>i!==waitClue.box);return {open:others[Math.floor(rng()*2)]}}
          return {open:waitClue.box};
        }
        return {open:bestSpot(post,rng,s.hearts)};
      }
      return {open:bestSpot(post,rng,s.hearts)};
    }
    if(type==='skilled'||type==='skilled-adaptive'){
      const post=posterior(c,s,null);
      const bestP=Math.max(...post.spotProb.map(x=>x.key));
      if(used===1&&bestP>=.78&&s.hearts<3)return {open:bestSpot(post,rng,s.hearts)};
      if(used>=1&&bestP>=.93)return {open:bestSpot(post,rng,s.hearts)};
      if(used>=s.actionsMax)return {open:bestSpot(post,rng,s.hearts)};
      // Fast skilled policy: mood-aware complementary clues, rotates to avoid pattern adaptation,
      // callout when uncertainty remains, early-open when confident.
      const mood=s.mood;
      const plans={
        careless:[['feint','provoke','callout'],['provoke','wait','callout'],['wait','feint','provoke'],['ask','provoke','callout']],
        guarded:[['wait','provoke','callout'],['ask','wait','callout'],['provoke','feint','wait'],['wait','ask','provoke']],
        clingy:[['ask','wait','callout'],['wait','provoke','callout'],['feint','ask','wait'],['provoke','ask','callout']]
      };
      const plan=plans[mood][s.roundCount%plans[mood].length];
      let a=plan[Math.min(used,plan.length-1)];
      if(used>=2&&bestP>=.72&&a==='callout'&&s.hearts>=2&&rng()<.35){
        return {open:bestSpot(post,rng,s.hearts)};
      }
      if(!legal.includes(a)){
        a=legal.find(x=>x==='callout'&&bestP<.85)||legal.find(x=>!s.roundActions.includes(x))||legal[0];
      }
      if(type==='skilled-adaptive'&&adaptPenalty(c,s,a)>=.12){
        const alt=legal.filter(x=>x!==a).sort((x,y)=>adaptPenalty(c,s,x)-adaptPenalty(c,s,y))[0];
        if(alt)a=alt;
      }
      if(used>=2&&bestP>=.86)return {open:bestSpot(post,rng,s.hearts)};
      return {action:a};
    }
    return {open:Math.floor(rng()*3)};
  }
 };
 return player;
}

function newMetrics(){return {games:0,clear:0,rounds:0,actions:0,keys:0,empties:0,traps:0,opens:0,heals:0,callouts:0,calloutHits:0,moodShifts:0,actionUse:{},moodOpens:{},moodKeys:{},dayWins:[0,0,0,0,0,0,0],dayPlayed:[0,0,0,0,0,0,0],endings:{},trueEligible:0,day7Retries:0,streakWin:0,streakLose:0,heartsLeft:0,patterns:{}}}
function playRound(c,s,rng,player){
 s.roundCount++; if(s.mode==='story')s.dayRound++;
 s.tutorial=s.mode==='story'?(s.day===1&&s.dayRound===1):s.roundCount===1;
 s.actionsMax=c.actions[s.difficulty];s.actionsLeft=s.actionsMax;s.actionCounts={};s.feintUsed=false;s.calloutUsed=false;s.roundActions=[];
 // contents shuffle
 s.contents=[...CONTENTS];for(let i=2;i>0;i--){const j=Math.floor(rng()*(i+1));[s.contents[i],s.contents[j]]=[s.contents[j],s.contents[i]]}
 const dayMood=s.mode==='story'?[null,null,null,'guarded',null,'clingy','clingy'][s.day-1]:null;
 if(s.tutorial)s.mood='careless';
 else if((s.mode==='quick'&&s.roundCount===2)||(s.mode==='story'&&s.day===1&&s.dayRound===2))s.mood=['guarded','clingy'][Math.floor(rng()*2)];
 else if(s.mode==='story'&&s.dayWins&&s.dayWins[s.day-2]===true&&s.dayWins[s.day-3]===true&&rng()<.65)s.mood='guarded';
 else if(s.mode==='story'&&s.dayWins&&s.dayWins[s.day-2]===false&&s.dayWins[s.day-3]===false&&rng()<.65)s.mood=['careless','clingy'][Math.floor(rng()*2)];
 else if(dayMood&&rng()<.55)s.mood=dayMood;
 else s.mood=MOODS[Math.floor(rng()*3)];
 s.moodInitialObserved=s.mood;s.moodShifted=false;
 const shiftChance=s.difficulty==='hard'?.65:(s.mode==='story'&&s.day>=7?.6:c.shiftChance[s.difficulty]);
 s.moodShiftPlanned=!s.tutorial&&rng()<shiftChance&&((s.mode==='quick'&&s.locks===2)||(s.mode==='story'&&(s.day>=4||(s.difficulty==='hard'&&s.day>=3))));
 s.moodShiftAfter=s.moodShiftPlanned?[1,2][Math.floor(rng()*2)]:0;
 s.clues=[];
 const claimSpot=Math.floor(rng()*3);
 const honest=s.tutorial?1:openingRate(c,s);
 const claim=claimFor(rng,s.contents,claimSpot,honest);
 s.clues.push({type:'opening',box:claimSpot,claim,mood:s.mood,observedMood:s.mood,phase:0,params:{honest}});
 // DAY6 advice baseline / variant handled by caller flag in s.adviceRule
 if(s.mode==='story'&&s.day===6&&!s.helpedDay6){
   const rule=c.adviceRule||'baseline';
   const should=rule==='baseline'?(s.hearts<=2||s.dayRound>=3)
     :rule==='guaranteed-round2'?(s.dayRound>=2||s.hearts<=2)
     :rule==='guaranteed-first'?(s.dayRound>=1)
     :rule==='alt-trust'?(s.hearts<=2||s.dayRound>=3) // alt event after day if missed, handled in story loop
     :false;
   if(should){
     s.helpedDay6=true;s.adviceOffered=true;
     const trapSpot=s.contents.indexOf('trap');
     s.clues.push({type:'advice',box:trapSpot,claim:'trap',mood:s.mood,observedMood:s.mood,phase:0,params:{honest:1}});
     const trust=s.adviceTrust; // player strategy bool
     if(trust){s.relation+=2;s.flags.trustedAdvice=true}else s.flags.doubtedAdvice=true;
   }
 }
 let guard=0;
 while(true){
   if(++guard>20)throw new Error('round guard');
   const decision=player.decide(c,s,rng);
   if(decision.action){
     if(!legalActions(c,s).includes(decision.action)){
       // illegal -> open best/random
       const post=posterior(c,s,player.moodAssumed?player.moodAssumed(c,s,rng):null);
       decision.open=bestSpot(post,rng,s.hearts);delete decision.action;
     }else{
       doAction(c,s,rng,decision.action,player);
       continue;
     }
   }
   const spot=decision.open;
   const content=s.contents[spot];
   const used=s.actionsMax-s.actionsLeft;
   s.metrics.rounds++;s.metrics.opens++;
   s.metrics.moodOpens[s.moodInitialObserved]=(s.metrics.moodOpens[s.moodInitialObserved]||0)+1;
   if(content==='key'){s.metrics.keys++;s.metrics.moodKeys[s.moodInitialObserved]=(s.metrics.moodKeys[s.moodInitialObserved]||0)+1}
   else if(content==='empty')s.metrics.empties++;else s.metrics.traps++;
   // pattern record
   const pat=s.roundActions.join('>');
   if(pat){if(c.patternDecayOthers){for(const k of Object.keys(s.patternCounts))if(k!==pat){s.patternCounts[k]--;if(s.patternCounts[k]<=0)delete s.patternCounts[k]}}s.patternCounts[pat]=(s.patternCounts[pat]||0)+1;s.metrics.patterns[pat]=(s.metrics.patterns[pat]||0)+1}
   // memory opening belief
   const opening=s.clues.find(cl=>cl.type==='opening');
   if(opening&&opening.claim==='key'&&!s.tutorial){if(spot===opening.box)s.memory.believed++;else s.memory.doubted++}
   return {spot,content,used,early:used===1,tutorial:s.tutorial};
 }
}
function healEligible(c,s,result){
 if(result.content!=='key'||s.hearts>=3)return false;
 if(s.healsUsed>=c.healCap)return false;
 switch(c.healRule){
  case 'none':return false;
  case 'early1':return result.used===1;
  case 'early1-lastheart':return result.used===1&&s.hearts===1;
  case 'early1-supported':{
    if(result.used!==1)return false;
    const spot=result.spot;
    return s.clues.some(cl=>{
      if(cl.type==='opening'||cl.type==='ask')return cl.box===spot&&cl.claim==='key';
      if(cl.type==='advice')return cl.box!==spot&&cl.claim==='trap';
      if(cl.type==='wait')return cl.mood==='guarded'?cl.box>=0&&cl.box!==spot:cl.box===spot;
      if(cl.type==='provoke')return cl.mood==='clingy'?cl.box>=0&&cl.box!==spot:cl.box===spot;
      if(cl.type==='feint')return cl.box===spot&&((cl.mood==='careless'&&cl.signal==='stop')||(cl.mood!=='careless'&&cl.signal==='encourage'));
      return false;
    });
  }
  case 'early2':return result.used<=2;
  default:return result.used===1;
 }
}
export function playQuick(c,{difficulty='normal',playerType='skilled',seed=1,initial=null}={}){
 const rng=RNG(seed);const player=makePlayer(playerType,rng);
 const s={mode:'quick',difficulty,locks:0,hearts:c.hearts[difficulty],roundCount:0,day:1,dayRound:0,
   runCounts:{...(initial?.runCounts||{})},patternCounts:{...(initial?.patternCounts||{})},
   memory:{believed:initial?.believed||0,doubted:initial?.doubted||0},
   metrics:newMetrics(),healsUsed:0,emptyStreak:0,flags:{},relation:0};
 let streak=0;
 const maxR=(c.maxRounds&&typeof c.maxRounds==='object')?c.maxRounds[difficulty]:c.maxRounds;
 while(s.locks<c.targetLocks&&s.hearts>0&&s.roundCount<Math.min(200,maxR===Infinity?200:maxR+(c.practiceCounts?0:1))){
   const r=playRound(c,s,rng,player);
   if(r.tutorial&&!c.practiceCounts){continue}
   if(r.content==='key'){s.locks++;s.emptyStreak=0;streak=streak>0?streak+1:1;if(streak>=3)s.metrics.streakWin++;
     if(healEligible(c,s,r)){s.hearts++;s.healsUsed++;s.metrics.heals++}}
   else if(r.content==='trap'){s.hearts--;s.emptyStreak=0;streak=streak<0?streak-1:-1;if(streak<=-3)s.metrics.streakLose++}
   else{s.emptyStreak++;streak=streak<0?streak-1:-1;if(streak<=-3)s.metrics.streakLose++;
     const esp=(c.emptyStreakPenalty&&typeof c.emptyStreakPenalty==='object')?c.emptyStreakPenalty[s.difficulty]:c.emptyStreakPenalty;if(esp&&s.emptyStreak>=esp){s.hearts--;s.emptyStreak=0}}
 }
 s.metrics.games=1;s.metrics.clear=s.locks>=c.targetLocks?1:0;s.metrics.heartsLeft=Math.max(s.hearts,0);
 return s.metrics;
}
const STORY_DAYS=[{target:2,max:4},{target:2,max:4},{target:2,max:5},{target:3,max:5},{target:2,max:4},{target:2,max:5},{target:2,max:4}];
const CHOICE_REL=[[0,1],[0,1],[0,1],[0,1],[2,0],[1,0]]; // [gentle-ish first? actually options order: day1 defiant0/gentle1, d2 gentle1/defiant0, d3 gentle1/cold0, d4 ack1/provoke0, d5 listen2/pry0, d6 slow1/serious0]
const GENTLE_REL=[1,1,1,1,2,1], DEFIANT_REL=[0,0,0,0,0,0];
export function playStory(c,{difficulty='normal',playerType='skilled',seed=1,choice='gentle',adviceTrust=true,initial=null}={}){
 const rng=RNG(seed);const player=makePlayer(playerType,rng);
 const s={mode:'story',difficulty,locks:0,hearts:c.hearts[difficulty],roundCount:0,day:1,dayRound:0,
   runCounts:{...(initial?.runCounts||{})},patternCounts:{...(initial?.patternCounts||{})},
   memory:{believed:initial?.believed||0,doubted:initial?.doubted||0},
   metrics:newMetrics(),healsUsed:0,emptyStreak:0,flags:{},relation:0,helpedDay6:false,adviceOffered:false,adviceTrust,dayWins:[]};
 let ending=null, retries=0;
 for(let day=1;day<=7;day++){
   s.day=day;s.dayRound=0;let dayKeys=0;if(c.storyCalloutPerDay)s.calloutsUsedRun=0;
   // choice at day start (except day7)
   if(day<=6){
     let rel=0;
     if(choice==='gentle'){rel=GENTLE_REL[day-1];if(day===5)s.flags.listened=true}
     else if(choice==='defiant'){rel=DEFIANT_REL[day-1];if(day===5)s.flags.pried=true}
     else if(choice==='mixed'){rel=rng()<.5?GENTLE_REL[day-1]:0;if(day===5){if(rel>0)s.flags.listened=true;else s.flags.pried=true}}
     else if(choice==='gentle-pry'){rel=day===5?0:GENTLE_REL[day-1];if(day===5)s.flags.pried=true}
     else if(choice==='defiant-listen'){rel=day===5?2:0;if(day===5)s.flags.listened=true}
     s.relation+=rel;
   }
   const {target,max}=STORY_DAYS[day-1];
   s.metrics.dayPlayed[day-1]++;
   let rounds=0;
   while(dayKeys<target&&s.hearts>0&&rounds<max){
     const r=playRound(c,s,rng,player);rounds++;
     if(r.content==='key'){dayKeys++;s.emptyStreak=0;if(healEligible(c,s,r)){s.hearts++;s.healsUsed++;s.metrics.heals++}}
     else if(r.content==='trap'){s.hearts--;s.emptyStreak=0}
     else{s.emptyStreak++;const esp=(c.emptyStreakPenalty&&typeof c.emptyStreakPenalty==='object')?c.emptyStreakPenalty[s.difficulty]:c.emptyStreakPenalty;if(esp&&s.emptyStreak>=esp){s.hearts--;s.emptyStreak=0}}
   }
   const won=dayKeys>=target;
   s.dayWins[day-1]=won;if(won)s.metrics.dayWins[day-1]++;
   if(day===6&&(c.adviceRule==='alt-trust')&&!s.helpedDay6){
     // alternative trust event after day6 if advice never offered: she confides; player can trust (choice strategy)
     s.helpedDay6=true;s.altTrustOffered=true;
     if(adviceTrust){s.relation+=2;s.flags.trustedAdvice=true}else s.flags.doubtedAdvice=true;
   }
   if(day<7){
     // overnight: hearts +1 or reset2, adaptation decay
     s.hearts=s.hearts<=0?2:Math.min(3,s.hearts+1);
     for(const k of Object.keys(s.runCounts))s.runCounts[k]=Math.floor(s.runCounts[k]/2);
     for(const k of Object.keys(s.patternCounts))s.patternCounts[k]=Math.floor(s.patternCounts[k]*(c.seqDecayDay??.5));
     // prune zero patterns
     for(const k of Object.keys(s.patternCounts))if(s.patternCounts[k]<=0)delete s.patternCounts[k];
     s.healsUsed=0; // heal cap per day if cap set (variant semantics)
   }else{
     if(!won){
       // retry day7 (loop with cap)
       retries++;s.metrics.day7Retries++;
       if(retries<=10){day=6;s.hearts=3;s.calloutsUsedRun=0;s.healsUsed=0;s.emptyStreak=0;continue}
       ending='story-bad';
     }else{
       const score=s.relation+((s.runCounts.wait||0)>=6?1:0)+(((s.runCounts.provoke||0)<=2&&(s.runCounts.wait||0)+(s.runCounts.ask||0)>=6)?1:0);
       const eligible=score>=6&&(s.flags.listened||s.flags.trustedAdvice);
       if(eligible)s.metrics.trueEligible=1;
       // final choice strategy: gentle/trust -> true if eligible else friend; defiant -> normal
       if(eligible)ending=choice==='defiant'?'story-normal':'story-true';
       else ending=(choice==='gentle'||choice==='gentle-pry')?'story-friend':'story-normal';
     }
   }
 }
 s.metrics.games=1;s.metrics.clear=ending&&ending!=='story-bad'?1:0;s.metrics.heartsLeft=Math.max(s.hearts,0);
 s.metrics.endings[ending||'story-bad']=1;
 s.metrics.adviceOffered=s.adviceOffered?1:0;s.metrics.altTrustOffered=s.altTrustOffered?1:0;
 return s.metrics;
}
export function aggregate(list){
 const m=newMetrics();m.adviceOffered=0;m.altTrustOffered=0;
 for(const x of list){
   m.games+=x.games;m.clear+=x.clear;m.rounds+=x.rounds;m.actions+=x.actions;m.keys+=x.keys;m.empties+=x.empties;m.traps+=x.traps;m.opens+=x.opens;
   m.heals+=x.heals;m.callouts+=x.callouts;m.calloutHits+=x.calloutHits;m.moodShifts+=x.moodShifts;m.heartsLeft+=x.heartsLeft;
   m.trueEligible+=x.trueEligible||0;m.day7Retries+=x.day7Retries||0;m.streakWin+=x.streakWin||0;m.streakLose+=x.streakLose||0;
   m.adviceOffered+=x.adviceOffered||0;m.altTrustOffered+=x.altTrustOffered||0;
   for(const[k,v]of Object.entries(x.actionUse))m.actionUse[k]=(m.actionUse[k]||0)+v;
   for(const[k,v]of Object.entries(x.moodOpens))m.moodOpens[k]=(m.moodOpens[k]||0)+v;
   for(const[k,v]of Object.entries(x.moodKeys))m.moodKeys[k]=(m.moodKeys[k]||0)+v;
   for(const[k,v]of Object.entries(x.endings||{}))m.endings[k]=(m.endings[k]||0)+v;
   for(let i=0;i<7;i++){m.dayWins[i]+=x.dayWins[i]||0;m.dayPlayed[i]+=x.dayPlayed[i]||0}
 }
 const pct=(a,b)=>b?+(100*a/b).toFixed(2):0;
 return {...m,clearRate:pct(m.clear,m.games),keyRate:pct(m.keys,m.opens),emptyRate:pct(m.empties,m.opens),trapRate:pct(m.traps,m.opens),
  avgRounds:+(m.rounds/m.games).toFixed(3),avgActions:+(m.actions/m.games).toFixed(3),avgHeartsLeft:+(m.heartsLeft/m.games).toFixed(3),
  avgHeals:+(m.heals/m.games).toFixed(3),calloutSuccess:pct(m.calloutHits,m.callouts),
  moodKeyRate:Object.fromEntries(Object.keys(m.moodOpens).map(k=>[k,pct(m.moodKeys[k]||0,m.moodOpens[k])])),
  dayWinRates:m.dayPlayed.map((d,i)=>pct(m.dayWins[i],d)),
  endingRates:Object.fromEntries(Object.entries(m.endings).map(([k,v])=>[k,pct(v,m.games)])),
  trueEligibleRate:pct(m.trueEligible,m.games),adviceOfferedRate:pct(m.adviceOffered,m.games),altTrustRate:pct(m.altTrustOffered,m.games)};
}
export function runBatch(c,opts,n=10000,seedBase=1000){
 const list=[];
 for(let i=0;i<n;i++){
   const seed=seedBase+i*7919;
   list.push(opts.mode==='story'?playStory(c,{...opts,seed}):playQuick(c,{...opts,seed}));
 }
 return aggregate(list);
}

/* ================= CLI / suites ================= */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const BASELINE = merge(BASE, {
  // Pre-2026-12-31 production values, kept for before/after comparison.
  gazeQ:[0.72,0.68,0.64], provokeQ:[0.78,0.74,0.70], feintQ:[0.78,0.74,0.70],
  askHonest:[0.76,0.70,0.64], diffAdj:{easy:0.06,normal:0,hard:-0.07},
  actions:{easy:4,normal:3,hard:3}, hearts:{easy:3,normal:3,hard:3},
  healRule:'early1', healCap:Infinity, seqPenalty:[0,0,0,0],
  calloutPerRun:Infinity, practiceCounts:true, emptyStreakPenalty:0,
  adviceRule:'baseline', patternDecayOthers:false, storyCalloutPerDay:false
});

export function extractBalance(indexPath){
  const candidates = indexPath ? [indexPath] : [
    'js/game-core.js', '../js/game-core.js',
    '../../ts-spaces/rache-jian-xue-noxu/index.html',
    path.join(path.dirname(fileURLToPath(import.meta.url)), '../js/game-core.js'),
    path.join(path.dirname(fileURLToPath(import.meta.url)),
      '../../ts-spaces/rache-jian-xue-noxu/index.html')
  ];
  for(const cand of candidates){
    try{
      const html = fs.readFileSync(cand, 'utf8');
      const m = html.match(/var BALANCE = (\{[\s\S]*?\n\});/);
      if(m) return { balance: JSON.parse(m[1]), indexPath: cand };
    }catch(e){ /* try next */ }
  }
  throw new Error('BALANCE block not found in js/game-core.js; pass --index <path>');
}

export function currentConfig(balance, mode){
  return merge(BASE, {
    gazeQ:balance.gazeQ, provokeQ:balance.provokeQ, feintQ:balance.feintQ,
    feintEmptyNeutral:balance.feintEmptyNeutral, askHonest:balance.askHonest,
    openingHonest:balance.openingHonest, fatigue:balance.fatigue,
    diffAdj:balance.diffAdj, actions:balance.actions,
    hearts: mode==='story'
      ? {easy:balance.storyHearts,normal:balance.storyHearts,hard:balance.storyHearts}
      : balance.quickHearts,
    seqPenalty:balance.seqPenalty,
    healRule:'early1-supported',
    healCap: mode==='story' ? balance.healCapPerStoryDay : balance.healCapPerQuickRun,
    calloutPerRun: balance.calloutPerQuickRun,
    storyCalloutPerDay: true,
    practiceCounts: mode==='story' ? true : balance.practiceCountsQuick,
    emptyStreakPenalty: balance.emptyStreakPenalty,
    adviceRule:'alt-trust', patternDecayOthers:true
  });
}

export const INITIAL_STATES = {
  fresh: null,
  'veteran-fixed': {
    runCounts:{wait:6,provoke:6,callout:3},
    patternCounts:{'wait>provoke>callout':2}
  },
  believer: { believed:10, doubted:2 },
  accumulated: {
    runCounts:{wait:8,provoke:7,ask:5,feint:4,callout:4},
    patternCounts:{'wait>provoke>callout':2,'ask>wait>provoke':1},
    believed:10, doubted:2
  }
};

export const ALL_PLAYERS = [
  'random','random1','always-right','always-left','always-hair',
  'believe-opening','doubt-opening','beginner',
  'fixed-wait-provoke-callout','fixed-wait-ask-callout',
  'fixed-ask-wait-provoke','fixed-feint-wait-provoke',
  'fixed-ask-provoke-callout','fixed-wait-wait-wait',
  'fixed-provoke-provoke-provoke','fixed-ask-ask-ask',
  'skilled','skilled-adaptive','oracle'
];
export const FIXED_SEQUENCES = [
  'wait>provoke>callout','wait>ask>callout','ask>wait>provoke',
  'feint>wait>provoke','ask>provoke>callout','wait>wait>wait',
  'provoke>provoke>provoke','ask>ask>ask','feint>ask>callout',
  'provoke>wait>callout','ask>feint>callout','wait>feint>callout',
  'feint>provoke>callout','provoke>ask>callout','feint>wait>callout',
  'wait>feint>provoke','provoke>feint>wait','ask>feint>wait'
];

function parseArgs(argv){
  const args={suite:'quick-main',n:10000,seed:20261231,out:null,config:'both',
    difficulty:'all',initial:'fresh',choice:'gentle',adviceTrust:true,index:null};
  for(let i=0;i<argv.length;i++){
    const a=argv[i];
    if(a==='--suite')args.suite=argv[++i];
    else if(a==='--n')args.n=parseInt(argv[++i],10);
    else if(a==='--seed')args.seed=parseInt(argv[++i],10);
    else if(a==='--out')args.out=argv[++i];
    else if(a==='--config')args.config=argv[++i];
    else if(a==='--difficulty')args.difficulty=argv[++i];
    else if(a==='--initial')args.initial=argv[++i];
    else if(a==='--choice')args.choice=argv[++i];
    else if(a==='--advice')args.adviceTrust=argv[++i]!=='doubt';
    else if(a==='--index')args.index=argv[++i];
    else if(a==='--help'){console.log(
`Usage: node tools/balance-sim.mjs [--suite quick-main|story-main|all-players|fixed-sequences|variants]
  [--n 100000] [--seed 20261231] [--config both|baseline|current]
  [--difficulty all|easy|normal|hard] [--initial fresh|veteran-fixed|believer|accumulated]
  [--choice gentle|defiant|mixed|gentle-pry|defiant-listen] [--advice trust|doubt]
  [--index path/to/index.html] [--out prefix]  (writes prefix.json/.csv/.md)`);
      process.exit(0);}
  }
  return args;
}

function rowFor(label, configName, mode, difficulty, playerType, result, extra={}){
  return { suite:label, config:configName, mode, difficulty, player:playerType,
    ...extra,
    games:result.games, clearRate:result.clearRate, keyRate:result.keyRate,
    emptyRate:result.emptyRate, trapRate:result.trapRate,
    avgRounds:result.avgRounds, avgActions:result.avgActions,
    avgHeartsLeft:result.avgHeartsLeft, avgHeals:result.avgHeals,
    calloutSuccess:result.calloutSuccess, callouts:result.callouts,
    actionUse:result.actionUse, moodKeyRate:result.moodKeyRate,
    dayWinRates:result.dayWinRates, endingRates:result.endingRates,
    trueEligibleRate:result.trueEligibleRate,
    adviceOfferedRate:result.adviceOfferedRate, altTrustRate:result.altTrustRate,
    day7Retries:result.day7Retries,
    streakWin:result.streakWin, streakLose:result.streakLose };
}

function toCsv(rows){
  const cols=['suite','config','mode','difficulty','player','choice','initial','games',
    'clearRate','keyRate','emptyRate','trapRate','avgRounds','avgActions',
    'avgHeartsLeft','avgHeals','calloutSuccess','trueEligibleRate',
    'adviceOfferedRate','altTrustRate','day7Retries'];
  const esc=v=>v==null?'':String(v).includes(',')?'"'+String(v).replace(/"/g,'""')+'"':String(v);
  return cols.join(',')+'\n'+rows.map(r=>cols.map(c=>esc(r[c])).join(',')).join('\n')+'\n';
}

function toMarkdown(rows, meta){
  let md='# RACHE balance simulation\n\n';
  md+=`Seed: ${meta.seed} / games per condition: ${meta.n} / BALANCE source: ${meta.indexPath}\n\n`;
  md+='| suite | config | mode | difficulty | player | clear% | key% | empty% | trap% | rounds | actions | hearts left | heals | callout% |\n';
  md+='|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|\n';
  for(const r of rows){
    md+=`| ${r.suite} | ${r.config} | ${r.mode} | ${r.difficulty} | ${r.player} | ${r.clearRate} | ${r.keyRate} | ${r.emptyRate} | ${r.trapRate} | ${r.avgRounds} | ${r.avgActions} | ${r.avgHeartsLeft} | ${r.avgHeals} | ${r.calloutSuccess} |\n`;
  }
  const story=rows.filter(r=>r.mode==='story');
  if(story.length){
    md+='\n## Story days / endings\n\n';
    md+='| config | difficulty | player | choice | day win% (1-7) | endings | TRUE eligible% | advice% | alt trust% | DAY7 retries |\n';
    md+='|---|---|---|---|---|---|---:|---:|---:|---:|\n';
    for(const r of story){
      md+=`| ${r.config} | ${r.difficulty} | ${r.player} | ${r.choice||''} | ${r.dayWinRates.join('/')} | ${JSON.stringify(r.endingRates)} | ${r.trueEligibleRate} | ${r.adviceOfferedRate} | ${r.altTrustRate} | ${r.day7Retries} |\n`;
    }
  }
  return md;
}

export function runSuite(args){
  const {balance,indexPath}=extractBalance(args.index);
  const difficulties=args.difficulty==='all'?['easy','normal','hard']:[args.difficulty];
  const configNames=args.config==='both'?['baseline','current']:[args.config];
  const initial=INITIAL_STATES[args.initial]||null;
  const rows=[];
  const cfg=(name,mode)=>name==='baseline'?BASELINE:currentConfig(balance,mode);
  const run=(label,name,mode,diff,player,extra={})=>{
    const result=runBatch(cfg(name,mode),
      {mode,difficulty:diff,playerType:player,choice:args.choice,
       adviceTrust:args.adviceTrust,initial,...extra},args.n,args.seed);
    rows.push(rowFor(label,name,mode,diff,player,result,
      {choice:mode==='story'?args.choice:undefined,initial:args.initial}));
    console.error(`${label} ${name} ${mode} ${diff} ${player}: clear ${result.clearRate}% key ${result.keyRate}%`);
  };
  if(args.suite==='quick-main'||args.suite==='all'){
    for(const name of configNames)for(const diff of difficulties)
      for(const p of ['random','random1','beginner','fixed-wait-provoke-callout','skilled-adaptive'])
        run('quick-main',name,'quick',diff,p);
  }
  if(args.suite==='story-main'||args.suite==='all'){
    for(const name of configNames)for(const diff of difficulties)
      for(const p of ['random','beginner','fixed-wait-provoke-callout','skilled-adaptive'])
        run('story-main',name,'story',diff,p);
  }
  if(args.suite==='all-players'){
    for(const name of configNames)for(const diff of difficulties)
      for(const p of ALL_PLAYERS)run('all-players',name,'quick',diff,p);
  }
  if(args.suite==='fixed-sequences'){
    for(const name of configNames)for(const diff of difficulties)
      for(const seq of FIXED_SEQUENCES)
        run('fixed-sequences',name,'quick',diff,'fixed-seq:'+seq);
  }
  if(args.suite==='variants'){
    // Individual changes from baseline, NORMAL + HARD, to compare levers.
    const variants={
      baseline:{},
      'heal-none':{healRule:'none'},
      'heal-cap1':{healCap:1},
      'heal-supported-cap1':{healRule:'early1-supported',healCap:1},
      'hearts-2':{hearts:{easy:3,normal:2,hard:2}},
      'sequence-adaptation':{seqPenalty:[0,0.08,0.16,0.24],patternDecayOthers:true},
      'callout-once':{calloutPerRun:1},
      'practice-free':{practiceCounts:false},
      'empty-streak-hard':{emptyStreakPenalty:{easy:0,normal:0,hard:2}},
      'clue-q-lower':{gazeQ:[0.68,0.64,0.60],provokeQ:[0.74,0.70,0.66],
        feintQ:[0.74,0.70,0.66],askHonest:[0.72,0.66,0.60],
        diffAdj:{easy:0.04,normal:-0.02,hard:-0.14}},
      'actions-2':{actions:{easy:4,normal:2,hard:2}}
    };
    for(const [vname,over] of Object.entries(variants)){
      const c=merge(BASELINE,over);
      for(const diff of ['normal','hard'])
        for(const p of ['random','random1','beginner','fixed-wait-provoke-callout','skilled-adaptive']){
          const result=runBatch(c,{mode:'quick',difficulty:diff,playerType:p,initial},
            args.n,args.seed);
          rows.push(rowFor('variants',vname,'quick',diff,p,result,{initial:args.initial}));
          console.error(`variants ${vname} ${diff} ${p}: clear ${result.clearRate}%`);
        }
    }
    // current combined config for reference
    for(const diff of ['normal','hard'])
      for(const p of ['random','random1','beginner','fixed-wait-provoke-callout','skilled-adaptive'])
        run('variants','current-combined','quick',diff,p);
  }
  return {rows,meta:{seed:args.seed,n:args.n,indexPath,balance}};
}

const isMain=process.argv[1]&&
  path.resolve(process.argv[1])===fileURLToPath(import.meta.url);
if(isMain){
  const args=parseArgs(process.argv.slice(2));
  const {rows,meta}=runSuite(args);
  if(args.out){
    fs.mkdirSync(path.dirname(args.out),{recursive:true});
    fs.writeFileSync(args.out+'.json',JSON.stringify({meta,rows},null,2)+'\n');
    fs.writeFileSync(args.out+'.csv',toCsv(rows));
    fs.writeFileSync(args.out+'.md',toMarkdown(rows,meta));
    console.error('wrote '+args.out+'.json/.csv/.md');
  }else{
    console.log(JSON.stringify({meta,rows},null,2));
  }
}
