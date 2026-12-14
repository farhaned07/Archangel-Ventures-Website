import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { capabilities, missions } from "@/lib/mission";
import { Index, MissionLink } from "./Primitives";
import { SystemDiagram } from "./Artwork";
import { DomainFlow } from "./Evidence";
export function CapabilityGrid(){return <section className="ag-section ag-cap-editorial" id="offer-stack"><div className="ag-shell"><div className="ag-section-head"><div><Index number="02">CAPABILITIES</Index><h2>Deploy capability.</h2></div><MissionLink href="/capabilities" secondary>All capabilities</MissionLink></div><div className="ag-cap-editorial-list">{capabilities.map(c=><Link className="ag-cap-editorial-row" href={"/capabilities#"+c.id} key={c.id}><span className="ag-mono ag-cap-ordinal">{c.number}</span><div><h3>{c.title}</h3><p>{c.short}</p><span className="ag-cap-detail">{c.what}</span></div><div className="ag-cap-vignette"><SystemDiagram kind={c.diagram}/></div><ArrowUpRight size={23}/></Link>)}</div></div></section>}
export function SelectedMissions(){return <section className="ag-front-section"><div className="ag-shell"><Index number="03">ENGINEERING EVIDENCE</Index><div className="ag-domain-list">{missions.map(m=><article className="ag-domain" key={m.id}><div className="ag-domain-copy"><h3>{m.title}.</h3><p>{m.summary}</p><Link className="ag-link" href={"/missions#"+m.id}>Technical evidence <ArrowUpRight size={16}/></Link></div><DomainFlow nodes={m.nodes} kind={m.art}/></article>)}</div></div></section>}
