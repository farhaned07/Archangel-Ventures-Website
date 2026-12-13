import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { capabilities, missions } from "@/lib/mission";
import { Index, MissionLink } from "./Primitives";
import { SystemDiagram, MissionArtwork } from "./Artwork";

export function CapabilityGrid(){
 const featured=capabilities.filter(c=>c.id!=="automation");
 return <section className="ag-section ag-cap-editorial" id="offer-stack"><div className="ag-shell"><div className="ag-section-head"><div><Index number="02">CAPABILITIES</Index><h2>Deploy capability.</h2></div><MissionLink href="/capabilities" secondary>All capabilities</MissionLink></div><div className="ag-cap-editorial-list">{featured.map(c=><Link className="ag-cap-editorial-row" href={"/capabilities#"+c.id} key={c.id}><span className="ag-mono ag-cap-ordinal">{c.number}</span><div><h3>{c.title}</h3><p>{c.short}</p><span className="ag-cap-detail">{c.what}</span></div><div className="ag-cap-vignette"><SystemDiagram kind={c.diagram}/></div><ArrowUpRight size={23} strokeWidth={1.4} aria-hidden="true"/></Link>)}</div></div></section>;
}
const evidence = [
 {id:"hanna",heading:"Healthcare documentation systems.",summary:"Clinical documentation, medication review and multilingual care plans.",label:"Original product · In development"},
 {id:"enterprise",heading:"Finance operations automation.",summary:"Invoice matching, exception handling and traceable approvals.",label:"Internal system study · Synthetic data"},
 {id:"revenue",heading:"Revenue operations.",summary:"Enquiry qualification, human review and CRM handoff.",label:"Internal system study · Synthetic data"},
 {id:"digital",heading:"Archangel digital platform.",summary:"Responsive engineering and an integrated mission intake experience.",label:"Live public website"},
] as const;
export function SelectedMissions(){
 return <section className="ag-section ag-missions-editorial" id="selected-missions"><div className="ag-shell"><div className="ag-section-head"><div><Index number="04">SELECTED MISSIONS</Index><h2>Engineering in practice.</h2></div><MissionLink secondary href="/missions">Explore all missions</MissionLink></div><div className="ag-mission-ledger">{evidence.map((e,i)=>{const m=missions.find(x=>x.id===e.id)!;return <Link key={e.id} href={"/missions#"+e.id} className="ag-mission-entry"><div className="ag-mission-entry-meta"><span>MISSION / 0{i+1}</span><span>{e.label}</span></div><div className="ag-mission-entry-text"><h3>{e.heading}</h3><p>{e.summary}</p></div><div className="ag-mission-entry-art"><MissionArtwork kind={m.art}/></div><ArrowUpRight size={21} strokeWidth={1.4} aria-hidden="true"/></Link>})}</div><p className="ag-small ag-mission-disclosure">Product development, technical studies and live public engineering. No undisclosed client deployments or results are implied.</p></div></section>;
}
