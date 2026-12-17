"use client"
import {useEffect,useRef} from "react"
import {cn} from "@/lib/utils"

// Keep the original hero API for the desktop and mobile layouts.
export function LiquidHero({imagePath,imageAlign,className,fillFactor=.92}:{
 imagePath:string; imageAlign:"right"|"center"; className?:string; fillFactor?:number
}){
 const ref=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{
  const canvas=ref.current
  const ctx=canvas?.getContext("2d")
  if(!canvas||!ctx)return
  const motion=matchMedia("(prefers-reduced-motion: reduce)")
  const pointer={x:-999,y:-999}
  let width=0,height=0,frame=0,last=-100,visible=false
  const nodes=Array.from({length:imageAlign==="right"?124:52},(_,i)=>({
   u:(i*.61803399)%1,v:(i*.75487766)%1,phase:i*2.4
  }))
  const draw=(now:number)=>{
   const t=motion.matches?0:now/1000
   ctx.clearRect(0,0,width,height)
   const reach=Math.min(168,Math.max(68,width*.145))
   const points=nodes.map(({u,v,phase})=>{
    let x=u*width+Math.sin(t*.34+phase)*22
    let y=v*height+Math.cos(t*.29+phase*3)*19
    const dx=pointer.x-x,dy=pointer.y-y
    const heat=Math.max(0,1-Math.hypot(dx,dy)/190)
    x+=dx*heat*.32;y+=dy*heat*.32
    return {x,y,heat}
   })
   ctx.lineWidth=.85
   points.forEach((p,i)=>{
    for(let j=0;j<i;j++){
     const q=points[j],dist=Math.hypot(p.x-q.x,p.y-q.y)
     if(dist>reach)continue
     const heat=Math.max(p.heat,q.heat)
     ctx.strokeStyle="rgba(103,211,255,"+((1-dist/reach)*(.48+heat))+")"
     ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke()
     if((i+j)%13===0){
      const f=(t*.42+i*.17)%1
      ctx.fillStyle="#b0faff"
      ctx.fillRect(p.x+(q.x-p.x)*f,p.y+(q.y-p.y)*f,2,2)
     }
    }
    ctx.fillStyle=i%4?"#77e7ff":"#b1a0ff"
    ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=7+10*p.heat
    ctx.beginPath();ctx.arc(p.x,p.y,1.5+p.heat*3,0,Math.PI*2);ctx.fill()
    ctx.shadowBlur=0
    if(i%6===0){
     ctx.font="12px monospace";ctx.fillStyle="#92deff99"
     ctx.fillText(String((i/6+Math.floor(t*.6))%2),p.x+6,p.y-6)
    }
   })
  }
  const tick=(now:number)=>{
   if(now-last>32){draw(now);last=now}
   frame=requestAnimationFrame(tick)
  }
  const refresh=()=>{
   cancelAnimationFrame(frame)
   width=canvas.clientWidth;height=canvas.clientHeight
   if(!visible||!width||!height||document.hidden)return
   const scale=Math.min(devicePixelRatio,2)
   canvas.width=width*scale;canvas.height=height*scale
   ctx.setTransform(scale,0,0,scale,0,0)
   draw(performance.now())
   if(!motion.matches)frame=requestAnimationFrame(tick)
  }
  const move=(e:PointerEvent)=>{
   const rect=canvas.getBoundingClientRect()
   pointer.x=e.clientX-rect.left;pointer.y=e.clientY-rect.top
  }
  const resize=new ResizeObserver(refresh)
  const view=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh()})
  resize.observe(canvas);view.observe(canvas)
  window.addEventListener("pointermove",move)
  document.addEventListener("visibilitychange",refresh)
  motion.addEventListener("change",refresh)
  return ()=>{
   cancelAnimationFrame(frame);resize.disconnect();view.disconnect()
   window.removeEventListener("pointermove",move)
   document.removeEventListener("visibilitychange",refresh)
   motion.removeEventListener("change",refresh)
  }
 },[imageAlign])
 const right=imageAlign==="right"
 return <div aria-hidden className={cn("absolute inset-0",className)}>
  <canvas ref={ref} className="absolute inset-0 h-full w-full"/>
  <img alt="" src={imagePath} className="absolute top-1/2 object-contain" style={{
    width:right?"36%":fillFactor*90+"%",maxHeight:"90%",left:right?"78%":"50%",
    transform:"translate(-50%,-50%)",borderRadius:"50%",aspectRatio:"445/463",
    boxShadow:"0 0 0 1px #83e4ff88,0 0 60px #57ccff30"
  }}/>
 </div>
}
