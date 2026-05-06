import Link from "next/link";

export default function PricingCard({ plan }) {
  return (
    <article
      className={`relative rounded-3xl border p-6 shadow-lg transition hover:-translate-y-1 sm:p-8 ${
        plan.popular
          ? "border-brand-accent bg-brand-primary text-white shadow-glow"
          : "border-slate-200 bg-white text-slate-900 shadow-slate-200/70"
      }`}
    >
      {plan.popular ? (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-primary">
          Most Popular
        </span>
      ) : null}

      <h3 className="font-heading text-2xl font-bold">{plan.name}</h3>
      <p className={`mt-2 text-sm ${plan.popular ? "text-slate-200" : "text-slate-600"}`}>
        {plan.subtitle}
      </p>
      <p className="mt-5 font-heading text-4xl font-bold">{plan.price}</p>

      <ul className="mt-6 space-y-3 text-sm">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2">
            <span
              className={`mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                plan.popular
                  ? "bg-brand-accent text-brand-primary"
                  : "bg-brand-cloud text-brand-primary"
              }`}
            >
              ✓
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        href="/contact#lead-form"
        className={`mt-7 inline-flex w-full justify-center rounded-xl px-4 py-3 text-sm font-semibold transition ${
          plan.popular
            ? "bg-brand-accent text-brand-primary hover:bg-white"
            : "bg-brand-primary text-white hover:bg-brand-secondary"
        }`}
      >
        {plan.cta}
      </Link>
    </article>
  );
}
