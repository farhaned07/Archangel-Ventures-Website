import type { Metadata } from "next";
import { missions } from "@/lib/mission";
import { Index, ClosingMission } from "@/components/mission/Primitives";
import { MissionArtwork } from "@/components/mission/Artwork";
import { ArrowUpRight } from "lucide-react";

export const metadata:Metadata={title:"Selected Missions | Archangel",description:"Original product engineering, technical studies and live systems from Archangel. Clear evidence, without invented client deployments.",alternates:{canonical:"/missions"},openGraph:{title:"Selected Missions | Archangel",description:"Engineering in practice.",url:"/missions"}};
export default function MissionsPage(){
 return <main id="main-content" className="ag-page">
  <section className="ag-subhero"><div className="ag-shell"><Index number="01–04">SELECTED MISSIONS</Index><div className="ag-subhero-grid"><h1>Engineering<br/>in practice.</h1><p>Original products. Architecture studies. Live systems.</p></div><div className="ag-dossier-index">{missions.map(m=><a key={m.id} href={"#"+m.id}><span>{m.number}</span>{m.name} <span>↘</span></a>)}</div></div></section>
  <section className="ag-shell ag-dossiers">{missions.map(m=><article id={m.id} key={m.id} className="ag-dossier"><div className="ag-dossier-head"><Index number={m.number}>{m.sector}</Index><span>{m.status}</span></div><h2>{m.title}</h2><MissionArtwork kind={m.art}/><div className="ag-dossier-details"><dl>{[["Situation",m.situation],["Objective",m.objective],["Deployment",m.deployment],["Outcome",m.outcome]].map(([label,copy],i)=><div key={label}><dt><span>0{i+1}</span>{label}</dt><dd>{copy}</dd></div>)}</dl><div className="ag-dossier-links"><a className="ag-link" href={m.href} {...(m.href.startsWith("https:")?{target:"_blank",rel:"noreferrer"}:{})}>{m.link}<ArrowUpRight size={17}/></a>{m.demo&&<a className="ag-link" href={m.demo}>Interactive demonstration <ArrowUpRight size={17}/></a>}</div></div></article>)}</section>
  <ClosingMission/>
 </main>;
}
