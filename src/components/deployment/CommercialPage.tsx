import Link from "next/link";
import { ArrowUpRight, ArrowDown, Box, Workflow, CheckCircle2 } from "lucide-react";
import { bookingHref } from "@/lib/site";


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
 return <main id="main-content" className="arch-commercial">
  <section className="ac-hero"><div className="ac-wrap ac-hero-grid">
   <div>
    <p className="ac-eyebrow">FORWARD-DEPLOYED ENGINEERING · BANGKOK</p>
    <h1>You sell AI.<br/><span>We make it work for your customers.</span></h1>
    <p className="ac-lead">We take your product, deploy it into real customer environments, integrate it with their systems, and hand it over working — under your brand if you want.</p>
    <p className="ac-price">From <strong>$5,000/month</strong></p>
    <div className="ac-actions"><Link href={bookingHref} className="ac-button" data-cta="commercial-hero">Book a 15-minute call <ArrowUpRight size={15}/></Link><a href="#plans" className="ac-secondary">See plans <ArrowDown size={14}/></a></div>
    <p className="ac-trust">Built for AI platforms, SaaS companies, and automation agencies.</p>
   </div>
   <aside className="ac-diagram" aria-label="Illustrative implementation process">
    <div className="ac-diagram-head"><span>Implementation / workflow</span><span>01—03</span></div>
    <div className="ac-diagram-body">
     <div className="ac-node"><span className="ac-symbol"><Box size={17}/></span><div><b>Your AI product</b><small>Agents · software · APIs</small></div></div><div className="ac-connector"/>
     <div className="ac-node"><span className="ac-symbol"><Workflow size={17}/></span><div><b>Archangel engineering</b><small>Scope · build · test · deploy</small></div></div><div className="ac-connector"/>
     <div className="ac-node ac-final"><span className="ac-symbol"><CheckCircle2 size={17}/></span><div><b>Customer environment</b><small>Integrated · tested · handed over</small></div></div>
    </div><div className="ac-diagram-foot">REFERENCE WORKFLOW · NOT A LIVE CUSTOMER SYSTEM</div>
   </aside>
  </div></section>
  <section id="approach" className="ac-section"><div className="ac-wrap" id="offer-stack">
   <div className="ac-section-title"><h2>What you get</h2><p>One engineering partner. From signed deal to live system.</p></div>
   <div className="ac-stack">{stack.map(([title,desc],i)=><article className="ac-item" key={title}><span className="ac-num">{String(i+1).padStart(2,"0")}</span><div><h3>{title}</h3><p>{desc}</p></div></article>)}</div>
  </div></section>
  <section id="plans" className="ac-section"><div className="ac-wrap">
   <div className="ac-section-title"><h2>Pricing</h2><p>All plans include the full service stack above. USD.</p></div>
   <div className="ac-plans">{plans.map(plan=><article className="ac-plan" key={plan.name}>
    <h3>{plan.name}</h3><div className="ac-amount">{plan.monthly}<small> / mo</small></div>
    <div className="ac-annual">{plan.annual} / yr</div><div className="ac-annual-note">Paid upfront · Save {plan.savings}</div>
    <div className="ac-capacity">Up to {plan.hours} hours/month.</div><p>{plan.text}</p>
    <Link href={bookingHref} className="ac-button ac-outline" data-cta={`commercial-${plan.name.toLowerCase()}`}>Discuss {plan.name} <ArrowUpRight size={14}/></Link>
   </article>)}</div>
   <details className="ac-terms"><summary>Capacity, billing and contract terms</summary><p>Monthly plans are billed monthly. Annual plans are paid upfront, with locked pricing, quarterly planning and monthly capacity allocation. Rollover, additional hours, taxes, support windows, data access, IP and service levels are agreed in the contract. Infrastructure and model usage fees are excluded. Subject to availability and signed scope. No guaranteed deployment count.</p></details>
  </div></section>
  <section className="ac-section"><div className="ac-wrap"><div className="ac-pilot"><div><h2>Start with one customer.</h2><p>Fixed-scope implementation sprint.</p><p className="ac-pilot-price">From $2,500.</p><p>Clear milestones. No lock-in.</p></div><Link href={bookingHref} className="ac-button" data-cta="commercial-sprint">Talk to us about a pilot <ArrowUpRight size={15}/></Link></div></div></section>
 </main>;
}
