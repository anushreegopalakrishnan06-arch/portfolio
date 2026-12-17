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
  const pins:{x:number,y:number,start:number}[]=[]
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
   const reachPin=reach*1.45
   for(const pin of pins){
    const x=pin.x*width,y=pin.y*height
    const age=(now-pin.start)/1000
    ctx.strokeStyle="#74faff";ctx.lineWidth=1.4
    if(age<1&&!motion.matches){
     ctx.globalAlpha=1-age
     ctx.beginPath();ctx.arc(x,y,age*reachPin,0,Math.PI*2);ctx.stroke()
     ctx.globalAlpha=1
    }
    points.push({x,y,heat:1})
   }
   if(pointer.x>=0&&pointer.y>=0&&pointer.x<=width&&pointer.y<=height){
    points.push({...pointer,heat:1})
   }
   ctx.lineWidth=.85
   points.forEach((p,i)=>{
    for(let j=0;j<i;j++){
     const q=points[j],dist=Math.hypot(p.x-q.x,p.y-q.y)
     const radius=p.heat===1?reachPin:reach
     if(dist>radius)continue
     const heat=Math.max(p.heat,q.heat)
     ctx.strokeStyle="rgba(103,211,255,"+((1-dist/radius)*(.48+heat))+")"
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
   if(motion.matches)draw(performance.now())
  }
  const activate=(e:MouseEvent)=>{
   const rect=canvas.getBoundingClientRect()
   const x=e.detail?(e.clientX-rect.left)/width:.5+.33*Math.cos(pins.length*2.4)
   const y=e.detail?(e.clientY-rect.top)/height:.5+.28*Math.sin(pins.length*2.4)
   const hit=pins.findIndex(p=>Math.hypot((p.x-x)*width,(p.y-y)*height)<16)
   if(hit>=0)pins.splice(hit,1)
   else{
    if(pins.length>=16)pins.shift()
    pins.push({x,y,start:performance.now()})
   }
   draw(performance.now())
  }
  const reset=()=>{
   pins.length=0;pointer.x=pointer.y=-999;draw(performance.now())
  }
  const resetButton=canvas.parentElement!.querySelector("button")!
  resetButton.addEventListener("click",reset)
  canvas.addEventListener("click",activate)
  const key=(e:KeyboardEvent)=>{
   if(e.key==="Escape")reset()
   if(e.key==="Enter"||e.key===" "){e.preventDefault();canvas.click()}
  }
  canvas.addEventListener("keydown",key)
  const resize=new ResizeObserver(refresh)
  const view=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh()})
  resize.observe(canvas);view.observe(canvas)
  window.addEventListener("pointermove",move)
  document.addEventListener("visibilitychange",refresh)
  motion.addEventListener("change",refresh)
  return ()=>{
   canvas.removeEventListener("click",activate)
   canvas.removeEventListener("keydown",key)
   resetButton.removeEventListener("click",reset)
   cancelAnimationFrame(frame);resize.disconnect();view.disconnect()
   window.removeEventListener("pointermove",move)
   document.removeEventListener("visibilitychange",refresh)
   motion.removeEventListener("change",refresh)
  }
 },[imageAlign])
 const right=imageAlign==="right"
 return <div data-network="" className={cn("absolute inset-0",className)}>
  <canvas ref={ref} tabIndex={0} role="button" aria-label="Add a network node with Enter or Space. Escape clears the network." className="absolute inset-0 h-full w-full cursor-crosshair focus-visible:outline-cyan-300"/>
  <div className="absolute bottom-1 right-1 z-10 flex items-center gap-2 bg-black/80 px-2 py-1 font-mono text-[10px] text-cyan-100 md:bottom-10 md:right-10 md:text-xs">
   <span className="pointer-events-none">Tap to add or remove a node</span>
   <button type="button" className="border border-cyan-200/40 px-2 py-2 hover:bg-cyan-200/20">Reset</button>
  </div>
  <img alt="Anushree Gopalakrishnan" src={imagePath} className="pointer-events-none absolute top-1/2 object-cover" style={{
    width:right?"clamp(108px,12vw,164px)":"min(104px,38%)",maxHeight:"90%",left:right?"78%":"50%",
    transform:"translate(-50%,-50%)",borderRadius:"50%",aspectRatio:"1",
    boxShadow:"0 0 0 1px #83e4ff88,0 0 60px #57ccff30"
  }}/>
 </div>
}
