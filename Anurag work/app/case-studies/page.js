import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import CaseStudyCard from "@/components/CaseStudyCard";
import { caseStudies } from "@/data/site";

export const metadata = {
  title: "Case Studies"
};

const impactMetrics = [
  { label: "Average Lead Growth", value: "+127%" },
  { label: "Funnel Conversion Uplift", value: "+42%" },
  { label: "Faster Customer Response", value: "3.6x" }
];

export default function CaseStudiesPage() {
  return (
    <div className="px-4 pb-20 pt-10 sm:px-6 lg:px-8">
      <Reveal className="mx-auto max-w-7xl">
        <div className="rounded-3xl bg-brand-primary px-6 py-12 text-white sm:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
            Portfolio
          </p>
          <h1 className="mt-3 text-balance font-heading text-4xl font-bold sm:text-5xl">
            Case Studies Focused on Revenue Outcomes
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
            Each project below combines physical engagement triggers with digital
            conversion systems, proving that phygital strategy creates measurable
            growth for local businesses.
          </p>
        </div>
      </Reveal>

      <section className="mx-auto mt-10 grid max-w-7xl gap-4 sm:grid-cols-3">
        {impactMetrics.map((metric) => (
          <Reveal key={metric.label}>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-md shadow-slate-200/60">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                {metric.label}
              </p>
              <p className="mt-2 font-heading text-3xl font-bold text-brand-primary">
                {metric.value}
              </p>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto mt-14 max-w-7xl">
        <Reveal>
          <SectionTitle
            eyebrow="Featured Projects"
            title="From Problem to Measurable Result"
            centered
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {caseStudies.map((item) => (
              <CaseStudyCard key={item.slug} item={item} />
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mx-auto mt-16 max-w-7xl">
        <Reveal>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/70">
            <h2 className="font-heading text-3xl font-bold text-brand-primary">
              Want Results Like These for Your Business?
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-600">
              We can map your customer journey, identify conversion leaks, and
              build a phygital roadmap that delivers growth in the first 90 days.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact#lead-form"
                className="rounded-xl bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-secondary"
              >
                Request Free Audit
              </Link>
              <Link
                href="/pricing"
                className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-accent hover:text-brand-primary"
              >
                View Pricing Plans
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
