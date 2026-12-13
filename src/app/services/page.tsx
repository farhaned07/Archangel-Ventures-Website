import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { bookingHref } from "@/lib/site";
import "../mission.css";

export const metadata: Metadata = {
  title: "Engineering Deployed | Archangel",
  description: "Embedded engineering capability for complex operational and technical challenges. Forward deployed engineering, intelligent systems, integration, automation and technical advisory.",
  alternates: { canonical: "/services" },
  openGraph: { title: "Engineering Deployed. | Archangel", description: "Embedded engineering capability for complex operational and technical challenges.", url: "/services" },
};
const capabilities = [
  {id:"forward-deployed-engineering", title:"Forward Deployed Engineering", intro:"Engineers embedded directly within critical initiatives.", line:"From ambiguity to execution."},
  {id:"ai-automation", title:"Intelligent Systems", intro:"AI and automation designed for operational environments.", line:"Built for use. Not demonstration."},
  {id:"product-engineering", title:"Systems Integration", intro:"Connecting platforms, workflows, and information.", line:"Reducing friction. Increasing visibility."},
  {id:"automation", title:"Automation", intro:"Engineering repeatable processes at scale.", line:"Fewer manual dependencies. Better outcomes."},
  {id:"technical-advisory", title:"Technical Advisory", intro:"Independent technical leadership when important decisions carry long-term consequences.", line:""},
];
const steps = [["Discover","Understand the environment."],["Design","Define the approach."],["Deploy","Build and launch."],["Evolve","Improve continuously."]];

export default function ServicesPage() {
  return <main id="main-content" className="arch-commercial mission-site mission-services">
    <section className="ac-hero mission-service-hero"><div className="ac-wrap">
      <p className="ac-eyebrow">ARCHANGEL / SERVICES</p>
      <h1>Engineering Deployed.</h1>
      <p className="ac-lead">ARCHANGEL provides embedded engineering capability for organizations facing complex operational and technical challenges.</p>
      <Link className="ac-button" href={bookingHref} data-cta="adv-services-top">Start a Mission <ArrowUpRight size={16} aria-hidden="true"/></Link>
    </div></section>
    <section className="ac-section mission-service-list" aria-label="Services"><div className="ac-wrap">
      {capabilities.map((s,i)=><article key={s.id} id={s.id} className="mission-service-row">
        {s.id==="product-engineering"&&<span id="digital-experiences" className="mission-anchor"/>}
        {s.id==="technical-advisory"&&<span id="production-ai" className="mission-anchor"/>}
        <span className="mission-index">0{i+1} / 05</span><h2>{s.title}</h2><div><p>{s.intro}</p>{s.line&&<p className="mission-service-line">{s.line}</p>}</div>
      </article>)}
    </div></section>
    <section className="ac-section"><div className="ac-wrap">
      <div className="mission-heading"><h2>Engagement Model</h2></div>
      <div className="mission-steps">{steps.map(([title,desc],i)=><article key={title}><span>0{i+1}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
    </div></section>
    <section className="ac-section mission-closing"><div className="ac-wrap mission-split">
      <h2>Not another consultancy.</h2><div className="mission-about-copy">
        <p>ARCHANGEL was built on a simple belief:</p>
        <p>The most meaningful engineering happens close to the problem.</p>
        <p className="mission-service-line">When the mission matters, Archangel deploys.</p>
        <Link href={bookingHref} className="ac-button" data-cta="mission-services-closing">Start a Mission <ArrowUpRight size={16} aria-hidden="true"/></Link>
      </div>
    </div></section>
  </main>;
}
