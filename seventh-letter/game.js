import {daylight} from './daylight.js'
import {meadow} from './meadow.js'
import {adventure} from './post.js'
import {interiors} from './inside.js'
import {landscape} from './wind.js'
import * as T from './t.js'
import {build} from './scene.js'
import {stories,chapters,lands} from './stories.js'
import {icon} from './art.js'
const $=id=>document.getElementById(id),game=$('game'),world=$('world'),hot=$('hot'),land=$('land'),fx=$('fx'),back=land.getContext('2d'),front=fx.getContext('2d'),modal=$('modal')
const {min,max,sin,cos,PI,sqrt,abs}=Math,full=PI*2,clamp=(x,a,b)=>max(a,min(b,x)),mix=(a,b,c)=>a+(b-a)*c,v=(...a)=>new T.Vector3(...a),wrap=x=>Math.atan2(sin(x),cos(x))
let post,storageKey='wandering.castle.memory.2'
let state={ids:[],land:0,end:false,fly:false}
try{Object.assign(state,JSON.parse(localStorage.getItem(storageKey)));if(!Array.isArray(state.ids)||!lands[state.land])throw Error()}catch{state={ids:[],land:0,end:false,fly:false}}
let timer,msg=(s,ms=2100)=>{clearTimeout(timer);$('notify').textContent=s;$('notify').classList.add('show');timer=setTimeout(()=>$('notify').classList.remove('show'),ms)}
function save(){if(post?.quest())state.date=Date.now();try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{msg('当前浏览器只会在本次游玩中保留进度。')}post?.update()}
let sunpass,herbs,gl,software,cpu,castle,cam=new T.PerspectiveCamera(29,1,.2,220),W=0,H=0,pixel=1,aw=1,ah=1,time=0,last=0,initial=true
let yaw=.33,pitch=.142,dist=22,zoom=1,panX=0,panY=0,y=.33,p=.142,zz=1,xx=0,yy=0,speed=0
let spin=.1, wheelImpulse=0,clock=0;let phase=.67,walk=0,walking=false,fly=+state.fly,night=+(state.land===3),lookId=-1,focus=0,aim=v(0,4.45,0),touch=new Map(),drag=0,pinch=0,center=null,standby=0
let changing=1,prior=state.land,previous=0,burst=[],hotspots=[],snap=false
const small=()=>W<761||W/H<.805,tall=()=>H>W*1.05,portraitPanel=()=>small()&&!(H<=590&&W>H)
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
const button=(box,id,name,title,act)=>{
 let o=document.createElement('button');o.className='round';o.id=id;o.onclick=act;box.append(o);setButton(o,name,title);return o
}
function setButton(el,name,title){el.innerHTML=icon(name);el.setAttribute('aria-label',title);el.dataset.tip=title}
const tune=$('tune');tune.volume=.48
async function toggleAudio(){
 if(tune.paused){try{await tune.play();setButton($('music'),'music','暂停音乐');$('music').classList.add('active')}catch{msg('音乐还没准备好，请再按一次。')}}
 else{tune.pause();setButton($('music'),'quiet','播放音乐');$('music').classList.remove('active')}
}
async function readData(path){
 const r=await fetch(path)
 if(!r.ok)throw Error(path)
 const buf=await r.arrayBuffer()
 if(new Uint8Array(buf)[0]!==31)return buf
 if(typeof DecompressionStream==='undefined')return (await import('./flate.js')).gunzipSync(new Uint8Array(buf)).buffer
 return new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
}
const house=interiors(T,{
 state:()=>state,save,msg,readData,
 busy:()=>post?.blocking(),goal:()=>post?.goal(),onQuest:()=>post?.quest(),requested:()=>post?.requested(),next:()=>post.next(),
 sound:k=>post?.sound(k),pipes:win=>post.pipes(win),award:k=>post?.award(k),
 swap(id,gift){game.classList.toggle('indoors',id>=0);post?.update();touch.clear();speed=0;if(id<0){home();if(gift){travel(3);msg('抬头看，极光出现了。',3000)}}},
 burst(){confetti(W*.5,H*.34,63)},picture(){snap=true},audio:toggleAudio
})
function direction(x){zz=clamp(zz*x,.85,2.93);if(zz<1.06)xx=yy=0}
function home(){y=yaw+wrap(.33-yaw);p=.142;zz=1;xx=yy=speed=0}
function walkButton(){setButton($('walk'),walking?'pause':'walk',walking?'停下脚步':'让城堡行走');$('walk').classList.toggle('active',walking);$('walk').title=walking?'停下脚步':'让城堡行走'}
function motion(){if(state.fly){flying(false);return}walking=!walking;walkButton();msg(walking?'城堡出发了':'在这里歇一会儿',1450)}
function flying(bool){state.end=true;state.fly=bool;walking=false;save();update();msg(bool?'卡西法回来了，向云端出发！':'城堡回到了草地上。');home()}
function update(){
 $('progress').innerHTML=chapters.map((c,i)=>icon(i<state.ids.length?'star':'clear')).join('')+'<span>'+state.ids.length+' / 6</span>'
 $('book').setAttribute('aria-label','探索手记，已收集 '+state.ids.length+' 颗星光')
 hotspots.forEach((o,i)=>{let done=state.ids.includes(i);o.classList.toggle('done',done);o.querySelector('span').innerHTML=icon(i===2?'out':done?'check':'star')})
 $('where').textContent=lands[state.land];$('portal').setAttribute('aria-label','四色门，当前在'+lands[state.land])
 $('portal').querySelector('.dial').style.setProperty('--angle',[-24,45,-45,135,225][state.land]+'deg')
 setButton($('dark'),state.land===3?'sun':'moon',state.land===3?'回到白天':'进入星夜')
 walkButton();if(state.fly){setButton($('walk'),'flight','回到地面');$('walk').classList.add('active');$('walk').title='落地'}
 post?.update()
}
function travel(id){
 if(id!==state.land){if(state.land!==3)previous=state.land;prior=state.land;state.land=id;changing=0;save();update()}
 if(modal.hidden)msg(lands[id],1600)
}
function look(id){
 speed=0;lookId=id;if(id===4)clock=0
 if(id>=0){y=yaw+wrap(chapters[id].angle-yaw);p=id===5?.23:.09;zz=small()?1.56:1.73;xx=yy=0}
 else home()
}
const ui=stories({quest:()=>post?.quest(),busy:()=>post?.blocking(),book:()=>post.journal(),more:i=>post.more(i),lock:i=>post?.lock(i),gear(i,d){if(i===3)wheelImpulse+=.96;else if(i===4)clock=d==='reset'?0:clock+d*PI/6},get:()=>state,travel,fly:flying,look,record(i){if(!state.ids.includes(i)){state.ids.push(i);post?.sound('win');save();update();confetti(W*.5,H*.42,52)}},reset(){state={ids:[],land:0,end:false,fly:false};walking=false;previous=0;save();home();update();msg('新的一页已经翻开。')}})
button($('tray'),'dark','moon','进入星夜',()=>travel(state.land===3?previous:3))
button($('tray'),'music','quiet','播放音乐',toggleAudio)
button($('tray'),'photo','camera','拍明信片',()=>{if(castle)snap=true})
button($('tray'),'help','help','旅行菜单',()=>post.menu())
button($('tools'),'zoomIn','plus','放大',()=>direction(1.26))
button($('tools'),'zoomOut','minus','缩小',()=>direction(1/1.26))
button($('tools'),'home','home','复位视角',home)
$('book').onclick=ui.book;$('portal').onclick=ui.door;$('walk').onclick=motion
for(let i=0;i<chapters.length;i++){
 const el=document.createElement('button');el.className='spot';el.style.setProperty('--wait',(-i*.6)+'s');el.setAttribute('aria-label','探索'+chapters[i].label);el.innerHTML='<span class="jewel"></span><b>'+chapters[i].label+'</b>';el.onclick=()=>i===2?house.go(0):ui.play(i);if(i===2){el.classList.add('doorSpot');el.setAttribute('aria-label','从四色门进入城堡');el.querySelector('b').textContent='走进城堡'};hot.append(el);hotspots.push(el)
}
post=adventure({
 get:()=>state,save,travel,home,ui,house,msg,toggleAudio,sky:n=>picture[n?3:1],
 load(key,value){storageKey=key;state=value;prior=state.land;previous=state.land===3?0:state.land;night=+(state.land===3);fly=+state.fly;walk=0;walking=false;changing=1;home();update()},
 stroll(){walking=true;walkButton()},ending(type){state.end=true;walking=false;state.fly=type!=='light';state.home.aurora=state.record.includes('stars');travel(type==='light'?1:type==='stars'?3:4);update();save();home();confetti(W*.48,H*.35,56)},
 clear(){touch.clear();speed=0;house.cancel()},celebrate(){confetti(W*.5,H*.4,56)}
})
update()
game.classList.add('loading')
function resize(){
 W=game.clientWidth;H=game.clientHeight
 const dpr=window.devicePixelRatio||1;pixel=min(2,dpr,Math.sqrt(2800000/W/H))
 let ratio=gl?pixel:min(1.5,dpr,Math.sqrt(1450000/W/H))
 aw=Math.round(W*ratio);ah=Math.round(H*ratio)
 if(gl)gl.setSize(aw,ah,false);else {world.width=aw;world.height=ah}
 for(let can of [land,fx]){can.width=Math.round(W*pixel);can.height=Math.round(H*pixel);can.getContext('2d').setTransform(pixel,0,0,pixel,0,0)}
 cam.aspect=W/H;cam.updateProjectionMatrix()
 let mobile=matchMedia('(pointer:coarse)').matches||W<760
 $('guide').innerHTML='<span>'+icon('hand')+'拖动旋转</span><i></i><span>'+icon(mobile?'pinch':'mouse')+(mobile?'双指缩放':'滚轮缩放')+'</span><i></i><span>'+icon('star')+'点击星光探索</span>'
}
const picture=['alpine.webp',...Array.from({length:4},(_,i)=>'realm'+i+'.webp')].map(x=>{let img=new Image();img.src=x;return img})
const surface=new Image();surface.src='surfaces.webp'
const pipes=[[2.258,8.502,-1.234],[3.14,6.956,-.614],[2.726,7.147,.418],[-2.402,7.397,-.972]]
let randSeed=85493
function rand(){return (randSeed=1664525*randSeed+1013904223>>>0)/4294967296}
const pollen=Array.from({length:73},(_,i)=>[rand(),rand(),rand(),rand()])
const puffs=Array.from({length:7},()=>{
 let c=document.createElement('canvas');c.width=c.height=180;let ctx=c.getContext('2d')
 for(let j=0;j<82;j++){
 const a=rand()*full,b=rand()**.5*44,x=89+cos(a)*b,z=93+sin(a)*b,r=11+rand()*33
 let gg=ctx.createRadialGradient(x,z,.1,x,z,r);gg.addColorStop(0,z>106?'#ded1c591':'#fffcf588');gg.addColorStop(.49,z>106?'#efebdc50':'#fffff55d');gg.addColorStop(.86,'#fff7dc28');gg.addColorStop(1,'#fffbe800')
 ctx.fillStyle=gg;ctx.fillRect(x-r,z-r,r*2,r*2)
 }return c
})
const drop=document.createElement('canvas');drop.width=drop.height=384
const db=drop.getContext('2d'),gradient=db.createRadialGradient(192,192,12,192,192,192)
gradient.addColorStop(0,'#1f2019de');gradient.addColorStop(.45,'#222819b8');gradient.addColorStop(.7,'#31371962');gradient.addColorStop(1,'#25310d00');db.fillStyle=gradient;db.fillRect(0,0,384,384)
function project(q,body=true){if(body)q.applyMatrix4(castle.body.matrixWorld);q.project(cam);return [(q.x*.5+.5)*W,(.5-.5*q.y)*H]}
function shadow(x,y,rx,ry,o){
 back.globalAlpha=o;back.drawImage(drop,x-rx,y-ry,rx*2,ry*2);back.globalAlpha=1
}
function paintWorld(k,opacity){
 const image=picture[k];if(!image.naturalWidth)return
 const ar=image.naturalWidth/image.naturalHeight,vertical= Math.max(0,1.2-W/H)
 const dz=clamp(zoom-1,0,1.5),pull=clamp((pitch-.142)*.38,-.043,.38)
 const bodyFoot=project(v(0,0,0),false)[1]/H
 const offset=Math.min(0,bodyFoot-.84)
 const h=H*(1.036+dz*.15+Math.max(0,pull)*1.6-1.2*offset)
 const w=max(h*ar,W*1.045)
 const off=(W-w)*.5+sin(yaw-.33)*(W-w)*.255+sin(time*.367)*(w-W)*.085*walk
 const top=clamp(H*(.825-pull*.26+offset*.82+vertical*.006)-h*.821,H-h,0)
 back.globalAlpha=opacity;back.drawImage(image,off,top,w,h);back.globalAlpha=1
}
let imprint
let matte,scan
function environment(img,size){
 if(!img.naturalWidth)return
 const c=document.createElement('canvas');c.width=c.height=size
 let ctx=c.getContext('2d');ctx.drawImage(img,0,0,size,size)
 return ctx.getImageData(0,0,size,size).data
}
function cast(){
 // Reduced-resolution projective texture cache for machines with no WebGL.
 if(!scan&&surface.naturalWidth)scan=environment(surface,512)
 if(!matte||matte.land!==state.land)matte={land:state.land,env:environment(picture[state.land],128)}
 if(!matte.env)matte.env=environment(picture[state.land],128)
 castle.scene.userData.matte=matte.env
 castle.scene.userData.scan=scan

 // Fallback only. Project a silhouette of the same hull into the field.
 if(!imprint){
  let a=castle.shell.geometry,p=a.attributes.position.array,idx=a.index.array
  let c=document.createElement('canvas');c.width=c.height=512;let cx=c.getContext('2d')
  const x=new Float32Array(p.length/3),z=new Float32Array(x.length)
  for(let i=0;i<x.length;i++){let j=i*3;x[i]=(p[j]+p[j+1]*.875+4)*32;z[i]=(p[j+2]-p[j+1]*.5+9)*32}
  cx.fillStyle='#11243c'
  for(let i=0;i<idx.length;i+=3){
   let a=idx[i],b=idx[i+1],d=idx[i+2]
   if((x[b]-x[a])*(z[d]-z[a])-(z[b]-z[a])*(x[d]-x[a])<.92)continue
   cx.beginPath();cx.moveTo(x[a],z[a]);cx.lineTo(x[b],z[b]);cx.lineTo(x[d],z[d]);cx.fill()
  }
  imprint=document.createElement('canvas');imprint.width=imprint.height=512
  const g=imprint.getContext('2d');g.filter='blur(3px)';g.drawImage(c,0,0)
 }
 let r=H*1.93/dist,th=Math.sin(pitch+Math.atan2(aim.y,dist))
 const [x,y]=project(v(0,0,0),false)
 back.save();back.translate(x,y);back.scale(r,r*th);back.rotate(yaw)
 back.globalAlpha=.51*(1-.74*fly)*(1-.39*night);back.drawImage(imprint,-4,-9,16,16);back.restore()
}
function skyline(){
 back.clearRect(0,0,W,H)
 back.fillStyle='#9ec6db';back.fillRect(0,0,W,H)
 if(changing<1)paintWorld(prior,1)
 paintWorld(state.land,changing);landscape(back,W,H,time,night,state.land,walk,fly,state.home?.aurora,false,0)
 if(night<1){
 back.save();back.globalAlpha=(1-night)*.72;back.strokeStyle='#375972';back.lineCap='round'
 for(let i=0;i<7;i++){let x=W*(.723+.29*sin(time*.055+.3)+i*.024),a=sin(time*3+i*2)*.24,h=H*(.335+.02*sin(time*.22+i*.24)-i*.012),r=(.006+.002*cos(i))*min(W,H*1.6);back.lineWidth=max(.9,r*.187);back.beginPath();back.moveTo(x-r,h-r*.2+r*a);back.quadraticCurveTo(x-.32*r,h-.32*r,x,h+r*.2);back.quadraticCurveTo(x+.22*r,h-.38*r,x+r,h-r*.3-r*a);back.stroke()}
 back.restore()
 }
 if(fly>.01){back.globalAlpha=.77*fly;for(let i=0;i<15;i++){let n=pollen[i],s=(.14+n[2]*.27)*W;back.drawImage(puffs[i%7],((n[0]+time*.026)%1)*W*1.46-.47*W,H*.62+n[1]*H*.28,s,s*.58)}back.globalAlpha=1}
 let [x0,y0]=project(v(.35,0,-.15),false);let r=H*1.93/dist;let scale=max(0,1-3*max(.001,.145-pitch))
 if(!gl)cast()
 shadow(x0,y0-2,r*3.96,r*(.53+sin(pitch)*2.16),(.68-fly*.58)*scale)
 for(let n of [-1,1])for(let k of [-1,1]){let [a,b]=project(v(n*1.95,.008,k*1.44),false);shadow(a,b,r*1.11,r*(.17+sin(pitch)*.45),.86*(1-fly))}
}
function mist(ctx){
 let scale=H*1.93/dist
 for(let i=0;i<pipes.length;i++){
 const [x,y]=project(v(...pipes[i]))
 let power=i===0?.93:i===3?.59:.48
 for(let j=23;j>=0;j--){
  let life=(time*(.28+i*.015)+j/24+i*.23)%1
  let t=time-life*3.1,d=scale*power,xx=x+d*(life*(1.65+1.82*life)+sin(t*3+i)*life*.424),yy=y-d*(life*2.64-.61*life*life+sin(t*5)*life*.21)
  let rad=d*(.186+life*1.28)
  ctx.globalAlpha=clamp((1-life)**1.53*(.44+i*.025)*(1-night*.6),0,1)
  ctx.drawImage(puffs[(j*13+i)%7],xx-rad,yy-rad,rad*2,rad*2)
 }
 }
 ctx.globalAlpha=1
}
function confetti(x,y,n){
 for(let i=0;i<n;i++){let a=full*rand(),r=(rand()+.184)*190;burst.push({x,y,dx:cos(a)*r,dy:sin(a)*r-77,life:0,glow:rand()*7+4})}
}
function sparkle(x,y,r,opacity){
 front.globalAlpha=opacity;front.fillStyle='#fff7b7';front.beginPath();front.moveTo(x,y-r);front.quadraticCurveTo(x+r*.1,y-r*.1,x+r*.78,y);front.quadraticCurveTo(x+r*.1,y+r*.1,x,y+r);front.quadraticCurveTo(x-r*.1,y+r*.1,x-r*.78,y);front.quadraticCurveTo(x-r*.1,y-r*.1,x,y-r);front.fill()
}
function breeze(dt){
 front.clearRect(0,0,W,H)
 front.save()
 let i=0
 for(let [x0,y0,s,f] of pollen){
 let a=(x0+time*(s+.4)*.018)%1,b=(y0+sin(time*.41+f*21)*.059+1)%1,x=a*W,z=b*H,r=1+s*2.5
 if(i<38&&s>.48&&night<.7){front.save();front.translate(x,z);front.rotate(time*(f*1.87+1)+i);front.fillStyle=i%5===0?'#f5ab84':'#fff8c9';front.globalAlpha=.25+.55*f;front.beginPath();front.ellipse(0,0,r*.48,r*(1.05+.57*sin(i+time*2)),0,0,full);front.fill();front.restore()}
 else if(night>.24||b>.6)sparkle(x,z,r*(1+night*.83),(.46+.42*sin(time*1.736+i))*(.62+.38*night))
 i++
 }
 if(night<.97&&state.land!==1){
  const f=1-night,x=W*(.054+.021*sin(time*.17)),y=-.21*H
  front.save();front.globalCompositeOperation='screen'
  for(let j=0;j<4;j++){
   let angle=.65+j*.118+.014*cos(time*.12+j),r=H*(.012+.011*j)
   front.save();front.translate(x,y);front.rotate(-angle)
   let g=front.createLinearGradient(0,0,0,H*1.14)
   g.addColorStop(0,'#fff7d100');g.addColorStop(.25,'#fff3c6');g.addColorStop(1,'#fff4d400')
   front.fillStyle=g;front.globalAlpha=(.026+.008*sin(time*.386+j))*f
   for(let b=1;b<=4;b++){front.beginPath();front.moveTo(0,0);front.lineTo(-r*b,H*1.14);front.lineTo(r*b,H*1.14);front.fill()}
   front.restore()
  }
  front.restore()
 }
 if(night>=0){
 for(let a of [[.035,5.695,1.54],[.783,4.837,2.17],[.09,4.794,2.307],[-1.86,4.916,1.41],[.307,6.313,.831],[1.743,3.578,1.983],[-.516,4.914,-2.02]]){
 if(a[2]*cos(yaw)+a[0]*sin(yaw)<.4)continue
 const [x,z]=project(v(...a)),r=H*.94/dist
 let g=front.createRadialGradient(x,z,0,x,z,r);g.addColorStop(0,'#ffc53e9c');g.addColorStop(.46,'#ffab251f');g.addColorStop(1,'#ffb63600')
 front.globalAlpha=.77*night+.18;front.fillStyle=g;front.fillRect(x-r,z-r,r*2,r*2)
 }
 }
 front.restore();glitter(dt)
}
function glitter(dt){
 front.save()
 for(let item of burst){item.life+=dt;item.x+=item.dx*dt;item.y+=item.dy*dt;item.dy+=77*dt;item.dx*=1-dt*.58;sparkle(item.x,item.y,item.glow,clamp(1-item.life/2.1,0,1))}
 burst=burst.filter(it=>it.life<2.1)
 front.restore()
}
function hotspotsAt(){
 const mapped=[]
 for(let i=0;i<hotspots.length;i++){
 let c=chapters[i],el=hotspots[i],angle=abs(wrap(yaw-c.angle)),pt=project(v(...c.point))
 let show=angle<([1.12,1.34,1.219,.965,1.323,1.148][i]+max(0,pitch-.5)*.45)
 if(i===1){pt[0]-=10;pt[1]+=6}
 if(i===3){pt[0]+=13;pt[1]-=7}
 if(i===4){pt[1]-=12}
 if(pt[0]<20||pt[0]>W-20||pt[1]<27||pt[1]>H-30)show=false
 if(show&&mapped.some(a=>Math.hypot(pt[0]-a[0],pt[1]-a[1])<45))show=false
 if(show)mapped.push(pt)
 el.style.transform='translate3d('+pt[0].toFixed(1)+'px,'+pt[1].toFixed(1)+'px,0) translate(-50%,-50%)'
 el.hidden=!show
 }
}
let shipCenter=[0,0],shipRadius=0
function tick(dt){
 let smooth=1-Math.exp(-dt*7.4),move=1-Math.exp(-dt*10)
 if(!touch.size){y+=speed*dt;speed*=Math.exp(-dt*4.8)}
 yaw=mix(yaw,y,move);pitch=mix(pitch,p,move);zoom=mix(zoom,zz,smooth);panX=mix(panX,xx,move);panY=mix(panY,yy,move)
 walk=mix(walk,+walking,1-Math.exp(-dt*3));fly=mix(fly,+state.fly,1-Math.exp(-dt*1.64))
 night=mix(night,+(state.land===3),dt*4.91);changing=min(1,changing+dt*1.65)
 let t=time;phase+=dt*(.128+walk*3.5)
 castle.step(phase,walk+.13*fly);castle.gust(t)
 castle.robot.position.y=fly*(1.314+.22*sin(time*1.61));castle.body.position.y=.014*sin(t*1.51)+walk*.071*sin(phase*2)
 castle.body.rotation.z=walk*.025*sin(phase)+fly*.038*sin(t*1.75)
 castle.body.rotation.x=walk*.018*cos(phase)
 castle.lighting(night);spin+=dt*(.41+walk*1.43+fly*2.1+wheelImpulse);wheelImpulse*=1-2.4*dt;castle.rotor.rotation.z=-spin;castle.hour.rotation.z=mix(castle.hour.rotation.z,clock,move)
 let intro=post?.title();let aspect=W/H,extent=max(12.02,8.74/aspect)+.77*fly
 if(H<540&&W>H)extent=max(11.18,8.74/aspect)
 if(intro){extent=max(11.98,9.24/aspect);yaw=.35+.145*sin(time*.31)}dist=extent/(.5172*zoom)
 const pt=lookId>=0?chapters[lookId].point:[0,4.20+max(0,.945-aspect)*1.62,0]
 let forward=v(sin(yaw)*cos(pitch),sin(pitch),cos(yaw)*cos(pitch))
 let to=v(...pt);to.y+=fly*(lookId<0?1.027:1.29)
 aim.lerp(to,smooth);cam.position.copy(aim).addScaledVector(forward,dist);cam.lookAt(aim)
 focus=mix(focus,+(lookId>=0),smooth)
 const baseX=portraitPanel()?0:max(.117,min(.26,235/W)),baseY=portraitPanel()?.281:0
 if(intro){let narrow=W<720||W/H<1.04;cam.setViewOffset(W,H,narrow?0:-W*.197,narrow?H*.017:0,W,H)}else cam.setViewOffset(W,H,(baseX*focus+panX)*W,(baseY*focus+panY)*H,W,H)
 cam.updateMatrixWorld()
 let ax=small()?.171:.171,ay=small()?.215:.328
 ax+=.036*sin(t*.128);ay+=sin(t*.22)*.017
 const ship=castle.ship,sd=dist*1.87
 if(intro){ax=small()?.162:.462;ay=small()?.27:.194}
 ship.visible=focus<.6&&zoom<1.48
 let spos=v(ax*2-1,1-ay*2,.5).unproject(cam).sub(cam.position).normalize()
 ship.position.copy(cam.position).addScaledVector(spos,sd);ship.quaternion.copy(cam.quaternion);ship.rotateY(.28+.19*sin(t*.29));ship.rotateZ(-.046+sin(t*.5)*.04)
 let len=min(W*.128,H*.243)*(small()?1.39:1)
 ship.scale.setScalar((sd*.517*len/H)/4);shipCenter=[ax*W,ay*H];shipRadius=len*.55
 castle.scene.updateMatrixWorld(true)
}
function makeCard(){
 let c=document.createElement('canvas');let d=min(pixel,2800/W,2900/H);c.width=W*d;c.height=H*d;let ct=c.getContext('2d');ct.scale(d,d)
 for(let obj of [land,world,fx])ct.drawImage(obj,0,0,W,H)
 const clean=c.toDataURL('image/png')
 ct.strokeStyle='#fff4da';ct.lineWidth=14;ct.strokeRect(0,0,W,H)
 ct.fillStyle='#fff9df';ct.shadowBlur=6;ct.shadowColor='#2b2a21aa';ct.textAlign='center'
 ct.font=clamp(W*.04,24,54)+'px Brush,serif';ct.fillText('哈尔的移动城堡',W/2,H*.921)
 ct.font=clamp(W*.016,14,22)+'px Georgia,serif';ct.fillText('✦　'+(house.active()?$('roomName').textContent:lands[state.land])+'　✦',W/2,H*.962)
 ui.photo(c.toDataURL('image/png'),house.active()?$('roomName').textContent:null,clean)
}
function frame(ms){
 if(document.hidden||post?.suspended()){last=ms;requestAnimationFrame(frame);return}
 let gap=ms-last
 if(!snap&&gap<(gl?1000/(reduced&&!touch.size?24:60)-.6:1000/19-1)){requestAnimationFrame(frame);return}
 let dt=min(.125,gap/1000);last=ms;time+=dt*(reduced?.4:1)
 if(house.active()){
  let {scene,cam:camera}=house.step(dt,W,H),id=house.id
  back.fillStyle=id===1?'#252345':'#add5e4';back.fillRect(0,0,W,H)
  let img=picture[id===2?4:state.land],h=H*1.45,w=max(2.1*W,h*1.67)
  if(img.naturalWidth)back.drawImage(img,(W-w)*.5-.45*(w-W)*sin(house.az),(H-h)*.58+house.el*H*.478,w,h)
  if(gl)gl.render(scene,camera)
  else cpu.putImageData(new ImageData(software(T,scene,camera,aw,ah,0),aw,ah),0,0)
  front.clearRect(0,0,W,H);house.after(front,W,H);glitter(dt)
  if(snap){snap=false;makeCard()}
  requestAnimationFrame(frame);return
 }
 tick(dt);skyline();mist(back)
 sunpass?.(time,night,walk,fly,state.land,snap);herbs?.(time,night,walk,fly,zoom,state.land,pitch)
 if(gl)gl.render(castle.scene,cam)
 else cpu.putImageData(new ImageData(software(T,castle.scene,cam,aw,ah,night),aw,ah),0,0)
 breeze(dt);landscape(front,W,H,time,night,state.land,walk,fly,false,true,zoom);hotspotsAt()
 if(initial){initial=false;post.ready();setTimeout(()=>house.preload().catch(()=>{}),1100);game.classList.remove('loading');$('splash').hidden=true;$('sky').hidden=true}
 if(snap){snap=false;makeCard()}
 requestAnimationFrame(frame)
}
function pan(dx,dy){let lim=max(.02,(zz-1)*.42);xx=clamp(xx-dx/W,-lim,lim);yy=clamp(yy-dy/H,-lim,lim)}
function touchDistance(){let [a,b]=touch.values();return Math.hypot(a.x-b.x,a.y-b.y)}
function touchCenter(){let [a,b]=touch.values();return [(a.x+b.x)/2,(a.y+b.y)/2]}
world.oncontextmenu=e=>e.preventDefault()
world.addEventListener('pointerdown',e=>{
 if(house.active()||post?.blocking())return;world.setPointerCapture(e.pointerId)
 touch.set(e.pointerId,{x:e.clientX,y:e.clientY,t:e.timeStamp});speed=0
 if(touch.size===1){drag=0}else{pinch=touchDistance();center=touchCenter();drag=30}
})
world.addEventListener('pointermove',e=>{
 let a=touch.get(e.pointerId);if(!a)return
 let dx=e.clientX-a.x,dy=e.clientY-a.y,tm=max(8,e.timeStamp-a.t)
 touch.set(e.pointerId,{x:e.clientX,y:e.clientY,t:e.timeStamp});drag+=Math.hypot(dx,dy)
 if(touch.size===1){
  if(e.buttons===2||e.shiftKey)pan(dx,dy)
  else {let turn=-dx*5.1/min(W,H*1.45);y+=turn;p=clamp(p+dy*3.0/H,-.026,1.235);speed=clamp(turn*590/tm,-2.95,2.95)}
 }else if(touch.size===2){
  let pc=touchCenter(),r=touchDistance();direction(max(.5,min(2,r/max(1,pinch))));pan(pc[0]-center[0],pc[1]-center[1]);pinch=r;center=pc
 }
})
for(let name of ['pointerup','pointercancel','lostpointercapture'])world.addEventListener(name,e=>{
 if(!touch.has(e.pointerId))return
 let a=touch.get(e.pointerId);if(e.timeStamp-a.t>90||reduced)speed=0
 touch.delete(e.pointerId)
 if(drag<8&&name==='pointerup'&&castle?.ship.visible&&Math.hypot(e.clientX-shipCenter[0],(e.clientY-shipCenter[1])*1.44)<shipRadius+7){
 if(post?.air())return;confetti(e.clientX,e.clientY,33);msg(['飞艇邮差 · 城堡背面有一只会倒走的钟。','飞艇邮差 · 试着转动右下角的四色门。','飞艇邮差 · 星光集齐后，记得再翻开手记。','飞艇邮差 · 这片花田的风，正好适合飞行。'][min(3,Math.floor(state.ids.length/2))],3400)
 }
})
world.addEventListener('wheel',e=>{e.preventDefault();if(house.active()||post?.blocking())return;direction(Math.exp(-clamp(e.deltaY*(e.deltaMode?24:1),-140,140)*.0016))},{passive:false})
document.addEventListener('keydown',e=>{
 if(e.defaultPrevented||post?.blocking()||house.active()||!modal.hidden||e.metaKey||e.ctrlKey||e.altKey)return
 const shortcuts={ArrowLeft:()=>y-=.27,ArrowRight:()=>y+=.27,ArrowUp:()=>p=clamp(p+.14,-.026,1.235),ArrowDown:()=>p=clamp(p-.14,-.026,1.235),'-':()=>direction(.8),'=':()=>direction(1.25),'+':()=>direction(1.25),'0':home,b:ui.book,m:toggleAudio,'?':ui.help}
 const fn=shortcuts[e.key];if(fn&&typeof fn==='function'){fn();e.preventDefault()}
})
async function start(){
 const req=readData('island.dat')
 let ctx=null
 try{let opts={alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'};ctx=world.getContext('webgl2',opts)||world.getContext('webgl',opts);if(ctx){gl=new T.WebGLRenderer({canvas:world,context:ctx,...opts});gl.setClearColor(0x000000,0);gl.outputColorSpace=T.SRGBColorSpace}}catch{}
 if(!gl){cpu=world.getContext('2d');software=(await import('./soft.js')).raster}
 resize();window.addEventListener('resize',resize)
 const data=await req
 castle=build(data)
 await Promise.all([picture[0],surface].map(img=>img.decode?.().catch(()=>{})))
 if(gl){sunpass=daylight(T,gl,castle,picture,surface);herbs=meadow(T,castle.scene)}
 requestAnimationFrame(frame)
}
start().catch(e=>{console.error(e);let box=$('splash');box.style.pointerEvents='auto';box.innerHTML='<button>城堡还没到，点此重试</button>';box.querySelector('button').onclick=()=>location.reload()})
