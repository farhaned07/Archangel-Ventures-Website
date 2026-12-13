import type { Metadata } from "next";
import { brand } from "@/lib/mission";
import { Index, Mark, MissionLink, ClosingMission } from "@/components/mission/Primitives";
import { SignalField } from "@/components/mission/Artwork";
import { CapabilityGrid, SelectedMissions } from "@/components/mission/Sections";

export const metadata: Metadata = {title:"Archangel — Forward Deployed Engineering",description:"Engineering capability for critical missions. Embedded engineering, intelligent systems, automation and integration from Bangkok, Southeast Asia.",alternates:{canonical:"/"},openGraph:{title:"Archangel — Engineering capability for critical missions.",description:brand.tagline,url:"/"}};

export default function Home(){
 return <main id="main-content" className="ag-page ag-home">
  <section className="ag-hero"><div className="ag-shell ag-hero-layout"><div className="ag-hero-copy"><div className="ag-hero-wordmark" aria-label="Archangel">ΛRCHΛNGEL</div><h1>Engineering capability<br className="ag-desktop-break"/> for critical missions.</h1><p className="ag-hero-tagline">{brand.tagline}</p><MissionLink cta="commercial-hero"/></div><SignalField/><div className="ag-hero-base"><span><Mark/> {brand.location}</span><span>FORWARD DEPLOYED ENGINEERING</span></div></div></section>
  <section className="ag-manifesto"><div className="ag-shell"><Index number="01">OPERATING PRINCIPLE</Index><div className="ag-manifesto-statement"><h2>Strategy is not the outcome.<br/><span>Execution determines the result.</span></h2><div className="ag-manifesto-rule" aria-hidden="true"><i/><Mark/><i/></div><div className="ag-manifesto-body"><p>Complex initiatives rarely fail on strategy alone. The gap between ambition and outcome is where ARCHANGEL operates.</p><p>We embed engineering capability directly into organizations facing operational, technical and strategic complexity.</p></div></div></div></section>
  <CapabilityGrid/>
  <section className="ag-section ag-philosophy" id="approach"><div className="ag-shell"><Index number="03">OPERATING PHILOSOPHY</Index><div className="ag-philosophy-layout"><div className="ag-philosophy-display"><div className="ag-axis" aria-hidden="true"><Mark/><span/><span/></div><h2>Close to<br/>the problem.</h2><p>The best engineering happens where decisions are made and consequences are real.</p></div><div className="ag-principles">{["Technology follows the mission.","Engineering over presentation.","Outcome over activity."].map((p,i)=><div key={p}><span>0{i+1}</span><h3>{p}</h3><Mark/></div>)}</div></div></div></section>
  <SelectedMissions/>
  <div id="plans"/><ClosingMission/>
 </main>;
}
