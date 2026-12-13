import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { absoluteUrl, site } from "@/lib/site";
import {
  Closing,
  SectionLabel,
  TextLink,
} from "@/components/editorial/Elements";

export const metadata: Metadata = {
  title: "Archangel Company Limited | Bangkok",
  description:
    "Archangel Company Limited is a Bangkok-based, Thailand-registered and BOI-promoted software and AI company led by founder Farhan Sabbir.",
  alternates: {
    canonical: "/company",
  },
  openGraph: {
    title: "Archangel Company Limited | Bangkok, Thailand",
    description:
      "Forward deployed engineering. Bangkok · Southeast Asia.",
    url: "/company",
    type: "website",
    locale: "en_TH",
    siteName: "Archangel",
  },
};

const companyPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${absoluteUrl("/company")}#about`,
  url: absoluteUrl("/company"),
  name: "Archangel Company Limited | Bangkok, Thailand",
  mainEntity: {
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.legalName,
    alternateName: site.name,
    legalName: site.legalName,
    url: site.url,
    foundingDate: "2023-10-05",
    disambiguatingDescription:
      "Thailand-registered software and AI company based in Bangkok.",
    identifier: {
      "@type": "PropertyValue",
      propertyID: "Thailand DBD company registration",
      value: site.companyRegistrationNumber,
    },
    sameAs: [
      site.companyLinkedinUrl,
      site.businessRegistryUrl,
      site.googleBusinessProfileUrl,
    ],
    hasMap: site.googleBusinessProfileUrl,
    founder: {
      "@type": "Person",
      "@id": `${site.url}/#farhan-sabbir`,
      name: "Farhan Sabbir",
      url: absoluteUrl("/farhan-sabbir"),
      sameAs: [site.linkedinUrl, site.githubUrl],
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.streetAddress,
      addressLocality: "Bangkok",
      postalCode: site.postalCode,
      addressCountry: site.countryCode,
    },
  },
};

export default function CompanyPage() {
  return (
    <main id="main-content" className="interior">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(companyPageSchema) }}
      />
      <section className="page-hero page-shell">
        <SectionLabel number="01">Company / Thailand</SectionLabel>
        <h1>
          Archangel
          <br />
          <span className="muted">Company Limited.</span>
        </h1>
        <p className="hero-deck">
          Engineering capability for critical missions. Based in Bangkok, working across Southeast Asia.
        </p>
        <div className="hero-actions">
          <TextLink href="/services">
            Explore our capabilities
          </TextLink>
          <a
            href={site.googleBusinessProfileUrl}
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            Google Business Profile
            <ArrowUpRight size={16} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={site.businessRegistryUrl}
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            Public company record
            <ArrowUpRight size={16} aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </section>

      <section className="dark-section">
        <div className="page-shell section-grid">
          <div>
            <SectionLabel number="02">Identity</SectionLabel>
            <h2>
              Independent by design.
            </h2>
          </div>
          <div className="prose">
            <p>
              Archangel is a Thailand-registered, BOI-promoted company led by Founder & Executive Director Farhan Sabbir.
            </p>
            <p>
              Our work spans engineering, intelligent systems, integration and automation.
            </p>
            <TextLink href="/farhan-sabbir">Meet Farhan Sabbir</TextLink>
          </div>
        </div>
      </section>

      <section className="company-section page-shell">
        <SectionLabel number="03">Company facts</SectionLabel>
        <dl className="company-facts">
          <div>
            <dt>Legal name</dt>
            <dd>Archangel Company Limited</dd>
          </div>
          <div>
            <dt>Thai registration</dt>
            <dd>{site.companyRegistrationNumber}</dd>
          </div>
          <div>
            <dt>Registered</dt>
            <dd>5 October 2023</dd>
          </div>
          <div>
            <dt>Based in</dt>
            <dd>Bangkok, Thailand</dd>
          </div>
          <div>
            <dt>Founder</dt>
            <dd>
              <Link href="/farhan-sabbir">
                Farhan Sabbir
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </dd>
          </div>
          <div>
            <dt>Primary work</dt>
            <dd>Forward deployed engineering, intelligent systems & integration</dd>
          </div>
        </dl>
      </section>

      <section className="page-shell section-grid">
        <div>
          <SectionLabel number="04">What we do</SectionLabel>
          <h2>
            Close to the problem.
          </h2>
        </div>
        <div className="prose">
          <h3>AI implementation</h3>
          <p>
            Applied intelligence built for operational environments.
          </p>
          <h3>Software products and digital experiences</h3>
          <p>
            Software and systems engineered for real use.
          </p>
          <TextLink href="/work">Explore our work</TextLink>
        </div>
      </section>

      <Closing title="When the mission matters, Archangel deploys." />
    </main>
  );
}
