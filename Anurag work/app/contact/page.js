import LeadForm from "@/components/LeadForm";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Contact"
};

const contactOptions = [
  {
    label: "Call Us",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone}`
  },
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`
  },
  {
    label: "WhatsApp",
    value: "Start Chat",
    href: `https://wa.me/${siteConfig.whatsappNumber}`
  }
];

export default function ContactPage() {
  return (
    <div className="px-4 pb-20 pt-10 sm:px-6 lg:px-8">
      <Reveal className="mx-auto max-w-7xl">
        <SectionTitle
          eyebrow="Contact"
          title="Book Your Free Growth Audit"
          description="Tell us about your business and we will send a clear action plan to increase visibility, leads, and conversions."
          centered
        />
      </Reveal>

      <section className="mx-auto mt-10 grid max-w-7xl gap-10 lg:grid-cols-[1fr_1fr]">
        <Reveal>
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-lg shadow-slate-200/70 sm:p-8">
            <h2 className="font-heading text-2xl font-bold text-brand-primary">
              Reach Us Directly
            </h2>
            <div className="mt-5 space-y-3">
              {contactOptions.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label === "WhatsApp" ? "_blank" : undefined}
                  rel={item.label === "WhatsApp" ? "noreferrer" : undefined}
                  className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm transition hover:border-brand-accent"
                >
                  <span className="font-semibold text-slate-500">{item.label}</span>
                  <span className="font-semibold text-brand-primary">{item.value}</span>
                </a>
              ))}
            </div>

            <div className="mt-8 rounded-2xl bg-brand-cloud p-5">
              <h3 className="font-heading text-lg font-bold text-brand-primary">
                Conversion Stack Integrations
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li>GA4 tracking: set `NEXT_PUBLIC_GA4_ID` in environment.</li>
                <li>Hotjar: set `NEXT_PUBLIC_HOTJAR_ID` and version.</li>
                <li>
                  WhatsApp Business API: set `WHATSAPP_API_ENDPOINT` and token.
                </li>
              </ul>
            </div>

            <div className="mt-8">
              <h3 className="font-heading text-lg font-bold text-brand-primary">
                Office Hours
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Monday to Saturday, 10:00 AM - 7:00 PM IST
              </p>
              <p className="text-sm text-slate-600">{siteConfig.address}</p>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <LeadForm source="Contact Page" title="Request Your Audit Session" />
        </Reveal>
      </section>
    </div>
  );
}
