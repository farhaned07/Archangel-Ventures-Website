import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { bookingHref } from "@/lib/site";
import styles from "@/app/implementation-partners/partners.module.css";

const stack = [
 ["Scope","Deployment blueprint and acceptance criteria."],
 ["Build","AI agents, custom APIs and CRM integrations."],
 ["Test","Evaluation, regression tests and release checks."],
 ["Deploy","Production rollout, documentation and handover."],
 ["Support","Monitoring, fixes and ongoing backlog delivery."],
 ["Manage","Weekly reports and optional white-label delivery."],
];
const plans = [
 {name:"Embedded", monthly:"$5,000", annual:"$55,000", savings:"$5,000", hours:60, text:"A defined implementation backlog.", extra:"Shared delivery capacity"},
 {name:"Dedicated", monthly:"$12,000", annual:"$135,000", savings:"$9,000", hours:180, text:"Multiple customer deployments.", extra:"Named implementation lead"},
 {name:"Managed", monthly:"$25,000", annual:"$285,000", savings:"$15,000", hours:400, text:"An external implementation function.", extra:"Multidisciplinary delivery team"},
];

export function CommercialPage() {
 return <main id="main-content" className={`adv-site ${styles.site}`}>
  <section className={styles.hero}>
   <div className="adv-shell">
    <p className={styles.eyebrow}>FORWARD-DEPLOYED ENGINEERING · BANGKOK</p>
    <h1>You sell AI.<br/><em>We implement it.</em></h1>
    <p className={styles.lead}>We deploy AI agents and integrate software for your customers, under your brand when needed.</p>
    <p className={styles.priceLead}>From <strong>$5,000/month</strong> or <strong>$55,000/year.</strong></p>
    <div className={styles.actions}><Link href={bookingHref} className="adv-button adv-button-black" data-cta="commercial-hero">Book a 15-minute call <ArrowUpRight size={17}/></Link><a href="#plans">See plans <ArrowUpRight size={16}/></a></div>
    <div className={styles.trust}>For AI platforms, SaaS companies and automation agencies.<br/>Thailand BOI promoted · Independent engineering</div>
   </div>
  </section>
  <section id="approach" className={styles.section}>
   <div className="adv-shell" id="offer-stack">
    <h2>What you get.</h2>
    <p className={styles.sub}>One engineering partner, from signed customer to working system.</p>
    <div className={styles.stack}>{stack.map(([title,desc])=><div key={title}><Check size={18} aria-hidden="true"/><div><h3>{title}</h3><p>{desc}</p></div></div>)}</div>
    <p className={styles.note}>All six services are included within the agreed scope and reserved hours.</p>
   </div>
  </section>
  <section id="plans" className={styles.section}>
   <div className="adv-shell">
    <h2>Choose your capacity.</h2><p className={styles.sub}>Monthly flexibility or a 12-month commitment. USD.</p>
    <div className={styles.plans}>{plans.map(plan=><article className={styles.plan} key={plan.name}>
     <h3>{plan.name}</h3><p>{plan.text}</p>
     <div className={styles.monthly}><strong>{plan.monthly}</strong><span> / month</span></div>
     <div className={styles.annual}><strong>{plan.annual}</strong><span> / year</span><small>Paid upfront · Save {plan.savings}</small></div>
     <ul><li><Check size={15}/> Up to {plan.hours} hours/month</li><li><Check size={15}/> All six implementation services</li><li><Check size={15}/> {plan.extra}</li></ul>
     <Link href={bookingHref} className="adv-button adv-button-black" data-cta={`commercial-${plan.name.toLowerCase()}`}>Discuss {plan.name.toLowerCase()} <ArrowUpRight size={16}/></Link>
    </article>)}</div>
    <details className={styles.details}><summary>Capacity, billing and contract terms</summary><p>Monthly plans are billed monthly. Annual plans are paid upfront, with locked pricing, quarterly planning and monthly capacity allocation. Rollover, additional hours, taxes, support windows, data access, IP and service levels are agreed in the contract. Infrastructure and model usage fees are excluded. Subject to availability and signed scope. No guaranteed deployment count.</p></details>
   </div>
  </section>
  <section className={styles.section}>
   <div className="adv-shell"><div className={styles.sprint}>
    <div><p className={styles.eyebrow}>START SMALL</p><h2>One customer.<br/>One deployment.</h2><p>Try a fixed-scope implementation sprint before committing to a partnership. For example, connect a voice agent to a CRM and booking system, test calls and hand over a runbook.</p></div>
    <div><p className={styles.eyebrow}>PAID IMPLEMENTATION SPRINT</p><h3>From $2,500</h3><p>Agreed milestone. No automatic renewal.</p><Link href={bookingHref} className="adv-button adv-button-white" data-cta="commercial-sprint">Scope a sprint <ArrowUpRight size={16}/></Link></div>
   </div></div>
  </section>
  <section className={styles.closing}><div className="adv-shell"><h2>Have a customer waiting?</h2><Link href={bookingHref} className="adv-button adv-button-black" data-cta="commercial-end">Let's discuss the deployment <ArrowUpRight size={17}/></Link><div className={styles.secondary}><Link href="/work">Engineering work ↗</Link><Link href="/services">Direct enterprise projects ↗</Link><Link href="/company">About Archangel ↗</Link></div></div></section>
 </main>;
}
