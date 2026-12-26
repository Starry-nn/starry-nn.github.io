import * as T from './three.js';
import {paper,cube,mat,lit,rod,point,disk,red,shadow,chrome,P} from './build.js';
export function daylight(scene,renderer){
 const tex=paper(2048,1024,(c,w,h)=>{
  const sky=c.createLinearGradient(0,0,0,570);
  sky.addColorStop(0,'#225c8a');sky.addColorStop(.55,'#78b1d8');sky.addColorStop(.8,'#c3deeb');sky.addColorStop(.908,'#ffe7c9');sky.addColorStop(1,'#d7bfa4');
  c.fillStyle=sky;c.fillRect(0,0,w,h);
  let seed=5509;const r=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let j=0;j<36;j++){
   let x=r()*w,y=375+r()*129;
   for(let i=0;i<55;i++){
    c.beginPath();c.fillStyle='rgba(255,249,235,.078)';c.ellipse(x+r()*120,y+r()*5,4+r()*56,r()*4,.014,0,2*P);c.fill()
   }
  }
  let sun=c.createRadialGradient(1210,435,0,1210,435,245);
  sun.addColorStop(0,'#fff8dc');sun.addColorStop(.08,'#ffeed6d0');sun.addColorStop(1,'#ffc88200');
  c.fillStyle=sun;c.fillRect(0,0,w,h)
 });
 tex.mapping=T.EquirectangularReflectionMapping;scene.background=tex;
 const room=paper(512,256,(c,w,h)=>{
  c.fillStyle='#cba574';c.fillRect(0,0,w,h);
  c.fillStyle='#994635';c.fillRect(0,131,w,125);
  c.fillStyle='#f2cf91';c.fillRect(0,65,w,67);
  for(let i=0;i<17;i++){
   c.fillStyle=i<11?'#e5f5ff':'#fff0c0';c.fillRect(i*31,70,28,54);
   c.fillStyle='#fff';c.fillRect(i*31,50,12,7);
   c.fillStyle='#452f20';c.fillRect(i*31,128,24,9)
  }
  c.fillStyle='#fff';c.fillRect(210,12,120,35)
 });
 room.mapping=T.EquirectangularReflectionMapping;
 if(!renderer.isSoftware){
 const pmrem=new T.PMREMGenerator(renderer);scene.environment=pmrem.fromEquirectangular(room).texture;
 pmrem.dispose();}
 room.dispose();
 scene.fog=new T.FogExp2(0xffe4c4,.005);
 const fill=new T.HemisphereLight(0xfff5ee,0xffd1b4,.85);scene.add(fill);
 const sun=new T.DirectionalLight(0xffead0,2.82);sun.position.set(19,11,-23);sun.target.position.set(0,0,-3);scene.add(sun,sun.target);sun.castShadow=true;
 Object.assign(sun.shadow.camera,{left:-23,right:23,bottom:-13,top:14,near:.2,far:68});
 sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00032;sun.shadow.normalBias=.03;sun.shadow.radius=2;
 const bounce=new T.DirectionalLight(0xffead1,.32);bounce.position.set(-5,8,4);scene.add(bounce);
 const rim=new T.DirectionalLight(0xfff1df,.56);rim.position.set(-8,4,-3);scene.add(rim)
}
export function outside(g){
 const apron=mat(0xbcb2a3,.95),yellow=mat(0xffc73d),gray=mat(0x989798),line=mat(0x786f64),sky=mat(0x607685,.2,.36),cream=mat(0xddd7c9);
 cube(g,apron,0,-2.72,0,260,.12,260).castShadow=false;
 for(let i=-8;i<=8;i++){
  cube(g,line,0,-2.654,i*7,130,.01,.026);cube(g,line,i*7,-2.654,0,.026,.01,130)
 }
 for(const x of [-3,25,-40]){
  cube(g,yellow,x,-2.641,-43,.25,.02,47);
  for(let z=-29;z>-43;z-=3)cube(g,yellow,x,-2.636,z,2.7,.02,.12)
 }
 for(let z of [-22,-22.4])cube(g,cream,0,-2.64,z,84,.02,.1);
 for(let i=-16;i<16;i++){
  const h=1.05+3*Math.abs(Math.sin(i*232));
  cube(g,gray,i*8,h/2-2.6,-90+Math.sin(i*38)*6,8.1,h,12)
 }
 for(const [x,z] of [[-34,-68],[52,-56],[-65,-4],[53,26]]){
  cube(g,cream,x,.45,z,28,6,13);cube(g,sky,x,1.5,z+6.55,28,2.4,.3);cube(g,gray,x,3.9,z,30,.85,15)
 }
 const x=-14,z=-69;
 disk(g,cream,x,3.9,z,1.5,13,2.2,12);disk(g,gray,x,11,z,4,2,1.6,12);
 disk(g,sky,x,13,z,4.5,2,3.8,12);disk(g,cream,x,14.25,z,4.8,.5,4.8,12);
 disk(g,gray,x,16.5,z,.08,5);disk(g,red,x,18.9,z,.16,.3);
 for(let i=0;i<12;i++){
  let a=i*P/6;rod(g,gray,point(x+3.8*Math.cos(a),12,z+3.8*Math.sin(a)),point(x+4.55*Math.cos(a),14,z+4.55*Math.sin(a)),.06)
 }
 for(const [x,z] of [[-17,-38],[-34,-24],[32,-28],[33,-10]]){
  disk(g,gray,x,3.5,z,.065,12.3,.13,10);
  cube(g,gray,x,9.6,z,2.3,.12,.28);
  for(let i=-1;i<=1;i++)cube(g,cream,x+i*.75,9.8,z+.1,.62,.39,.18).rotation.x=.45
 }
 for(let i=0;i<3;i++){
   let x=-7-i*2.5,z=-29;
   cube(g,cream,x,-1.92,z,1.95,1,1.3);cube(g,red,x,-2.33,z,2.12,.15,1.38);
   for(let d of [-.71,.71])for(let w of [-.7,.7])disk(g,line,x+d,-2.47,z+w,.21,.15).rotation.x=P/2
 }
 shadow(g,4,-33,35,11,-2.62)
}
