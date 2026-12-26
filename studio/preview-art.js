/* Six vector covers. The same 930 × 600 print area is used for the index. */
const covers=(()=>{
  const many=(n,f)=>Array.from({length:n},(_,i)=>f(i,i/(n-1))).join('');
  const label=(x,y,sz,word,fill,space=-.07,face='Grotesk',weight=400)=>'<text x="'+x+'" y="'+y+'" fill="'+fill+'" font-family="'+face+'" font-size="'+sz+'" letter-spacing="'+space+'em" font-weight="'+weight+'">'+word+'</text>';
  const page=(color,art)=>'<svg aria-hidden="true" viewBox="0 0 930 600" preserveAspectRatio="xMidYMid slice" style="background:'+color+'" xmlns="http://www.w3.org/2000/svg"><rect width="930" height="600" fill="'+color+'"/>'+art+'</svg>';
  const orbit=page('#201d1c',`
    <defs>
      <linearGradient id="metal" x1="0%" y1="90%" x2="100%" y2="10%"><stop stop-color="#353535"/><stop offset=".17" stop-color="#fff4de"/><stop offset=".32" stop-color="#887a6c"/><stop offset=".41" stop-color="#454548"/><stop offset=".6" stop-color="#fdfffe"/><stop offset=".85" stop-color="#58595b"/><stop offset="1" stop-color="#ddd"/></linearGradient>
      <radialGradient id="ball" fx=".25" fy=".28" r=".78"><stop stop-color="#ffc49b"/><stop offset=".25" stop-color="#fb4c2b"/><stop offset=".61" stop-color="#d60f13"/><stop offset=".9" stop-color="#80000b"/><stop offset="1" stop-color="#bf1211"/></radialGradient>
    </defs>
    <g class="satellite" stroke="url(#metal)" stroke-width="2.3" fill="none">
    ${many(42,(i,t)=>'<ellipse cx="'+(516+95*t)+'" cy="'+(195+194*t)+'" rx="411" ry="'+(111+68*t)+'" transform="rotate('+(-48+36*t)+' 560 300)"/>')}
    </g>
    <circle cx="743" cy="242" r="54" fill="url(#ball)"/>
    ${label(43,139,137,'Orbit','#f8f7f3',-.078)}`);
  const signal=page('#b4101c',`
    ${label(35,139,147,'SIGNAL','#ffedd0',-.081,'Grotesk',700)}
    <g fill="none" stroke="#ffedd0" stroke-width="3.4" class="wave">
    ${many(69,(i,t)=>'<path d="M -15 '+(345+300*t)+' C 250 '+(830-580*t)+' 345 '+(-110+1040*t)+' 547 '+(287+185*t)+' S 755 '+(-210+1180*t)+' 960 '+(67+454*t)+'"/>')}
    </g>`);
  const archive=page('#c1d0cf',`
    <g class="pages" transform="translate(465,304)">
    ${many(18,(i,t)=>'<g transform="translate('+(-220+295*t)+','+(-31+27*t)+') rotate('+(-21+31*t)+')"><path d="M-152 -197v-19h108l14 19h185v411h-307z" fill="'+(i===17?'#f9f6ed':i%6===1?'#c32120':'#24231f')+'" stroke="#d7d4c8" stroke-width="1.2"/></g>')}
    <g transform="translate(75 -4) rotate(10)">
    ${label(-129,-110,64,'Startup','#111',-.069,'Book')}
    ${label(-129,-54,64,'Autopsy','#111',-.069,'Book')}
    <path d="M-127 -22H131M-127 143H131" stroke="#333"/>
    <circle cx="78" cy="73" r="48" fill="#a40e11"/>
    ${many(38,i=>'<path d="M'+(-126+i*3.2)+' 165v21" stroke="#1d1d19" stroke-width="'+[.8,1.5,2,.6][i%4]+'"/>')}
    </g></g>`);
  const sync=page('#493025',`
    <defs><linearGradient id="fold" x1="0%" y1="0%" x2="98%" y2="10%"><stop stop-color="#fffcf7"/><stop offset=".35" stop-color="#ffe698"/><stop offset=".7" stop-color="#d38a29"/><stop offset="1" stop-color="#81390d"/></linearGradient></defs>
    <g transform="translate(792 220) rotate(-34)"><g class="sync-shape">
    ${many(22,(i,t)=>'<rect x="-53" y="-375" width="108" height="348" rx="53" fill="url(#fold)" transform="rotate('+(i*360/22)+') skewX(15)"/>')}
    </g></g>
    ${label(49,440,87,'Adaptive','#fff',-.067)}${label(49,520,87,'Sync','#fff',-.067)}
  `);
  const wavo=page('#f3b452',`
    <g fill="#b1221c" class="broadcast">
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
  const town=page('#c8baa4',`<g stroke-width="1.3" stroke="#2e2620" fill="none" class="terrain">${terrain()}</g>
    <circle fill="#af1318" cx="726" cy="134" r="67"/>
    ${label(38,87,65,'Starry Town','#2b221c',-.059,'Book')}`);
  return {orbit,signal,autopsy:archive,sync,wavo,town};
})();
