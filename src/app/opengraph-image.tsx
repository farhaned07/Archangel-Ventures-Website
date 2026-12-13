import { ImageResponse } from "next/og";
export const alt = "Archangel — Engineering capability for critical missions.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image(){
 return new ImageResponse(
  (<div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"space-between",padding:"64px 72px",background:"#0b0c0d",color:"#f0f1f2",fontFamily:"sans-serif"}}>
   <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:"1px solid #343638",paddingBottom:22}}><span style={{fontSize:26,letterSpacing:".19em"}}>ΛRCHΛNGEL</span><span style={{fontSize:16,color:"#a2a5ab"}}>Bangkok · Southeast Asia</span></div>
   <div style={{display:"flex",flexDirection:"column",gap:22}}><div style={{fontSize:72,letterSpacing:"-3px",lineHeight:1.08,fontWeight:500,maxWidth:1000}}>Engineering capability for critical missions.</div><div style={{fontSize:25,color:"#a2a5ab"}}>Forward Deployed Engineering.</div></div>
   <div style={{display:"flex",justifyContent:"space-between",borderTop:"1px solid #343638",paddingTop:22,fontSize:18,color:"#a2a5ab"}}><span>When the mission matters, Archangel deploys.</span><span>ARCHANGEL COMPANY LIMITED</span></div>
  </div>),size);
}
