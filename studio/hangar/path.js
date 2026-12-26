// Navigation runs entirely in the horizontal plane, in metres.
// Clearance is applied to the furniture once, not on every camera update.
// The corridor rail projects .22 m from the wall and has a .04 m radius.
const margin=.28, threshold=12.5, tube=2.64-.22-.04-margin;
const limits=[-12.3,12.5,-18.2,25.6];
const solids=[];
function furniture(x,z,w,d,corner=0){
  const r=corner ? corner+margin : 0;
  solids.push({x,z,w:w+margin-r,d:d+margin-r,r});
}
for(const side of [-1,1]){
  for(const z of [1.5,-11.7])furniture(side*5.65,z,1.85,3.1,1.03);
  furniture(side*6,8.5,1.3,1.25);
  furniture(side*8.2,-17.6,8.35/2,.36);
  // Bronze column feet. Close off the tiny inaccessible pockets between
  // the last pair of columns and the end wall.
  for(const z of [-17.4,-8.84,3.3,11.7])furniture(side*11.9,z,.58,.58,.58);
  furniture(side*12.3,12.1,.4,.4);
}
furniture((8.75+13)/2,(-8.35+.35)/2,(13-8.75)/2,(8.35+.35)/2);

export function free(x,z){
  if(!(x>=limits[0]&&x<=limits[1]&&z>=limits[2]&&z<=limits[3]))return false;
  if(z>threshold&&Math.abs(x)>tube)return false;
  for(const b of solids){
    const u=Math.max(0,Math.abs(x-b.x)-b.w),v=Math.max(0,Math.abs(z-b.z)-b.d);
    if(u*u+v*v<=b.r*b.r)return false;
  }
  return true;
}

// Exact slab and endcap tests avoid skipping thin slivers of an obstacle,
// including when a single destination spans the whole terminal.
function crossesRect(x,z,dx,dz,w,d){
  let enter=0,exit=1;
  if(dx===0){if(Math.abs(x)>w)return false}
  else {
    const a=(-w-x)/dx,b=(w-x)/dx;
    enter=Math.max(enter,Math.min(a,b));exit=Math.min(exit,Math.max(a,b));
  }
  if(dz===0){if(Math.abs(z)>d)return false}
  else {
    const a=(-d-z)/dz,b=(d-z)/dz;
    enter=Math.max(enter,Math.min(a,b));exit=Math.min(exit,Math.max(a,b));
  }
  return enter<=exit;
}
function clear(x,z,ex,ez){
  const dx=ex-x,dz=ez-z;
  if((z>threshold)!==(ez>threshold)){
    const atMouth=x+dx*(threshold-z)/dz;
    if(Math.abs(atMouth)>tube)return false;
  }
  for(const b of solids){
    const u=x-b.x,v=z-b.z;
    if(!crossesRect(u,v,dx,dz,b.w+b.r,b.d+b.r))continue;
    if(!b.r||crossesRect(u,v,dx,dz,b.w,b.d+b.r)||crossesRect(u,v,dx,dz,b.w+b.r,b.d))return false;
    for(let i=-1;i<=1;i+=2)for(let j=-1;j<=1;j+=2){
      const a=u-b.w*i,c=v-b.d*j;
      const t=Math.max(0,Math.min(1,-(a*dx+c*dz)/(dx*dx+dz*dz||1)));
      if((a+t*dx)**2+(c+t*dz)**2<=b.r*b.r)return false;
    }
  }
  return true;
}

export function slide(x,z,dx,dz){
  if(!Number.isFinite(dx+dz)||!free(x,z))return [x,z];
  if(free(x+dx,z+dz)&&clear(x,z,x+dx,z+dz))return [x+dx,z+dz];
  // Approach the first hit, then keep the tangential part of the step.
  let lo=0,hi=1;
  for(let i=0;i<14;i++){
    const t=(lo+hi)/2,px=x+dx*t,pz=z+dz*t;
    if(free(px,pz)&&clear(x,z,px,pz))lo=t;
    else hi=t;
  }
  x+=dx*lo;z+=dz*lo;dx*=1-lo;dz*=1-lo;
  for(const b of solids){
    if(!b.r)continue;
    const u=x-b.x,v=z-b.z;
    const nx=u-Math.max(-b.w,Math.min(u,b.w)),nz=v-Math.max(-b.d,Math.min(v,b.d));
    const len=nx*nx+nz*nz;
    if(len>(b.r+.0001)**2||len===0)continue;
    const dot=(nx*dx+nz*dz)/len;
    const px=x+dx-nx*dot,pz=z+dz-nz*dot;
    if(free(px,pz)&&clear(x,z,px,pz))return [px,pz];
  }
  if(free(x+dx,z)&&clear(x,z,x+dx,z))x+=dx;
  if(free(x,z+dz)&&clear(x,z,x,z+dz))z+=dz;
  return [x,z];
}

// Corners of a circumscribed polygon let the pedestrian take a tangent
// around an upholstered corner without previewing impossible shortcuts.
let graph;
function waypoints(){
  const pts=[[-tube+.04,threshold-.04],[tube-.04,threshold-.04]];
  for(const b of solids){
    const count=b.r?3:1,step=Math.PI/(2*count),r=(b.r+.025)/Math.cos(step/2);
    for(const i of [-1,1])for(const j of [-1,1])for(let n=0;n<count;n++){
      const a=(n+.5)*step;
      const x=b.x+i*(b.w+r*Math.cos(a)),z=b.z+j*(b.d+r*Math.sin(a));
      if(free(x,z))pts.push([x,z]);
    }
  }
  const edges=pts.map(()=>[]);
  for(let i=0;i<pts.length;i++){
    const [x,z]=pts[i];
    for(let j=0;j<i;j++){
      const [ex,ez]=pts[j];
      if(!clear(x,z,ex,ez))continue;
      const dist=Math.hypot(ex-x,ez-z);
      edges[i].push([j,dist]);edges[j].push([i,dist]);
    }
  }
  return {pts,edges};
}
export function route(x,z,endX,endZ){
  if(!free(x,z)||!free(endX,endZ))return [];
  const end=[endX,endZ];
  if(clear(x,z,endX,endZ))return [end];
  const {pts,edges}=graph||(graph=waypoints());
  const n=pts.length,used=new Uint8Array(n),prev=new Int16Array(n).fill(-1);
  const cost=pts.map(([a,b])=>clear(x,z,a,b)?Math.hypot(x-a,z-b):Infinity);
  const h=pts.map(([a,b])=>Math.hypot(endX-a,endZ-b));
  for(let k=0;k<n;k++){
    let best=Infinity,i=-1;
    for(let j=0;j<n;j++){
      const score=cost[j]+h[j];
      if(!used[j]&&score<best){best=score;i=j}
    }
    if(i<0)break;
    const [a,b]=pts[i];
    if(clear(a,b,endX,endZ)){
      const steps=[end];
      for(let p=i;p>=0;p=prev[p])steps.push(pts[p].slice());
      return steps.reverse();
    }
    used[i]=1;
    for(const [j,len] of edges[i]){
      const dist=cost[i]+len;
      if(!used[j]&&dist<cost[j]){prev[j]=i;cost[j]=dist}
    }
  }
  return [];
}
