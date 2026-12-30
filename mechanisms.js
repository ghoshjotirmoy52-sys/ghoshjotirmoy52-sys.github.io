// Illustrations for the gallery. All dimensions are for visualization only.
const narrowMotion=matchMedia('(prefers-reduced-motion: reduce)')
let drawingNumber=0
function diagram(type){
 const prefix='drawing'+(++drawingNumber)
 const steel='url(#'+prefix+'steel)',red='url(#'+prefix+'red)',black='url(#'+prefix+'black)'
 let content=''
 if(type==='lift'){
  content=`<g transform="translate(0,-2)">
  <ellipse cx="220" cy="280" rx="155" ry="8" fill="#000" opacity=".45"/>
  ${[107,324].map(x=>`<g transform="translate(${x} 266)"><circle r="15" fill="#0b0d0f" stroke="#5c646b"/><circle r="11" fill="#dd6327"/><circle r="6" fill="${steel}"/><path d="M-6 -18h12v17l-5 6h-7z" fill="${steel}"/><circle r="2.8" fill="#222"/></g>`).join('')}
  <path d="M75 240l35-19h255l-32 19z" fill="#576778"/>
  <rect x="70" y="239" width="271" height="16" rx="2" fill="${steel}"/><path d="M341 239l28-18v16l-28 18z" fill="#506071"/>
  <path d="M86 246h242" stroke="#3b4652" stroke-width="4"/>
  <rect x="134" y="221" width="148" height="7" rx="3" fill="${steel}"/>
  <path d="M141 224h140" stroke="#202632" stroke-dasharray="2 4" stroke-width="6"/>
  <g data-bars></g>
  <g data-platform>
  <path d="M65 -12l36-18h272l-31 18z" fill="#b8c7d4" stroke="#e1efff"/>
  <path d="M343 -12l31-18v15L343 3z" fill="#596b79"/>
  <rect x="65" y="-12" width="278" height="16" rx="2" fill="${steel}"/>
  <path d="M74 -14v-22q0-6 4-8l19-10q6-3 6 3v21" fill="none" stroke="#ee4521" stroke-width="5"/>
  <path d="M288 -8h38m-38 4h38" stroke="#292f35" stroke-width="2"/>
  </g></g>`
 }else{
 content=`<ellipse cx="260" cy="276" rx="114" ry="6" fill="#000" opacity=".6"/>
 <g stroke="#111820" stroke-width="2.2" stroke-linejoin="round">
 <g data-stick><rect x="234" y="70" width="182" height="13" rx="4" fill="${steel}"/><path d="M243 73h165" stroke="#fff" opacity=".55"/></g>
 <path d="M90 66L38 77l52 10" fill="${steel}"/>
 <path d="M97 55H72l-7 13v20l7 8h25" fill="${black}"/>
 <path d="M204 101q17 9 5 33l-11 57q-3 15 6 12l28-46 8-48z" fill="${red}" data-trigger/>
 <path d="M95 41h162l22 19v34l-18 16 51 113-64 2-28-87q-6-20-31-24l-88-1-17-12V53z" fill="${steel}"/>
 <path d="M235 142l31-12 43 92-59 2z" fill="${black}"/>
 <path d="M234 149l32-12m-26 25l32-12m-26 25l32-12m-26 25l32-12m-26 25l32-12" stroke="#66717a" stroke-width="4"/>
 <path d="M104 45h68v63h-68l-15-10V56z" fill="${black}"/>
 <path d="M102 58v38m9-38v38m9-38v38m9-38v38" stroke="#858e99" stroke-width="4"/>
 <path d="M161 58h80l17 15v21h-97z" fill="#191e25"/>
 <rect x="170" y="69" width="84" height="14" rx="4" fill="#cddee6" opacity=".7"/>
 <path d="M249 76H57" stroke="#ff722d" stroke-width="4" stroke-dasharray="7 6" data-flow/>
 <path d="M207 220h120l12 17H195z" fill="${steel}"/>
 <rect x="184" y="234" width="161" height="38" rx="10" fill="${black}"/>
 <path d="M194 242h141" stroke="#eb5a26" stroke-width="5"/>
 <rect x="198" y="253" width="34" height="11" rx="3" fill="#697783"/>
 <g fill="#18232f"><circle cx="185" cy="51" r="3"/><circle cx="265" cy="95" r="3"/><circle cx="185" cy="101" r="3"/></g>
 </g><path d="M39 77q-5 3-5 9v19" fill="none" stroke-linecap="round" stroke="#ffc060" stroke-width="5" data-glue/>`
 }
 return `<svg aria-hidden="true" class="diagram" data-kind="${type}" viewBox="0 0 440 300"><defs>${[['steel','#f0f5fa','#8b9aa9','#536271'],['black','#606873','#242931','#090d12'],['red','#ff8c4b','#df321c','#771f12']].map(([name,a,b,c])=>`<linearGradient id="${prefix+name}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".28" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`).join('')}</defs>${content}</svg>`
}
function wireDiagram(svg){
 const pick=s=>svg.querySelector('[data-'+s+']')
 if(svg.dataset.kind==='gun'){
  let trigger=pick('trigger'),stick=pick('stick'),flow=pick('flow'),glue=pick('glue')
  return f=>{
   trigger.setAttribute('transform','rotate('+(-13*f)+' 220 112)')
   stick.setAttribute('transform','translate('+(-28*f)+' 0)')
   flow.setAttribute('stroke-dashoffset',39*f)
   glue.setAttribute('stroke-dasharray',(f*33)+' 60')
  }
 }
 let bars=pick('bars'),platform=pick('platform')
 bars.innerHTML=Array.from({length:2},(_,z)=>`<g transform="translate(${z?0:25} ${z?0:-14})" opacity="${z?1:.57}">${Array.from({length:4},()=>`<g class="arm"><path stroke="#651607" stroke-width="17" stroke-linecap="round"/><path stroke="${z?'#ec391f':'#922216'}" stroke-width="13" stroke-linecap="round"/><path stroke="${z?'#ff733e':'#a33721'}" stroke-width="3"/><circle r="5" stroke="#343d46" fill="#bfced6"/><circle r="5" stroke="#343d46" fill="#bfced6"/><circle r="6" stroke="#343d46" fill="#e3e6e8"/></g>`).join('')}</g>`).join('')
 const arms=[...bars.querySelectorAll('.arm')].map(g=>[...g.children])
 return f=>{
  let height=36+55*f,x=Math.sqrt(146*146-height*height)/2
  platform.setAttribute('transform','translate(0 '+(239-height*2)+')')
  arms.forEach((parts,i)=>{
   let k=i%2===0?x:-x,y=239-(i%4>=2?height:0)
   for(let j=0;j<3;j++){
    parts[j].setAttribute('d','M'+(204-k)+' '+y+'l'+(k*2)+' '+(-height))
    parts[3+j].setAttribute('cx',[204-k,204+k,204][j]);parts[3+j].setAttribute('cy',[y,y-height,y-height*.5][j])
   }
  })
 }
}
const drawings=new Map()
const drawObserver=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting)drawings.set(e.target,e.target.renderFrame)
 else drawings.delete(e.target)
}))
function animateDiagram(svg){
 svg.renderFrame=wireDiagram(svg);svg.renderFrame(.74);drawObserver.observe(svg)
}
let lastTick=0
function tick(t){
 requestAnimationFrame(tick)
 if(t-lastTick<32)return
 lastTick=t
 for(let [svg,update] of drawings){
  if(!svg.isConnected){drawObserver.unobserve(svg);drawings.delete(svg);continue}
  const inPopup=svg.closest('dialog'),state=svg.manual
  if(state!=null||(!inPopup&&document.querySelector('dialog[open]'))||(narrowMotion.matches&&!svg.optIn))continue
  update(.5-.49*Math.cos(t*(svg.dataset.kind==='lift'?.00135:.00235)))
 }
}
requestAnimationFrame(tick)


