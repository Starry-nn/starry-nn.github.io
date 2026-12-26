// Build once per room. Orthographic depth from each room's main opening,
// indexed in the projection plane of that opening in the shader.
function roomDepth(T,mesh,id){
 const size=512, geo=mesh.geometry,p=geo.attributes.position.array,idx=geo.index.array
 const u=new Float32Array(p.length/3),v=new Float32Array(u.length),depth=new Float32Array(u.length)
 const map=new Uint8Array(size*size*4)
 for(let i=0,j=0;i<u.length;i++,j+=3){
  let x=p[j],y=p[j+1],z=p[j+2],a,b
  if(id===3){a=x+(y-5)*.34;b=z-(y-5)*.32-.157}
  else if(id===1){a=x-(z+3.7)*.31;b=y+(z+3.7)*.47-2.59}
  else{let d=x+(id===0?5.4:4.6);a=z-d*.21;b=y+d*.49-3.6}
  u[i]=(a/12+.5)*size-.5;v[i]=(b/9+.5)*size-.5;depth[i]=y
 }
 for(let k=0;k<idx.length;k+=3){
  const a=idx[k],b=idx[k+1],c=idx[k+2],Y=depth[a]
  if(Y<=.012&&depth[b]<=.012&&depth[c]<=.012)continue
  if(id===3&&Y>5.04||id===1&&p[a*3+2]<-3.73)continue
  const ax=u[a],ay=v[a],bx=u[b]-ax,by=v[b]-ay,cx=u[c]-ax,cy=v[c]-ay,den=bx*cy-cx*by
  if(Math.abs(den)<.001)continue
  const left=Math.max(0,Math.ceil(Math.min(ax,u[b],u[c]))),right=Math.min(size-1,Math.floor(Math.max(ax,u[b],u[c])))
  const lo=Math.max(0,Math.ceil(Math.min(ay,v[b],v[c]))),hi=Math.min(size-1,Math.floor(Math.max(ay,v[b],v[c])))
  const db=depth[b]-Y,dc=depth[c]-Y
  for(let j=lo;j<=hi;j++)for(let i=left;i<=right;i++){
   let s=((i-ax)*cy-(j-ay)*cx)/den,t=((j-ay)*bx-(i-ax)*by)/den
   if(s<0||t<0||s+t>1)continue
   const h=Math.round((Y+db*s+dc*t)*42),l=(i+j*size)*4
   if(h>map[l])map[l]=h
  }
 }
 const tex=new T.DataTexture(map,size,size)
 tex.magFilter=tex.minFilter=T.LinearFilter;tex.needsUpdate=true
 return tex
}
// The room meshes store irradiance baked from geometry. Add the directional
// component here, in world space, so the finish changes with the player's view.
let workshopGrain
function chamber(T,scene,id){
 const clock={value:0},depth=roomDepth(T,scene.children[0],id)
 if(!workshopGrain){
  let bytes=new Uint8Array(256*256*4),seed=9284
  for(let i=0;i<bytes.length;i++)bytes[i]=(seed=Math.imul(seed,1664525)+1013904223)>>>24
  const v=workshopGrain=new T.DataTexture(bytes,256,256)
  v.wrapS=v.wrapT=T.RepeatWrapping;v.magFilter=T.LinearFilter;v.minFilter=T.LinearMipmapLinearFilter
  v.generateMipmaps=true;v.needsUpdate=true
 }
 const lights=[
  ['-5.35,2.83,-.43','-.31,.81,-2.9','2.86,3.41,-2.62','.93,.95,1.','1.,.36,.068'],
  ['.21,3.05,-3.7','2.3,1.6,-2.22','-2.85,1.92,-1.82','.35,.61,1.','1.,.47,.12'],
  ['-4.4,3.5,-1.31','1.75,4.34,-2.56','3.68,2.01,1.4','1.,.94,.74','.62,.87,1.'],
  ['.02,4.88,.18','3.23,2.22,-1.86','-2.75,2.27,-1.42','.92,.84,.65','.09,.64,1.']
 ][id]
 const vignette=[
 `vec2 q=vec2(P.z-(5.4+P.x)*.21,P.y+(5.4+P.x)*.49);
 float cut=(1.-smoothstep(1.99,2.25,abs(q.x)))*smoothstep(1.18,1.27,q.y)*(1.-smoothstep(3.94,4.02,q.y));
 float bars=smoothstep(.016,.074,abs(fract(q.x)-.5))*smoothstep(.018,.078,abs(fract((q.y-1.17)*1.24+.5)-.5));
 key=cut*(.06+.94*bars);
 beam=shaft(P,vec3(-4.97,3.71,-1.19),vec3(1.,-.49,.21),.31)+shaft(P,vec3(-5.,3.52,-.29),vec3(1.,-.49,.21),.16)*.76;
 vec3 hot=P-keyB; c+=vec3(1.,.25,.043)*(.074+.013*sin(uClock*9.)) /(.37+dot(hot,hot));`,
 `vec2 q=P.xy+(P.z+3.7)*vec2(-.31,.47)-vec2(0.,2.59);
 key=(1.-smoothstep(1.25,1.46,length(q)))*smoothstep(.016,.066,abs(abs(q.x)-.836))*smoothstep(.016,.066,abs(abs(q.y)-.337));
 beam=shaft(P,vec3(.33,3.22,-3.59),vec3(.31,-.47,1.),.35)+.58*shaft(P,vec3(-.37,3.47,-3.57),vec3(.31,-.47,1.),.16);`,
 `vec2 q=vec2(P.z-(4.6+P.x)*.21,P.y+(4.6+P.x)*.49);
 float bars=smoothstep(.018,.083,abs(fract(q.x*.5+.5)-.5)*2.)*smoothstep(.012,.055,abs(fract(q.y*.85+.45)-.5));
 key=(.15+.85*bars)*smoothstep(.15,.48,texture2D(uRoomGrain,q*.012).x*.73+texture2D(uRoomGrain,q*.041).z*.27);
 beam=shaft(P,vec3(-4.,3.85,-2.43),vec3(1.,-.49,.21),.31)+.47*shaft(P,vec3(-3.56,4.43,-2.01),vec3(1.,-.49,.21),.61)+.59*shaft(P,vec3(-4.29,3.31,-.37),vec3(1.,-.49,.21),.2);`,
 `vec2 q=P.xz+(P.y-5.)*vec2(.34,-.32)-vec2(0.,.157);
 float ribs=abs(sin(6.*atan(q.y,q.x+.00001)))*length(q);
 key=(1.-smoothstep(1.17,1.46,length(q)))*smoothstep(.01,.125,ribs);
 beam=shaft(P,vec3(-.54,4.92,-.58),vec3(.34,-1.,-.32),.26)+.49*shaft(P,vec3(.74,4.92,.34),vec3(.34,-1.,-.32),.4);`
 ][id]
 const normal=['-1.,.49,-.21','-.31,.47,-1.','-1.,.49,-.21','-.34,1.,.32'][id]
 const code=`
 varying vec3 vRoomPos;
 varying vec3 vRoomNormal;
 uniform sampler2D uRoomGrain,uDepthRoom;
 uniform float uClock;
 // Integrate an oblique shaft through the visible portion of a camera ray.
 float shaft(vec3 p,vec3 origin,vec3 direction,float radius){
   vec3 eye=cameraPosition, V=normalize(p-eye), U=normalize(direction), delta=origin-eye;
   float d=dot(U,V);
   float t=clamp((dot(V,delta)-d*dot(U,delta))/max(.002,1.-d*d),0.,length(p-eye));
   vec3 q=t*V-delta;
   float a=dot(q,U);
   vec3 r=q-a*U;
   return exp(-dot(r,r)/(radius*radius*(1.+max(0.,a)*.18)))*smoothstep(-.3,.25,a)*(1.-smoothstep(2.,8.,a))*smoothstep(.0,.6,t);
 }
 float glint(vec3 R,vec3 L,float gloss){
   float theta=max(0.,dot(R,normalize(L)));
   return (.75*pow(theta,gloss)+.14*pow(theta,gloss*.14))/(1.+dot(L,L)*.035);
 }
 vec3 roomFinish(vec3 c){
   const vec3 keyA=vec3(${lights[0]}), keyB=vec3(${lights[1]}), keyC=vec3(${lights[2]});
   const vec3 sunTint=vec3(${lights[3]}), second=vec3(${lights[4]});
   vec3 P=vRoomPos, V=normalize(cameraPosition-P);
   vec3 N=normalize(vRoomNormal+vec3(.000001)); if(dot(N,V)<0.) N=-N;
   vec3 A=abs(N);
   vec2 uv=vec2(P.x+P.z*A.x,P.y+P.z*A.y);
   vec4 stone=texture2D(uRoomGrain,uv*.049),fine=texture2D(uRoomGrain,uv*.451);
   vec4 grit=texture2D(uRoomGrain,uv*1.54);
   float deck=1.-smoothstep(.001,.012,P.y);
   float wood=${id<2?'max(deck,smoothstep(.035,.16,c.r-c.g)*smoothstep(.006,.054,c.g-c.b)*(1.-smoothstep(.25,.52,c.g)))':'0.'};
   vec2 plank=uv;
   // Vertical panelling changes grain direction at the lower rails.
   if(A.y<.45&&P.y<1.11)plank=plank.yx;
   plank.y+=.007*sin(plank.x*5.+plank.y*21.)+.011*texture2D(uRoomGrain,plank*.022).x;
   float fiber=texture2D(uRoomGrain,plank*vec2(.011,.56)).x;
   fiber+=.68*texture2D(uRoomGrain,plank*vec2(.023,1.37)).y-.84;
   float fleck=dot(vec3(stone.r,fine.g,grit.z)-.5,vec3(.075,.115,.102));
   float metal=${id===3?'mix(.38,.93,smoothstep(.013,.32,c.r))':'smoothstep(.055,.32,c.g-c.b)*smoothstep(.04,.25,c.r-c.b)*(1.-deck)'};
   float leaf=${id===2?'smoothstep(.012,.147,c.g-max(c.r,c.b))':'0.'};
   float water=${id===2?'(1.-smoothstep(.973,1.,length(P.xz-vec2(0.,-.64))))*smoothstep(.032,.12,c.b-c.r)*smoothstep(.47,.52,P.y)*(1.-smoothstep(1.24,1.32,P.y))':'0.'};
   float scratches=texture2D(uRoomGrain,uv*vec2(.08,1.8)).x-.5;
   c*=1.+fleck+fiber*wood*.34+metal*.144*scratches;
   vec3 micro=vec3(fine.rg-.5,grit.b-.5)*.084+(stone.bga-.5)*.041;
   micro.z+=.079*wood*fiber;
   ${id===2?`micro.xz+=water*.23*vec2(sin(length(P.xz-vec2(0.,-.64))*69.-uClock*4.),cos(P.z*44.+uClock*3.));`:''}
   vec3 smoothN=normalize(N+micro),R=reflect(-V,smoothN);
   float fres=pow(1.-clamp(dot(V,smoothN),.0,1.),4.);
   float key,beam;
   ${vignette}
   vec2 suv=(q-vec2(0.,${id===0||id===2?'3.6':'0.'}))/vec2(12.,9.)+.5;
   float bias=P.y+.032;
   float occlusion=.25*(
    smoothstep(.0,.092,texture2D(uDepthRoom,suv+vec2(.001,.0006)).x*6.0714286-bias)+
    smoothstep(.0,.092,texture2D(uDepthRoom,suv-vec2(.001,.0006)).x*6.0714286-bias)+
    smoothstep(.0,.092,texture2D(uDepthRoom,suv+vec2(-.0006,.001)).x*6.0714286-bias)+
    smoothstep(.0,.092,texture2D(uDepthRoom,suv-vec2(-.0006,.001)).x*6.0714286-bias));
   key*=1.-occlusion*.96;
   float ndl=max(dot(smoothN,normalize(vec3(${normal}))),0.);
   float shine=(.068+metal*.54+wood*.031+water*.67+fres*.39)*(1.-leaf*.66);
   float gloss=mix(19.,99.,max(metal,water));
   vec3 lamps=glint(R,keyA-P,gloss*.47)*sunTint+glint(R,keyB-P,gloss)*second+glint(R,keyC-P,gloss)*vec3(1.,.59,.28);
   vec3 tint=mix(vec3(1.),sqrt(max(c,.0)/max(.021,max(c.r,max(c.g,c.b)))),metal*.72);
   vec3 env=mix(vec3(.13,.052,.03),sunTint*.33,smoothstep(-.22,.53,R.y));
   env*=.91+.41*sin(R.x*12.+R.y*6.6);
   // Glossy enamel and brass reflect long bands of skylight.
   float strip=dot(R,vec3(.68,.25,.682))+.047*P.y;
   float panel=1.-smoothstep(.032,.113,abs(strip-.79));
   env+=mix(vec3(.94,.58,.24),sunTint,.63)*panel*.93;
   float clarity=smoothstep(.014,.19,max(c.g,max(c.r,c.b)));
   c*=.881+.163*clarity;
   c*=1.-occlusion*(.15+.18*deck)*ndl;
   c*=1.+sunTint*ndl*(key-.30)*${id===2?'.64':'1.24'};
   c*=1.-metal*.22;
   c+=sunTint*leaf*(.024+.051*key)*(.47+abs(N.x));
   c+=tint*shine*(lamps*1.39+env*(.11+metal*.55+water))*(.32+.68*clarity);
   c+=beam*sunTint*vec3(1.,.91,.72)*${id===3?'.067':'.086'};
   vec3 b=max(c-.66,.0);
   return min(c,vec3(.66))+.34*b/(b+.34);
 }
 `
 function shade(m){
  m.toneMapped=false
  m.customProgramCacheKey=()=> 'room-finish-r3-'+id
  m.onBeforeCompile=s=>{
   s.uniforms.uDepthRoom={value:depth}
   s.uniforms.uRoomGrain={value:workshopGrain}
   s.uniforms.uClock=clock
   s.vertexShader='varying vec3 vRoomPos; varying vec3 vRoomNormal;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    vRoomPos=(modelMatrix*vec4(position,1.)).xyz;
    vRoomNormal=mat3(modelMatrix)*normal;`)
   s.fragmentShader=code+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    diffuseColor.rgb=roomFinish(diffuseColor.rgb);`)
  }
 }
 scene.userData.roomIndex=id
 shade(scene.children[0].material)
 // Smooth the colour bands of the observatory's glass without replacing
 // the modelled moon, stars, leading, lenses and candle flames around it.
 if(id===1){
  const glass=scene.children[1].material
  glass.toneMapped=false
  glass.customProgramCacheKey=()=> 'room-lunar-glass'
  glass.onBeforeCompile=s=>{
   s.vertexShader='varying vec3 vPane;\n'+s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvPane=position;')
   s.fragmentShader='varying vec3 vPane;uniform sampler2D uRoomGrain;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 w=vPane.xy-vec2(0.,2.59);
    if(vPane.z<-3.745&&dot(w,w)<2.411){
      float n=texture2D(uRoomGrain,w*.011).r-.5;
      float f=smoothstep(-1.18,.63,w.y+.069*n);
      vec3 sky=mix(vec3(1.,.511,.319),vec3(.075,.193,.592),f);
      sky=mix(sky,vec3(.012,.029,.136),smoothstep(.29,1.5,w.y));
      float moon=length(w-vec2(.368,.641));
      sky+=vec3(.21,.233,.257)*exp(-moon*moon*2.56);
      float gleam=pow(1.-abs(dot(normalize(cameraPosition-vPane),vec3(0.,0.,1.))),3.);
      diffuseColor.rgb=sky*(1.+.041*n)+vec3(.28,.44,.59)*gleam;
    }`)
   s.uniforms.uRoomGrain={value:workshopGrain}
  }
 }
 let ready=false
 scene.onBeforeRender=()=>{
  clock.value=(performance.now()*.001)%10000
  if(!ready&&id===3){
   for(let piece of scene.children.slice(2))piece.traverse(o=>{if(o.isMesh&&o.material.vertexColors)shade(o.material)})
   ready=true
  }
 }
}

export function loadRoom(T,buf,id){
 let off=0
 function part(glow){
 const [n,s]=new Uint32Array(buf,off,2);off+=8
 const pos=new Int16Array(buf,off,n*3),nor=new Int8Array(buf,off+6*n,n*3),col=new Uint8Array(buf,off+9*n,n*3),idx=new Uint32Array(buf,off+12*n,s)
 off+=12*n+4*s
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(Float32Array.from(pos,x=>x/3000),3))
 geo.setAttribute('color',new T.BufferAttribute(Float32Array.from(col,x=>x*x/65025),3))
 geo.setAttribute('normal',new T.BufferAttribute(nor,3,true))
 geo.setIndex(new T.BufferAttribute(idx,1));geo.computeBoundingSphere()
 let mat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 mat.userData.baked=true
 return new T.Mesh(geo,mat)
 }
 const scene=new T.Scene()
 scene.add(part(false),part(true));chamber(T,scene,id);return scene
}

// Mechanical and atmospheric details that move independently of the painted room.
export function motionKit(T,scene,id){
 const g=new T.Group();scene.add(g)
 const {sin,cos,PI}=Math,TAU=PI*2
 const gl=new T.SphereGeometry(1,10,7),low=new T.OctahedronGeometry(1),box=new T.BoxGeometry(1,1,1),tones={}
 const create=(p,geo,x,y,z,sx,sy,sz,c)=>{
 let o=new T.Mesh(geo,tones[c]??=new T.MeshBasicMaterial({color:c,side:T.DoubleSide}));o.position.set(x,y,z);o.scale.set(sx,sy,sz);p.add(o);return o}
 function egg(p,x,z){create(p,gl,x,.015,z,.152,.028,.161,0xffedcf);create(p,gl,x+.036,.02,z-.041,.131,.024,.17,0xfff3d1);create(p,gl,x,.033,z,.086,.065,.086,0xff9621);create(p,gl,x-.013,.051,z,.078,.06,.076,0xffbd23);create(p,gl,x-.037,.106,z+.012,.022,.008,.014,0xfff1bd)}
 function bacon(p,x,z){for(let j=0;j<8;j++){let y=.025+.018*sin(j*1.44)
 create(p,box,x+.019*cos(j*1.2),y,z+j*.073,.12,.035,.092,j%2?0xc65337:0xb64324).rotation.x=.26*sin(j)
 create(p,box,x-.023+.019*cos(j*1.2),y+.021,z+j*.073,.028,.012,.092,0xffb07b)
 create(p,box,x+.046+.019*cos(j*1.2),y+.021,z+j*.073,.017,.012,.092,0xffcd9c)}}
 function fire(p,x,y,z,h,col){
 const geo=new T.SphereGeometry(1,10,9),q=geo.attributes.position
 for(let i=0;i<q.count;i++){let a=q.getY(i)*.5+.5; q.setXYZ(i,q.getX(i)*(1.13-.79*a)+.26*sin(a*6),a,q.getZ(i)*(1.17-.79*a))}
 return create(p,geo,x,y,z,.106,h,.102,col)}
 let update
 if(!id){
 let flames=[],embers=[]
 for(let i=0;i<14;i++){
 let x=-.28+(i%7-3)*.133,z=-3.36+(i>6?.132:0)
 flames.push(fire(g,x,.394,z,.417,i<7?0xff5320:0xffa716))
 flames.push(fire(g,x,.417,z+.052,.26,i<7?0xffc031:0xffee7a))
 }
 for(let i=0;i<10;i++)embers.push(create(g,low,0,0,0,.011,.024,.011,0xffc558))
 let eggG=new T.Group(),meat=new T.Group();g.add(eggG,meat);egg(eggG,.134,-.144);egg(eggG,.147,.176);bacon(meat,-.229,-.223);bacon(meat,-.077,-.259)
 update=(t,s,c)=>{
  flames.forEach((f,i)=>{let q=i%2;f.scale.y=(.446-.16*q)*(.885+.198*sin(t*7+i)+.131*cos(t*13+i*6));f.rotation.z=.123*sin(t*9+i*1.339)})
  embers.forEach((e,i)=>{let k=(t*.76+i*.136)%1;e.position.set(-.28+.381*sin(i*3.83+t*.77),.482+.48*k,-3.093+.104*sin(t*.833+i));e.scale.setScalar(.017*sin(k*PI))})
  let show=s.food&&!c.cooking
  eggG.visible=show||c.egg;meat.visible=show||c.meat
  let flip=sin(PI*Math.min(1,Math.max(0,(t-c.flipped)*1.86)))
  for(let item of [eggG,meat]){
   item.position.set(show?-2.27:-.24,show?1.103:1.085+.26*flip,show?.899:-3.24)
   item.rotation.x=flip*PI;item.scale.setScalar(show?.575:1)
  }
 }
 }else if(id===1){
 let stars=[]
 for(let i=0;i<8;i++){let p=new T.Group();g.add(p);p.position.set(-.43+1.01*cos(i*2.4),2.59+.816*sin(i*2.4),-3.63);for(let j=0;j<2;j++)create(p,low,0,0,0,.022,.075,.022,0xffeb9b).rotation.z=j*PI/2;stars.push(p)}
 let orb=new T.Group();g.add(orb);orb.position.set(2.381,1.628,-2.314)
 for(let i=0;i<13;i++)create(orb,low,.347*cos(i*2.79),.11*sin(i*3),.28*sin(i*2.79),.024,.042,.023,0xffdf65)
 update=(t,s,c)=>{stars.forEach((o,i)=>o.scale.setScalar(.18+.5*(1+sin(t*2+i))));orb.visible=s.notes;orb.rotation.y=t;orb.position.y=1.71+.132*sin(t*2)}
 }else{
 let water=[]
 for(let j=0;j<8;j++){let a=j*PI/4;for(let i=0;i<3;i++)water.push([create(g,low,0,0,0,.026,.042,.026,0xe2ffea),a,i])
 let ripple=create(g,new T.TorusGeometry(.08,.006,5,16),.902*Math.sin(a),.54,-.64+.902*Math.cos(a),1,1,1,0xdcffff);ripple.rotation.x=PI/2;water.push([ripple,a,-1])}
 let flower=new T.Group();g.add(flower);flower.position.set(-2.63,1.56,-2.52)
 let petals=[],opening=-1
 let seed=new T.SphereGeometry(1,15,10)
 create(flower,seed,0,0,.078,.113,.113,.087,0x984111)
 create(flower,seed,0,0,.112,.098,.098,.062,0xbd5c0e)
 for(let j=0;j<27;j++){let a=j*2.39996,r=.017*Math.sqrt(j); create(flower,low,r*cos(a),r*sin(a),.175-.015*r*10,.012,.012,.013,[0xffd643,0xff9f21,0xffe186][j%3])}
 for(let j=0;j<24;j++){
  let group=new T.Group(),pivot=new T.Group(),layer=j%2;flower.add(group);group.add(pivot);group.rotation.z=j*PI/12
  pivot.position.set(.032,0,.023+.046*layer)
  let shape=new T.SphereGeometry(1,12,10),p=shape.attributes.position
  for(let i=0;i<p.count;i++){
    let u=(p.getX(i)+1)*.5
    p.setXYZ(i,u*(layer?.302:.448),p.getY(i)*(.068+.014*layer)*(.55+.74*u),p.getZ(i)*.026+.062*sin(u*3.75)+.016*sin(p.getY(i)*6))
  }
  let tint=[]
  for(let i=0;i<p.count;i++){
   let u=p.getX(i)*2.56,c=new T.Color(layer?0xfa8719:0xc95506).lerp(new T.Color(layer?0xffed67:0xffbf1d),Math.min(1,u+.13))
   c.multiplyScalar(.89+.131*sin(p.getY(i)*148));tint.push(c.r,c.g,c.b)
  }
  shape.setAttribute('color',new T.Float32BufferAttribute(tint,3))
  let mat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});mat.userData.baked=true
  pivot.add(new T.Mesh(shape,mat));petals.push(pivot)
 }
 let motes=Array.from({length:17},()=>create(g,low,0,0,0,.01,.02,.01,0xffdf76))
 let flyers=[]
 for(let i=0;i<6;i++){let p=new T.Group();g.add(p);for(let s of [-1,1]){let k=create(p,gl,s*.058,0,0,.07,.012,.09,i%2?0xfff9ae:0xff9668);k.rotation.y=.2*s}flyers.push(p)}
 update=(t,s,c,dt)=>{
 water.forEach(([o,a,i])=>{let k=(t*1.4+i*.334+a*.1)%1;if(i<0)o.scale.setScalar(.38+1.12*k);else{let r=.51+.41*Math.sin(k*PI/2);o.position.set(Math.sin(a)*r,1.228-.684*k*k,-.64+Math.cos(a)*r)}})
 const target=s.bloom?1:(c.petals||0)*.82
 if(opening<0)opening=target
 opening+=(target-opening)*(1-Math.exp(-(dt||.033)*3.2))
 flower.rotation.y=.50+.10*sin(t);flower.rotation.x=-.89*(1-opening)-.091;flower.rotation.z=.064*sin(t*.56)
 flower.scale.setScalar(.62+.38*opening);flower.position.y=1.56+.02*sin(t)
 petals.forEach((f,j)=>{f.rotation.y=-1.45+(j%2?1.31:1.57)*Math.min(1,opening*1.11-(j%2?.11:0))+.051*sin(j*5+t*1.6)})
 motes.forEach((m,j)=>{let a=t+j*2.393,r=.32+.24*sin(j*4),f=(t*.42+j/17)%1;m.position.set(-2.63+r*cos(a),1.36+.98*f,-2.52+r*sin(a));m.scale.setScalar(.022*opening*sin(PI*f))})
 flyers.forEach((u,i)=>{u.position.set(2.43*cos(t*.62+i*2),1.84+.639*sin(t*.975+i),-.634+1.94*sin(t*.64+i*2));u.rotation.y=-.6*t-i*2;u.children.forEach((o,j)=>o.rotation.z=(j?1:-1)*(.53+.62*sin(t*15+i)))})
 }
 }
 return update
}
