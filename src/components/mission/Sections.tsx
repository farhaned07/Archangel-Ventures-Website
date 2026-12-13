import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { capabilities, missions } from "@/lib/mission";
import { Index, MissionLink } from "./Primitives";
import { SystemDiagram, MissionArtwork } from "./Artwork";

export function CapabilityGrid(){
 const featured=capabilities.filter(c=>c.id!=="automation");
 return <section className="ag-section ag-cap-editorial" id="offer-stack"><div className="ag-shell"><div className="ag-section-head"><div><Index number="02">CAPABILITIES</Index><h2>Deploy capability.</h2></div><MissionLink href="/capabilities" secondary>All capabilities</MissionLink></div><div className="ag-cap-editorial-list">{featured.map(c=><Link className="ag-cap-editorial-row" href={"/capabilities#"+c.id} key={c.id}><span className="ag-mono ag-cap-ordinal">{c.number}</span><div><h3>{c.title}</h3><p>{c.short}</p><span className="ag-cap-detail">{c.what}</span></div><div className="ag-cap-vignette"><SystemDiagram kind={c.diagram}/></div><ArrowUpRight size={23} strokeWidth={1.4} aria-hidden="true"/></Link>)}</div></div></section>;
}
export function SelectedMissions(){
 return <section className="ag-section ag-missions-editorial" id="selected-missions"><div className="ag-shell"><div className="ag-section-head"><div><Index number="04">SELECTED MISSIONS</Index><h2>Engineering in practice.</h2></div><MissionLink secondary href="/missions">Explore missions</MissionLink></div><div className="ag-case-grid">{missions.slice(0,2).map(m=><Link key={m.id} className="ag-case-link" href={"/missions#"+m.id}><MissionArtwork kind={m.art}/><div className="ag-case-meta"><div><span>{m.sector} · {m.status}</span><h3>{m.title}</h3></div><ArrowUpRight size={22} strokeWidth={1.4}/></div></Link>)}</div></div></section>;
}
