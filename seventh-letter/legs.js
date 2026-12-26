// The wind-up carriage. Each moving link is a single, vertex-painted mesh.
// x runs along a link, z is the face of a gearbox, y is the world vertical.
export function legs(T,root) {
  const {PI,sin,cos,hypot,sqrt,atan2}=Math, tau=2*PI;
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  const coal=0x302731,iron=0x493537,chestnut=0x703c2d,leather=0x88482c,
    walnut=0x995032,bark=0x522e23,rust=0xad5432,rouge=0xc7613c,
    trim=0x553c2b,copper=0xbb753c,gold=0xdea050,gilt=0xffcd7e,
    teal=0x36656a,patina=0x548581,blue=0x263d49,horn=0xe3c58a,
    blued=0x455967,steel=0x99aca2;
  const mat=new T.MeshLambertMaterial({vertexColors:true});
  const cache=new Map();
  let batch;
  function bake(id,build){
    if(cache.has(id)) return cache.get(id);
    batch={ps:[],ns:[],cs:[],ix:[]}; build();
    const {ps,ns,cs,ix}=batch, g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(ps,3));
    g.setAttribute('normal',new T.Float32BufferAttribute(ns,3));
    g.setAttribute('color',new T.Float32BufferAttribute(cs,3));
    g.setIndex(ix); g.computeBoundingSphere(); cache.set(id,g); batch=null;
    return g;
  }
  function add(g,col) {
    const {ps,ns,cs,ix}=batch,c=new T.Color(col);
    const a=g.attributes.position,b=g.attributes.normal, off=ps.length/3;
    for(let i=0;i<a.count;i++) {
      ps.push(a.getX(i),a.getY(i),a.getZ(i));
      ns.push(b.getX(i),b.getY(i),b.getZ(i));
      cs.push(c.r,c.g,c.b);
    }
    if(g.index) for(const n of g.index.array) ix.push(off+n);
    else for(let i=0;i<a.count;i++) ix.push(off+i);
    g.dispose();
  }
  const box=(x,y,z,w,h,d,c,rz=0,ry=0)=>add(new T.BoxGeometry(w,h,d).rotateZ(rz).rotateY(ry).translate(x,y,z),c);
  function rod(a,b,r,c,r2=r,s=10){
    const va=V(...a),vb=V(...b),delta=vb.clone().sub(va), mid=va.add(vb).multiplyScalar(.5);
    const q=new T.Quaternion().setFromUnitVectors(V(0,1,0),delta.clone().normalize());
    add(new T.CylinderGeometry(r2,r,delta.length(),s).applyQuaternion(q).translate(mid.x,mid.y,mid.z),c);
  }
  const horizontal=(x1,x2,y,z,r,c,r2=r,n=10)=>rod([x1,y,z],[x2,y,z],r,c,r2,n);
  const hub=(x,y,z,r,d,c,n=16)=>rod([x,y,z-d/2],[x,y,z+d/2],r,c,r,n);
  function hose(points,r,c,steps=9){
    const curve=new T.CatmullRomCurve3(points.map(p=>V(...p)));
    add(new T.TubeGeometry(curve,steps,r,6,false),c);
  }
  function plate(coords,z,d,c,ry=0,x=0,y=0,rz=0){
    const shape=new T.Shape(coords.map(v=>new T.Vector2(v[0],v[1])));
    add(new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false}).translate(0,0,-d/2)
      .rotateZ(rz).rotateY(ry).translate(x,y,z),c);
  }
  function rivets(x,y,z,r,n,size=.03,color=gilt,start=PI/6){
    for(let k=0;k<n;k++){
      const a=k*tau/n+start;
      hub(x+r*cos(a),y+r*sin(a),z,size,size*.95,color,6);
    }
  }
  function cog(x,y,z,r,t,c,teeth){
    const p=[];
    for(let k=0;k<teeth;k++) for(const [a,len] of [[0,.81],[.15,.81],[.23,1],[.63,1],[.72,.81]]) {
      const ang=(k+a)*tau/teeth;
      p.push([r*len*cos(ang),r*len*sin(ang)]);
    }
    plate(p,z,t,c,0,x,y);
    hub(x,y,z+t*.5,r*.73,.018,iron,20);
    hub(x,y,z+t*.5+.01,r*.64,.015,blue,16);
    for(let k=0;k<3;k++) box(x,y,z+t*.5+.019,r*1.38,r*.13,.024,c,k*PI/3);
    hub(x,y,z+t*.5+.042,r*.38,.07,trim,12);
    hub(x,y,z+t*.5+.076,r*.31,.04,gilt,12);
    hub(x,y,z+t*.5+.11,r*.19,.05,coal,6);
    rivets(x,y,z+t*.5+.038,r*.60,6,r*.042,gilt,0);
  }
  const upper=1.47,lower=1.22, dz1=.26,dz2=.13;
  const len1=hypot(upper,dz1),len2=hypot(lower,dz2);
  const hip=bake("hip",()=>{
    // Broad cast shoe and load-bearing bell disappearing into the hull.
    rod([-.22,.38,-.16],[0,-.05,0],.48,coal,.34,14);
    rod([-.22,.38,-.16],[-.16,.24,-.12],.52,copper,.48,14);
    hub(0,0,0,.39,.81,iron);
    hub(0,0,.30,.436,.10,chestnut);
    hub(0,0,.366,.39,.055,gold);
    hub(0,0,.41,.326,.065,blue);
    hub(0,0,.45,.23,.045,patina);
    hub(0,0,.49,.138,.07,coal,8);
    rivets(0,0,.404,.353,10,.025,gilt);
    hub(0,0,-.436,.34,.11,copper);
    hub(0,0,-.504,.23,.07,blue);
    hub(0,0,-.552,.14,.04,gold,8);
  });
  const thigh=bake("thigh",()=>{
    // A fluted, repainted boiler casing above a pair of hydraulic rams.
    horizontal(.02,len1,.01,0,.295,iron,.195,12);
    horizontal(.23,1.16,.05,0,.288,teal,.203,12);
    horizontal(.20,.30,.05,0,.30,copper,.298,12);
    horizontal(1.06,1.15,.05,0,.225,copper,.228,12);
    for(let j=0;j<4;j++) horizontal(.36+.16*j,.4+.16*j,.05,0,.29-j*.015,blue,.29-j*.015,12);
    for(const z of [-.19,.19]){
      horizontal(.08,1.38,-.247,z,.058,steel);
      horizontal(.16,.77,-.247,z,.101,leather,.086);
      horizontal(.22,.30,-.247,z,.107,copper);
      horizontal(.675,.78,-.247,z,.099,gold);
      horizontal(1.04,1.33,-.247,z,.089,blue,.13);
      horizontal(1.01,1.09,-.247,z,.093,copper);
      rod([1.22,-.246,z],[1.43,-.05,z],.094,iron);
      rod([.12,-.24,z],[.07,0,z],.094,chestnut);
    }
    // Walnut backing and layered enamel escutcheon.
    plate([[.02,-.05],[.2,.29],[.42,.37],[1.13,.25],[1.45,.08],[1.43,-.15],
      [1.21,-.21],[.93,-.09],[.45,-.11],[.27,-.23]],.253,.088,bark);
    plate([[.11,-.02],[.26,.27],[.44,.326],[1.095,.22],[1.42,.064],[1.36,-.148],
      [1.15,-.15],[.91,-.04],[.44,-.058],[.28,-.163]],.31,.044,rust);
    plate([[.232,.078],[.378,.248],[.58,.23],[.99,.16],[1.154,.083],[1.123,.017],[.51,.066],[.402,.022]],.34,.02,rouge);
    box(.758,.198,.362,.595,.035,.03,gold,-.143);
    for(let n=0;n<4;n++) box(.49+n*.116,.054-n*.007,.36,.042,.131,.029,iron,-.39);
    for(const [x,y] of [[.29,.1],[.407,.265],[1.039,.16],[1.1,-.06],[.348,-.052]])hub(x,y,.377,.028,.034,gilt,6);
    hose([[.05,.25,-.08],[.31,.45,-.05],[.64,.39,0],[1.04,.31,.10],[1.33,.21,.19]],.055,copper);
    hose([[.06,.25,.09],[.36,.392,.19],[.63,.348,.22],[.97,.29,.2],[1.29,.204,.20]],.037,gilt);
    for(let k=0;k<4;k++)box(.42+.17*k,.39-.028*k,.098,.045,.145,.326,trim,-.149);
    box(.86,.03,-.255,.6,.25,.066,leather,-.05);
    box(.80,.04,-.303,.22,.254,.043,copper,-.05);
  });
  const knee=bake("knee",()=>{
    hub(0,0,0,.298,.71,coal);
    hub(0,0,.334,.355,.09,trim);
    hub(0,0,.38,.334,.042,rouge);
    hub(0,0,.409,.291,.035,iron);
    hub(0,0,-.36,.35,.1,blue);
    hub(0,0,-.424,.303,.055,patina);
    hub(0,0,-.467,.235,.055,teal);
    hub(0,0,-.515,.144,.06,copper,8);
    rivets(0,0,-.473,.279,8,.026,gilt);
    // Bumper wraps the outside of the knee.
    plate([[-.13,.335],[.18,.345],[.355,.21],[.427,.04],[.365,-.249],[.32,-.226],[.358,.022],[.31,.16],[.14,.28],[-.09,.3]],0,.483,walnut);
    box(.394,-.047,0,.04,.084,.5,copper,.18);
  });
  const wheel=bake("wheel",()=>cog(0,0,.459,.347,.081,gold,13));
  const shin=bake("shin",()=>{
    horizontal(.02,len2,.015,0,.143,iron,.119);
    horizontal(.18,len2-.18,.01,0,.157,horn,.109,10);
    for(const z of [-.176,.176]){
      horizontal(.08,1.17,-.13,z,.055,steel);
      horizontal(.07,.576,-.13,z,.084,teal,.077);
      horizontal(.134,.188,-.13,z,.088,gold);
      horizontal(.472,.564,-.13,z,.087,copper);
      horizontal(.878,1.18,-.13,z,.085,blue,.099);
      horizontal(.875,.938,-.13,z,.091,gold);
      rod([.11,-.13,z],[0,.014,z],.076,iron);
      rod([1.11,-.13,z],[1.218,0,z],.076,iron);
    }
    // Lower guard with three inlaid slats.
    for(const f of [-1,1]) {
      plate([[.035,.12],[.11,.267],[.34,.299],[.87,.164],[1.16,.185],[1.2,.031],[.91,-.011],[.34,.027],[.188,-.041]],.162*f,.092,blue);
      plate([[.146,.224],[.335,.25],[.91,.12],[1.111,.141],[1.16,.068],[.865,.031],[.34,.078],[.176,.06]],.222*f,.028,patina);
      for(let i=0;i<3;i++)box(.365+i*.13,.157-i*.017,.244*f,.035,.135,.027,teal,.16);
      for(const [x,y] of [[.241,.175],[.772,.105],[1.033,.081]])hub(x,y,.25*f,.028,.036,gilt,6);
    }
    hose([[.05,.23,.04],[.371,.327,.038],[.753,.23,.035],[1.019,.22,.066],[1.192,.151,.133]],.049,copper);
    horizontal(.195,.279,.018,0,.218,leather);
    horizontal(.911,1.066,.014,0,.178,leather);
    horizontal(.904,.95,.015,0,.187,gold);
  });
  const foot=bake("foot",()=>{
    // Three articulated brass toes, with a shorter balancing spur behind.
    box(-.012,-.17,.01,.55,.218,.519,coal);
    box(-.012,-.215,.01,.557,.052,.523,copper);
    hub(0,0,0,.258,.59,iron);
    hub(0,0,.298,.266,.07,teal);
    hub(0,0,.34,.221,.04,trim);
    hub(0,0,-.314,.238,.079,copper);
    hub(0,0,-.37,.164,.059,blue);
    hub(0,0,-.406,.084,.055,gilt,8);
    for (const [theta,sz,offset,col] of [[-.87,.83,.164,walnut],[-.067,1,0,rouge],[.757,.81,-.157,walnut],[PI,.73,0,teal]]) {
      const x0=theta===PI?-.102:.096;
      const p=(x,y,z)=>[x0+cos(theta)*x*sz+sin(theta)*z,y,offset-sin(theta)*x*sz+cos(theta)*z];
      function toe(points,w,c){
        plate(points.map(([x,y])=>[x*sz,y]),offset,w,c,theta,x0);
      }
      toe([[-.029,-.133],[.103,-.08],[.318,-.113],[.531,-.253],[.572,-.331],[.441,-.39],[.243,-.34],[.052,-.294]],.186,bark);
      toe([[.029,-.134],[.16,-.079],[.317,-.126],[.479,-.243],[.375,-.308],[.077,-.25]],.2,col);
      toe([[.334,-.203],[.414,-.18],[.551,-.245],[.67,-.39],[.444,-.39],[.374,-.312]],.164,gold);
      toe([[.511,-.262],[.539,-.247],[.632,-.316],[.717,-.39],[.579,-.39]],.17,horn);
      rod(p(.18,-.204,-.119),p(.18,-.204,.119),.088,copper,.088,10);
      rod(p(.18,-.204,-.133),p(.18,-.204,.133),.049,coal,.049,6);
    }
    box(-.21,-.18,.002,.132,.112,.596,trim);
  });
  const small=bake("small",()=>cog(0,0,.374,.223,.053,copper,10));
  const stages=[];
  function part(g,parent,x=0,y=0,z=0){
    let obj = g ? new T.Mesh(g,mat) : new T.Group();
    if(g) {obj.castShadow=true; obj.receiveShadow=true;}
    obj.position.set(x,y,z); parent.add(obj); return obj;
  }
  for(const sx of [-1,1]) for(const sz of [-1,1]){
    const frame=part(null,root,sx*1.348,0,sz*1.065);
    frame.scale.set(sx,1,sz);
    const y=2.49; part(hip,frame,0,y);
    const A=part(null,frame,0,y), B=part(null,frame);
    part(thigh,A).rotation.y=-atan2(dz1,upper);
    part(shin,B).rotation.y=-atan2(dz2,lower);
    const K=part(knee,frame),G=part(wheel,K),F=part(foot,frame),S=part(small,F);
    const offset=(sx*sz<0?PI:0)+(sz<0?.31:0);
    const stance=.54+(sx===sz?.149:-.104)+(sz<0?-.066:.0);
    stages.push((phase,strength)=>{
      // Diagonal pairs alternate stance and swing. Smoothly lift at toe-off.
      const cycle=(phase+offset)%tau;
      const lift=Math.max(0,sin(cycle));
      const x=stance+sx*.338*cos(cycle)*strength;
      const fy=.39+.395*lift*lift*strength, dy=fy-y;
      const d=hypot(x,dy), a=(upper*upper-lower*lower+d*d)/(2*d);
      const b=sqrt(Math.max(0,upper*upper-a*a));
      const kx=(a*x-b*dy)/d, ky=(a*dy+b*x)/d;
      A.rotation.z=atan2(ky,kx);
      B.position.set(kx,y+ky,dz1);
      B.rotation.z=atan2(dy-ky,x-kx);
      K.position.copy(B.position);
      G.rotation.z=phase*.86*sx+offset;
      F.position.set(x,fy,dz1+dz2);
      F.rotation.z=lift*lift*.225*sx*cos(cycle)*strength;
      S.rotation.z=-phase*1.28*sx-offset;
    });
  }
  function step(phase=0,strength=0){for(const tick of stages) tick(phase,strength);}
  step(); return step;
}
