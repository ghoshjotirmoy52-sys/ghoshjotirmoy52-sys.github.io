const pathPage=location.pathname.endsWith('projects.html')
function gear(x,y,r,reverse){
let points=[]
for(let i=0;i<72;i++){let t=i*Math.PI/36,d=r*([1,2].includes(i%4)?1:.88);points.push(d*Math.cos(t)+','+d*Math.sin(t))}
return '<g transform="translate('+x+' '+y+')"><g class="wheel '+(reverse?'reverse':'')+'"><polygon points="'+points.join(' ')+'"/><circle r="'+r*.74+'"/><circle r="'+r*.23+'"/>'+Array.from({length:6},(_,i)=>'<circle cx="'+r*.51+'" r="'+r*.13+'" transform="rotate('+60*i+')"/>').join('')+'</g></g>'
}
function machine(i){
return '<svg class="mechanics" viewBox="0 0 520 420" aria-hidden="true">'+(i%2?'<path d="M70 55H450M70 73H450M70 170H450M70 188H450"/>'+[125,260,395].map((x,k)=>'<g transform="translate('+x+' 0)"><rect x="-50" y="80" width="100" height="125"/><g><animateTransform attributeName="transform" type="translate" values="0 0;0 73;0 0" begin="-'+k+'s" dur="3s" repeatCount="indefinite"/><rect x="-43" y="85" width="86" height="40"/><path d="M-43 95H43M-43 103H43M-7 125V265H7V125"/><circle cy="282" r="17"/></g></g>').join(''):gear(145,156,128,false)+gear(350,280,128,true))+'</svg>'
}
document.querySelectorAll('main,section,.station').forEach((n,i)=>n.insertAdjacentHTML('afterbegin',machine(i)))
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('seen')}))
document.querySelectorAll('section,.station,.split,.campus').forEach(n=>{n.classList.add('reveal');io.observe(n)})
document.addEventListener('click',e=>{
let a=e.target.closest('a')
if(a&&!['#education','#projects','#jack'].includes(a.hash)&&a.getAttribute('href').startsWith('#')&&document.querySelector(a.hash))document.querySelector(a.hash).animate([{opacity:.45,transform:'translateY(15px)'},{opacity:1,transform:'none'}],{duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:520})
})

