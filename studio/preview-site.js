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
  const topSection=save&&['#hero','#work','#experience','#about','#contact'].map($).find(el=>el.getBoundingClientRect().bottom>mast.clientHeight+20);
  const offset=topSection&&topSection.getBoundingClientRect().top;
  zh=chinese;
  root.lang=zh?'zh-CN':'en';
  document.title=lang(['Nan Yao — Starry · AI Venture, Product & Media','姚楠 Nan Yao — Starry · AI 创投、产品与媒体']);
  for(const [el,en,cn] of pairs)el.textContent=zh?cn:en;
  for(const [s,en,cn] of [
    ['#primary','Portfolio','导航'],['.menu','Menu','菜单'],['.forward','Next view','下一个场景'],
    ['.scenes','Terminal views','航站楼场景'],['.views','Layout','布局'],['.photos','Next photo','下一张照片'],
    ['.copy','Copy email address','复制邮箱地址'],['[data-close]','Close','关闭']
  ]){$(s).setAttribute('aria-label',lang([en,cn]))}
  all('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.lang==='zh')===zh)));
  all('.cv').forEach(a=>a.href='../Nan_Yao_Resume_'+(zh?'CN':'EN')+'.pdf');
  if(!gallery.childElementCount){
    gallery.innerHTML=projects.map((p,i)=>`<button class="project" data-project="${p.id}" aria-haspopup="dialog">
      <span class="cover">${covers[p.id]}</span><span class="meta"><span class="mono">(${num(i)})</span><span class="project-name">${p.name}</span>${arrow}<span class="discipline"></span></span></button>`).join('');
    all('.project').forEach((b,i)=>b.onclick=()=>openCase(i));
  }
  all('.discipline').forEach((el,i)=>el.textContent=lang(projects[i].scope));
  const expanded=all('details').map(d=>d.open);
  $('#roles').innerHTML=roles.map((r,i)=>`
    <details ${(expanded[i]??(i===0))?'open':''}>
    <summary><strong>${lang(r.org)}</strong><small>${lang(r.title)}</small><svg class="arrow" aria-hidden="true"><use href="#add"/></svg></summary>
    <div class="role-body"><span class="mono">${lang(r.time)}</span><p>${lang(r.text)}</p>${r.link?anchor(r.link):''}</div>
    </details>`).join('');
  if(box.open)renderCase(current);
  setPhoto();
  setScene(scene);
  if(save){
    const url=new URL(location.href);
    url.searchParams.set('lang',zh?'zh':'en');
    history.replaceState(null,'',url);
    if(topSection&&topSection.id!=='hero')window.scrollBy({top:topSection.getBoundingClientRect().top-offset,behavior:'instant'});
  }
}
let copyTimeout;
function resetShare(){
  clearTimeout(copyTimeout);
  $('#share span').textContent=lang(['Copy link','复制链接']);
}
function renderCase(index){
  resetShare();
  current=(index+projects.length)%projects.length;
  const p=projects[current];
  $('#number').textContent=lang(['Project ','项目 '])+num(current)+' / '+String(projects.length).padStart(2,'0');
  $('#story').innerHTML=`<h2 id="title" class="case-title">${p.name}</h2>
   <div class="byline">${lang(p.role)}</div>
   <p class="question">${lang(p.question)}</p>
   ${p.story.map(line=>'<p>'+lang(line)+'</p>').join('')}
   <div class="actions">${p.links.map((l,j)=>anchor(l,j?'link':'pill')).join('')}</div>`;
  box.scrollTop=0;
}
function openCase(index){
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
    if(b.top<=line&&b.bottom>line)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll',syncScroll,{passive:true});
window.addEventListener('resize',syncScroll);
document.addEventListener('visibilitychange',clock);
updateLanguage(zh,false);syncScroll();clock();setInterval(clock,1000);

// Case links can be shared with the currently selected language.
$('#share').onclick=async()=>{
  const url=new URL('./',location.href);
  url.searchParams.set('project',projects[current].id);
  if(zh)url.searchParams.set('lang','zh');
  try{
    await navigator.clipboard.writeText(url.href);
    $('#share span').textContent=lang(['Copied','已复制']);
    clearTimeout(copyTimeout);copyTimeout=setTimeout(resetShare,2100);
  }catch{
    window.prompt(lang(['Copy this project link','复制项目链接']),url.href);
  }
};
const initial=projects.findIndex(item=>item.id===query.get('project'));
if(initial!==-1){
  const source=all('.project')[initial];
  source.scrollIntoView({block:'center',behavior:'instant'});
  source.focus({preventScroll:true});
  openCase(initial);
  box.addEventListener('close',()=>{
    const url=new URL(location.href);
    url.searchParams.delete('project');url.hash='work';
    history.replaceState(null,'',url);
  },{once:true});
}
