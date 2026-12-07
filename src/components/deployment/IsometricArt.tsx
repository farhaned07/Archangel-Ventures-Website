import type { CSSProperties } from "react";

type Point = [number,number];
const project=(x:number,y:number,z:number):Point=>[180+(x-y)*.866,150+(x+y)*.5-z];
const points=(a:Point[])=>a.map(p=>p.join(",")).join(" ");
function Block({x,y,z,w,d,h,accent=false}:{x:number;y:number;z:number;w:number;d:number;h:number;accent?:boolean}){
 const a=project(x,y,z+h),b=project(x+w,y,z+h),c=project(x+w,y+d,z+h),e=project(x,y+d,z+h);
 const f=project(x+w,y+d,z),g=project(x,y+d,z),i=project(x+w,y,z);
 return <g stroke={accent?"#849f9a":"#4b5158"} strokeWidth=".8" strokeLinejoin="round"><polygon points={points([e,c,f,g])} fill="#131518"/><polygon points={points([b,c,f,i])} fill="#0d0f11"/><polygon points={points([a,b,c,e])} fill={accent?"#252d2f":"#1b1e21"}/><path d={`M${a.join(" ")} L${b.join(" ")} L${c.join(" ")}`} fill="none" stroke={accent?"#b6c9c3":"#777e85"} opacity=".65"/></g>;
}
function Trace({a,b,delay=0}:{a:Point;b:Point;delay?:number}){
 return <g><path d={`M${a.join(" ")} L${b.join(" ")}`} stroke="#363e42" strokeWidth="1" fill="none"/><path className="iso-signal" style={{"--iso-delay":delay+"s"} as CSSProperties} d={`M${a.join(" ")} L${b.join(" ")}`} stroke="#c5ddd4" strokeWidth="1.5" fill="none" strokeDasharray="8 90"/></g>;
}
export function IsometricArt({kind}:{kind:"assemble"|"release"|"operate"|"hero"}){
 return <svg className={`iso-art iso-${kind}`} viewBox="0 0 360 260" aria-hidden="true" fill="none">
  <ellipse cx="180" cy="206" rx="115" ry="34" fill="#000" opacity=".2"/>
  {kind==="assemble"&&<>
   <Block x={-65} y={-65} z={-20} w={130} d={130} h={13}/>
   <g className="iso-lift"><Block x={-53} y={-53} z={8} w={106} d={106} h={12}/><Block x={-36} y={-36} z={42} w={72} d={72} h={20} accent/><path d="M180 76l22 12-22 13-22-13z" stroke="#a8cfc0" opacity=".8"/></g>
   {[-1,1].map(n=><Trace key={n} a={project(n*64,45,-5)} b={project(n*64,45,38)} delay={n+1}/>)}
  </>}
  {kind==="release"&&<>
   <Block x={-68} y={-57} z={-20} w={136} d={114} h={10}/>
   {Array.from({length:5},(_,i)=><g key={i} className="iso-sequence" style={{"--iso-delay":i*.28+"s"} as CSSProperties}><Block x={-58+i*24} y={-41} z={-5} w={18} d={82} h={19+i*12} accent={i===4}/></g>)}
   <Trace a={project(-62,52,-4)} b={project(63,52,-4)}/>
  </>}
  {kind==="operate"&&<>
   <Block x={-62} y={-62} z={-22} w={124} d={124} h={12}/>
   {[[ -43,-43], [10,-43],[-43,10],[10,10]].map(([x,y],i)=><g key={i} className="iso-sequence" style={{"--iso-delay":i*.4+"s"} as CSSProperties}><Block x={x} y={y} z={-5} w={33} d={33} h={i===1?48:27} accent={i===1}/></g>)}
   <Trace a={project(-26,-10,1)} b={project(-26,10,1)}/><Trace a={project(0,26,1)} b={project(10,26,1)} delay={1}/>
  </>}
  {kind==="hero"&&<>
   <Block x={-84} y={-58} z={-25} w={168} d={116} h={10}/>
   <Block x={-68} y={-35} z={-10} w={38} d={70} h={22}/>
   <Block x={30} y={-35} z={-10} w={38} d={70} h={22}/>
   <g className="iso-lift"><Block x={-24} y={-26} z={4} w={48} d={52} h={38} accent/><path d="M180 91l14 8-14 8-14-8z" stroke="#c5ddd4" opacity=".85"/></g>
   <Trace a={project(-30,0,12)} b={project(-24,0,12)}/><Trace a={project(24,0,12)} b={project(30,0,12)} delay={.8}/>
   <path d={`M${project(-48,-44,-10).join(" ")} L${project(48,-44,-10).join(" ")}`} stroke="#535c60" strokeDasharray="3 5"/>
  </>}
 </svg>;
}
