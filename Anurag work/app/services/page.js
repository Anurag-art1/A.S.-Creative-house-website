import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import ServiceIcon from "@/components/ServiceIcon";
import { services } from "@/data/site";

export const metadata = {
  title: "Services"
};

export default function ServicesPage() {
  const process = [
    {
      title: "Audit & Opportunity Mapping",
      description:
        "We study your existing online presence, customer journey, and offline touchpoints to find revenue leaks."
    },
    {
      title: "Phygital Funnel Build",
      description:
        "We launch your NFC flow, website pages, SEO assets, and creative content with consistent messaging."
    },
    {
      title: "Optimization & Scale",
      description:
        "Every month we improve conversion rates, ranking visibility, and lead quality based on real data."
    }
  ];

  return (
    <div className="px-4 pb-20 pt-10 sm:px-6 lg:px-8">
      <Reveal className="mx-auto max-w-7xl rounded-3xl bg-brand-primary px-6 py-12 text-white sm:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
          Services
        </p>
        <h1 className="mt-3 text-balance font-heading text-4xl font-bold sm:text-5xl">
          Full-Stack Growth Services for Local Businesses
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
          From NFC-enabled first impressions to SEO-powered visibility and
          content-led trust, each service is built to produce measurable leads.
        </p>
      </Reveal>

      <section className="mx-auto mt-14 max-w-7xl space-y-8">
        {services.map((service) => (
          <Reveal key={service.id}>
            <article
              id={service.id}
              className="glass rounded-3xl p-6 shadow-lg shadow-slate-200/70 sm:p-8"
            >
              <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                <div>
                  <ServiceIcon type={service.id} />
                  <h2 className="mt-4 font-heading text-3xl font-bold text-brand-primary">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm font-semibold text-brand-secondary">
                    {service.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {service.outcome}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">
                    What You Get
                  </h3>
                  <ul className="mt-4 grid gap-3">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact#lead-form"
                    className="mt-6 inline-flex rounded-xl bg-brand-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-secondary"
                  >
                    {service.cta}
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto mt-16 max-w-7xl">
        <Reveal>
          <SectionTitle
            eyebrow="Execution Framework"
            title="How We Deliver Results Every Month"
            description="Clear priorities, quick implementation, and continuous optimization without agency drama."
            centered
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {process.map((step, index) => (
              <article
                key={step.title}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-secondary">
                  Step {index + 1}
                </p>
                <h3 className="mt-3 font-heading text-xl font-bold text-brand-primary">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mx-auto mt-16 max-w-7xl">
        <Reveal>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-lg shadow-slate-200/70">
            <h2 className="font-heading text-3xl font-bold text-brand-primary">
              Need a Custom Scope Instead of Fixed Packages?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600">
              We can combine NFC deployment, conversion pages, SEO, and creative
              production into one roadmap tailored to your business goals.
            </p>
            <Link
              href="/contact#lead-form"
              className="mt-6 inline-flex rounded-xl bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-secondary"
            >
              Request Custom Proposal
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
