// CPU path for browsers without a WebGL context. Uses the same world-space
// triangles, cameras and live exhibit textures as the hardware renderer.
import * as T from './three.js';
const min=Math.min,max=Math.max,round=Math.round,ceil=Math.ceil,floor=Math.floor;
const NEAR=.047,STRIDE=8,SIZE=1024;
const sun=new T.Vector3(19,11,-20).normalize();
const axisU=new T.Vector3(-sun.z,0,sun.x).normalize().multiplyScalar(23);
const axisV=new T.Vector3().crossVectors(sun,axisU).multiplyScalar(1.32);
const dot=(n,x,y,z)=>n.x*x+n.y*y+n.z*z;
function sampleImage(map){
 const image=map.image;
 let w=image.naturalWidth||image.width,h=image.naturalHeight||image.height;
 const levels=[];
 // Area-filter the wall prints and split-flap letters as they recede.
 const c=document.createElement('canvas'),ctx=c.getContext('2d',{willReadFrequently:true});
 c.width=w;c.height=h;
 ctx.drawImage(image,0,0,w,h);
 for(let i=0;i<6;i++){
  levels.push({pixels:new Uint32Array(ctx.getImageData(0,0,w,h).data.buffer),w,h});
  if(min(w,h)<16)break;
  const a=w,b=h;w=max(1,round(w/2));h=max(1,round(h/2));
  ctx.globalCompositeOperation='copy';ctx.drawImage(c,0,0,a,b,0,0,w,h)
 }
 c.width=1;c.height=1;
 return {levels,version:map.version}
}
function build(mesh){
 const g=mesh.geometry,mat=mesh.material;
 const {position,normal,uv,color}=g.attributes;
 const v=new T.Vector3(),n=new T.Vector3(),nm=new T.Matrix3().getNormalMatrix(mesh.matrixWorld);
 const world=new Float32Array(STRIDE*position.count);
 const projected=new Float32Array(world.length+STRIDE*4);
 const index=g.index?.array||Uint32Array.from({length:position.count},(_,i)=>i);
 const tex=mat.map,fac=mat.color.clone().convertLinearToSRGB(),basis=mat.isMeshBasicMaterial;
 const tint=mat.metalness||0;
 for(let i=0;i<position.count;i++){
  v.fromBufferAttribute(position,i).applyMatrix4(mesh.matrixWorld);
  if(normal)n.fromBufferAttribute(normal,i).applyNormalMatrix(nm);else n.set(0,1,0);
  const p=i*STRIDE;
  world[p]=v.x;world[p+1]=v.y;world[p+2]=v.z;
  world[p+3]=uv?uv.getX(i)*(tex?.repeat.x||1):0;
  world[p+4]=uv?(tex?.flipY===false?uv.getY(i):1-uv.getY(i))*(tex?.repeat.y||1):0;
  const oc=mat.vertexColors&&color?Math.sqrt(max(.04,color.getX(i))):1;
  const light=mat.side===T.DoubleSide?Math.abs(n.dot(sun)):max(0,n.dot(sun));
  const wall=max(0,1-Math.abs(Math.abs(v.x)-13)*1.55);
  const foot=min(.12,max(0,.12-v.y*.15));
  let ambient=.823+.11*n.y+.052*n.z-.043*n.x-wall*.045-foot*(n.y>.93?.12:1);
  if(tint>.45)ambient=.48+.32*n.y+.18*Math.sin(n.z*7);
  world[p+5]=basis?1:ambient*oc;
  world[p+6]=basis?0:light*.51*oc;
  world[p+7]=basis?0:Math.pow(max(0,n.y*.85-n.z*.47+n.x*.22),10)*(1-mat.roughness)*.38+
   (tint>.47?.42*Math.pow(Math.abs(Math.sin(n.y*7+n.z*5)),8):0)
 }
 if(!g.boundingSphere)g.computeBoundingSphere();
 const sphere=g.boundingSphere.clone().applyMatrix4(mesh.matrixWorld);
 return {world,p:projected,index,mask:new Uint8Array(position.count+4),sphere,mat,
   cull:mat.side===T.DoubleSide?0:mat.side===T.FrontSide?1:-1,cast:mesh.castShadow,receive:mesh.receiveShadow,
   R:fac.r*255,G:fac.g*(basis?255:243),B:fac.b*(basis?255:228),
   texture:tex?sampleImage(tex):null}
}
// Orthographic depth from the sun is invariant throughout a visit.
function sunlight(objects){
 const depth=new Float32Array(SIZE*SIZE).fill(-1e6);
 for(const obj of objects){
  if(!obj.cast)continue;
  const {world:w,p,index}=obj;
  for(let i=0;i<w.length;i+=STRIDE){
   const x=w[i],y=w[i+1],z=w[i+2];
   p[i]=512+dot(axisU,x,y,z);p[i+1]=490+dot(axisV,x,y,z);p[i+2]=dot(sun,x,y,z)
  }
  for(let i=0;i<index.length;i+=3){
   const a=index[i]*STRIDE,b=index[i+1]*STRIDE,c=index[i+2]*STRIDE;
   const x=p[a],y=p[a+1],u=p[b],v=p[b+1],s=p[c],t=p[c+1];
   const x0=max(0,ceil(min(x,u,s))),x1=min(SIZE-1,floor(max(x,u,s)));
   const y0=max(0,ceil(min(y,v,t))),y1=min(SIZE-1,floor(max(y,v,t)));
   if(x0>x1||y0>y1)continue;
   const det=(u-x)*(t-y)-(v-y)*(s-x);
   if(Math.abs(det)<.0001)continue;
   const ux=(t-y)/det,uy=(x-s)/det,vx=(y-v)/det,vy=(u-x)/det;
   const d=p[a+2],db=p[b+2]-d,dc=p[c+2]-d;
   for(let row=y0;row<=y1;row++){
    let a1=ux*(x0-x)+uy*(row-y),a2=vx*(x0-x)+vy*(row-y);
    for(let col=x0,k=row*SIZE+x0;col<=x1;col++,k++,a1+=ux,a2+=vx){
     if(a1<0||a2<0||a1+a2>1)continue;
     const f=d+db*a1+dc*a2;if(f>depth[k])depth[k]=f
    }
   }
  }
 }
 return depth
}
function shadowCoords(plane,camera,f,cx,cy,offset){
 const m=camera.matrixWorld.elements;
 const a=dot(plane,m[0],m[1],m[2])/f,b=-dot(plane,m[4],m[5],m[6])/f;
 return [a,b,-dot(plane,m[8],m[9],m[10])-cx*a-cy*b,offset+dot(plane,m[12],m[13],m[14])]
}
export function software(canvas){
 const ctx=canvas.getContext('2d',{alpha:false});
 const frustum=new T.Frustum(),matrix=new T.Matrix4();
 let objects,lightmap,width,height,frame,buffer,depth,su,sv,sd;
 function setSize(w,h){
  width=canvas.width=w;height=canvas.height=h;
  frame=ctx.createImageData(width,height);buffer=new Uint32Array(frame.data.buffer);
  depth=new Float32Array(width*height)
 }
 function draw(obj,a,b,c){
  const p=obj.p;
  const ax=p[a],ay=p[a+1],bx=p[b],by=p[b+1],cx=p[c],cy=p[c+1];
  const det=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);
  if(obj.cull*det>0||Math.abs(det)<.006)return;
  const x0=max(0,ceil(min(ax,bx,cx))),x1=min(width-1,floor(max(ax,bx,cx)));
  const y0=max(0,ceil(min(ay,by,cy))),y1=min(height-1,floor(max(ay,by,cy)));
  if(x0>x1||y0>y1)return;
  const ux=(cy-ay)/det,uy=(ax-cx)/det,vx=(ay-by)/det,vy=(bx-ax)/det;
  const z=p[a+2],dz=p[b+2]-z,ez=p[c+2]-z;
  let pixels,tw,th;
  if(obj.texture){
   const levels=obj.texture.levels;
   const axp=p[a+3]/z,ayp=p[a+4]/z;
   const dU=p[b+3]/p[b+2]-axp,dV=p[b+4]/p[b+2]-ayp,eU=p[c+3]/p[c+2]-axp,eV=p[c+4]/p[c+2]-ayp;
   let area=Math.abs((dU*eV-dV*eU)/det)*levels[0].w*levels[0].h;
   let level=0;
   while(area>2.6&&level+1<levels.length){level++;area*=.25}
   pixels=levels[level].pixels;tw=levels[level].w;th=levels[level].h
  }
  const mat=obj.mat,opacity=mat.opacity,test=mat.alphaTest;
  const fog=mat.fog!==false;
  const r=obj.R,g=obj.G,bl=obj.B;
  const ambient=p[a+5],da=p[b+5]-ambient,ea=p[c+5]-ambient;
  const diffuse=p[a+6],dd=p[b+6]-diffuse,ed=p[c+6]-diffuse;
  const spec=p[a+7],ds=p[b+7]-spec,es=p[c+7]-spec;
  const shadow=obj.receive;
  const u=p[a+3],du=p[b+3]-u,eu=p[c+3]-u,v=p[a+4],dv=p[b+4]-v,ev=p[c+4]-v;
  for(let y=y0;y<=y1;y++){
   let l=x0,h=x1;
   // Trim scan lines for long thin silhouettes and near-plane clipped walls.
   if(x1-x0>16){
    const c0=uy*(y-ay),c1=vy*(y-ay),c2=1-c0-c1,s=ux+vx;
    if(ux>0)l=max(l,ceil(ax-c0/ux-.0001));else if(ux<0)h=min(h,floor(ax-c0/ux+.0001));else if(c0<0)continue;
    if(vx>0)l=max(l,ceil(ax-c1/vx-.0001));else if(vx<0)h=min(h,floor(ax-c1/vx+.0001));else if(c1<0)continue;
    if(s<0)l=max(l,ceil(ax+c2/s-.0001));else if(s>0)h=min(h,floor(ax+c2/s+.0001));else if(c2<0)continue;
   }
   let m=ux*(l-ax)+uy*(y-ay),n=vx*(l-ax)+vy*(y-ay);
   for(let x=l,k=y*width+l;x<=h;x++,k++,m+=ux,n+=vx){
    if(m<-.00001||n<-.00001||m+n>1.00001)continue;
    const iz=z+m*dz+n*ez;
    if(iz<=depth[k])continue;
    const d=1/iz;
    let alpha=opacity,red=r,green=g,blue=bl;
    if(pixels){
     const tx=(u+du*m+eu*n)*d,ty=(v+dv*m+ev*n)*d;
     const color=pixels[((ty-floor(ty))*th|0)*tw+((tx-floor(tx))*tw|0)];
     alpha*= (color>>>24)/255;
     if(alpha<=test)continue;
     red*=(color&255)/255;green*=(color>>8&255)/255;blue*=(color>>16&255)/255
    }
    let direct=(diffuse+dd*m+ed*n)*d;
    if(shadow&&direct>.01){
     const xh=(su[0]*x+su[1]*y+su[2])*d+su[3];
     const yh=(sv[0]*x+sv[1]*y+sv[2])*d+sv[3];
     if(xh>=0&&yh>=0&&xh<SIZE-1&&yh<SIZE-1){
      const f=(sd[0]*x+sd[1]*y+sd[2])*d+sd[3]+.088;
      const ix=floor(xh),iy=floor(yh),i=iy*SIZE+ix,fx=xh-ix,fy=yh-iy;
      const top=(lightmap[i]>f?1-fx:0)+(lightmap[i+1]>f?fx:0);
      const bot=(lightmap[i+SIZE]>f?1-fx:0)+(lightmap[i+SIZE+1]>f?fx:0);
      direct*=1-.93*(top*(1-fy)+bot*fy)
     }
    }
    const gain=(ambient+da*m+ea*n)*d,shine=(spec+ds*m+es*n)*d*210;
    red=red*(gain+direct)+shine;green=green*(gain+direct*.91)+shine*.93;blue=blue*(gain+direct*.8)+shine*.85;
    if(fog&&d>12){
     const mix=min(.42,(d-12)*.004);
     red+=(246-red)*mix;green+=(202-green)*mix;blue+=(162-blue)*mix
    }
    if(alpha<.998){
     const old=buffer[k];
     red=alpha*red+(1-alpha)*(old&255);green=alpha*green+(1-alpha)*(old>>8&255);blue=alpha*blue+(1-alpha)*(old>>16&255)
    }
    if(mat.depthWrite)depth[k]=iz;
    buffer[k]=0xff000000|(min(255,blue)<<16)|(min(255,green)<<8)|min(255,red)
   }
  }
 }
 function render(scene,camera){
  if(!objects){
   scene.updateMatrixWorld(true);
   objects=[];
   scene.traverse(a=>{if(a.isMesh&&a.visible&&a.material.opacity>.19)objects.push(build(a))});
   lightmap=sunlight(objects)
  }
  const cx=width*.5,cy=height*.5,f=camera.projectionMatrix.elements[5]*cy;
  su=shadowCoords(axisU,camera,f,cx,cy,512);sv=shadowCoords(axisV,camera,f,cx,cy,490);sd=shadowCoords(sun,camera,f,cx,cy,0);
  const e=camera.matrixWorldInverse.elements;
  frustum.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
  depth.fill(0);
  for(let y=0;y<height;y++){
   const h=max(0,min(1,(cy-y)/f*1.52+Math.sin(camera.rotation.x)*1.52));
   buffer.fill(0xff000000|round(249-158*h)|round(223-62*h)<<8|round(192+11*h)<<16,y*width,(y+1)*width)
  }
  const near=NEAR;
  for(const obj of objects){
   const center=obj.sphere.center;
   obj.order=(obj.mat.transparent?1000:0)+max(0,center.distanceTo(camera.position)-obj.sphere.radius);
  }
  objects.sort((a,b)=>a.order-b.order);
  for(const obj of objects){
   if(!frustum.intersectsSphere(obj.sphere))continue;
   if(obj.texture&&obj.mat.map.version!==obj.texture.version)obj.texture=sampleImage(obj.mat.map);
   const {world:w,p,index,mask}=obj;
   for(let i=0,j=0;i<w.length;i+=STRIDE,j++){
    const x=w[i],y=w[i+1],z=w[i+2];
    const Z=-(x*e[2]+y*e[6]+z*e[10]+e[14]);
    const X=f*(x*e[0]+y*e[4]+z*e[8]+e[12]),Y=-f*(x*e[1]+y*e[5]+z*e[9]+e[13]);
    mask[j]=(Z<near?16:0)|(X<-cx*Z?1:X>cx*Z?2:0)|(Y<-cy*Z?4:Y>cy*Z?8:0);
    const k=1/(Z||.00001);p[i]=cx+X*k;p[i+1]=cy+Y*k;p[i+2]=k;
    p[i+3]=w[i+3]*k;p[i+4]=w[i+4]*k;
    p[i+5]=w[i+5]*k;p[i+6]=w[i+6]*k;p[i+7]=w[i+7]*k
   }
   for(let j=0;j<index.length;j+=3){
    const i=index[j],k=index[j+1],m=index[j+2],u=mask[i],v=mask[k],t=mask[m];
    if(u&v&t)continue;
    if((u|v|t)&16){
     // Reconstruct the two intersections of the edges with the near plane.
     const polygon=[];
     let a=m,off=w.length;
     for(let h=0;h<3;h++){
      const b=index[j+h];
      if((mask[a]^mask[b])&16){
       const A=a*STRIDE,B=b*STRIDE,za=1/p[A+2],zb=1/p[B+2],s=(near-za)/(zb-za);
       for(let n=0;n<STRIDE;n++)p[off+n]=(p[A+n]*za*(1-s)+p[B+n]*zb*s)/near;
       polygon.push(off);off+=STRIDE
      }
      if(!(mask[b]&16))polygon.push(b*STRIDE);
      a=b
     }
     draw(obj,polygon[0],polygon[1],polygon[2]);
     if(polygon.length===4)draw(obj,polygon[0],polygon[2],polygon[3])
    }else draw(obj,i*STRIDE,k*STRIDE,m*STRIDE)
   }
  }
  ctx.putImageData(frame,0,0)
 }
 return {setSize,render,shadowMap:{},isSoftware:true}
}
