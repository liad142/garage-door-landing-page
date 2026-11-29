import type { Metadata, Viewport } from "next";
import Image from "next/image";
import { Bricolage_Grotesque, Public_Sans } from "next/font/google";
import { chimney, CHIMNEY_URL } from "@/data/chimney";
import EstimateForm from "@/components/chimney/EstimateForm";
import { Check, Clock, Logo, Phone, Shield, Tag } from "@/components/chimney/Icons";
import "./chimney.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--dca-display",
  display: "swap",
});

const body = Public_Sans({
  subsets: ["latin"],
  variable: "--dca-body",
  display: "swap",
});

const title = "Chimney Sweep, Chimney Repair & Air Duct Cleaning in DC, MD & VA | DMV Chimney & Airduct";
const description =
  "Chimney sweeps and inspections, chimney repair, air duct cleaning and dryer vent cleaning in Washington DC, Maryland and Virginia. Licensed and insured. Same-day appointments, 7 days a week. Free estimates.";

export const metadata: Metadata = {
  title,
  description,
  ...(CHIMNEY_URL
    ? { metadataBase: new URL(CHIMNEY_URL), alternates: { canonical: "/" } }
    : {}),
  openGraph: {
    title,
    description,
    type: "website",
    siteName: chimney.name,
    locale: "en_US",
    ...(CHIMNEY_URL ? { url: "/" } : {}),
    images: [{ url: "/images/chimney/hero.jpg", width: 2000, height: 1333, alt: "A lit fireplace in a living room" }],
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

const factIcons = [Shield, Clock, Tag];

function jsonLd() {
  const areaServed = [
    { "@type": "City", name: "Washington, DC" },
    { "@type": "State", name: "Maryland" },
    { "@type": "State", name: "Virginia" },
    ...chimney.areas
      .slice(1)
      .flatMap((a) =>
        a.places.map((p) => ({ "@type": "City", name: `${p}, ${a.region === "Maryland" ? "MD" : "VA"}` })),
      ),
  ];
  const business = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": CHIMNEY_URL ? `${CHIMNEY_URL}/#business` : undefined,
    name: chimney.name,
    description,
    url: CHIMNEY_URL || undefined,
    image: CHIMNEY_URL ? `${CHIMNEY_URL}/images/chimney/hero.jpg` : undefined,
    telephone: chimney.phone,
    areaServed,
    knowsAbout: [
      "Chimney sweeping",
      "Chimney inspection",
      "Chimney repair",
      "Chimney caps",
      "Chimney crowns",
      "Flue liners",
      "Tuckpointing",
      "Air duct cleaning",
      "Dryer vent cleaning",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Chimney, air duct and dryer vent services",
      itemListElement: chimney.services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.answer,
          serviceType: s.title,
          areaServed,
        },
      })),
    },
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: chimney.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  return JSON.stringify([business, faq]).replace(/</g, "\\u003c");
}

function CallButton({ label, className = "" }: { label?: string; className?: string }) {
  return (
    <a className={`dca-btn dca-btn-call ${className}`} href={`tel:${chimney.phone}`}>
      <Phone />
      <span>{label ?? `Call ${chimney.phoneDisplay}`}</span>
    </a>
  );
}

export default function ChimneyPage() {
  return (
    <div className={`dca ${display.variable} ${body.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd() }} />
      <a className="dca-skip" href="#main">
        Skip to content
      </a>

      <header className="dca-top">
        <div className="dca-top-inner">
          <a className="dca-brand" href="#main" aria-label={`${chimney.name}, back to top`}>
            <Logo />
            <span>
              DMV Chimney <span className="dca-amp">&amp;</span> Airduct
            </span>
          </a>
          <nav className="dca-nav" aria-label="Main">
            <a href="#services">Services</a>
            <a href="#how-it-works">How it works</a>
            <a href="#service-area">Service area</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a className="dca-top-phone" href={`tel:${chimney.phone}`}>
            <Phone />
            <span>{chimney.phoneDisplay}</span>
          </a>
        </div>
      </header>

      <main id="main">
        <section className="dca-hero" aria-labelledby="dca-h1">
          <div className="dca-hero-copy">
            <p className="dca-hero-kicker">Serving Washington DC, Maryland and Virginia</p>
            <h1 id="dca-h1">Chimney sweeps, chimney repair and air duct cleaning</h1>
            <p className="dca-lede">
              One licensed and insured crew for the chimney, the air ducts and the dryer vent.
              Call today and we can often be there today.
            </p>
            <div className="dca-actions">
              <CallButton />
              <a className="dca-btn dca-btn-ghost" href="#estimate">
                Get a free estimate
              </a>
            </div>
            <ul className="dca-facts">
              {chimney.facts.map((fact, i) => {
                const Icon = factIcons[i];
                return (
                  <li key={fact}>
                    <Icon />
                    {fact}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="dca-hero-media">
            <div className="dca-arch">
              <Image
                src="/images/chimney/hero.jpg"
                alt="A wood fire burning in a brick fireplace in a living room with leather armchairs"
                fill
                priority
                sizes="(min-width: 960px) 46vw, 100vw"
              />
            </div>
          </div>
        </section>

        <nav className="dca-jump" aria-label="Services">
          {chimney.services.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              <strong>{s.title}</strong>
              <span>{s.short}</span>
            </a>
          ))}
        </nav>

        <section className="dca-services" id="services" aria-labelledby="dca-services-title">
          <div className="dca-section-head">
            <h2 id="dca-services-title">What we clean and repair</h2>
            <p>
              Four jobs, all about keeping smoke, heat and air moving the right way through your
              house.
            </p>
          </div>

          {chimney.services.map((s, i) => (
            <article
              key={s.id}
              id={s.id}
              className={`dca-service ${i % 2 ? "dca-service-flip" : ""}`}
              aria-labelledby={`${s.id}-title`}
            >
              <div className="dca-service-media">
                <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width: 960px) 44vw, 100vw" />
              </div>
              <div className="dca-service-copy">
                <h3 id={`${s.id}-title`}>{s.title}</h3>
                <p className="dca-answer">{s.answer}</p>
                <div className="dca-service-lists">
                  <div>
                    <h4>What&rsquo;s included</h4>
                    <ul className="dca-checks">
                      {s.includes.map((item) => (
                        <li key={item}>
                          <Check />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4>{s.signsTitle}</h4>
                    <ul className="dca-signs">
                      {s.signs.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <a className="dca-textlink" href={`tel:${chimney.phone}`}>
                  Call about {s.title.toLowerCase()}
                </a>
              </div>
            </article>
          ))}
        </section>

        <section className="dca-how" id="how-it-works" aria-labelledby="dca-how-title">
          <div className="dca-section-head">
            <h2 id="dca-how-title">How a visit works</h2>
            <p>No pressure and no surprises. You know the price before anything is done.</p>
          </div>
          <ol className="dca-steps">
            {chimney.steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="dca-why" aria-labelledby="dca-why-title">
          <div className="dca-section-head">
            <h2 id="dca-why-title">Why it&rsquo;s worth doing</h2>
            <p>Chimneys and dryer vents are two of the most common places a house fire starts.</p>
          </div>
          <div className="dca-why-grid">
            {chimney.why.map((w) => (
              <figure key={w.figure}>
                <p className="dca-why-figure">{w.figure}</p>
                <blockquote>{w.text}</blockquote>
                <figcaption>
                  Source:{" "}
                  <a href={w.source.href} target="_blank" rel="noopener noreferrer">
                    {w.source.label}
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="dca-area" id="service-area" aria-labelledby="dca-area-title">
          <div className="dca-area-media">
            <Image
              src="/images/chimney/area.jpg"
              alt="A row of colorful Washington DC rowhouses"
              fill
              sizes="(min-width: 960px) 40vw, 100vw"
            />
          </div>
          <div className="dca-area-copy">
            <h2 id="dca-area-title">Where we work</h2>
            <p>
              We cover Washington DC and the Maryland and Virginia suburbs around it. Not sure if
              you&rsquo;re in range? Call with your address.
            </p>
            <div className="dca-area-cols">
              {chimney.areas.map((a) => (
                <div key={a.region}>
                  <h3>{a.region}</h3>
                  <ul>
                    {a.places.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="dca-estimate" id="estimate" aria-labelledby="dca-estimate-title">
          <div className="dca-estimate-copy">
            <h2 id="dca-estimate-title">Get a free estimate</h2>
            <p>
              Leave your name and number and we&rsquo;ll call you back. In a hurry? Call now. We book
              same-day appointments, 7 days a week.
            </p>
            <a className="dca-phone-big" href={`tel:${chimney.phone}`}>
              <Phone />
              {chimney.phoneDisplay}
            </a>
          </div>
          <div className="dca-estimate-card">
            <EstimateForm />
          </div>
        </section>

        <section className="dca-faq" id="faq" aria-labelledby="dca-faq-title">
          <div className="dca-section-head">
            <h2 id="dca-faq-title">Common questions</h2>
          </div>
          <div className="dca-faq-list">
            {chimney.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="dca-closer" aria-labelledby="dca-closer-title">
          <h2 id="dca-closer-title">Fireplace, vents or dryer acting up?</h2>
          <p>Call now. Same-day appointments, 7 days a week.</p>
          <CallButton />
        </section>
      </main>

      <footer className="dca-footer">
        <div className="dca-footer-inner">
          <div>
            <a className="dca-brand" href="#main">
              <Logo />
              <span>
                DMV Chimney <span className="dca-amp">&amp;</span> Airduct
              </span>
            </a>
            <p>
              Chimney sweeps, chimney repair, air duct cleaning and dryer vent cleaning in
              Washington DC, Maryland and Virginia. Licensed and insured.
            </p>
          </div>
          <div>
            <h2>Services</h2>
            <ul>
              {chimney.services.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Call us</h2>
            <p>
              <a className="dca-footer-phone" href={`tel:${chimney.phone}`}>
                {chimney.phoneDisplay}
              </a>
              <br />
              Same-day appointments, 7 days a week
            </p>
          </div>
        </div>
        <p className="dca-copyright">
          &copy; {new Date().getFullYear()} {chimney.name}
        </p>
      </footer>

      <a className="dca-callbar" href={`tel:${chimney.phone}`}>
        <Phone />
        Call {chimney.phoneDisplay}
      </a>
    </div>
  );
}
