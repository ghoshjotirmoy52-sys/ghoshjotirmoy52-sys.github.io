(()=>{
const stations=[
 ['Secondary School Certificate','Amena Baki Residential Model School & College','GPA 5.00 / 5.00'],
 ['Higher Secondary Certificate','Dinajpur Government College','GPA 5.00 / 5.00'],
 ['B.Sc. in Industrial and Production Engineering','Ahsanullah University of Science and Technology','CGPA 3.64 / 4.00']
]
const zone=document.querySelector('#education'),pin=zone.querySelector('.journey-pin'),caption=zone.querySelector('.stop-caption')
const stops=[...zone.querySelectorAll('.stops button')],photos=[...zone.querySelectorAll('.campus-photo')],play=zone.querySelector('#journeyPlay')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let here=-1,position=0,task=0,auto=false,animating=false
function pose(n){
 position=Math.max(0,Math.min(2,n))
 zone.style.setProperty('--place',((.5+position)*100/3)+'%')
 const stop=Math.round(position)
 if(here===stop)return
 here=stop
 photos.forEach((el,j)=>el.classList.toggle('is-here',j===stop))
 stops.forEach((el,j)=>el.setAttribute('aria-pressed',j===stop?'true':'false'))
 caption.querySelector('strong').textContent='0'+(stop+1)+' / 03'
 caption.querySelector('span').textContent=stations[stop][0]
 caption.querySelector('h3').textContent=stations[stop][1]
 caption.querySelector('.result').textContent=stations[stop][2]
 if(!reduced.matches)caption.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:470,easing:'ease-out'})
}
function length(){return Math.max(0,zone.offsetHeight-pin.offsetHeight)}
function follow(){
 if(animating||reduced.matches||!length())return
 pose(-zone.getBoundingClientRect().top*2/length())
}
function stopTour(){
 task++;auto=false;animating=false
 play.querySelector('span').textContent=here===2?'Replay':'Play journey'
 play.querySelector('path').setAttribute('d','M4 2L14 8L4 14Z')
}
function go(n,ms,done){
 const id=task,from=position,start=performance.now(),origin=scrollY+zone.getBoundingClientRect().top,startY=scrollY
 animating=true
 function travel(t){
  if(task!==id)return
  const p=reduced.matches?1:Math.min(1,(t-start)/ms),ease=p*p*(3-2*p)
  pose(from+(n-from)*ease)
  if(!reduced.matches)window.scrollTo({top:startY+(origin+n*length()/2-startY)*ease,behavior:'instant'})
  if(p<1)requestAnimationFrame(travel)
  else{animating=false;if(!auto)stopTour();if(done)done()}
 }
 requestAnimationFrame(travel)
}
function tour(n){
 const id=task
 if(id!==task||!auto)return
 setTimeout(()=>{if(id!==task)return;go(n,2300,()=>{if(n===2)stopTour();else tour(n+1)})},n===1?1100:1900)
}
play.onclick=()=>{
 if(auto){stopTour();return}
 stopTour();auto=true;play.querySelector('span').textContent='Pause'
 play.querySelector('path').setAttribute('d','M3 2h4v12H3zM10 2h4v12h-4z')
 go(0,position>.1?850:350,()=>tour(1))
}
stops.forEach((button,i)=>button.onclick=()=>{stopTour();go(i,Math.max(380,Math.abs(position-i)*930))})
function interrupt(){if(auto||animating)stopTour()}
for(const event of ['wheel','touchmove','resize'])window.addEventListener(event,interrupt,{passive:true})
window.addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End','Escape',' '].includes(e.key))interrupt()})
document.addEventListener('click',e=>{if(e.target.closest('a'))interrupt()},true)
window.addEventListener('scroll',follow,{passive:true})
window.addEventListener('resize',follow)
reduced.addEventListener('change',()=>{stopTour();follow()})
pose(0);follow()
})()
