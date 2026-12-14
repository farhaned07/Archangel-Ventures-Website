import { Mark } from "./Primitives";

export function SignalField() {
 const layers=Array.from({length:19},(_,i)=>{const t=i/18;const x=62+t*270,y=405-t*100;return {d:`M${x} ${y} L${x+218} ${y-335} L${x+436} ${y}`,opacity:.14+t*.28};});
 return <div className="ag-signal" aria-hidden="true">
  <svg viewBox="0 0 820 520" fill="none" preserveAspectRatio="xMidYMid meet">
   <defs><linearGradient id="ag-field-light" x1="100" y1="460" x2="680" y2="50" gradientUnits="userSpaceOnUse"><stop stopColor="#40444b" stopOpacity=".15"/><stop offset=".55" stopColor="#a6b4cc" stopOpacity=".9"/><stop offset="1" stopColor="#50545b" stopOpacity=".25"/></linearGradient><radialGradient id="ag-field-depth"><stop stopColor="#5d8dff" stopOpacity=".12"/><stop offset="1" stopColor="#5d8dff" stopOpacity="0"/></radialGradient></defs>
   <ellipse cx="488" cy="258" rx="300" ry="230" fill="url(#ag-field-depth)"/><g className="ag-scan-field"><path d="M80 0H740" stroke="#5d8dff" strokeOpacity=".23" strokeWidth="1"/><path d="M80 0H740" stroke="#5d8dff" strokeOpacity=".07" strokeWidth="18"/></g>
   <g className="ag-field-grid" stroke="#a3aabb" strokeOpacity=".09" strokeWidth=".65">{Array.from({length:13},(_,i)=><path key={i} d={`M${i*64} 20V500 M0 ${i*40}H820`}/>)}</g>
   <g className="ag-field-stack" stroke="url(#ag-field-light)" strokeWidth="1.1" strokeLinejoin="round">{layers.map((l,i)=><path key={i} d={l.d} opacity={l.opacity}/>)}</g>
   <path d="M197 355 415 20 633 355" stroke="#b7c1d4" strokeOpacity=".75" strokeWidth="1.3"/>
   <path className="ag-field-tracer" d="M197 355 415 20 633 355" stroke="#5d8dff" strokeWidth="2" strokeDasharray="42 760"/>
   <g fill="#9ea8bb" opacity=".65" fontSize="10" fontFamily="monospace"><text x="427" y="39">01 / APEX</text><text x="197" y="377">02 / BASE</text><text x="580" y="377">03 / AXIS</text></g><path d="M197 355H633M415 20V478" stroke="#828998" strokeOpacity=".24" strokeDasharray="3 8"/>
   <circle cx="415" cy="20" r="4" fill="#5d8dff"/><circle className="ag-pulse" cx="415" cy="20" r="12" stroke="#5d8dff"/>
   <g stroke="#a5adbb" strokeOpacity=".6"><path d="M35 62V42h20M765 42h20v20M35 456v20h20M765 476h20v-20"/></g>
  </svg>
  <div className="ag-art-caption"><span><i/> FORM / DEPLOYMENT</span><span>FIG. 01</span></div>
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
 if(kind==="clinical")return <div className="ag-case-art ag-clinical" aria-hidden="true"><div className="ag-case-window"><div className="ag-case-bar"><b>Care intelligence</b><span>CONSULTATION / SAMPLE</span></div><div className="ag-wave">{Array.from({length:44},(_,i)=><i key={i} style={{height:8+Math.abs(Math.sin(i*1.73)*Math.cos(i*.18))*55}}/>)}</div><div className="ag-case-note"><span>STRUCTURED NOTE</span><i/><i/><i/><div>REVIEW REQUIRED</div></div></div><span className="ag-case-legend">PRODUCT STUDY / ILLUSTRATION</span></div>;
 if(kind==="platform")return <div className="ag-case-art ag-platform" aria-hidden="true"><div className="ag-platform-word">ΛRCHΛNGEL</div><div className="ag-platform-grid"><Mark/></div><span className="ag-case-legend">LIVE DIGITAL PLATFORM / 04</span></div>;
 const revenue=kind==="revenue";const labels=revenue?["Intake","Qualify","Review","Handoff"]:["Receive","Match","Exception","Review"];
 return <div className="ag-case-art ag-operations" aria-hidden="true"><div className="ag-case-window"><div className="ag-case-bar"><b>{revenue?"Revenue operations":"Finance operations"}</b><span>SYNTHETIC DATA</span></div><div className="ag-case-flow">{labels.map((x,i)=><div key={x}><span>0{i+1}</span><i className={i===2?"active":""}/><b>{x}</b><small>{i===2?"REVIEW":"STAGE"}</small></div>)}</div><div className="ag-case-note"><span>HUMAN CONTROL / AUDIT TRACE</span><i/><i/></div></div><span className="ag-case-legend">INTERACTIVE SYSTEM STUDY</span></div>;
}
