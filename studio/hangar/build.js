// Shared metric, Y-up construction helpers. Static batches retain material and shadow flags.
import * as T from './three.js';
export const P=Math.PI, point=(x,y,z)=>new T.Vector3(x,y,z);
export const mat=(color,roughness=.68,metalness=0,other={})=>new T.MeshStandardMaterial({color,roughness,metalness,...other});
export const lit=(color,other={})=>new T.MeshBasicMaterial({color,...other});
export function add(group,geometry,material,x=0,y=0,z=0){
 const m=new T.Mesh(geometry,material);m.position.set(x,y,z);
 if(!material.transparent&&!material.isMeshBasicMaterial)m.castShadow=m.receiveShadow=true;
 group.add(m);return m;
}
export const cube=(g,m,x,y,z,w,h,d)=>add(g,new T.BoxGeometry(w,h,d),m,x,y,z);
export const disk=(g,m,x,y,z,r,h,r2=r,seg=32)=>add(g,new T.CylinderGeometry(r,r2,h,seg),m,x,y,z);
export function rod(g,m,a,b,r=.05,r2=r,n=10){
 let v=b.clone().sub(a),mid=a.clone().lerp(b,.5);
 const obj=disk(g,m,mid.x,mid.y,mid.z,r2,v.length(),r,n);
 obj.quaternion.setFromUnitVectors(point(0,1,0),v.normalize());return obj;
}
export function wire(g,m,pts,r=.04,n=50){
 return add(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts),n,r,8),m)
}
export function strip(g,m,N,M,fn,flip=false){
 const p=[],uv=[],idx=[],col=[];let tinted=false;
 for(let j=0;j<=M;j++) for(let i=0;i<=N;i++){
  let [x,y,z,c=1,u=i/N,v=j/M]=fn(i/N,j/M);p.push(x,y,z);uv.push(u,v);col.push(c,c,c);if(c!==1)tinted=true;
  if(i<N&&j<M){let a=i+(N+1)*j,b=a+1,d=a+N+1,k=d+1;idx.push(...(flip?[a,d,b,b,d,k]:[a,b,d,b,k,d]))}
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 if(tinted){geo.setAttribute('color',new T.Float32BufferAttribute(col,3));m=m.clone();m.vertexColors=true}
 geo.setIndex(idx);geo.computeVertexNormals();return add(g,geo,m)
}
export function paper(w,h,draw){
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
 const ctx=canvas.getContext('2d'); draw(ctx,w,h);
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex
}
export function picture(g,tex,x,y,z,w,h,rotation=0){
 const m=add(g,new T.PlaneGeometry(w,h),lit(0xffffff,{map:tex}),x,y,z);m.rotation.y=rotation;return m
}
export function batch(group){
 group.updateWorldMatrix(true,true);const inv=group.matrixWorld.clone().invert(), map=new Map();
 group.traverse(a=>{
  if(!a.isMesh||a.isInstancedMesh||a.material.transparent||Array.isArray(a.material)||a.userData.dynamic)return;
  const key=[a.material.uuid,a.castShadow,a.receiveShadow,Object.keys(a.geometry.attributes).sort().join('-')].join('/');
  if(!map.has(key))map.set(key,[]);map.get(key).push(a)
 });
 for(const parts of map.values()){
  if(parts.length<2)continue;
  const pos=[],norm=[],uv=[],color=[],index=[];
  let base=0;
  function push(dest,src){if(src)for(const a of src.array)dest.push(a)}
  for(const o of parts){
   const a=o.geometry.clone().applyMatrix4(inv.clone().multiply(o.matrixWorld));
   push(pos,a.attributes.position);push(norm,a.attributes.normal);push(uv,a.attributes.uv);push(color,a.attributes.color);
   if(a.index)for(const i of a.index.array)index.push(i+base);
   else for(let i=0;i<a.attributes.position.count;i++)index.push(base+i);
   base+=a.attributes.position.count;o.removeFromParent();a.dispose()
  }
  const geo=new T.BufferGeometry();
  for(const [k,v,size] of [['position',pos,3],['normal',norm,3],['uv',uv,2],['color',color,3]])if(v.length)geo.setAttribute(k,new T.Float32BufferAttribute(v,size));
  geo.setIndex(index);const obj=add(group,geo,parts[0].material);
  obj.castShadow=parts[0].castShadow;obj.receiveShadow=parts[0].receiveShadow;
 }
 return group
}
export function grain(type){
 let seed=123;
 const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const tex=paper(512,512,(c,w,h)=>{
  let img=c.createImageData(w,h),d=img.data;
  for(let i=0;i<d.length;i+=4){
   const value=type==='rug'?198+57*rnd():225+24*rnd();
   d[i]=d[i+1]=d[i+2]=value;d[i+3]=255
  } c.putImageData(img,0,0)
  if(type==='stone'){
   for(let i=0;i<12000;i++){
    c.fillStyle=['#fff9','#aca49866','#99877644','#d8bfa988'][i%4];c.fillRect(512*rnd(),512*rnd(),rnd()*3,rnd()*2)
   }
   c.strokeStyle='#74635144';c.lineWidth=2;c.strokeRect(0,0,512,512)
  }
 });tex.wrapS=tex.wrapT=T.RepeatWrapping;return tex
}
export const white=mat(0xffefd4),red=mat(0xa41316,.32,.18),bronze=mat(0xc39256,.31,.79),chrome=mat(0xe5dbcb,.2,.88),
 ink=mat(0x30271f,.42,.54),light=lit(0xfff5d9),glow=lit(0xffde95);
export const shade=lit(0xffffff,{map:paper(128,128,c=>{
 const a=c.createRadialGradient(64,64,1,64,64,64);a.addColorStop(0,'#2f0e04a0');a.addColorStop(.6,'#30100246');a.addColorStop(1,'#280d0000');c.fillStyle=a;c.fillRect(0,0,128,128)
}),transparent:true,depthWrite:false});
export function shadow(g,x,z,w,d,y=.022){
 const m=add(g,new T.PlaneGeometry(w,d),shade,x,y,z);m.rotation.x=-P/2;return m
}
