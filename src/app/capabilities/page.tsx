import type { Metadata } from "next";
import { capabilities } from "@/lib/mission";
import { Index, MissionLink, ClosingMission } from "@/components/mission/Primitives";
import { SystemDiagram } from "@/components/mission/Artwork";

export const metadata:Metadata={title:"Capabilities | Archangel",description:"Forward deployed engineering, intelligent systems, integration, automation and technical advisory. Engineering capability for critical missions.",alternates:{canonical:"/capabilities"},openGraph:{title:"Capabilities | Archangel",description:"Engineering deployed.",url:"/capabilities"}};
export default function CapabilitiesPage(){
 return <main id="main-content" className="ag-page">
  <section className="ag-subhero"><div className="ag-shell"><Index number="01–05">CAPABILITIES</Index><div className="ag-subhero-grid"><h1>Engineering<br/>deployed.</h1><div><p>Embedded capability for complex operational and technical challenges.</p><MissionLink/></div></div><nav className="ag-cap-nav" aria-label="Capability index">{capabilities.map(c=><a key={c.id} href={"#"+c.id}><span>{c.number}</span>{c.title}<span>↘</span></a>)}</nav></div></section>
  <section className="ag-shell ag-cap-list">{capabilities.map(c=><article className="ag-cap-row" id={c.id} key={c.id}>{c.id==="product-engineering"&&<span className="ag-anchor" id="digital-experiences"/>}{c.id==="technical-advisory"&&<span className="ag-anchor" id="production-ai"/>}<div className="ag-cap-row-art"><div className="ag-tile-top"><span>CAPABILITY / {c.number}</span><span>ILLUSTRATIVE SYSTEM</span></div><SystemDiagram kind={c.diagram}/></div><div className="ag-cap-row-text"><Index number={c.number}>DEPLOYMENT DISCIPLINE</Index><h2>{c.title}.</h2><p className="ag-cap-short">{c.short}</p><dl><div><dt>What</dt><dd>{c.what}</dd></div><div><dt>Why</dt><dd>{c.why}</dd></div><div><dt>How</dt><dd>{c.how}</dd></div></dl></div></article>)}</section>
  <section className="ag-section"><div className="ag-shell ag-section-head"><div><Index number="06">ENGINEERING EVIDENCE</Index><h2>See the systems.</h2><p className="ag-muted">Original work and interactive demonstrations.</p></div><MissionLink secondary href="/missions">Explore missions</MissionLink></div></section><ClosingMission/>
 </main>;
}
