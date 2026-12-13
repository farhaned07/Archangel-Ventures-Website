import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { bookingHref } from "@/lib/site";

export function Mark({className=""}:{className?:string}) {
  return <svg className={className} width="20" height="18" viewBox="0 0 20 18" fill="none" aria-hidden="true"><path d="M1.5 16.5 10 1.5l8.5 15" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>;
}
export function Index({number,children}:{number:string;children:React.ReactNode}) {
  return <div className="ag-index"><Mark/><span>{number}</span><span className="ag-index-rule"/><span>{children}</span></div>;
}
export function MissionLink({children="Start a Mission",href=bookingHref,secondary=false,cta="start-mission"}:{children?:React.ReactNode;href?:string;secondary?:boolean;cta?:string}) {
  return <Link href={href} className={secondary?"ag-link":"ag-button"} data-cta={cta}>{children}<ArrowUpRight size={17} strokeWidth={1.6} aria-hidden="true"/></Link>;
}
export function ClosingMission() {
  return <section className="ag-end"><div className="ag-shell ag-end-inner"><div><Index number="↗">NEXT / DEPLOYMENT</Index><h2>Complex mission?</h2><p>Let’s discuss the objective.</p><MissionLink/></div><Mark className="ag-end-mark"/></div></section>;
}
