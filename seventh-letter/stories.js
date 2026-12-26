import {art,icon} from './art.js'
export const chapters=[
 {label:'帽子铺',title:'缝进帽檐的春天',point:[.44,5.66,2.33],angle:.08,
 intro:'苏菲常把做得最漂亮的帽子留在橱窗里，自己总戴那顶朴素的草帽。收店前，她想给帽带添一朵花。',puzzle:'翻到纸样背面，按「花心、花瓣、叶子」的顺序挑选丝线。花心像太阳，花瓣像晚霞。',story:'那天，苏菲在窄巷里遇见哈尔，第一次踏着空气越过小镇的屋顶。可到了晚上，荒野女巫推开店门，留下一个咒语。镜子里的人一夜之间老了。苏菲把草帽戴好，独自走向荒地。'},
 {label:'壁炉',title:'不肯熄灭的火',point:[-1.34,3.21,2.44],angle:-.32,
 intro:'苏菲在荒地上帮了一个倒栽在灌木里的稻草人。天黑时，它为她领来一座会走路的城堡。推开门，一炉火正等着人添柴。',puzzle:'等指针进入绿色区域，按下「添柴」。火太小，城堡就迈不开腿。',story:'炉火名叫卡西法。它看得出苏菲中了咒，自己也被一纸契约束缚。两人偷偷约好要互相帮忙。第二天，苏菲拿起扫帚，给自己找了一份清洁工作。'},
 {label:'四色门',title:'一扇门，四个远方',point:[2.62,4.73,1.891],angle:.84,
 intro:'马鲁克在门前挪动指针。刚才还在下雨的街道，转眼就传来海鸥的叫声。哈尔在不同的地方，用着不同的名字。',puzzle:'一位水手来取药。把门的指针转到与海水同色的那一格，再开门。',story:'潮湿的风从港口吹进屋子。苏菲这才明白，小小的门厅同时连着好几个远方。门能把他们藏起来，却挡不住战争一天天逼近。'},
 {label:'侧翼风车',title:'穿过炮火的风',point:[3.355,5.13,1.088],angle:1.455,
 intro:'召集魔法师的信送到了。哈尔不愿给国王打仗，苏菲决定替他去王宫。出发前，她得把风车的三道锁调到迎风的位置。',puzzle:'轻点每片叶轮，让三个红色尖端都朝上。中间的叶轮还会带动右边一片。',story:'苏菲在王宫里替哈尔说话，连她自己也没发觉，那一刻她又变年轻了。等她回到家，哈尔已经用一片开满花的草地，为她留出了一条回家的路。'},
 {label:'背面的钟',title:'倒着走的钟',point:[1.02,4.996,-2.297],angle:2.95,
 intro:'城堡散架了，哈尔却还没回来。苏菲握着那枚魔法戒指，跟着它微弱的光，摸到一扇通往过去的门。',puzzle:'钟面停在十点。把时针往回拨三格，再推门。',story:'门外是哈尔年少时的原野。漫天流星坠下来，少年伸手接住一颗即将熄灭的星。苏菲终于看见，那炉温暖的火是怎么来到世上的。'},
 {label:'观星台',title:'接住一颗流星',point:[-2.742,6.34,1.693],angle:-.985,
 intro:'观星镜的镜片上刻着一道星轨。沿着轨迹走到尽头，就能读懂少年与流星之间的契约。',puzzle:'从最大的一颗星开始，按星星从大到小的顺序点亮四颗星。',story:'哈尔把心交给了流星，让卡西法活了下来。苏菲朝过去喊出自己的名字，她希望哈尔将来能找到她。那些绕了很远的路，原来早在第一次相遇前就已经开始。'}
]
export const lands=['荒地花原','黄昏小镇','海港','流星之夜','秘密花园']
const $=id=>document.getElementById(id)
export function stories(api){
const modal=$('modal'), paper=$('paper'),get=()=>api.get(),n=()=>get().ids.length
let action,prev,focusId=-1
const shell=(cap,title,html)=>'<div class="cap">'+cap+'</div><h2 id="heading">'+title+'</h2>'+html
const btn=(s,k,cls='primary')=>'<button class="'+cls+'" data-do="'+k+'">'+s+'</button>'
function gameSet(f){$('game').classList.toggle('focused',f>=0)}
function open(content,fn,focus=-1){
 if(modal.hidden)prev=document.activeElement
 modal.hidden=false;action=fn;modal.classList.toggle('focus',focus>=0)
 gameSet(focus);if(focus!==focusId){api.look(focus);focusId=focus}
 paper.innerHTML=content;paper.scrollTop=0;$('close').focus({preventScroll:true})
}
function close(){
 if(modal.hidden)return
 modal.hidden=true;gameSet(-1);paper.innerHTML='';if(focusId>=0)api.look(-1);focusId=-1
 if(prev?.isConnected)prev.focus({preventScroll:true})
}
$('close').innerHTML=icon('close');$('close').onclick=close;modal.onclick=e=>{if(e.target===modal)close()}
paper.addEventListener('click',e=>{let k=e.target.closest('[data-do]');if(k&&!k.disabled){action?.(k.dataset.do,k)}})
document.addEventListener('keydown',e=>{
 if(e.defaultPrevented)return;if(e.key==='Escape'&&!modal.hidden){e.preventDefault();close()}
 if(e.key==='Tab'&&!modal.hidden){
 let list=[...modal.querySelectorAll('button:not([disabled]),a[href]')].filter(x=>x.offsetWidth>0)
 if(e.shiftKey&&document.activeElement===list[0]){e.preventDefault();list.at(-1).focus()}
 else if(!e.shiftKey&&document.activeElement===list.at(-1)){e.preventDefault();list[0].focus()}
 }
})
function book(){if(api.quest?.()){close();api.book();return}
 let entries=chapters.map((c,i)=>btn(icon(get().ids.includes(i)?'check':'clear')+'<b>'+c.title+'</b><small>'+(get().ids.includes(i)?'重读':c.label)+'</small>',i,'row'+(get().ids.includes(i)?' found':''))).join('')
 open(shell('星光收集　'+n()+' / 6','探索手记','<div class="list">'+entries+'</div>'+(n()===6?btn(icon('heart')+' 把心还给哈尔','end'): '<p class="hint">点选任意一页，前往城堡里对应的位置。</p>')+ (get().end?btn(get().fly?'让城堡落地':'飞向云端','fly','link'):'')+(n()>0||get().home?btn('重新开始','reset','link'):'')),k=>{
 if(k==='reset')reset();else if(k==='end')ending();else if(k==='fly'){close();api.fly(!get().fly)}else play(+k)
 })
}
function reset(){
 open(shell('探索手记','重新开始？','<p>只清除自由探索的记录，三个故事存档都会保留。</p>'+btn('清除进度','yes')+btn('保留手记','no','link')),k=>{if(k==='yes'){close();api.reset()}else book()})
}
function help(){
 open(shell('旅行指南','第一次来城堡？',
 '<p><b>转一转城堡</b><br>拖动看四周，双指捏合或滚动鼠标缩放。放大后用双指或鼠标右键平移。点回转图标可复位。</p>'+
 '<p><b>走进城堡</b><br>点正门或下方的「走进城堡」。在厨房煎早餐，在阁楼找星图，去花房接泉水，在机房接通蒸汽。室内的印记单独收藏在背包里。</p><p><b>收集六颗星光</b><br>点发光的星星解开机关。转到背面，找找那座钟。四色门的故事可从左下角手记的第三章进入。</p>'+
 '<p><b>去远方走走</b><br>点脚印让城堡迈步，转动右下角的门盘换风景。试试点天上的飞艇。收齐六颗星，再翻开手记。</p>'+
 '<p class="note">故事含电影情节与结局。场景和谜题为独立创作。进度保存在当前浏览器里。</p>'+btn('开始探索','go')),close)
}
function play(i,replay=false){
 if(api.lock?.(i))return
 if(replay&&i===4)api.gear(4,'reset')
 const c=chapters[i];if(!c)return
 if(get().ids.includes(i)&&!replay){page(i,false);return}
 let dynamic='',pat=[],door=0,deg=[1,2,1],hour=10,clicked=[],locked=false
 const row=items=>'<div class="units">'+items+'</div>'
 const msg=t=>{$('feedback').textContent=t}
 switch(i){
 case 0:dynamic=row(['#548356','#c84c3f','#edb52b'].map((color,k)=>btn('<span style="height:15px;width:15px;border-radius:50%;background:'+color+'"></span>'+['草绿','朱红','金黄'][k],k,'mini')).join(''));break
 case 1:dynamic='<div class="track"><i></i><b id="needle"></b></div>'+row(btn('添柴','fuel','mini')+btn('慢一点','slow','mini'));break
 case 2:dynamic=row(btn('转动指针','turn','mini')+btn('开门','enter','mini'));break
 case 3:dynamic=row(deg.map((degree,k)=>btn('<svg aria-hidden="true" viewBox="0 0 52 52" width="44" height="44" style="transform:rotate('+degree*90+'deg);transition:transform .24s">'+[0,1,2,3].map((j)=>'<path d="M26 26 19 8 26 1 33 8Z" transform="rotate('+j*90+' 26 26)" fill="'+(j?'#c7914a':'#c23720')+'" stroke="#81431f"/>').join('')+'<circle cx="26" cy="26" r="4" fill="#704420"/></svg>',k,'mini').replace('<button','<button aria-label="调节叶轮'+(k+1)+'"')).join(''))+btn('试试风向','try','link');break
 case 4:dynamic=row(btn('逆时针','back','mini')+'<b id="hour" style="width:46px;font-variant-numeric:tabular-nums">10 时</b>'+btn('顺时针','forward','mini'))+btn('推门','open','link');break
 case 5:dynamic='<div class="units" style="border-radius:14px;background:linear-gradient(165deg,#2a3655,#415980);padding:9px 3px">'+[23,45,15,33].map((s,k)=>'<button data-do="'+k+'" aria-label="第'+(k+1)+'颗星" style="width:21%;height:54px;color:#ffe79e">'+icon('star').replace('width="21" height="21"','width="'+s+'" height="'+s+'"')+'</button>').join('')+'</div>';break
 }
 open(shell(c.label,c.title,art(i)+'<p>'+c.intro+'</p><p class="hint" style="margin-bottom:14px">'+c.puzzle+'</p>'+dynamic+'<div role="status" id="feedback"></div>'+btn('翻开手记','book','link')+btn('查看提示','hint','link')),(k,el)=>{
 if(k==='book')return book()
 if(k==='hint'){msg(['先选金黄，再选朱红，最后选草绿。','绿色在靠右一点的位置。点「慢一点」会放慢指针。','指针朝左上方的蓝色时开门。','把左边转正，再转中间，最后调右边。','让时针指向七点。','从左数，按第二、第四、第一、第三颗的顺序。'][i]);return}
 if(locked)return
 function win(){locked=true;api.record(i);page(i,true)}
 if(i===0){
 if(+k===[2,1,0][pat.length]){pat.push(k);el.disabled=true;msg(['花心绣好了。下一针是花瓣。','还差最后一片叶子。','完成了。'][pat.length-1]);if(pat.length===3)win()}
 else msg('再看看纸样。这一针的颜色不对。')
 }
 if(i===1){let line=$('needle'),anim=line.getAnimations?.()[0];if(k==='slow'){if(anim)anim.playbackRate=.34;else line.style.animationDuration='6s';msg('指针慢下来了。');return}
 let ratio=line.offsetLeft/line.parentNode.clientWidth
 if(ratio>=.49&&ratio<=.686)win();else msg(ratio<.49?'火苗还小，等它往右一点。':'火太旺了，等指针回来。')}
 if(i===2){
 if(k==='turn'){door++;paper.querySelector('.dial').style.setProperty('--angle',(45+90*door)+'deg');msg('门盘指向'+['红色','黑色','绿色','蓝色'][door%4]+'。')}
 else if(door%4===3){api.travel(2);win()}else msg('门外没有海鸥，再转一格试试。')}
 if(i===3){
 if(k==='try'){if(deg.every(x=>x%4===0))win();else msg('还有红色的叶片没有朝上。');return}
 api.gear(3,1);let nodes=paper.querySelectorAll('.mini svg')
 for(let j of (+k===1?[1,2]:[+k]))nodes[j].style.transform='rotate('+(90*++deg[j])+'deg)'
 msg('');if(deg.every(x=>x%4===0))win()}
 if(i===4){if(k==='open'){if(hour===7){api.travel(3);win()}else msg('门纹丝不动。把十点往回拨三格。');return}
 api.gear(4,k==='back'?1:-1);hour=(hour+(k==='back'?10:12))%12+1;$('hour').textContent=hour+' 时';paper.querySelector('.ornament path[d^="m43"]').setAttribute('transform','rotate('+30*(hour-10)+' 60 45)');msg('')}
 if(i===5){
 if(+k===[1,3,0,2][clicked.length]){clicked.push(k);el.style.filter='drop-shadow(0 0 6px #fff5c2)';el.style.color='#fff';el.disabled=true;msg('已点亮 '+clicked.length+' / 4');if(clicked.length===4)win()}
 else msg('还有一颗更亮的星星。')}
 },i)
 if(i===2)paper.querySelector('.dial').style.setProperty('--angle','45deg')
}
function page(i,fresh){
 const c=chapters[i]
 open(shell(fresh?(n()===6?'六颗星光已集齐':'收获星光　'+n()+' / 6'):'手记 · '+c.label,c.title,art(i)+'<p>'+c.story+'</p>'+
 (api.quest?.()?btn('读信上的新线索','more'):btn((n()===6&&!get().end)?'阅读终章':'继续探索','go'))+btn('重玩机关','again','link')+btn('探索手记','book','link')),k=>{
 if(k==='more'){close();api.more(i);return}
 if(k==='again')play(i,true);else if(k==='book')book();else if(n()===6&&!get().end)ending();else close()
 },i)
}
function ending(){
 open(shell('终章','把心还给哈尔',art(6)+'<p>苏菲捧起温热的炉火，把那颗心放回哈尔胸口。卡西法自由了，稻草人也终于解开了诅咒。风停了一瞬，又吹起了苏菲的银发。</p><p>过了一会儿，飞远的火光自己拐了个弯，回到大家身边。这一次，它可以选择留下。</p>'+btn('让城堡飞起来','fly')),()=>{close();api.travel(4);api.fly(true)})
}
function door(){
 open(shell('转动门盘','今天去哪里？','<div class="worlds">'+lands.slice(1).map((name,j)=>'<button class="destination" data-do="'+(j+1)+'"><img alt="" src="realm'+j+'.webp"><span>'+['红','蓝','黑','绿'][j]+' · '+name+'</span></button>').join('')+'</div>'+btn('回到荒地花原',0,'link')+'<div class="hint">现在停在 '+lands[get().land]+'</div>'),k=>{close();api.travel(+k)})
}
function photo(url,place,clean){
 open(shell('旅行明信片',place||lands[get().land],'<img id="postcard" alt="本次旅行拍下的城堡" src="'+clean+'"><a class="primary" download="第七封信_风景.png" href="'+clean+'">保存无字原图</a><a class="link" download="城堡旅行明信片.png" href="'+url+'">保存明信片</a><p class="hint">手机上也可以长按图片保存。</p>'),()=>{})
}
return {book,help,play,door,photo,close}
}
