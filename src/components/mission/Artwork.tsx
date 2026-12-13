import { Mark } from "./Primitives";

export function SignalField() {
 const lines=Array.from({length:17},(_,i)=>{const y=20+i*19;return `M0 ${y} C180 ${y-12}, 240 ${y+52}, 378 ${205+(i-8)*3} S590 ${y-16}, 820 ${y+6}`;});
 const nodes=[[112,121],[207,250],[332,141],[378,205],[521,253],[652,102],[713,284]];
 return <div className="ag-signal" aria-hidden="true">
  <svg viewBox="0 0 820 400" fill="none" preserveAspectRatio="xMidYMid slice">
   <defs><pattern id="ag-map-grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" stroke="#fff" strokeOpacity=".065"/></pattern><radialGradient id="ag-map-halo"><stop stopColor="#5D8DFF" stopOpacity=".16"/><stop offset="1" stopColor="#0A0A0A" stopOpacity="0"/></radialGradient><linearGradient id="ag-map-line"><stop stopColor="#5D8DFF" stopOpacity=".05"/><stop offset=".45" stopColor="#9eb9ff" stopOpacity=".9"/><stop offset="1" stopColor="#5D8DFF" stopOpacity=".08"/></linearGradient></defs>
   <rect width="820" height="400" fill="url(#ag-map-grid)"/>
   <ellipse cx="378" cy="205" rx="285" ry="180" fill="url(#ag-map-halo)"/>
   {[52,86,123,165].map(r=><circle key={r} cx="378" cy="205" r={r} stroke="#9aa4b3" strokeOpacity=".17" strokeDasharray={r===123?"3 9":undefined}/>)}
   <path d="M378 14V386M25 205H795" stroke="#b5c0d0" strokeOpacity=".22" strokeDasharray="3 7"/>
   <g stroke="#8791a0" strokeWidth=".8" opacity=".4">{lines.map((d,i)=><path key={i} d={d}/>)}</g>
   <g stroke="url(#ag-map-line)" strokeWidth="1.35">{[3,6,8,10,13].map((i)=><path key={i} d={lines[i]}/>)}</g>
   <path className="ag-trace" d="M112 121 207 250 378 205 521 253 652 102 713 284" stroke="#5D8DFF" strokeWidth="1.5" strokeDasharray="7 160"/>
   {nodes.map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r={i===3?6:3} fill={i===3?"#a7bfff":"#747d8e"}/><circle cx={x} cy={y} r={i===3?14:8} stroke={i===3?"#5D8DFF":"#747d8e"} strokeOpacity=".7"/></g>)}
   <circle className="ag-pulse" cx="378" cy="205" r="24" stroke="#5D8DFF" strokeWidth="1.4"/>
   <path d="M359 194h-12v-12m62 0v12h-12m-38 22h-12v12m62 0v-12h-12" stroke="#b7c8f4" strokeWidth="1"/>
  </svg>
  <div className="ag-art-caption"><span><i/> SYSTEMS / SIGNAL FIELD</span><span>FIG. 01 — CONCEPTUAL</span></div>
 </div>;
}

export function SystemDiagram({kind}:{kind:string}) {
 const nodes=kind==="embed"?[[65,95],[160,95],[255,95]]:kind==="integration"?[[65,48],[65,142],[160,95],[255,48],[255,142]]:kind==="intelligence"?[[65,50],[65,140],[160,95],[255,95]]:kind==="automation"?[[45,95],[120,95],[195,95],[270,95]]:[[65,50],[65,140],[160,95],[255,95]];
 const center=kind==="automation"?2:kind==="embed"?1:kind==="integration"?2:2;
 return <svg className="ag-system-diagram" viewBox="0 0 320 190" aria-hidden="true" fill="none">
  <g stroke="#ffffff" opacity=".045">{Array.from({length:9},(_,i)=><path key={i} d={`M${i*40} 0v190`}/>)}{Array.from({length:6},(_,i)=><path key={i} d={`M0 ${i*38}h320`}/>)}</g>
  <g stroke="#58616d" strokeWidth="1.1">{nodes.map(([x,y],i)=>i!==center?<path key={i} d={`M${x} ${y}H${(x+nodes[center][0])/2}V${nodes[center][1]}H${nodes[center][0]}`}/>:null)}</g>
  <g stroke="#5D8DFF" strokeWidth="1.2" opacity=".8">{nodes.map(([x,y],i)=>i!==center?<path key={i} className="ag-diagram-trace" d={`M${x} ${y}H${(x+nodes[center][0])/2}V${nodes[center][1]}H${nodes[center][0]}`} strokeDasharray="5 90"/>:null)}</g>
  {nodes.map(([x,y],i)=><g key={i}><rect x={x-19} y={y-19} width="38" height="38" rx="3" fill={i===center?"#172641":"#17191c"} stroke={i===center?"#5D8DFF":"#555b64"}/><path d={`M${x-7} ${y+6}l7 -12 7 12`} stroke={i===center?"#c2d2ff":"#77818e"} strokeWidth="1.2"/><circle cx={x+15} cy={y-15} r="2" fill={i===center?"#5D8DFF":"#555b64"}/></g>)}
  <path d="M10 12h12M10 12v12M310 12h-12M310 12v12M10 178h12M10 178v-12M310 178h-12M310 178v-12" stroke="#6c7380" opacity=".6"/>
 </svg>;
}

export function MissionArtwork({kind}:{kind:string}) {
 if(kind==="clinical")return <div className="ag-case-art ag-clinical" aria-hidden="true"><div className="ag-case-window"><div className="ag-case-bar"><b>hanna.</b><span>CONSULTATION / SAMPLE</span></div><div className="ag-wave">{Array.from({length:44},(_,i)=><i key={i} style={{height:8+Math.abs(Math.sin(i*1.73)*Math.cos(i*.18))*55}}/>)}</div><div className="ag-case-note"><span>STRUCTURED NOTE</span><i/><i/><i/><div>REVIEW REQUIRED</div></div></div><span className="ag-case-legend">PRODUCT STUDY / ILLUSTRATION</span></div>;
 if(kind==="platform")return <div className="ag-case-art ag-platform" aria-hidden="true"><div className="ag-platform-word">ΛRCHΛNGEL</div><div className="ag-platform-grid"><Mark/></div><span className="ag-case-legend">LIVE DIGITAL PLATFORM / 04</span></div>;
 const revenue=kind==="revenue";const labels=revenue?["Intake","Qualify","Review","Handoff"]:["Receive","Match","Exception","Review"];
 return <div className="ag-case-art ag-operations" aria-hidden="true"><div className="ag-case-window"><div className="ag-case-bar"><b>{revenue?"Revenue operations":"Finance operations"}</b><span>SYNTHETIC DATA</span></div><div className="ag-case-flow">{labels.map((x,i)=><div key={x}><span>0{i+1}</span><i className={i===2?"active":""}/><b>{x}</b><small>{i===2?"REVIEW":"STAGE"}</small></div>)}</div><div className="ag-case-note"><span>HUMAN CONTROL / AUDIT TRACE</span><i/><i/></div></div><span className="ag-case-legend">INTERACTIVE SYSTEM STUDY</span></div>;
}
