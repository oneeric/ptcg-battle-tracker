import{a as e,i as t,o as n,u as r}from"./sfx-DFuWotg2.js";var i=`./sfx/candidates/`,a=`pbt-sfx-lab-picks`,o=`pbt-sfx-lab-vol`,s=[{key:`damage`,zh:`傷害`,hint:`卡片被打、扣血`,synth:()=>e(`hit`,30),fx:`hit`},{key:`heal`,zh:`回復`,hint:`補血、移除傷害指示物`,synth:()=>e(`heal`,30),fx:`heal`},{key:`poison`,zh:`中毒`,hint:`附加中毒狀態`,synth:()=>e(`poisoned`),fx:`st`,color:`#b46cff`},{key:`burn`,zh:`灼傷`,hint:`附加灼傷狀態`,synth:()=>e(`burned`),fx:`st`,color:`#ff7a2e`},{key:`sleep`,zh:`睡眠`,hint:`附加睡眠狀態`,synth:()=>e(`asleep`),fx:`st`,color:`#5aa2ff`},{key:`paralysis`,zh:`麻痺`,hint:`附加麻痺狀態`,synth:()=>e(`paralyzed`),fx:`st`,color:`#ffd23f`},{key:`confusion`,zh:`混亂`,hint:`附加混亂狀態`,synth:()=>e(`confused`),fx:`st`,color:`#ff6fb5`},{key:`clear`,zh:`清除狀態`,hint:`一次清掉所有特殊狀態`,synth:()=>e(`clear`),fx:`clear`},{key:`coinToss`,zh:`擲硬幣`,hint:`硬幣彈起、翻轉中`,synth:()=>e(`coinToss`),fx:`coin`},{key:`heads`,zh:`硬幣：正面`,hint:`落地結果＝正面`,synth:()=>{e(`coinLand`),e(`heads`)},fx:`heads`},{key:`tails`,zh:`硬幣：反面`,hint:`落地結果＝反面`,synth:()=>{e(`coinLand`),e(`tails`)},fx:`tails`},{key:`tap`,zh:`一般點擊`,hint:`按鈕、切換`,synth:()=>e(`tap`),fx:`tap`},{key:`undo`,zh:`復原`,hint:`撤銷上一步（目前用點擊音）`,synth:()=>e(`tap`),fx:`undo`},{key:`swap`,zh:`換位／移動卡片`,hint:`備戰區與戰鬥場交換`,synth:()=>e(`swap`),fx:`swap`},{key:`ko`,zh:`擊倒 KO`,hint:`寶可夢昏厥，最重的一下`,synth:()=>e(`ko`),fx:`ko`},{key:`turn`,zh:`換回合`,hint:`把回合交給對手`,synth:()=>e(`turn`),fx:`turn`},{key:`sheetOpen`,zh:`開啟面板`,hint:`設定、對話框滑出`,synth:()=>e(`modalOpen`),fx:`sheet`},{key:`sheetClose`,zh:`關閉面板`,hint:`設定、對話框收起`,synth:()=>e(`modalClose`),fx:`sheetOut`},{key:`dialOpen`,zh:`長按轉盤展開`,hint:`長按卡片叫出 ±10/±50 轉盤`,synth:()=>e(`dialOpen`),fx:`dial`}],c=[{name:`Kenney Casino Audio`,by:`Kenney`,url:`https://opengameart.org/content/54-casino-sound-effects-cards-dice-chips`},{name:`Kenney Interface Sounds`,by:`Kenney`,url:`https://opengameart.org/content/interface-sounds`},{name:`Kenney RPG Audio`,by:`Kenney`,url:`https://opengameart.org/content/50-rpg-sound-effects`},{name:`Kenney UI Audio`,by:`Kenney`,url:`https://opengameart.org/content/51-ui-sound-effects-buttons-switches-and-clicks`},{name:`80 CC0 RPG SFX`,by:`rubberduck`,url:`https://opengameart.org/content/80-cc0-rpg-sfx`},{name:`75 CC0 Breaking/Falling/Hit SFX`,by:`rubberduck`,url:`https://opengameart.org/content/75-cc0-breaking-falling-hit-sfx`},{name:`12 Coin Sound Effects`,by:`starninjas`,url:`https://opengameart.org/content/12-coin-sound-effects`},{name:`Coin Drop`,by:`vinrax`,url:`https://opengameart.org/content/coin-drop`}],l=`
  :root { color-scheme: dark; --bg: #05070b; --card: #0d1424; --line: rgba(120, 170, 255, 0.16); --cyan: #3fd6ff; --pink: #ff4fa3; --gold: #ffc64d; --txt: #eaf2ff; --dim: #8fa3c4; }
  * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
  html, body { margin: 0; background: radial-gradient(120% 60% at 50% -10%, #142544 0%, #070b14 55%, #05070b 100%) fixed; color: var(--txt); font: 15px/1.4 -apple-system, BlinkMacSystemFont, 'PingFang TC', 'Noto Sans TC', system-ui, sans-serif; }
  body { padding-bottom: env(safe-area-inset-bottom); }
  button { font: inherit; color: inherit; border: 0; background: none; cursor: pointer; }
  .top { position: sticky; top: 0; z-index: 20; padding: calc(env(safe-area-inset-top) + 10px) 14px 10px; background: linear-gradient(#05070bf2, #05070bd9); border-bottom: 1px solid var(--line); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
  .row1 { display: flex; align-items: center; gap: 10px; }
  .back { display: inline-flex; align-items: center; justify-content: center; width: 38px; height: 38px; border-radius: 12px; background: rgba(255,255,255,0.06); color: var(--txt); text-decoration: none; font-size: 20px; }
  h1 { margin: 0; flex: 1; font-size: 20px; letter-spacing: 0.02em; text-shadow: 0 0 14px rgba(63, 214, 255, 0.55); }
  .count { font-size: 12px; color: var(--dim); }
  .row2 { display: flex; align-items: center; gap: 10px; margin-top: 10px; }
  .vol { flex: 1; display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--dim); }
  .vol input { flex: 1; accent-color: var(--cyan); }
  .copy { padding: 9px 14px; border-radius: 12px; background: linear-gradient(135deg, #2b6cf3, #9a63ff); font-weight: 700; font-size: 14px; box-shadow: 0 0 16px rgba(106, 77, 255, 0.45); }
  .copy.done { background: linear-gradient(135deg, #18b26b, #3fd6ff); }
  .intro { margin: 14px 14px 4px; font-size: 13px; color: var(--dim); }
  .intro b { color: var(--txt); }
  .unlock { margin: 10px 14px 0; padding: 12px; border-radius: 14px; text-align: center; font-weight: 700; background: rgba(63, 214, 255, 0.12); border: 1px solid rgba(63, 214, 255, 0.4); }
  .unlock.gone { display: none; }
  .ev { margin: 14px 12px; padding: 12px; border-radius: 18px; background: linear-gradient(160deg, rgba(23, 38, 70, 0.8), rgba(9, 14, 26, 0.9)); border: 1px solid var(--line); }
  .ev-h { display: flex; align-items: center; gap: 12px; }
  .ev-t { flex: 1; min-width: 0; }
  .ev-zh { font-size: 18px; font-weight: 800; }
  .ev-key { font-size: 11px; color: var(--dim); letter-spacing: 0.06em; margin-left: 6px; font-weight: 600; }
  .ev-hint { font-size: 12px; color: var(--dim); }
  .ab { flex: none; padding: 8px 11px; border-radius: 11px; font-size: 13px; font-weight: 800; background: rgba(255, 79, 163, 0.14); border: 1px solid rgba(255, 79, 163, 0.5); color: #ffd1e8; }
  .ab small { display: block; font-size: 10px; font-weight: 600; opacity: 0.8; }
  .opts { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 12px; }
  .opt { position: relative; display: flex; align-items: stretch; min-height: 62px; border-radius: 14px; background: rgba(255, 255, 255, 0.045); border: 1px solid rgba(255, 255, 255, 0.08); overflow: hidden; transition: border-color 0.15s, background 0.15s; }
  .opt.fav { border-color: var(--gold); background: rgba(255, 198, 77, 0.1); box-shadow: inset 0 0 0 1px rgba(255, 198, 77, 0.35); }
  .opt.playing { border-color: var(--cyan); background: rgba(63, 214, 255, 0.14); }
  .play { flex: 1; min-width: 0; text-align: left; padding: 9px 4px 9px 11px; }
  .play:active { background: rgba(255, 255, 255, 0.06); }
  .o-n { font-weight: 800; font-size: 15px; }
  .o-n .tri { color: var(--cyan); margin-right: 4px; font-size: 12px; }
  .o-f { font-size: 11px; color: var(--txt); opacity: 0.85; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .o-p { font-size: 10px; color: var(--dim); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .heart { flex: none; width: 44px; font-size: 20px; color: rgba(255, 255, 255, 0.28); }
  .opt.fav .heart { color: var(--gold); text-shadow: 0 0 10px rgba(255, 198, 77, 0.8); }
  .opt.synth { grid-column: 1 / -1; min-height: 52px; background: rgba(154, 99, 255, 0.1); border-color: rgba(154, 99, 255, 0.35); }
  .opt.bad .o-p::after { content: ' · 載入失敗'; color: #ff6b74; }
  /* mini context preview */
  .pv { position: relative; flex: none; width: 46px; height: 62px; }
  .pv-card { position: absolute; inset: 0; border-radius: 8px; background: linear-gradient(150deg, #5aa2ff, #2b6cf3 50%, #173fc4); box-shadow: 0 0 0 1px rgba(255,255,255,0.35) inset, 0 0 12px rgba(63, 140, 255, 0.5); }
  .pv-card::after { content: ''; position: absolute; right: 0; top: 0; bottom: 0; width: 26%; border-radius: 0 8px 8px 0; background: linear-gradient(#b8ffff, #3fd6ff 45%, #9a63ff); opacity: 0.85; }
  .pv-num { position: absolute; left: 50%; top: 40%; transform: translate(-50%, -50%); font-weight: 900; font-size: 14px; opacity: 0; pointer-events: none; text-shadow: 0 0 8px currentColor; }
  .pv-ring { position: absolute; inset: -10px; border-radius: 50%; border: 2px solid var(--cyan); opacity: 0; }
  .pv.hit .pv-card { animation: pv-shake 0.32s; } .pv.hit .pv-num { color: #ff5a64; animation: pv-num 0.7s; }
  .pv.heal .pv-card { animation: pv-glow 0.6s; --g: #3dff9e; } .pv.heal .pv-num { color: #3dff9e; animation: pv-num 0.7s; }
  .pv.st .pv-card { animation: pv-glow 0.6s; } .pv.st .pv-num { animation: pv-num 0.7s; }
  .pv.clear .pv-card { animation: pv-glow 0.5s; --g: #fff; }
  .pv.coin .pv-card, .pv.heads .pv-card, .pv.tails .pv-card { border-radius: 50%; inset: 8px 0; background: radial-gradient(circle at 35% 30%, #fff6cf, #ffc64d 45%, #b9740c); }
  .pv.coin .pv-card::after, .pv.heads .pv-card::after, .pv.tails .pv-card::after { display: none; }
  .pv.coin .pv-card { animation: pv-flip 0.6s; }
  .pv.heads .pv-num, .pv.tails .pv-num { color: #fff; animation: pv-num 0.7s; }
  .pv.tap .pv-card, .pv.undo .pv-card { animation: pv-press 0.2s; }
  .pv.swap .pv-card { animation: pv-swap 0.45s; }
  .pv.turn .pv-card { animation: pv-turn 0.6s; }
  .pv.sheet .pv-card { animation: pv-up 0.35s; } .pv.sheetOut .pv-card { animation: pv-down 0.35s; }
  .pv.dial .pv-ring { animation: pv-ring 0.45s; }
  .pv.ko .pv-card { animation: pv-ko 0.9s; }
  @keyframes pv-shake { 0%,100% { transform: none; } 20% { transform: translateX(-5px) rotate(-4deg); } 45% { transform: translateX(4px) rotate(3deg); } 70% { transform: translateX(-2px); } }
  @keyframes pv-num { 0% { opacity: 0; transform: translate(-50%, -20%) scale(0.6); } 25% { opacity: 1; transform: translate(-50%, -60%) scale(1.15); } 100% { opacity: 0; transform: translate(-50%, -140%) scale(1); } }
  @keyframes pv-glow { 0% { box-shadow: 0 0 0 1px rgba(255,255,255,0.35) inset, 0 0 0 0 var(--g, #fff); } 35% { box-shadow: 0 0 0 2px var(--g, #fff) inset, 0 0 22px 6px var(--g, #fff); } 100% { box-shadow: 0 0 0 1px rgba(255,255,255,0.35) inset, 0 0 12px rgba(63,140,255,0.5); } }
  @keyframes pv-flip { 0% { transform: translateY(0) scaleY(1); } 25% { transform: translateY(-14px) scaleY(0.1); } 50% { transform: translateY(-20px) scaleY(1); } 75% { transform: translateY(-10px) scaleY(0.1); } 100% { transform: none; } }
  @keyframes pv-press { 50% { transform: scale(0.88); } }
  @keyframes pv-swap { 0% { transform: none; } 45% { transform: translateX(14px) rotate(8deg); opacity: 0.6; } 55% { transform: translateX(-14px) rotate(-8deg); opacity: 0.6; } 100% { transform: none; } }
  @keyframes pv-turn { to { transform: rotate(180deg); } }
  @keyframes pv-up { from { transform: translateY(24px); opacity: 0; } }
  @keyframes pv-down { to { transform: translateY(24px); opacity: 0; } }
  @keyframes pv-ring { 0% { opacity: 1; transform: scale(0.4); } 100% { opacity: 0; transform: scale(1.1); } }
  @keyframes pv-ko { 0% { transform: none; } 15% { transform: scale(1.12) rotate(-6deg); filter: brightness(2); } 100% { transform: translateY(18px) rotate(14deg) scale(0.8); opacity: 0; } }
  .flash { position: fixed; inset: 0; z-index: 50; pointer-events: none; background: radial-gradient(circle, rgba(255,255,255,0.95), rgba(255, 79, 100, 0.55) 45%, rgba(0,0,0,0.6)); opacity: 0; }
  .flash.on { animation: flash 0.7s ease-out; }
  @keyframes flash { 0% { opacity: 0; } 8% { opacity: 1; } 100% { opacity: 0; } }
  body.shake { animation: pv-shake 0.35s; }
  footer { margin: 22px 14px 40px; font-size: 11.5px; color: var(--dim); line-height: 1.6; }
  footer a { color: #9fd8ff; }
  footer h3 { font-size: 13px; color: var(--txt); margin: 0 0 6px; }
`,u=(e,t,n)=>{let r=document.createElement(e);return t&&(r.className=t),n!=null&&(r.innerHTML=n),r},d=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),f={},p={};try{p=JSON.parse(localStorage.getItem(a)||`{}`)||{}}catch{p={}}var m=.8;try{let e=parseFloat(localStorage.getItem(o));Number.isNaN(e)||(m=e)}catch{}var h={},g={},_=!1,v={};function y(e){return h[e]||(h[e]=fetch(i+e).then(t=>{if(!t.ok)throw Error(t.status+` `+e);return t.arrayBuffer()})),h[e]}function b(e,t){let n=t.slice(0);return new Promise((t,r)=>{let i=e.decodeAudioData(n,t,r);i&&i.then&&i.then(t,r)})}async function x(e,n){let r=f[e][n-1];if(g[r.m4a])return g[r.m4a];let i=t();try{g[r.m4a]={buf:await b(i.ctx,await y(r.m4a)),start:0,dur:null,gain:1}}catch{try{g[r.m4a]={buf:await b(i.ctx,await y(r.fb)),start:r.start,dur:r.dur,gain:r.gain}}catch(e){g[r.m4a]=`bad`,console.warn(`sound failed`,r.m4a,e&&e.message)}}return g[r.m4a]}function S(){if(!_){_=!0,r(),n(m),document.querySelector(`.unlock`)?.classList.add(`gone`);for(let e of Object.keys(f))f[e].forEach((t,n)=>x(e,n+1))}}async function C(e,n){S();let r=s.find(t=>t.key===e);if(E(r),T(e,n),v[e]=n,n===0)return r.synth(),.9;let i=await x(e,n);if(i===`bad`)return document.querySelector(`[data-opt="${e}-${n}"]`)?.classList.add(`bad`),0;let a=t();a.ctx.state===`suspended`&&a.ctx.resume();let o=a.ctx.createBufferSource();o.buffer=i.buf;let c=a.ctx.createGain();return c.gain.value=.9*i.gain,o.connect(c),c.connect(a.out),o.start(0,i.start,i.dur||void 0),i.dur||i.buf.duration}var w={};function T(e,t){document.querySelectorAll(`[data-ev="${e}"] .opt`).forEach(e=>e.classList.toggle(`playing`,e.dataset.idx===String(t))),clearTimeout(w[e]),w[e]=setTimeout(()=>document.querySelectorAll(`[data-ev="${e}"] .opt.playing`).forEach(e=>e.classList.remove(`playing`)),700)}function E(e){let t=document.querySelector(`[data-ev="${e.key}"] .pv`);if(!t)return;let n=t.querySelector(`.pv-num`);if(n.textContent={hit:`-30`,heal:`+30`,st:`●`,heads:`H`,tails:`T`}[e.fx]||``,e.fx===`st`&&(n.style.color=e.color,t.style.setProperty(`--g`,e.color)),t.className=`pv`,t.offsetWidth,t.classList.add(e.fx),e.fx===`ko`){let e=document.querySelector(`.flash`);e.classList.remove(`on`),e.offsetWidth,e.classList.add(`on`),document.body.classList.remove(`shake`),document.body.offsetWidth,document.body.classList.add(`shake`)}}function D(e,t){p[e]===t?delete p[e]:p[e]=t;try{localStorage.setItem(a,JSON.stringify(p))}catch{}document.querySelectorAll(`[data-ev="${e}"] .opt`).forEach(t=>t.classList.toggle(`fav`,t.dataset.idx===String(p[e]))),O()}function O(){let e=s.filter(e=>p[e.key]!=null).length;document.querySelector(`.count`).textContent=`已選 ${e} / ${s.length}`}async function k(e){let t=p[e]??(v[e]>0?v[e]:1),n=await C(e,0);setTimeout(()=>C(e,t),Math.max(650,n*1e3+150))}function A(e){return e.file.replace(/\.(ogg|wav)$/,``)}function j(){let e=[`PTCG 音效選擇（sfx.html）`];for(let t of s){let n=p[t.key];if(n==null){e.push(`${t.zh} (${t.key})：未選`);continue}if(n===0){e.push(`${t.zh} (${t.key})：#0 保留目前合成音`);continue}let r=f[t.key][n-1];e.push(`${t.zh} (${t.key})：#${n} ${A(r)}（${r.pack}）`)}return e.join(`
`)}async function M(e){let t=j(),n=!1;try{await navigator.clipboard.writeText(t),n=!0}catch{}if(!n){let e=u(`textarea`);e.value=t,e.setAttribute(`readonly`,``),e.style.cssText=`position:fixed;top:0;left:0;opacity:0;`,document.body.appendChild(e),e.select();try{n=document.execCommand(`copy`)}catch{}e.remove()}window.__lastSummary=t,e.textContent=n?`已複製 ✓`:`請手動複製`,e.classList.toggle(`done`,n),n||window.prompt(`複製以下結果：`,t),setTimeout(()=>{e.textContent=`複製結果`,e.classList.remove(`done`)},1800)}function N(){let e=u(`style`,null,l);document.head.appendChild(e);let t=document.getElementById(`lab`),r=u(`header`,`top`);r.innerHTML=`
    <div class="row1"><a class="back" href="./" aria-label="返回">‹</a><h1>音效試聽</h1><span class="count"></span></div>
    <div class="row2"><label class="vol">音量<input type="range" min="0" max="1" step="0.05" value="${m}" aria-label="主音量"></label><button class="copy" type="button">複製結果</button></div>`,t.appendChild(r),t.appendChild(u(`div`,`unlock`,`點任何按鈕開始播放（iPhone 需先點一下解鎖聲音）`)),t.appendChild(u(`p`,`intro`,`每個事件：<b>#0</b> 是目前遊戲內的合成音，其餘是 CC0 實錄候選。點按鈕試聽，點 <b>♥</b> 選出最喜歡的，<b>A/B</b> 會先播目前、再播你選的。選擇會自動記在這台裝置上，最後按「複製結果」貼給我就好。`));for(let e of s){let n=f[e.key]||[],r=u(`section`,`ev`);r.dataset.ev=e.key,r.innerHTML=`
      <div class="ev-h">
        <div class="pv"><div class="pv-ring"></div><div class="pv-card"></div><div class="pv-num"></div></div>
        <div class="ev-t"><div class="ev-zh">${d(e.zh)}<span class="ev-key">${e.key}</span></div><div class="ev-hint">${d(e.hint)}</div></div>
        <button type="button" class="ab" data-ab="${e.key}">A/B<small>目前→選擇</small></button>
      </div>`;let i=u(`div`,`opts`),a=(t,n,r,i)=>{let a=u(`div`,`opt`+(t===0?` synth`:``));return a.dataset.idx=t,a.dataset.opt=`${e.key}-${t}`,a.innerHTML=`<button type="button" class="play" data-play="${e.key}" data-i="${t}"><div class="o-n"><span class="tri">▶</span>${d(n)}</div><div class="o-f">${d(r)}</div><div class="o-p">${d(i)}</div></button><button type="button" class="heart" data-heart="${e.key}" data-i="${t}" aria-label="收藏">♥</button>`,p[e.key]===t&&a.classList.add(`fav`),a};i.appendChild(a(0,`#0 目前`,`合成音（Web Audio）`,`sfx.ts`)),n.forEach((e,t)=>i.appendChild(a(t+1,`#`+(t+1),A(e),e.pack))),r.appendChild(i),t.appendChild(r)}let i=u(`footer`);i.innerHTML=`<h3>素材來源與授權</h3>
    所有候選音效皆為 <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener">CC0 公眾領域</a>，可商用、免標註；仍在此致謝原作者。已裁切開頭靜音並統一音量後轉為 AAC。<br>
    ${c.map(e=>`· <a href="${e.url}" target="_blank" rel="noopener">${d(e.name)}</a> — ${d(e.by)}`).join(`<br>`)}<br>
    完整檔案對照：sfx-sources/LICENSES.md`,t.appendChild(i),t.appendChild(u(`div`,`flash`)),O(),t.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&(t.dataset.play?C(t.dataset.play,+t.dataset.i):t.dataset.heart?(S(),D(t.dataset.heart,+t.dataset.i)):t.dataset.ab?k(t.dataset.ab):t.classList.contains(`copy`)&&M(t))}),t.addEventListener(`pointerdown`,S,{once:!0}),r.querySelector(`input`).addEventListener(`input`,e=>{m=+e.target.value;try{localStorage.setItem(o,String(m))}catch{}_&&n(m)})}fetch(i+`manifest.json`).then(e=>e.json()).then(e=>{f=e,N();for(let t of Object.keys(e))e[t].forEach(e=>y(e.m4a).catch(()=>{}))}).catch(e=>{document.getElementById(`lab`).textContent=`載入音效清單失敗：`+e.message}),window.__lab={playOpt:C,summary:j,picks:()=>p,decoded:g,EVENTS:s};