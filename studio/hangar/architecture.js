import * as T from './three.js';
import {P,mat,lit,cube,disk,point,rod,wire,strip,add,grain,chrome,bronze,ink,red,light,glow,white,shadow,shade} from './build.js';
const tau=2*P,cos=Math.cos,sin=Math.sin;
const brass=mat(0xb68549,.42,.58),ivory=mat(0xf7e3c2,.88),seal=mat(0x6c5640,.55,.52);
const cove=lit(0xffefc2),glass=lit(0xc1deed,{transparent:true,opacity:.037,side:T.DoubleSide,depthWrite:false});
function floor(g){
 const tile=grain('stone'),wool=grain('rug');
 const stone=mat(0xebd6b7,.4,.038,{map:tile}),ruby=mat(0x991017,.95,.01,{map:wool});
 const terrazzo=strip(g,stone,1,1,(u,v)=>[-13.5+27*u,0,13.3-33*v,1,15*u,18*v]);terrazzo.castShadow=false;
 for(const x of [-10.8,-8.75,8.75,10.8]){
  cube(g,brass,x,.002,-3,.027,.005,32);
 }
 const radius=z=>2.23+1.3*Math.exp(-((z+4)**2)/18)+.52*Math.exp(-((z-6)**2)/12);
 strip(g,ruby,6,90,(u,v)=>{const z=13-v*32,x=(u-.5)*radius(z)*2;return [x,.009,z,1,x/2,z/2]});
 for(const side of [-1,1]){
  for(const offset of [0,.135])strip(g,bronze,1,100,(u,v)=>{const z=13-v*32,x=(radius(z)+offset+u*(offset?.023:.052))*side;return[x,.01,z]},side===-1);
  for(let z=-17;z<13;z+=2){
   const x=side*(radius(z)-.12);disk(g,bronze,x,.012,z,.046,.012);disk(g,light,x,.019,z,.034,.006)
  }
 }
 cube(g,seal,0,-.175,-3,26.2,.33,32.2).castShadow=false;
 // A crescent perimeter bench at the observation windows.
 for(const side of [-1,1]){
  const set=new T.Group();set.position.set(side*8.2,0,-17.6);g.add(set);
  cube(set,white,0,.19,0,8.35,.38,.69);
  cube(set,brass,0,.36,0,8.35,.05,.71);cube(set,red,0,.428,0,8.35,.12,.72);
  shadow(set,0,0,10,1.65)
 }
}
const roofY=(x,z)=>5.08+3.45*Math.sqrt(Math.max(0,1-(x/14.15)**2))+.91*cos((z+3)*.219);
function roof(g){
 const shell=mat(0xfbe8ce,.94,0,{side:T.DoubleSide}),bone=mat(0xead5bd,.64,0,{side:T.DoubleSide});
 const edge=mat(0xc0935f,.7,.24,{side:T.DoubleSide});
 strip(g,shell,82,58,(u,v)=>{
  const x=14*Math.sin((u-.5)*P),z=-21.2+v*34.6;
  return[x,roofY(x,z),z,.99-.39*Math.abs(x/14)**4-.06*cos(z*1.1)]
 }).castShadow=false;
 // Swept structural arches, with a narrow bronze shadow gap along both edges.
 for(const z0 of [-18.6,-10.1,-1.7,6.75,13.05]){
  const xyz=(u,v,dy=0)=>{
   const x=13.1*Math.sin((u-.5)*P),z=z0+(v-.5)*(.9+1.75*(x/13)**4)-.97*cos(x/8);
   const d=.27+.24*(x/13)**4;
   return [x,roofY(x,z)-d-2.86*(x/13.1)**16+dy,z]
  };
  strip(g,bone,78,8,(u,v)=>[...xyz(u,v,-.11*sin(v*P)),.86+.14*sin(v*P)]);
  for(const v of [0,1]){
   strip(g,edge,78,1,(u,a)=>xyz(u,v,.36*a),!!v);
   const pts=Array.from({length:71},(_,n)=>point(...xyz(n/70,v,.045)));
   wire(g,cove,pts,.052,80)
  }
  for(let x=-9;x<=9;x+=3){
   const u=.5+Math.asin(x/13.1)/P,[a,h,d]=xyz(u,.5,-.115);
   disk(g,bronze,a,h,d,.213,.07);disk(g,light,a,h-.044,d,.164,.024);
  }
 }
 for(let k=-12;k<=12;k++){
  const x=k*.965;
  strip(g,brass,1,50,(u,v)=>{let a=x+u*.02,z=-21.2+v*34.5;return[a,roofY(a,z)-.012,z]},true)
 }
 // Suspended, rolled-edge oval luminaires echo the original terminal's shell.
 for(const z of [-12.2,3.2,10.1]){
  const y=roofY(0,z)-1.38;
  const ring=(m,r,h,height)=>strip(g,m,96,1,(u,v)=>[r*cos(tau*u),y+h+height*v,z+sin(tau*u)*r*.62],true);
  const r=z===10.1?3:4.85;
  ring(brass,r,0,.34);ring(cove,r+.007,.09,.11);ring(ink,r+.006,.22,.02);
  strip(g,glow,100,1,(u,v)=>[(r-v*.41)*cos(u*tau),y,z+(r-v*.41)*.62*sin(u*tau)]);
  ring(white,r-.415,0,.35).material.side=T.DoubleSide;
  for(let j=0;j<8;j++){
   let x=(r-.13)*cos(j*P/4),a=z+(r-.13)*.62*sin(j*P/4);
   disk(g,bronze,x,y+1,a,.024,2.02,.024,8);
  }
 }
}
function windows(g){
 // The curtain wall leans outwards. The fins terminate at the curved ceiling.
 function face(x,z,rot,width,cols){
  const frame=new T.Group();g.add(frame);frame.position.set(x,0,z);frame.rotation.y=rot;
  cube(frame,white,0,.23,0,width,.46,.32);cube(frame,bronze,0,.467,0,width,.04,.37);
  const top=u=>roofY(x+u*cos(rot),z-u*sin(rot))+.44;
  const bladeHeight=rot===0?1.54:1.04;
  for(let i=0;i<=cols;i++){
   let a=(i/cols-.5)*width,b=top(a),pt=point(a,b,-b*.17),bottom=point(a,.44,0);
   let m=cube(frame,seal,a,(b+.44)/2,-.085*b,.093,pt.distanceTo(bottom),.18);m.rotation.x=-.174;
   m=cube(frame,chrome,a,(b+.44)/2,-.085*b+.094,.038,pt.distanceTo(bottom),.015);m.rotation.x=-.174;
  }
  for(let y of [bladeHeight,4.9])cube(frame,seal,0,y,-(y-.44)*.17,width,.05,.096);
  strip(frame,glass,cols,1,(u,v)=>{let a=(u-.5)*width,b=top(a)*v;return[a,b,-b*.17]});
  for(let d=0;d<2;d++)cube(frame,d===0?bronze:chrome,0,1.02+d*.04,.29,width,.055,.073);
  for(let i=0;i<=cols;i++)disk(frame,chrome,(i/cols-.5)*width,.74,.29,.022,.6,.022,8)
 }
 face(0,-19,0,27.4,13);
 for(let side of [-1,1]){
  face(13*side,-14.25,-side*P/2,10.4,5);face(13*side,8.65,-side*P/2,10,5);
  // Pairs of parabolic, flared columns anchor the long-span canopy.
  for(let z of [-17.4,-8.84,3.3,11.7]){
   const xx=side*11.9;
   for(const sign of [-1,1]){
    strip(g,white,24,22,(u,v)=>{
     const r=.33+.75*v**4+.12*(1-v)**10;
     return [xx+cos(u*tau)*r-side*2.72*v**3,.02+7.32*v,z+sin(u*tau)*r+sign*1.72*v**2,.74+.26*v]
    },true)
   }
   disk(g,bronze,xx,.12,z,.51,.24,.58);shadow(g,xx,z,4,3.5)
  }
 }
 cube(g,ivory,-13.18,3.68,-6.41,.45,7.4,20.66);
 cube(g,ivory,13.18,3.68,-2.5,.45,7.4,13);
 for(let s of [-1,1]){
  const z=s<0?-6.41:-2.5,w=s<0?20.65:13;
  cube(g,bronze,s*12.93,.18,z,.13,.36,w);cube(g,red,s*12.93,4.76,z,.16,.15,w);
  cube(g,light,s*12.91,4.61,z,.14,.1,w);
 }
}
function corridor(g){
 const plaster=mat(0xffddad,.88,0,{side:T.DoubleSide});
 const width=2.64;
 for(const s of [-1,1]){
  cube(g,ivory,s*7.96,4.85,13.15,10.6,9.7,.3);
  cube(g,brass,s*7.96,.106,12.97,10.6,.21,.08)
 }
 strip(g,ivory,40,1,(u,v)=>[width*cos(u*P),1.82+(1-v)*width*sin(u*P)+v*8,13]);
 const wool=grain('rug');wool.repeat.set(2,6);
 cube(g,mat(0xb11a1b,.94,0,{map:wool}),0,-.045,19.6,width*2,.1,13.2);
 strip(g,plaster,60,40,(u,v)=>[width*cos(P*u),1.82+width*sin(P*u),13+v*13.2,.63+.28*Math.sin(P*u)+.088*cos(v*P*12)],true);
 for(let s of [-1,1]){
  cube(g,ivory,width*s,.895,19.55,.06,1.86,13.1);
  cube(g,red,width*s,.26,19.55,.21,.52,13.1);
  cube(g,glow,width*s,.535,19.55,.23,.045,13.1);
  for(let i=0;i<7;i++)disk(g,bronze,s*(width-.22),.53,13+i*2.1,.03,1.06);
  rod(g,bronze,point(s*(width-.22),1.05,13),point(s*(width-.22),1.05,26),.04)
 }
 for(let i=0;i<=6;i++){
  let z=13.04+i*2.13;
  wire(g,i%2?brass:light,Array.from({length:33},(_,j)=>point(2.615*cos(P*j/32),1.82+2.615*sin(P*j/32),z)),i%2?.048:.084,36);
  for(let s of [-1,1])disk(g,i%2?brass:light,s*2.61,1.14,z,.064,1.4);
  disk(g,light,0,4.39,z+1,.19,.044);
 }
 cube(g,red,0,2.35,26.12,5.35,4.7,.25)
}
export function architecture(g){floor(g);windows(g);roof(g);corridor(g)}
