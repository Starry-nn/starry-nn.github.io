// Conversation island. Dimensions are in metres. The open side faces local +Z.
const templates = new WeakMap();
export function lounge(T) {
  if (!templates.has(T)) templates.set(T, build(T));
  return templates.get(T).clone();
}

function build(T) {
  const root = new T.Group();
  root.name = 'Starry • conversation island';
  const pi = Math.PI;
  const paint = (color, roughness, metalness=0, options={}) =>
    new T.MeshStandardMaterial({color, roughness, metalness, ...options});
  const ivory = paint(0xfff5dc,.27,.045);
  const brass = paint(0xd9af71,.28,.73);
  const chrome = paint(0xe9e6dc,.115,.94,{envMapIntensity:1.22});
  const sole = paint(0x5b1413,.56);
  const leather = paint(0xb21c1c,.34,.025,{vertexColors:true});
  const piping = paint(0x891616,.36);
  const marigold = paint(0xf1a733,.57,.01);
  const amber = paint(0xffd59a,.34,.08,{emissive:0xffb86b,emissiveIntensity:.64});
  const tables = [[-1.42,.18,.37,.624],[0,-.104,.392,.605],[1.42,.18,.37,.624]];
  const chair = [.814,1.04], stool = [-.816,1.035];
  function place(geo,mat,x=0,y=0,z=0,shadow=true) {
    const mesh = new T.Mesh(geo,mat);
    mesh.position.set(x,y,z);
    mesh.castShadow=shadow;
    mesh.receiveShadow=true;
    root.add(mesh);
    return mesh;
  }
  function lathe(profile,mat,x,y,z,segments=32) {
    return place(new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),segments), mat,x,y,z);
  }
  function buffer(position,index,uv,colors) {
    const geo=new T.BufferGeometry();
    const field=(k,a,n)=>geo.setAttribute(k,new T.Float32BufferAttribute(a,n));
    field('position',position,3);
    field('uv',uv,2);
    if(colors)field('color',colors,3);
    geo.setIndex(index);
    geo.computeVertexNormals();
    return geo;
  }
  function surface(w,h,draw) {
    if(typeof document==='undefined')return null;
    const paper=document.createElement('canvas');
    paper.width=w;paper.height=h;
    draw(paper.getContext('2d'),w,h);
    const map=new T.CanvasTexture(paper);
    map.colorSpace=T.SRGBColorSpace;
    map.anisotropy=4;
    return map;
  }

  // Arc length parameterisation keeps the seams evenly spaced around both bends.
  const centerRadius=8.6, endRadius=1.54, split=1.20, alpha=split/centerRadius;
  const arcEnd=split+endRadius*(pi/2-alpha);
  const extent=3.86;
  function spine(s,inset) {
    const d=Math.abs(s), k=Math.sign(s);
    const a=Math.min(d,split)/centerRadius;
    const b=a+Math.min(Math.max(d-split,0),arcEnd-split)/endRadius;
    let x=centerRadius*Math.sin(a)+endRadius*(Math.sin(b)-Math.sin(a));
    let z=-1.296+centerRadius*(1-Math.cos(a))+endRadius*(Math.cos(a)-Math.cos(b))+Math.max(0,d-arcEnd);
    return [k*(x-inset*Math.sin(b)),z+inset*Math.cos(b)];
  }

  // Woven red rug. Diffuse occlusion is part of the weave, not a stack of
  // translucent polygons. This stays stable at grazing angles on a phone.
  const w=6.14,h=3.64,corner=1.03;
  const rugMap=surface(1024,608,(g,W,H)=>{
    let seed=23;
    const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    const pixels=g.createImageData(W,H),p=pixels.data;
    for(let i=0;i<p.length;i+=4){
      const t=(random()+random()-1)*28;
      p[i]=158+t;p[i+1]=15+t*.24;p[i+2]=21+t*.22;p[i+3]=255;
    }
    g.putImageData(pixels,0,0);
    g.scale(W/w,H/h);g.translate(w/2,h/2);
    function shadow(x,z,r,alpha){
      const m=g.createRadialGradient(x,z,0,x,z,r);
      m.addColorStop(0,'rgba(32,0,2,'+alpha+')');
      m.addColorStop(.38,'rgba(32,0,2,'+alpha*.87+')');
      m.addColorStop(.72,'rgba(32,0,2,'+alpha*.16+')');
      m.addColorStop(1,'rgba(32,0,2,0)');
      g.fillStyle=m;g.fillRect(x-r,z-r,r*2,r*2);
    }
    for(let i=0;i<=88;i++){
      const [x,z]=spine(-extent+.072+i*(2*extent-.144)/88,.045);
      shadow(x,z,.745,.205);
    }
    for(const [x,z] of [...tables,chair,stool]){shadow(x,z,.68,.54);shadow(x,z,.442,.89)}
  });
  const pile=paint(rugMap?0xffffff:0x9c121a,.98,0,{map:rugMap});
  const rugPoint=(n,r)=>{
    const q=Math.floor(n/13),a=(q+(n%13)/12)*pi/2;
    return [(q===0||q===3?1:-1)*(w/2-corner)+r*Math.cos(a),
      (q<2?1:-1)*(h/2-corner)+r*Math.sin(a)];
  };
  function rugRing(r1,y1,r2,y2,mat){
    const xyz=[],uv=[],idx=[];
    for(let i=0;i<52;i++){
      for(const [r,y] of [[r1,y1],[r2,y2]]){
        const [x,z]=rugPoint(i,r);
        xyz.push(x,y,z);uv.push(.5+x/w,.5-z/h);
      }
      const j=i*2,k=(j+2)%104;
      idx.push(j,j+1,k,j+1,k+1,k);
    }
    place(buffer(xyz,idx,uv),mat,0,0,0,false);
  }
  rugRing(corner,.001,corner,.021,brass);
  rugRing(corner,.021,corner-.022,.022,brass);
  const rugXYZ=[0,.022,0],rugUV=[.5,.5],rugIndex=[];
  for(let i=0;i<52;i++){
    const [x,z]=rugPoint(i,corner-.022);
    rugXYZ.push(x,.022,z);rugUV.push(.5+x/w,.5-z/h);
    rugIndex.push(0,(i+1)%52+1,i+1);
  }
  place(buffer(rugXYZ,rugIndex,rugUV),pile,0,0,0,false);

  // Cross-sections run up the back, over the crown and down the front.
  // Separate rounded end rings pull the cushions into each stitched seam.
  function sweep(start,finish,section,zy,mat,roll,steps=4){
    const xyz=[],uv=[],colors=[],idx=[],m=section.length;
    const rings=[];
    const [z0,y0]=zy;
    if(roll)rings.push([start,.62,.58],[start+.009,.83,.79],[start+.023,.958,.92]);
    for(let k=0;k<=steps;k++)rings.push([start+roll+(finish-start-2*roll)*k/steps,1,1]);
    if(roll)rings.push([finish-.023,.958,.92],[finish-.009,.83,.79],[finish,.62,.58]);
    for(let i=0;i<rings.length;i++){
      const [s,f,shade]=rings[i];
      for(let j=0;j<m;j++){
        const [z,y,value=1]=section[j];
        const frontY=y0+(y-y0)*(1-(1-f)*(roll===.05?.54:1));
        const offZ=z0+(z-z0)*(1-(1-f)*(roll===.05?1:.34));
        const [x,p]=spine(s,offZ);
        xyz.push(x,frontY,p);
        uv.push(i/(rings.length-1),j/m);
        if(mat.vertexColors)colors.push(shade*value,shade*value,shade*value);
        if(i){
          const a=(i-1)*m+j,b=(i-1)*m+(j+1)%m;
          idx.push(a,b,a+m,b,b+m,a+m);
        }
      }
    }
    for(let j=1;j<m-1;j++){
      const end=(rings.length-1)*m;
      idx.push(0,j+1,j,end,end+j,end+j+1);
    }
    return place(buffer(xyz,idx,uv,mat.vertexColors?colors:null),mat);
  }
  const baseSection=[[-.39,.024],[-.41,.07],[-.415,.27],[-.38,.34],[.315,.34],[.38,.302],[.371,.078],[.35,.047]];
  sweep(-extent,extent,baseSection,[0,.19],sole,0,56);
  sweep(-extent,extent,[[-.405,.022],[-.418,.072],[.377,.072],[.377,.022]],[0,.07],brass,0,56);
  const back=[
    [-.361,.25,.50],[-.406,.32,.73],[-.429,.801],[-.413,.917],[-.384,.972],
    [-.338,.998],[-.256,.997],[-.229,.985],[-.223,.976],[-.219,.984],
    [-.192,.976],[-.159,.949],[-.112,.881],[-.033,.616,.89],[-.015,.51,.73],
    [-.025,.439,.56],[-.053,.377,.42],[-.16,.27,.40]
  ];
  const cushion=[
    [-.143,.31,.43],[-.131,.427,.44],[-.08,.451,.44],[-.01,.461,.61],
    [.092,.464,.86],[.31,.478],[.39,.468],[.432,.45],
    [.445,.436],[.452,.434],[.454,.427],[.451,.421],[.462,.405],
    [.458,.35,.88],[.44,.312,.69],[.373,.295,.6],[.02,.29,.47]
  ];
  const modules=9,span=extent*2/modules;
  for(let i=0;i<modules;i++){
    const a=i*span-extent,b=a+span;
    sweep(a+.003,b-.003,back,[-.227,.69],leather,.05);
    sweep(a+.003,b-.003,cushion,[.114,.379],leather,.047);
    if(i){
      const seam=[[-.025,.45],[-.028,.57],[-.098,.852],[-.166,.953],[-.24,.975],[-.348,.968],[-.40,.89],[-.415,.37]];
      const curve=new T.CatmullRomCurve3(seam.map(([z,y])=>{
        const [x,p]=spine(a,z);return new T.Vector3(x,y,p);
      }));
      place(new T.TubeGeometry(curve,14,.005,5,false),piping);
    }
  }
  // Turned enamel stems and beveled ivory tabletops.
  function foot(x,z,top,scale=1) {
    const profile=[[0,.023],[.222,.023],[.238,.027],[.241,.034],[.231,.04],
      [.181,.047],[.122,.067],[.082,.095],[.054,.129],[.036,.18],[.027,.27],
      [.026,.45],[.033,.55],[.058,.594],[.119,.626],[.154,.635],[0,.635]];
    lathe(profile.map(([r,y])=>[r*scale,.023+(y-.023)*(top-.023)/.612]),ivory,x,0,z);
  }
  for(const [x,z,r,y] of tables){
    foot(x,z,y-.025);
    lathe([[0,-.031],[r-.042,-.031],[r-.012,-.025],[r-.003,-.021],[r,-.012],[r-.002,-.004],[r-.006,0],[0,0]],ivory,x,y,z,48);
  }

  // Fibreglass tulip shell with upholstered lining, one low companion stool.
  const [cx,cz]=chair;
  foot(cx,cz,.34);
  function shell(inside){
    const xyz=[],uv=[],idx=[];
    const row=44, yaw=pi-.45;
    // The white shell cradles the whole pad and turns up at the rear.
    const lines=inside?
      [[1,.466,.424],[.982,.47,.426],[.952,.466,.418],[.914,.45,.385],
       [.858,.423,.277],[.808,.401,.143],[.762,.389,.052],[.725,.388,.005],[.50,.385,0],[0,.379,0]]:
      [[0,.329,0],[.38,.336,0],[.62,.35,.006],[.748,.365,.023],
       [.83,.383,.076],[.917,.409,.196],[.974,.44,.346],[.997,.456,.409],[1,.466,.424]];
    for(let j=0;j<lines.length;j++)for(let k=0;k<row;k++){
      const [u,base,rise]=lines[j],a=k*2*pi/row,back=(1-Math.cos(a))*.5;
      const r=u*(.359+.026*back);
      const y=base+rise*Math.pow(back,1.43);
      xyz.push(cx+r*Math.sin(a+yaw),y,cz+r*Math.cos(a+yaw));
      uv.push(k/row,u);
      if(j){
        const i=(j-1)*row+k,b=(j-1)*row+(k+1)%row;
        idx.push(i,b,i+row,b,b+row,i+row);
      }
    }
    place(buffer(xyz,idx,uv),inside?marigold:ivory);
  }
  shell(false);shell(true);
  const pad=[[0,0],[.22,.005],[.26,.017],[.28,.036],[.283,.069],[.276,.087],[.253,.1],[.17,.108],[0,.11]];
  lathe(pad,marigold,cx,.384,cz).scale.set(.918,.82,.918);
  foot(stool[0],stool[1],.344,.87);
  lathe(pad,marigold,stool[0],.341,stool[1]).scale.set(.93,1,.93);

  // Polished globe lights. The underside is a separate warm glass diffuser.
  for(const s of [-1.95,1.95]){
    const [x,z]=spine(s,-.28);
    lathe([[0,.972],[.087,.983],[.082,1.009],[.03,1.022],[.014,1.066],[.014,1.546],[.032,1.56],[0,1.563]],chrome,x,0,z,18);
    lathe([[0,-.214],[.052,-.208],[.103,-.19],[.147,-.153],[.179,-.119],[.195,-.086],[.199,-.064],[0,-.063]],amber,x,1.753,z);
    const dome=[];
    for(let k=0;k<=14;k++){
      const a=-.324+k*(pi/2+.324)/14;
      dome.push([.214*Math.cos(a),.214*Math.sin(a)]);
    }
    lathe(dome,chrome,x,1.753,z);
    lathe([[.201,-.074],[.205,-.072],[.205,-.063],[.201,-.062]],brass,x,1.753,z);
  }
  // Espresso, saucer, crema and spoon.
  const [x,z,,y]=tables[0];
  lathe([[0,0],[.052,0],[.083,.012],[.08,.016],[.052,.006],[0,.006]],ivory,x,y,z,24);
  lathe([[0,.006],[.024,.007],[.028,.014],[.039,.046],[.039,.062],[.036,.064],[.034,.061],[.034,.038],[0,.035]],ivory,x,y,z,24);
  lathe([[0,.048],[.035,.048],[.035,.055],[0,.055]],paint(0x50220a,.16),x,y,z,20);
  place(new T.TorusGeometry(.014,.0036,6,15),ivory,x+.043,y+.039,z);
  const spoon=place(new T.SphereGeometry(1,10,6),chrome,x-.049,y+.013,z-.04);
  spoon.scale.set(.009,.003,.016);
  place(new T.BoxGeometry(.005,.002,.088),chrome,x-.049,y+.014,z+.015);
  const paper=surface(256,354,(g,W,H)=>{
    g.fillStyle='#faeace';g.fillRect(0,0,W,H);
    g.fillStyle='#c82416';g.font='italic bold 72px Arial';g.fillText('Starry',18,72);
    g.fillStyle='#171716';g.font='17px monospace';g.fillText('N E W   Y O R K',21,102);
    g.fillStyle='#c62413';g.beginPath();g.arc(160,204,78,0,2*pi);g.fill();
    g.lineWidth=9;g.strokeStyle='#241f1f';
    for(let i=0;i<5;i++){g.beginPath();g.moveTo(-10,315+i*17);g.lineTo(280,156+i*17);g.stroke()}
  });
  const mag=place(new T.BoxGeometry(.199,.009,.276),ivory,.025,.61,-.10);
  mag.rotation.y=-.29;
  const cover=place(new T.PlaneGeometry(.199,.276),paint(0xffffff,.55,0,{map:paper}),.025,.615,-.10);
  cover.rotation.order='YXZ';cover.rotation.y=mag.rotation.y;cover.rotation.x=-pi/2;
  return root;
}
