import Link from "next/link";
import { navLinks, siteConfig } from "@/data/site";

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" }
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-brand-primary text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <h3 className="font-heading text-lg font-semibold text-white">
            A.S. Creative House
          </h3>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-300">
            We help local businesses turn footfall into predictable growth with
            NFC technology, conversion-ready websites, and content systems that
            drive leads.
          </p>
          <div className="mt-5 space-y-1 text-sm">
            <p>{siteConfig.address}</p>
            <p>
              <a href={`tel:${siteConfig.phone}`} className="hover:text-white">
                {siteConfig.phone}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="hover:text-white"
              >
                {siteConfig.email}
              </a>
            </p>
          </div>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold uppercase tracking-wide text-white">
            Quick Navigation
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-sm font-semibold uppercase tracking-wide text-white">
            Social & Legal
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                YouTube
              </a>
            </li>
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-700/60 px-4 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} A.S. Creative House. All rights reserved.
      </div>
    </footer>
  );
}
