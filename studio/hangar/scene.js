import {exhibits} from './exhibits.js';
import * as T from './three.js';
import {P,batch} from './build.js';
import {daylight,outside} from './sky.js?v=3';
import {architecture} from './architecture.js';
import {aircraft} from './aircraft.js';
import {cafe} from './cafe.js';
import {lounge} from './lounge.js';
export async function design(renderer){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(68,1,.048,210);
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
 daylight(scene,renderer);
 let building=new T.Group(),apron=new T.Group();
 architecture(building);outside(apron);
 scene.add(batch(building),batch(apron));
 const jet=aircraft(T);jet.position.set(-3,-2.64,-27);jet.rotation.y=.48;scene.add(jet);
 const bar=cafe(T);bar.position.set(10.9,0,-4);bar.rotation.y=-P/2;
 scene.add(batch(bar));
 const seats=new T.Group();
 for(let x of [-5.65,5.65])for(let z of [1.5,-11.7]){
  const set=lounge(T);set.rotation.y=x>0?-P/2:P/2;set.position.set(x,0,z);seats.add(set)
 }
 scene.add(batch(seats));
 return {scene,camera,...await exhibits(scene)}
}
