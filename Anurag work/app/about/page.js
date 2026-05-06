import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";

export const metadata = {
  title: "About"
};

const principles = [
  {
    title: "Outcome Over Activity",
    detail:
      "We do not inflate deliverables. Every sprint is tied to leads, bookings, visibility, or conversion gains."
  },
  {
    title: "Phygital by Design",
    detail:
      "Offline and online should work together. NFC, local discovery, and digital funnels are designed as one system."
  },
  {
    title: "Speed with Clarity",
    detail:
      "Founders and business owners get transparent communication, clear timelines, and direct action plans."
  }
];

const milestones = [
  "Built 300+ high-intent landing pages for local and regional businesses.",
  "Deployed NFC experiences across cafes, clinics, retail stores, and events.",
  "Generated consistent inquiry pipelines for service businesses in competitive markets."
];

export default function AboutPage() {
  return (
    <div className="px-4 pb-20 pt-10 sm:px-6 lg:px-8">
      <Reveal className="mx-auto max-w-7xl">
        <div className="grid gap-10 rounded-3xl bg-white p-7 shadow-xl shadow-slate-200/70 lg:grid-cols-[1.05fr_0.95fr] lg:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-secondary">
              About A.S. Creative House
            </p>
            <h1 className="mt-3 text-balance font-heading text-4xl font-bold text-brand-primary sm:text-5xl">
              We Build Growth Systems, Not Just Marketing Deliverables
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base">
              A.S. Creative House was created for business owners who are tired
              of disconnected freelancers and generic agency retainers. Our team
              combines strategy, technology, and creative execution so every
              touchpoint works toward one objective: reliable lead generation.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              We call this approach <strong>Phygital Growth</strong>. Physical
              triggers like NFC cards and menus create demand, digital funnels
              capture intent, and creative storytelling builds trust that turns
              prospects into customers.
            </p>
          </div>
          <div className="grid-pattern rounded-3xl border border-slate-200 bg-brand-cloud p-6">
            <h2 className="font-heading text-2xl font-bold text-brand-primary">
              Snapshot
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-700">
              {milestones.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-brand-secondary">▸</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-xs uppercase tracking-[0.16em] text-slate-500">
                Partnership Style
              </p>
              <p className="mt-2 font-semibold text-brand-primary">
                Senior strategy + hands-on execution + weekly progress reporting.
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      <section className="mx-auto mt-14 max-w-7xl">
        <Reveal>
          <SectionTitle
            eyebrow="Core Principles"
            title="How We Work With Clients"
            description="Every partnership is guided by practical decisions that improve business performance."
            centered
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {principles.map((value) => (
              <article
                key={value.title}
                className="glass rounded-3xl p-6 shadow-lg shadow-slate-200/70"
              >
                <h3 className="font-heading text-xl font-bold text-brand-primary">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {value.detail}
                </p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="mx-auto mt-16 max-w-7xl">
        <Reveal>
          <div className="rounded-3xl bg-brand-primary p-8 text-white sm:p-10">
            <h2 className="text-balance font-heading text-3xl font-bold sm:text-4xl">
              Let’s Build Your Growth Engine Together
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
              If you want a partner that understands both strategy and execution,
              we can map your next 90 days and start fast.
            </p>
            <Link
              href="/contact#lead-form"
              className="mt-6 inline-flex rounded-xl bg-brand-accent px-6 py-3 text-sm font-semibold text-brand-primary transition hover:bg-white"
            >
              Book a Strategy Call
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
