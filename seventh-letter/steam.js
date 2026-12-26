export function steam(host,win,close){
 const levels=[
  {n:3,p:[0,3,6,7,4,1,2,5,8],moves:[0,1,0,1,0,0,1,1,0]},
  {n:4,p:[0,1,2,3,7,6,5,4,8,12,13,9,10,14,15,11],moves:[1,1,0,3,1,0,0,1,3,1,2,0,0,1,0,1]}
 ];
 const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const wheel=(color)=>`<svg class="stWheel" viewBox="0 0 100 100" aria-hidden="true">
 <circle cx="50" cy="50" r="39" fill="#352723" stroke="#65472f" stroke-width="8"/>
 <g stroke="#462315" fill="${color}" stroke-width="2">
 ${rep(12,i=>`<path transform="rotate(${i*30} 50 50)" d="M43 15 44 3 56 3 57 15" />`)}
 <circle cx="50" cy="50" r="39"/><circle cx="50" cy="50" r="29" fill="#432f25"/>
 ${rep(6,i=>`<path transform="rotate(${i*60} 50 50)" d="M45 47 46 20 54 20 55 47" />`)}
 <circle cx="50" cy="50" r="15"/></g>
 <circle cx="50" cy="50" r="37.5" fill="none" stroke="#ffdd89" opacity=".7" stroke-width="2"/>
 <path d="M42 50 46 43 54 43 58 50 54 57 46 57Z" fill="#ffe198" stroke="#683d21" stroke-width="2"/>
 </svg>`
 const gauge=`<svg viewBox="0 0 120 100" class="stMeter" aria-hidden="true">
 <path d="M17 88A55 55 0 1 1 103 88Z" fill="#f7d490" stroke="#432817" stroke-width="4"/>
 <path d="M21 84A49 49 0 1 1 99 84Z" fill="#f9e9b6" stroke="#ae7133" stroke-width="5"/>
 <path d="M24 52A37 37 0 0 1 33 34" fill="none" stroke="#b94a35" stroke-width="7"/>
 <path d="M87 34A37 37 0 0 1 96 52" fill="none" stroke="#3f8b68" stroke-width="7"/>
 ${rep(21,i=>`<path transform="rotate(${i*11-110} 60 60)" d="M60 21v${i%5?5:10}" stroke="#412b1c" stroke-width="${i%5?1.4:2.4}"/>`)}
 <path class="stNeedle" d="M56 69 60 21 64 69Z" fill="#ae3126" stroke="#7d291d"/>
 <circle cx="60" cy="60" r="5" fill="#673b24" stroke="#ffcc77" stroke-width="2"/>
 <text x="60" y="79" text-anchor="middle" font-size="12" font-family="Georgia,serif" fill="#5a361c" font-weight="bold">BAR</text></svg>`
 const el=document.createElement('div')
 el.className='stGame';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','蒸汽回路')
 el.innerHTML=`<style>
 .stGame{--stLight:#ffdfa2;position:absolute;inset:0;display:grid;place-items:center;overflow:auto;pointer-events:auto;background:radial-gradient(ellipse at 50% 45%,#16221b44,#130f12a8);padding:8px;color:#fff0c5;user-select:none;font-family:var(--sans,sans-serif);touch-action:pan-y;isolation:isolate}
 .stGame *{box-sizing:border-box}
 .stGame .stPanel{position:relative;width:min(94vw,488px,max(318px,74dvh));padding:18px 16px 20px;border-radius:30px;border:3px solid #513023;background:linear-gradient(132deg,#9e5c2c,#ffdf8a 16%,#986134 42%,#ffde91 74%,#8b4f28);box-shadow:0 8px 0 -3px #4b271e,0 18px 52px #110b09a8,inset 0 0 0 2px #f4bc6e;margin:auto}
 .stGame .stPanel:before{content:"";position:absolute;inset:7px;z-index:0;background:repeating-linear-gradient(124deg,#ffffff05 0 1px,transparent 1px 4px),radial-gradient(ellipse at 50% 10%,#426365,#223c3c 57%,#102729);border-radius:21px;box-shadow:inset 0 0 0 2px #542f23,inset 0 0 0 4px #c98d4c,inset 0 0 21px #081414}
 .stGame .stPanel>*{position:relative}
 .stGame .stPanel>i{position:absolute;width:11px;height:11px;border-radius:50%;background:linear-gradient(44deg,#a4652d,#ffdf95 41%,#59331f 45% 52%,#e0a857 55%,#8b4d28);box-shadow:0 1px 3px 1px #211719}
 .stGame .stHead{display:flex;justify-content:center;align-items:center;gap:14px;padding:2px 16px 4px}
 .stGame .stMeter{width:clamp(68px,11dvh,99px);filter:drop-shadow(0 3px 2px #160e0b99)}
 .stGame .stNeedle{transform-origin:60px 60px;transition:transform .55s cubic-bezier(.2,1.48,.45,1)}
 .stGame .stTitle{font:400 clamp(27px,4dvh,35px)/1.25 Brush,var(--serif,serif);letter-spacing:.08em;text-shadow:0 2px 2px #241411}
 .stGame .stSub{display:flex;gap:9px;align-items:center;font-size:14px;color:var(--stLight);line-height:1.7}
 .stGame .stSub:before{content:"";width:9px;height:9px;background:#ff5e38;border:2px solid #c19e5f;border-radius:50%;box-shadow:inset 1px 1px 3px #fff5c8,0 0 8px #ff472c}
 .stGame.stOK .stSub:before{background:#65e8a9;box-shadow:0 0 10px #96efb2}
 .stGame button{color:inherit;cursor:pointer;background:none;display:flex;align-items:center;justify-content:center;padding:0;border:0;touch-action:manipulation;transition:filter .15s}
 .stGame .stExit{position:absolute;right:7px;top:3px;width:36px;height:36px;border-radius:50%;background:#733327;border:2px solid #f2be75;box-shadow:inset 0 2px 1px #f59553,0 2px 3px #190d09}
 .stGame .stCaption{text-align:center;color:#ffe8bb;font-size:clamp(13px,2.2dvh,15px);margin:3px 0 11px}
 .stGame .stArea{display:flex;align-items:stretch;margin:auto;width:min(100%,max(241px,59dvh))}
 .stGame .stBoard{width:78%;aspect-ratio:1;display:grid;background:#211c18;border:3px solid #a16737;border-radius:9px;box-shadow:0 0 0 2px #efc279,0 0 0 4px #503321,0 5px 20px #0c1819}
 .stGame .stCell{position:relative;min-width:0;min-height:0;aspect-ratio:1;background:radial-gradient(circle at 32% 16%,#775443,#44302a);border-radius:6px;box-shadow:inset 0 0 0 1.5px #231b19,inset 0 0 0 3px #966843,inset 0 0 13px #24150f}
 .stGame .stCell:before,.stGame .stCell:after{content:"";position:absolute;top:9%;left:9%;width:6%;height:6%;border-radius:50%;background:radial-gradient(ellipse at 30% 22%,#f3c883,#946032);box-shadow:0 1px 1px #29180d}
 .stGame .stCell:after{top:auto;left:auto;bottom:9%;right:9%}
 .stGame .stCell svg{width:100%;height:100%;position:absolute;inset:0;transition:transform .29s cubic-bezier(.18,.63,.28,1.13)}
 .stGame .stCell.stOn{background:radial-gradient(#448578,#294544)}
 .stGame .stFlow{opacity:0;transition:opacity .17s;transition-delay:var(--lag,0ms)}
 .stGame .stOn .stFlow{opacity:1}
 .stGame .stPuff{stroke-dasharray:4 15;animation:stPuff 1.05s linear infinite;animation-direction:var(--way,normal)}
 .stGame .stHinted{z-index:3;animation:stPulse 1s infinite alternate;outline:3px solid #fff1a0;outline-offset:-3px}
 .stGame button:focus-visible{outline:3px solid #fff0aa;outline-offset:0;z-index:4}
 .stGame button:active{transform:none;filter:brightness(1.23)}
 .stGame .stEnd{width:11%;position:relative;pointer-events:none}
 .stGame .stEnd>div{position:absolute;inset-inline:0;top:var(--y);display:grid;place-items:center;transform:translateY(-50%)}
 .stGame .stWheel{width:104%;position:relative;z-index:1;filter:drop-shadow(1px 3px 2px #140908)}
 .stGame .stEnd>div:before{position:absolute;content:"";right:-14%;width:62%;height:51%;background:linear-gradient(#a47440,#ffc86e 17%,#b6773a 29%,#97ffde 33% 67%,#643f23 69%,#df9e4b 87%,#4f2b1c)}
 .stGame .stEnd:last-child>div:before{right:auto;left:-14%;filter:saturate(.31) brightness(.8)}
 .stGame .stEnd span{position:absolute;top:105%;font:600 13px var(--serif,serif);color:#ffd592;white-space:nowrap}
 .stGame .stEnd:last-child span{top:auto;bottom:106%}
 .stGame.stOK .stEnd .stWheel{animation:stSpin 2s linear infinite;filter:drop-shadow(0 0 6px #fffaae)}
 .stGame.stOK .stEnd:last-child>div:before{filter:none}
 .stGame .stStats{text-align:center;min-height:22px;line-height:22px;margin:13px 0 9px;font-size:14px;color:#f7d795;font-variant-numeric:tabular-nums}
 .stGame.stOK .stStats{color:#a2ffdc;font-weight:700}
 .stGame .stBtns{display:flex;justify-content:center;gap:13px;padding:0 8px 4px}
 .stGame .stBtns button{gap:7px;background:linear-gradient(#ffefbd,#e7b367);border:1px solid #3d2518;box-shadow:0 3px #55311e,inset 0 0 0 1px #ffe897,inset 0 0 0 3px #c78542;color:#573422;font-weight:650;font-size:15px;width:36%;height:40px;border-radius:21px;min-width:105px}
 .stGame .stBtns button:last-child{background:linear-gradient(#c6593d,#863327);color:#fff1c6;box-shadow:0 3px #351d16,inset 0 0 0 1px #ffd88a,inset 0 0 0 3px #9d502b}
 .stGame .stBtns svg{width:18px;height:18px}
 .stGame .stSpark{position:absolute;inset:0;pointer-events:none;overflow:hidden}
 .stGame .stSpark b{position:absolute;font:22px Georgia;color:#fff1aa;opacity:0;animation:stRise 1.2s ease-out both;text-shadow:0 0 5px #ffb527}
 @keyframes stRise{0%{transform:translateY(20px) scale(.1);opacity:0}35%{opacity:1}100%{opacity:0;transform:translateY(-130px) rotate(110deg)}}
 @keyframes stPuff{to{stroke-dashoffset:-38}}
 @keyframes stSpin{to{transform:rotate(360deg)}}
 @keyframes stPulse{to{filter:brightness(1.55);box-shadow:0 0 16px #ffe17d}}
 @media(hover:hover){.stGame button:hover{filter:brightness(1.18)}}
 @media(max-height:575px) and (min-width:590px){
 .stGame .stPanel{display:grid;grid-template-columns:218px 1fr;grid-template-rows:1fr auto auto auto minmax(36px,1fr);align-items:center;width:min(95vw,740px,calc(226px + 109dvh));padding:15px 18px}
 .stGame .stArea{grid-column:2;grid-row:1/6;width:min(98%,103dvh)}
 .stGame .stHead{grid-row:1;display:grid;grid-template-columns:auto auto;padding:4px;gap:7px}
 .stGame .stMeter{width:54px}
 .stGame .stHead{position:static}.stGame .stExit{top:auto;bottom:14px;right:auto;left:calc(126px - 17px);width:34px;height:34px}
 .stGame .stCaption{grid-row:2;margin:3px 0}
 .stGame .stStats{grid-row:3}
 .stGame .stBtns{grid-row:4;gap:7px}
 .stGame .stBtns button{min-width:91px;font-size:14px}
 }
 @media(prefers-reduced-motion:reduce){.stGame *{animation:none!important;transition:none!important}}
 </style>
 <div class="stPanel">
 ${[0,1,2,3].map(i=>`<i style="${i<2?'top':'bottom'}:12px;${i%2?'left':'right'}:12px"></i>`).join('')}
 <div class="stHead">${gauge}<div><div class="stTitle">蒸汽回路</div><div class="stSub"></div></div>
 <button class="stExit" aria-label="退出解谜"><svg width="17" height="17" viewBox="0 0 20 20"><path d="M4 4 16 16M16 4 4 16" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg></button></div>
 <div class="stCaption">点击转动管道，让蒸汽经过所有管段抵达绿阀</div>
 <div class="stArea">
 <div class="stEnd"><div>${wheel('#c74935')}<span>进汽</span></div></div>
 <div class="stBoard"></div>
 <div class="stEnd"><div>${wheel('#509b75')}<span>出汽</span></div></div></div>
 <div class="stStats" aria-live="polite"></div>
 <div class="stBtns"><button><svg viewBox="0 0 24 24"><path d="M4 11a8 8 0 1 1 2 7M4 4v7h7" stroke="currentColor" fill="none" stroke-linecap="round" stroke-width="2.7"/></svg>重置</button>
 <button><svg viewBox="0 0 24 24"><path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 21h4" stroke="currentColor" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.1"/></svg><span>提示</span></button></div></div><div class="stSpark"></div>`
 const $=q=>el.querySelector(q),board=$('.stBoard'),stats=$('.stStats'),hintBtn=$('.stBtns button:last-child'),resetBtn=$('.stBtns button:first-child'),exitBtn=$('.stExit')
 let level=0,locked=false,turns=0,mark=-1,tiles,n,p,timer,done=false
 const prevFocus=document.activeElement
 const ports=['上','右','下','左']
 function start(){
  locked=false;turns=0;mark=-1
  let config=levels[level];n=config.n;p=config.p
  el.classList.remove('stOK');$('.stSpark').innerHTML=''
  $('.stSub').textContent=level?'第二关 · 主锅炉':'第一关 · 引火炉'
  $('.stEnd').style.setProperty('--y',(50/n)+'%')
  $('.stEnd:last-child').style.setProperty('--y',(250/n)+'%')
  board.style.gridTemplateColumns=`repeat(${n},minmax(0,1fr))`
  board.style.gridTemplateRows=`repeat(${n},minmax(0,1fr))`
  board.innerHTML=''
  const dir=(a,b)=>b-a===1?1:b-a===-1?3:b>a?2:0
  tiles=config.moves.map((m,i)=>{
    const j=p.indexOf(i),a=j?dir(i,p[j-1]):3,b=j===p.length-1?1:dir(i,p[j+1]),line=Math.abs(a-b)===2
    const base=line?a:(a+1)%4===b?a:b,angle=base+4-m
    const btn=document.createElement('button')
    btn.className='stCell';btn.dataset.tile=i
    let path=line?'M50 0V100':'M50 0V15Q50 50 85 50H100'
    btn.innerHTML=`<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
    ${['#291b18','#87512d','#f9c465','#c17c42','#4d3021','#70503d'].map((c,k)=>`<path d="${path}" stroke="${c}" stroke-width="${[43,39,35,28,22,17][k]}"/>`).join('')}
    ${[0,line?180:90].map(d=>`<g transform="rotate(${d} 50 50)"><rect x="26" y="2" width="48" height="11" rx="3" fill="#dd9552" stroke="#4f2e19" stroke-width="2"/><path d="M29 5H71" stroke="#ffe897" stroke-width="3"/><path d="M30 11H70" stroke="#8e592e" stroke-width="2"/></g>`).join('')}
    <g class="stFlow"><path d="${path}" stroke="#64dac4" stroke-width="16"/><path d="${path}" stroke="#dbfff0" stroke-width="9"/><path d="${path}" stroke="#fff" stroke-width="8" stroke-linecap="round" class="stPuff"/></g></svg>`
    btn.onclick=()=>turn(i);board.append(btn)
    return {btn,line,base,angle}
  })
  update()
 }
 function update(){
  const active=new Map()
  let curr=0,from=3,reached=false
  for(const t of tiles)t.d=[t.angle%4,(t.angle+(t.line?2:1))%4]
  while(curr>=0&&curr<n*n&&!active.has(curr)){
   const t=tiles[curr]
   if(!t.d.includes(from))break
   active.set(curr,from)
   let to=t.d.find(d=>d!==from)
   if(to===1&&curr%n===n-1){reached=curr===p[p.length-1];break}
   if(to===3&&curr%n===0)break
   curr+=[-n,1,n,-1][to];from=(to+2)%4
  }
  let stagger=0
  for(let [i,input] of active){
   const t=tiles[i]
   t.btn.style.setProperty('--way',input===t.d[0]?'normal':'reverse')
   t.btn.style.setProperty('--lag',(t.btn.classList.contains('stOn')?0:Math.min(580,stagger++*64))+'ms')
  }
  tiles.forEach(({btn,angle,d},i)=>{
   if(!active.has(i))btn.style.setProperty('--lag','0ms')
   btn.classList.toggle('stOn',active.has(i))
   btn.classList.toggle('stHinted',mark===i)
   btn.querySelector('svg').style.transform=`rotate(${angle*90}deg)`
   btn.setAttribute('aria-label',`第${1+Math.floor(i/n)}行第${1+i%n}列，${d.map(x=>ports[x]).join('接')}${active.has(i)?'，已通汽':''}，点击顺时针旋转`)
  })
  $('.stNeedle').style.transform=`rotate(${-106+212*active.size/(n*n)}deg)`
  hintBtn.querySelector('span').textContent=mark<0?'提示':'转一步'
  stats.textContent=mark>=0?`第 ${Math.floor(mark/n)+1} 行第 ${mark%n+1} 列，顺时针转动一次`:`已通汽 ${active.size} / ${n*n}　·　转动 ${turns} 次`
  if(reached&&active.size===n*n){
   locked=true;el.classList.add('stOK')
   stats.textContent=level?'主锅炉恢复运转！':'引火炉已点燃，准备接通主锅炉'
   $('.stSpark').innerHTML=rep(34,i=>`<b style="left:${18+Math.random()*64}%;top:${31+Math.random()*51}%;animation-delay:${i*.012}s">✦</b>`)
   timer=setTimeout(()=>{if(done)return;if(level===0){level=1;start();tiles[0].btn.focus({preventScroll:true})}else{done=true;win()}},1650)
  }
 }
 function turn(i){
  if(locked||done)return
  tiles[i].angle++;turns++;mark=-1;update()
 }
 resetBtn.onclick=()=>{if(!locked&&!done)start()}
 hintBtn.onclick=()=>{
  if(locked||done)return
  if(mark!==-1)return turn(mark)
  mark=p.find(i=>{const t=tiles[i];return (t.angle-t.base)%(t.line?2:4)!==0})??-1
  update()
 }
 exitBtn.onclick=()=>{if(!done){done=true;clearTimeout(timer);close()}}
 function onKey(e){
  if(done)return
  const i=tiles.findIndex(t=>t.btn===document.activeElement)
  if(e.key==='Escape'){e.preventDefault();exitBtn.click()}
  if(i>=0&&['ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault()
   const k=i+({ArrowDown:n,ArrowUp:-n,ArrowLeft:-1,ArrowRight:1})[e.key]
   tiles[(k+n*n)%(n*n)].btn.focus()
  }
  if(e.key==='Tab'){
   const items=[exitBtn,...tiles.map(t=>t.btn),resetBtn,hintBtn],k=items.indexOf(document.activeElement)
   e.preventDefault();items[(k+items.length+(e.shiftKey?-1:1))%items.length].focus()
  }
  e.stopPropagation()
 }
 host.append(el);start();el.addEventListener('keydown',onKey);tiles[0].btn.focus({preventScroll:true})
 return ()=>{done=true;clearTimeout(timer);el.removeEventListener('keydown',onKey);el.remove();if(prevFocus?.isConnected)prevFocus.focus({preventScroll:true})}
}
