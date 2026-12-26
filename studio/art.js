/* Six vector covers. The same 930 × 600 print area is used for the index. */
const covers=(()=>{
  const many=(n,f)=>Array.from({length:n},(_,i)=>f(i,i/(n-1))).join('');
  const label=(x,y,sz,word,fill,space=-.07,face='Grotesk',weight=400)=>'<text x="'+x+'" y="'+y+'" fill="'+fill+'" font-family="'+face+'" font-size="'+sz+'" letter-spacing="'+space+'em" font-weight="'+weight+'">'+word+'</text>';
  const page=(color,art)=>'<svg aria-hidden="true" viewBox="0 0 930 600" preserveAspectRatio="xMidYMid slice" style="background:'+color+'" xmlns="http://www.w3.org/2000/svg"><rect width="930" height="600" fill="'+color+'"/>'+art+'</svg>';
  const orbit=page('#131313',`
    <defs>
      <linearGradient id="metal" x1="0%" y1="90%" x2="100%" y2="10%"><stop stop-color="#353535"/><stop offset=".17" stop-color="#f5f6fb"/><stop offset=".32" stop-color="#79797e"/><stop offset=".41" stop-color="#454548"/><stop offset=".6" stop-color="#fdfffe"/><stop offset=".85" stop-color="#58595b"/><stop offset="1" stop-color="#ddd"/></linearGradient>
      <radialGradient id="ball" fx=".25" fy=".28" r=".78"><stop stop-color="#ffc49b"/><stop offset=".25" stop-color="#ff6e32"/><stop offset=".61" stop-color="#ff4105"/><stop offset=".9" stop-color="#a91a06"/><stop offset="1" stop-color="#f93700"/></radialGradient>
    </defs>
    <g class="satellite" stroke="url(#metal)" stroke-width="2.3" fill="none">
    ${many(42,(i,t)=>'<ellipse cx="'+(516+95*t)+'" cy="'+(195+194*t)+'" rx="411" ry="'+(111+68*t)+'" transform="rotate('+(-48+36*t)+' 560 300)"/>')}
    </g>
    <circle cx="743" cy="242" r="54" fill="url(#ball)"/>
    ${label(43,139,137,'Orbit','#f8f7f3',-.078)}`);
  const signal=page('#ff4b16',`
    ${label(35,139,147,'SIGNAL','#151512',-.081,'Grotesk',700)}
    <g fill="none" stroke="#151512" stroke-width="3.4" class="wave">
    ${many(69,(i,t)=>'<path d="M -15 '+(345+300*t)+' C 250 '+(830-580*t)+' 345 '+(-110+1040*t)+' 547 '+(287+185*t)+' S 755 '+(-210+1180*t)+' 960 '+(67+454*t)+'"/>')}
    </g>`);
  const archive=page('#c2bdb3',`
    <g class="pages" transform="translate(465,304)">
    ${many(18,(i,t)=>'<g transform="translate('+(-220+295*t)+','+(-31+27*t)+') rotate('+(-21+31*t)+')"><path d="M-152 -197v-19h108l14 19h185v411h-307z" fill="'+(i===17?'#f9f6ed':i%6===1?'#ff491f':'#24231f')+'" stroke="#d7d4c8" stroke-width="1.2"/></g>')}
    <g transform="translate(75 -4) rotate(10)">
    ${label(-129,-110,64,'Startup','#111',-.069,'Book')}
    ${label(-129,-54,64,'Autopsy','#111',-.069,'Book')}
    <path d="M-127 -22H131M-127 143H131" stroke="#333"/>
    <circle cx="78" cy="73" r="48" fill="#ff4418"/>
    ${many(38,i=>'<path d="M'+(-126+i*3.2)+' 165v21" stroke="#1d1d19" stroke-width="'+[.8,1.5,2,.6][i%4]+'"/>')}
    </g></g>`);
  const sync=page('#2037c9',`
    <defs><linearGradient id="fold" x1="0%" y1="0%" x2="98%" y2="10%"><stop stop-color="#f3fbff"/><stop offset=".35" stop-color="#b8c9ff"/><stop offset=".7" stop-color="#687df4"/><stop offset="1" stop-color="#2932ad"/></linearGradient></defs>
    <g transform="translate(765 248) rotate(-34)"><g class="sync-shape">
    ${many(22,(i,t)=>'<rect x="-53" y="-375" width="108" height="348" rx="53" fill="url(#fold)" transform="rotate('+(i*360/22)+') skewX(15)"/>')}
    </g></g>
    ${label(49,440,87,'Adaptive','#fff',-.067)}${label(49,520,87,'Sync','#fff',-.067)}
  `);
  const wavo=page('#fcc5d7',`
    <g fill="#e33919" class="broadcast">
    ${many(51,(i,t)=>'<rect x="'+(i*19-13)+'" y="'+(300-(42+183*Math.pow(Math.sin(t*8+.5),2)+70*Math.pow(Math.sin(t*26),2)))+'" width="12" height="'+(84+366*Math.pow(Math.sin(t*8+.5),2)+140*Math.pow(Math.sin(t*26),2))+'" rx="6"/>')}
    </g><g transform="translate(-4,11) rotate(-9 465 300)">${label(52,388,294,'Wavo!','#12120f',-.094,'Grotesk',700)}</g>`);
  function terrain(){
    const row=(x,z)=>{
      const top=(u,v,h,w)=>h*Math.exp(-((x-u)**2+(z-v)**2)/w);
      const a=top(-64,-46,227,10300)+top(-181,22,84,5000)+top(91,70,173,5800)+top(68,-88,98,5400)+top(-48,132,35,3300);
      return [(475+1.34*x-.68*z).toFixed(1),(370+.30*x+.51*z-a*(1+.045*Math.sin(.11*x+.05*z))).toFixed(1)];
    };
    let paths='';
    for(let i=0;i<47;i++){
      let z=-211+i*9.2, d='',n='';
      for(let j=0;j<52;j++){const x=-223+8.7*j;d+=(j?'L':'M')+row(x,z);n+=(j?'L':'M')+row(z,x)}
      paths+='<path d="'+d+n+'"/>';
    }
    return paths;
  }
  const town=page('#dbe0be',`<g stroke-width="1.3" stroke="#152514" fill="none" class="terrain">${terrain()}</g>
    <circle fill="#ff5016" cx="726" cy="134" r="67"/>
    ${label(38,87,65,'Starry Town','#162615',-.059,'Book')}`);
  return {orbit,signal,autopsy:archive,sync,wavo,town};
})();

/* A loupe that reproduces detail as two overprinted halftone screens. */
function setupPrint(){
  const print=document.getElementById('print'),img=document.getElementById('poppy'),lens=document.getElementById('lens');
  const ctx=lens.getContext('2d'),sample=document.createElement('canvas');
  const n=59;
  sample.width=sample.height=n;
  const s=sample.getContext('2d',{willReadFrequently:true});
  if(!s||!ctx)return;
  let x=.47,y=.43,frame=0,fixed=false;
  function paint(){
    frame=0;
    if(!img.naturalWidth||!print.classList.contains('zoom'))return;
    const size=img.naturalWidth, area=size*.147;
    const step=lens.width/n, r=lens.width/2;
    const crop=matchMedia('(max-width:760px)').matches?(print.offsetHeight-print.offsetWidth)/2:0;
    const srcX=(x*print.offsetWidth+crop)/print.offsetHeight*size;
    const u=x*print.offsetWidth-lens.offsetWidth/2,v=y*print.offsetHeight-lens.offsetHeight/2;
    lens.style.transform='translate('+u+'px,'+v+'px)';
    s.fillStyle='#fff';s.fillRect(0,0,n,n);
    s.drawImage(img,srcX-area/2,y*size-area/2,area,area,0,0,n,n);
    let data;
    try{data=s.getImageData(0,0,n,n).data}catch{ctx.drawImage(img,srcX-area/2,y*size-area/2,area,area,0,0,lens.width,lens.height);return}
    ctx.fillStyle='#fff';ctx.fillRect(0,0,lens.width,lens.height);
    for(let layer=0;layer<2;layer++){
      ctx.fillStyle=layer?'#151311':'#ff3c00';
      ctx.beginPath();
      for(let i=0;i<n*n;i++){
        const val=1-data[i*4+(layer?0:2)]/255;
        if(val<.04)continue;
        const a=(i%n+(layer?.68:.4))*step,b=(Math.floor(i/n)+.5)*step,c=Math.pow(val,.62)*step*.65;
        ctx.moveTo(a+c,b);ctx.arc(a,b,c,0,2*Math.PI)
      }
      ctx.fill();
    }
    ctx.strokeStyle='#10100f';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(r-12,r);ctx.lineTo(r+12,r);ctx.moveTo(r,r-12);ctx.lineTo(r,r+12);ctx.stroke();
  }
  function locate(e){
    const b=print.getBoundingClientRect();
    x=Math.max(.12,Math.min(.86,(e.clientX-b.left)/b.width));
    y=Math.max(.12,Math.min(.81,(e.clientY-b.top)/b.height));
  }
  function show(active){
    print.classList.toggle('zoom',active);
    if(active&&!frame)frame=requestAnimationFrame(paint);
  }
  function pin(value){
    fixed=value;print.setAttribute('aria-pressed',String(value));show(value);
  }
  print.onpointermove=e=>{
    if(!fixed&&e.pointerType==='mouse'){locate(e);show(true)}
  };
  print.onpointerleave=()=>{if(!fixed)show(false)};
  print.onclick=e=>{if(e.detail)locate(e);else{x=.47;y=.43}pin(!fixed)};
  img.onload=()=>show(fixed);
  print.onblur=()=>pin(false);
  print.onkeydown=e=>{if(e.key==='Escape')pin(false)};
  window.addEventListener('resize',()=>show(fixed));
}
