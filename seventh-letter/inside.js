import {kinetics} from './kinetics.js'
import {loadRoom,motionKit} from './roomkit.js'
import {icon} from './art.js'
const $=id=>document.getElementById(id),{PI,cos,sin,max,min,hypot,atan2}=Math,lim=(x,l,r)=>max(l,min(x,r)),angle=d=>atan2(sin(d),cos(d))
const names=['炉火厨房','观星阁楼','玻璃花房','发条机房']
const spots=[
 [['table','取食材',[-2.48,1.33,.27],[-1.07,1.22]],['pan','煎早餐',[-.226,1.07,-3.208],[-.017,-2.202]],['tea','烧水壶',[1.736,1.47,-3.769],[1.884,-2.59]],['stairs','上阁楼',[4.16,1.82,-1.71],[4.11,1.021]],['garden','去花房',[5.025,1.8,1.217],[3.79,1.151]],['engine','下机房',[4.02,1.148,2.895],[3.41,2.735]],['door','走出城堡',[.04,1.674,3.991],[0,3.057]]],
 [['scope','望远镜',[-.83,1.55,-1.77],[-.55,-.861]],['atlas','翻开星图',[2.44,1.23,-2.3],[2.153,-1.152]],['bed','帷幔床',[-3.02,1.04,-.58],[-2.66,.446]],['back','回厨房',[0,1.62,3.58],[0,2.837]]],
 [['well','许愿泉',[0,1.92,-.64],[0,1.018]],['flower','金色花苞',[-2.63,1.56,-2.52],[-2.066,-1.584]],['can','取水壶',[3.625,1.319,1.73],[2.421,1.543]],['back','回厨房',[0,1.34,3.78],[0,2.804]]],
 [['gauge','压力表',[-2.72,1.738,-1.74],[-2.72,-.59]],['wheel','主齿轮',[0,2.23,-2.79],[0,-1.05]],['back','回厨房',[0,1.51,4.12],[0,3.04]]]
]
const limits=[[-5.14,5.14,-4.11,3.824],[-4.18,4.18,-3.477,3.395],[-3.54,4.061,-2.943,3.14],[-4.04,4.04,-2.35,3.76]]
const blocks=[
 [[-2.42,1.32,-4.5,-2.65],[-5.25,-2.40,-4.5,-3.24],[1.30,2.99,-4.5,-3.24],[-4.22,-1.61,-.58,1.229],[-3.338,-2.5,-1.284,1.999],[3.214,5.067,-4.49,.443],[3.957,5.32,1.99,3.859],[1.606,4.66,3.639,4.512],[-5.47,-4.469,2.54,4.211],[4.94,5.53,.192,2.18]],
 [[-4.36,-1.79,-3.88,-.21],[1.03,4,-3.36,-1.68],[2.73,3.44,-1.59,-.87],[-1.10,.23,-3.03,-1.79],[-1.78,1.78,-4,-3.46],[4.04,4.7,-3.3,3.78],[-4.7,-4.04,.68,3.62],[-1.1,1.1,3.54,4]],
 [[3.1,4.29,.94,2.9],[3.25,4.25,-1.7,.47],[-3.11,-2.057,-3.159,-1.962]],
 [[-4.1,-1.72,-2.5,-1.58],[2.28,4.1,-2.5,-1.61]]
]
export function walkable(id,x,z){
 const l=limits[id];if(x<l[0]||x>l[1]||z<l[2]||z>l[3])return false
 if(id===2&&hypot(x,z+.64)<1.357)return false
 return !blocks[id].some(([a,b,c,d])=>x>a-.231&&x<b+.231&&z>c-.231&&z<d+.231)
}
export function pathTo(id,a,b){
 const f=(x,z)=>walkable(id,x,z)
 function clear([x,z],[u,w]){
  const n=Math.ceil(hypot(x-u,z-w)/.061)
  for(let j=1;j<=n;j++)if(!f(x+(u-x)*j/n,z+(w-z)*j/n))return false
  return true
 }
 if(clear(a,b))return [b]
 const queue=[a],visited=new Set(),dirs=[[0,1],[1,0],[-1,0],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]],prev=[-1]
 for(let i=0;i<queue.length&&i<5000;i++){
  let [x,z]=queue[i]
  if(hypot(x-b[0],z-b[1])<.37&&clear([x,z],b)){
   let path=[b];for(let j=i;j>0;j=prev[j])path.push(queue[j]);path.reverse()
   let line=[],from=a
   while(path.length){let j=path.length-1;while(j>0&&!clear(from,path[j]))j--;from=path[j];line.push(from);path.splice(0,j+1)}
   return line
  }
  for(let [r,t] of dirs){
   let nx=x+r*.184,nz=z+t*.184,k=Math.round(nx/.184)*1000+Math.round(nz/.184)
   if(!visited.has(k)&&f(nx,nz)&&clear([x,z],[nx,nz])){visited.add(k);queue.push([nx,nz]);prev.push(i)}
  }
 }
 return []
}
export function interiors(T,api){
 const c=new T.PerspectiveCamera(64,1,.04,55),cam=c,cache=[],nodes=[],mount=$('inside'),tag=$('markers'),hud=$('roomHud'),overlay=$('activity'),pad=$('joy'),tip=$('task'),keys=new Set(),world=$('world')
 const get=()=>api.state(),q=()=>get().home??={}
 let room=-1,model,x=0,z=3.1,az=0,el=-.06,F=0,lookX=0,lookY=0,gyro=0,indoorTime=0,shot=0,elapsed=0,arrive=null,path=[],texT=0,controller=null,drag=null,pointer=null,ax=0,ay=0,timeout=0,scroll=0,brew=0,stage='',doAct=null,steam=0,food={},timer=0,modal=false,taskView=false,blocked=false,focal=0,readout=null,glow=0,pacing=false
 const active=()=>room>=0
 const icons={
 door:'<path d="M4 21h16M6 21V8a6 6 0 1 1 12 0v13M10 21V7q0-3 3-4M15 13h.1"/>',
 map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3ZM9 3v15M15 6v15"/>',
 focus:'<circle cx="12" cy="12" r="7"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/>',
 item:'<path d="M7 8V6a5 5 0 0 1 10 0v2M4 8h16l1 13H3zM8 12v1m8-1v1"/>',
 out:'<path d="M10 3H4v18h6M9 12h13m-5-5 5 5-5 5"/>',
 fire:'<path d="M10 2q8 5 6 10l4-3q5 14-8 13T6 7l1 6Q11 9 10 2Z"/>'
 }
 const ic=k=>icons[k]?'<svg width="22" height="22" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.7">'+icons[k]+'</svg>':icon(k)
 const make=(k,s,cls='action',ico='')=>'<button class="'+cls+'" data-k="'+k+'">'+(ico?ic(ico):'')+s+'</button>'
 $('enter').innerHTML=ic('door')+'走进城堡'
 $('enter').onclick=()=>go(0)
 const config={table:'去左侧餐桌拿鸡蛋和培根',pan:'走到壁炉边，煎一份早餐',atlas:'翻开书桌上的星图',scope:'用望远镜对准四个星体',can:'在花房里找到浇水壶',well:'去许愿泉装满清水',flower:'把泉水浇给金色花苞',gauge:'检查机房左侧的压力表',wheel:'接通主齿轮的蒸汽管道'}
 function progress(){return +!!q().food+ +!!q().starlight+ +!!q().bloom}
 function next(){
 if(api.onQuest?.())return api.requested?.()||'@quest'
 if(room===3&&!q().motor)return q().pressure?'wheel':'gauge'
 const s=q(),a=[!s.food&&(s.basket?'pan':'table'),!s.starlight&&(s.notes?'scope':'atlas'),!s.bloom&&(!s.can?'can':!s.water?'well':'flower')]
 return a[room]||a.find(Boolean)||'end'
 }
 function suggest(key){return spots.findIndex(list=>list.some(([k])=>k===key))}
 function title(key){return key==='@quest'?api.goal():config[key]||'三枚印记已集齐，领取夜空礼物'}
 function hint(t,d=2800){clearTimeout(timeout);$('notice').textContent=t;$('notice').classList.add('on');timeout=setTimeout(()=>$('notice').classList.remove('on'),d)}
 function settle(){get().home=q();api.save();refresh()}
 function refresh(){
 if(room<0)return
 $('roomName').textContent=names[room];$('collect').innerHTML=ic('item')+' '+progress()+' / 3'
 let k=next(),where=suggest(k)
 tip.innerHTML='<em>'+ic('star')+'</em><span>'+(q().aurora&&!api.onQuest?.()&&k==='end'?'回湖畔看极光':where!==room&&where!==-1?'前往'+names[where]+'探索':title(k))+'</span>'
 tip.title='查看下一步'
 for(let j=0;j<nodes.length;j++){
 const [id,name]=spots[room][j],o=nodes[j]
 let label=({table:q().food?'餐桌':q().basket?'食材篮':null,pan:q().food?'再煎一份':null,flower:q().bloom?'金色花朵':null,can:q().can?'浇水壶':null,well:q().water?'许愿泉':null})[id]||name
 o.innerHTML='<i>'+ic(['garden','stairs','back','door','engine'].includes(id)?'door':'star')+'</i><span>'+label+'</span>';o.classList.toggle('next',id===k)
 o.setAttribute('aria-label',label)
 }
 }
 function resetPos(){clearTimeout(timeout);$('notice').classList.remove('on');x=0;z=[3.036,2.83,2.968,3.05][room];lookX=room===0?-.034:0;lookY=room===2?.034:-.052;az=lookX;el=lookY;path=[];arrive=null;focal=0;shot=0;keys.clear();drag=null;resetPad()}
 function close(){stage='';doAct=null;readout=null;overlay.innerHTML='';overlay.hidden=true;mount.classList.remove('busy');shot=0;food={flipped:-9};taskView=false;clearTimeout(timer);controller=null}
 function activity(type,label,desc,content,fn){path=[];arrive=null;$('notice').classList.remove('on');
  close();stage=type;overlay.hidden=false;mount.classList.add('busy')
  overlay.innerHTML='<section class="sceneAct '+type+'" role="dialog" aria-label="'+label+'"><button class="actClose" data-k="cancel" aria-label="关闭">'+icon('close')+'</button><h3>'+label+'</h3><div class="explain">'+desc+'</div><div id="playfield">'+content+'</div></section>'
  doAct=fn;keys.clear();resetPad()
 }
 overlay.onclick=e=>{let b=e.target.closest('button[data-k]');if(!b)return;let id=b.dataset.k;if(id==='cancel'){close();return}doAct?.(id,b)}
 function resetPad(){ax=ay=0;pointer=null;pad.firstElementChild.style.transform='translate(0,0)'}
 function menu(){
  let pages=names.map((name,i)=>make('room'+i, name+(i===room?' · 这里':''),'roomRow '+(i===room?'curr':''),i===0?'fire':i===1?'moon':i===3?'reset':'sun')).join('')
  activity('map','城堡里的路','沿着亮点走近物件，或直接选一个房间。',pages+make('out','走出城堡','roomRow','out'),key=>{if(key==='out')go(-1);else go(+key.at(-1))})
 }
 function satchel(){
  const s=q(),info=[['炉火早餐',s.food?'留在桌上的双人早餐':s.basket?'食材篮里有鸡蛋、培根。':'在厨房找齐食材，学会掌握火候。',s.food],['星光瓶',s.starlight?'装着三颗小星星。':s.notes?'记下星图了，去找望远镜。':'阁楼的魔法书里有一张星图。',s.starlight],['日光花',s.bloom?'盛开的花送来了第一粒种子。':s.water?'水壶已经装满，去浇花。':s.can?'带上空壶去许愿泉。':'找出让金色花苞绽放的方法。',s.bloom]]
  activity('bag','旅行背包',progress()+' / 3 枚印记',info.map(([name,desc,ok],i)=>make('bag'+i,'<span><b>'+name+'</b><small>'+desc+'</small></span>','roomRow',ok?'check':'clear')).join('')+make('bag3','<span><b>发条机房</b><small>'+(s.motor?'两段蒸汽回路都已接通。':'等你接通两段蒸汽回路。')+'</small></span>','roomRow',s.motor?'check':'reset')+(progress()===3&&!api.onQuest?.()?make('aurora','去湖畔看极光','action','moon'):''),k=>{if(k==='aurora'){s.aurora=true;settle();go(-1,true)}else{let id=+k.at(-1);if(room!==id)go(id);else{close();if(id===3)route(s.pressure?'wheel':'gauge');else if(info[id][2])hint('这一枚印记已经在背包里了');else route([s.basket?'pan':'table',s.notes?'scope':'atlas',!s.can?'can':s.water?'flower':'well'][id])}}})
 }
 async function fetchRoom(id){
  if(cache[id])return cache[id]
  cache[id]=(async()=>{let b=await api.readData('room'+id+'.dat')
  let scene=loadRoom(T,b,id)
  const tick=id===3?kinetics(T,scene):motionKit(T,scene,id);return {scene,tick}})()
  try{return await cache[id]}catch(e){cache[id]=null;throw e}
 }
 async function go(id,gift=false){
  if(blocked)return
  api.sound?.('door');close();blocked=true;path=[];arrive=null;keys.clear()
  const mask=$('veil');mask.innerHTML='<span>'+ic('star')+(id<0?'走出城堡':'走进'+names[id])+'</span>';mask.classList.add('on')
  try{
  const [value]=await Promise.all([id<0?null:fetchRoom(id),new Promise(r=>setTimeout(r,420))])
  room=id;model=value;api.swap(id,gift);tag.innerHTML='';nodes.length=0;brew=0
  if(id>=0){
   resetPos()
   for(let [k,name] of spots[id]){let o=document.createElement('button');o.className='rspot';o.onclick=()=>route(k);tag.append(o);nodes.push(o)}
   refresh()
  }
  mount.hidden=id<0
  }catch(e){console.error(e);if(active())hint('房间加载失败，请再试一次');else api.msg('房间加载失败，请再试一次')}
  setTimeout(()=>{mask.classList.remove('on');blocked=false},200)
 }
 function route(k){
  if(!active()||blocked)return
  if(k==='@quest'){api.next();return}
  if(k==='end'){satchel();return}
  let point=spots[room].find(item=>item[0]===k)
  if(!point){let r=suggest(k);if(r>=0)go(r);return}
  close()
  path=pathTo(room,[x,z],point[3]);arrive=point
  if(!path.length){hint('路线被挡住了，先点右下角回到入口');arrive=null;return}
  if(hypot(point[3][0]-x,point[3][1]-z)>1.1)hint('正走向'+({table:'餐桌',stairs:'楼梯',garden:'花房',pan:'壁炉',atlas:'书桌',door:'大门',back:'厨房'}[k]||point[1].replace(/^取/,'')),1250)
 }
 function reward(title,desc){
  const key=({0:'food',1:'starlight',2:'bloom',3:'motor'})[room]
  settle();api.sound?.('win');if(api.award?.(key)){close();return}api.burst();activity('win',title,desc,make('ok',progress()===3?'看看三枚印记':'继续探索','action','star'),()=>{close();if(progress()===3)satchel()})
 }
 function cook(){
 let s=q()
 if(!s.basket&&!s.food){hint('锅已经热了。先去餐桌上拿食材。');return}
 const start=()=>{food={flipped:-10,egg:false,meat:false,cooking:true};$('playfield').innerHTML=make('meat','放入培根','action');shot=1}
 let clock=0,last='meat',miss=0
 
 activity('cook','炉边早餐','先煎培根，等油热了再打入鸡蛋。','',k=>{
  if(k==='meat'){api.sound?.('hiss');food.meat=true;last='egg';$('playfield').innerHTML=make('egg','打入鸡蛋');return}
  if(k==='egg'||k==='again'){last='timer';food.egg=true;clock=indoorTime
   $('playfield').innerHTML='<div class="heat"><i></i><b id="cursor"></b></div>'+make('flip','翻面')
   change('金色指针走到绿色区域时翻面。')
   readout=()=>{let f=(1-cos((indoorTime-clock)*(miss>0?1.45:2.14)))/2;$('cursor').style.left=97*f+'%';return f}
   return}
  if(k==='flip'){let f=readout();if(f<.53||f>.833){miss++;change('再试一次，指针在绿色区域里时翻面。');return}
   food.flipped=indoorTime;readout=null;last='plate';change('边缘微微焦脆，蛋黄还软着。');$('playfield').innerHTML=make('plate','趁热装盘');return}
  if(k==='plate'){s.food=true;s.basket=true;reward('炉火早餐','早餐已经端上餐桌。桌边多摆的一副餐具，是留给刚回家的人。')}
 })
 start()
 }
 function change(txt){overlay.querySelector('.explain').textContent=txt}
 function skyPuzzle(){
  if(!q().notes){hint('先去右边的书桌翻阅星图。');return}
  let sequence=[1,3,0,2],done=0
  const dot=['四芒星','月牙','太阳','行星']
  const symbols=['✦','☾','☀','♄']
  activity('scope','调准望远镜','按星图顺序点亮镜中的四个星体。','<div class="astral">'+symbols.map((s,i)=>make('s'+i,s,'planet a'+i).replace('data-k','aria-label="'+dot[i]+'" data-k')).join('')+'</div>'+make('note','翻看星图','mini'),(k,o)=>{
   if(k==='note'){change('月牙　→　行星　→　四芒星　→　太阳');return}
   if(+k.at(-1)!==sequence[done]){change('方向偏了。翻看星图，从上次亮起的地方继续。');return}
   done++;o.disabled=true;o.classList.add('lit');change('已对准 '+done+' / 4 个星体')
   if(done===4){q().starlight=true;reward('收下一瓶星光','最后一道光落入玻璃瓶，映出花房的拱窗。书桌上方也亮起了一圈小星星。')}
  })
 }
 function garden(){
  if(q().bloom){hint('风把金色的花粉送到了山谷里。');return}
  if(!q().water){hint(q().can?'空壶浇不出花。去许愿泉装满它吧。':'先去园艺桌上取一把浇水壶。');return}
  let planted=new Set()
  activity('grow','唤醒日光花','每片叶子都分到一滴水，花苞才会醒来。','<div class="leaves">'+[0,1,2,3,4].map(i=>make('p'+i,'<svg viewBox="0 0 50 55" width="40"><path d="M25 51Q-7 26 25 3 57 26 25 51Z" fill="currentColor"/><path d="M25 43V14M18 26l7 7 7-10" stroke="#ffedb9" fill="none" stroke-width="2"/></svg>','bud').replace('data-k','aria-label="浇第'+(i+1)+'片叶子" data-k')).join('')+'</div>',(k,o)=>{
   planted.add(k);o.disabled=true;food.petals=planted.size/5;glow=1;change('浇过 '+planted.size+' / 5 片叶子')
   if(planted.size===5){q().bloom=true;reward('日光花开了','花苞展开了。把这粒种子和早餐、星光放在一起，带它们回到星夜的草原。')}
  })
 }
 function use(k){
  let s=q()
  if(k==='engine'){go(3);return}
  if(k==='gauge'){s.pressure=true;settle();hint(s.motor?'指针稳定，锅炉运转正常。':'压力为零。去主齿轮接通两段蒸汽管道。');api.sound?.('gear');return}
  if(k==='wheel'){if(!s.pressure){hint('先检查左边的压力表。');return}
   api.pipes(()=>{s.motor=true;reward('机房重新转动','指针划过了绿线。齿轮一颗咬住另一颗，沉睡的钢铁巨兽又迈出了第一步。')});return}
  if(k==='stairs'||k==='garden'||k==='door'||k==='back'){go(k==='back'?0:k==='stairs'?1:k==='garden'?2:-1);return}
  if(k==='table'){s.basket=true;settle();hint(s.food?'还热着呢。再点炉边可以重做一份。':'已拿到鸡蛋和培根。去壁炉边试试吧。');return}
  if(k==='pan'){cook();return}
  if(k==='tea'){api.sound?.('hiss');brew=indoorTime+10;hint('壶里的水开了，看看壶嘴冒出的蒸汽。');return}
  if(k==='bed'){q().lamps=!q().lamps;settle();hint(q().lamps?'星光落在床头，屋里的灯暗了下来。':'屋里的灯又亮了起来。');return}
  if(k==='atlas'){
   activity('atlas','夹在书里的星图','月亮升起时，行星经过四芒星，最后等到太阳。','<div class="chart">☾　♄　✦　☀</div>'+make('read','记下顺序，去望远镜'),()=>{s.notes=true;settle();close();route('scope')});return
  }
  if(k==='scope'){skyPuzzle();return}
  if(k==='can'){s.can=true;settle();hint(s.water?'水壶已经装满了。':'拿到空水壶，去许愿泉边装水。');return}
  if(k==='well'){if(!s.can){hint('右边的园艺桌上放着一把空水壶。');return}s.water=true;settle();hint('清水装满了，去浇灌金色花苞。');return}
  if(k==='flower')garden()
 }
 function command(k){if(k==='exit')go(-1);else if(k==='bag')satchel();else if(k==='map')menu();else if(k==='reset')resetPos();else if(k==='task'){route(next())}else if(k==='guide')activity('instructions','在城堡里走走','拖动画面环顾四周。拨动左下角的摇杆，或用 W A S D 移动。也可以点地面向前走。点发光的物件会自动靠近。','<p>点上方的目标可以直接找路。左上角切换房间，右上角查看背包。'+(api.onQuest?.()?'在手记中重读来信。完成最后的夜航可以点亮极光。':'收集三个房间的印记，还能解锁星夜极光。')+'</p>'+make('ok','知道了'),close)}
 tip.onclick=()=>command('task')
 for(const [id,key,sym] of [['exit','exit','out'],['collect','bag','item'],['houseMap','map','map'],['roomHome','reset','focus'],['inHelp','guide','help']]){
   let b=$(id);b.onclick=()=>command(key);b.insertAdjacentHTML('afterbegin',ic(sym))
 }
 $('takePic').innerHTML=icon('camera');$('takePic').onclick=()=>api.picture()
 $('roomSound').innerHTML=icon('music');$('roomSound').onclick=()=>api.audio()
 function padInput(e){let r=pad.getBoundingClientRect(),a=e.clientX-r.x-r.width/2,b=e.clientY-r.y-r.height/2,t=max(hypot(a,b),r.width*.322);ax=a/t;ay=b/t;pad.firstElementChild.style.transform='translate('+(ax*31)+'px,'+(ay*31)+'px)'}
 pad.onpointerdown=e=>{path=[];arrive=null;pointer=e.pointerId;pad.setPointerCapture(pointer);padInput(e)}
 pad.onpointermove=e=>{if(pointer===e.pointerId)padInput(e)}
 pad.onpointercancel=pad.onpointerup=pad.onlostpointercapture=e=>{if(e.pointerId===pointer)resetPad()}
 window.addEventListener('blur',()=>{keys.clear();resetPad()})
 document.addEventListener('keydown',e=>{
  if(!active()||api.busy?.()||!$('modal').hidden||e.defaultPrevented)return
  if(e.key==='Escape'){e.preventDefault();stage?close():menu();return}
  if(stage)return
  if(e.code==='KeyE'){if(!e.repeat)route(next());return}
  if(e.key===' '&&document.activeElement===world){e.preventDefault();route(next());return}
  if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)){keys.add(e.code);e.preventDefault();path=[];arrive=null}
 })
 document.addEventListener('keyup',e=>keys.delete(e.code))
 world.addEventListener('pointerdown',e=>{if(!active()||stage||blocked||drag)return;world.setPointerCapture(e.pointerId);drag=[e.pointerId,e.clientX,e.clientY,0]})
 world.addEventListener('pointermove',e=>{
 if(!drag||drag[0]!==e.pointerId)return
 let dx=e.clientX-drag[1],dy=e.clientY-drag[2];drag[1]+=dx;drag[2]+=dy;drag[3]+=hypot(dx,dy)
 if(drag[3]>5){arrive=null;path=[];lookX-=dx*.0054;lookY=lim(lookY+dy*.0042,-1.348,1.31)}
 })
 for(let type of ['pointerup','pointercancel','lostpointercapture'])world.addEventListener(type,e=>{
 if(!drag||drag[0]!==e.pointerId)return
 let d=drag[3];drag=null
 if(d>=6||type!=='pointerup'||stage)return
 let a=new T.Vector3(2*e.clientX/world.clientWidth-1,1-2*e.clientY/world.clientHeight,.5).unproject(cam).sub(cam.position).normalize()
 if(a.y>-.032)return
 let len=min(5.5,-cam.position.y/a.y),tx=x+len*a.x,tz=z+len*a.z
 while(!walkable(room,tx,tz)&&len>0){len-=.1;tx=x+len*a.x;tz=z+len*a.z}
 if(len>0){arrive=null;path=pathTo(room,[x,z],[tx,tz])}
 })
 function step(dt,W,H){
 const k=a=>keys.has(a)?1:0
 const moving=path.length||ax||ay||keys.size
 indoorTime+=dt;focal+=(shot-focal)*(1-Math.exp(-dt*5.7))
 if(!stage&&!blocked&&!api.busy?.()){
  let u=ax+k('KeyD')-k('KeyA'),w=-ay+k('KeyW')-k('KeyS')+k('ArrowUp')-k('ArrowDown')
  lookX+=dt*1.737*(k('ArrowRight')-k('ArrowLeft'))
  if(path.length){
   let [tx,tz]=path[0],d=hypot(tx-x,tz-z),q=min(1,dt*4.94/max(d,.0001))
   x+=(tx-x)*q;z+=(tz-z)*q
   if(q===1)path.shift()
   if(arrive){
    let [px,py,pz]=arrive[2];let aim=atan2(px-x,z-pz);lookX+=angle(aim-lookX);lookY=atan2(py-1.64,hypot(px-x,pz-z))
    if(!path.length){let k=arrive[0];arrive=null;use(k)}
   }
  }else if(u||w){
   let vel=dt*2.634/max(1,hypot(u,w))
   let nx=x+vel*(cos(az)*u+sin(az)*w),nz=z+vel*(sin(az)*u-cos(az)*w)
   if(walkable(room,nx,z))x=nx;if(walkable(room,x,nz))z=nz
  }
 }
 const a=1-Math.exp(-dt*11);az+=angle(lookX-az)*a;el+=(lookY-el)*a
 gyro+=moving?dt*8:0
 const base=1.655+(moving?.032*sin(gyro):.009*sin(indoorTime*1.3))
 cam.position.set(x*(1-focal)-.213*focal,base+focal*.529,z*(1-focal)-2.458*focal)
 cam.rotation.set(el*(1-focal)-1.034*focal,-az*(1-focal),0,'YXZ')
 cam.fov=lim(62+max(0,1.4-W/H)*20,60,85)-focal*8;cam.aspect=W/H;cam.updateProjectionMatrix();cam.updateMatrixWorld()
 if(readout)readout()
 model.tick(indoorTime,q(),food,dt);if(room===1)model.scene.children[0].material.color.setRGB(...(q().lamps?[.45,.55,.78]:[1,1,1]))
 glow=max(0,glow-dt*2.3)
 return {scene:model.scene,cam}
 }
 function screen(point,W,H){let a=new T.Vector3(...point).project(cam);return [(a.x+1)*.5*W,(1-a.y)*.5*H,a.z]}
 function after(ctx,W,H){
 let labels=[],time=indoorTime
 for(let i=0;i<nodes.length;i++){
  let [k,name,pos]=spots[room][i],a=nodes[i],b=screen(pos,W,H),[u,w,d]=b
  let wanted=k===next(),du=W<660?58:86
  let visible=d<1&&d>0&&u>20&&u<W-20&&w>89&&w<H-61
  if(visible&&!wanted&&labels.some(([a,b])=>Math.abs(a-u)<du&&Math.abs(b-w)<51))visible=false
  if(visible){u=lim(u,48,W-48);labels.push([u,w])}
  a.hidden=!visible
  if(visible)a.style.transform='translate('+u.toFixed(1)+'px,'+w.toFixed(1)+'px) translate(-50%,-50%)'
 }
 ctx.save();ctx.globalCompositeOperation='screen'
 function halo(a,r,color,alpha){
  const [u,w,d]=screen(a,W,H);if(d>1||d<0||u<-200||u>W+200||w<-200||w>H+200)return
  let b=H*r/max(.67,cam.position.distanceTo(new T.Vector3(...a)))
  let h=ctx.createRadialGradient(u,w,0,u,w,b)
  h.addColorStop(0,color);h.addColorStop(1,'transparent');ctx.fillStyle=h;ctx.globalAlpha=alpha;ctx.fillRect(u-b,w-b,2*b,2*b)
 }
 if(room===0){
  if(stage==='cook'&&food.meat)for(let i=0;i<18;i++){let f=(time*1.2+i/18)%1;halo([-.34+.22*sin(i*2.117+f),1.1+.45*f,-3.25+.21*cos(i*3.43)],.017+.070*f,'#ffebc2',.20*(1-f))}
  halo([-.29,.71,-3.205],1.64,'#ff6918',.53+.068*cos(time*12))
  for(let a of [[2.872,3.423,-2.669],[-2.78,2.91,.327],[1.12,2.934,3.13]])halo(a,1.139,'#ffc33b',.32)
  const tea=[1.366,1.49,-3.94]
  for(let k=0;k<8;k++){let f=(time*.45+k*.197)%1;halo([tea[0]+.09*sin(time*2+f*5),tea[1]+f*(brew>time?1.42:.76),tea[2]],.073+.159*f,'#ffeede',(brew>time?.41:.146)*(1-f))}
 }else if(room===1){halo([-.123,2.71,-3.701],1.864,'#689cff',.27);halo([2.432,1.47,-2.3],.71,'#ffb75d',.269+.09*sin(3*time))}
 else if(room===3){
  halo([0,2.23,-2.79],1.78,'#ff9829',q().motor?.49+.09*cos(time*6):.21)
  halo([3.24,2.22,-1.62],1.62,'#60eeff',.37+.065*sin(time*4))
  halo([-2.72,1.91,-1.74],.83,'#ffd469',.34)
  if(q().motor)for(let j=0;j<9;j++){let f=(time*.53+j/9)%1;halo([1.58+.22*sin(time+3*f),.56+f*2.32,-2.56],.13+f*.47,'#ffeccf',.24*(1-f))}
 }
 else {halo([0,1.913,-.64],.605,'#ffcc5e',.47);halo([-2.63,1.74,-2.52],.676,'#ffda68',.35+glow*.6)}
 for(let j=0;j<52;j++){
  let a=[sin(92*j+time*.17)*4.02,.173+((j*.951+time*.071)%3.809),cos(j*11+time*.131)*3.43],p=screen(a,W,H)
  if(p[2]>=1||p[2]<=0)continue
  ctx.fillStyle='#ffed97';ctx.globalAlpha=.42+.34*cos(j+time*1.817);ctx.beginPath();ctx.arc(p[0],p[1],1.12+.79*sin(j),0,2*PI);ctx.fill()
 }
 ctx.restore()
 }
 return {active,go,route,refresh,close,menu,get busy(){return !!stage||blocked},cancel(){drag=null;keys.clear();resetPad();path=[];arrive=null},get id(){return room},get az(){return az},get el(){return el},step,after,preload:()=>fetchRoom(0)}
}
