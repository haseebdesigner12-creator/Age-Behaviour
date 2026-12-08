import { ArrowUp, ChevronRight, Mail, MapPin, Phone } from "lucide-react";
import { IMG } from "../lib/images";
import { EMAIL, PHONE, programs, quickLinks, socials } from "../data/site";
import { extProps, scrollToId } from "../lib/scroll";

/* Simple brand glyphs for the real social links (Facebook, X, Instagram, Medium, Substack) */
const socialIcons = {
  Facebook: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z" />
    </svg>
  ),
  Twitter: (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.2 4.7H5.4l11.3 14.5Z" />
    </svg>
  ),
  Instagram: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  Medium: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <ellipse cx="7" cy="12" rx="4.2" ry="4.6" />
      <ellipse cx="14.6" cy="12" rx="2.1" ry="4.4" />
      <rect x="19" y="7.6" width="1.6" height="8.8" rx="0.8" />
    </svg>
  ),
  Substack: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4 3.5h16v2.6H4V3.5Zm0 4.6h16v2.6H4V8.1ZM4 12.7h16V22l-8-4.5L4 22v-9.3Z" />
    </svg>
  ),
};

function ColumnTitle({ children }) {
  return (
    <div>
      <p className="text-[13px] font-bold uppercase tracking-[3px] text-lime">{children}</p>
      <span aria-hidden="true" className="mt-4 block h-[3px] w-11 rounded-full bg-lime" />
    </div>
  );
}

export function Footer() {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden rounded-t-[28px] bg-deep text-white md:rounded-t-[32px]"
    >
      {/* faded photo on the right, blending into the navy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[62%]"
      >
        <img
          src={IMG.treeRoom}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-[70%_40%] opacity-[0.38]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/75 to-deep/10" />
        <div className="absolute inset-0 bg-gradient-to-b from-deep/70 via-transparent to-deep" />
      </div>

      <div className="wrap relative pt-20 md:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1.05fr] lg:gap-0">
          {/* column 1 — logo, description, contact */}
          <div className="lg:pr-14">
            <img src={IMG.logo} alt="New Age Behavior" className="h-[60px] w-auto" />
            <span aria-hidden="true" className="mt-6 block h-[3px] w-14 rounded-full bg-lime" />
            <p className="mt-6 max-w-[430px] text-[17px] leading-[1.7] text-white/90">
              Specializing in evidence-based behavioral interventions and support for Autism
              Spectrum Disorder (ASD).
            </p>
            <address className="mt-9 flex flex-col gap-5 text-[16px] not-italic text-white">
              <a
                href={`mailto:${EMAIL}`}
                className="group flex w-fit items-center gap-4 transition-colors duration-300 hover:text-lime"
              >
                <span className="ft-ico">
                  <Mail size={18} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="break-all">{EMAIL}</span>
              </a>
              <div className="flex items-center gap-4">
                <span className="ft-ico">
                  <MapPin size={18} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="max-w-[300px] leading-snug">
                  234 Industrial Way West, Building A, Suite 200, Eatontown, NJ 07724
                </span>
              </div>
              <a
                href={`tel:${PHONE.replace(/-/g, "")}`}
                className="flex w-fit items-center gap-4 transition-colors duration-300 hover:text-lime"
              >
                <span className="ft-ico">
                  <Phone size={18} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span>{PHONE}</span>
              </a>
            </address>
          </div>

          {/* column 2 — quick links */}
          <nav
            aria-label="Quick links"
            className="border-t border-white/15 pt-10 lg:border-l lg:border-t-0 lg:px-12 lg:pt-0"
          >
            <ColumnTitle>Quick Links</ColumnTitle>
            <ul className="mt-9 flex flex-col gap-1">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    {...extProps(l.href)}
                    className="ft-link py-2.5 text-[24px] font-extrabold uppercase leading-tight tracking-[0.005em] sm:text-[28px]"
                  >
                    {l.label}
                    <ChevronRight size={20} strokeWidth={2} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* column 3 — programs */}
          <nav
            aria-label="Our programs"
            className="border-t border-white/15 pt-10 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0"
          >
            <ColumnTitle>Our Programs</ColumnTitle>
            <ul className="mt-9 flex flex-col gap-1">
              {programs.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    {...extProps(l.href)}
                    className="ft-link py-2.5 text-[18px] font-medium leading-tight"
                  >
                    {l.label}
                    <ChevronRight size={18} strokeWidth={2} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* bottom bar */}
        <div className="mt-16 border-t border-white/15 py-8">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto_1fr]">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-4">
              <span className="text-[13px] font-bold uppercase tracking-[3px] text-white">
                Follow us
              </span>
              <div className="flex flex-wrap gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    {...extProps(s.href)}
                    aria-label={s.label === "Twitter" ? "X (Twitter)" : s.label}
                    className="ft-social"
                  >
                    {socialIcons[s.label]}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-start gap-2 text-[14px] text-white/90 lg:items-center lg:text-center">
              <p>© 2026 New Age Behavior Consultants LLC. All rights reserved.</p>
              <a
                href="https://newagebehavior.com/privacy-policy/"
                target="_blank"
                rel="noreferrer noopener"
                className="w-fit underline decoration-white/40 underline-offset-4 transition-colors duration-300 hover:text-lime"
              >
                Privacy Policy
              </a>
            </div>

            <div className="lg:justify-self-end">
              <button type="button" onClick={() => scrollToId("home")} className="ft-top">
                <ArrowUp size={16} strokeWidth={2.2} aria-hidden="true" />
                Back to top
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* lime wave curve at the very bottom */}
      <svg
        aria-hidden="true"
        className="relative block h-[44px] w-full sm:h-[56px]"
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
      >
        <path d="M0 14C320 36 760 56 1440 40L1440 56 0 56Z" fill="#1b3150" />
        <path d="M0 6C300 30 740 52 1440 38L1440 48C900 56 420 48 0 28Z" fill="#b7dd91" />
        <path d="M0 28C420 48 900 56 1440 48L1440 56 0 56Z" fill="#0f1c2e" />
      </svg>
    </footer>
  );
}
