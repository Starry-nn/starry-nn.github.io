import * as T from './three.js';
import {P,point,mat,lit,cube,disk,rod,wire,add,paper,picture,batch,chrome,bronze,ink,red,light,glow,white,shadow} from './build.js';
import {telephone} from './phone.js';
import {profile} from './profile.js';

function line(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function label(c,str,x,y,size,color,width=2000,face='bold @px Grotesk, sans-serif'){
 c.fillStyle=color;c.font=face.replace('@',size);c.fillText(str,x,y,width)
}
const cream='#fff2d7',gold='#ffca6e',ruby='#9e131b',black='#171815';
const serif='italic @px Book, Georgia, serif',mono='@px monospace';
function printBoard(c,type){
 const job=type==='roles',n=job?5:6;
 const records=Array.from({length:n},(_,i)=>flight(type,i));
 const w=2048,h=852;
 line(c,0,0,w,h,black);
 c.save();c.translate(57,36);c.scale(3.5,3.5);c.fillStyle=gold;
 c.fill(new Path2D('M1 20 L12 14 L4 3 L7 1 L22 10 L31 6 Q37 5 34 10 L24 16 L20 31 L17 32 L16 20 L5 24 L1 22 Z'));
 c.restore();
 label(c,lang(job?['Departures','出发航班']:['Projects','项目航班']),205,132,109,cream);
 c.textAlign='right';
 label(c,lang(job?['EXPERIENCE    /    01','工作经历    /    01']:['SELECTED WORK    /    02','精选作品    /    02']),1830,113,52,gold,730,mono);
 c.textAlign='left';
 c.save();c.translate(1922,86);c.strokeStyle=cream;c.fillStyle=cream;c.lineWidth=4;
 c.beginPath();c.arc(0,0,57,0,2*P);c.stroke();
 for(let i=0;i<12;i++){c.rotate(P/6);c.fillRect(-2,-51,4,i%3===2?12:6)}
 const [hh,mm]=time.format(new Date()).split(':').map(Number);
 c.save();c.rotate(hh*P/6+mm*P/360);c.fillRect(-3,-31,6,33);c.restore();
 c.rotate(mm*P/30);line(c,-2,-44,4,50,gold);c.restore();
 line(c,44,171,1960,3,'#82725a');
 const columns=[44,333,1000,1340,1680,2010];
 const header=lang([['FLIGHT','DESTINATION','TAKEOFF','LANDING','STATUS'],['航班号','目的地','起飞','到达','状态']]);
 header.forEach((s,i)=>label(c,s,columns[i]+10,232,38,gold,350,mono));
 const step=578/n;
 records.forEach(({name,out,landing,code,label:status,status:state},i)=>{
  const y=254+i*step;
  [code,name,out,landing,status].forEach((value,j)=>{
   const x=columns[j],width=columns[j+1]-x-9;
   line(c,x,y,width,step-10,'#302f2d');
   line(c,x,y,width,step*.48,'#393836');
   line(c,x,y,width,2,'#5d5953');
   label(c,value,x+13,y+step*.665,j===1?step*.59:step*.545,j===0||(j===4&&state==='active')?gold:cream,width-26,j===1||j===4?undefined:mono);
   line(c,x,y+step*.45,width,2,'#0009');
  })
 })
}
function sign(text,sub,bg=cream,fg=ruby){
 return paper(1536,316,(c,w,h)=>{
  line(c,0,0,w,h,bg);c.textAlign='center';
  label(c,text,w/2,181,200,fg,1400,serif);
  label(c,sub,w/2,278,48,fg,1386,mono)
 })
}
async function loadArt(){
 const loader=new T.TextureLoader();
 const images=await Promise.all(['art/nan.webp','art/papaver.webp',...projects.map(({id})=>{
  const svg=covers[id].replace('<svg ','<svg width="930" height="600" ').replace(/"Grotesk"/g,'"Arial,sans-serif"').replace(/"Book"/g,'"Georgia,serif"');
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)
 })].map(async src=>{
   const tex=await loader.loadAsync(src);
   tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex
 }));
 return images
}
export async function exhibits(scene){
 const group=new T.Group(),targets=[],faces=[];
 const art=await loadArt();
 function hotspot(id,x,y,z,w,h,rot=0){
  const panel=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial());
  panel.position.set(x,y,z);panel.rotation.y=rot;panel.updateMatrixWorld();panel.name=id;
  targets.push(panel)
 }
 // The concourse is open below the double-sided split-flap board.
 const z=-3.7,Y=4.36,W=7.32,H=3.04;
 for(let x of [-2.83,2.83]){
  disk(group,chrome,x,7.62,z,.066,3.95);
  disk(group,bronze,x,6.05,z,.116,.57);disk(group,ink,x,6.29,z,.121,.056)
 }
 cube(group,ink,0,Y,z,W+.29,H+.3,.43);
 cube(group,bronze,0,Y,z,W+.19,H+.18,.5);
 cube(group,ink,0,Y,z,W+.12,H+.12,.53);
 for(const d of [1,-1]){
  const rot=d===1?0:P;
  const tex=paper(2048,852,()=>{});
  faces.push([tex,d===1?'roles':'projects']);
  picture(group,tex,0,Y,z+d*.27,W,H,rot);
  hotspot(d===1?'experience':'projects',0,Y,z+d*.274,W+.29,H+.3,rot);
  const way=paper(2048,106,(c,w,h)=>{
   line(c,0,0,w,h,'#80121a');c.textAlign='center';
   label(c,d>0?'←   Gallery                ↑   Gate 01                Café   →':'←   Contact              ↑   Concourse               About   →',1024,78,64,cream,1950)
  });
  picture(group,way,0,2.46,z+d*.108,7.39,.38,rot);
  hotspot(d===1?'experience':'projects',0,2.46,z+d*.109,7.39,.38,rot);
 }
 cube(group,bronze,0,2.46,z,7.51,.455,.21);
 // A print edition is a real object on the west wall. Each one can be opened separately.
 const zs=[1.14,-1.52,-4.24,-6.95,-10.55,-13.23,-15.84];
 zs.forEach((z,i)=>{
  const w=i?2.28:2.06,h=i?w/1.55:2.06;
  cube(group,bronze,-12.817,2.06,z,.242,h+.19,w+.19);
  cube(group,ink,-12.687,2.06,z,.03,h+.11,w+.11);
  cube(group,white,-12.66,2.06,z,.03,h+.08,w+.08);
  picture(group,art[i+1],-12.64,2.06,z,w,h,P/2);
  const caption=paper(720,128,c=>{
   line(c,0,0,720,128,black);label(c,i?'A0'+i:'00',34,89,62,gold,115,mono);
   label(c,i?projects[i-1].name:'Papaver',178,89,61,cream,506)
  });
  picture(group,caption,-12.91,.71,z,1.55,.276,P/2);
  cube(group,bronze,-12.94,.71,z,.045,.316,1.59);
  hotspot(i?'print'+i:'work',-12.61,1.925,z,w+.18,2.8,P/2);
  cube(group,bronze,-12.7,3.49,z,.51,.085,1.66);
  cube(group,glow,-12.7,3.44,z,.4,.02,1.63)
 });
 picture(group,sign('Terminal Gallery','S T A R R Y    /    A 0 1   –   A 0 6',ruby,cream),-12.88,4.06,-2.91,4.18,.86,P/2);
 hotspot('work',-12.86,4.08,-2.91,5,1,P/2);
 // The incoming passage doubles as the title wall for the personal archive.
 for(const d of [-1,1]){
  const pie=d>0?telephone(T):profile(T,art[0]);
  pie.position.set(d*6,0,8.5);pie.rotation.y=-d*P/2;group.add(pie);
  shadow(group,d*6,8.5,3.9,4.7);
  hotspot(d>0?'contact':'about',d*5.58,1.55,8.5,2.6,2.9,-d*P/2);
  hotspot(d>0?'contact':'about',d*6.19,1.6,8.5,2.5,2.8,d*P/2);
  const poster=d>0?sign('Contact','N E W   Y O R K    /    N Y C'):sign('Nan Yao','P A S S E N G E R   F I L E');
  picture(group,poster,d*7.9,3.53,12.97,6.2,1.27,P);
  hotspot(d>0?'contact':'about',d*7.9,3.53,12.96,6.35,1.5,P);
 }
 hotspot('cafe',8.92,2.04,-4,8.2,4.04,-P/2);
 hotspot('cafe',10.9,1.9,.03,4,3.8);
 hotspot('cafe',10.9,1.9,-8.04,4,3.8,P);
 picture(group,sign('Starry','N A N   Y A O    /    P O R T F O L I O',ruby,cream),0,2.02,25.97,4.56,.94,P);
 hotspot('about',0,2,25.95,4.72,1.82,P);
 const cloud=new T.TextureLoader();
 for(const [i,src] of ['lounge','hall','espresso'].entries()){
  const print=await cloud.loadAsync('art/'+src+'.webp');print.colorSpace=T.SRGBColorSpace;print.anisotropy=4;
  for(let d of [-1,1]){
   const z=15.52+i*3.8;
   cube(group,bronze,d*2.535,1.79,z,.045,1.379,2.135);
   picture(group,print,d*2.505,1.79,z,2.06,1.29,-d*P/2);
   hotspot(['experience','work','cafe'][i],d*2.492,1.79,z,2.08,1.37,-d*P/2)
  }
 }
 function refresh(){for(const [tex,type] of faces){printBoard(tex.image.getContext('2d'),type);tex.needsUpdate=true}}
 refresh();scene.add(batch(group));return {targets,refresh,zs}
}
