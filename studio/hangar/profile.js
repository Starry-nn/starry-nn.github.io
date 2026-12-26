// Lacquered passenger-information kiosk. The portrait remains an unmodified 3:4 sRGB texture.
export function profile(T,portrait) {
  const root=new T.Group();
  root.name='Nan Yao · About';
  const enamel=(color,roughness,metalness)=>new T.MeshStandardMaterial({color,roughness,metalness});
  const lacquer=enamel(0x9a131e,.23,.15),alloy=enamel(0xeadfc9,.19,.85),
        gold=enamel(0xe5ae61,.24,.75),ivory=enamel(0xffedd2,.37,.08);
  const add=(geo,m,x,y,z)=>{
    const item=new T.Mesh(geo,m);
    item.position.set(x,y,z);
    if(!m.isMeshBasicMaterial)item.castShadow=item.receiveShadow=true;
    root.add(item);return item;
  };
  function frame(w,h,r,z,d,m,b){
    const x=w/2-b,y=h/2-b;
    const s=new T.Shape();
    s.moveTo(-x+r,-y);
    s.lineTo(x-r,-y);s.quadraticCurveTo(x,-y,x,-y+r);
    s.lineTo(x,y-r);s.quadraticCurveTo(x,y,x-r,y);
    s.lineTo(-x+r,y);s.quadraticCurveTo(-x,y,-x,y-r);
    s.lineTo(-x,-y+r);s.quadraticCurveTo(-x,-y,-x+r,-y);
    const geo=new T.ExtrudeGeometry(s,{curveSegments:8,steps:1,depth:d-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3});
    add(geo,m,0,1.836,z-d*.5+b);
  }
  const base=(m,points)=>add(new T.LatheGeometry(points.map(([r,y])=>new T.Vector2(r,y)),40),m,0,0,0);
  base(alloy,[[.578,.001],[.584,.038],[.554,.061],[.369,.083],[.245,.118],[.185,.168],[.125,.26],[.112,.49],[.131,.636],[.189,.729],[.273,.795],[.366,.841],[.366,.874],[0,.874]]);
  base(lacquer,[[.584,.009],[.587,.019],[.585,.028]]);
  base(gold,[[.194,.161],[.184,.184],[.175,.192]]);
  frame(2.278,1.956,.232,-.02,.37,lacquer,.054);
  frame(2.289,1.967,.242,.012,.028,gold,.007);
  frame(2.187,1.866,.182,.158,.088,alloy,.018);
  frame(2.142,1.821,.162,.205,.049,ivory,.011);
  // Backlit sign printed on ivory with the same winged star as the terminal.
  const c=document.createElement('canvas');
  c.width=1536;c.height=1224;
  const ctx=c.getContext('2d'),red='#99101b',paper='#fff1d7',ink='#321d16';
  ctx.fillStyle=paper;ctx.fillRect(0,0,c.width,c.height);
  ctx.fillStyle=red;ctx.fillRect(0,0,c.width,236);ctx.fillRect(0,248,c.width,5);
  ctx.fillStyle=paper;ctx.font='bold 126px Grotesk, Arial, sans-serif';ctx.fillText('About',52,164);
  ctx.strokeStyle=paper;ctx.lineWidth=12;
  ctx.beginPath();ctx.arc(1397,118,72,0,Math.PI*2);ctx.stroke();
  ctx.beginPath();ctx.moveTo(1363,152);ctx.lineTo(1431,84);ctx.lineTo(1431,146);ctx.moveTo(1431,84);ctx.lineTo(1369,84);ctx.stroke();
  ctx.fillStyle=red;ctx.save();ctx.translate(823,357);ctx.scale(2.7,2.7);
  ctx.beginPath();ctx.moveTo(46,0);ctx.bezierCurveTo(48,15,49,17,68,21);ctx.bezierCurveTo(49,24,48,26,46,42);
  ctx.bezierCurveTo(43,25,42,24,22,21);ctx.bezierCurveTo(42,18,43,16,46,0);ctx.fill();
  ctx.fillRect(0,14,34,3);ctx.fillRect(6,20,14,3);ctx.fillRect(12,26,22,3);
  ctx.restore();
  ctx.font='bold italic 73px Grotesk, Arial, sans-serif';ctx.fillText('Starry',1030,439);
  ctx.font='186px Book, Georgia, serif';
  const first=ctx.measureText('Nan').width;
  ctx.fillText('Nan',817,675,320);
  ctx.font='italic 186px Book, Georgia, serif';
  ctx.fillText('Yao',831+Math.min(first,320),675,298);
  ctx.fillStyle='#b9824e';ctx.fillRect(828,758,647,4);
  ctx.fillStyle=ink;ctx.font='54px Grotesk, Arial, sans-serif';
  ['AI venture','Product','Media'].forEach((text,i)=>ctx.fillText(text,829,867+i*92));
  // The portrait and the typography are independent planes, no tint shared.
  ctx.lineWidth=5;ctx.strokeStyle='#c1945f';ctx.strokeRect(52,301,656,866);
  const texture=new T.CanvasTexture(c);
  texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
  const sign=new T.MeshBasicMaterial({map:texture,toneMapped:false,fog:false});
  add(new T.PlaneGeometry(2,1.59375),sign,0,1.836,.232);
  const photo=new T.MeshBasicMaterial({map:portrait,toneMapped:false,fog:false});
  add(new T.PlaneGeometry(.8125,1.083333),photo,(380-768)/768,1.836+(612-734)/768,.236);
  // Rear enamel star inlay, readable when approaching from the opposite side.
  const badge=new T.Shape();
  badge.moveTo(0,.47);badge.bezierCurveTo(.045,.106,.1,.08,.55,0);
  badge.bezierCurveTo(.1,-.08,.045,-.106,0,-.47);
  badge.bezierCurveTo(-.045,-.106,-.1,-.08,-.55,0);
  badge.bezierCurveTo(-.1,.08,-.045,.106,0,.47);
  add(new T.ExtrudeGeometry(badge,{bevelEnabled:false,depth:.014,curveSegments:10}),gold,0,1.836,-.216);
  return root;
}
