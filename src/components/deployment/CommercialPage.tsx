import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { bookingHref } from "@/lib/site";
import styles from "@/app/implementation-partners/partners.module.css";

const stack = [
 ["Scope","Clear deployment blueprint and acceptance criteria"],
 ["Build","AI agents, APIs, and CRM integrations"],
 ["Test","Evaluation, regression, and release checks"],
 ["Deploy","Production rollout + documentation"],
 ["Support","Monitoring, fixes, and backlog"],
 ["Manage","Weekly reporting and white-label option"],
];
const plans = [
 {name:"Embedded", monthly:"$5,000", annual:"$55,000", savings:"$5,000", hours:60, text:"One focused backlog.", extra:"Shared delivery capacity"},
 {name:"Dedicated", monthly:"$12,000", annual:"$135,000", savings:"$9,000", hours:180, text:"Multiple customer deployments.", extra:"Named implementation lead"},
 {name:"Managed", monthly:"$25,000", annual:"$285,000", savings:"$15,000", hours:400, text:"We become your external implementation team.", extra:"Multidisciplinary delivery team"},
];

export function CommercialPage() {
 return <main id="main-content" className={`adv-site ${styles.site}`}>
  <section className={styles.hero}>
   <div className="adv-shell">
    <p className={styles.eyebrow}>FORWARD-DEPLOYED ENGINEERING · BANGKOK</p>
    <h1>You sell AI.<br/><em>We make it work for your customers.</em></h1>
    <p className={styles.lead}>We take your product, deploy it into real customer environments, integrate it with their systems, and hand it over working — under your brand if you want.</p>
    <p className={styles.priceLead}>From <strong>$5,000/month</strong></p>
    <div className={styles.actions}><Link href={bookingHref} className="adv-button adv-button-black" data-cta="commercial-hero">Book a 15-minute call <ArrowUpRight size={17}/></Link><a href="#plans">See plans <ArrowUpRight size={16}/></a></div>
    <div className={styles.trust}>Built for AI platforms, SaaS companies, and automation agencies.<br/>Thailand BOI promoted · Independent engineering</div>
   </div>
  </section>
  <section id="approach" className={styles.section}>
   <div className="adv-shell" id="offer-stack">
    <h2>What you get.</h2>
    <p className={styles.sub}>One engineering partner.<br/>From signed deal to live system.</p>
    <div className={styles.stack}>{stack.map(([title,desc])=><div key={title}><Check size={18} aria-hidden="true"/><div><h3>{title}</h3><p>{desc}</p></div></div>)}</div>
    
   </div>
  </section>
  <section id="plans" className={styles.section}>
   <div className="adv-shell">
    <h2>Pricing.</h2><p className={styles.sub}>All plans include the full service stack above. Prices in USD.</p>
    <div className={styles.plans}>{plans.map(plan=><article className={styles.plan} key={plan.name}>
     <h3>{plan.name}</h3><p>{plan.text}</p>
     <div className={styles.monthly}><strong>{plan.monthly}</strong><span> / month</span></div>
     <div className={styles.annual}><strong>{plan.annual}</strong><span> / year</span><small>Paid upfront · Save {plan.savings}</small></div>
     <ul><li><Check size={15}/> Up to {plan.hours} hours/month</li></ul>
     <Link href={bookingHref} className="adv-button adv-button-black" data-cta={`commercial-${plan.name.toLowerCase()}`}>Discuss {plan.name.toLowerCase()} <ArrowUpRight size={16}/></Link>
    </article>)}</div>
    <details className={styles.details}><summary>Capacity, billing and contract terms</summary><p>Monthly plans are billed monthly. Annual plans are paid upfront, with locked pricing, quarterly planning and monthly capacity allocation. Rollover, additional hours, taxes, support windows, data access, IP and service levels are agreed in the contract. Infrastructure and model usage fees are excluded. Subject to availability and signed scope. No guaranteed deployment count.</p></details>
   </div>
  </section>
  <section className={styles.section}>
   <div className="adv-shell"><div className={styles.sprint}>
    <div><p className={styles.eyebrow}>START SMALL</p><h2>Start with one customer.</h2><p>Fixed-scope implementation sprint.</p></div>
    <div><p className={styles.eyebrow}>PAID IMPLEMENTATION SPRINT</p><h3>From $2,500</h3><p>Clear milestones. No lock-in.</p><Link href={bookingHref} className="adv-button adv-button-white" data-cta="commercial-sprint">Talk to us about a pilot <ArrowUpRight size={16}/></Link></div>
   </div></div>
  </section>
  <section className={styles.closing}><div className="adv-shell"><div className={styles.secondary}><Link href="/work">Engineering work ↗</Link><Link href="/services">Direct enterprise projects ↗</Link><Link href="/company">About Archangel ↗</Link></div></div></section>
 </main>;
}
