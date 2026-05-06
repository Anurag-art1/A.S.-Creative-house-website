import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import PricingCard from "@/components/PricingCard";
import { pricingPlans } from "@/data/site";

export const metadata = {
  title: "Pricing"
};

const addOns = [
  "Extra landing page build",
  "Ad creative production package",
  "Location-wise SEO expansion",
  "CRM + WhatsApp automation setup",
  "Quarterly content production day"
];

export default function PricingPage() {
  return (
    <div className="px-4 pb-20 pt-10 sm:px-6 lg:px-8">
      <Reveal className="mx-auto max-w-7xl rounded-3xl bg-brand-primary px-6 py-12 text-white sm:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
          Pricing
        </p>
        <h1 className="mt-3 text-balance font-heading text-4xl font-bold sm:text-5xl">
          Flexible Plans for Every Growth Stage
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
          Transparent monthly plans designed to help you launch fast, scale
          consistently, and convert more local demand into paying customers.
        </p>
      </Reveal>

      <section className="mx-auto mt-14 max-w-7xl">
        <Reveal>
          <SectionTitle
            eyebrow="Monthly Plans"
            title="Choose Your Growth Engine"
            description="Every plan includes strategic guidance, implementation, and optimization."
            centered
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <PricingCard key={plan.name} plan={plan} />
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mx-auto mt-16 max-w-7xl">
        <Reveal>
          <div className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/70 lg:grid-cols-2">
            <div>
              <h2 className="font-heading text-3xl font-bold text-brand-primary">
                Optional Add-Ons
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Extend your plan with focused execution blocks whenever you need
                faster rollout or deeper market coverage.
              </p>
              <ul className="mt-5 space-y-3 text-sm text-slate-700">
                {addOns.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="text-brand-secondary">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-brand-cloud p-6">
              <h3 className="font-heading text-2xl font-bold text-brand-primary">
                What Happens After You Sign Up
              </h3>
              <ol className="mt-4 space-y-3 text-sm text-slate-700">
                <li>1. Discovery call and offer positioning workshop.</li>
                <li>2. Week 1 implementation roadmap and asset checklist.</li>
                <li>3. Build, launch, and weekly optimization cycles.</li>
              </ol>
              <Link
                href="/contact#lead-form"
                className="mt-6 inline-flex rounded-xl bg-brand-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-secondary"
              >
                Start My Plan
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
