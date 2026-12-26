// Small opaque software pipeline for browsers without a WebGL context.
// Color and normals are read in Three's linear color space, then shaded per vertex.
const attributes = new WeakMap();
function triplets(a) {
  if(!a) return null;
  if(a.itemSize===3 && !a.isInterleavedBufferAttribute && !a.normalized) return a.array;
  const v=a.isInterleavedBufferAttribute?a.data.version:a.version;
  const old=attributes.get(a);
  if(old && old.v===v) return old.data;
  const data=new Float32Array(3*a.count);
  for(let i=0,j=0;i<a.count;i++) {
    data[j++]=a.getX(i);data[j++]=a.getY(i);data[j++]=a.getZ(i);
  }
  attributes.set(a,{v,data});
  return data;
}
function scalar(a){
  if(!a)return null;
  if(!a.normalized&&!a.isInterleavedBufferAttribute)return a.array;
  const version=a.isInterleavedBufferAttribute?a.data.version:a.version;
  const old=attributes.get(a);
  if(old&&old.v===version)return old.data;
  const data=new Float32Array(a.count);
  for(let i=0;i<a.count;i++)data[i]=a.getX(i);
  attributes.set(a,{v:version,data});
  return data;
}
const geos=new WeakMap();
function geometry(g) {
  const a=g.attributes;
  if(!a.normal) g.computeVertexNormals();
  let batch=geos.get(g);
  if(!batch) {
    batch={};
    geos.set(g,batch);
  }
  batch.p=triplets(a.position);batch.n=triplets(a.normal);
  batch.metal=scalar(a.metal);
  batch.kind=scalar(a.kind);
  batch.c=triplets(a.color);batch.index=g.index?.array;
  batch.count=a.position.count;
  return batch;
}
// Extend linear radiance to over four stops above middle gray. A smooth highlight
// shoulder, precomputed with the sRGB transfer curve, retains specular color.
const film=new Uint8Array(32769);
for(let i=0;i<film.length;i++){
  const x=i/8192,f=x<.645?x:1-.355*.355/(x-.29);
  film[i]=Math.round(255*(f<=.0031308?12.92*f:1.055*Math.pow(f,1/2.4)-.055));
}
function encode(x){return film[x>=4?32768:x<=0?0:(x*8192+.5)|0];}
let envPixels,scanPixels,dbKind,dbPos,dbNormals,dbPass;
let X,Y,Z,R,G,B,DX,DY,DZ,nearPlane,centerX,centerY,depth=new Float32Array(0),maxVerts=0;
function workspace(n) {
  n+=6; if(n<=maxVerts) return;
  maxVerts=Math.max(8192,Math.ceil(n/8192)*8192);
  DX=new Float32Array(maxVerts);DY=new Float32Array(maxVerts);DZ=new Float32Array(maxVerts);X=new Float32Array(maxVerts);Y=new Float32Array(maxVerts);
  Z=new Float32Array(maxVerts);R=new Float32Array(maxVerts);
  G=new Float32Array(maxVerts);B=new Float32Array(maxVerts);
}
function project(batch,mat,m,n,view,w,h,perspective,night,instance) {
  const {p,n:norm,count}=batch;
  const col=mat.vertexColors && batch.c;
  const mr=(mat.color?.r??1)*(instance?.r??1);
  const mg=(mat.color?.g??1)*(instance?.g??1);
  const mb=(mat.color?.b??1)*(instance?.b??1);
  const glow=mat.isMeshBasicMaterial;
  const er=(mat.emissive?.r||0)*(mat.emissiveIntensity??1);
  const eg=(mat.emissive?.g||0)*(mat.emissiveIntensity??1);
  const eb=(mat.emissive?.b||0)*(mat.emissiveIntensity??1);
  const flip=mat.side===1,double=mat.side===2;
  const vx=view[8],vy=view[9],vz=view[10];
  const lx=-.6163156,ly=.7043607,lz=.3521804;
  const hx=vx+lx,hy=vy+ly,hz=vz+lz;
  const hl=1/(Math.sqrt(hx*hx+hy*hy+hz*hz)||1);
  const sunR=1.90-night*1.689,sunG=1.585-night*1.238,sunB=1.241-night*.604;
  const fillR=.381-night*.289,fillG=.302-night*.207,fillB=.249-night*.082;
  const skyR=.259-night*.184,skyG=.438-night*.256,skyB=.696-night*.399;
  const {metal,kind}=batch;dbKind=kind;dbPos=p;dbNormals=norm;dbPass=!!(kind&&scanPixels&&count>8000);
  const baked=!!mat.userData?.baked;
  const specBase=mat.metalness || (col ? .115 : 0);
  const day=1-night;
  workspace(count);
  for(let i=0,j=0;i<count;i++,j+=3) {
    const x=p[j],y=p[j+1],z=p[j+2];
    const ww=m[3]*x+m[7]*y+m[11]*z+m[15];
    const cz=m[2]*x+m[6]*y+m[10]*z+m[14];
    const clipped=(ww<=0||cz < -ww || cz > ww)
    DX[i]=m[0]*x+m[4]*y+m[8]*z+m[12];DY[i]=m[1]*x+m[5]*y+m[9]*z+m[13];DZ[i]=ww
    const iw=1/ww;
    X[i]=((m[0]*x+m[4]*y+m[8]*z+m[12])*iw+1)*w*.5-.5;
    Y[i]=(1-(m[1]*x+m[5]*y+m[9]*z+m[13])*iw)*h*.5-.5;
    Z[i]=clipped?0:(perspective?iw:2-cz*iw);
    const r=col?mr*col[j]:mr,g=col?mg*col[j+1]:mg,b=col?mb*col[j+2]:mb;
    if(!baked && (kind ? kind[i]===10 : glow)) {
      // Incandescent window core fades into the natural sky tint by day.
      R[i]=encode(r*(1.22+night*.76)+.18);G[i]=encode(g*1.34+.079);
      B[i]=encode(b*(1.09+day*.56)+.033+day*.115);
      continue;
    }
    const a=norm[j],d=norm[j+1],e=norm[j+2];
    let nx=n[0]*a+n[3]*d+n[6]*e,ny=n[1]*a+n[4]*d+n[7]*e,nz=n[2]*a+n[5]*d+n[8]*e;
    let s=1/Math.sqrt(nx*nx+ny*ny+nz*nz+1e-20);
    if(flip || (double && vx*nx+vy*ny+vz*nz<0)) s=-s;
    nx*=s;ny*=s;nz*=s;
    if(baked) {
      // The contact lighting comes directly from the room's ray bake.
      // Add a soft grazing reflection at varnished surfaces and brasswork.
      const angle=Math.max(0,1-Math.abs(nx*vx+ny*vy+nz*vz));
      const metalTone=r>g*1.34 && g>b*1.44 ? .38 : .08;
      const gloss=Math.min(.54,r+g+b)*metalTone;
      let gleam=Math.max(0,(nx*hx+ny*hy+nz*hz)*hl);
      gleam*=gleam;gleam*=gleam;gleam*=gleam;gleam*=gleam;
      const fresnel=angle*angle*angle*(.008+.154*gloss),spark=gleam*gleam*gloss;
      R[i]=encode(r*1.114+spark+fresnel*.55);
      G[i]=encode(g*1.131+spark*.77+fresnel*.77);
      B[i]=encode(b*1.161+spark*.59+fresnel);
      continue;
    }
    const type=kind?kind[i]:-1;
    const lens=type===6;
    const metalness=metal?Math.min(1,metal[i]):specBase;
    const sun=Math.max(0,nx*lx+ny*ly+nz*lz);
    const sky=.5+.5*ny;
    const vdot=Math.min(1,Math.abs(vx*nx+vy*ny+vz*nz));
    const edge=1-vdot,fr=edge*edge*edge*edge;
    const ry=2*ny*vdot-vy;
    // Approximate the alpine environment, including a narrow bright horizon.
    const skySide=Math.max(0,Math.min(1,.5+2.5*ry));
    const horizon=Math.max(0,1-4.5*Math.abs(ry-.155));
    const occ=Math.min(1,(r+g+b)*3+.085);
    const refl=lens ? .319 : .002+metalness*.093+(type===8 ? .042 : 0);
    const env=(refl+fr*(.016+.18*metalness))*occ;
    let shine=Math.max(0,(nx*hx+ny*hy+nz*hz)*hl);
    shine*=shine;shine*=shine;shine*=shine;shine*=shine;
    const glint=shine*shine;
    const spec=(shine*.083 + glint*glint*(.092+metalness*2.32+(lens?3.8:0)))*occ;
    const rim=Math.max(0,.617*nx+.675*ny-.41*nz);
    const rimLight=rim*rim*rim*(.10+.42*metalness)*edge*occ;
    const bright=spec+rimLight;
    const brass=type===5;
    const reflection=env*((lens ? .112 : .34)+.63*skySide+horizon*.70);
    const shade=lens ? .39 : 1-.13*metalness;
    if(lens && envPixels){
      let tx=.5+.153*Math.atan2(2*nx*vdot-vx,2*nz*vdot-vz),ty=.61-Math.asin(Math.min(1,Math.max(-1,ry)))*.565
      let j=4*((128*tx|0)+128*Math.min(127,Math.max(0,128*ty|0))),strength=(.32+.5*fr)/65025
      R[i]=encode(r*.38+envPixels[j]**2*strength+bright)
      G[i]=encode(g*.38+envPixels[j+1]**2*strength+bright)
      B[i]=encode(b*.38+envPixels[j+2]**2*strength+bright)
      continue
    }
    R[i]=encode(r*shade*(fillR+skyR*sky+sunR*sun)+bright*(.47+.64*day)
      +reflection*(.24+.76*day)*(brass?1:1-.49*skySide)+er);
    G[i]=encode(g*shade*(fillG+skyG*sky+sunG*sun)+bright*(.57+.39*day)*(brass ? .8 : 1)
      +reflection*(.38+.62*day)*(brass ? .56 : .62+.19*skySide)+eg);
    B[i]=encode(b*shade*(fillB+skyB*sky+sunB*sun)+bright*(brass ? .46 : .85)
      +reflection*(.76+.33*day)*(brass ? .23 : .37+.96*skySide)+eb);
  }
}

// Span rasterization avoids filling the bounding squares of long diagonal ropes.
// Affine interpolation is exact for reciprocal eye depth.
let clippedIdx=new Int32Array(6), poly=new Int32Array(6)
function clippedTriangle(pixels,width,height,a,b,c,cull){
 if(!Z[a]&&!Z[b]&&!Z[c])return
 let n=0
 for(let i=0;i<3;i++){
  const u=i===0?a:i===1?b:c,v=i===0?b:i===1?c:a
  if(Z[u])poly[n++]=u
  if(!!Z[u]!==!!Z[v]){
   const j=maxVerts-1-i,t=(nearPlane-DZ[u])/(DZ[v]-DZ[u])
   X[j]=(1+(DX[u]+(DX[v]-DX[u])*t)/nearPlane)*width*.5-.5
   Y[j]=(1-(DY[u]+(DY[v]-DY[u])*t)/nearPlane)*height*.5-.5
   Z[j]=1/nearPlane
   R[j]=R[u]+(R[v]-R[u])*t;G[j]=G[u]+(G[v]-G[u])*t;B[j]=B[u]+(B[v]-B[u])*t
   poly[n++]=j
  }
 }
 clippedIdx[0]=poly[0];clippedIdx[1]=poly[1];clippedIdx[2]=poly[2]
 clippedIdx[3]=poly[0];clippedIdx[4]=poly[2];clippedIdx[5]=poly[3]
 if(n>=3)draw(pixels,width,height,clippedIdx,0,n===4?6:3,cull)
}
function draw(pixels,width,height,idx,first,last,cull) {
  for(let i=first;i+2<last;i+=3){
    let a=idx?idx[i]:i,b=idx?idx[i+1]:i+1,c=idx?idx[i+2]:i+2;
    if(!Z[a] || !Z[b] || !Z[c]){if(nearPlane&&idx!==clippedIdx)clippedTriangle(pixels,width,height,a,b,c,cull);continue}
    let sign=cull,tmp;
    if(Y[b]<Y[a]){tmp=a;a=b;b=tmp;sign=-sign;}
    if(Y[c]<Y[b]){tmp=b;b=c;c=tmp;sign=-sign;}
    if(Y[b]<Y[a]){tmp=a;a=b;b=tmp;sign=-sign;}
    const ay=Y[a],by=Y[b],cy=Y[c];
    const y0=Math.max(0,Math.ceil(ay)),y1=Math.min(height-1,Math.floor(cy));
    if(y0>y1)continue;
    const ax=X[a],bx=X[b],cx=X[c];
    if(Math.ceil(Math.min(ax,bx,cx))>Math.floor(Math.max(ax,bx,cx)))continue;
    const dx=bx-ax,dy=by-ay,ex=cx-ax,ey=cy-ay,area=dx*ey-ex*dy;
    if(sign*area>0 || Math.abs(area)<1e-7)continue;
    const inv=1/area;
    const tx=ey*inv,ty=-ex*inv,ux=-dy*inv,uy=dx*inv;
    const ab=dy?dx/dy:0,bc=cy>by?(cx-bx)/(cy-by):0,ac=ex/ey;
    const za=Z[a],dz=Z[b]-za,ez=Z[c]-za;
    const zx=dz*tx+ez*ux,zy=dz*ty+ez*uy;
    const ra=R[a],ga=G[a],ba=B[a];
    let scan=dbPass&&dbKind[a]!==6&&dbKind[a]!==7&&dbKind[a]!==10&&Math.abs(area)>7
    let su,sv,du,dv,eu,ev,ox,oy,base,contrast
    if(scan){
      const k=dbKind[a],i=a*3,j=b*3,h=c*3
      let ax=Math.abs(dbNormals[i]),ay=Math.abs(dbNormals[i+1]),az=Math.abs(dbNormals[i+2])
      let m=ax>az&&ax>ay?2:0,n=ay>az&&ay>ax?2:1
      if(k===1&&n===1){let v=m;m=n;n=v}
      let scale=k===1?152:186
      su=dbPos[i+m]*scale;sv=dbPos[i+n]*scale
      du=dbPos[j+m]*scale-su;dv=dbPos[j+n]*scale-sv
      eu=dbPos[h+m]*scale-su;ev=dbPos[h+n]*scale-sv
      ox=k===5||k===4||k===8?259:3;oy=k===4||k===8||k===1?3:259
      base=k===1?90:k===5?123:77
      contrast=k===1?.0037:.0027
    }
    const dr=R[b]-ra,dg=G[b]-ga,db=B[b]-ba;
    const er=R[c]-ra,eg=G[c]-ga,eb=B[c]-ba;
    for(let y=y0;y<=y1;y++){
      const yy=y-ay,one=ax+yy*ac,other=y<by?ax+yy*ab:bx+(y-by)*bc;
      const l=Math.max(0,Math.ceil(Math.min(one,other)));
      const r=Math.min(width-1,Math.floor(Math.max(one,other)));
      const end=y*width+r;
      let xx=l-ax,z=za+zx*xx+zy*yy;
      for(let q=y*width+l;q<=end;q++,xx++,z+=zx){
        if(z<=depth[q])continue;
        depth[q]=z;
        const t=tx*xx+ty*yy,u=ux*xx+uy*yy;
        let f=1
        if(scan){
          let x=Math.min(249,Math.abs(((su+du*t+eu*u+65536|0)&511)-256)),y=Math.min(249,Math.abs(((sv+dv*t+ev*u+65536|0)&511)-256))
          f=Math.min(1.22,Math.max(.76,1+(scanPixels[((x+ox+(oy+y)*512)<<2)+1]-base)*contrast))
        }
        pixels[q]=0xff000000 | (Math.min(253,(ba+db*t+eb*u)*f+.5)<<16)
          | (Math.min(253,(ga+dg*t+eg*u)*f+.5)<<8) | (Math.min(253,(ra+dr*t+er*u)*f+.5)|0);
      }
    }
  }
}

// In the fallback, reconstruct the floor from reciprocal camera depth so
// wood grain, light patches and window mullions stay locked to world space.
const grain=new Float32Array(65536);
let grainSeed=92191;
for(let i=0;i<grain.length;i++)grain[i]=(grainSeed=Math.imul(grainSeed,1664525)+1013904223|0)/2147483648;
function litByte(k){return (k<211?k:255-1936/(k-167))|0}
function floorLight(p,w,h,camera,id){
  const m=camera.matrixWorld.elements,proj=camera.projectionMatrix.elements;
  const sx=2/w/proj[0],sy=2/h/proj[5],x0=(1/w-1+proj[8])/proj[0];
  for(let i=0;i<h;i++){
    const y=(1+proj[9])/proj[5]-(i+.5)*sy,
      ax=m[0]*x0+m[4]*y-m[8],ay=m[1]*x0+m[5]*y-m[9],az=m[2]*x0+m[6]*y-m[10];
    for(let j=0,q=i*w;j<w;j++,q++){
      const inv=depth[q];if(!inv)continue;
      const v=j*sx,py=ay+m[1]*v+m[13]*inv;
      if(py<-.012*inv||py>.057*inv)continue;
      const x=m[12]+(ax+m[0]*v)/inv,z=m[14]+(az+m[2]*v)/inv;
      let penumbra=0;
      if(id===0||id===2){
        const u=(x+(id===0?5.4:4.6))*.49,t=z-u*.42857;
        const bars=Math.min(1,16*Math.abs(t-Math.floor(t)-.5),13*Math.abs((u-1.17)*1.24-Math.round((u-1.17)*1.24)));
        const fade=id===0?Math.max(0,Math.min(1,(2.13-Math.abs(t))*5,(u-1.17)*8,(4-u)*8)):1;
        penumbra=bars*fade*(id===0?1:.63);
      }else if(id===3){
        const u=x-1.7,t=z+1.44;
        penumbra=Math.max(0,Math.min(1,(2-u*u-t*t)*1.55))*Math.min(1,Math.abs(u*t*(u*u-3*t*t)*(3*u*u-t*t))*11);
      }else{
        const t=z+3.7;
        penumbra=Math.max(0,Math.min(1,2-(x-.31*t)**2-(.47*t-2.59)**2));
      }
      const a=grain[((x*121|0)+257*(z*127|0))&65535],
        b=grain[((x*(id<2?6:23)|0)+257*(z*(id<2?132:31)|0))&65535];
      const grainScale=Math.min(1,3*inv);
      const f=1+(a*.022+b*.039)*grainScale+(id===2 ? .094 : .21)*penumbra;
      const c=p[q],g=penumbra*(id===1?9:21);
      const r=litByte((c&255)*f+g),u=litByte((c>>8&255)*f+g*.89);
      const blue=litByte((c>>16&255)*f+penumbra*(id===1?26:11));
      p[q]=0xff000000|(blue<<16)|(u<<8)|r;
    }
  }
}
// Blend silhouette coverage and keep a soft contact line in occluded gaps.
function contours(p,width,height,threshold){
  for(let y=1;y<height-1;y++){
    const end=(y+1)*width-1;
    for(let q=y*width+1;q<end;q++){
      const z=depth[q],l=depth[q-1],r=depth[q+1],a=depth[q-width],b=depth[q+width];
      if(!z) {
        if(l||r||a||b){
          const n=(l>0)+(r>0)+(a>0)+(b>0);
          const color=p[l?q-1:r?q+1:a?q-width:q+width];
          p[q]=((n*23)<<24)|(color&0xffffff);
        }
        continue;
      }
      const d=Math.min(l,r,a,b);
      if(d>=z*threshold)continue;
      const f=d===0?1:.965, col=p[q];
      const alpha=d?255:255-20*((!l)+(!r)+(!a)+(!b));
      p[q]=(alpha<<24)|(((col>>16&255)*f)<<16)|(((col>>8&255)*f)<<8)|(((col&255)*f)|0);
    }
  }
}

export function raster(T,scene,camera,width,height,night=0){
  envPixels=scene.userData?.matte;scanPixels=scene.userData?.scan;
  width=Math.floor(width);height=Math.floor(height);
  const data=new Uint8ClampedArray(width*height*4);
  const pixels=new Uint32Array(data.buffer);
  if(depth.length<width*height)depth=new Float32Array(width*height);
  else depth.fill(0,0,width*height);
  scene.updateMatrixWorld(true);
  camera.updateMatrixWorld(true);
  const vp=new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  const mvp=new T.Matrix4(),normal=new T.Matrix3(),inst=new T.Matrix4(),tint=new T.Color();
  const frustum=new T.Frustum().setFromProjectionMatrix(vp);
  const sphere=new T.Sphere();
  const persp=!!camera.isPerspectiveCamera;nearPlane=persp?camera.near:0;
  scene.traverseVisible(obj=>{
    if(!obj.isMesh || !obj.geometry?.attributes?.position || !obj.layers.test(camera.layers))return;
    const g=obj.geometry,mat=obj.material,range=g.drawRange;
    const batch=geometry(g),len=batch.index?batch.index.length:batch.count;
    const count=obj.isInstancedMesh?obj.count:1;
    const groups=Array.isArray(mat)?g.groups:null;
    for(let k=0;k<count;k++){
      let model=obj.matrixWorld, color=null;
      if(obj.isInstancedMesh){
        obj.getMatrixAt(k,inst);inst.premultiply(model);model=inst;
        if(obj.instanceColor){obj.getColorAt(k,tint);color=tint;}
      }
      if(obj.frustumCulled && g.boundingSphere &&
          !frustum.intersectsSphere(sphere.copy(g.boundingSphere).applyMatrix4(model)))continue;
      mvp.multiplyMatrices(vp,model);
      normal.getNormalMatrix(model);
      const orientation=model.determinant()<0?-1:1;
      for(let j=0;j<(groups?groups.length:1);j++){
        const group=groups?.[j],material=group?mat[group.materialIndex]:mat;
        if(!material?.visible || material.opacity<.6)continue;
        const start=Math.max(group?.start||0,range.start);
        const end=Math.min(len,group?group.start+group.count:len,range.start+range.count);
        if(end<=start)continue;
        const cull=material.side===T.DoubleSide?0:material.side===T.BackSide?-orientation:orientation;
        project(batch,material,mvp.elements,normal.elements,camera.matrixWorld.elements,
          width,height,persp,+night,color);
        draw(pixels,width,height,batch.index,start,end,cull);
      }
    }
  });
  if(persp&&scene.userData?.roomIndex!=null)floorLight(pixels,width,height,camera,scene.userData.roomIndex);
  contours(pixels,width,height,persp?.988:.99925);
  return data;
}
