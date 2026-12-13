import type { Metadata } from "next";
import { ArrowUpRight, CalendarDays, Video } from "lucide-react";
import Link from "next/link";
import { emailHref, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Start a Mission | Archangel",
  description:
    "Book a free 15-minute fit call with Archangel about your AI implementation, software product, prototype or digital platform project.",
  alternates: {
    canonical: "/book",
  },
  robots: {
    index: false,
    follow: true,
  },
};

import { SectionLabel } from "@/components/editorial/Elements";
export default function BookPage() {
  return (
    <main id="main-content" className="interior">
      <section className="page-hero page-shell split-hero">
        <div>
          <Link href="/" className="route-breadcrumb">
            Archangel / Start a Mission
          </Link>
          <SectionLabel number="01">Free 15-minute fit call</SectionLabel>
          <h1>
            Start a Mission.
          </h1>
          <p className="hero-deck">
            A 15-minute conversation to understand your mission, constraints and next step.
          </p>
          <div className="booking-meta">
            <span>
              <CalendarDays size={18} aria-hidden="true" />
              15 minutes
            </span>
            <span>
              <Video size={18} aria-hidden="true" />
              Google Meet
            </span>
          </div>
        </div>
        <div className="booking-panel">
          <SectionLabel number="↗">Choose your time</SectionLabel>
          <h2>Choose a time.</h2>
          <p>
            Your call is with Farhan Sabbir,
            <br />
            Founder & Executive Director.
          </p>
          {site.calendarBookingUrl && (
            <a
              href={site.calendarBookingUrl}
              target="_blank"
              rel="noreferrer"
              className="button-primary"
              data-cta="calendar-booking"
            >
              See available times
              <ArrowUpRight size={19} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          <p>
            Meeting details are included in your calendar invitation.
          </p>
          <a href={emailHref} className="text-link" data-cta="booking-email">
            Arrange by email
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </section>
      <section className="page-shell section-grid">
        <div>
          <SectionLabel number="02">Before the call</SectionLabel>
          <h2>Define the mission.</h2>
        </div>
        <div className="prose">
          <p>
            The challenge. The environment. The outcome.
          </p>
          <p>
            No presentation or sensitive documents required.
          </p>
          <p>Archangel Company Limited · Bangkok · Thailand BOI promoted</p>
        </div>
      </section>
    </main>
  );
}
