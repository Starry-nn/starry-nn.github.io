const {cos,sin,PI,min,max,abs}=Math
let seed=697,rd=()=> (seed=1664525*seed+1013904223>>>0)/4294967296,stalks=Array.from({length:770},()=>[rd(),rd(),rd(),rd(),rd()]),clouds=[]
function cloud(i){
 let c=document.createElement('canvas');c.width=550;c.height=150
 const ctx=c.getContext('2d')
 for(let j=0;j<103;j++){
  const x=40+465*rd(),h=Math.sin((x-40)*PI/465),y=121-h*(7+22*sin(x*.032+i)+49*rd()),r=4+h*rd()*33
  ctx.fillStyle=j<66?'#fff3d9b8':'#fff7e48c'
  ctx.beginPath();ctx.ellipse(x,y,r*(1.1+rd()),r*.85,-.16,0,2*PI);ctx.fill()
 }
 return c
}
export function landscape(ctx,W,H,t,night,land,walk,fly,gift,front,zoom){
 const s=min(W,H*1.47),tau=2*PI
 ctx.save()
 if(!front){
 if(night<.97){
  for(let i=0;i<4;i++){
   let x=((t*.007+.23*i+.129)%1)*1.6-.44,y=.16+.089*i,a=s*[.277,.344,.172,.36][i]
   ctx.globalAlpha=(.072-.024*walk)*(1-night);ctx.drawImage(clouds[i]??=cloud(i),x*W,y*H,a,a*.224)
  }
 }
 if(land===0){
  let w=max(W*1.045,H*1.036*1.777),off=(W-w)*.5
  ctx.globalAlpha=.64;ctx.fillStyle='#ffefbd'
  for(let j=0;j<55;j++){
   const [x,y,q]=stalks[j];let z=.648+y*.038
   let a=off+(.347+.18*x+.002*cos(t+x*26))*w
   ctx.globalAlpha=.42*(.5+.5*sin(t*1.67+q*24));ctx.fillRect(a,H*(z*1.035-.021),w*(.0008+.003*q),1)
  }
 }
 ctx.globalAlpha=1
 if(night>.15){
 ctx.globalCompositeOperation='screen'
 if(gift){
  for(let j=0;j<3;j++){
   const hue=ctx.createLinearGradient(0,0,W,0)
   hue.addColorStop(0,'#57d6fc');hue.addColorStop(.33,j===0?'#6cfcce':'#c7adff');hue.addColorStop(.62,'#a493fb');hue.addColorStop(1,'#5effc5')
   ctx.strokeStyle=hue
   for(let band=0;band<37;band++){
    let f=band/36
    ctx.beginPath()
    for(let k=0;k<=76;k++){
     let x=k/76, y=.241+.108*sin(x*5+t*.16+j*.59)+.054*cos(11*x+t*.23+.6*f)+.012*sin(x*22+t*.47)
     let lift=f*(.121+.056*sin(t*.43+4*x+j))+.025*sin(t*.39+12*x+j*.51)*f
     ctx.lineTo(x*W,H*(y-lift))
    }
    ctx.globalAlpha=night*(.094+.049*sin(j*3+t*.71))*(1-f)**2
    ctx.lineWidth=H*(.015+.016*f);ctx.stroke()
   }
  }
 }
 for(let i=0;i<5;i++){
  let k=(t*.104+i*.237)%1;if(k>.169)continue
  let f=k/.169,x=(.894-.151*i-f*.206)*W,y=(.038+.023*i+.287*f)*H
  ctx.globalAlpha=night*sin(f*PI);let hue=ctx.createLinearGradient(x,y,x+.139*W,y-.151*H)
  hue.addColorStop(0,'#fff9df');hue.addColorStop(1,'transparent');ctx.strokeStyle=hue
  ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+.139*W,y-.151*H);ctx.stroke()
  ctx.beginPath();ctx.arc(x,y,2,0,tau);ctx.fillStyle='#fff8bc';ctx.fill()
 }
 }
 }else{
 if(fly<.995){
 for(let i=0;i<stalks.length;i++){
 let [a,b,c,d,e]=stalks[i],x=(a+.0125*walk*sin(t*1.4+c*.93))*W
 let k=abs(a-.5)*2
 if(k<.45&&i%3!==0)continue
 let y=H*(1.025-.122*b*(.2+k*k)),len=s*(.012+.059*d*d)*(.48+k*.75),swirl=sin(t*1.95+15*a+e)+.54*sin(t*3.35+27*a+2.7*b)+.41*cos(t+19*a)
 let dx=len*(.31+swirl*.218+walk*.12+(a<.5?.19:-.21)),hx=x+dx,hy=y-len*(1-.068*swirl)
 let width=(.67+1.93*d)*s/1410
 ctx.globalAlpha=(1-fly)*(.22+.58*e)*min(1,1.58/zoom)
 ctx.fillStyle=night>.52?['#325957','#427367','#315960','#204749'][i%4]:['#405a28','#869445','#bfbf67','#6a8138','#3b632d'][i%5]
 ctx.beginPath();ctx.moveTo(x-width,y);ctx.quadraticCurveTo(x+dx*.134,y-.61*len,hx,hy);ctx.quadraticCurveTo(x+dx*.294+width,y-.61*len,x+width,y);ctx.fill()
 if(i%57===0&&k>.55){
  let r=s*(.001+.0028*d);ctx.fillStyle=night>.52?'#b8cddc':['#f9e5b6','#d43e24','#ef6835','#feeddb','#efb736'][i%5]
  ctx.beginPath()
  for(let j=0;j<5;j++){let q=j*tau/5;ctx.ellipse(hx+r*.814*cos(q),hy+r*.452*sin(q),r*.794,r*.681,q,0,tau)}
  ctx.fill();ctx.fillStyle=i%3===1?'#422715':'#fab730';ctx.beginPath();ctx.arc(hx,hy,r*.416,0,tau);ctx.fill()
 }
 }
 }
 }
 ctx.restore()
}
