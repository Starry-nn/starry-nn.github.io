// Two postal routes for the Sunpost. The player steers in altitude.
export function voyage(host,win,close,variant=0,scenery){
 const moon=variant===1, goal=moon?5:3, cargo=moon?'流星':'信件', title=moon?'星河夜航':'黄昏邮路';
 const frame=document.createElement('div');frame.style.cssText='position:absolute;inset:0;overflow:hidden';host.appendChild(frame);
 frame.innerHTML=`<style>
 .postFlight{position:absolute;inset:0;isolation:isolate;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;background:#32405f;color:#ffedc9;font:600 15px/1.45 system-ui,sans-serif;--space:clamp(11px,2.5vw,30px);--ink:#382435}
 .postFlight canvas{pointer-events:auto;display:block;width:100%;height:100%;cursor:crosshair}
 .postFlight .postHUD{display:flex;align-items:center;position:absolute;inset:max(var(--space),env(safe-area-inset-top)) var(--space) auto;gap:8px;pointer-events:none}
 .postFlight .postProgress,.postFlight button,.postFlight .postHint{border:1px solid #f6d59c9c;background:#2b223aca;box-shadow:0 3px 9px #2b17302b,inset 0 0 0 3px #ffc87311;border-radius:24px;color:inherit}
 .postFlight .postProgress{padding:9px 16px;display:flex;align-items:center;gap:12px;white-space:nowrap}
 .postFlight .postProgress b{letter-spacing:1px;color:#fff5db;font:700 17px Georgia,serif}
 .postFlight .postProgress span{border-left:1px solid #fff0bd55;padding-left:11px;color:#ffda86}
 .postFlight .postProgress i{font:19px Georgia;color:#ff9481;letter-spacing:2px}
 .postFlight button{cursor:pointer;pointer-events:auto;min-width:43px;height:43px;padding:0 12px;font:inherit;display:grid;place-items:center}
 .postFlight button:hover,.postFlight button:focus-visible{color:#fff8e8;background:#805349;outline:1px solid #ffedb8}
 .postFlight .postLeave{margin-left:auto}
 .postFlight .postHint{position:absolute;bottom:max(var(--space),env(safe-area-inset-bottom));left:50%;transform:translate(-50%,0);padding:10px 19px;text-align:center;max-width:calc(100% - 62px);width:max-content;pointer-events:none;transition:opacity .45s;font-size:14px;line-height:1.65}
 .postFlight .postStop{position:absolute;inset:0;display:grid;place-items:center;background:#22183066;backdrop-filter:blur(4px)}
 .postFlight .postStop[hidden]{display:none}
 .postFlight .postPanel{text-align:center;padding:27px 26px;border-radius:18px;border:1px solid #f2ce8d;background:#392940f5;box-shadow:0 12px 40px #180a224a}
 .postFlight h2{font:700 26px Georgia,serif;margin:0 0 10px}
 .postFlight .postButtons{margin-top:18px;display:flex;justify-content:center;gap:12px}
 .postFlight .postButtons button:first-child{background:#ffda8b;color:#3c2634;padding:0 22px}
 @media(max-width:470px){.postFlight .postProgress{gap:8px;font-size:14px;padding:9px 11px}.postFlight .postProgress b{font-size:15px}.postFlight .postProgress i{font-size:16px;letter-spacing:1px}.postFlight .postHint{font-size:14px;padding:8px 14px}}
 </style>
 <canvas aria-label="${title}，上下移动飞艇收集${cargo}，避开雷云"></canvas>
 <div class="postHUD"><div class="postProgress"><b>${title}</b><span></span><i></i></div>
 <button type="button" class="postLeave" aria-label="离开航程">退出</button></div>
 <div class="postHint"></div>
 <div class="postStop" hidden><div class="postPanel"><h2>飞艇需要修补</h2><div></div>
 <div class="postButtons"><button type="button">重新起航</button><button type="button">返回</button></div></div></div>`;
 frame.className='postFlight';
 const $=q=>frame.querySelector(q),canvas=$('canvas'),ctx=canvas.getContext('2d'),hint=$('.postHint'),stop=$('.postStop');
 const {sin,cos,PI,max,min,abs}=Math,tau=2*PI,clamp=(x,l,h)=>max(l,min(h,x));
 const listen=[],on=(el,name,fn,opts)=>{el.addEventListener(name,fn,opts);listen.push(()=>el.removeEventListener(name,fn,opts))};
 let W,H,S,A,B,P,D,sky,old=0,clock=0,elapsed=0,y=.49,aim=.49,v=0,life=3,score=0,items=[],dust=[],hit=0,end=0,stage='go',raf,pressed=new Set(),pointer=null,dead=false,announce=0;
 const C=(c,x,y,r,b=r,color)=>{c.beginPath();c.ellipse(x,y,r,b,0,0,tau);c.fillStyle=color;c.fill()};
 const oval=(...args)=>C(ctx,...args);
 function path(color,points,stroke=0){
  ctx.beginPath();ctx.moveTo(...points[0]);
  for(let j=1;j<points.length;j++)ctx.lineTo(...points[j]);
  if(stroke){ctx.strokeStyle=color;ctx.lineWidth=stroke;ctx.stroke()}else{ctx.closePath();ctx.fillStyle=color;ctx.fill()}
 }
 function line(c,w,...points){path(c,points,w)}
 function glow(x,y,r,color,c=ctx){
  const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');C(c,x,y,r,r,g);
 }
 function star(x,y,r,color,n=4){
  let p=[];for(let i=0;i<2*n;i++){let a=PI*i/n-PI/2,b=i%2?r*.39:r;p.push([x+b*cos(a),y+b*sin(a)])}
  path(color,p)
 }
 function at(x,y,scale,angle,fn){ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);ctx.rotate(angle);fn();ctx.restore()}
 function rect(color,x,y,w,h){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
 function resize(){
  W=max(1,frame.clientWidth);H=max(1,frame.clientHeight);const d=min(devicePixelRatio||1,2);
  canvas.width=W*d;canvas.height=H*d;ctx.setTransform(d,0,0,d,0,0);ctx.lineJoin=ctx.lineCap='round';
  S=max(.51,min(W/538,H/407,1.65));P=max(.206*W,68*S);A=min(94,H*.233)+32*S;B=H-min(88,H*.178)-27*S;D=max(1,B-A);
  sky=document.createElement('canvas');sky.width=canvas.width;sky.height=canvas.height;
  const c=sky.getContext('2d');c.scale(d,d);let g=c.createLinearGradient(0,0,0,H);
  const colors=moon?['#151333','#273468','#4166a8','#70bbb9','#bdcbd8','#425e93','#16284c']:['#435d92','#9981ad','#e69a91','#ffc077','#ffe09c','#c57770','#51567f'];
  [0,.24,.46,.64,.728,.76,1].forEach((t,i)=>g.addColorStop(t,colors[i]));c.fillStyle=g;c.fillRect(0,0,W,H);
  let seed=374,r=()=>((seed=48271*seed%2147483647)/2147483647);
  const painted=!!scenery?.naturalWidth;
  const sun=W*(painted&&!moon?.223:.766),sy=H*(moon?.292:.538),sr=H*(moon?.067:.101);
  if(painted){
   let sh=H*1.165,sw=Math.max(W,sh*scenery.naturalWidth/scenery.naturalHeight);
   c.globalAlpha=moon?.95:.91;
   c.drawImage(scenery,(W-sw)*(moon?.925:.185),-.026*H,sw,sh);
   c.globalAlpha=1;
   let veil=c.createLinearGradient(0,0,0,H);
   [0,.53,.67,.775,1].forEach((t,i)=>veil.addColorStop(t,(moon?['#39154823','#3e63a222','#48629385','#45578f','#14254d']:['#65576e25','#ffc99329','#ffce8990','#c57770','#4d4b75'])[i]));
   c.fillStyle=veil;c.fillRect(0,0,W,H);
  }
  for(let j=0;j<(moon?390:48);j++){let x=r()*W,z=r()*H*.638;C(c,x,z,r()*1.46,.83,r()>.55?'#fff6cfb8':'#ffffff57')}
  if(!painted){glow(sun,sy,sr*4,moon?'#95d4fa84':'#ffe790bd',c);glow(sun,sy,sr*1.6,moon?'#fafdeba0':'#fff1aaeb',c);
  C(c,sun,sy,sr,sr,moon?'#fff7d6':'#fff6c6');
  if(moon)for(let j=0;j<16;j++){let a=r()*tau,h=r()*.795;C(c,sun+sr*h*cos(a),sy+sr*h*sin(a),sr*r()*.21,sr*r()*.16,'#d9bd9e42')}
  }
  for(let j=0;j<(painted?38:290);j++){
   const x=r()*W,z=H*(.104+.575*r()),w=(.01+.112*r())*W;
   C(c,x,z,w,r()*1.92,moon?'#a5deff13':'#fff2cb31');
  }
  for(let j=0;j<730;j++){
   let t=r(),x=r()*W,z=(.736+.266*t)*H;
   if(j%3===0)x=sun+(r()-.5)*(.036+.25*t)*W;
   C(c,x,z,1+r()*W*.028,.375+1.24*t,abs(x-sun)<(.037+.082*t)*W?'#ffefb5b0':'#d4e8ff34')
  }
 }
 function cloud(x,y,s,storm=false){
  let dark=storm?'#413451':moon?'#434e81':'#db8990',mid=storm?'#5e547b':moon?'#6578a5':'#f8ad96',top=storm?'#8b7fa3':moon?'#98c5d8':'#ffe3b1';
  at(x,y,s,0,()=>{
   for(let [u,v,r] of [[-37,3,14],[-24,-5,19],[-5,-12,28],[14,-6,21],[29,2,18],[42,7,10]]){
    oval(u,v-2,r,r*.82,top);oval(u,v+1,r+.4,r*.8,mid);oval(u-1,v+7,r,r*.588,dark)
   }
   oval(0,10,46,8,dark);
   if(storm){
    const flash=sin(clock*12)>.6;
    if(flash)glow(0,8,42,'#ffd87380');
    path('#392a48',[[0,-16],[13,-16],[4,1],[15,1],[-12,32],[-6,12],[-15,12]]);
    path('#ffdd65',[[1,-12],[10,-12],[0,4],[10,4],[-8,26],[-3,9],[-11,9]]);
    for(let i=0;i<7;i++){let a=(clock*61+i*7)%21;line('#cddff48a',1.6,[i*11-34,19+a],[i*11-37,25+a])}
   }
  })
 }
 function mill(x,y,s){
  at(x,y,s,0,()=>{
   path(moon?'#384775':'#986077',[[-120,6],[-83,-7],[-38,-12],[-22,-26],[29,-23],[48,-11],[86,-7],[113,4]]);
   for(let i=0;i<8;i++)oval(i*17-67,-9+cos(i)*4,16,8,moon?'#283f61':'#855872');
   path('#d59c86',[[-17,-19],[-10,-75],[10,-75],[16,-19]]);path('#8d5771',[[-17,-19],[-10,-75],[0,-75],[-3,-19]]);
   path('#583d63',[[-16,-72],[0,-94],[16,-72]]);rect('#ffdf94',2,-44,5,8);
   for(let i=0;i<4;i++)at(0,-69,1,i*PI/2+clock*.8,()=>{
    path(moon?'#4e5583':'#805477',[[0,-12],[11,-10],[11,-48],[0,-51]]);
    line('#513758',2.5,[0,0],[0,-53]);for(let j=2;j<7;j++)line('#ecaf9188',1,[1,-j*7],[11,-j*7])
   });
   oval(0,-69,4,4,'#ffbf73')
  })
 }
 function background(){
  ctx.drawImage(sky,0,0,W,H);
  if(moon)for(let i=1;i<=24;i++){
   ctx.globalAlpha=.35+.33*sin(i*23+clock*1.65);
   star((i*.618034%1)*W,((i*.7924)% .52+.08)*H,(i%3+1)*1.35,'#fff7c5')
  }
  for(let i=0;i<(W<600?6:10);i++){
   const k=.48+.37*(1+cos(4.47*i)),span=W+410*S;
   let x=(((i*.618+ .19)*span-clock*(5+k*7))%span+span)%span-205*S;
   ctx.globalAlpha=.13+.09*k;
   ctx.save();ctx.translate(x,(.12+(i*.2137)% .505)*H);ctx.scale(1.35+.52*k,.53+.15*k);
   cloud(0,0,S*k);ctx.restore()
  }
  ctx.globalAlpha=1;
  for(let n=0;n<3;n++){
   const base=H*(.737+.012*n);
   let p=[[0,base]];
   for(let i=0;i<=126;i++){
    const x=i*W/126,a=x/(123*S)+n*3+clock*(.024+.014*n);
    p.push([x,base-H*(.033+.02*cos(a*4)+.022*cos(a*2.86)+.018*sin(a*1.42)+.007*cos(a*17))])
   }
   p.push([W,base]);path((moon?['#536d9f','#46578c','#344671']:['#dc8b89','#ba7888','#935f7b'])[n],p)
  }
  for(let i=0;i<3;i++)mill(((.41*W+i*.56*W-clock*17*S)%(W*1.68)+W*1.68)%(W*1.68)-.21*W,H*(.836+i*.045),S*(1.04-i*.22));
  for(let i=0;i<(W<600?4:8);i++){
   const span=W+408*S,x=(((i*.618+.2)*span-clock*(27+i%3*12))%span+span)%span-204*S;
   ctx.globalAlpha=.83;cloud(x,H*(.991+.061*cos(i*2.23)),S*(1.5+i%3*.55))
  }
  ctx.globalAlpha=1
 }
 function dirigible(x,z){
  at(x,z,S,clamp(v*.1,-.172,.172),()=>{
   const ink='#58333b',gold='#ffd270',wine='#b63e39';
   for(let i=0;i<4;i++)line('#ffeda582',1.4,[-56,cos(i*2)*14],[-81-12*sin(i+clock*6),cos(i*2)*14+3*cos(i+clock*2)]);
   for(let s of [-1,1]){
    path(ink,[[-24,0],[-43,s*27],[-62,s*28],[-54,0]]);
    path(wine,[[-29,0],[-45,s*25],[-59,s*26],[-51,0]]);
    line(gold,2,[-37,s*12],[-56,s*21]);line(ink,1.6,[s*35,-2],[s*19,23],[s*11,4])
   }
   line(ink,1.5,[-26,-20],[-26,-41]);
   path('#dd5543',[[-26,-41],[-52,-40],[-45,-36],[-57,-33],[-26,-31]]);
   oval(1,-7,53,23,ink);
   let g=ctx.createLinearGradient(0,-29,0,16);g.addColorStop(0,'#fffbcd');g.addColorStop(.44,'#ffd581');g.addColorStop(1,'#c97548');
   oval(1,-7,51.8,21.8,g);ctx.save();ctx.clip();
   for(let s of [-1,1]){
    path('#cb4b3c',[[s*22,-29],[s*37,-7],[s*22,15],[s*57,15],[s*58,-30]]);
    path('#f4a14d',[[s*30,-29],[s*44,-7],[s*30,15],[s*35,15],[s*49,-7],[s*35,-29]]);
   }
   for(let i=-2;i<=2;i++)line('#8c502f70',.8,[-51,-6],[-18,-7+i*8],[18,-7+i*8],[53,-6]);
   oval(7,-21,24,3,'#fffdf388');ctx.restore();
   oval(4,-6,12,12,ink);oval(4,-6,10,10,'#2a6363');star(4,-6,9,gold);
   path(ink,[[-29,21],[27,21],[17,34],[-21,34]]);
   rect('#905438',-22,23,40,7);rect(gold,-29,21,56,2);
   for(let k=0;k<5;k++)rect('#ffdfa0',-17+k*7,24,4,4);
   line(ink,3,[-31,27],[-20,27]);oval(-31,27,2,2+abs(11*sin(clock*25)),gold);
   oval(53,-7,4,3,gold);if(moon)glow(51,-7,18,'#ffce699d')
  })
 }
 function pickup(x,z){
  at(x,z,S*(1.08+.076*sin(clock*5)),.098*sin(clock*3),()=>{
   glow(0,0,63,'#fff4a9f0');
   if(moon){
    path('#ffdc9f80',[[0,-5],[67,-31],[0,10]]);star(0,0,28,'#915779',5);star(0,0,25,'#ffcd57',5);star(0,0,16,'#fff9ca',5)
   }else{
    for(let s of [-1,1]){
     let b=9+8*sin(clock*7);path('#fff9dc',[[14*s,-4],[38*s,-b],[32*s,2],[19*s,7]])
    }
    rect('#834633',-22,-15,44,30);rect('#fff3cb',-20,-13,40,26);
    line('#ce9354',1.5,[-20,13],[1,-2],[20,13]);path('#ffdb91',[[-20,-13],[0,3],[20,-13]]);
    line('#c28a56',2,[-20,-13],[0,3],[20,-13]);oval(0,2,6,6,'#bb3936');star(0,2,4,'#ffda6d')
   }
   for(let i=0;i<4;i++)star(cos(clock+i*1.57)*35,sin(clock+i*1.57)*28,4,'#fff8c3')
  })
 }
 function sprite(x,z,bad=false){
  for(let i=0;i<22;i++){let a=i*2.4,s=rand()*140+33;dust.push({x,z,u:s*cos(a),v:s*sin(a),t:.55+rand()*.426,c:bad?'#f6b4ac':i%2?'#ffdf70':'#fffbe0'})}
 }
 function rand(){return Math.random()}
 function message(text,sec){hint.textContent=text;hint.style.opacity='1';announce=clock+sec}
 function stats(){$('.postProgress span').textContent=cargo+' '+score+' / '+goal;$('.postProgress i').textContent='♥'.repeat(life)+'♡'.repeat(3-life)}
 function begin(){
  stage='go';life=3;score=hit=elapsed=v=end=0;y=aim=.49;items=[];dust=[];pressed.clear();stop.hidden=true;stats();
  const moments=moon?[3,9,15,21,27]:[3,14,25];
  const heights=moon?[.49,.15,.83,.28,.68]:[.49,.172,.798];
  for(let i=0;i<30;i++){
   const t=moments[i]??(moments[goal-1]+5.2*(i-goal+1));
   const h=heights[i]??(i%2?.275:.715);
   items.push({t,h});
   if(!moon && i<2)items.push({t:t+3.7,h:i?.73:.43,bad:true},{t:t+7.55,h:i?.234:.735,bad:true});
   else items.push({t:t+2.85,h:clamp(h+(i%2?.088:-.072),.11,.89),bad:true})
  }
  message((matchMedia('(pointer: coarse)').matches?'按住屏幕上下滑动':'上下方向键或拖动飞艇')+'，收集 '+goal+' '+(moon?'颗流星':'封信件')+'，避开雷云',7);
 }
 function steer(e){aim=clamp((e.clientY-canvas.getBoundingClientRect().top-A)/D,0,1)}
 on(canvas,'pointerdown',e=>{if(stage!=='go')return;pointer=e.pointerId;canvas.setPointerCapture(pointer);steer(e)});
 on(canvas,'pointermove',e=>{if(pointer===e.pointerId)steer(e)});
 on(canvas,'lostpointercapture',()=>pointer=null);
 function leave(){if(!dead&&stage!=='win'){cleanup();close()}}
 on($('.postLeave'),'click',leave);on($('.postButtons button'),'click',begin);on($('.postButtons button:last-child'),'click',leave);
 on(window,'keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();leave();return}
  if(['ArrowUp','ArrowDown','KeyW','KeyS'].includes(e.code)){e.preventDefault();pressed.add(e.code)}
  if(stage==='fail'&&e.code==='KeyR')begin()
 },true);
 on(window,'keyup',e=>pressed.delete(e.code));
 on(window,'blur',()=>{pressed.clear();pointer=null;old=0});
 on(window,'resize',resize);
 const ro=typeof ResizeObserver==='undefined'?null:new ResizeObserver(resize);ro?.observe(frame);
 function tick(now){
  if(dead)return;
  const dt=old?min(.095,(now-old)/1000):0;old=now;clock+=dt;
  if(clock>announce)hint.style.opacity='0';
  if(stage==='go'){
   elapsed+=dt;hit=max(0,hit-dt);
   const key=(pressed.has('ArrowDown')||pressed.has('KeyS')?1:0)-(pressed.has('ArrowUp')||pressed.has('KeyW')?1:0);
   if(key)aim=clamp(aim+key*dt*.883,0,1);
   v+=(clamp((aim-y)*9,-1.16,1.16)-v)*min(1,dt*16);y=clamp(y+v*dt,0,1)
  }
  if(elapsed>156&&stage==='go'){stage='fail';stop.hidden=false;$('.postPanel > div').textContent='航线尽头到了，重新试一次吧。'}
  background();
  const py=A+y*D+2.5*S*sin(clock*2.7),speed=(W-P+48*S)/3;
  for(let a of items){
   if(a.done)continue;
   let x=P+(a.t-elapsed)*speed,z=A+a.h*D+sin(a.t+clock*2.08)*5*S;
   if(x>W+78*S)continue;
   if(x<P-75*S){
    a.done=true;if(!a.bad&&stage==='go')message('飞过头了，下一'+(moon?'颗':'封')+'就在前方',2.25);continue
   }
   if(a.bad)cloud(x,z,.95*S,true);else pickup(x,z);
   if(stage!=='go')continue;
   const dx=(x-P)/(S*(a.bad?69:72)),dy=(z-py)/(a.bad?38*S:max(46*S,D*.087));
   if(dx*dx+dy*dy<1){
    a.done=true;
    if(a.bad){
     if(hit>0)continue;
     hit=1.5;life--;sprite(P,py,true);message('撞上雷云了，换个高度飞行',2.2);
     if(!life){stage='fail';stop.hidden=false;$('.postPanel > div').textContent='已收集 '+score+' / '+goal+' · 提前变换高度躲避雷云';$('.postButtons button').focus()}
    }else{
     score++;sprite(x,z);
     if(score>=goal){
      end=clock;stage='win';message(moon?'星光已装满行囊':'所有的信都送到了',4);$('.postLeave').disabled=true;
      sprite(P,py)
     }else message(moon?'接住了一颗流星！':'收到了云端来信！',1.7)
    }
    stats()
   }
  }
  if(hit>0&&sin(clock*23)>0)ctx.globalAlpha=.52;
  dirigible(P+(stage==='win'?((clock-end)**2)*W:0),py);ctx.globalAlpha=1;
  dust=dust.filter(p=>{
   p.t-=dt;p.x+=p.u*dt;p.z+=p.v*dt;p.v+=95*dt;
   if(p.t<=0)return false;
   star(p.x,p.z,p.t*6*S,p.c);return true
  });
  if(stage==='win'&&clock-end>1.13){
   cleanup();win({time:Math.round(elapsed),perfect:life===3});return
  }
  raf=requestAnimationFrame(tick)
 }
 function cleanup(){if(dead)return;dead=true;cancelAnimationFrame(raf);ro?.disconnect();for(const remove of listen)remove();frame.remove()}
 resize();begin();raf=requestAnimationFrame(tick);return cleanup;
}
