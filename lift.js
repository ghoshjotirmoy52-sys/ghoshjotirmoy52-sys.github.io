(()=>{
const T=THREE,el=$('#scene'),range=$('input'),renderer=new T.WebGLRenderer({alpha:true,antialias:true}),scene=new T.Scene(),camera=new T.PerspectiveCamera(35,1,.1,100),g=new T.Group()
scene.add(g,new T.HemisphereLight(0xffffff,0x8093a4,1.9))
for(let [x,y,z,c] of [[4,7,3,0xffeee3],[-3,4,-5,0xaddaff],[-5,1,3,0xff967c]]){let l=new T.DirectionalLight(c,2);l.position.set(x,y,z);scene.add(l)}
const steel=0xb2c0cd,red=0xd92512,dark=0x21262b
function part(x,y,z,w,h,d,c,round=false,parent=g){
let m=new T.Mesh(round?new T.CylinderGeometry(w,w,h,32).rotateX(Math.PI/2):new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:c,metalness:.35,roughness:.38}))
parent.add(m);m.position.set(x,y,z);return m}
let top=new T.Group();g.add(top)
part(0,0,0,3,.16,2,steel,false,top)
part(0,-1.65,0,3,.16,2,steel)
for(let z of [-.79,.79]){
for(let x of [-1.21,1.21]){part(x,-1.94,z,.215,.15,0,dark,true);part(x,-1.94,z,.133,.17,0,0xff642b,true);part(x,-1.94,z,.065,.2,0,steel,true)}
part(-1.4,.34,z,.075,.65,.075,red,false,top);part(0,-1.53,z,2.88,.12,.14,dark)}
part(-1.4,.66,0,.075,.075,1.65,red,false,top)
part(0,-1.44,0,2.7,.085,.085,dark)
let arms=[],pins=[]
for(let z of [-.72,.72])for(let i of [0,1]){
for(let s of [-1,1])arms.push([part(0,0,z+s*.074,2.55,.165,.13,red),i,s])
for(let s of [-1,0,1])pins.push([part(0,0,z,.087,.33,0,steel,true),i,s])
if(i)for(let s of [-1,1])pins.push([part(0,0,z,.087,.33,0,steel,true),2,s])}
g.rotation.y=-.62
renderer.setPixelRatio(Math.min(devicePixelRatio,2))
function resize(){camera.aspect=el.clientWidth/el.clientHeight;camera.position.set(0,3,9.1/Math.min(1,camera.aspect));camera.lookAt(0,0,0);camera.updateProjectionMatrix();renderer.setSize(el.clientWidth,el.clientHeight)}
resize();new ResizeObserver(resize).observe(el)
let auto=!matchMedia('(prefers-reduced-motion: reduce)').matches,phase=.46,visible=true,drag
function sync(){$('#play').textContent=auto?'Pause':'Play'}
$('#play').onclick=()=>{auto=!auto;sync()};range.oninput=()=>{auto=false;phase=Math.asin(range.value/50-1);sync()}
el.onpointerdown=e=>{drag=e.clientX;el.setPointerCapture(e.pointerId)}
el.onpointermove=e=>{if(drag!=null){g.rotation.y+=(e.clientX-drag)*.012;drag=e.clientX}}
el.onlostpointercapture=()=>drag=null
new IntersectionObserver(([entry])=>visible=entry.isIntersecting).observe(el)
let last=0
function draw(t){
requestAnimationFrame(draw);if(!visible)return
if(auto){phase+=Math.min(50,t-last)*.00084;range.value=50+50*Math.sin(phase)}last=t
let h=.42+1.39*(auto?(1+Math.sin(phase))/2:range.value/100),x=Math.sqrt(2.55**2-h*h)/2
top.position.y=-1.32+2*h
for(let [a,i,s] of arms){a.position.y=-1.43+(i+.5)*h;a.rotation.z=s*Math.asin(h/2.55)}
for(let [p,i,s] of pins){p.position.x=s*x;p.position.y=-1.43+(i+(s?0:.5))*h}
renderer.render(scene,camera)}
draw(0);el.replaceChildren(renderer.domElement);$('#controls').hidden=false;sync();$('#hint').textContent='Illustrative 3D model · Drag to rotate'
})()
