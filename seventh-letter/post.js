import {icon,art} from './art.js'
import {voyage} from './voyage.js'
import {steam} from './steam.js'
import {chapters} from './stories.js'
const $=id=>document.getElementById(id)
const steps=['m0','m1','food','m2','mail','motor','m3','bloom','m4','starlight','m5','code','deliver']
const headings=['帽檐里藏着什么','听听炉火的请求','做一份双人早餐','找到通往海港的门','驾驶飞艇找回三封信','叫醒发条机房','转动城堡的侧翼风车','唤醒玻璃花房的花','把时间拨回七点','在阁楼装一瓶星光','找出流星的秘密','解读信封上的暗号','投递第七封信']
const hints=[
 '在帽子铺选三色丝线。纸样的背面留着第一枚邮戳。','去壁炉给小火添柴，等指针靠近绿色区域。','走进厨房，在左侧的长桌拿食材，回来找壁炉上的平底锅。','水手要等一包药。拨动四色门，把指针转到海的颜色。','在黄昏中上下驾驶飞艇，收回三封被风吹走的信，躲开雷云。','检查压力表，在主齿轮接通两段管道。点「提示」可以一步步修好它。','把三片叶轮的红色尖端转到上方。中间的轮子会牵动右边。','园艺桌上有一把小水壶。去许愿泉取水，浇给那株没开的花。','找到城堡背面的钟，向过去走三个小时。','在书桌上读星图，记住四个记号。去望远镜前依次点亮它们。','去城堡的观星台，按大小依次接住四颗星。','三个邮戳的次序就在手记里。看看第一、第五和第六封信背面的画。','把收信人的名字写上信封，决定这封信最后一程要怎么走。'
]
const memories=[
 ['第一封 · 帽带','夹在帽带里的纸条','客人走后，我试戴了那顶缀着野花的帽子。镜子里那个人笑了一下。我吓了一跳，赶快把帽子摘了。','纸条右下角，第一枚邮戳是「花」。',0],
 ['第二封 · 余火','壁炉边的欠条','替我看一会儿火，报酬是一份早餐。平底锅很大，别只放一颗鸡蛋。还有人会回来。','背面有一行小字，笔迹跟你的信封一模一样。',0],
 ['第三封 · 海风','灯塔寄来的急件','昨晚的风卷走了最后三封信。它们每封都只有半页。邮差，如果你还找得到它们，请把它们交还给写信的姑娘。','夕阳落在海面时，往港口上方飞。',1],
 ['第四封 · 归途','从云里捞出的花瓣','他问我想要什么。我原本想说，什么也不要。可我太想有一扇自己的窗，推开就是一整个春天。于是这一次，我告诉了他。','信纸摸起来很薄，阳光底下能照见一颗种子。',2],
 ['第五封 · 逆时','钟摆后面的一页','今天我把钟调慢了三小时，还是没赶上对他说一句话。真想让送信的人替我走一趟，把话送到我们见面以前。','信背的第二枚邮戳是「钟」。',3],
 ['第六封 · 星光','流星写下的回信','苏菲把心还给了哈尔，炉火也终于自由了。过了一会儿，那团火又自己飘回了家。可你手里的第七封信，依然没有寄出去。','最后一枚邮戳是「星」。信口的蜡，有一点松动了。',3]
]
const rewards={
 food:['早餐 · 多出的一副餐具','热气让一行淡墨显了出来','你把第二只盘子放在窗边。瓷盘下压着一张船票，目的地写着「海港」。门那边恰好传来了海鸥的叫声。',0],
 motor:['机房 · 两段蒸汽回路','第一步，踩在了云上','压力表升到了绿线。随着铜轮转动，你从出纸口接住了半页残信。余下的字卷进了城堡侧翼的风车。',1],
 bloom:['花房 · 日光花','一朵开得很慢的花','最后一滴水落在花心。花盘里的影子往回走了三格，指向远处的那座钟。你把花籽装进了信封。',2],
 starlight:['阁楼 · 星光瓶','藏在玻璃里的笔迹','你把星光照在信封上。纸纤维里浮出四个细细的孔，像四颗从大到小的星星。屋顶的观星台刚好能看见它们。',3]
}
const ends={
 light:['留一盏灯','黄昏的帽子铺','她听到信落在地板上的一声轻响。橱窗里的灯一直亮到很晚。第二天，一顶缀着花的草帽从店里消失了。她正戴着它，穿过早市。',0],
 seed:['寄一个春天','推开窗就是花海','雨后的第一个早晨，花籽长出了芽。几年以后，她把第一朵花缝在自己帽子上。每当一座城堡从山谷上空经过，花就朝那个方向点点头。',2],
 stars:['借一条银河','夜空里的回邮','你在星雨里追上了昨天。她还没拆信就笑了，原来明天的自己把一整个夜空折进了信纸。许多年后，你收到一张明信片，上面只画着一顶开花的帽子。',3]
}
const stamp=(k,text,cls='mailBtn')=>'<button class="'+cls+'" data-post="'+k+'">'+text+'</button>'
const tag=(s)=>'<span class="letterTag">'+s+'</span>'
const artPanel=i=>'<div class="letterArt view'+i+'" aria-hidden="true"></div>'
const plain=(t)=>'<p>'+t+'</p>'
const small=(t)=>'<div class="fine">'+t+'</div>'
const decor='<svg viewBox="0 0 240 21" width="176" aria-hidden="true" fill="currentColor"><path d="M0 10 100 9 105 10 100 11ZM240 10 140 9 135 10 140 11ZM120 0Q121 9 131 10Q121 11 120 21Q119 11 109 10Q119 9 120 0ZM106 7l3 3-3 3-3-3zm28 0 3 3-3 3-3-3z"/></svg>'
const key='seventh.post.1.',free='wandering.castle.memory.2'
const empty=()=>({ids:[],home:{},land:0,end:false,fly:false,step:0,record:[],badges:[],started:false})
function read(k){
 try{const o=JSON.parse(localStorage.getItem(k));if(o&&Array.isArray(o.ids)&&o.land>=0&&o.land<=4&&(!k.startsWith(key)||(Number.isInteger(o.step)&&o.step>=0&&o.step<=steps.length)))return {...empty(),...o}}catch{}
 return null
}
export function adventure(api){
 const {ui,house,get,save,msg}=api,game=$('game'),cover=$('start'),board=$('chapter'),host=$('play'),tip=$('quest'),log=$('journal')
 const memory={},slotKey=()=>slot?key+slot:free,quest=()=>!!slot
 let showing=true,slot=0,focused=null,handle=null,playing='',leave=null,first=true,ctx=null,sample=null,fx=true,locked=false,caption=false,selected=0,clock=0
 try{fx=localStorage.getItem(key+'fx')!=='off'}catch{}
 const at=()=>steps[get().step],goal=()=>doneStep()?'读信上的新线索':headings[get().step]||'查看结局与收藏'
 const blocking=()=>showing||!board.hidden||!!playing||locked||!$('modal').hidden
 const validSave=k=>memory[k]||read(k)
 const current=k=>validSave(key+k)
 const latest=()=>[1,2,3].filter(i=>current(i)?.started).sort((a,b)=>current(b).date-current(a).date)[0]
 const mono=(k)=>String(k).padStart(2,'0')
 const world=()=>!house.active()
 function unlock(){
  if(!fx)return
  try{
   if(!ctx){
    ctx=new (window.AudioContext||window.webkitAudioContext)()
    fetch('foley.mp3').then(r=>r.arrayBuffer()).then(b=>ctx.decodeAudioData(b)).then(b=>sample=b).catch(()=>{})
   }
   if(ctx.state==='suspended')ctx.resume().catch(()=>{})
  }catch{}
 }
 function sound(k){
  if(!fx||!ctx||!sample)return
  try{let [from,dur,amp,rate]=({turn:[.02,.425,.36,1.14],gear:[.58,.56,.35,1],door:[1.4,.94,.4,.87],win:[2.61,.43,.52,1],hiss:[3.16,.8,.36,1]})[k]||[0,.25,.27,1]
   let src=ctx.createBufferSource(),g=ctx.createGain(),t=ctx.currentTime;src.buffer=sample;src.connect(g);g.connect(ctx.destination);g.gain.setValueAtTime(amp,t);g.gain.setTargetAtTime(.0001,t+dur/rate*.73,.035);src.playbackRate.value=rate;src.start(t,from,dur)
  }catch{}
 }
 document.addEventListener('pointerdown',unlock,{passive:true})
 document.addEventListener('click',e=>{let b=e.target.closest('button');if(b&&!b.disabled)sound(b.classList.contains('stCell')?'gear':'turn')},true)
 function update(){
  if(!showing&&(!slot||get().started))memory[slotKey()]=get()
  let q=quest()
  game.classList.toggle('storyMode',q)
  tip.hidden=!q||house.active()||showing
  log.hidden=showing;log.setAttribute('aria-label',q?'邮差手记':'游戏菜单')
  if(q){
   let i=get().step,done=i===steps.length
   tip.innerHTML=icon(done?'heart':'star')+'<span><small>'+(done?'投递完成':'邮差任务　'+mono(i+1)+' / 13')+'</small><b>'+goal()+'</b></span>'
   tip.setAttribute('aria-label',goal())
   $('book').setAttribute('aria-label','邮差手记')
   $('book').querySelector('b').textContent='邮差手记'
  }else $('book').querySelector('b').textContent='探索手记'
 }
 function requested(){
  let h=get().home
  if(!quest()||doneStep())return null
  return ({food:h.basket?'pan':'table',motor:h.pressure?'wheel':'gauge',starlight:h.notes?'scope':'atlas',bloom:!h.can?'can':!h.water?'well':'flower'})[at()]
 }
 function doneStep(){let k=at();return !!k&&(k[0]==='m'&&k.length===2?get().ids.includes(+k[1]):k==='mail'?!!get().mail:!!get().home[k])}
 function hide(){
  if(board.hidden)return
  board.hidden=true;board.innerHTML='';handle=null;game.classList.remove('letterOpen')
  if(!showing&&focused?.isConnected)focused.focus({preventScroll:true})
 }
 function panel(label,title,content,fn,kind='',noClose=false){
  if(board.hidden)focused=document.activeElement
  api.clear();house.close();ui.close()
  board.hidden=false;board.className=kind;game.classList.add('letterOpen')
  board.innerHTML='<div class="stationery">'+(noClose?'':stamp('close',icon('close'),'mailClose').replace('<button','<button aria-label="合上信纸"'))+tag(label)+'<h2 id="chapterTitle">'+title+'</h2>'+content+'</div>'
  handle=fn;board.querySelector('button')?.focus({preventScroll:true})
 }
 board.onclick=e=>{const b=e.target.closest('button[data-post]');if(!b||b.disabled)return;let k=b.dataset.post;k==='close'?hide():handle?.(k,b)}
 function title(){
  api.clear();hide();showing=true;slot=0;cover.hidden=false;game.classList.add('opening')
  api.load(free,empty());update()
  let last=latest(),buttons=last?stamp('continue','继续旅程')+stamp('slots','选择存档','slimBtn'):stamp('new','开始旅程')
  cover.innerHTML='<div class="startInk"><div class="series">哈尔的移动城堡</div><div class="bigName">第七封信</div><div class="roman">THE SEVENTH LETTER</div>'+decor+'<div class="startActions">'+buttons+stamp('free','自由探索','slimBtn')+'</div></div><div id="startFoot">'+stamp('settings',icon('music')+' 声音与玩法','bare')+stamp('credits','关于作品','bare')+'</div>'
  cover.onclick=e=>{let k=e.target.closest('[data-post]')?.dataset.post
   if(k==='continue')resume(last);if(k==='new')begin(1);if(k==='free')begin(0);if(k==='slots')slots();if(k==='credits')about();if(k==='settings')settings()
  }
 }
 function slots(){
  panel('云上邮局','选择旅程',[1,2,3].map(i=>{
   let d=current(i),has=d?.started
   return '<div class="saveRow">'+stamp('load'+i,'<b>'+mono(i)+'</b><span>'+(has?headings[d.step]||'信已送达':'新的旅程')+'<small>'+(has?('已完成 '+d.step+' / 13　·　'+(d.record?.length||0)+' 个结局'):'空白存档')+'</small></span>','slotSelect')+(has?stamp('clear'+i,'重开','bare'):'')+'</div>'}).join('')+small('每一步自动保存在当前浏览器中。自由探索沿用旧版存档。'),k=>{
   let n=+k.slice(-1)
   if(k.startsWith('clear'))return panel('存档 '+mono(n),'重新开始？',plain('这个位置的任务与结局将被新旅程覆盖。其他位置不受影响。')+stamp('no','保留存档')+stamp('yes','确认重开','bare'),v=>v==='yes'?begin(n):slots())
   if(current(n)?.started)resume(n);else begin(n)
  })
 }
 function begin(n,resuming=false){
  hide();api.clear();showing=false;slot=n;cover.hidden=true;game.classList.remove('opening')
  let v=resuming?current(n):n?empty():validSave(free)||empty()
  api.load(slotKey(),v);update()
  if(!n){msg('自由探索 · 点击星光，或走进城堡');return}
  if(!resuming||!v.started||!v.opened){
   panel('序章　·　荒原邮局','一封没有地址的信',artPanel(0)+plain('你是荒原上最后一班邮差。黄昏前，一座城堡拦在路中央，门缝里掉出一封信。寄件日期写着明天，收信人那一栏却是空的。')+plain('信上只有一句嘱咐。请在她关上帽子铺的门以前，把这封信送到。')+stamp('start','收下第七封信')+stamp('back','回到标题','bare'),k=>{
    if(k==='back')return title()
    v.started=v.opened=true;save();hide();next()
   },'folio',true)
  }else if(v.step===steps.length)journal()
  else panel('存档 '+mono(slot)+'　·　'+mono(v.step+1)+' / 13','欢迎回来，邮差',plain(goal()+'。'+hints[v.step])+stamp('go','接着上次的旅程')+stamp('log','翻阅手记','bare'),k=>k==='go'?next():journal())
 }
 function resume(n){begin(n,true)}
 function remain(){
  hide();house.refresh();update()
 }
 function advance(){
  let v=get(),k=at();if(v.step>=steps.length)return
  v.step++;save();house.refresh();hide();update()
  if(k==='motor')api.stroll()
  if(k==='mail')api.travel(1)
  if(k==='bloom')api.travel(4)
  if(k==='starlight')api.travel(3)
  next()
 }
 function clue(i,review=false){
  const [no,t,paragraph,note,img]=memories[i]
  let advanceIt=!review&&at()==='m'+i&&doneStep()
  panel(no,t,artPanel(img)+plain(paragraph)+'<blockquote>'+note+'</blockquote>'+stamp('on',advanceIt?headings[get().step+1]:'返回手记')+(advanceIt?'':stamp('reread','重读电影片段','bare')),k=>{
   if(k==='reread')return outside(()=>ui.play(i))
   if(advanceIt)advance();else journal()
  },'folio')
 }
 function more(i){clue(i)}
 function lock(i){
  if(!quest()||get().ids.includes(i)||at()==='m'+i)return false
  panel('邮袋里的线索','这一页还没寄到',plain('先完成「'+goal()+'」。'+hints[get().step])+stamp('go','去当前目标')+stamp('book','看手记','bare'),k=>k==='go'?next():journal());return true
 }
 function award(k){
  if(!quest()||at()!==k)return false
  let [a,t,p,img]=rewards[k];if(k==='motor'&&get().charity==='lamp')p='你拧亮从港口带来的铜灯，齿轮的影子在舱壁连成了一行字。去风车背后，找第四封信。'
  if(k==='bloom'&&get().charity==='seed')p='你收下的那粒种子在信封里动了一下。花盘和它一起向后转了三格，仿佛一座倒着走的钟。'
  api.celebrate()
  panel(a,t,artPanel(img)+plain(p)+stamp('go',headings[get().step+1]),advance,'folio')
  return true
 }
 async function outside(fn){
  hide();ui.close();house.close()
  if(house.active()){
   locked=true;await house.go(-1);locked=false
   if(house.active())return
  }
  fn()
 }
 function clearPlay(){
  let remove=leave;leave=null;leaveIf(remove);host.innerHTML='';host.hidden=true;playing='';game.classList.remove('inPlay')
 }
 function leaveIf(f){if(typeof f==='function')f()}
 function launch(type,fn){
  if(playing)return
  hide();api.clear();house.close();ui.close();host.hidden=false;playing=type;game.classList.add('inPlay')
  leave=fn(()=>{clearPlay();update();house.refresh()})
 }
 function pipes(ok){launch('pipe',back=>steam(host,()=>{back();ok()},back))}
 function nightWin(r){
  get().stars=true;save();finish('stars')
 }
 function fly(n,practice=false){
  launch('air',back=>voyage(host,r=>{
   back();sound('win')
   const s=get();s.scores??={};let p=s.scores[n]
   s.scores[n]={time:Math.min(p?.time||1e6,r.time),perfect:!!(p?.perfect||r.perfect)}
   if(!practice&&n===0)s.mail=true
   save()
   if(practice)panel('飞行记录','抵达终点',plain('耗时 '+r.time+' 秒。'+(r.perfect?'一路没有撞到雷云！':'三封信上都盖好了邮戳。').replace('三封信上都盖好了邮戳。',n?'星光瓶装满了。':'三封信上都盖好了邮戳。'))+stamp('again','再飞一次')+stamp('back','结束练习','bare'),k=>k==='again'?fly(n,true):remain())
   else if(n)nightWin(r);else parcels()
  },back,n,api.sky(n)))
 }
 function air(){if(quest()&&at()==='mail'){next();return true}routes();return true}
 function parcels(){
  let v=get()
  panel('黄昏邮路　·　'+(v.scores?.[0]?.time||'—')+' 秒','三封信，一个包裹',artPanel(1)+plain('你带回了第四、第五和第六封信，可它们都被雨水粘住了。灯塔看守人愿意送你一件东西。另一样会留给下一班邮差。')+small('你的选择会改变旅途中的来信和第一次投递。')+stamp('lamp','拿走铜灯，照亮机房')+stamp('seed','带上花籽，留给她的窗台','secondary'),k=>{v.charity=k;advance()},'folio')
 }
 function puzzle(){
  let order=[],t=['钟','帽','星','花','火','门'],glyph=['◷','♧','✦','✿','♨','▥']
  panel('第七封　·　封蜡','三个褪色的邮戳',plain('按收到信的先后次序，复原信背的三枚邮戳。')+'<div id="seals"></div><div class="tokens">'+t.map((v,i)=>stamp(i,'<i>'+glyph[i]+'</i>'+v,'token')).join('')+'</div><div class="fine" id="infoSeal" role="status">翻看第一、第五、第六封信就能找到它们。</div>'+stamp('redo','清空','bare')+stamp('hint','看提示','bare')+stamp('book','看手记','bare'),(k,b)=>{
   if(k==='book')return journal()
   if(k==='hint'){$('infoSeal').textContent='先盖花，再盖钟，最后是星。';return}
   if(k==='redo'||order.length===3){order=[];$('infoSeal').textContent='再试一次。'}
   if(k!=='redo')order.push(+k)
   show()
   if(order.length===3){
    if(order.join('')==='302'){get().decoded=true;save();recipient()}
    else $('infoSeal').textContent='蜡还没有化。再选一枚，即可重新排列。'
   }
  })
  function show(){$('seals').innerHTML=[0,1,2].map(i=>'<i>'+(t[order[i]]||'·')+'</i>').join('')}
  show()
 }
 function recipient(){
  panel('封蜡融开了','写给哪一个人？',artPanel(0)+plain('“我后来去了好远的地方。可想了又想，最想见的还是那个把漂亮帽子留给别人，自己却不敢戴一次的姑娘。”')+stamp('a','未来的哈尔','secondary')+stamp('b','那天还在帽子铺的苏菲','secondary')+stamp('c','钟楼里的邮差','secondary')+'<div id="reply" class="fine" role="status"></div>',k=>{
   if(k!=='b'){$('reply').textContent='想想看，是谁在橱窗前悄悄试戴过帽子？';return}
   sound('win');advance()
  },'folio')
 }
 function send(){
  let s=get(),lamp=s.charity==='lamp',main=lamp?'light':'seed',other=lamp?'seed':'light'
  panel('终章　·　写给过去的苏菲','赶在关店以前',plain('“今天你可以把帽子带走。你不必等到有人送花给你，才用得上它。”')+plain('你终于明白，寄信人也是苏菲。信已经写好了。最后一程，由你决定。')+stamp(main,lamp?'把信放在亮灯的橱窗前':'把花籽和信一起送到窗边')+stamp('stars','走夜航，追上昨天的星雨','secondary')+(s.record.length?stamp(other,lamp?'换成花籽，寄一个春天':'换成铜灯，留一盏灯','secondary'):small('夜航要接住五颗流星。通关后可以回来尝试其他结局。')),k=>{if(k==='stars')return outside(()=>{api.travel(3);fly(1)});finish(k)})
 }
 function finish(k){
  outside(()=>{
   let s=get();s.step=steps.length;s.last=k
   if(!s.record.includes(k))s.record.push(k)
   api.ending(k);sound('win');update();ending(k)
  })
 }
 function ending(k){
  const [name,title,txt,img]=ends[k],v=get()
  panel('终章　·　'+name,title,artPanel(img)+plain(txt)+tag('已收录 '+v.record.length+' / 3 个结局')+stamp('see','看一看此刻的城堡')+stamp('more','换一条路投递','bare')+stamp('credits','片尾','bare'),k=>{
   if(k==='more')send()
   else if(k==='see'){remain();msg('第七封信已送达。你可以留在这里，也可以从手记再次投递。',3800)}
   else about()
  },'folio')
 }
 function next(){
  if(locked||playing)return
  hide();ui.close();house.close()
  const k=at()
  if(!k){journal();return}
  if(/^m\d$/.test(k)){let i=+k[1];if(doneStep())clue(i);else outside(()=>ui.play(i));return}
  if(k==='code')return get().decoded?recipient():puzzle()
  if(k==='deliver')return send()
  if(k==='mail')return get().mail?parcels():outside(()=>{api.travel(1);fly(0)})
  if(doneStep()){award(k);return}
  let r=({food:0,starlight:1,bloom:2,motor:3})[k]
  if(r===house.id)house.route(requested())
  else house.go(r)
 }
 function routes(){
  const v=get()
  panel('飞艇码头','挑一条航线',artPanel(1)+['黄昏邮路 · 找回三封信','星河夜航 · 接住五颗星'].map((s,i)=>{
   const r=v.scores?.[i]
   return stamp(i,s+(r?'　'+r.time+' 秒'+(r.perfect?' ✦':''):''),i?'secondary':'mailBtn')
  }).join('')+small('上下拖动或按方向键调整高度。这里的练习不会跳过故事。'),k=>fly(+k,true),'folio')
 }
 function journal(){
  if(!quest()){menu();return}
  const v=get(),i=v.step
  let rows=memories.map(([no],j)=>v.ids.includes(j)?stamp('read'+j,icon('check')+no,'leaf'):('<span class="leaf blank">'+icon('clear')+'第'+'一二三四五六'[j]+'封 · 未收到</span>')).join('')
  let items=[['food','双人早餐'],['motor','机房钥匙'],['bloom','日光花'],['starlight','星光瓶']].map(([k,t])=>'<span class="'+(v.home[k]?'got':'')+'">'+t+'</span>').join('')
  let completed=v.record.map(k=>stamp('end'+k,'✦ '+ends[k][0],'bare')).join('')
  panel('存档 '+mono(slot)+'　·　'+(i===13?'信已送达':mono(i+1)+' / 13'),i===13?'邮差的收藏':goal(),(i<13?plain(hints[i])+stamp('go',doneStep()?'读新线索':'前往目标'):small('已送达第七封信，收录了 '+v.record.length+' / 3 个结局。')+stamp('send','再次投递')+completed)+'<div class="mailGrid">'+rows+'</div><div class="bagLine">'+items+'</div>'+stamp('air','飞艇练习','bare')+stamp('options','游戏菜单','bare'),k=>{
   if(k==='go')return next()
   if(k==='send')return send()
   if(k==='air')return routes()
   if(k==='options')return menu()
   if(k.startsWith('read'))return clue(+k.at(-1),true)
   if(k.startsWith('end'))return ending(k.slice(3))
  },'journal')
 }
 const painting='keyvisual.webp'
 function printView(){
  panel('第七封信','晴光 · 典藏画','<img src="'+painting+'" alt="晴日城堡、飞艇与山谷"><div>'+stamp('save','保存画作','bare')+stamp('back','回到手记','bare')+'</div>',k=>{
   if(k==='back')return about()
   if(k==='save'){
    const a=document.createElement('a');a.href=painting;a.download='第七封信_晴光.webp';a.click()
   }
  },'painting')
 }
 function about(){
  panel('荒原邮局　·　制作手记','第七封信',stamp('print','<img src="'+painting+'" alt=""><span>查看晴光典藏画</span>','folioCover')+plain('献给总是替别人挑选最好那一件的人。')+small('城堡设计参考手工微缩模型。六段回忆概述电影《哈尔的移动城堡》情节，邮差、来信、谜题与三个结局是本作原创的同人故事。非官方作品。')+small('3D 场景 · Three.js　｜　题字 · 马善政体<br>插画与原创配乐 · AI 辅助创作')+stamp('back','合上手记'),k=>k==='print'?printView():hide(),'folio')
 }
 function settings(){
  let paused=$('tune').paused
  panel('旅行设置','声音与玩法',plain('转动城堡寻找星光。点当前任务可直接找路，进屋后拖动环顾、点地面行走，也能用摇杆或 W A S D。')+plain('手记可以重读线索。飞艇用上下键或拖动驾驶。飞行时按 Esc 可以返航。')+stamp('music',paused?'播放配乐':'暂停配乐','secondary')+stamp('fx',fx?'关闭音效':'打开音效','secondary')+stamp('close','知道了'),async k=>{
   if(k==='music')await api.toggleAudio()
   if(k==='fx'){fx=!fx;try{localStorage.setItem(key+'fx',fx?'on':'off')}catch{}if(fx)unlock()}
   settings()
  })
 }
 function menu(){
  panel('荒原邮局　·　'+(quest()?'故事模式':'自由探索'),'旅途小憩',stamp('resume','继续游戏')+stamp('log',quest()?'邮差手记':'探索手记','secondary')+stamp('routes','飞艇练习','secondary')+stamp('settings','声音与玩法','secondary')+(quest()?'':stamp('guide','旅行指南','bare'))+stamp('about','关于作品','bare')+stamp('title','回到标题','bare')+small('进度自动保存在当前浏览器。'),k=>{
   if(k==='resume')return remain()
   if(k==='log')return quest()?journal():outside(()=>ui.book())
   if(k==='routes')return routes()
   if(k==='settings')return settings()
   if(k==='guide')return outside(()=>ui.help())
   if(k==='about')return about()
   if(k==='title'){save();outside(title)}
  })
 }
 log.innerHTML=icon('letter');log.onclick=()=>quest()?journal():menu()
 tip.onclick=()=>next()
 document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||playing||locked||!$('modal').hidden)return
  if(!board.hidden){
    if(e.key==='Escape'){e.preventDefault();let b=board.querySelector('[data-post="close"]');if(b)hide()}
    if(e.key==='Tab'){let a=[...board.querySelectorAll('button:not(:disabled)')],i=a.indexOf(document.activeElement)
     if(e.shiftKey&&i<=0){e.preventDefault();a.at(-1)?.focus()}else if(!e.shiftKey&&i===a.length-1){e.preventDefault();a[0]?.focus()}}
    return
  }
  if(showing||house.busy)return
  if(e.key==='Escape'&&!house.active()){e.preventDefault();menu()}
  else if(e.code==='KeyJ')journal()
  else if(e.code==='KeyE'&&!house.active()&&quest())next()
 })
 return {ready:title,quest,goal,update,menu,next,air,requested,award,pipes,more,journal,lock,blocking,sound,title:()=>showing,suspended:()=>playing==='air'}
}
