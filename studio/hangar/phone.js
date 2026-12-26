// A red Bakelite telephone in a stand-alone, arched terminal booth.
export function telephone(T){
  const booth=new T.Group(),pi=Math.PI;
  booth.name='Contact • House phone';
  const coat=(color,roughness=.3,metalness=.09)=>new T.MeshStandardMaterial({color,roughness,metalness});
  const cherry=coat(0xd51319,.19,.22),dark=coat(0x710a0f,.3,.19),ivory=coat(0xfff2df,.38),
        ruby=coat(0xa21118,.36),champagne=coat(0xe2b167,.24,.74),
        cord=coat(0x8a110e,.32),black=coat(0x281716,.47,.04),print=coat(0xffe7bd,.44),
        light=new T.MeshBasicMaterial({color:0xffeda9});
  ivory.side=T.DoubleSide;
  function add(g,geo,material,x=0,y=0,z=0) {
    const m=new T.Mesh(geo,material);m.position.set(x,y,z);
    if(!material.isMeshBasicMaterial)m.castShadow=m.receiveShadow=true;
    g.add(m);return m;
  }
  function image(w,h,draw){
    const c=document.createElement('canvas'); c.width=w;c.height=h;
    draw(c.getContext('2d'));
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
    return new T.MeshBasicMaterial({map,alphaTest:.28});
  }
  function curve(g,pts,r,m,n=32,k=7) {
    const line=new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q)));
    return add(g,new T.TubeGeometry(line,n,r,k),m);
  }
  function frame(w,h,r,y=0) {
    const a=w/2,b=y+h-r;
    const s=new T.Shape();s.moveTo(-a,y);s.lineTo(-a,b);
    s.quadraticCurveTo(-a,y+h,-a+r,y+h);s.lineTo(a-r,y+h);
    s.quadraticCurveTo(a,y+h,a,b);s.lineTo(a,y);s.closePath();return s;
  }
  function round(w,h,r) {
    const a=w/2,b=h/2,s=new T.Shape();
    s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);
    s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);
    s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);
    s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);
    return s;
  }
  function extrude(s,d,r=.01){
    return new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:r>0,bevelSize:r,bevelThickness:r,bevelSegments:3,curveSegments:9});
  }
  function countertop(g,x,y,z,w,l,t,r,m,b=.012){
    return add(g,extrude(round(w,l,r),t,b).rotateX(-pi/2),m,x,y,z);
  }
  // Moulded shell, shadow reveal, brass and milk-glass trim.
  countertop(booth,0,0.012,0,2.02,1.15,.072,.18,black);
  countertop(booth,0,.077,0,2.065,1.16,.057,.18,champagne);
  countertop(booth,0,.143,0,2.045,1.128,.795,.185,ruby);
  add(booth,extrude(frame(2.12,2.596,.62,.147),.18,.035),ivory,0,0,-.67);
  add(booth,extrude(frame(1.97,1.663,.57,.942),.048,.012),dark,0,0,-.5);
  const surround=frame(2.12,2.586,.62,.147);
  surround.holes.push(frame(1.88,1.645,.51,.947));
  add(booth,extrude(surround,.59,.025),ivory,0,0,-.549);
  const outline=frame(2.036,1.704,.58,.967);
  outline.holes.push(frame(1.999,1.685,.56,.967));
  add(booth,extrude(outline,.009,.001),champagne,0,0,.069);
  const lampFrame=frame(1.821,1.586,.503,.973);
  lampFrame.holes.push(frame(1.79,1.568,.485,.973));
  add(booth,extrude(lampFrame,.012,.002),light,0,0,-.42);
  // A thin brass apron and a full bullnose shelf.
  countertop(booth,0,.884,.05,2.158,1.228,.065,.235,champagne,.018);
  countertop(booth,0,.956,.05,2.17,1.244,.072,.232,ivory,.028);
  add(booth,new T.BoxGeometry(1.69,.628,.03),dark,0,.515,.567);
  for(let i=-19;i<=19;i++)
    add(booth,new T.CylinderGeometry(.02,.02,.62,8),i%10===0?champagne:ruby,i*.043,.515,.587);
  const letter=image(1536,720,c=>{
    c.fillStyle='#fff2d7';
    c.save();c.translate(669,5);c.scale(2.56,2.56);
    c.fill(new Path2D('M46 0C48 15 49 17 68 21C49 24 48 26 46 42C43 25 42 24 22 21C42 18 43 16 46 0ZM1 13H37L32 16H5ZM5 19H24L17 21L24 23H10ZM13 26H32L37 29H17Z'));
    c.restore();c.textAlign='center';
    c.font='italic 313px Book, Georgia, serif';c.fillText('Contact',768,398,1310);
    c.fillRect(103,476,1330,3);
    c.font='92px Grotesk, Arial, sans-serif';c.fillText('yaonan1127@gmail.com',768,624,1400);
  });
  add(booth,new T.PlaneGeometry(1.583,.742),letter,0,2.079,-.424);
  const set=new T.Group();set.position.set(.155,1.06,.136);set.rotation.y=-.20;booth.add(set);
  // Cross-sections through the curved red telephone casing, raised at the back.
  const base=new T.Shape();
  base.moveTo(-.255,.035);base.lineTo(.271,.035);base.quadraticCurveTo(.278,.117,.254,.151);
  base.lineTo(-.076,.344);base.quadraticCurveTo(-.156,.39,-.236,.357);
  base.lineTo(-.255,.035);
  countertop(set,0,.013,0,.456,.513,.025,.045,black,.008);
  add(set,extrude(base,.414,.027).translate(0,0,-.207).rotateY(-pi/2),cherry);
  for(const side of [-1,1]){
    countertop(set,.123*side,.31,-.146,.039,.207,.15,.019,cherry,.01);
    countertop(set,.136*side,.366,-.16,.092,.087,.012,.016,dark,.008);
  }
  // Rotary dial, brass finger stop and an escutcheon with raised finger holes.
  const dial=new T.Group();set.add(dial);dial.position.set(0,.266,.085);dial.rotation.x=-pi/3;
  function medallion(g,r,t,z,m) {
    return add(g,new T.CylinderGeometry(r,r,t,48).rotateX(pi/2),m,0,0,z);
  }
  function hoop(g,r,t,x,y,z,m,n=36) {
    return add(g,new T.TorusGeometry(r,t,6,n),m,x,y,z);
  }
  medallion(dial,.168,.035,.007,dark);medallion(dial,.161,.017,.027,cherry);
  hoop(dial,.162,.004,0,0,.034,champagne);
  medallion(dial,.072,.016,.036,print);hoop(dial,.074,.005,0,0,.047,champagne);
  const numberRing=image(512,512,c=>{
    c.translate(256,256);c.fillStyle='#fff1d2';c.font='bold 34px Arial';c.textAlign='center';
    for(let i=0;i<10;i++){
      const a=(32+30*i)*pi/180;
      c.fillText((i+1)%10,205*Math.cos(a),-205*Math.sin(a)+12);
    }
    c.fillStyle='#87130e';c.font='bold italic 44px Arial';c.fillText('Starry',0,14);
  });
  add(dial,new T.PlaneGeometry(.346,.346),numberRing,0,0,.049);
  for(let i=0;i<10;i++){
    const a=(32+30*i)*pi/180,x=.106*Math.cos(a),y=.106*Math.sin(a);
    add(dial,new T.CircleGeometry(.0215,16),dark,x,y,.037);
    hoop(dial,.0215,.0026,x,y,.04,champagne,16);
  }
  curve(dial,[[.072,-.025,.041],[.119,-.036,.055],[.16,-.051,.043]],.007,champagne,10);
  // One sculpted handle with flared receiver shells, matching seam and cap.
  curve(set,[[-.305,.421,-.167],[-.215,.483,-.167],[0,.497,-.167],[.215,.483,-.167],[.305,.421,-.167]],.061,cherry,34,14);
  for(const side of [1,-1]){
    const ear=new T.Group();set.add(ear);
    ear.position.set(side*.291,.405,-.164);ear.rotation.z=-side*.289;
    const profile=[[0,-.103],[.084,-.103],[.111,-.093],[.116,-.066],[.116,-.035],[.115,.004],[.104,.05],[.086,.081],[.055,.099],[.001,.107]];
    add(ear,new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),28),cherry);
    add(ear,new T.TorusGeometry(.116,.0032,6,28).rotateX(pi/2),dark,0,-.04,0);
    add(ear,new T.TorusGeometry(.112,.006,6,28).rotateX(pi/2),dark,0,-.087,0);
  }
  const cable=[[-.379,.39,-.158],[-.489,.337,-.135],[-.558,.043,-.035],[-.728,.033,.134],[-.722,.033,.341],[-.56,.033,.431],[-.346,.033,.354],[-.203,.091,.122]];
  const path=new T.CatmullRomCurve3(cable.map(p=>new T.Vector3(...p)));
  const turns=[];
  for(let i=0;i<=224;i++){
    const t=i/224,u=path.getPoint(t),direction=path.getTangent(t),
          a=direction.clone().cross(new T.Vector3(0,1,0)).normalize(),b=direction.clone().cross(a),
          r=.021*Math.min(1,12*t,12-12*t);
    u.addScaledVector(a,r*Math.sin(56*pi*t)).addScaledVector(b,r*Math.cos(56*pi*t));
    turns.push(u);
  }
  add(set,new T.TubeGeometry(new T.CatmullRomCurve3(turns),224,.009,6),cord);
  return booth;
}
