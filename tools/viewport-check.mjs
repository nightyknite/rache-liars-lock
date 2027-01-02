// Playwright viewport check. Run: npm i -D playwright && npx playwright install chromium && node tools/viewport-check.mjs
import { chromium } from 'playwright';
const sizes=[[320,568],[375,667],[390,844],[430,932],[667,300],[667,375],[812,375],[844,320],[844,390],[852,393],[932,430],[1024,768],[1280,720],[1280,920],[1366,768],[1920,1080]];
const browser=await chromium.launch();
for(const [w,h] of sizes){
  const page=await browser.newPage({viewport:{width:w,height:h}});
  await page.goto('https://nightyknite.github.io/rache-liars-lock/');
  await page.getByText(/QUICK/).first().click().catch(()=>{});
  await page.waitForTimeout(1500);
  const box=await page.evaluate(()=>{const e=document.querySelector('.stage-box');if(!e)return null;const r=e.getBoundingClientRect();return{w:r.width,h:r.height,ratio:r.width/r.height};});
  console.log(w+'x'+h, JSON.stringify(box));
  await page.screenshot({path:`viewport-${w}x${h}.png`});
  await page.close();
}
await browser.close();
