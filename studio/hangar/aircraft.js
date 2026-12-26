// Starry Air • a swept-wing, four-engine jet. Dimensions in metres, nose at x=0.
export function aircraft(T) {
  const group = new T.Group(), batches = new Map(), pi = Math.PI;
  group.name = 'Starry Air • NY 727';
  function batch(geometry, material) {
    let b = batches.get(material);
    if (!b) batches.set(material, b={pos:[], normals:[], uv:[], index:[]});
    const {position,normal,uv}=geometry.attributes, offset=b.pos.length/3;
    for(let k=0;k<position.count;k++) {
      b.pos.push(position.getX(k),position.getY(k),position.getZ(k));
      b.normals.push(normal.getX(k),normal.getY(k),normal.getZ(k));
      b.uv.push(uv?.getX(k)||0,uv?.getY(k)||0);
    }
    if (geometry.index) for(const i of geometry.index.array) b.index.push(offset+i);
    else for(let i=0;i<position.count;i++)b.index.push(offset+i);
    geometry.dispose();
  }
  // A reusable patch builder for the shaped fuselage, nacelles and airfoils.
  function surface(cols,rows,point,material,reverse=false) {
    const p=[],uv=[],indices=[];
    for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
      const [x,y,z,u=0,v=0]=point(i,j);
      p.push(x,y,z);uv.push(u,v);
      if(!i||!j)continue;
      const d=p.length/3-1,c=d-1,b=d-cols-1,a=b-1;
      if(reverse) indices.push(a,c,b,b,c,d);
      else indices.push(a,b,c,b,d,c);
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(p,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setIndex(indices);g.computeVertexNormals();
    batch(g,material);
  }
  const enamel=(color,metalness=.20,roughness=.37,extra={})=>
    new T.MeshStandardMaterial({color,metalness,roughness,...extra});
  const ivory=enamel(0xfff7e6), aluminium=enamel(0xc4c7c9,.6,.32),
        bright=enamel(0xe2e0d9,.82,.22), graphite=enamel(0x3c3d3f,.45,.51),
        rubber=enamel(0x18191b,.12,.85), red=enamel(0xb51119,.16,.32),
        finPaint=enamel(0xb4111b,.16,.31);
  function paint(w,h,fn) {
    const canvas=document.createElement('canvas');
    canvas.width=w;canvas.height=h;
    fn(canvas.getContext('2d'));
    const map=new T.CanvasTexture(canvas);
    map.colorSpace=T.SRGBColorSpace;
    map.anisotropy=4;
    return map;
  }
  function mark(ctx,x,y,w,h,color) {
    ctx.save();ctx.translate(x,y);ctx.scale(w/68,h/42);
    ctx.fillStyle=color;
    ctx.fill(new Path2D('M46 0C48 15 49 17 68 21C49 24 48 26 46 42C43 25 42 24 22 21C42 18 43 16 46 0ZM1 13H37L32 16H5ZM5 19H24L17 21L24 23H10ZM13 26H32L37 29H17Z'));
    ctx.restore();
  }
  // Two mirrored cylinder unwraps share one atlas. The wordmark reads correctly
  // on the port and starboard sides, even as the viewer moves down the pier.
  const skin=paint(4096,1024,c=>{
    for(const side of [1,-1]){
      c.save();c.setTransform(side*4096/39,0,0,-512/6,side===1?0:4096,side===1?256:768);
      const stripe=(y,h,color)=>{c.fillStyle=color;c.fillRect(0,y,39,h)};
      stripe(-3,6,'#fff9ef');
      const metal=c.createLinearGradient(0,-3,0,0);
      for(const [pos,color] of [[0,'#797978'],[.42,'#b8afa1'],[.82,'#e4ded2'],[.94,'#bac4cb'],[1,'#edf2f3']])metal.addColorStop(pos,color);
      stripe(-3,2.955,metal);
      for(const y of [-2.45,-2.1,-1.25,-.64,-.35,-.05,.92,2.37]){
        stripe(y,.011,'#241e1a36');stripe(y+.013,.011,'#fff5');
      }
      for(let x=1.98;x<37.7;x+=1.29){
        c.fillStyle='#241e1a1e';c.fillRect(x,-3,.011,6);
        c.fillStyle='#ffffff50';c.fillRect(x+.011,-2.97,.014,5.9);
      }
      stripe(.014,.265,'#bb1018');stripe(.31,.043,'#ac1118');
      stripe(-.047,.025,'#aa7832');
      function poly(points,fill,stroke,width=.018){
        c.beginPath();
        for(const [x,y] of points)c.lineTo(x,y);
        c.closePath();c.fillStyle=fill;c.fill();
        if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke()}
      }
      const shield=c.createLinearGradient(2,3,3,.6);
      shield.addColorStop(0,'#132432');shield.addColorStop(.6,'#263643');shield.addColorStop(1,'#12171c');
      const panes=[
        [[1.65,2.96],[2.49,2.96],[2.95,1.71],[2.26,1.47]],
        [[2.31,1.39],[3.01,1.65],[3.58,1.28],[2.96,.85]],
        [[3.02,.80],[3.66,1.22],[4.04,1.04],[4.05,.64],[3.24,.63]],
        [[4.13,.64],[4.12,1.01],[4.42,.91],[4.53,.62]]
      ];
      for(const pane of panes)poly(pane,shield,'#858580',.032);
      poly([[1.7,2.85],[1.93,2.8],[2.45,1.64],[2.28,1.57]],'#ffffff23');
      poly([[1.48,2.92],[1.6,2.92],[2.26,1.37],[2.82,.91],[1.63,1.29]],'#352d2b');
      // Dark composite radome.
      c.fillStyle='#2a2b2d';c.fillRect(0,-3,.56,6);
      c.fillStyle='#a8a4a1';c.fillRect(.56,-3,.026,6);
      function rr(x,y,w,h,r,fill) {
        c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();
      }
      function port(x,y,w=.301,h=.433) {
        rr(x-w/2-.023,y-h/2-.022,w+.046,h+.044,w*.51,'#827a71');
        rr(x-w/2-.011,y-h/2-.006,w+.022,h+.023,w*.50,'#c1c2c1');
        const glass=c.createLinearGradient(x-.03,y-h/2,x+.03,y+h/2);
        glass.addColorStop(0,'#131315');glass.addColorStop(.65,'#293543');glass.addColorStop(1,'#69727a');
        rr(x-w/2+.008,y-h/2+.009,w-.016,h-.018,w*.414,glass);
        rr(x-w/2+.038,y+.004,.022,.107,.011,'#fff7ee80');
        if(Math.cos(x*3)>.8)rr(x-w/2+.027,y+.044,w-.054,.14,.05,'#c9c5c0');
      }
      for(let k=0;k<40;k++) {
        const x=6.48+k*.633;
        if(k===17||k===19) {
          rr(x-.28,-.29,.56,1.225,.11,'#736960');
          rr(x-.26,-.27,.52,1.185,.1,'#fdf3e3');
          c.fillStyle='#bb1018';c.fillRect(x-.26,.014,.52,.265);
        }
        port(x,.652);
      }
      for(const x of [5.36,32.18]){
        c.lineWidth=.018;c.strokeStyle='#766d64';
        c.beginPath();c.roundRect(x-.452,-.97,.904,2.08,.14);c.stroke();
        c.fillStyle='#c3bfb6';c.fillRect(x-.52,-1,.99,.07);
        rr(x-.15,1.16,.3,.085,.02,'#b0191f');
        port(x,.64,.216,.28);
        rr(x-.14,-.16,.29,.108,.04,'#81776c');
        rr(x-.12,-.13,.24,.055,.02,'#ddd9d5');
      }
      c.save();c.translate(9.88,1.25);c.scale(side,-1);
      mark(c,-3.41,-1.06,1.94,1.24,'#b8121c');
      c.fillStyle='#a41218';
      c.scale(.01,.01);c.font='italic 900 169px Arial, sans-serif';
      c.fillText('Starry',-124,0,495);
      c.restore();
      c.save();c.translate(29.1,-.29);c.scale(.01*side,-.01);
      c.fillStyle='#443e38';c.font='bold 23px monospace';c.fillText('N 727 NY',-59,0);
      c.restore();
      c.restore();
    }
  });
  const topcoat=enamel(0xffffff,.13,.38,{map:skin});
  const bare=enamel(0xffffff,.59,.30,{map:skin});
  // Longitudinal stations [x, half breadth, keel, crown].
  const stations=[
    [0,.001,3.085,3.09],[.06,.23,2.92,3.24],[.24,.52,2.74,3.43],
    [.58,.83,2.52,3.65],[1.13,1.12,2.34,3.94],[1.69,1.32,2.22,4.16],
    [2.49,1.56,1.96,4.64],[3.55,1.76,1.76,5.07],[4.68,1.84,1.67,5.33],
    [6.33,1.87,1.64,5.44],[29.5,1.87,1.64,5.44],[31,1.82,1.84,5.43],
    [32.9,1.60,2.38,5.37],[34.8,1.19,3.16,5.28],[37,.68,4.04,5.17],
    [38.7,.26,4.68,5.09],[39,.008,4.89,4.91]
  ];
  const rings=[stations[0]];
  const slope=(j,k)=>{
    const f=(i)=> (stations[i+1][k]-stations[i][k])/(stations[i+1][0]-stations[i][0]);
    if(!j)return f(0);
    if(j===stations.length-1)return f(j-1);
    const a=f(j-1), b=f(j);
    return a*b<=0?0:2*a*b/(a+b);
  };
  for(let j=0;j<stations.length-1;j++){
    const a=stations[j],b=stations[j+1],length=b[0]-a[0];
    const steps=Math.max(3,Math.ceil(length/.84));
    for(let k=1;k<=steps;k++){
      const f=k/steps;
      rings.push(a.map((v,i)=>v+(b[i]-v)*f*f*(3-2*f)+length*f*(1-f)*((1-f)*slope(j,i)-f*slope(j+1,i))));
    }
  }
  for(const side of [1,-1])for(const half of [0,1]) {
    surface(rings.length-1,22,(i,j)=>{
      const [x,r,low,high]=rings[i],t=(j/22+half-1)*pi/2;
      return [x,(high+low)/2+(high-low)/2*Math.sin(t),side*r*Math.cos(t),side===1?x/39:1-x/39,(side===1?.75:.25)+t/(pi*2)];
    },half?topcoat:bare,side<0);
  }
  // Root, break and tip airfoil paths [z, leading X, chord, centre Y, thickness].
  function foil(samples,side,mat){
    surface(20,samples.length-1,(i,j)=>{
      const [z,x,chord,y,thickness]=samples[j],a=i*pi/10;
      return [x+chord*(1-Math.cos(a))*.5,y+thickness*Math.sin(a)*(.48+.2*Math.cos(a)),z*side];
    },mat,side>0);
  }
  function slab(shape,depth,z,mat){
    const s=new T.Shape(shape.map(p=>new T.Vector2(...p)));
    const geo=new T.ExtrudeGeometry(s,{depth,bevelEnabled:false});
    batch(geo.translate(0,0,z-depth/2),mat);
  }
  function tube(a,b,r,mat,radial=12,r2=r) {
    const v=new T.Vector3(...b).sub(new T.Vector3(...a)),m=new T.Vector3(...a).addScaledVector(v,.5);
    const cyl=new T.CylinderGeometry(r2,r,v.length(),radial);
    cyl.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()));
    batch(cyl.translate(m.x,m.y,m.z),mat);
  }
  function lathe(x,y,z,profile,mat){
    // Section from front lip to rear. Positive X is the exhaust direction.
    surface(profile.length-1,26,(i,j)=>{
      const [u,r]=profile[i],a=2*pi*j/26;
      return [x+u,y+r*Math.sin(a),z+r*Math.cos(a)];
    },mat);
  }
  const blades=paint(256,256,c=>{
    c.translate(128,128);
    c.fillStyle='#18181b';c.fillRect(-128,-128,256,256);
    for(let i=0;i<22;i++){
      c.rotate(pi/11);c.fillStyle='#565958';
      c.beginPath();c.moveTo(17,0);c.quadraticCurveTo(49,-11,124,9);c.lineTo(126,24);c.quadraticCurveTo(50,-3,17,5);c.fill();
    }
  });
  const fans=enamel(0x999692,.32,.42,{map:blades});
  function engine(x,y,z){
    lathe(x,y,z,[[0,.63],[.045,.683],[.17,.72],[.27,.725]],bright);
    lathe(x,y,z,[[.27,.725],[.56,.742],[1.4,.725],[2.28,.668],[2.94,.596]],aluminium);
    lathe(x,y,z,[[2.94,.596],[3.19,.52],[3.23,.49]],graphite);
    lathe(x,y,z,[[.32,.552],[.116,.564],[.028,.583],[0,.63]],graphite);
    lathe(x,y,z,[[.7,.742],[.83,.742]],red);
    tube([x+3.24,y,z],[x+3.31,y,z],.49,graphite,24,.48);
    batch(new T.CircleGeometry(.557,28).rotateY(-pi/2).translate(x+.31,y,z),fans);
    lathe(x,y,z,[[.101,.008],[.16,.102],[.3,.144]],aluminium);
    slab([[x+.64,y+.48],[x+1.2,y+1.02],[x+3.7,y+1.35],[x+4.62,y+1.19],[x+2.82,y+.39]],.26,z,aluminium);
  }
  function wheel(x,y,z,r,width){
    const rubberRing=new T.TorusGeometry(r-.5*width,width*.5,8,20);
    batch(rubberRing.translate(x,y,z),rubber);
    tube([x,y,z-.39*width],[x,y,z+.39*width],r*.72,graphite,16);
    tube([x,y,z-.46*width],[x,y,z+.46*width],r*.47,aluminium,14);
    tube([x,y,z-.51*width],[x,y,z+.51*width],r*.27,graphite,12);
  }
  for(const side of [-1,1]){
    foil([[1.1,12.7,9,2.23,.92],[6.77,16.31,5.4,2.74,.66],[16.54,22.71,2.23,3.66,.27],[17.94,23.61,1.66,3.83,.14],[18,23.68,1.56,3.84,.01]],side,aluminium);
    foil([[.26,31.18,5.72,4.53,.6],[7.06,35.02,1.58,5.41,.17],[7.22,35.19,1.4,5.43,.01]],side,ivory);
    engine(12.86,1.47,side*5.65);engine(16.11,1.91,side*10.53);
    tube([17.94,2.33,side*3.42],[18.79,.64,side*3.7],.14,bright);
    tube([16.3,2.1,side*3.26],[18.64,.83,side*3.71],.075,aluminium);
    tube([18.07,.573,side*3.7],[19.32,.573,side*3.7],.14,graphite);
    for(const dx of [18.07,19.32])for(const dz of [-.31,.31])wheel(dx,.573,side*3.7+dz,.573,.345);
    wheel(4.72,.413,side*.173,.413,.26);
    slab([[4.35,1.69],[5.6,1.61],[5.48,1.21],[4.28,1.34]],.055,side*.39,ivory);
  }
  tube([4.57,1.85,0],[4.72,.42,0],.107,bright);
  tube([5.8,1.82,0],[4.69,.85,0],.06,aluminium);
  slab([[28.45,5.14],[31.13,5.91],[35.11,11.71],[35.5,11.91],[37.32,11.89],[37.16,5.04]],.245,0,finPaint);
  slab([[28.35,5.14],[31.09,5.92],[35.09,11.73],[35.38,11.86],[31.4,5.92],[29.64,5.36]],.31,0,bright);
  const star=paint(384,256,c=>mark(c,0,0,384,256,'#fff4d8'));
  const tailLogo=enamel(0xffffff,0,.5,{map:star,alphaTest:.45});
  for(const side of [-1,1]){
    batch(new T.PlaneGeometry(2.99,2).rotateY(side===1?0:pi).translate(35.46,8.47,side*.167),tailLogo);
  }
  for(const [mat,b] of batches) {
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(b.pos,3));
    g.setAttribute('normal',new T.Float32BufferAttribute(b.normals,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(b.uv,2));
    g.setIndex(b.index);g.computeBoundingSphere();
    const mesh=new T.Mesh(g,mat);mesh.castShadow=true;mesh.receiveShadow=true;
    group.add(mesh);
  }
  return group;
}
