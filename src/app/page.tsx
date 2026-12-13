import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { bookingHref } from "@/lib/site";
import { IsometricArt } from "@/components/deployment/IsometricArt";
import "./mission.css";

export const metadata: Metadata = {
  title: "Archangel — Forward Deployed Engineering",
  description: "Engineering capability for critical missions. Embedded engineering and technical execution from Bangkok, Southeast Asia.",
  alternates: { canonical: "/" },
  openGraph: { title: "Archangel — Engineering capability for critical missions.", description: "When the mission matters, Archangel deploys.", url: "/" },
};

const capabilities = [
  ["Forward Deployed Engineering", "Embedded engineers working close to the problem.", "forward-deployed-engineering", "assemble"],
  ["Intelligent Systems", "Applied AI, automation, and decision support.", "ai-automation", "operate"],
  ["Systems Integration", "Connecting data, software, and operations.", "product-engineering", "hero"],
  ["Technical Advisory", "Independent expertise for high-consequence decisions.", "technical-advisory", "release"],
] as const;
const steps = [
  ["Understand.", "Define the mission."],
  ["Embed.", "Work where the problem lives."],
  ["Engineer.", "Build what matters."],
  ["Deploy.", "Create measurable capability."],
];

export default function HomePage() {
  return <main id="main-content" className="arch-commercial mission-site">
    <section className="ac-hero mission-hero"><div className="ac-wrap ac-hero-grid">
      <div>
        <p className="mission-wordmark" aria-label="Archangel">ΛRCHΛNGEL</p>
        <h1>Engineering capability<br className="mission-desktop-break"/> for critical missions.</h1>
        <p className="mission-role">Forward Deployed Engineering.</p>
        <p className="ac-eyebrow mission-location">Bangkok · Southeast Asia</p>
        <Link href={bookingHref} className="ac-button" data-cta="commercial-hero">Start a Mission <ArrowUpRight size={16} aria-hidden="true"/></Link>
      </div>
      <figure className="ac-hero-visual mission-hero-art" aria-hidden="true"><IsometricArt kind="hero"/></figure>
    </div></section>
    <section className="ac-section mission-intro"><div className="ac-wrap mission-split">
      <h2>Complex environments demand more than advice.</h2>
      <p>We embed alongside teams to solve operational and technical challenges through engineering, systems thinking, and disciplined execution.</p>
    </div></section>
    <section id="offer-stack" className="ac-section mission-capabilities"><div className="ac-wrap">
      <div className="mission-heading"><p className="ac-eyebrow">What We Do</p><h2>Deploy Capability.</h2></div>
      <div className="mission-cap-grid">{capabilities.map(([title,desc,id,kind],i)=><Link href={"/services#"+id} className="ac-visual-card mission-cap" key={id}>
        <div className="ac-card-art"><IsometricArt kind={kind}/><span className="ac-card-index">0{i+1} / 04</span></div>
        <div className="ac-card-copy"><div><h3>{title}</h3><p>{desc}</p></div><ArrowUpRight size={17} aria-hidden="true"/></div>
      </Link>)}</div>
    </div></section>
    <section id="approach" className="ac-section"><div className="ac-wrap">
      <div className="mission-heading"><h2>How We Work</h2></div>
      <div className="mission-steps">{steps.map(([title,desc],i)=><article key={title}><span>0{i+1}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
    </div></section>
    <section className="ac-section mission-principle"><div className="ac-wrap mission-split">
      <div><p className="ac-eyebrow">Principle</p><h2>Close to the problem.</h2></div>
      <p>The best engineering happens where decisions are made and consequences are real.</p>
    </div></section>
    <section className="ac-section"><div className="ac-wrap mission-split">
      <h2>About Archangel.</h2><div className="mission-about-copy"><p>Based in Bangkok, ARCHANGEL helps organizations navigate complexity through embedded engineering and technical execution.</p><p>We work across AI, software, automation, infrastructure, and operations.</p></div>
    </div></section>
    <section className="ac-section mission-closing" id="plans"><div className="ac-wrap mission-split">
      <div><h2>Capability over consultancy.</h2><p>When the mission matters, Archangel deploys.</p></div>
      <div className="mission-closing-actions"><Link href={bookingHref} className="ac-button" data-cta="mission-closing">Start a Mission <ArrowUpRight size={16} aria-hidden="true"/></Link><Link href="/implementation-partners#plans" className="ac-secondary">Implementation partnerships <ArrowUpRight size={14} aria-hidden="true"/></Link></div>
    </div></section>
  </main>;
}
