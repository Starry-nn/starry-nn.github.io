// A five-wheel brass movement. The countershafts mesh at the pitch circle
// of the main wheel. The initial phases put the tips between opposing teeth.
export function kinetics(T,scene){
 const {PI,sin,cos,sqrt,atan2}=Math,TAU=2*PI,
  gold=0xfec769,ochre=0xde832f,bronze=0x98522d,edge=0xffdb84,copper=0xc16b37,
  amber=0xf18e30,cherry=0x972c24,blue=0x234856,deep=0x163039,patina=0x257572,mint=0x5fc3b6,ink=0x221d28;
 const V=(...a)=>new T.Vector3(...a),tones={},cube=new T.BoxGeometry(),nut=new T.IcosahedronGeometry(1,0),cut=new T.OctahedronGeometry(1);
 const group=(p,x=0,y=0,z=0)=>{let g=new T.Group();p.add(g);g.position.set(x,y,z);return g};
 const paint=c=>{let m=new T.MeshBasicMaterial({color:c,side:T.DoubleSide});m.userData.baked=true;return m};
 const root=group(scene),draw=(p,geo,c,x=0,y=0,z=0)=>{
  let a=new T.Mesh(geo,tones[c]??=paint(c));a.position.set(x,y,z);p.add(a);return a
 };
 function box(p,x,y,z,w,h,d,c,a){
  let m=draw(p,cube,c,x,y,z);m.rotation.z=a||0;m.scale.set(w,h,d);return m
 }
 function dot(p,x,y,z,r,c,ry=r,rz=r){
  let m=draw(p,nut,c,x,y,z);m.scale.set(r,ry,rz);return m
 }
 function disk(p,z,r,d,c,n=24){
  let m=draw(p,new T.CylinderGeometry(r,r,d,n),c,0,0,z);m.rotation.x=PI/2;return m
 }
 function tor(p,z,r,d,c,n=32){return draw(p,new T.TorusGeometry(r,d,5,n),c,0,0,z)}
 function poly(p,z,xy,depth,c){
  let a=new T.Shape(xy.map(q=>new T.Vector2(...q)));
  return draw(p,new T.ExtrudeGeometry(a,{depth,bevelEnabled:false}),c,0,0,z)
 }
 // Consolidate mechanical subassemblies once for both WebGL and software rendering.
 function bake(source,p,x=0,y=0,z=0){
  let pos=[],nor=[],col=[],idx=[],n=V(),v=V(),nm=new T.Matrix3();
  source.updateMatrixWorld(true);
  source.traverse(o=>{
   if(!o.isMesh)return;
   const M=o.matrixWorld,geom=o.geometry,a=geom.attributes.position,b=geom.attributes.normal,
    c=o.material.color,base=pos.length/3,faces=geom.index?.array;
   nm.getNormalMatrix(M);
   for(let i=0;i<a.count;i++){
    v.fromBufferAttribute(a,i).applyMatrix4(M); n.fromBufferAttribute(b,i).applyMatrix3(nm).normalize();
    const front=Math.max(0,n.z),light=.46+.438*front+.206*n.y-.126*n.x,
     grain=.975+.044*cos(v.x*29+v.y*19)+.032*sin(v.x*53-v.z*59),l=light*grain,shine=Math.max(0,(-.302*n.x+.49*n.y+.812*n.z))**16;
    pos.push(v.x,v.y,v.z);nor.push(n.x,n.y,n.z);
    col.push(c.r*l+.154*shine,c.g*l+.105*shine,c.b*l+.057*shine)
   }
   for(let i=0;i<(faces?.length??a.count);i++)idx.push(base+(faces?faces[i]:i))
  });
  const geo=new T.BufferGeometry();geo.setIndex(idx);
  for(let [k,arr] of [['position',pos],['normal',nor],['color',col]])geo.setAttribute(k,new T.Float32BufferAttribute(arr,3));
  let m=paint(0xffffff);m.vertexColors=true;
  let a=new T.Mesh(geo,m);p.add(a);a.position.set(x,y,z);return a
 }
 function wheel(teeth,r,x,y,accent,body,isMain=false){
  let stage=new T.Group(),step=TAU/teeth,rootR=r-.089,outR=r+.074,innerR=rootR*(isMain?.833:.781);
  let profile=new T.Shape(),hole=new T.Path();
  for(let j=0;j<teeth;j++){
   // Flat-bottomed dedendum and eased shoulders on each involute-inspired tooth.
   for(let [f,rad] of [[-.5,rootR],[-.299,rootR],[-.227,r+.017],[-.159,outR],[.159,outR],[.227,r+.017],[.299,rootR]]){
    let a=(j+f)*step,X=rad*cos(a),Y=rad*sin(a);
    if(!j&&f===-.5)profile.moveTo(X,Y);else profile.lineTo(X,Y)
   }
  }
  profile.closePath();hole.absarc(0,0,innerR,0,TAU,true);profile.holes.push(hole);
  draw(stage,new T.ExtrudeGeometry(profile,{depth:.104,bevelSegments:1,bevelThickness:.008,bevelSize:.006,curveSegments:teeth}),body,0,0,-.052);
  tor(stage,.062,innerR+.008,.016,edge,teeth*2);
  tor(stage,.062,rootR-.024,.013,bronze,teeth*2);
  const dial=(innerR+rootR)*.5;
  if(isMain){
   // Enamel registers set into the brass annulus.
   for(let j=0;j<teeth;j++){
    let a=j*step;
    let panel=new T.RingGeometry(innerR+.052,rootR-.054,4,1,a-.067,.134);
    draw(stage,panel,j%3===0?blue:accent,0,0,.064);
    dot(stage,dial*cos(a+.086),dial*sin(a+.086),.068,.024,bronze);
    if(!(j%3))box(stage,dial*cos(a),dial*sin(a),.074,.062,.062,.018,gold,a+PI/4)
   }
  }else{
   for(let j=0;j<teeth;j++){
    let a=j*step;dot(stage,dial*cos(a),dial*sin(a),.064,.02,accent)
   }
  }
  const count=isMain?8:6;
  for(let i=0;i<count;i++){
   let a=i*TAU/count,q=group(stage);
   q.rotation.z=a;
   // Swept ribs lighten the cast wheel and expose the lamp behind it.
   const scale=isMain?1:.49;
   let span=innerR+.039,base=span*.131;
   let w=scale*.129;
   poly(q,-.044,[[base,-w*1.25],[.41*span,-w*.86],[.71*span,-w*.61],[span-.063,-w*.934],[span,-w*1.427],[span,w*1.427],[span-.063,w*.934],[.71*span,w*.61],[.41*span,w*.86],[base,1.25*w]],.096,body);
   poly(q,.053,[[.27*span,-w*.668],[.81*span,-w*.321],[span*.943,0],[.81*span,w*.321],[.27*span,w*.668]],.021,accent);
   box(q,.652*span,0,.084,span*.488,.015,.016,edge);
   dot(q,.89*span,0,.084,.046*scale,gold);
   if(isMain){
    let t=PI/count;
    poly(q,-.027,[[.22,.107],[.428,.084],[.574,.157],[.686,.239],[.603,.23],[.429,.154],[.275,.179]],.061,ochre);
    poly(q,-.027,[[.22,-.107],[.428,-.084],[.574,-.157],[.686,-.239],[.603,-.23],[.429,-.154],[.275,-.179]],.061,ochre);
    dot(q,.561*cos(t),.561*sin(t),.04,.056,edge);
    if(!(i%2))box(q,1.493,0,.066,.118,.049,.018,gold)
   }
  }
  const boss=isMain?.456:r*.375;
  disk(stage,.023,boss,.131,bronze,32);disk(stage,.098,boss*.949,.063,body);
  disk(stage,.134,boss*.835,.029,blue);tor(stage,.149,boss*.825,.011,edge,28);
  for(let i=0;i<count;i++)dot(stage,boss*.697*cos(i*TAU/count),boss*.697*sin(i*TAU/count),.157,boss*.081,gold);
  disk(stage,.155,boss*.521,.062,ochre,12);
  disk(stage,.193,boss*.411,.046,accent,12);
  if(isMain){
   let star=[];
   for(let j=0;j<16;j++){let t=j*PI/8,f=j%2?.085:j%4?.174:.245;star.push([f*cos(t),f*sin(t)])}
   poly(stage,.218,star,.038,edge);
  }else disk(stage,.228,boss*.231,.032,edge,6);
  return bake(stage,root,x,y,-3.058)
 }
 const master=wheel(36,1.5,0,2.23,patina,0xeb9e40,true);
 const planets=[];
 for(let s of [-1,1])for(let [n,dx,y,c,face] of [[18,1.74,3.657,0x813626,0xe58246],[13,1.608,.977,0x256b6a,0xc68646]]){
  let angle=atan2(y-2.23,s*dx),p=wheel(n,n/24,s*dx,y,c,face);
  planets.push([p,angle+PI+PI/n+36/n*angle,-36/n])
 }
 const jewel=draw(root,new T.SphereGeometry(.102,14,8),0xffa645,0,2.23,-2.792);
 jewel.scale.z=.44;
 const g=new T.Group();
 poly(g,0,[[-.118,-.025],[.024,-.02],[.402,0],[.024,.02],[-.118,.025]],.01,cherry);
 disk(g,.012,.048,.031,ink,12);disk(g,.036,.032,.02,amber,12);
 let hand=bake(g,root,-2.72,1.738,-1.738);
 // Counter-rotating armillary cage and faceted lake-fire suspended above the burner.
 const light=group(root,3.277,2.108,-2.628),crystal=group(light);
 const tonesBlue=[0x299cd2,0x94ffff,0x67d7ef,0x35e9ee,0x144d98,0x71ffff];
 let prism=new T.Group();
 for(let i=0;i<8;i++){
  let a=i*PI/4,b=(i+1)*PI/4;
  const v=(t,h,r)=>[r*cos(t),h,r*sin(t)];
  let geo=new T.BufferGeometry(),top=[0,.308,0],bottom=[0,-.319,0],
   A=v(a,.071,.149),B=v(b,.071,.149),C=v(b+.21,-.107,.135),D=v(a+.21,-.107,.135);
  geo.setAttribute('position',new T.Float32BufferAttribute([...top,...A,...B,...A,...B,...D,...D,...B,...C,...C,...D,...bottom],3));geo.computeVertexNormals();
  draw(prism,geo,tonesBlue[i%6])
 }
 const gem=bake(prism,crystal);
 let hoops=[];
 for(let i=0;i<3;i++){
  let q=new T.Group(),r=.261+i*.047;
  tor(q,0,r,.014,i===1?0x8dffff:gold,36);
  for(let j=0;j<4;j++)dot(q,r*sin(j*PI/2),r*cos(j*PI/2),0,.027,i===1?0xffef86:0x9cffff);
  hoops.push(bake(q,light))
 }
 const sparks=[];
 for(let i=0;i<16;i++){
  let q=draw(light,cut,i%2?0xffeca7:0x77ffff);sparks.push(q)
 }
 // Steam puffs leave both pressure relief pipes. Opaque, tapered wisps are
 // also legible in the canvas renderer, which has no alpha-blended volumes.
 const vents=[];
 for(let [x,y,z,sign] of [[3.867,3.705,-2.457,1],[-3.698,2.745,-2.42,-1]]){
  let p=group(root,x,y,z);
  for(let i=0;i<4;i++){
   let cloud=new T.Group();
   for(let k=0;k<7;k++){
    let a=k*2.39996;
    dot(cloud,.323*cos(a),.078*k-.216,.41*sin(a),.422,k%2?0xadd1cf:0xcbd9cc,.45,.418)
   }
   let o=bake(cloud,p);
   vents.push({o,i,sign})
  }
 }
 // Six return pistons close the loop between the lower manifolds.
 const base=new T.Group(),rams=[];
 for(let s of [-1,1]){
  for(let i=0;i<3;i++){
   let x=s*(1.77+.3*i),z=-2.636;
   const sleeve=group(base,x,1.091,z);
   sleeve.rotation.x=-PI/2;
   disk(sleeve,.004,.105,.298,blue,12);
   for(let h of [-.134,.089,.149])disk(sleeve,h,.122,.047,gold,12);
   disk(sleeve,.189,.097,.043,bronze,12);
   const piston=new T.Group(),axis=group(piston);
   axis.rotation.x=-PI/2;
   disk(axis,0,.043,.398,0xb5b7a9,10);
   disk(axis,.164,.083,.071,copper,10);
   disk(axis,.213,.065,.04,ochre,10);
   dot(axis,0,0,.231,.04,edge);
   const m=bake(piston,root,x,1.241,z);rams.push([m,i*TAU/3+s*PI*.5])
  }
  for(let j of [-1,1]){
   let x=s*4.793,z=.281+s*j*2.533;
   box(base,x,.145,z,.58,.29,.596,blue);
   box(base,x,.053,z,.614,.071,.628,bronze);
   for(let side of [-1,1])box(base,x-s*.309,.445,z+side*.201,.034,.805,.043,bronze)
  }
 }
 bake(base,root)
 let phase=0,momentum=-1,pressure=-1;
 return (t,s,food,dt)=>{
  const delta=Math.min(.12,Math.max(0,dt??.0166667)),running=s.motor?1:0,hot=running||s.pressure||s.valve?1:0;
  if(momentum<0)momentum=running;
  if(pressure<0)pressure=hot;
  momentum+=(running-momentum)*(1-Math.exp(-2.1*delta));
  pressure+=(hot-pressure)*(1-Math.exp(-3*delta));
  phase-=delta*(.058+momentum*.518);
  master.rotation.z=phase;
  for(const [ram,offset] of rams)ram.position.y=1.292+.081*sin(phase*7+offset);
  for(const [wheel,a,f] of planets)wheel.rotation.z=a+phase*f;
  hand.rotation.z=3.13-1.623*pressure+.053*sin(t*3.6)+.017*sin(t*14)+momentum*.092*cos(phase*8);
  jewel.material.color.setHex(running?0x8dfbff:0xffae46);
  jewel.scale.x=jewel.scale.y=.91+.074*cos(t*3.5)+momentum*.14;
  let spin=-phase*3.4+t*.398;
  crystal.rotation.y=spin;crystal.position.y=.03*sin(2.3*t);
  gem.material.color.setRGB(1,1+.67*momentum+.23*cos(t*2.6),1.23+momentum);
  hoops.forEach((q,i)=>{
   q.rotation.set(.842*sin(i*1.83+spin),i*1.449+spin*(i%2?1:-1),spin*.624+i)
  });
  sparks.forEach((o,i)=>{
   let a=i*2.4+spin,u=(i/16+t*.31-phase*.28)%1,r=.286+.161*cos(i*2.31)**2;
   o.position.set(r*sin(a),u*.678-.339,r*cos(a));
   let size=(.011+.012*momentum)*sin(u*PI);
   o.scale.set(size,size*1.631,size)
  });
  for(let {o,i,sign} of vents){
   let k=(i*.25+t*.485-phase*.32+(sign>0?.14:.61))%1;
   let radius=.033+(.081+.056*momentum)*k;
   radius*=Math.min(1,(1-k)*4)*Math.min(1,k*12);
   o.position.set(sign*(.32*k*k+.027*sin(14*k+sign)),k*(.83+.414*momentum),.134*k);
   o.rotation.set(k*3.4,i+k*2.8,sign*k*.8);
   o.scale.set(radius,radius*1.294,radius)
  }
 }
}
