/* A freestanding, two-sided Streamline Moderne coffee counter. Measurements in metres.
   Local +Z is the aisle. No external images, font downloads or per-frame work. */
export function cafe(T) {
  const g = new T.Group();
  g.name = 'Café Starry';
  const PI=Math.PI;
  const enamel=(color,roughness=.4,metalness=.04,extra={})=>
    new T.MeshStandardMaterial({color,roughness,metalness,...extra});
  const light=color=>new T.MeshBasicMaterial({color});
  const ivory=enamel(0xffecd0,.29), milk=enamel(0xfff8e9,.16),
        port=enamel(0x8a101c,.27,.18), leather=enamel(0xbe1821,.41),
        brass=enamel(0xd69b4b,.27,.68), bright=enamel(0xffdf9b,.19,.69),
        ochre=enamel(0xc48236,.41,.14), walnut=enamel(0x54291b,.48),
        chrome=enamel(0xdce3e5,.16,.86), black=enamel(0x241912,.42),
        amber=enamel(0x7f3212,.21,.19), olive=enamel(0x334434,.2,.16),
        roll=enamel(0xe6a44f,.58), toast=enamel(0xc37727,.62),
        glow=light(0xffdea0), porcelain=light(0xfff4d9);
  const mesh=(geo,m,x,y,z)=>{
    const o=new T.Mesh(geo,m);
    o.position.set(x,y,z);
    o.receiveShadow=!m.isMeshBasicMaterial;
    g.add(o);
    return o;
  };
  const box=(x,y,z,w,h,d,m)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z);
  const drum=(x,y,z,r,h,m,n=16)=>mesh(new T.CylinderGeometry(r,r,h,n),m,x,y,z);
  function turn(x,y,z,profile,m,n=20) {
    const pts=profile.map(([r,a])=>new T.Vector2(r,a));
    return mesh(new T.LatheGeometry(pts,n),m,x,y,z);
  }
  function ring(x,y,z,r,t,m,n=20,arc=PI*2){
    const o=mesh(new T.TorusGeometry(r,t,6,n,arc),m,x,y,z);
    o.rotation.x=PI*.5;
    return o;
  }
  // A bevelled, round-corner extrusion for the kiosk, counter and canopy.
  function slab(x,y,z,w,h,d,r,m,b=.008,n=6){
    b=Math.min(b,.42*h,.5*r);
    const a=w/2-b,c=d/2-b,rr=Math.min(r-b,a-.0001,c-.0001);
    const s=new T.Shape();
    s.moveTo(-a+rr,-c);
    s.lineTo(a-rr,-c);s.absarc(a-rr,-c+rr,rr,-PI/2,0);
    s.lineTo(a,c-rr);s.absarc(a-rr,c-rr,rr,0,PI/2);
    s.lineTo(-a+rr,c);s.absarc(-a+rr,c-rr,rr,PI/2,PI);
    s.lineTo(-a,-c+rr);s.absarc(-a+rr,-c+rr,rr,PI,PI*1.5);
    const geo=new T.ExtrudeGeometry(s,{steps:1,depth:h-b*2,curveSegments:n,bevelEnabled:b>0,bevelSegments:2,bevelSize:b,bevelThickness:b});
    if(r>.4){
      const {position,normal}=geo.attributes,vertices=new Map();
      const key=i=>[position.getX(i),position.getY(i),position.getZ(i)].map(v=>Math.round(v*100000)).join(',');
      for(let i=0;i<position.count;i++){
        const k=key(i);
        if(!vertices.has(k))vertices.set(k,new T.Vector3());
        vertices.get(k).add(new T.Vector3().fromBufferAttribute(normal,i));
      }
      for(let i=0;i<position.count;i++){
        const v=vertices.get(key(i)).normalize();
        normal.setXYZ(i,v.x,v.y,v.z);
      }
    }
    geo.rotateX(-PI/2);
    return mesh(geo,m,x,y-h/2+b,z);
  }
  function panel(w,h,draw,options={}) {
    const c=document.createElement('canvas');
    c.width=w;c.height=h;
    const ctx=c.getContext('2d');
    draw(ctx,w,h);
    const map=new T.CanvasTexture(c);
    map.colorSpace=T.SRGBColorSpace;
    map.anisotropy=4;
    return new T.MeshBasicMaterial({map,...options});
  }
  const face=(x,y,z,w,h,m)=>mesh(new T.PlaneGeometry(w,h),m,x,y,z);

  // The back wall has illuminated etched glass behind the coffee service.
  slab(0,1.57,-1.86,8.21,3.14,.46,.21,walnut,.012);
  const lightbox=panel(384,384,(ctx,w,h)=>{
    const wash=ctx.createLinearGradient(0,0,0,h);
    for(const [at,c] of [[0,'#ffe3a9'],[.1,'#fff1cf'],[.42,'#efbd7a'],[1,'#9c5128']])wash.addColorStop(at,c);
    ctx.fillStyle=wash;ctx.fillRect(0,0,w,h);
    for(let i=0;i<w;i+=12){
      ctx.fillStyle='#fff4bd3d';ctx.fillRect(i,0,2,h);
      ctx.fillStyle='#71360023';ctx.fillRect(i+3,0,4,h);
    }
    const ends=ctx.createLinearGradient(0,0,w,0);
    for(const [at,c] of [[0,'#472107a8'],[.15,'#47210700'],[.85,'#47210700'],[1,'#472107a8']])ends.addColorStop(at,c);
    ctx.fillStyle=ends;ctx.fillRect(0,0,w,h);
  });
  for(const side of [-1,1]){
    const x=2.455*side;
    for(const lx of [1.04,3.86]){
      box(lx*side,1.92,-1.45,.135,2.06,.41,walnut);
      box(lx*side,1.92,-1.233,.055,2.05,.022,bright);
    }
    for(const level of [0,1,2]){
      const h=1.02+level*.606;
      face(x,h+.305,-1.602,2.77,.606,lightbox);
      box(x,h,-1.363,2.795,.068,.52,walnut);
      box(x,h,-1.095,2.806,.025,.018,brass);
      box(x,h+.551,-1.40,2.764,.018,.17,glow);
    }
    slab(x,.945,-1.425,2.89,.115,.8,.084,ivory);
    box(x,.48,-1.31,2.81,.9,.51,port);
    for(let k=0;k<7;k++){
      const bx=x+(k-3)*.323, base=2.267;
      const h=[.36,.33,.41,.28,.38,.34,.39][k];
      const color=[amber,olive,walnut,port][(k+(side===1?2:0))%4];
      turn(bx,base,-1.334,[[.068,0],[.073,.02],[.073,h*.64],[.062,h*.7],[.025,h*.81],[.024,h]],color,9);
      drum(bx,base+h*.36,-1.334,.074,h*.33,ivory,9);
      drum(bx,base+h,-1.334,.029,.038,brass,9);
    }
    for(let i=0;i<4;i++){
      const q=x+(i-1.5)*.591;
      drum(q,1.84,-1.335,.127,.357,i%2?ochre:port);
      drum(q,2.025,-1.335,.134,.033,bright);
      drum(q,1.69,-1.335,.129,.018,brass);
      box(q,1.867,-1.21,.123,.08,.01,ivory);
      box(q,1.867,-1.202,.077,.009,.007,walnut);
    }
  }
  const menu=panel(768,600,(ctx,w,h)=>{
    ctx.fillStyle='#391c15';ctx.fillRect(0,0,w,h);
    const halo=ctx.createRadialGradient(w/2,-60,0,w/2,-60,650);
    halo.addColorStop(0,'#ffa2235a');halo.addColorStop(1,'#ffb43c00');
    ctx.fillStyle=halo;ctx.fillRect(0,0,w,h);
    ctx.strokeStyle='#d89b59';ctx.lineWidth=2;ctx.strokeRect(18,18,w-36,h-36);
    ctx.textAlign='center';ctx.fillStyle='#fff0c7';
    ctx.font='italic 89px Book, Georgia, serif';ctx.fillText('Menu',w/2,125);
    ctx.fillStyle='#eaba6c';ctx.font='bold 21px Grotesk, sans-serif';
    ctx.fillText('S I D E    P R O J E C T S',w/2,175);
    for(const [i,title] of ['Profile Studio','Skills Desk','OPENRANK'].entries()){
      const y=269+110*i;
      ctx.textAlign='left';ctx.font='bold 26px monospace';ctx.fillStyle='#eeb662';
      ctx.fillText('0'+(i+1),81,y+19);
      ctx.font='43px Grotesk, Arial, sans-serif';ctx.fillStyle='#fff1cf';ctx.fillText(title,165,y+22);
      ctx.fillStyle='#b98450';ctx.fillRect(78,y-47,w-156,1.5);
      ctx.beginPath();ctx.moveTo(643,y-5);ctx.lineTo(671,y-5);ctx.lineTo(671,y+23);ctx.moveTo(671,y-5);ctx.lineTo(640,y+26);ctx.lineWidth=3;ctx.stroke();
    }
  });
  box(0,2.01,-1.555,1.973,1.565,.17,brass);
  face(0,2.01,-1.465,1.922,1.506,menu);
  for(const side of [-1,1]){
    // Slender brass uprights curved into cream capitals.
    turn(side*3.697,0,-.67,[[.193,0],[.186,.1],[.118,.21],[.091,.56],[.091,2.48],[.112,2.68],[.177,2.80],[.286,2.88],[.34,2.916]],bright,24);
    drum(side*3.697,.235,-.67,.124,.033,chrome,24);
  }

  // The bar's fluted amber laminate follows the rounded corners continuously.
  const barZ=.38;
  slab(0,.097,barZ,7.40,.18,1.0,.45,black);
  slab(0,.119,barZ,7.452,.033,1.023,.459,brass);
  slab(0,.556,barZ,7.66,.81,1.162,.548,ochre,.015);
  for(let i=-38;i<=38;i++)box(i*.085,.552,.965,.021,.771,.019,brass);
  for(const s of [-1,1])for(let i=1;i<=10;i++){
    const a=i*PI/21;
    box(s*(3.282+.551*Math.sin(a)),.552,.413+.551*Math.cos(a),.021,.771,.018,brass).rotation.y=s*a;
  }
  slab(0,.188,barZ,7.695,.052,1.19,.55,brass);
  slab(0,.952,barZ,7.74,.077,1.201,.558,port);
  slab(0,.987,barZ,7.82,.032,1.246,.56,glow,.004);
  slab(0,1.024,barZ,7.955,.053,1.35,.605,chrome,.012);
  slab(0,1.091,barZ,8.018,.092,1.44,.623,milk,.021);
  const rest=drum(0,.267,1.141,.025,6.85,chrome);rest.rotation.z=PI/2;
  for(const x of [-3.37,-1.65,0,1.65,3.37]){
    const stay=drum(x,.267,1.045,.022,.21,chrome,10);stay.rotation.x=PI/2;
  }

  // Soft contact darkening on the concourse, no extra real-time lights.
  const shade=panel(128,128,(ctx,w,h)=>{
    const shadow=ctx.createRadialGradient(64,64,0,64,64,64);
    shadow.addColorStop(0,'#2d0e08c4');shadow.addColorStop(.49,'#34180980');shadow.addColorStop(.67,'#34170321');shadow.addColorStop(1,'#16040200');
    ctx.fillStyle=shadow;ctx.fillRect(0,0,w,h);
  },{transparent:true,depthWrite:false});
  const shadow=(x,y,z,w,d)=>face(x,y,z,w,d,shade).rotation.x=-PI/2;
  for(const x of [-2.6,0,2.6])shadow(x,.008,.57,3.39,1.67);
  for(const x of [-3.12,-1.894,-.685,.685,1.894,3.12]){
    const z=1.635;
    shadow(x,.009,z,1.01,.922);
    turn(x,0,z,[[.289,.012],[.29,.036],[.274,.057],[.173,.076],[.122,.092],[.081,.124],[.049,.182],[.038,.548],[.052,.59],[.119,.647],[.239,.68]],chrome,24);
    drum(x,.687,z,.262,.035,bright,24);
    turn(x,0,z,[[.236,.701],[.266,.708],[.285,.729],[.29,.779],[.281,.811],[.245,.833],[.128,.836],[0,.839]],leather,28);
    ring(x,.805,z,.283,.005,port,26);
    ring(x,.306,z,.207,.013,chrome);
    const cross=drum(x,.31,z,.012,.402,chrome,8);cross.rotation.z=PI/2;
  }
  // The soffit curves into the burgundy marquee.
  slab(0,2.932,-.405,8.238,.145,3.254,1.526,ochre,.048,8);
  slab(0,3.005,-.405,8.395,.037,3.318,1.54,glow,.005,8);
  slab(0,3.065,-.405,8.493,.085,3.365,1.546,bright,.019,8);
  slab(0,3.443,-.405,8.504,.716,3.377,1.55,port,.026,10);
  slab(0,3.809,-.405,8.576,.057,3.387,1.546,bright,.012,8);
  slab(0,3.908,-.405,8.591,.144,3.39,1.551,ivory,.051,8);
  const title=panel(1536,320,(ctx,w,h)=>{
    ctx.fillStyle='#fff3d7';ctx.textAlign='center';ctx.textBaseline='alphabetic';
    ctx.font='italic 257px Book, Georgia, serif';
    ctx.translate(w/2,222);
    const scale= Math.min(1.21,(w-120)/ctx.measureText('Café Starry').width);
    ctx.scale(scale,1);
    ctx.shadowBlur=27;ctx.shadowColor='#ff9646';
    ctx.fillText('Café Starry',0,0);ctx.lineWidth=3;ctx.strokeStyle='#fff3d7';ctx.strokeText('Café Starry',0,0);
  },{transparent:true,depthWrite:false});
  face(0,3.448,1.291,3.27,.677,title);
  for(const side of [-1,1]){
    for(let i=0;i<3;i++)box(side*(2.281+i*.044),3.445+(i-1)*.061,1.294,.789-.088*i,i===1?.022:.011,.016,bright);
    const geo=new T.OctahedronGeometry(1);
    geo.scale(.085,.156,.021);
    mesh(geo,porcelain,side*1.766,3.447,1.312);
    for(const f of [1.174,3.068]){
      const x=side*f,z=.286;
      drum(x,2.835,z,.103,.061,chrome);
      drum(x,2.589,z,.009,.53,walnut,8);
      drum(x,2.349,z,.034,.068,brass);
      turn(x,2.154,z,[[.181,0],[.172,.071],[.135,.133],[.092,.161],[.042,.18],[0,.184]],chrome,24);
      turn(x,2.154,z,[[0,-.153],[.077,-.145],[.122,-.125],[.159,-.08],[.18,0]],porcelain,24);
      ring(x,2.154,z,.177,.01,bright);
    }
  }
  // Counter service: a two-group machine, pressure dials, wands and a hopper.
  const counter=1.137;
  function cup(x,y,z,s=1,full=false) {
    const form=[[.044,0],[.049,.012],[.062,.034],[.073,.089],[.07,.093],[.065,.09],[.055,.032],[0,.012]];
    turn(x,y,z,form.map(([r,h])=>[s*r,s*h]),milk,16);
    const handle=ring(x+.073*s,y+.052*s,z,.028*s,.007*s,milk,10,PI*1.21);
    handle.rotation.set(0,0,-PI*.57);
    if(full)drum(x,y+.077*s,z,.066*s,.002,walnut,18);
  }
  function service(x,z){
    shadow(x,counter+.002,z,.41,.33);
    turn(x,counter+.003,z,[[0,0],[.083,.002],[.115,.013],[.117,.018],[.105,.018],[.07,.012],[0,.01]],milk,22);
    cup(x,counter+.013,z,.945,true);
    const spoon=box(x+.046,counter+.029,z+.076,.098,.004,.009,chrome);
    spoon.rotation.y=.23;
    mesh(new T.SphereGeometry(.015,9,5),chrome,x+.095,counter+.028,z+.064).scale.set(1,.2,.5);
  }
  const e=-2.396;
  shadow(e,counter+.002,.379,1.598,.883);
  slab(e,1.204,.347,1.147,.107,.682,.082,chrome,.012,3);
  slab(e,1.267,.511,1.033,.023,.302,.024,black,.004,2);
  for(let i=0;i<19;i++)box(e+(i-9)*.053,1.281,.515,.021,.006,.277,chrome);
  slab(e,1.46,.169,1.095,.42,.381,.066,chrome,.016,3);
  slab(e,1.651,.31,1.173,.224,.602,.1,port,.041,5);
  slab(e,1.778,.31,1.102,.053,.519,.088,chrome,.014,4);
  for(const side of [-1,1]){
    const x=e+side*.194;
    drum(x,1.526,.495,.089,.121,chrome);
    drum(x,1.462,.495,.069,.037,black);
    const handle=drum(x+.072,1.465,.59,.019,.236,black,12);
    handle.rotation.set(PI*.5,.655,0);
    drum(x,1.418,.495,.014,.058,bright);
    cup(x,1.285,.497,.81);
    const q=e+side*.418;
    drum(q,1.651,.63,.063,.06,chrome,22).rotation.x=PI/2;
    drum(q,1.651,.662,.048,.008,ivory,22).rotation.x=PI/2;
    box(q+.006,1.664,.667,.004,.041,.003,black).rotation.z=-.37;
    for(let i=0;i<3;i++){
      drum(x-.047+i*.047,1.653,.618,.016,.037,chrome,10).rotation.x=PI/2;
      drum(x-.047+i*.047,1.653,.639,.011,.007,i===0?glow:black,10).rotation.x=PI/2;
    }
    const wand=drum(q,1.44,.484,.012,.228,chrome,10);wand.rotation.z=side*.32;
  }
  for(let i=0;i<5;i++)cup(e-.391+i*.186,1.805,.422,.786);
  const mill=e+.92;
  slab(mill,1.167,.32,.298,.057,.417,.056,chrome,.01,3);
  drum(mill,1.373,.263,.109,.408,port,18);
  drum(mill,1.558,.263,.126,.102,chrome,18);
  turn(mill,1.607,.263,[[.046,0],[.143,.146],[.142,.287]],amber);
  drum(mill,1.902,.263,.154,.025,black,18);
  box(mill,1.474,.369,.104,.11,.137,chrome);
  for(const [cx,cz] of [[-3.205,.65],[-.67,.726],[.601,.75],[2.92,.681]])service(cx,cz);
  // Croissants under glass. The irregular ridges are part of each pastry.
  const glass=enamel(0xfff5df,.11,.3,{transparent:true,opacity:.155,depthWrite:false});
  function pastryCase(x,z) {
    shadow(x,counter+.002,z,.72,.718);
    turn(x,counter,z,[[.184,0],[.165,.017],[.066,.049],[.052,.102],[.253,.114],[.287,.132],[.286,.152],[.253,.149],[0,.139]],bright,24);
    drum(x,counter+.149,z,.257,.013,ivory,24);
    for(const row of [-1,0,1])for(let i=-3;i<=3;i++){
      const r=1-.192*Math.abs(i);
      const pastry=mesh(new T.SphereGeometry(1,9,6),i%2===0?roll:toast,x+i*.046,counter+.156+.04*r,z+row*.122+.006*i*i);
      pastry.scale.set(.052,.05*r,.065*r);pastry.rotation.y=-i*.225;
    }
    turn(x,counter,z,[[.267,.155],[.266,.299],[.254,.351],[.221,.394],[.172,.422],[.120,.433],[.056,.441],[0,.441]],glass,28);
    // A curved catchlight at the lip helps read transparent glass in indirect light.
    for(const sign of [1,-1]){
      const curve=new T.CatmullRomCurve3([[.266,.232],[.266,.295],[.252,.35],[.22,.392],[.185,.414]].map(([r,h])=>new T.Vector3(sign*.8*r,h,.608*r)));
      mesh(new T.TubeGeometry(curve,10,.0037,4,false),porcelain,x,counter,z);
    }
    drum(x,counter+.451,z,.019,.035,brass);
    mesh(new T.SphereGeometry(.036,14,9),chrome,x,counter+.48,z);
    ring(x,counter+.157,z,.267,.007,chrome,28);
  }
  pastryCase(1.335,.435);
  pastryCase(2.066,.435);
  // Stack of clean porcelain and a small check presenter.
  for(let i=0;i<5;i++)drum(3.318,counter+.014+.024*i,.376,.181,.02,ivory,20);
  const card=slab(.012,counter+.014,.313,.356,.021,.272,.026,walnut,.004,3);
  card.rotation.y=-.177;
  box(.012,counter+.029,.313,.239,.009,.181,ivory).rotation.y=-.177;
  for(const s of [-1,1]){
    for(const x of [1.512,1.752,1.992,2.232]){
      cup(x*s,1.055,-1.293,1.02);
      cup(x*s,1.113,-1.293,1.02);
    }
    for(let i=0;i<4;i++){
      const bx=s*(2.662+i*.289);
      drum(bx,1.261,-1.34,.112,.406,i%2?olive:amber,12);
      drum(bx,1.488,-1.34,.092,.057,bright,12);
      drum(bx,1.266,-1.34,.114,.139,ivory,12);
    }
  }
  return g;
}
