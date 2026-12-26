// Wind combs the meadow in long, increasingly turbulent waves.
// All the geometry is built once. Each plant shares a root and phase.
export function meadow(T, scene) {
  const {cos,sin,PI,sqrt,min,max}=Math,tau=PI*2
  let seed=485179, rnd=()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
  const range=(a,b)=>a+(b-a)*rnd(), pick=a=>a[Math.floor(a.length*rnd())]
  const p=[],c=[],anchor=[],coat=[],index=[]
  const palette=list=>list.map(i=>new T.Color(i))
  const blades=palette([0x869734,0xb3b64a,0x76932d,0x5c802a,0x9ca932,0xa8ae39,0xccbb58,0x728c30])
  const greens=palette([0x567b25,0x708b23,0x66862d,0x6b942f,0x959f39])
  const straw=palette([0xedd481,0xe1c061,0xc2bb64,0xf3d88b])
  const daisies=palette([0xfff8de,0xfffbe3,0xfad342,0xffdf66,0xfbecc4,0xfff8ea])
  const red=palette([0xe42f12,0xdf2311,0xee4619,0xfa3916])
  let x,z,r,phase,fade
  function root(a,b){
    x=a; z=b; r=Math.hypot(a,b);phase=rnd()*tau
    const k=min(1,max(0,(r-4.55+.45*sin(x*2+z)+.4*cos(2*z-.8*x))/3.9))
    fade=(1-k*k*(3-2*k))*min(1,.62+r*.19)*range(.75,1)
  }
  function point(a,y,b,col,shade,sheen=0,opacity=1){
    p.push(x+a,y,z+b)
    c.push(col.r*shade,col.g*shade,col.b*shade)
    anchor.push(x,z,phase)
    coat.push(sheen,opacity*fade)
  }
  function grass(angle,len,w,col){
    const a=cos(angle),b=sin(angle),u=range(-.065,.065),v=range(-.054,.054)
    const extent=len*range(.08,.75),dx=extent*a+.19*len,dz=extent*b
    const i=p.length/3
    point(u-b*w,-.007,v+a*w,col,.18,0,.31)
    point(u+b*w,-.007,v-a*w,col,.19,0,.31)
    point(u-b*w*.74+dx*.30,len*.6,v+a*w*.74+dz*.30,col,.89,.08)
    point(u+b*w*.74+dx*.30,len*.6,v-a*w*.74+dz*.30,col,.67,.22)
    point(u+dx,len,v+dz,col,range(1.08,1.44),range(.37,.96),.78)
    index.push(i,i+1,i+2,i+1,i+2,i+3,i+2,i+3,i+4)
  }
  // The grass thins under the engine, then rises around the edge of its path.
  for(let j=0;j<1790;j++){
    const q=rnd()*tau,d=8.42*(rnd()**.58)
    root(d*sin(q),d*cos(q))
    const h=(.088+.20*min(1,max(0,(r-1.85)/3)))*range(.56,1.14)*(.96+.19*cos(3*x-2*z)+.15*sin(5*z+x))
    const colors=sin(.87*x+z*2)>-.46?blades:greens
    const twist=rnd()*tau
    for(let i=0;i<5;i++)grass(twist+i*1.27+range(-.6,.6),h*range(.6,1.22),range(.009,.019),pick(colors))
  }
  function stalk(h,dir,w){
    const dx=h*(.18+.24*cos(dir)),dz=h*.22*sin(dir)
    const i=p.length/3,k=pick(greens)
    for(let j=0;j<=2;j++){
      let b=j*.5
      point(dx*b*b-w,h*b,dz*b*b-w*.38,k,.21+.67*b,.1,.59+b*.67)
      point(dx*b*b+w,h*b,dz*b*b+w*.38,k,.26+.67*b,.1,.59+b*.67)
      if(j<2){const l=i+2*j;index.push(l,l+1,l+2,l+1,l+2,l+3)}
    }
    return [dx,dz]
  }
  for(let j=0;j<154;j++){
    let a=rnd()*tau,d=range(2.83,7.58);root(d*cos(a),d*sin(a))
    const dir=rnd()*tau,h=range(.18,.428)*min(1,d/4),[dx,dz]=stalk(h,dir,.007),s=h*.36
    const tint=pick(straw)
    for(let i=0;i<9;i++){
      let t=i/9,sign=i%2?1:-1,A=dx+s*.47*t,B=dz+s*.1*t,C=h+t*s
      let k=p.length/3,radius=(1-.4*t)*s*.116
      point(A,C,B,tint,.73,.52)
      point(A+radius*sign,C+s*.11,B+.009,tint,1.16,.81)
      point(A+s*.073,C+.196*s,B+s*.025,tint,1.39,.96)
      point(A+s*.16+1.91*radius*sign,C+s*.32,B-.003,tint,1.23,.84,.74)
      index.push(k,k+1,k+2,k+1,k+2,k+3)
    }
  }
  const pollen=new T.Color(0xf1a822),dark=new T.Color(0x31161a)
  for(let i=0;i<45;i++){
    const a=rnd()*tau,d=range(2.98,7.23),u=cos(a)*d,v=sin(a)*d
    const poppy=i%5===0
    for(let j=0;j<(poppy?3:4);j++){
      root(u+range(-.36,.36),v+range(-.36,.36))
      const h=range(.18,.365)*(poppy?1.32:1)*min(1,r/4)
      const [A,B]=stalk(h,tau*rnd(),poppy?.009:.006)
      const tint=pick(poppy?red:daisies),center=poppy?dark:pollen
      const size=poppy?range(.051,.086):range(.023,.049),num=poppy?6:7
      const start=tau*rnd(),tilt=range(.18,.77),lean=range(-.28,.28)
      function petal(angle,distance,lift,color,brightness,spec){
        const tx=size*cos(angle)*distance,tz=size*sin(angle)*distance
        point(A+tx,h+size*lift-tz*tilt+tx*lean,B+tz,color,brightness,spec)
      }
      for(let k=0;k<num;k++){
        const m=start+tau*k/num,s=tau/num*(poppy?.61:.39),b=p.length/3
        const lift=poppy?range(.26,.68):range(-.14,.26)
        petal(m,.14,0,tint,poppy?.33:.64,.18)
        petal(m-s,.82,lift,tint,.86,.32)
        petal(m,1.09,lift*1.12,tint,1.24,.46)
        petal(m+s,.81,lift,tint,1.07,.41)
        index.push(b,b+1,b+2,b,b+2,b+3)
        const n=p.length/3
        petal(m,0,.24,center,.9,.22)
        petal(m,.285,.12,center,.72,.11)
        petal(m+tau/num,.285,.12,center,.84,.23)
        index.push(n,n+1,n+2)
      }
    }
  }
  const geometry=new T.BufferGeometry()
  for(let [name,data,size] of [['position',p,3],['color',c,3],['stem',anchor,3],['sheenData',coat,2]]){
    geometry.setAttribute(name,new T.Float32BufferAttribute(data,size))
  }
  geometry.setIndex(index)
  geometry.computeVertexNormals()
  const wind={value:new T.Vector4()},tone={value:new T.Vector3()}
  const mat=new T.MeshLambertMaterial({vertexColors:true,transparent:true,side:T.DoubleSide,depthWrite:false})
  mat.forceSinglePass=true
  mat.onBeforeCompile=shader=>{
    shader.uniforms.pastureWind=wind
    shader.uniforms.pastureTone=tone
    shader.vertexShader=`
      attribute vec3 stem;
      attribute vec2 sheenData;
      uniform vec4 pastureWind;
      varying vec2 meadowFx;
    `+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      float t=pastureWind.x;
      float wave=sin(t*1.83-dot(stem.xy,vec2(1.62,.72)))+.47*cos(t*3.13-dot(stem.xy, vec2(4.66,1.92)))+.18*sin(5.01*t+stem.z);
      float rise=max(0.,position.y);
      float bend=rise*(.14+rise);
      transformed.x+=bend*(wave*.27+pastureWind.y*.22);
      transformed.z+=bend*.12*cos(.5*wave+stem.y*1.41+.92*t);
      transformed.y-=bend*wave*wave*.022;
      float shimmer=pow(max(0.,cos(t*1.65+stem.z*3.1+wave*.54)),32.);
      meadowFx=vec2(sheenData.x*shimmer,sheenData.y*pastureWind.z);
    `).replace('#include <project_vertex>',`
      #include <project_vertex>
      float screenY=gl_Position.y/max(.01,gl_Position.w);
      meadowFx.y*=1.-smoothstep(-.598+pastureWind.w,-.501+pastureWind.w,screenY);
    `)
    shader.fragmentShader=`
      uniform vec3 pastureTone;
      varying vec2 meadowFx;
    `+shader.fragmentShader.replace('#include <shadowmap_pars_fragment>',`
      #include <shadowmap_pars_fragment>
      #include <shadowmask_pars_fragment>
    `).replace('vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;',`
      float vis=getShadowMask();
      float glitter=meadowFx.x*meadowFx.x*vis*(1.-pastureTone.x);
      vec3 incident=mix(vec3(.225,.34,.47),vec3(1.33,1.22,1.08),vis);
      incident*=mix(vec3(1.),vec3(1.21,.68,.57),pastureTone.y);
      incident=mix(incident,vec3(.093,.215,.41),pastureTone.x);
      vec3 outgoingLight=diffuseColor.rgb*incident+vec3(1.,.82,.52)*glitter*.84;
      vec3 shoulder=max(vec3(0.),outgoingLight-.7);
      outgoingLight=min(outgoingLight,vec3(.7))+shoulder/(1.+3.46*shoulder);
      diffuseColor.a=clamp(meadowFx.y,0.,.983);
    `)
  }
  const patch=new T.Mesh(geometry,mat)
  patch.name='Alpine wildflowers'
  patch.renderOrder=4
  patch.receiveShadow=true
  scene.add(patch)
  return (time,night=0,walk=0,fly=0,zoom=1,land=0,pitch=.142)=>{
    patch.visible=fly<.985
    wind.value.set(time,walk,(1-fly)*Math.min(1,1.6/zoom),Math.min(.54,Math.max(0,pitch-.17)*.65)+Math.min(.26,Math.max(0,1-zoom)*1.7))
    tone.value.set(night,land===1?1:0,0)
  }
}
