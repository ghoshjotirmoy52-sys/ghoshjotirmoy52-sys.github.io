const rail=$('.track'),viewport=$('.gallery-window'),section=$('#projects'),modal=$('dialog')
const cardNames=['Mobile scissor lift','Tractor assembly','Ergonomic glue gun','Lab lighting study','Watchmaker’s workstation','Machine shop noise map','Material handling layout']
const picture=i=>i===0?diagram('lift'):i===2?diagram('gun'):'<img draggable="false" alt="" src="'+(i===1?'tractor-cut.png':projects[i][2].split(' ')[0])+'">'
rail.innerHTML=cardNames.map((name,i)=>`<button class="projectCard item${i}" aria-label="Open ${name}" aria-haspopup="dialog" onclick="show(${i})"><span class="machineView">${picture(i)}</span><span class="label">0${i+1} &nbsp; / &nbsp; ${details[i][0]}</span><span class="cardTitle">${name}</span><span class="openLabel">View project ↗</span></button>`).join('')
rail.querySelectorAll('.diagram').forEach(animateDiagram)
let run=0,dist=0,pos=0,step=0,active=0,drag,ignoreClick=false
const clamp=(x,max)=>Math.max(0,Math.min(max,x))
const origin=()=>section.getBoundingClientRect().top+scrollY
function measure(){
 step=rail.children[1].offsetLeft-rail.children[0].offsetLeft
 dist=Math.max(0,rail.scrollWidth-viewport.clientWidth)
 run=innerHeight<480||narrowMotion.matches?0:Math.round(dist*.92)
 section.style.height=($('.gallery-pin').offsetHeight+run)+'px'
 sync()
}
function display(x){
 pos=clamp(x,dist)
 rail.style.transform='translate3d('+(-pos)+'px,0,0)'
 active=pos>=dist-2?6:Math.min(6,Math.round(pos/step))
 $('#counter').textContent='0'+(active+1)+' / 07'
 $('#fill').style.transform='scaleX('+(.06+.94*pos/Math.max(1,dist))+')'
 $('#prev').disabled=pos<2;$('#next').disabled=pos>=dist-2
}
function sync(){
 if(run&&!drag&&!modal.open)display(-section.getBoundingClientRect().top*dist/run)
}
function seek(x,smooth=false){
 x=clamp(x,dist)
 if(run)scrollTo({top:origin()+x*run/dist,behavior:smooth?'smooth':'instant'})
 if(!run||!smooth)display(x)
}
$('#prev').onclick=()=>seek(pos>=dist-1?Math.floor((dist-2)/step)*step:(Math.ceil((pos-1)/step)-1)*step,true)
$('#next').onclick=()=>seek((Math.floor((pos+1)/step)+1)*step,true)
viewport.addEventListener('pointerdown',e=>{
 if(e.button!==0)return
 drag={start:e.clientX,x:pos,y:e.clientY,id:e.pointerId,moved:false}
})
viewport.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return
 let dx=drag.start-e.clientX
 if(!drag.moved){
  if(Math.abs(dx)<6||Math.abs(e.clientY-drag.y)>Math.abs(dx))return
  drag.moved=true;viewport.setPointerCapture(drag.id);viewport.classList.add('panning')
 }
 seek(drag.x+dx)
})
function release(){
 if(!drag)return
 if(drag.moved){ignoreClick=true;setTimeout(()=>ignoreClick=false,320)}
 drag=null;viewport.classList.remove('panning')
}
window.addEventListener('pointerup',release);window.addEventListener('pointercancel',release)
viewport.addEventListener('click',e=>{if(ignoreClick){e.preventDefault();e.stopPropagation();ignoreClick=false}},true)
viewport.addEventListener('wheel',e=>{
 if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();seek(pos+e.deltaX)}
},{passive:false})
viewport.addEventListener('keydown',e=>{
 if(!['ArrowLeft','ArrowRight'].includes(e.key))return
 e.preventDefault();const idx=[...rail.children].indexOf(e.target.closest('button'))
 rail.children[clamp(idx+(e.key==='ArrowLeft'?-1:1),6)].focus({preventScroll:true})
})
rail.addEventListener('focusin',e=>{
 if(drag||!e.target.matches(':focus-visible'))return
 let x=e.target.offsetLeft
 if(x<pos||x+e.target.offsetWidth>pos+viewport.clientWidth)seek(x)
})
window.addEventListener('scroll',sync,{passive:true});window.addEventListener('resize',measure)
new ResizeObserver(measure).observe($('.gallery-pin'))
measure();document.fonts.ready.then(measure)
const baseShow=show
show=function(i){
 baseShow(i)
 const a=$('article')
 if(i===1){
  a.querySelector('img').src='tractor-cut.png'
  a.querySelector('img').className='cutout'
  const imgs=a.querySelectorAll('img');imgs[1].replaceWith(Object.assign(document.createElement('a'),{href:'reverse.jpeg',textContent:'Open original reverse CAD view ↗',target:'_blank'}))
  a.querySelector('small:last-of-type').remove()
  a.querySelector('small').insertAdjacentHTML('afterend','<p><a href="tractor.jpeg" target="_blank">Open original assembly ↗</a></p>')
 }
 if(i===0||i===2){
  const kind=i===0?'lift':'gun'
  a.querySelector('p').insertAdjacentHTML('afterend',`<div class=demo>${diagram(kind)}<div class=demoBar><label>${i?'Trigger':'Lift height'} <input type=range min=0 max=100 value=74></label><button class=toggle>Pause</button></div></div><p class=note>Illustrative mechanism · Move the slider to control the ${i?'trigger':'platform'}.</p>`)
  const svg=$('.demo .diagram'),btn=$('.toggle'),range=$('.demo input')
  animateDiagram(svg)
  let frame=svg.renderFrame
  svg.renderFrame=f=>{range.value=Math.round(f*100);frame(f)}
  let set=f=>{svg.manual=f;btn.textContent=f===null?'Pause':'Play';if(f!==null)frame(f)}
  range.oninput=()=>set(+range.value/100)
  btn.onclick=()=>{svg.optIn=true;set(svg.manual==null?+range.value/100:null)}
  if(narrowMotion.matches)set(.74)
 }
}
modal.addEventListener('close',()=>{sync();modal.querySelector('article').replaceChildren()})
document.querySelectorAll('.shortcuts a').forEach(a=>a.setAttribute('aria-label',a.textContent))


