// This entry point leaves shared links and the document view free of WebGL.
if(document.documentElement.dataset.mode==='walk'){
 const quick=document.getElementById('quick');
 quick.href='?view=folio&lang='+(document.documentElement.lang.startsWith('zh')?'zh':'en');
 launch().catch(fallback)
}
function fallback(error){
 console.warn('Unable to start 3D view',error);
 const url=new URL(location.href);url.searchParams.set('view','folio');url.searchParams.set('graphics','unavailable');
 location.replace(url.href)
}

async function launch(){
 const [T,{design},{free,slide,route}]=await Promise.all([
   import('./three.js'),import('./scene.js?v=3'),import('./path.js'),
   ...['186px Book','italic 257px Book','700 40px Grotesk','43px Grotesk'].map(s=>document.fonts.load(s))
 ]);
 const walk=$('#walk'),canvas=$('#world'),room=$('#room'),map=$('#plan'),inspect=$('#inspect'),stop=$('#stop'),stick=$('#stick'),step=$('#step');
 const config={antialias:true,alpha:false,powerPreference:'high-performance'};
 const gl=canvas.getContext('webgl2',config)||canvas.getContext('webgl',config);
 const renderer=gl?new T.WebGLRenderer({canvas,context:gl,...config}):(await import('./software.js')).software(canvas);
 const {scene,camera,targets,refresh,zs}=await design(renderer);
 const {PI,sin,cos,hypot,abs,atan2,min,max}=Math,clamp=(n,a,b)=>max(a,min(b,n));
 const easeAngle=n=>atan2(sin(n),cos(n));
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const ray=new T.Raycaster(),onFloor=new T.Plane(new T.Vector3(0,1,0),-.02);
 const places=[
  // id, title, point of arrival, look direction, inclination, map label
  ['experience',['Departures','航班大屏'],0,5.33,0,.278,0,-3.7],
  ['work',['Gallery','作品画廊'],-8.99,1.14,PI/2,.13,-10.6,-3.4],
  ['cafe',['Café Starry','星光咖啡厅'],4.8,-4,-PI/2,.064,10.2,-4],
  ['about',['About me','关于我'],-2.46,8.5,PI/2,.038,-6,8.5],
  ['contact',['Contact','联系我'],2.5,8.5,-PI/2,-.03,6,8.5],
  ['window',['Observation','看飞机'],.25,-15.93,-.061,-.037,0,-16],
  ['hall',['Concourse','登机廊'],0,21.2,0,.039,0,17],
  ['start',['Entrance','大厅入口'],0,11.3,0,.071,0,7.2],
  ['projects',['Projects','项目航班'],0,-12.7,PI,.28,0,-10.8]
 ];
 const findPlace=id=>places.find(a=>a[0]===id);
 const title=id=>id.startsWith('print')?projects[+id.slice(5)-1].name:lang(findPlace(id)[1]);
 const pos={x:0,z:11.3,yaw:0,pitch:.071},keys=new Set(),joy={x:0,y:0};
 let dirty=true,raf=0,prev=0,walked=0,walking=false,forward=false,drag=null,trip=null,near='',lastMinute='',slow=0,paused=false;
 const inDialog=()=>room.open||map.open||box.open;
 let approach=0;
 const moving=()=>approach||keys.size||forward||joy.x||joy.y||trip;
 const placeName=id=>id==='work'?lang(['Explore gallery','逛画廊']):id==='cafe'?lang(['Café menu','咖啡厅菜单']):title(id);
 const noScroll={preventScroll:true};
 function setLocale(){
  $('#quick').href='?view=folio&lang='+(zh?'zh':'en');
  for(const [b,en,cn] of [[canvas,'3D terminal. Use WASD or arrow keys to walk and drag to look.','3D 候机厅，用 WASD 或方向键移动，拖动画面转头。'],[step,'Walk forward','向前走'],[$('#fold-map'),'Close map','关闭地图'],[$('#homebase'),'Return to entrance','返回大厅入口'],[$('#language'),'中文','English']])b.setAttribute('aria-label',lang([en,cn]));
  $('#homebase').title=$('#homebase').getAttribute('aria-label');
  $('#destinations').replaceChildren();$('#pins').replaceChildren();
  places.slice(0,8).forEach(([id,name,x,z,yaw,pitch,a,b],i)=>{
   const btn=document.createElement('button');btn.dataset.go=id;
   btn.innerHTML='<b>'+(i+1)+'</b><span>'+lang(name)+'</span>';
   $('#destinations').append(btn);
   $('#pins').insertAdjacentHTML('beforeend','<g transform="translate('+a+' '+b+')" data-pin="'+id+'"><circle r="1.94" fill="#a61017"/><text font-size="2.7" fill="white" y=".91" text-anchor="middle">'+(i+1)+'</text><circle r="2.7" fill="transparent"/></g>')
  });
  if(near)inspect.firstElementChild.textContent=placeName(near)
 }
 $('#language').onclick=()=>{updateLanguage(!zh,true);setLocale();refresh();paint()};
 $('#chart').onclick=()=>{
   cancel();release();$('#here').setAttribute('transform','translate('+pos.x+' '+pos.z+') rotate('+(-pos.yaw*180/PI)+')');
   map.showModal();map.scrollTop=0;$('#fold-map').focus(noScroll)
 };
 $('#fold-map').onclick=()=>map.close();
 map.addEventListener('click',e=>{
   const item=e.target.closest('[data-go],[data-pin]');
   if(item){map.close();go(item.dataset.go||item.dataset.pin)}
 });
 $('#homebase').onclick=()=>go('start');
 for(const modal of [map,room]){
   modal.addEventListener('click',e=>{
    if(e.target!==modal)return;
    const r=modal.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()
   });
   modal.addEventListener('close',()=>{canvas.focus(noScroll);wake()})
 }
 let currentSection;
 function visit(id){
  if(inDialog())return;
  release();cancel();entered();restoreSection();
  if(id.startsWith('print')){openCase(+id.slice(5)-1);return}
  const article=$('#'+(id==='projects'?'experience':id));
  if(id==='experience'||id==='projects')showBoard(id==='projects'?'projects':'roles');
  if(id==='work')setPlate(0);
  $('#room-title').textContent=title(id);
  const placeholder=document.createComment('terminal');
  article.replaceWith(placeholder);room.append(article);
  currentSection={article,placeholder};room.showModal();room.scrollTop=0;
  $('#leave').focus(noScroll)
 }
 room.addEventListener('close',restoreSection);
 function restoreSection(){
  if(room.open)return;
  if(currentSection){currentSection.placeholder.replaceWith(currentSection.article);currentSection=null}
 }
 $('#leave').onclick=()=>room.close();
 room.addEventListener('click',e=>{
  if(e.target.closest('.all-gates')){e.preventDefault();$('#gate-index').scrollIntoView({block:'start',behavior:motion.matches?'instant':'smooth'})}
 });
 box.addEventListener('close',()=>{if(!room.open){canvas.focus(noScroll);wake()}});
 inspect.onclick=()=>{if(near)visit(near)};
 stop.onclick=()=>cancel();
 function entered(){if(!walk.classList.contains('moved'))walk.classList.add('moved')}
 function cancel(){
   approach=0;trip=null;stop.hidden=true;paint()
 }
 function follow(x,z,yaw,pitch,id=''){
   approach=0;
   const path=route(pos.x,pos.z,x,z);if(!path.length)return;
   entered();release();
   if(motion.matches){if(id==='start')walk.classList.remove('moved');Object.assign(pos,{x,z,yaw:yaw??pos.yaw,pitch:pitch??pos.pitch});cancel();return}
   trip={path,yaw,pitch,id};
   stop.hidden=false;inspect.hidden=true;
   canvas.focus(noScroll);paint()
 }
 function go(id){
  const place=findPlace(id);
  if(place)follow(...place.slice(2,6),id);
  else if(id.startsWith('print'))follow(-9.1,zs[+id.slice(5)],PI/2,.126,id)
 }
 function rayHit(clientX,clientY){
   const r=canvas.getBoundingClientRect();
   ray.setFromCamera({x:2*(clientX-r.left)/r.width-1,y:1-2*(clientY-r.top)/r.height},camera);
   const hit=ray.intersectObjects(targets,false)[0];
   if(!hit)return;
   // Solid side walls of the passage occlude the exhibits in the main hall.
   if((pos.z>13)!==(hit.point.z>13)){
    const f=(13-pos.z)/(hit.point.z-pos.z);
    if(abs(pos.x+(hit.point.x-pos.x)*f)>2.59)return
   }
   if(hit.distance<=33)return hit
 }
 function tap(x,y){
  const hit=rayHit(x,y);
  if(hit){
   const id=hit.object.name;
   if(id===near||hit.distance<10.7||hit.point.z>13||abs(hit.point.x)>12&&hit.distance<12){visit(id);return}
   go(id);return
  }
  const point=ray.ray.intersectPlane(onFloor,new T.Vector3());
  if(!point||point.distanceTo(camera.position)>60){
   if(ray.ray.direction.z<-.5&&pos.z<-2)go('window');
   else if(ray.ray.direction.z>.45&&abs(pos.x)<3&&pos.z<12.8)go('hall');
   return
  }
  let x1=point.x,z1=point.z;
  // Stop just in front of furniture or glazing when the user taps its base.
  if(!free(x1,z1)){
   const l=hypot(x1-pos.x,z1-pos.z);
   for(let d=l;d>0;d-=.15){
    x1=pos.x+(point.x-pos.x)*d/l;z1=pos.z+(point.z-pos.z)*d/l;
    if(free(x1,z1))break
   }
  }
  if(hypot(x1-pos.x,z1-pos.z)>.1)follow(x1,z1,undefined,0)
 }
 function nearest(){
   if(trip||!walk.classList.contains('moved')){near='';inspect.hidden=true;return}
   let best='',score=Infinity;
   const eye=new T.Vector3(),dir=camera.getWorldDirection(eye);
   for(const o of targets){
    const v=o.position.clone().sub(camera.position),dist=v.length(),name=o.name;
    if(dist>(name==='experience'||name==='projects'?10.7:name==='cafe'?7.4:5.95))continue;
    const normal=new T.Vector3(0,0,1).applyQuaternion(o.quaternion);
    if(v.dot(normal)>=0||dir.dot(normal)>-.51)continue;
    const projection=o.position.clone().project(camera);
    if(abs(projection.x)>1.08||abs(projection.y)>1.08)continue;
    const alignment=dir.dot(v.divideScalar(dist));
    const cost=1-alignment+.009*dist;
    if(alignment>.74&&cost<score){score=cost;best=name}
   }
   near=best;inspect.hidden=!near;
   if(near&&inspect.dataset.id!==near){
    inspect.dataset.id=near;inspect.firstElementChild.textContent=placeName(near)
   }
 }
 function orient(dx,dy){
  pos.yaw-=dx*min(.0078,3.4/canvas.clientWidth);
  pos.pitch=clamp(pos.pitch-dy*min(.006,3/canvas.clientHeight),-1.16,1.24)
 }
 // Track the stick separately so a thumb can steer while the other hand pans.
 let pendingClick=false;
 canvas.onpointerdown=e=>{
  pendingClick=false;
   if(e.button!==0||drag||inDialog())return;
   canvas.setPointerCapture(e.pointerId);canvas.focus(noScroll);
   const stopped=!!trip;cancel();
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,turned:false,stopped}
 };
 canvas.onpointermove=e=>{
  if(!drag){
   if(e.pointerType==='mouse'&&!trip)canvas.style.cursor=rayHit(e.clientX,e.clientY)?'pointer':'grab';
   return
  }
  if(e.pointerId!==drag.id)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.turned&&hypot(dx,dy)<4)return;
  drag.turned=true;drag.x=e.clientX;drag.y=e.clientY;
  entered();orient(dx,dy);paint()
 };
 canvas.onpointerup=e=>{
  if(e.pointerId!==drag?.id)return;
  pendingClick=!drag.turned&&!drag.stopped;drag=null;
  if(drawRatio!==ratio)paint()
 };
 canvas.onclick=e=>{if(pendingClick){pendingClick=false;tap(e.clientX,e.clientY)}};
 canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(e.pointerId===drag?.id)drag=null};
 canvas.oncontextmenu=e=>e.preventDefault();
 let finger=null;
 function joystick(e){
  if(finger!==e.pointerId)return;
  const wasCentered=joy.x===0&&joy.y===0;
  const r=stick.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
  const radial=max(r.width*.34,hypot(x,y));
  joy.x=x/radial;joy.y=y/radial;
  if(wasCentered)manual(1/60);
  stick.firstElementChild.style.transform='translate('+joy.x*r.width*.29+'px,'+joy.y*r.height*.29+'px)';
  entered();paint()
 }
 stick.onpointerdown=e=>{if(finger!==null)return;cancel();finger=e.pointerId;stick.setPointerCapture(finger);joystick(e)};
 stick.onpointermove=joystick;
 function center(){finger=null;joy.x=joy.y=0;stick.firstElementChild.style.transform='none'}
 stick.onpointerup=stick.onlostpointercapture=stick.onpointercancel=e=>{if(e.pointerId===finger)center()};
 let pressed;
 function stepForward(){
  let distance=5.5;
  if(pos.z>9&&abs(pos.x)<1.6&&cos(pos.yaw)>.94){go('experience');return}
  for(;distance>.15;distance-=.14){
   const a=pos.x-distance*sin(pos.yaw),b=pos.z-distance*cos(pos.yaw);
   if(free(a,b)){follow(a,b,undefined,0);return}
  }
 }
 step.onpointerdown=e=>{
  if(e.button!==0)return;
  step.setPointerCapture(e.pointerId);cancel();
  pressed=setTimeout(()=>{entered();pressed=null;forward=true;manual(1/60);paint()},200)
 };
 step.onpointerup=()=>{if(pressed){clearTimeout(pressed);pressed=null;stepForward()}forward=false};
 step.onpointercancel=step.onlostpointercapture=()=>{clearTimeout(pressed);pressed=null;forward=false};
 step.onclick=e=>{if(e.detail===0)stepForward()};
 function release(){center();drag=null;keys.clear();forward=false;clearTimeout(pressed);pressed=null}
 canvas.addEventListener('wheel',e=>{
   e.preventDefault();cancel();entered();
   const amount=clamp(e.deltaY*(e.deltaMode===1?.24:.0125),-2,2);
   const [x,z]=slide(pos.x,pos.z,-sin(pos.yaw)*amount,-cos(pos.yaw)*amount);
   Object.assign(pos,{x,z});paint()
 },{passive:false});
 const codes=['KeyW','KeyA','KeyS','KeyD','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyQ','KeyE','KeyM','Escape','ShiftLeft','ShiftRight','Space'];
 window.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||inDialog()||!codes.includes(e.code))return;
  if(e.code==='Space'&&e.target.closest?.('button,a'))return;
  e.preventDefault();
  if(e.code==='Escape'){release();cancel();return}
  if(e.code==='KeyM'){if(!e.repeat)$('#chart').click();return}
  if(e.code==='KeyE'||e.code==='Space'){
   if(!e.repeat&&near)visit(near);return
  }
  const first=!keys.has(e.code);
  cancel();entered();keys.add(e.code);
  // A short keypress can begin and end between frames on a slow GPU.
  if(first&&!e.code.startsWith('Shift'))manual(1/60);
  paint()
 });
 window.addEventListener('keyup',e=>keys.delete(e.code));
 window.addEventListener('blur',release);
 document.addEventListener('visibilitychange',()=>{release();if(!document.hidden){prev=0;paint()}});
 function guide(dt){
  const point=trip.path[0],dx=point[0]-pos.x,dz=point[1]-pos.z,dist=hypot(dx,dz);
  const finish=trip.path.length===1;
  const stride=min(dist,dt*(finish?min(5.6,1.5+dist*2):5.6));
  if(dist>0){pos.x+=dx*stride/dist;pos.z+=dz*stride/dist}
  if(finish){
   let face=trip.yaw;
   if(face===undefined)face=pos.yaw;
   else if(dist>4.1&&trip.id!=='experience'){
    const angle=atan2(-dx,-dz);
    face+=easeAngle(angle-face)*min(1,(dist-4.1)/4)
   }
   pos.yaw+=easeAngle(face-pos.yaw)*(1-Math.exp(-5.5*dt));
   pos.pitch+=((trip.pitch??0)-pos.pitch)*(1-Math.exp(-4*dt));
   if(dist<=stride+.001&&abs(easeAngle(face-pos.yaw))<.012&&abs((trip.pitch??0)-pos.pitch)<.015){
    if(trip.id==='start')walk.classList.remove('moved');
    cancel()
   }
  }else{
   pos.yaw+=easeAngle(atan2(-dx,-dz)-pos.yaw)*(1-Math.exp(-4*dt));
   pos.pitch*=Math.exp(-4*dt);
   if(dist<=stride+.001)trip.path.shift()
  }
 }
 const down=k=>keys.has(k)?1:0;
 function manual(dt){
  pos.yaw+=(down('ArrowLeft')+down('KeyQ')-down('ArrowRight'))*dt*1.95;
  const f=down('KeyW')+down('ArrowUp')+Number(forward)-down('KeyS')-down('ArrowDown')-joy.y;
  const r=down('KeyD')-down('KeyA')+joy.x;
  const d=dt*(keys.has('ShiftLeft')||keys.has('ShiftRight')?6:3.7)/max(1,hypot(f,r));
  const c=cos(pos.yaw),s=sin(pos.yaw);
  [pos.x,pos.z]=slide(pos.x,pos.z,(r*c-f*s)*d,(-f*c-r*s)*d);
 }
 // Render while the camera is changing, then sleep. Recover full detail after motion.
 let ratio=1,drawRatio=0,restore=0;
 function resize(){
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h)return;
  ratio=renderer.isSoftware?min(1.48,Math.sqrt(1950000/(w*h))):min(devicePixelRatio,1.8,Math.sqrt(2100000/(w*h)));
  drawRatio=0;camera.aspect=w/h;
  camera.fov=clamp(65+(1.28-w/h)*32,62,90);camera.updateProjectionMatrix();
  paint()
 }
 function render(){
  const active=moving()||drag?.turned;
  let scale=ratio;
  if(active&&renderer.isSoftware)scale=min(.83,Math.sqrt(218000/(canvas.clientWidth*canvas.clientHeight)));
  else if(active&&slow>=4)scale=ratio*.62;
  if(scale!==drawRatio){
   renderer.setSize(Math.round(canvas.clientWidth*scale),Math.round(canvas.clientHeight*scale),false);
   drawRatio=scale
  }
  camera.position.set(pos.x,1.61+(motion.matches||!walking?0:sin(walked*2.7)*.018),pos.z);
  camera.rotation.set(pos.pitch,pos.yaw,0,'YXZ');camera.updateMatrixWorld();
  nearest();renderer.render(scene,camera);
  if(drawRatio!==ratio){
   clearTimeout(restore);restore=setTimeout(()=>{if(!moving()&&!drag){paint()}},380)
  }
 }
 function frame(now){
  raf=0;
  if(inDialog()||document.hidden||paused){prev=0;return}
  const diff=prev?(now-prev)/1000:.017,dt=clamp(diff,.001,trip?.33:.13);prev=now;
  const x=pos.x,z=pos.z;
  const active=!!moving();
  if(active)slow=clamp(slow+(diff>.044?1:-.16),0,8);
  if(approach){
   // A single glide into the hall. Any input immediately takes the camera.
   const t=clamp((now-approach)/2350,0,1);
   pos.z=11.3+5.5*(1-t)*(1-t)*(1+2*t);
   if(t>=1)approach=0
  }else if(trip)guide(dt);else if(active)manual(dt);
  const stride=hypot(pos.x-x,pos.z-z),wasWalking=walking;
  walking=stride>.0001;walked+=stride;
  if(active||dirty||wasWalking||drawRatio!==ratio){render();dirty=false}
  if(moving()||walking)wake();else prev=0
 }
 function wake(){if(!raf)raf=requestAnimationFrame(frame)}
 function paint(){dirty=true;wake()}
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();paused=true;walk.classList.remove('ready');release()});
 canvas.addEventListener('webglcontextrestored',()=>{paused=false;renderer.shadowMap.needsUpdate=true;resize();walk.classList.add('ready')});
 window.addEventListener('resize',resize);
 if('ResizeObserver' in window)new ResizeObserver(resize).observe(canvas);
 setInterval(()=>{
   const minute=time.format(new Date()).slice(0,5);
   if(!document.hidden&&minute!==lastMinute){refresh();lastMinute=minute;paint()}
 },15000);
 if(query.get('test')==='1'){
   Object.assign(window,{visit,walkTest:{pos,go,free,get near(){return near},get walking(){return !!trip}}})
 }
 setLocale();resize();
 if(!motion.matches){pos.z=16.8;approach=performance.now()}
 render();if(approach)approach=performance.now();walk.classList.add('ready');
}
