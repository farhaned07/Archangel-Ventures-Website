import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { capabilities, missions } from "@/lib/mission";
import { Index, MissionLink } from "./Primitives";
import { SystemDiagram, MissionArtwork } from "./Artwork";

export function CapabilityGrid(){
 return <section className="ag-section" id="offer-stack"><div className="ag-shell"><div className="ag-section-head"><div><Index number="02">CAPABILITIES</Index><h2>Deploy capability.</h2></div><MissionLink href="/capabilities" secondary>All capabilities</MissionLink></div><div className="ag-cap-grid">{capabilities.filter(c=>c.id!=="automation").map(c=><Link className="ag-cap-tile" href={"/capabilities#"+c.id} key={c.id}><div className="ag-tile-top"><span>{c.number} / CAPABILITY</span><ArrowUpRight size={18} strokeWidth={1.4}/></div><SystemDiagram kind={c.diagram}/><div className="ag-tile-copy"><h3>{c.title}</h3><p>{c.short}</p><span className="ag-tile-reveal">{c.what}</span></div></Link>)}</div></div></section>;
}
export function SelectedMissions(){
 return <section className="ag-section" id="selected-missions"><div className="ag-shell"><div className="ag-section-head"><div><Index number="04">SELECTED MISSIONS</Index><h2>Engineering in practice.</h2></div><MissionLink secondary href="/missions">Explore missions</MissionLink></div><div className="ag-case-grid">{missions.slice(0,2).map(m=><Link key={m.id} className="ag-case-link" href={"/missions#"+m.id}><MissionArtwork kind={m.art}/><div className="ag-case-meta"><div><span>{m.sector} · {m.status}</span><h3>{m.title}</h3></div><ArrowUpRight size={22} strokeWidth={1.4}/></div></Link>)}</div></div></section>;
}
