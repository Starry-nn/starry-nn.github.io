import * as T from './t.js'
import {legs} from './legs.js'
export function build(buf){
 const reflect=[.015,.034,.065,.38,.83,.92,.87,.01,.5,.012,.36]
 function tag(geo,k){
  geo.setAttribute('kind',new T.BufferAttribute(k,1))
  geo.setAttribute('metal',new T.BufferAttribute(Float32Array.from(k,i=>reflect[i]),1))
 }
 let off=0
 function read(window=false){
  let [n,s]=new Uint32Array(buf,off,2);off+=8
  const pos=new Int16Array(buf,off,n*3),nor=new Int8Array(buf,off+6*n,n*3),col=new Uint8Array(buf,off+9*n,n*3),idx=new Uint32Array(buf,off+12*n,s)
  off+=12*n+4*s;const kind=new Uint8Array(buf,off,n);off+=Math.ceil(n/4)*4
  const geo=new T.BufferGeometry()
  tag(geo,kind);geo.setAttribute('position',new T.BufferAttribute(Float32Array.from(pos,x=>x/3000),3))
  geo.setAttribute('color',new T.BufferAttribute(Float32Array.from(col,x=>x*x/65025),3))
  geo.setAttribute('normal',new T.BufferAttribute(Float32Array.from(nor,x=>x/127),3))
  geo.setIndex(new T.BufferAttribute(n===0||n>65535?idx:Uint16Array.from(idx),1));geo.computeBoundingSphere()
  return new T.Mesh(geo,window?new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}):new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:16,specular:0x37332d}))
 }
 const scene=new T.Scene(),body=new T.Group(),robot=new T.Group(),foot=new T.Group(),shell=read(),glass=read(true),ship=read(),rotor=read(),hour=read()
 scene.add(robot,ship);robot.add(body,foot);body.add(shell,glass);const step=legs(T,foot)
 const axle=new T.Group(),dial=new T.Group()
 axle.position.set(3.208,5.142,.751);axle.rotation.y=.527;axle.add(rotor)
 dial.position.set(.926,4.299,-1.845);dial.rotation.set(0,2.949,.04,'YXZ');dial.add(hour);hour.position.set(0,.69,.394)
 body.add(axle,dial)
 const N=14,flagGeo=new T.PlaneGeometry(1,1,N,2),flag=new T.Mesh(flagGeo,new T.MeshLambertMaterial({color:0xcf2b1d,side:T.DoubleSide}));body.add(flag);flag.position.set(.085,9.126,-.237)
 function gust(t){const attr=flagGeo.attributes.position;for(let j=0;j<=2;j++)for(let i=0;i<=N;i++){let x=i/N;attr.setXYZ(j*(N+1)+i,x*1.205,-j*.201*(1-.97*x)-x*.173+.062*x*Math.sin(t*3+x*6),Math.sin(t*4-x*9)*.117*x+x*.04)}
 attr.needsUpdate=true;flagGeo.computeVertexNormals()}
 gust(0);step(0,0)
 tag(flagGeo,new Uint8Array(flagGeo.attributes.position.count).fill(9))
 foot.traverse(o=>{if(!o.isMesh||o.geometry.attributes.kind)return
 const g=o.geometry,c=g.attributes.color,k=new Uint8Array(c.count)
 for(let i=0;i<c.count;i++){let r=c.getX(i),a=c.getY(i),b=c.getZ(i);k[i]=b>r*.92?4:r>.46?5:r>.17?3:4}
 tag(g,k)})
 const hemi=new T.HemisphereLight(0xfff8f1,0xd2b0a7,1.82),sun=new T.DirectionalLight(0xffebce,3.28),rim=new T.DirectionalLight(0xffefde,1.63)
 sun.position.set(-5,9,6);rim.position.set(3,5,-6);scene.add(hemi,sun,rim)
 function lighting(f){sun.color.set(0xffefdc).lerp(new T.Color(0xb2cdff),f);sun.intensity=3.4-2.17*f;hemi.color.set(0xfffcfa).lerp(new T.Color(0x929ccf),f);hemi.groundColor.set(0xd2b0a7).lerp(new T.Color(0x847088),f);hemi.intensity=1.88-.49*f;rim.intensity=1.5+.74*f;rim.color.set(0xffe4bb).lerp(new T.Color(0x739ffc),f);if(glass.material.isMeshBasicMaterial)glass.material.color.setRGB(1.09,1.04-.19*f,1-.33*f)}
 lighting(0);return {scene,body,robot,ship,step,gust,lighting,shell,glass,rotor,hour}
}
