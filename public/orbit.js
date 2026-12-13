(()=>{
// The intro owns normal launches. Deep links are handled by index.html.
const motionRate=.45
const box=$('#keyart'),back=$('#space').getContext('2d'),face=$('#front').getContext('2d')
const tau=Math.PI*2,cos=Math.cos,sin=Math.sin
let W,H,R,dy=0,x=0,y=0,tx=0,ty=0,t=0,drag=null,angle=0,target=0,frame=0,last=0
let paused=false,stage=null
try{stage=createOrbitalStage(box)}catch(e){console.warn(e)}
const stars=Array.from({length:280},(_,i)=>[sin(i*937)*1.65,cos(i*55.5)*1.55,sin(i*3.74),i%7])
function rotate([a,b,c],pitch,yaw,roll){
 let h=b*cos(pitch)-c*sin(pitch),z=b*sin(pitch)+c*cos(pitch),w=a*cos(yaw)+z*sin(yaw)
 return [w*cos(roll)-h*sin(roll),w*sin(roll)+h*cos(roll),z*cos(yaw)-a*sin(yaw)]
}
function project([a,b,c]){
 let f=5/(5-c)
 return [W*.5+(a*f+.038*x)*R,H*(W<500?.48:.475)+(b*f+.025*y)*R+dy,f]
}
function path(ctx,pts,fill,line,width=1){
 ctx.beginPath()
 for(let i=0;i<pts.length;i++){const p=pts[i];if(!i)ctx.moveTo(p[0],p[1]);else ctx.lineTo(p[0],p[1])}
 if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
 if(line){ctx.strokeStyle=line;ctx.lineWidth=width;ctx.stroke()}
}
function light(ctx,p,r,c){
 const g=ctx.createRadialGradient(p[0],p[1],0,p[0],p[1],r)
 g.addColorStop(0,c);g.addColorStop(.23,'#ff173984');g.addColorStop(1,'#ee002300')
 ctx.fillStyle=g;ctx.fillRect(p[0]-r,p[1]-r,2*r,2*r)
}
const corners=Array.from({length:8},(_,k)=>[k&1?1:-1,k&2?1:-1,k&4?1:-1])
function crystal(ctx,center,r,a){
 const vertices=corners.map(q=>rotate(q,a,.7+a*.61,.6+a*.5).map((v,i)=>v*r+center[i]))
 const panels=[[0,2,3,1],[4,5,7,6],[2,6,7,3],[0,1,5,4],[0,4,6,2],[1,3,7,5]].map(f=>f.map(i=>vertices[i]))
 const depth=f=>f.reduce((s,p)=>s+p[2],0)
 panels.sort((a,b)=>depth(a)-depth(b))
 light(ctx,project(center),r*R*3.2,'#ff0027a0')
 for(const f of panels.slice(3)){
 const pts=f.map(project),g=ctx.createLinearGradient(...pts[0].slice(0,2),...pts[2].slice(0,2))
 g.addColorStop(0,'#ff879b');g.addColorStop(.1,'#fc254c');g.addColorStop(.55,'#ab0026be');g.addColorStop(1,'#330113')
 path(ctx,pts,g,'#ffabb888',.9)
 }
}
function draw(){
 if(!R)return
 if(stage)try{if(stage(W,H,t,x,y,angle,Math.min(1,scrollY/H)))return}catch(e){stage=null;box.classList.remove("rendered");console.warn(e)}
 back.clearRect(0,0,W,H);face.clearRect(0,0,W,H)
 for(const [a,b,c,i] of stars){
 const p=project(rotate([a,b,c],y*.055,t*.022+x*.08,0))
 back.fillStyle='rgba(255,155,167,'+(.31+.24*sin(i*4+a*23+t))+')'
 const size=p[2]*(i===1?2.1:.95)
 back.fillRect(p[0],p[1],size,size)
 }
 for(let k=0;k<4;k++){
 const flat=k===3
 const pitch=[.23,.24,-.42,1.21][k]+.09*cos(t*.44+k)+y*.18
 const yaw=[.27,.27,.34,.02][k]+.14*sin(t*.31+k)+x*.23+angle*.25
 const roll=[-.22,-.22,.5,-.34][k]+.29*sin(t*.91)+angle*.36
 const radius=[.99,1.065,1.165,1.19][k]
 const point=(a,r=radius)=>rotate([r*cos(a),r*sin(a),0],pitch,yaw,roll)
 const phase=t*[.62,.62,-.39,1.17][k]+angle+k*1.7
 const seg=flat?168:192
 for(let j=0;j<seg;j++){
 const a=tau*j/seg+phase,b=a+tau/seg+.001
 const u=point(a),v=point(b),p=project(u),q=project(v)
 const ctx=flat&&u[2]>.02?face:back
 if(k===0){
 const br=.5+.5*sin(a*3-t*.48)
 const thick=.042+.013*sin(a*2)
 path(ctx,[p,q,project(point(b,radius-thick)),project(point(a,radius-thick))],'rgb('+Math.round(82+br*147)+',8,'+Math.round(25+br*37)+')')
 path(ctx,[p,q],null,'#ff8393',1.25)
 if(j%48<28)path(ctx,[project(point(a,.93)),project(point(b,.93))],null,'#ff2947',2)
 }else if(k===1){
 path(ctx,[p,project(point(a,radius+(j%8===0?.046:.014)))],null,j%8===0?'#ffb0b8':'#ff3f60b0',j%8===0?1.7:.85)
 }else{
 const bright=j%84<22
 path(ctx,[p,q],null,bright?'#ff163535':'#ed224017',flat?7:3)
 path(ctx,[p,q],null,bright?'#ff8d9a':flat?'#fa1a448f':'#ff536458',bright?1.9:.95)
 }
 if((k===0&&j%64===0)||(flat&&j%84===0)){
 light(ctx,p,.14*R,'#fff6d9');ctx.fillStyle='#fff9ec';ctx.beginPath();ctx.arc(p[0],p[1],2.5*p[2],0,tau);ctx.fill()
 }
 }
 }
 for(let i=0;i<5;i++){
 const a=[3.65,5.55,2.55,.48,1.18][i]+.32*sin(t*1.15+i*3)+angle+t*.42
 const pos=rotate([1.14*cos(a),1.05*sin(a),.3*cos(a+t*.4)],y*.11,x*.12,0)
 crystal(pos[2]>0?face:back,pos,[.047,.067,.075,.046,.024][i],i+t*.55+x)
 }
}
function resizeScene(){
 W=box.clientWidth;H=box.clientHeight;R=Math.min(W*.371,H*.345)
 const d=Math.min(1.65,devicePixelRatio)
 for(const ctx of [back,face]){
 ctx.canvas.width=W*d;ctx.canvas.height=H*d;ctx.setTransform(d,0,0,d,0,0)
 }
 draw()
}
function tick(ms){
 frame=0
 if(paused||document.hidden||$('#site').hidden||modal.open||scrollY>box.offsetHeight+80)return
 frame=requestAnimationFrame(tick)
 if(ms-last<1000/40)return
 t+=motionRate*Math.min(.12,(ms-last)*.001);last=ms
 x+=(tx-x)*.055;y+=(ty-y)*.055;angle+=(target+scrollY/Math.max(H,1)*.55-angle)*.065;dy=Math.min(scrollY,H)*.09
 $('.lead').style.setProperty('--turn',(-x*5)+'deg')
 draw()
}
function run(){if(!frame)frame=requestAnimationFrame(tick)}
function toggle(){
 document.body.classList.toggle('still',paused)
 const b=$('#motion');b.textContent=paused?'â–¶':'â…¡';b.title=paused?'Play 3D animation':'Pause 3D animation';b.setAttribute('aria-label',b.title)
 if(!paused)run()
}
$('#motion').onclick=()=>{paused=!paused;toggle()}
let selected
function resetCard(){if(selected){for(const k of ['--ax','--ay','--depth'])selected.style.removeProperty(k);selected=null}}
addEventListener('pointermove',e=>{
 if(paused)return
 tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1
 if(drag!==null){target+=(e.clientX-drag)*.009;drag=e.clientX}
 const card=e.target.closest?.('.tile,.rankcard,.film,.poster,.skill,.episode,.person')
 if(card!==selected)resetCard()
 if(card&&e.pointerType==='mouse'){
 selected=card;const bounds=card.getBoundingClientRect()
 card.style.setProperty('--ax',(0.5-(e.clientY-bounds.top)/bounds.height)*13+'deg')
 card.style.setProperty('--ay',((e.clientX-bounds.left)/bounds.width-.5)*17+'deg')
 card.style.setProperty('--depth','18px')
 }
})
box.addEventListener('pointerdown',e=>{drag=e.clientX;box.setPointerCapture(e.pointerId)})
box.onlostpointercapture=()=>drag=null
document.addEventListener('visibilitychange',run)
addEventListener('scroll',run,{passive:true});modal.addEventListener('close',run)
new ResizeObserver(()=>{resizeScene();run()}).observe(box)
new MutationObserver(()=>{if(!$('#site').hidden){resizeScene();run()}}).observe($('#site'),{attributes:true,attributeFilter:['hidden']})
const trace=document.createElement('div')
trace.id='pageTrace';trace.setAttribute('aria-hidden','true');$('#site').append(trace)
const portrait=$('#keyart .mainPhoto'),lead=$('.lead')
const layers=all('main>section:not(#top):not(#originals)>h2,main>section>.row,.aboutgrid,#chapters,.skills,.dashboard,.storygrid,.laurel,#credentials,#seasons,.cards,#contact h3,#contact .social,#picks .slider')
const films=all('.film')
const clamp=n=>Math.max(0,Math.min(1,n))
let pending=0
function scrollScene(){
 pending=0
 if($('#site').hidden)return
 const height=innerHeight,width=innerWidth,sy=Math.max(0,scrollY)
 trace.style.scale=clamp(sy/Math.max(1,document.documentElement.scrollHeight-height))+' 1'
 if(paused)return
 const visible=layers.map(el=>[el,el.getBoundingClientRect()])
 const positions=films.map(el=>[el,el.getBoundingClientRect()])
 portrait.style.setProperty('--lift',Math.min(sy,height)*.18+'px')
 lead.style.setProperty('--leadShift',-Math.min(sy,height)*.065+'px')
 for(const [el,b] of visible){
 if(b.bottom<-120||b.top>height+130)continue
 const top=b.top-(parseFloat(el.style.getPropertyValue('--rise'))||0)
 const enter=clamp((top-height*.65)/(height*.35))
 const n=enter*enter
 el.style.setProperty('--rise',n*Math.min(76,height*.09)+'px')
 el.style.setProperty('--zoom',1-n*.055)
 el.style.setProperty('--alpha',1-n*.72)
 el.style.setProperty('--tilt',n*11+'deg')
 }
 for(const [el,b] of positions){
 if(b.bottom<0||b.top>height)continue
 const f=Math.max(-1,Math.min(1,(b.left+b.width/2-width/2)/(width*.62)))
 el.style.setProperty('--side',-f*24+'deg')
 el.style.setProperty('--size',1-Math.abs(f)*.08)
 }
}
function requestScene(){if(!pending)pending=requestAnimationFrame(scrollScene)}
for(const el of layers)el.classList.add('depthLayer')
addEventListener('scroll',requestScene,{passive:true})
addEventListener('resize',requestScene)
row.addEventListener('scroll',requestScene,{passive:true})
$('#motion').addEventListener('click',requestScene)
new ResizeObserver(requestScene).observe($('main'))
box.addEventListener('orbit-ready',()=>{resizeScene();run()})
resizeScene();toggle();requestScene()
})()
