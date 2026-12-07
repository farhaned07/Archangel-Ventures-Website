import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { bookingHref } from "@/lib/site";
import styles from "./partners.module.css";

export const metadata: Metadata = {
  title: "International Implementation Partnerships | Archangel",
  description: "Embedded forward-deployed engineering for AI platforms, SaaS companies and technology consultancies. Monthly and annual implementation partnerships from Bangkok.",
  alternates: { canonical: "/implementation-partners" },
  openGraph: { title: "Implementation Partnerships | Archangel", description: "You sell the solution. We get it into production.", url: "/implementation-partners" },
};

const plans = [
  { name: "Embedded", monthly: "$5,000", annual: "$55,000", savings: "$5,000", hours: 60, description: "Additional engineering capacity for a defined customer implementation backlog.", features: ["AI agent deployment and systems integration", "Custom APIs and backend engineering", "Customer implementation support", "Testing, monitoring and maintenance", "Weekly delivery reports", "White-label delivery available"] },
  { name: "Dedicated", monthly: "$12,000", annual: "$135,000", savings: "$9,000", hours: 180, description: "A dedicated delivery workstream for growing technology companies.", features: ["Everything in Embedded", "Named implementation lead", "Multiple customer deployments within agreed capacity", "Technical discovery and solution design", "Customer-facing technical support", "Priority delivery planning"] },
  { name: "Managed", monthly: "$25,000", annual: "$285,000", savings: "$15,000", hours: 400, description: "A managed implementation function operating alongside your business.", features: ["Everything in Dedicated", "Multidisciplinary engineering capacity", "Implementation ownership within agreed scope", "Customer onboarding and architecture", "Deployment and operational handover", "Service levels agreed in contract"] },
];

const steps = [
  ["01", "Establish fit", "Discuss your product, customer pipeline, integration needs and delivery constraints."],
  ["02", "Prove delivery", "Scope a paid implementation sprint with acceptance criteria before committing to ongoing capacity."],
  ["03", "Embed and operate", "Agree a backlog, access controls, owners, reporting cadence and engineering allocation."],
  ["04", "Expand with demand", "Review delivery evidence and increase capacity when your customer pipeline requires it."],
];

export default function ImplementationPartnersPage() {
  return <main id="main-content" className="adv-site arch-partners">
    <section className="adv-service-hero">
      <div className="adv-shell">
        <span className="adv-eyebrow">ARCHANGEL / IMPLEMENTATION PARTNERSHIPS</span>
        <h1>Your customer.<br/><em>Our implementation engineering.</em></h1>
        <p>For AI and software companies with signed customers and a delivery backlog. We take on agreed customer integrations, AI agent deployments, testing and handover—under your brand when required.</p>
        <div className="adv-actions">
          <Link href={bookingHref} className="adv-button adv-button-black" data-cta="partner-hero">Discuss your backlog <ArrowUpRight size={17}/></Link>
          <a href="#plans" className="adv-text-button">See pricing and plans <ArrowUpRight size={17}/></a>
        </div>
        <div className={styles.audience}><span className="adv-marker">BUILT FOR</span><span>AI technology providers</span><span>Enterprise SaaS</span><span>Automation agencies</span><span>Technology consultancies</span></div>
      </div>
    </section>
    <section className={styles.section} id="offer-stack">
      <div className="adv-shell">
        <div className="adv-heading-row"><div><span className="adv-marker">01 / THE IMPLEMENTATION OFFER</span><h2>From signed customer<br/>to working system.</h2></div><p>Six concrete deliverables in every partnership. We agree the backlog, capacity and acceptance criteria with your technical owner before work begins.</p></div>
        <div className={styles.stack}>
          {[
            ["01","Customer discovery & deployment blueprint","A scoped implementation plan, integration map, dependencies and acceptance criteria."],
            ["02","Customer-specific engineering","Configured AI agents, API integrations, workflow logic and backend changes agreed in the backlog."],
            ["03","Evaluation & release readiness","Representative test cases, regression checks, documented exceptions and a release checklist."],
            ["04","Production rollout & handover","Agreed deployment, configuration documentation, runbook and handover to the designated system owner."],
            ["05","Ongoing engineering support","Triage, fixes, monitoring improvements and backlog delivery within reserved hours and agreed response windows."],
            ["06","Partner delivery management","Weekly report covering shipped work, remaining capacity, blockers and next milestones; white-label participation by agreement."],
          ].map(([n,t,d])=><article key={n}><span className="adv-marker">{n} / 06</span><h3>{t}</h3><p>{d}</p></article>)}
        </div>
        <div className={styles.fit}><div><span className="adv-marker">A CONCRETE FIRST ENGAGEMENT</span><h3>One customer. One workflow. One agreed milestone.</h3><p>Example: connect a voice AI agent to a customer's CRM and booking system, test representative calls, and hand over a deployment runbook. The scope and timing depend on access, complexity and acceptance criteria.</p></div><div><span className="adv-marker">PAID IMPLEMENTATION SPRINT</span><h3>From $2,500</h3><p>Start with a bounded paid sprint before committing to monthly or annual capacity. No automatic renewal. Fixed scope and fee agreed before work begins.</p><Link href={bookingHref} className="adv-button adv-button-black" data-cta="partner-sprint">Scope your first deployment <ArrowUpRight size={17}/></Link></div></div>
        <p className={styles.note}>Best fit: technology providers with an existing product, paying customers or signed deployment commitments, a technical owner and budget for implementation. Not a lead-generation service, unlimited development subscription or guaranteed deployment count. Delivery milestones, capacity and acceptance criteria are agreed before work begins.</p>
      </div>
    </section>
    <section className={styles.section} id="plans">
      <div className="adv-shell">
        <div className="adv-heading-row"><div><span className="adv-marker">02 / ENGAGEMENT MODELS</span><h2>Choose your<br/>delivery capacity.</h2></div><p>Choose how much of your implementation backlog we take on. Every plan includes the offer stack within agreed capacity. All prices are in USD.</p></div>
        <div className={styles.plans}>
          {plans.map((plan, i) => <article key={plan.name} className={styles.plan}>
            <span className={styles.kicker}>0{i+1} / IMPLEMENTATION PARTNER</span>
            <h3>{plan.name}</h3><p className={styles.description}>{plan.description}</p>
            <div className={styles.priceBlock}><span>MONTHLY ENGAGEMENT</span><div><strong>{plan.monthly}</strong> / month</div><small>Month-to-month, billed monthly</small></div>
            <div className={styles.annual}><span>ANNUAL ENGAGEMENT</span><div><strong>{plan.annual}</strong> / year</div><small>Paid upfront · Save {plan.savings} vs. 12 monthly payments</small></div>
            <p className={styles.capacity}>Up to {plan.hours} hours per month · {plan.hours*12} hours over 12 months</p>
            <ul>{plan.features.map(feature=><li key={feature}><Check size={16} aria-hidden="true"/><span>{feature}</span></li>)}</ul>
            <Link href={bookingHref} className="adv-button adv-button-white" data-cta={`partner-${plan.name.toLowerCase()}`}>Discuss {plan.name.toLowerCase()} <ArrowUpRight size={17}/></Link>
          </article>)}
        </div>
        <p className={styles.note}>Annual plans reserve monthly capacity for a 12-month term with locked pricing and quarterly planning. Capacity is allocated monthly; rollover, additional work, response times, taxes and payment terms are agreed in the contract. Third-party infrastructure and usage fees are excluded. Engagements are subject to availability and a signed scope of work.</p>
      </div>
    </section>
    <section className="adv-method">
      <div className="adv-shell">
        <div className="adv-method-heading"><span className="adv-marker">03 / HOW WE WORK</span><h2>From first sprint.<br/><em>To long-term delivery.</em></h2><p>Keep your customer relationships while we work with your team on the engineering behind them.</p></div>
        <div className="adv-steps">{steps.map(([no,title,desc])=><div className="adv-step" key={no}><span>{no} / 04</span><h3>{title}</h3><p>{desc}</p></div>)}</div>
        <div className="adv-method-foot"><span><Check size={14}/> Defined acceptance criteria</span><span><Check size={14}/> Weekly reporting</span><span><Check size={14}/> Model-independent engineering</span></div>
      </div>
    </section>
    <section className={styles.section}>
      <div className="adv-shell">
        <div className="adv-heading-row"><div><span className="adv-marker">04 / COMMERCIAL CLARITY</span><h2>Before we<br/>start.</h2></div><p>Clear boundaries make long-term partnerships work.</p></div>
        <div className={styles.faq}>
          {[
            ["Can you work under our brand?", "Yes. White-label delivery and customer-facing participation can be agreed in the engagement, including confidentiality and communication protocols."],
            ["How do you handle customer data and access?", "We agree access permissions, data-handling requirements, confidentiality and security responsibilities before work begins."],
            ["What happens when we need more capacity?", "We review the backlog and agree a scope adjustment or move to a larger engagement. Extra hours are not automatically included."],
            ["Who owns the deliverables?", "Intellectual property, pre-existing components, licensing and handover obligations are specified in the signed agreement."],
            ["Is there a smaller first engagement?", "Yes. Start with a paid, bounded implementation sprint. We agree the price and success criteria before work begins."],
          ].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </div>
    </section>
    <section className="adv-contact"><div className="adv-shell adv-contact-wrap"><span className="adv-marker">05 / START HERE</span><h2>Bring us your<br/><em>next deployment.</em></h2><div className="adv-contact-row"><p>Tell us about your product, customer deployments and the engineering capacity you need. We will define the right first engagement together.</p><Link href={bookingHref} className="adv-button adv-button-white" data-cta="partner-bottom">Book a partnership call <ArrowUpRight size={18}/></Link></div><div className="adv-contact-bottom"><span>ARCHANGEL COMPANY LIMITED · BANGKOK, THAILAND</span><span>INDEPENDENT BY DESIGN</span></div></div></section>
  </main>;
}
