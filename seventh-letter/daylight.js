// Material classes were assigned before merging the castle into draw batches.
// The local projection keeps the material anchored to each articulated link.
const finish=`
varying vec3 vLocalPt;
varying vec3 vGlobalPt;
varying vec3 vFace;
varying vec2 vGrade;
uniform sampler2D uScan, uVista;
uniform vec3 uWeather;
const vec3 sunVec=vec3(-.6163156,.7043607,.3521804);
vec3 film(vec3 rgb) {
  vec3 linear=max(rgb,vec3(0.));
  float peak=max(max(linear.x,linear.y),linear.z);
  float h=max(0.,peak-.66);
  float roll=(min(.66,peak)+.34*h/(.34+h))/max(.00001,peak);
  return mix(linear*roll,vec3(1.),.39*smoothstep(.85,4.3,peak));
}
vec2 repeatMirrored(vec2 v){return .012+.476*(1.-abs(fract(v*.5)*2.-1.));}
vec3 daylight(vec3 base,vec3 rawN,float vis){
  vec3 P=vGlobalPt,V=normalize(cameraPosition-P),N=normalize(rawN);
  if(dot(N,V)<0.)N=-N;
  vec3 axes=abs(vFace);
  float k=floor(.5+vGrade.x),met=vGrade.y;
  bool wood=k==1.,clay=k==2.,bronze=k==5.,lens=k==6.,leaf=k==7.,enamel=k==8.,pane=k==10.;
  float night=uWeather.x,dusk=uWeather.y;
  vec2 proj=axes.y>max(axes.x,axes.z)?vLocalPt.xz:axes.x>axes.z?vLocalPt.zy:vLocalPt.xy;
  if(wood && axes.y<.4)proj=proj.yx;
  vec2 uv=proj*(wood?vec2(.56,.78):vec2(.79));
  vec2 atlas=wood?vec2(0.,.5):bronze?vec2(.5,.0):clay||k==0.||k==3.?vec2(0.):vec2(.5,.5);
  vec3 detail=texture2D(uScan,atlas+repeatMirrored(uv)).rgb;
  float grain=detail.g-(wood?.345:bronze?.49:atlas.y<.25?.31:.29);
  vec3 variation=vec3(grain)*(wood?2.1:bronze?1.49:1.11);
  if(bronze)variation+=vec3(-.41,.08,.27)*smoothstep(-.15,.035,detail.g-detail.r);
  base*=clamp(1.+variation,.59,1.41);
  if(!pane&&!lens){
    vec3 dx=dFdx(P),dy=dFdy(P);
    vec3 a=cross(dy,N),b=cross(N,dx);
    float det=dot(a,dx);
    vec3 bump=(a*dFdx(grain)+b*dFdy(grain))*sign(det);
    N=normalize(N-(wood?.005:clay?.007:.003)*bump/max(abs(det),.000006));
  }
  vec3 R=reflect(-V,N),L=sunVec,H=normalize(L+V);
  float nv=max(.001,dot(N,V)),nl=max(0.,dot(N,L)),nh=max(0.,dot(N,H));
  float sky=.5+.5*N.y;
  float fres=pow(clamp(1.-nv,0.,1.),4.);
  vec3 key=mix(vec3(2.11,1.78,1.40),vec3(2.42,1.22,.58),dusk);
  key=mix(key,vec3(.26,.43,.85),night);
  vec3 fill=mix(vec3(.36,.276,.217),vec3(.713,.864,1.10),sky);
  fill*=mix(vec3(1.),vec3(1.,.83,.88),dusk);
  fill*=vec3(1.09,1.085,1.035);
  fill=mix(fill,mix(vec3(.093,.073,.111),vec3(.169,.283,.513),sky),night);
  float ambient=mix(.68,1.,smoothstep(.01,1.28,P.y));
  float ao=smoothstep(.0,.125,max(max(base.r,base.g),base.b))*.81+.19;
  float rough=wood?.59:clay?.66:bronze?.293:enamel?.34:met>.2?.385:.72;
  rough=clamp(rough+grain*.21,.225,.88);
  if(lens||pane)rough=.163;
  vec2 reflUV=vec2(.5+atan(R.x,R.z)*.153,clamp(.39+asin(clamp(R.y,-1.,1.))*.565,.022,.977));
  vec3 env=texture2D(uVista,reflUV,rough*6.).rgb;
  env=env*env;
  env*=1.33-.6*rough;
  float a2=pow(rough,4.),den=1.+(a2-1.)*nh*nh;
  float D=a2/(3.141593*den*den+.000001);
  float g=(rough+1.)*(rough+1.)*.125;
  float mask=1./(4.*mix(nv,1.,g)*mix(nl,1.,g));
  vec3 f0=mix(vec3(.038),base*.78+vec3(.089),met);
  if(lens||pane)f0=vec3(.118);
  vec3 F=f0+(1.-f0)*pow(clamp(1.-dot(V,H),0.,1.),5.);
  vec3 highlight=key*nl*F*min(24.,3.141593*D*mask)*vis;
  vec3 fresTint=mix(f0,vec3(1.),fres);
  vec3 bounce=env*fresTint*ao*(1.-rough*.75)*(.54+vis*.77);
  vec3 col=base*(fill*ambient+key*nl*vis)*(1.-met*.36)+highlight+bounce;
  if(lens)col=base*.35+env*(.28+.57*fres)+highlight+vec3(.003,.011,.024);
  if(pane){
    float edge=smoothstep(.1,.78,1.-nv);
    float stripe=.48+.36*sin(dot(vLocalPt,vec3(24.,.18,14.6)));
    vec3 lamp=base*vec3(1.36,1.15,.82)*(1.+stripe*.38);
    col=mix(lamp,env+.035,(.23+.58*edge)*(1.-night*.79))+highlight;
  }
  if(leaf)col+=vec3(.149,.232,.021)*max(0.,-dot(N,L))*vis*(1.-night);
  float rim=pow(max(0.,dot(N,normalize(vec3(.58,.46,-.68)))),3.);
  col+=mix(vec3(1.13,.849,.49),vec3(.22,.48,.99),night)*rim*ao*(.045+.54*fres+.14*met);
  // Sunlit plaster, reflected light under the projecting timber frames, and warm light leaking past the leaded glass.
  if(!pane){
   vec3 q=P-vec3(.43,4.83,2.05);
   vec3 q2=P-vec3(-.64,5.686,1.5);
   float spill=.016/(.055+dot(q,q))+.014/(.065+dot(q2,q2));
   col+=vec3(1.,.416,.104)*spill*(.26+.82*night)*ao;
  }
  float beam=exp(-pow(abs(P.x+.86*P.y-5.66)*1.64,2.));
  col+=vec3(.021,.017,.011)*beam*(1.-night)*smoothstep(4.,8.,P.y);
  return film(col);
}`
export function daylight(T,gl,castle,images,surface){
 const {scene,ship}=castle
 const sun=scene.children.find(o=>o.isDirectionalLight)
 sun.target.position.set(0,4.7,0);scene.add(sun.target);sun.position.set(-10.5,16.7,6)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-6.7,right:6.7,top:6.7,bottom:-6.7,near:.2,far:30})
 sun.shadow.camera.updateProjectionMatrix()
 const size=gl.capabilities.maxTextureSize>=2048&&innerWidth>=740?2048:1024
 sun.shadow.mapSize.set(size,size);sun.shadow.bias=-.00027;sun.shadow.normalBias=.013
 gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap
 gl.shadowMap.autoUpdate=false;gl.shadowMap.needsUpdate=true
 function sampler(img){
  const tex=new T.Texture(img)
  tex.anisotropy=Math.min(4,gl.capabilities.getMaxAnisotropy())
  tex.minFilter=T.LinearMipmapLinearFilter
  if(img.naturalWidth)tex.needsUpdate=true;else img.addEventListener('load',()=>tex.needsUpdate=true,{once:true})
  return tex
 }
 const vistas=images.map(sampler),uVista={value:vistas[0]},uScan={value:sampler(surface)},uWeather={value:new T.Vector3()}
 const solid=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide})
 solid.shadowSide=T.DoubleSide
 solid.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{uVista,uWeather,uScan})
  s.vertexShader=`attribute float kind,metal;
   varying vec3 vLocalPt,vGlobalPt,vFace;
   varying vec2 vGrade;\n`+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   vLocalPt=position;
   vGlobalPt=(modelMatrix*vec4(position,1.)).xyz;
   vGrade=vec2(kind,metal);
   vFace=normal;`)
  s.fragmentShader=finish+'\n'+s.fragmentShader.replace('#include <shadowmap_pars_fragment>', '#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>').replace(/#include <lights_phong_fragment>[\s\S]*?#include <envmap_fragment>/,`
    vec3 nW=inverseTransformDirection(normal,viewMatrix);
    vec3 outgoingLight=daylight(diffuseColor.rgb,nW,getShadowMask());`)
 }
 scene.traverse(o=>{
  if(!o.isMesh)return
  o.castShadow=o.receiveShadow=o!==ship
  if(!o.geometry.attributes.color){
   const attr=new Float32Array(o.geometry.attributes.position.count*3)
   for(let i=0;i<attr.length;i+=3)o.material.color.toArray(attr,i)
   o.geometry.setAttribute('color',new T.BufferAttribute(attr,3))
  }
  o.material=solid
 })
 const catcher=new T.ShadowMaterial({color:0x0f2336,opacity:.55,depthWrite:false})
 const ground=new T.Mesh(new T.PlaneGeometry(28,28),catcher)
 ground.rotation.x=-Math.PI/2;ground.position.y=-.014;ground.receiveShadow=true;ground.renderOrder=-1
 scene.add(ground)
 let prev=-1
 return (t,night,walk,fly,land,snap)=>{
  const sky=vistas[land];if(sky.image.naturalWidth)uVista.value=sky
  uWeather.value.set(night,land===1?1:0,t)
  catcher.opacity=(.54-.22*night)*(1-fly*.74)
  if(snap||t-prev>(walk+fly>.03?.034:.122)){gl.shadowMap.needsUpdate=true;prev=t}
 }
}
