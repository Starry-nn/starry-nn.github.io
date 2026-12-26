'use strict';
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const root = document.documentElement;
const mast=$('.mast'), menu=$('.menu'), box=$('#case'), gallery=$('#projects');
const query=new URLSearchParams(location.search);
let zh=query.get('lang')==='zh', current=-1, photo=0;
const lang = value => Array.isArray(value) ? value[+zh] : value;
const num=i=>String(i+1).padStart(2,'0');
const arrow='<svg class="arrow" aria-hidden="true"><use href="#ne"/></svg>';
const anchor=([url,en,cn],type='link')=>'<a class="'+type+'" target="_blank" rel="noopener noreferrer" href="'+url+'"><span>'+lang([en,cn])+'</span>'+arrow+'</a>';
const pairs=all('[data-zh]').map(el=>[el,el.textContent,el.dataset.zh]);
const photos=[
 ['nan','Nan Yao','姚楠'],
 ['young','My Samoyed as a puppy','我家萨摩耶小时候'],
 ['sun','A spot of sun','晒太阳的午后']
];
function setPhoto(){
  const [src,en,cn]=photos[photo],img=$('#photo');
  img.src='art/'+src+'.webp';
  $('#caption').textContent=img.alt=lang([en,cn]);$('#count').textContent=num(photo)+' / 03';
}
function setMenu(open){
  mast.classList.toggle('expanded',open);menu.setAttribute('aria-expanded',String(open));
}
function updateLanguage(chinese,save){
  const topSection=save&&['#hero','#experience','#work','#cafe','#about','#contact'].map($).find(el=>el.getBoundingClientRect().bottom>mast.clientHeight+20);
  const offset=topSection&&topSection.getBoundingClientRect().top;
  zh=chinese;
  root.lang=zh?'zh-CN':'en';
  for(const el of all('.mast .brand,.walk-link'))el.href='./?lang='+(zh?'zh':'en');
  document.title=lang(['Nan Yao — Starry · AI Venture, Product & Media','姚楠 Nan Yao — Starry · AI 创投、产品与媒体']);
  for(const [el,en,cn] of pairs)el.textContent=zh?cn:en;
  for(const [s,en,cn] of [
    ['#primary','Portfolio','导航'],['.menu','Menu','菜单'],['.forward','Next view','下一个场景'],
    ['#work','Selected work','精选作品'],['#exhibit','Terminal gallery','航站楼画廊'],
    ['#prev-print','Previous print','上一幅'],['#next-print','Next print','下一幅'],
    ['#print','Magnify the poppy','放大查看花瓣网点'],['.inks','Ink color','墨色'],
    ['[data-color="vermilion"]','Vermilion','朱红'],['[data-color="cobalt"]','Cobalt','钴蓝'],['[data-color="carbon"]','Carbon','炭黑'],
    ['.scenes','Terminal views','航站楼场景'],['.modes','Flight board','航班大屏'],['.views','Layout','布局'],['.photos','Next photo','下一张照片'],
    ['.telephone','Email Nan Yao','给姚楠发邮件'],['.copy','Copy email address','复制邮箱地址'],['[data-close]','Close','关闭']
  ]){$(s).setAttribute('aria-label',lang([en,cn]))}
  all('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.lang==='zh')===zh)));
  all('.cv').forEach(a=>a.href='../Nan_Yao_Resume_'+(zh?'CN':'EN')+'.pdf');
  if(!gallery.childElementCount){
    gallery.innerHTML=projects.map((p,i)=>`<button class="project" data-project="${p.id}" aria-haspopup="dialog">
      <span class="cover">${covers[p.id]}</span><span class="meta"><span class="mono">A${num(i)}</span><span class="project-name">${p.name}</span>${arrow}<span class="discipline"></span></span></button>`).join('');
    all('.project').forEach((b,i)=>b.onclick=()=>openCase(i));
  }
  all('.discipline').forEach((el,i)=>el.textContent=lang(projects[i].scope));
  $('#profile-link').href='../profile-studio/?lang='+(zh?'zh':'en');
  showBoard(board);
  if(box.open)renderCase(current);
  setPhoto();
  setScene(scene);
  setPlate(plate);
  if(save){
    const url=new URL(location.href);
    url.searchParams.set('lang',zh?'zh':'en');
    history.replaceState(null,'',url);
    if(topSection&&topSection.id!=='hero')window.scrollBy({top:topSection.getBoundingClientRect().top-offset,behavior:'instant'});
  }
}
// Flight identifiers are wayfinding labels. Months reflect the original portfolio.
const periods={
  roles:[['2025.12',null],['2026.01',null],['2025.04','2025.09'],['2024.11','2025.04'],['2024.06','2024.10']],
  projects:{orbit:['2026.09',null],signal:['2026'],autopsy:['2026'],sync:['2026.02','2026.05'],wavo:['2024.10','2024.12'],town:['2026']}
};
const titles=[['Beijing','北京'],['New York','纽约'],['Shanghai','上海'],['Shanghai','上海'],['Beijing','北京']];
const roleIds=['monolith','manus','crossing','linear','waves'];
let board='roles',kind='projects';
const flightID=(type,i)=>'NY'+(type==='roles'?'1':'2')+num(i);
function flight(type,i){
  const job=type==='roles',item=(job?roles:projects)[i];
  const [out,end]=job?periods.roles[i]:periods.projects[item.id]||['—'];
  const status=end===undefined?'archive':end===null?'active':'landed';
  const label=lang({archive:['Archive','年度归档'],active:['In flight','飞行中'],landed:['Landed','已抵达']}[status]);
  const landing=end===null?lang(['Present','至今']):end||'—';
  const name=job?lang(item.org):item.name;
  const caption=job?lang(titles[i])+' · '+lang(item.title):lang(item.scope);
  return {out,landing,status,label,caption,name,code:flightID(type,i)};
}
const flap=str=>'<span class="reel" aria-hidden="true">'+[...str].map((char,i)=>'<b style="--n:'+i+'">'+char+'</b>').join('')+'</span>';
function showBoard(type){
  board=type;
  all('[data-board]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.board===type)));
  const schedule=type==='roles'?roles:projects;
  const rows=schedule.map((item,i)=>{
    const {out,landing,status,label,caption,name,code}=flight(type,i);
    const dates=status==='archive'?lang(['Project year ','项目年份 '])+out:lang(['Takeoff ','起飞 '])+out+lang([', landing ','，到达 '])+landing;
    return '<button aria-haspopup="dialog" class="flight" aria-label="'+[code,name,caption,dates,label].join(', ')+'" style="--row:'+i+'">'+
      '<span class="code">'+flap(code)+'</span><span class="station"><strong>'+name+'</strong><small>'+caption+'</small></span>'+
      '<span class="takeoff">'+flap(out)+'</span><span class="landing">'+flap(landing)+'</span>'+
      '<span class="status '+status+'">'+label+'</span>'+arrow+'</button>';
  });
  $('#flights').innerHTML=rows.join('');
  all('#flights .flight').forEach((b,i)=>b.onclick=()=>openCase(i,type));
}
all('[data-board]').forEach(b=>b.onclick=()=>showBoard(b.dataset.board));
const activateBoard=()=>{
  const boardNode=$('.panel');
  if(!('IntersectionObserver' in window)){boardNode.classList.add('arrived');return}
  const obs=new IntersectionObserver(entries=>{
    if(entries[0].isIntersecting){boardNode.classList.add('arrived');obs.disconnect()}
  },{threshold:.12});
  obs.observe(boardNode);
};
// The gallery and the boarding pass share the exact same six project prints.
const exhibit=$('#exhibit'),poster=$('#poster');
let plate=0;
function edition(project,prefix){
  return covers[project.id].replace(/id="([^"]+)"/g,'id="'+prefix+'-$1"').replace(/url\(#([^)]+)\)/g,'url(#'+prefix+'-$1)');
}
function setPlate(value){
  const count=projects.length+1;
  plate=(value+count)%count;
  const p=projects[plate-1];
  const cover=plate===0;
  if(!cover&&$('#print').getAttribute('aria-pressed')==='true')$('#print').click();
  exhibit.classList.toggle('is-project',!cover);
  $('#plate-count').textContent=num(plate)+' / '+String(count).padStart(2,'0');
  $('#works').hidden=$('#first-print').hidden=$('#print').hidden=!cover;
  poster.hidden=$('#print-info').hidden=cover;
  $('.plate-label').textContent=cover?lang(['Poppy · Cover study','虞美人 · 封面习作']):flightID('projects',plate-1)+'  /  '+lang(['Gate ','登机口 '])+'A'+num(plate-1)+'  ·  '+p.name;
  if(cover){
    poster.replaceChildren();
  }else{
    poster.innerHTML=edition(p,'gallery');
    poster.setAttribute('aria-label',lang(['Open boarding pass for '+p.name,'查看 '+p.name+' 的登机牌']));
    $('#print-info h3').textContent=p.name;
    $('#print-info p').textContent=lang(p.question);
  }
}
$('#prev-print').onclick=()=>setPlate(plate-1);
$('#next-print').onclick=()=>setPlate(plate+1);
$('#open-print').onclick=poster.onclick=()=>{if(plate)openCase(plate-1)};
exhibit.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();
  const dir=e.key==='ArrowLeft'?-1:1;
  setPlate(plate+dir);
  if(e.target.closest('[hidden]'))$(dir>0?'#next-print':'#prev-print').focus({preventScroll:true});
};
swipe($('.display-art'),dir=>setPlate(plate+dir));
all('[data-color]').forEach(b=>b.onclick=()=>{
  exhibit.dataset.colorway=b.dataset.color;
  all('[data-color]').forEach(el=>el.setAttribute('aria-pressed',String(b===el)));
});
setupPrint();

function boardingStub(i){
  const {out,landing,label,code,status}=flight(kind,i);
  const depart=status==='archive'?lang(['Year','年份']):lang(['Takeoff','起飞']);
  const to=status==='archive'?lang(['Gate','登机口']):lang(['Landing','到达']);
  const arrival=status==='archive'?'A'+num(i):landing;
  $('#number').textContent=code;
  $('#stub').innerHTML='<div class="pass-date"><span class="mono">'+depart+'</span>'+out+'</div>'+
   '<div class="trail"><svg class="plane" aria-hidden="true"><use href="#airliner"/></svg></div>'+
   '<div class="pass-date"><span class="mono">'+to+'</span>'+arrival+'</div>'+
   (kind==='projects'?'<span class="postage">'+edition(projects[i],'ticket')+'</span>':'<span class="barcode mono">'+label+'</span>');
}

let copyTimeout;
function resetShare(){
  clearTimeout(copyTimeout);
  $('#share span').textContent=lang(['Copy link','复制链接']);
}
function renderCase(index){
  resetShare();
  const job=kind==='roles';
  const items=job?roles:projects;
  current=(index+items.length)%items.length;
  const p=items[current];
  boardingStub(current);
  $('#advance span').textContent=lang(['Next flight','下一班']);
  $('#story').innerHTML=job?`<h2 id="title" class="case-title">${lang(p.org)}</h2>
   <div class="byline">${lang(titles[current])} · ${lang(p.title)}</div>
   <p class="job-story">${lang(p.text)}</p>
   <div class="actions">${p.link?anchor(p.link,'pill'):''}${anchor(['../Nan_Yao_Resume_'+(zh?'CN':'EN')+'.pdf','Full résumé','中文简历'],p.link?'link':'pill')}</div>`:`<h2 id="title" class="case-title">${p.name}</h2>
   <div class="byline">${lang(['Gate','登机口'])} A${num(current)} · ${lang(p.role)}</div>
   <p class="question">${lang(p.question)}</p>
   ${p.story.map(line=>'<p>'+lang(line)+'</p>').join('')}
   <div class="actions">${p.links.map((l,j)=>anchor(l,j?'link':'pill')).join('')}</div>`;
  box.scrollTop=0;
}
function openCase(index,type='projects'){
  kind=type;
  renderCase(index);box.showModal();
  $('[data-close]').focus({preventScroll:true});
}
$('[data-close]').onclick=()=>box.close();
$('#advance').onclick=()=>{renderCase(current+1);$('[data-close]').focus({preventScroll:true})};
box.addEventListener('click',e=>{
  if(e.target!==box)return;
  const rect=box.getBoundingClientRect();
  if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)box.close();
});
box.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();renderCase(current+(e.key==='ArrowLeft'?-1:1));$('[data-close]').focus({preventScroll:true})}
});
menu.onclick=()=>setMenu(!mast.classList.contains('expanded'));
document.addEventListener('click',e=>{if(e.target.closest('.mast a')||!mast.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mast.classList.contains('expanded')){setMenu(false);menu.focus()}});
mast.addEventListener('focusout',e=>{if(e.relatedTarget&&!mast.contains(e.relatedTarget))setMenu(false)});
matchMedia('(min-width:761px)').addEventListener('change',()=>setMenu(false));
all('[data-lang]').forEach(b=>b.onclick=()=>updateLanguage(b.dataset.lang==='zh',true));
all('[data-view]').forEach(b=>b.onclick=()=>{
  gallery.classList.toggle('list',b.dataset.view==='list');
  all('[data-view]').forEach(el=>el.setAttribute('aria-pressed',String(b===el)));
});
// Views share a single selection across the three ways of navigating.
// Keep the three views navigable without a mouse, and link each to its own room.
const roomLinks=['#experience','#work','#cafe'];
const roomCtas=[['Flight board','航班大屏'],['See projects','查看项目'],['Café menu','咖啡厅菜单']];
const roomCopy=[
  [$('.intro p').textContent,$('.intro p').dataset.zh],
  ['Six gates, from an AI course I co-led to the tools I use to follow new companies.','六个登机口，从我参与策划的 AI 公开课，到我用来追踪行业动态的工具。'],
  ['Time between flights? Try a small project over coffee, or browse my open-source picks.','转机时喝杯咖啡，试试我的小工具，或者翻一翻我挑的开源项目。']
];

const views=[['The Lounge','候机厅'],['The Concourse','登机廊'],['The Café','咖啡座']];
const frames=all('.scene'),stops=all('[data-scene]');
let scene=0;
function setScene(index){
  scene=(index+views.length)%views.length;
  stops.forEach((btn,i)=>{
    btn.setAttribute('aria-pressed',String(i===scene));
    btn.setAttribute('aria-label',lang(views[i]));
    frames[i].classList.toggle('current',i===scene);
  });
  $('.scene-label').textContent=lang(views[scene]);
  $('.intro p').textContent=lang(roomCopy[scene]);
  $('#board-link').href=roomLinks[scene];
  $('#board-link span').textContent=lang(roomCtas[scene]);
}
stops.forEach((btn,i)=>btn.onclick=()=>setScene(i));
$('.forward').onclick=()=>setScene(scene+1);
$('.scenes').addEventListener('keydown',e=>{
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
  e.preventDefault();
  setScene(scene+(e.key==='ArrowLeft'?-1:1));
  if(e.target.hasAttribute('data-scene'))stops[scene].focus({preventScroll:true});
});
function swipe(target,change){
  let start=null;
  target.addEventListener('touchstart',e=>{
    start=e.touches.length===1?e.touches[0]:null;
  },{passive:true});
  target.addEventListener('touchend',e=>{
    if(!start)return;
    const x=e.changedTouches[0].clientX-start.clientX,y=e.changedTouches[0].clientY-start.clientY;
    start=null;
    if(Math.abs(x)>44&&Math.abs(x)>1.65*Math.abs(y)){
      if(e.cancelable)e.preventDefault();
      change(x<0?1:-1);
    }
  },{passive:false});
  target.addEventListener('touchcancel',()=>{start=null},{passive:true});
}
swipe($('#hero'),dir=>setScene(scene+dir));
function movePhoto(dir){
  photo=(photo+dir+photos.length)%photos.length;
  setPhoto();
}
swipe($('.photos'),movePhoto);
$('.photos').onclick=()=>movePhoto(1);
$('.photos').onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();movePhoto(e.key==='ArrowRight'?1:-1);
  }
};
let notice;
$('.copy').onclick=async()=>{
  const message=$('#message'),mail=$('.address a');
  try{
    await navigator.clipboard.writeText(mail.textContent);
    message.textContent=lang(['Email copied','已复制邮箱']);
  }catch{
    const range=document.createRange();range.selectNodeContents(mail);
    const selection=getSelection();selection.removeAllRanges();selection.addRange(range);
    message.textContent=lang(['Email selected. Copy to clipboard.','已选中邮箱，请复制。']);
  }
  clearTimeout(notice);notice=setTimeout(()=>message.textContent='',3200);
};
const time=new Intl.DateTimeFormat('en-GB',{timeZone:'America/New_York',hourCycle:'h23',hour:'2-digit',minute:'2-digit',second:'2-digit'});
function clock(){
  if(document.hidden)return;
  const now=time.format(new Date());
  $('time').textContent=now;
  const [h,m]=now.split(':').map(Number);
  $('#hour').setAttribute('transform','rotate('+((h%12)*30+m/2)+' 12 12)');
  $('#minute').setAttribute('transform','rotate('+m*6+' 12 12)');
}
const links=all('#primary a').map(a=>[a,$(a.hash)]);
function syncScroll(){
  mast.classList.toggle('stuck',scrollY>26);
  const line=mast.clientHeight+30;
  for(const [a,target] of links){
    const b=target.getBoundingClientRect();
    if((scrollY+innerHeight>=document.documentElement.scrollHeight-2)?target.id==='contact':b.top<=line&&b.bottom>line)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll',syncScroll,{passive:true});
window.addEventListener('resize',syncScroll);
document.addEventListener('visibilitychange',clock);
updateLanguage(zh,false);activateBoard();syncScroll();clock();setInterval(clock,1000);

// Case links can be shared with the currently selected language.
$('#share').onclick=async()=>{
  const url=new URL('./',location.href);
  if(kind==='roles')url.searchParams.set('flight',roleIds[current]);
  else url.searchParams.set('project',projects[current].id);
  if(zh)url.searchParams.set('lang','zh');
  try{
    await navigator.clipboard.writeText(url.href);
    $('#share span').textContent=lang(['Copied','已复制']);
    clearTimeout(copyTimeout);copyTimeout=setTimeout(resetShare,2100);
  }catch{
    window.prompt(lang(['Copy this project link','复制项目链接']),url.href);
  }
};
const initialRole=roleIds.indexOf(query.get('flight'));
const initialProject=projects.findIndex(item=>item.id===query.get('project'));
if(initialRole!==-1||initialProject!==-1){
  const job=initialRole!==-1,index=job?initialRole:initialProject;
  const source=all(job?'#flights .flight':'.project')[index];
  source.scrollIntoView({block:'center',behavior:'instant'});
  source.focus({preventScroll:true});
  openCase(index,job?'roles':'projects');
  box.addEventListener('close',()=>{
    const url=new URL(location.href);
    url.searchParams.delete('project');url.searchParams.delete('flight');url.hash=job?'experience':'work';
    history.replaceState(null,'',url);
  },{once:true});
}
if(query.get('graphics')==='unavailable')document.getElementById('graphics-warning').hidden=false;
