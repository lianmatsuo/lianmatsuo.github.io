const clock = new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',hour:'2-digit',minute:'2-digit'})
function tick(){ document.querySelector('time').textContent=clock.format(new Date()) }
tick()
setInterval(tick,15000)

for(const trigger of document.querySelectorAll('[data-open]')){
  const dialog=document.getElementById(trigger.dataset.open)
  const close=document.createElement('button')
  close.textContent='×'
  close.setAttribute('aria-label','Close')
  dialog.prepend(close)
  close.onclick=()=>dialog.close()
  trigger.onclick=()=>dialog.showModal()
  dialog.onclick=event=>{
    const box=dialog.getBoundingClientRect()
    if(event.clientX<box.left || event.clientX>box.right || event.clientY<box.top || event.clientY>box.bottom) dialog.close()
  }
}

const {sin,cos,PI}=Math
const knot=document.querySelector('#knot')
const ctx=knot.getContext('2d')
const points=[]
for(let i=0;i<420;i++){
  const t=i*2*PI/420
  const x=sin(t)+2*sin(2*t), y=cos(t)-2*cos(2*t), z=-sin(3*t)
  const a=cos(t)+4*cos(2*t), b=-sin(t)+4*sin(2*t), c=-3*cos(3*t)
  const d=Math.hypot(a,b), length=Math.hypot(d,c)
  for(let j=0;j<68;j++){
    const u=(j+i/12)*2*PI/68
    const h=.76*cos(u), v=.76*sin(u)/length
    points.push([x+(b*h-a*c*v)/d,y-(a*h+b*c*v)/d,z+d*v])
  }
}
let angle=-.35
function draw(){
  ctx.clearRect(0,0,1040,800)
  ctx.fillStyle='#183ee0'
  const s=sin(angle), k=cos(angle)
  for(const [x,y,z] of points){
    const h=y*k-z*s, depth=y*s+z*k
    const r=1.94+depth*.36
    ctx.globalAlpha=.77+depth*.095
    ctx.fillRect(510+134*(x*.94+h*.34),393+36*k+103*(h*.94-x*.34),r*1.65,r*1.65)
  }
}
draw()
let start
knot.onpointerdown=e=>{
  knot.setPointerCapture(e.pointerId)
  start=angle-e.clientX/90
}
knot.onpointermove=e=>{
  if(!knot.hasPointerCapture(e.pointerId))return
  angle=start+e.clientX/90
  draw()
}
document.querySelector('#turn').onclick=()=>{angle+=PI/6;draw()}

const wave=document.querySelector('#wave').getContext('2d')
for(let row=0;row<48;row++){
  wave.beginPath()
  const t=row/47
  for(let i=-10;i<=910;i++){
    const x=i-180-460*t
    const peak=Math.exp(-x*x/9000)
    const y=145+346*t-.075*i+13*sin(i/55+5*t)-peak*(115+72*cos(x/28+t*9))+40*sin(x/22+t*8)*Math.exp(-x*x/85000)
    wave.lineTo(i,y)
  }
  wave.strokeStyle='hsl('+(165+29*t)+' 88% '+(84-28*t)+'%)'
  wave.lineWidth=2
  wave.stroke()
  wave.lineTo(910,560)
  wave.lineTo(-10,560)
  wave.fillStyle='#102b38'
  wave.fill()
}
