export default function Home() {
  const steps = [
    {
      title: "Private Strategy Session",
      description:
        "Discreet consultation to map your legacy, family priorities, and eligibility across premier EU residency programs.",
      detail: "Led by senior partners with 15+ years of cross-border advisory experience.",
    },
    {
      title: "Curated Investment Architecture",
      description:
        "We structure a bespoke portfolio blending property, funds, and strategic business investments aligned with residency requirements.",
      detail: "We coordinate legal, tax, and asset professionals in both Brazil and your target jurisdiction.",
    },
    {
      title: "Residency Secured & Stewardship",
      description:
        "From application to approval, concierge handling of documentation, pre-approval checks, and in-country formalities.",
      detail: "On-going governance to maintain compliance, renewals, and pathways to citizenship.",
    },
  ];

  const destinations = [
    {
      country: "Portugal",
      headline: "Golden Visa Revival",
      body: "Residency via regulated investment funds and cultural patronage structures delivering EU access within 90 days.",
    },
    {
      country: "Spain",
      headline: "Prime Iberian Assets",
      body: "Strategic real estate and business expansion vehicles granting Schengen mobility for your family.",
    },
    {
      country: "Italy",
      headline: "Elective Residency",
      body: "Tailored frameworks combining luxury property acquisition with favorable flat-tax regimes.",
    },
    {
      country: "Greece",
      headline: "Mediterranean Gateway",
      body: "Exclusive hospitality and infrastructure projects with streamlined approvals and attractive yields.",
    },
  ];

  return (
    <main className="relative flex min-h-screen flex-col bg-gradient-to-b from-midnight via-navy to-midnight text-ivory">
      <div className="absolute inset-0 -z-10 bg-grain-overlay opacity-40" />
      <header className="border-b border-white/10">
        <div className="container flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.5em] text-gold/70">
              Residency Capital
            </p>
            <h1 className="font-display text-3xl tracking-tight md:text-4xl">
              Bespoke European Residency for the Brazilian Elite
            </h1>
          </div>
          <div className="flex gap-4 text-sm text-slate/90 md:text-right">
            <div>
              <p className="font-semibold text-gold">€1.9B+</p>
              <p>Capital placed across Europe</p>
            </div>
            <div>
              <p className="font-semibold text-gold">36</p>
              <p>Brazilian families advised in 2023</p>
            </div>
          </div>
        </div>
      </header>

      <section className="border-b border-white/10">
        <div className="container grid gap-12 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="space-y-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm uppercase tracking-[0.3em] text-gold/80">
              Invest · Reside · Belong
            </span>
            <div className="space-y-6">
              <h2 className="font-display text-5xl leading-tight text-ivory">
                Secure your European legacy with a trusted, end-to-end partner.
              </h2>
              <p className="max-w-2xl text-lg text-slate">
                We guide ultra-high-net-worth Brazilians through the most
                prestigious European residency-by-investment programs, aligning
                capital strategy with lifestyle, governance, and succession
                goals.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-gold px-8 py-3 text-sm font-semibold uppercase tracking-wide text-midnight shadow-outline-gold transition hover:bg-gold/90"
              >
                Request Confidential Call
              </a>
              <a
                href="#process"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-3 text-sm font-semibold uppercase tracking-wide text-ivory transition hover:border-gold/60"
              >
                Discover Our Method
              </a>
            </div>
            <div className="grid gap-6 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <p className="font-semibold uppercase tracking-[0.3em] text-gold/70">
                  Trusted by private banks & family offices
                </p>
                <div className="flex gap-4 text-xs text-slate/80">
                  <span>ANBIMA Certified</span>
                  <span>EU Investment Migration Council</span>
                  <span>Dual-licensed advisors</span>
                </div>
              </div>
            </div>
          </div>
          <div className="relative space-y-6">
            <div className="absolute -inset-6 -z-10 rounded-3xl bg-gold/5 blur-2xl" />
            <div className="rounded-3xl border border-gold/30 bg-midnight/80 p-8 shadow-2xl shadow-black/30 backdrop-blur">
              <p className="font-display text-2xl text-gold">
                “Residency Capital orchestrated every detail: fund selection,
                Portuguese tax planning, and even our children&apos;s schooling.
                Their discretion and execution were impeccable.”
              </p>
              <div className="mt-6 text-sm text-slate/80">
                <p className="font-semibold text-ivory">
                  A. Ferreira — São Paulo | Lisbon Programme 2023
                </p>
                <p>Family office principal, diversified industrials</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="border-b border-white/10">
        <div className="container space-y-12 py-16">
          <div className="space-y-4">
            <h3 className="font-display text-4xl text-ivory">Our Process</h3>
            <p className="max-w-3xl text-lg text-slate">
              A disciplined methodology built for precision, confidentiality,
              and speed. Each phase is partner-led with on-the-ground presence
              in Lisbon, Madrid, Rome, and Athens.
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="group rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition hover:border-gold/50 hover:bg-white/[0.08]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-gold/10 font-display text-xl text-gold">
                  {index + 1}
                </div>
                <h4 className="mt-6 font-display text-2xl text-ivory">
                  {step.title}
                </h4>
                <p className="mt-4 text-base text-slate">{step.description}</p>
                <p className="mt-6 border-t border-white/10 pt-4 text-sm text-slate/80">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="destinations" className="border-b border-white/10">
        <div className="container space-y-12 py-16">
          <div className="space-y-4">
            <h3 className="font-display text-4xl text-ivory">
              Flagship Destinations
            </h3>
            <p className="max-w-3xl text-lg text-slate">
              We operate across the most coveted EU jurisdictions, curating
              investment vehicles that protect capital while unlocking global
              mobility for your family.
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            {destinations.map((destination) => (
              <article
                key={destination.country}
                className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-gold/60 hover:bg-white/[0.07]"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs uppercase tracking-[0.5em] text-gold/70">
                    {destination.country}
                  </p>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate/80">
                    Exclusive Access
                  </span>
                </div>
                <h4 className="mt-6 font-display text-3xl text-ivory">
                  {destination.headline}
                </h4>
                <p className="mt-4 text-base text-slate">{destination.body}</p>
                <div className="mt-6 inline-flex items-center gap-2 text-sm text-gold">
                  <span className="h-px w-6 bg-gold/50" />
                  Discreet briefings available
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="pb-20 pt-16">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div className="space-y-6">
            <h3 className="font-display text-4xl text-ivory">
              Request a confidential consultation
            </h3>
            <p className="text-lg text-slate">
              Speak directly with a senior partner based in Europe. Our team
              responds within 12 hours, coordinating secure channels for further
              documentation.
            </p>
            <div className="rounded-3xl border border-gold/30 bg-gold/10 p-8 text-sm text-midnight shadow-outline-gold">
              <p className="font-semibold uppercase tracking-[0.3em]">
                São Paulo & Lisbon Offices
              </p>
              <p className="mt-3 text-midnight/80">
                Rua Haddock Lobo, Jardins · Avenida da Liberdade, Lisboa
              </p>
              <p className="mt-3 text-midnight/80">
                Concierge line: +55 (11) 3500-8892
              </p>
            </div>
          </div>
          <form className="rounded-3xl border border-white/10 bg-white/[0.05] p-10 shadow-2xl shadow-black/20 backdrop-blur">
            <div className="grid gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="text-xs uppercase tracking-[0.35em] text-gold/70"
                >
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Alexandre Ferreira"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-midnight/60 px-4 py-3 text-sm text-ivory placeholder:text-slate/60 focus:border-gold/70 focus:outline-none focus:ring-2 focus:ring-gold/30"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="text-xs uppercase tracking-[0.35em] text-gold/70"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="alexandre@familyoffice.com"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-midnight/60 px-4 py-3 text-sm text-ivory placeholder:text-slate/60 focus:border-gold/70 focus:outline-none focus:ring-2 focus:ring-gold/30"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="text-xs uppercase tracking-[0.35em] text-gold/70"
                >
                  Private Line / WhatsApp
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+55 (11) 9 9999-9999"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-midnight/60 px-4 py-3 text-sm text-ivory placeholder:text-slate/60 focus:border-gold/70 focus:outline-none focus:ring-2 focus:ring-gold/30"
                />
              </div>
              <div>
                <label
                  htmlFor="interest"
                  className="text-xs uppercase tracking-[0.35em] text-gold/70"
                >
                  Interest
                </label>
                <select
                  id="interest"
                  name="interest"
                  className="mt-2 w-full appearance-none rounded-xl border border-white/10 bg-midnight/60 px-4 py-3 text-sm text-ivory focus:border-gold/70 focus:outline-none focus:ring-2 focus:ring-gold/30"
                >
                  <option value="portugal">Portugal Golden Visa</option>
                  <option value="spain">Spain Investor Residency</option>
                  <option value="italy">Italy Elective Residency</option>
                  <option value="greece">Greece Golden Visa</option>
                  <option value="multi">Multi-jurisdiction Strategy</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="text-xs uppercase tracking-[0.35em] text-gold/70"
                >
                  Discretion Notes
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Share timelines, family considerations, or existing structures."
                  className="mt-2 w-full rounded-xl border border-white/10 bg-midnight/60 px-4 py-3 text-sm leading-relaxed text-ivory placeholder:text-slate/60 focus:border-gold/70 focus:outline-none focus:ring-2 focus:ring-gold/30"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-gold px-8 py-3 text-sm font-semibold uppercase tracking-wide text-midnight transition hover:bg-gold/90"
              >
                Arrange My Consultation
              </button>
              <p className="text-xs text-slate/70">
                By submitting you consent to contact through secure channels and
                confirm assets above €500,000 for residency-qualifying
                investments.
              </p>
            </div>
          </form>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8">
        <div className="container flex flex-col gap-4 text-xs uppercase tracking-[0.3em] text-slate/70 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Residency Capital. All Rights Reserved.</p>
          <p>Privacy-First Advisory · FINRA & EU IMC Ethics Compliant</p>
        </div>
      </footer>
    </main>
  );
}
