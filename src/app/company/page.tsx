import type { Metadata } from "next";
import Link from "next/link";
import { site, absoluteUrl } from "@/lib/site";
import { Index, Mark, ClosingMission } from "@/components/mission/Primitives";
import { brand } from "@/lib/mission";
export const metadata:Metadata={title:"Company | Archangel",description:"Archangel Company Limited. Bangkok-based forward deployed engineering. Thailand-registered engineering company with a BOI-promoted healthtech project.",alternates:{canonical:"/company"},openGraph:{title:"Archangel Company Limited",description:brand.positioning,url:"/company"}};
const facts=[["Legal name",site.legalName],["Registration",site.companyRegistrationNumber],["Established","5 October 2023"],["Base",site.location],["Leadership","Farhan Sabbir · Founder & Executive Director"],["Status","BOI-promoted healthtech project"]];
export default function CompanyPage(){
 return <main id="main-content" className="ag-page">
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"AboutPage",name:site.legalName,url:absoluteUrl("/company"),mainEntity:{"@id":site.url+"/#organization"}})}}/>
 <section className="ag-subhero ag-company-hero"><div className="ag-shell"><Index number="01">COMPANY / BANGKOK</Index><div className="ag-subhero-grid"><h1>Built for<br/>the mission.</h1><p>ARCHANGEL is a founder-led engineering company. We design, build, integrate and maintain intelligent systems for organizations.</p></div><div className="ag-company-banner"><Mark/><span>ΛRCHΛNGEL</span><span>COMPANY LIMITED<br/>BANGKOK · THAILAND</span></div></div></section>
 <section className="ag-section"><div className="ag-shell ag-company-principles"><div><Index number="02">OPERATING PRINCIPLES</Index><h2>Founder-led.<br/>Accountable.</h2></div><div className="ag-principles">{["Founder leads engineering and product development.","Scope is agreed against operational requirements.","Technology and controls are selected for the environment.","Delivery and maintenance are agreed with each partner."].map((p,i)=><div key={p}><span>0{i+1}</span><h3>{p}</h3><Mark/></div>)}</div></div></section>
 <section className="ag-section"><div className="ag-shell ag-company-principles"><div><Index number="03">PUBLIC RECORD</Index><h2>Archangel<br/>Company Limited.</h2><div className="ag-company-links"><a className="ag-link" href={site.businessRegistryUrl} target="_blank" rel="noreferrer">Company record ↗</a><Link className="ag-link" href="/farhan-sabbir">Leadership ↗</Link></div></div><dl className="ag-facts">{facts.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div></section><ClosingMission/>
 </main>;
}
