"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { bookingHref } from "@/lib/site";
import { Mark } from "@/components/mission/Primitives";
const links=[{href:"/",label:"Home"},{href:"/capabilities",label:"Capabilities"},{href:"/missions",label:"Missions"},{href:"/company",label:"Company"}];
export function Navbar(){
 const pathname=usePathname(),[open,setOpen]=useState(false),dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{const d=dialog.current;if(!d)return;if(open){d.showModal();const before=document.body.style.overflow;document.body.style.overflow="hidden";return()=>{d.close();document.body.style.overflow=before;};}d.close();},[open]);
 const close=()=>setOpen(false);
 return <><header className="ag-header"><nav className="ag-shell ag-nav" aria-label="Main navigation"><Link href="/" className="ag-nav-wordmark" aria-label="Archangel home">ΛRCHΛNGEL</Link><div className="ag-nav-links">{links.map(l=><Link key={l.href} href={l.href} aria-current={pathname===l.href?"page":undefined}>{l.label}</Link>)}</div><Link href={bookingHref} className="ag-nav-cta" data-cta="nav-opportunity-call">Start a Mission <ArrowUpRight size={15}/></Link><button className="ag-menu-button" type="button" aria-label="Open navigation" aria-expanded={open} aria-controls="ag-mobile-menu" onClick={()=>setOpen(true)}><Menu size={25} strokeWidth={1.5}/></button></nav></header><dialog ref={dialog} id="ag-mobile-menu" className="ag-mobile-menu" aria-label="Navigation" onCancel={close} onClose={close}><div className="ag-mobile-top"><Link href="/" className="ag-nav-wordmark" onClick={close}>ΛRCHΛNGEL</Link><button type="button" aria-label="Close navigation" onClick={close}><X size={26}/></button></div><nav>{links.map((l,i)=><Link href={l.href} key={l.href} onClick={close}><span>0{i+1}</span>{l.label}<ArrowUpRight size={23}/></Link>)}</nav><Link href={bookingHref} className="ag-button" onClick={close} data-cta="mobile-nav-opportunity-call">Start a Mission <ArrowUpRight size={17}/></Link><p><Mark/> Bangkok · Southeast Asia</p></dialog></>;
}
