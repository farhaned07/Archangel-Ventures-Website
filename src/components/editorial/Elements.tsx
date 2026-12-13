import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { bookingHref } from "@/lib/site";

export function SectionLabel({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <p className="section-label">
      <span>{number}</span>
      {children}
    </p>
  );
}

export function TextLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className="text-link">
      {children}
      <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}

export function Closing({
  title = "Capability over consultancy.",
}: {
  title?: string;
}) {
  return (
    <section className="closing">
      <div className="page-shell closing-grid">
        <div>
          <SectionLabel number="↗">Start a Mission</SectionLabel>
          <h2>{title}</h2>
        </div>
        <div className="closing-action">
          <p>
            When the mission matters, Archangel deploys.
          </p>
          <Link
            href={bookingHref}
            className="button-primary"
            data-cta="closing-opportunity-call"
          >
            Start a Mission
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
