import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import ServiceIcon from "@/components/ServiceIcon";
import LeadForm from "@/components/LeadForm";
import PricingCard from "@/components/PricingCard";
import CaseStudyCard from "@/components/CaseStudyCard";
import {
  caseStudies,
  pricingPlans,
  services,
  siteConfig,
  testimonials,
  trustBrands
} from "@/data/site";

export const metadata = {
  title: "Turn Every Tap into a Customer"
};

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden px-4 pb-14 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div>
              <p className="mb-4 inline-flex items-center rounded-full border border-brand-accent/40 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-secondary">
                Phygital Growth Agency
              </p>
              <h1 className="text-balance font-heading text-4xl font-extrabold leading-tight text-brand-primary sm:text-5xl lg:text-6xl">
                Turn Every Tap into a Customer
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                A.S. Creative House blends NFC technology with conversion-led
                websites, SEO, and creative content so your business gets more
                leads from every offline and online touchpoint.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact#lead-form"
                  className="rounded-xl bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-secondary"
                >
                  Get Free Digital Audit
                </Link>
                <Link
                  href="#nfc-demo"
                  className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-accent hover:text-brand-primary"
                >
                  See Demo
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-slate-600">
                <p>
                  <span className="text-lg font-bold text-brand-primary">250+</span>{" "}
                  businesses served
                </p>
                <p>
                  <span className="text-lg font-bold text-brand-primary">3.4x</span>{" "}
                  avg. lead growth
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="glass grid-pattern relative rounded-3xl p-6 shadow-2xl shadow-slate-300/40 sm:p-8">
              <div className="absolute -left-8 -top-10 h-28 w-28 rounded-full bg-brand-accent/30 blur-3xl" />
              <div className="absolute -right-8 -bottom-10 h-28 w-28 rounded-full bg-brand-secondary/30 blur-3xl" />
              <div className="absolute right-10 top-8 inline-flex h-4 w-4">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-accent opacity-75" />
                <span className="relative inline-flex h-4 w-4 rounded-full bg-brand-accent" />
              </div>
              <div className="relative mx-auto max-w-xs rounded-[2rem] border-8 border-brand-primary bg-white p-4 shadow-xl">
                <div className="mb-4 h-2.5 w-16 rounded-full bg-slate-300" />
                <div className="rounded-2xl bg-brand-primary p-3 text-white">
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-300">
                    NFC Tap Captured
                  </p>
                  <p className="mt-1 font-heading text-lg font-bold">Urban Bite Cafe</p>
                </div>
                <div className="mt-4 space-y-3">
                  <div className="rounded-xl border border-slate-200 p-3">
                    <p className="text-xs text-slate-500">Offer Viewed</p>
                    <p className="font-semibold text-brand-primary">Flat 20% Lunch Deal</p>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-3">
                    <p className="text-xs text-slate-500">Lead Action</p>
                    <p className="font-semibold text-brand-primary">WhatsApp Clicked</p>
                  </div>
                </div>
                <button className="mt-4 w-full rounded-xl bg-brand-accent py-2 text-sm font-bold text-brand-primary">
                  Reserve Now
                </button>
              </div>
              <p className="mt-5 text-center text-sm text-slate-600">
                Live journey: <span className="font-semibold">Tap → Offer View → Lead Captured</span>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white px-4 py-7 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center justify-between gap-4 lg:flex-row">
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-slate-600">
              Trusted by Local Businesses
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {trustBrands.map((brand) => (
                <span
                  key={brand}
                  className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-600"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Services"
            title="Three Pillars. One Growth Engine."
            description="Every service is designed around outcomes: more visibility, more inquiries, and less manual follow-up."
            centered
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.id}
                className="glass rounded-3xl p-6 shadow-lg shadow-slate-200/60 transition hover:-translate-y-1"
              >
                <ServiceIcon type={service.id} />
                <h3 className="mt-4 font-heading text-2xl font-bold text-brand-primary">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm font-semibold text-brand-secondary">
                  {service.tagline}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1 text-brand-accent">●</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {service.outcome}
                </p>
                <Link
                  href={`/services#${service.id}`}
                  className="mt-5 inline-flex rounded-xl bg-brand-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-secondary"
                >
                  {service.cta}
                </Link>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="nfc-demo" className="px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <SectionTitle
              eyebrow="NFC Experience"
              title="One Tap. Endless Opportunities."
              description="The magic is simple: a physical tap triggers a smart digital journey that captures intent while the customer is most interested."
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {["Tap", "Landing page", "Lead captured"].map((step, index) => (
                <div
                  key={step}
                  className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                    Step {index + 1}
                  </p>
                  <p className="mt-2 font-heading text-lg font-bold text-brand-primary">
                    {step}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-slate-600">
              Whether it is a visiting card, reception desk, product display, or
              restaurant table, the tap instantly routes people to your
              conversion flow with offers, proof, and direct contact actions.
            </p>
          </div>

          <div className="glass rounded-3xl p-6 shadow-xl">
            <div className="mx-auto max-w-sm rounded-3xl border border-slate-200 bg-white p-5">
              <div className="mb-4 flex items-center justify-between text-xs text-slate-500">
                <span>12:48 PM</span>
                <span>5G</span>
              </div>
              <div className="rounded-2xl bg-brand-primary px-4 py-5 text-white">
                <p className="text-xs uppercase tracking-[0.12em] text-slate-300">
                  Smart Tap Demo
                </p>
                <p className="mt-1 font-heading text-xl font-bold">A.S. Demo Funnel</p>
              </div>
              <div className="mt-4 space-y-3">
                <div className="rounded-xl bg-brand-cloud p-3">
                  <p className="text-xs text-slate-500">Offer card</p>
                  <p className="font-semibold text-brand-primary">
                    Free Brand Audit + SEO Snapshot
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 p-3">
                  <p className="text-xs text-slate-500">Primary CTA</p>
                  <p className="font-semibold text-brand-primary">Book Call</p>
                </div>
                <div className="rounded-xl border border-slate-200 p-3">
                  <p className="text-xs text-slate-500">Secondary CTA</p>
                  <p className="font-semibold text-brand-primary">WhatsApp Instantly</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Case Studies"
            title="Result-Driven Wins Across Local Niches"
            description="We focus on metrics that matter to business owners: bookings, walk-ins, repeat sales, and lead quality."
            centered
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {caseStudies.map((item) => (
              <CaseStudyCard key={item.slug} item={item} compact />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/case-studies"
              className="inline-flex rounded-xl border border-brand-primary px-5 py-3 text-sm font-semibold text-brand-primary transition hover:bg-brand-primary hover:text-white"
            >
              Explore Full Case Studies
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Testimonials"
            title="What Clients Say About Working With Us"
            centered
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((review) => (
              <figure
                key={review.name}
                className="glass rounded-3xl p-6 shadow-lg shadow-slate-200/60"
              >
                <blockquote className="text-sm leading-relaxed text-slate-700">
                  “{review.quote}”
                </blockquote>
                <figcaption className="mt-5">
                  <p className="font-heading text-base font-bold text-brand-primary">
                    {review.name}
                  </p>
                  <p className="text-xs text-slate-500">{review.businessType}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="lead-magnet" className="px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <SectionTitle
              eyebrow="Free Lead Magnet"
              title="Get Your FREE Digital Audit"
              description="Know exactly where your current funnel leaks leads and what to fix first for fast ROI."
            />
            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              {[
                "Website conversion audit with action plan",
                "Google Business Profile and map ranking snapshot",
                "NFC use-case recommendation for your business type",
                "90-day growth roadmap with realistic targets"
              ].map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="mt-1 text-brand-secondary">✔</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <LeadForm source="Homepage Lead Magnet" />
        </Reveal>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-7xl">
          <SectionTitle
            eyebrow="Pricing"
            title="Plans Built for Growth Stages"
            description="Choose a monthly engine that fits your current stage, then scale as your lead volume grows."
            centered
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <PricingCard key={plan.name} plan={plan} />
            ))}
          </div>
        </Reveal>
      </section>

      <section className="px-4 pb-20 pt-12 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-6xl">
          <div className="overflow-hidden rounded-3xl bg-brand-primary px-6 py-10 text-white shadow-2xl shadow-brand-primary/35 sm:px-10">
            <h2 className="text-balance font-heading text-3xl font-bold sm:text-4xl">
              Ready to Grow Your Business?
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
              Let us build your phygital growth engine so every visit, tap, and
              click turns into revenue opportunities.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/contact#lead-form"
                className="rounded-xl bg-brand-accent px-6 py-3 text-sm font-semibold text-brand-primary transition hover:bg-white"
              >
                Get Audit
              </Link>
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-slate-400 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
              >
                WhatsApp Chat
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
