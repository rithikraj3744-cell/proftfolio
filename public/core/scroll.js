;(()=>{
const root=$('#originals'),panel=$('.corePin'),stage=$('#stageCore'),nav=$('#coreNav'),stillPic=stage.querySelector('img')
const filmstrip=Array.from({length:65},(_,i)=>'/core/'+i+'.webp')
let frameIndex=-1
let active=-1,progress=0,sceneDraw,raf=0,t=0,prev=0,visible=false,started=false,drag=0,px=0
const clamp=v=>Math.min(1,Math.max(0,v))
const smooth=v=>{v=clamp(v);return v*v*(3-2*v)}
const linkTo=i=>{
 const top=root.getBoundingClientRect().top+scrollY
 window.scrollTo({top:top+(root.offsetHeight-panel.offsetHeight)*((i+.38)/4),behavior:document.body.classList.contains('still')?'instant':'smooth'})
}
window.selectCore=d=>linkTo(Math.max(0,Math.min(3,active+d)))
projects.forEach(([name],i)=>{
 const btn=document.createElement('button')
 btn.textContent=pad(i+1)+'  /  '+name
 btn.dataset.num=pad(i+1);btn.ariaLabel='Explore '+name;btn.onclick=()=>linkTo(i)
 nav.append(btn)
})
$('#coreClip').onclick=()=>openProject(active)
function updateText(i){
 active=i
 const [name,repo,web,type,stack,desc]=projects[i]
 $('#coreNumber').textContent=pad(i+1);$('#coreType').textContent=type
 $('#coreTitle').textContent=name;$('#coreDesc').textContent=desc
 $('#coreTags').replaceChildren(...stack.split(',').map(x=>{let tag=document.createElement('span');tag.textContent=x;return tag}))
 $('#coreGit').href=gh+repo;$('#coreLive').href='https://'+web+'.vercel.app/'
 Array.from(nav.children).forEach((b,k)=>b.setAttribute('aria-current',String(k===i)))
 if(!document.body.classList.contains('still')&&visible)$('.coreInfo').animate([{opacity:.22,transform:'translateY(15px)'},{opacity:1,transform:'none'}],{duration:370,easing:'ease-out'})
}
async function makeStage(){
 const T=window.THREE,canvas=document.createElement('canvas')
 const context=canvas.getContext('webgl2',{alpha:true,antialias:true})
 if(!context||!T)return null
 const render=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true})
 const response=await fetch('/core/stack.glb')
 if(!response.ok)throw Error('Model unavailable')
 const glb=await response.arrayBuffer(),view=new DataView(glb)
 const len=view.getUint32(12,true),data=JSON.parse(new TextDecoder().decode(new Uint8Array(glb,20,len))),offset=28+len
 const read=n=>{
  let a=data.accessors[n],v=data.bufferViews[a.bufferView],kind=a.componentType===5123?Uint16Array:Float32Array
  return new kind(glb,offset+(v.byteOffset||0)+(a.byteOffset||0),a.count*(a.type==='VEC3'?3:1))
 }
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(34,1,.1,50),rig=new T.Group()
 scene.add(rig)
 const layers=[0,1,2,3].map(()=>{const g=new T.Group();rig.add(g);return g})
 const phong=(color,specular,shininess)=>new T.MeshPhongMaterial({color,specular,shininess})
 const paint={Laser:new T.MeshBasicMaterial({color:0xff2846}),Garnet:phong(0xce1035,0xffadb2,60),Platinum:phong(0xb5adc2,0xfff8f4,50),Titanium:phong(0x4e4c60,0xc9c9df,38),Obsidian:phong(0x161122,0x785265,60),Pearl:new T.MeshBasicMaterial({color:0xfff6e8})}
 const batches={}
 for(const node of data.nodes){
  if(node.mesh==null)continue
  const layer=Number(node.name[5])
  const prim=data.meshes[node.mesh].primitives[0],name=data.materials[prim.material].name
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(read(prim.attributes.POSITION),3))
  geo.setAttribute('normal',new T.BufferAttribute(read(prim.attributes.NORMAL),3))
  if(node.rotation)geo.applyQuaternion(new T.Quaternion().fromArray(node.rotation))
  geo.translate(...node.translation)
  const b=batches[layer+name]??={layer,name,verts:[],normals:[],index:[]}
  const start=b.verts.length/3
  for(const v of read(prim.indices))b.index.push(start+v)
  for(const v of geo.attributes.position.array)b.verts.push(v)
  for(const n of geo.attributes.normal.array)b.normals.push(n)
 }
 for(const b of Object.values(batches)){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(b.verts,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.normals,3))
  g.setIndex(b.index);layers[b.layer].add(new T.Mesh(g,paint[b.name]))
 }
 scene.add(new T.HemisphereLight(0xffefef,0x772336,1.38))
 for(const [x,y,z,col,p] of [[-4,6,2,0xffe8dd,2.1],[4,2,3,0x949efb,1.7],[-3,2,-5,0xff1634,3.3]]){
  const light=new T.DirectionalLight(col,p);light.position.set(x,y,z);scene.add(light)
 }
 const glow=new T.PointLight(0xff2440,3,6);scene.add(glow)
 const particles=new T.BufferGeometry(),pts=[]
 for(let i=0;i<460;i++){let r=1.88+.75*Math.sin(i*3.1)**2;pts.push(r*Math.sin(i),Math.sin(i*673)*1.67,r*Math.cos(i))}
 particles.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 const dust=new T.Points(particles,new T.PointsMaterial({color:0xff6674,size:.012,opacity:.62,transparent:true}));scene.add(dust)
 const rings=new T.Group();scene.add(rings)
 for(let i=0;i<3;i++){
  const ring=new T.Mesh(new T.TorusGeometry(1.64+i*.16,.004,5,114,Math.PI*(i===1?1.5:2)),new T.MeshBasicMaterial({color:0xff405b,transparent:true,opacity:i===1?.64:.21}))
  ring.rotation.x=Math.PI*.5;rings.add(ring)
 }
 stage.append(canvas)
 canvas.addEventListener('webglcontextlost',()=>{canvas.remove();stillPic.hidden=false;sceneDraw=null})
 let w=0,h=0
 return (p,time)=>{
  if(w!==stage.clientWidth||h!==stage.clientHeight){
   w=stage.clientWidth;h=stage.clientHeight
   if(!w||!h)return
   render.setPixelRatio(Math.min(1.65,devicePixelRatio,1300/Math.max(w,h)));render.setSize(w,h,false)
   cam.aspect=w/h;cam.updateProjectionMatrix()
  }
  const spread=smooth(p*3.1)*(1-smooth((p-.81)/.19)),twist=Math.sin(p*Math.PI)
  const pitch=.82-.46*spread+.05*Math.sin(time*.65)
  const distance=(5.72+1.26*spread)/Math.min(1,w/h)
  cam.position.set(0,Math.sin(pitch)*distance,Math.cos(pitch)*distance)
  cam.lookAt(0,0,0)
  rig.rotation.y=-.56+p*2*Math.PI+.17*Math.sin(time*.55)+drag
  rig.position.y=.055*Math.sin(time*1.15)
  for(let i=0;i<4;i++){
   const g=layers[i]
   g.position.y=(i-1.5)*spread*.48
   g.rotation.y=(i-1.5)*.29*twist
   g.position.x=(i-1.5)*.14*twist
  }
  glow.position.set(1.8*Math.cos(time),1.5,1.8*Math.sin(time))
  dust.rotation.y=time*.09+p;rings.rotation.y=time*.42+p*4;rings.position.y=-.33-spread*.55
  render.render(scene,cam);stillPic.hidden=true
 }
}
stage.style.touchAction='pan-y';stage.style.cursor='grab'
stage.onpointerdown=e=>{px=e.clientX;stage.setPointerCapture(e.pointerId)}
stage.onpointermove=e=>{if(stage.hasPointerCapture(e.pointerId)){drag+=(e.clientX-px)*.012;px=e.clientX;run()}}
function step(ms){
 raf=0
 if(!visible||document.hidden||modal.open)return
 const paused=document.body.classList.contains('still')
 if(!paused)raf=requestAnimationFrame(step)
 if(ms-prev<29&&!paused)return
 t+=paused?0:Math.min(.06,(ms-prev)/1000);prev=ms
 if(sceneDraw)sceneDraw(progress,t)
 else {
  const k=Math.round(progress*(filmstrip.length-1))
  if(!loading&&k!==frameIndex){stillPic.src=filmstrip[k];frameIndex=k}
  stillPic.style.transform='perspective(900px) rotateY('+(Math.sin(drag)*22)+'deg) translateY('+Math.sin(t)*8+'px) scale('+(1+Math.sin(progress*3.14)*.1)+')'
 }
}
function run(){if(!raf)raf=requestAnimationFrame(step)}
let loading=true
function prepareStage(){
 if(started)return
 started=true
 makeStage().then(draw=>{sceneDraw=draw}).catch(e=>console.warn('Model fallback',e)).finally(()=>{loading=false;run()})
}
const warm=new IntersectionObserver(entries=>{
 if(entries.some(e=>e.isIntersecting)){warm.disconnect();prepareStage()}
},{rootMargin:'350px'})
warm.observe(root)
function sync(){
 const r=root.getBoundingClientRect(),height=panel.offsetHeight
 visible=r.height>0&&r.bottom>0&&r.top<innerHeight
 if(!visible)return
 progress=clamp(-r.top/Math.max(1,r.height-height))
 const i=Math.min(3,Math.floor(progress*4))
 if(active!==i)updateText(i)
 Array.from(nav.children).forEach((b,k)=>b.style.setProperty('--pct',100*clamp(progress*4-k)+'%'))
 prepareStage()
 run()
}
new ResizeObserver(sync).observe(panel)
addEventListener('scroll',sync,{passive:true})
addEventListener('resize',sync);document.addEventListener('visibilitychange',sync)
modal.addEventListener('close',sync)
$('#motion').addEventListener('click',sync)
const homeLink=$('nav [data-go="top"]')
if(homeLink)homeLink.after($('nav [data-go="originals"]'))
updateText(0);sync()
})()
