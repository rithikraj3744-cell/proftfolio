function createOrbitalStage(host){
 const T=window.THREE
 const canvas=document.createElement('canvas')
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'})
 if(!gl||!T)return null
 const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
 canvas.id='orbitalStage';canvas.setAttribute('aria-hidden','true')
 host.appendChild(canvas)
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.1,50)
 const tau=Math.PI*2,pi=Math.PI
 const mat=(color,shine=70,specular=0xffccd6)=>new T.MeshPhongMaterial({color,shininess:shine,specular})
 const glow=color=>new T.MeshBasicMaterial({color})
 const red=mat(0xb30929),dark=mat(0x26121d,42,0xf88295),silver=mat(0x8b7789,55,0xffffff)
 const neon=glow(0xff2548),ice=glow(0xffddd4)
 const add=(parent,geo,m)=>{const q=new T.Mesh(geo,m);parent.add(q);return q}
 const group=parent=>{const g=new T.Group;parent.add(g);return g}
 const rig=group(scene),core=group(rig),rim=group(rig),orbit=group(rig)
 function tube(parent,r,t,material,arc=tau,start=0){
  const q=add(parent,new T.TorusGeometry(r,t,10,Math.max(10,Math.ceil(120*arc/tau)),arc),material)
  q.rotation.z=start;return q
 }
 function arc(parent,r,width,height,start,angle,m){
  const s=new T.Shape
  s.absarc(0,0,r,0,angle,false);s.absarc(0,0,r-width,angle,0,true);s.closePath()
  const q=add(parent,new T.ExtrudeGeometry(s,{depth:height,bevelThickness:.009,bevelSize:.009,bevelSegments:2,curveSegments:14}),m)
  q.position.z=-height*.5;q.rotation.z=start
 }
 core.position.z=-.52;rim.position.z=-.61
 tube(core,1.052,.023,red);tube(core,1.08,.008,ice);tube(core,.952,.009,neon)
 for(let i=0;i<12;i++){
  const a=tau*i/12
  arc(core,1.045,.078,.098,a,tau/12-.057,i%3===2?dark:red)
  tube(core,1.023,.006,i%3===2?ice:neon,.31,a+.037).position.z=.061
 }
 const ticks=new T.InstancedMesh(new T.BoxGeometry(1,1,1),neon,144),m=new T.Object3D()
 for(let i=0;i<144;i++){
  let a=tau*i/144;m.position.set(1.135*Math.cos(a),1.135*Math.sin(a),0);m.rotation.z=a
  m.scale.set(i%6?.038:.088,i%6?.005:.012,.02);m.updateMatrix();ticks.setMatrixAt(i,m.matrix)
 }
 rim.add(ticks)
 for(let j=0;j<3;j++){
  arc(rim,1.235,.032,.032,j*tau/3,1.42,silver)
  tube(rim,1.27,.005,neon,1.65,j*tau/3)
 }
 const lane=group(orbit)
 tube(lane,1.105,.006,red);tube(lane,1.135,.003,neon)
 const sun=document.createElement('canvas');sun.width=sun.height=128
 const ctx=sun.getContext('2d'),grad=ctx.createRadialGradient(64,64,0,64,64,64)
 grad.addColorStop(0,'#fff7da');grad.addColorStop(.09,'#ffb4a3');grad.addColorStop(.2,'#ff153a99');grad.addColorStop(1,'#ec001000')
 ctx.fillStyle=grad;ctx.fillRect(0,0,128,128)
 const flare=new T.SpriteMaterial({map:new T.CanvasTexture(sun),blending:T.AdditiveBlending,depthWrite:false})
 const gems=[]
 for(let j=0;j<4;j++){
  const a=j*tau/4
  const holder=group(lane)
  holder.position.set(1.105*Math.cos(a),1.105*Math.sin(a),0)
  const gem=add(holder,new T.OctahedronGeometry(j%2?.064:.102),red)
  gem.add(new T.LineSegments(new T.EdgesGeometry(gem.geometry),new T.LineBasicMaterial({color:0xff8f96})))
  gems.push(gem)
  tube(lane,1.105,.008,ice,.26,a+.076)
  const spark=new T.Sprite(flare);spark.scale.setScalar(.4);spark.position.set(1.105*Math.cos(a+.33),1.105*Math.sin(a+.33),0);lane.add(spark)
 }
 const dust=new T.BufferGeometry(),coords=[]
 for(let i=0;i<800;i++)coords.push(Math.sin(i*47)*2.6,Math.cos(i*43)*2.6,-2+Math.sin(i*1.03)*1.9)
 dust.setAttribute('position',new T.Float32BufferAttribute(coords,3))
 const stars=new T.Points(dust,new T.PointsMaterial({color:0xff9aa9,size:.008,transparent:true,opacity:.72}));scene.add(stars)
 scene.add(new T.HemisphereLight(0xffd5d5,0x610225,1.45))
 for(const [u,v,w,c,p] of [[3,4,2,0xffe3de,2.1],[-4,1,1,0xff2655,2.8],[0,-4,0,0xff9585,1.3]]){
  const l=new T.DirectionalLight(c,p);l.position.set(u,v,w);scene.add(l)
 }
 const light=new T.PointLight(0xff5c76,5,5);scene.add(light)
 const photo=new T.TextureLoader().load('/rithikraj.png',()=>{ready=true;host.dispatchEvent(new Event('orbit-ready'))})
 photo.colorSpace=T.SRGBColorSpace
 const person=add(scene,new T.PlaneGeometry(2.26,2.26),new T.MeshBasicMaterial({map:photo,transparent:true,alphaTest:.05}))
 let ready=false,lost=false,width=0,height=0
 canvas.addEventListener('webglcontextlost',()=>{lost=true;host.classList.remove('rendered')})
 return (w,h,t,x,y,angle,scroll)=>{
  if(!ready||lost||!w||!h)return false
  if(width!==w||height!==h){
   width=w;height=h;renderer.setPixelRatio(Math.min(devicePixelRatio,1.45,1400/Math.max(w,h)))
   renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()
  }
  const sway=Math.sin(t*1.28),tilt=Math.cos(t*.85)
  const z=Math.max(4.67,4.48/cam.aspect)
  cam.position.set(.35*sway+x*.44,.18*tilt-y*.21,z-.23*Math.sin(t*1.18)-.35*scroll)
  cam.lookAt(0,-.06+.24*scroll,0)
  rig.rotation.z=.22*Math.sin(angle)
  core.rotation.set(.32*Math.sin(t*.91)+.12*y,.48*tilt+.19*x,t*.54+angle)
  rim.rotation.set(-.35*tilt,.28*sway,-t*.35-angle)
  orbit.rotation.set(-1.13+.16*tilt,.25*sway,.28+.21*tilt,'ZXY')
  orbit.position.y=-.115
  lane.rotation.z=-t*1.17+angle
  for(const g of gems)g.rotation.set(t*2.3,t*1.6,t*.54)
  stars.rotation.z=t*.09;light.position.set(1.44*tilt,1.32*sway,.69)
  person.position.set(.047*sway,-.164+.068*Math.sin(t*1.47),.06+.16*tilt)
  person.rotation.y=.15*sway+.15*x
  renderer.render(scene,cam)
  host.classList.add('rendered')
  return true
 }
}

