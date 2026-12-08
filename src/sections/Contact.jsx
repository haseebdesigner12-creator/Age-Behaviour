import { useState } from "react";
import { EMAIL, PHONE, PHONE_2, centers } from "../data/site";
import { Reveal } from "../components/Reveal";
import { Button, Pill } from "../components/ui";
import { interests } from "../data/content";

export const inputCls =
  "h-[54px] w-full rounded-xl border border-navy/25 bg-white px-4 text-[16px] text-ink outline-none transition-all duration-300 placeholder:text-ink/40 hover:border-navy/60 focus:border-navy focus:shadow-[0_0_0_4px_rgba(183,221,145,0.7)]";

export const labelCls =
  "mb-2 block text-[13px] font-semibold uppercase tracking-[1.5px] text-navy";

export function Contact() {
  const [K, q] = useState(null),
    p = (s) => {
      s.preventDefault();
      const Q = new FormData(s.currentTarget),
        I = (W) => String(Q.get(W) ?? "").trim(),
        Y = `Inquiry from ${I("name")} — child age ${I("age")}`,
        G = [
          `Parent / guardian: ${I("name")}`,
          `Email: ${I("email")}`,
          `Phone: ${I("phone") || "—"}`,
          `Child's age: ${I("age")}`,
          `Interested in: ${I("interest")}`,
          "",
          I("message"),
        ].join(`
`);
      ((window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(Y)}&body=${encodeURIComponent(G)}`),
        q(I("name") || "there"));
    };
  return (
    <section id="contact" className="bg-white pb-8 pt-4 md:pb-12">
      <div className="wrap">
        <div className="grid gap-12 rounded-[28px] bg-navy p-6 text-white sm:p-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:rounded-[32px] lg:p-16">
          <div>
            <Reveal>
              <Pill tone="dark">Contact</Pill>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-cond mt-6 text-[48px] font-extrabold uppercase leading-[0.96] tracking-wide sm:text-[64px] lg:text-[72px]">
                Get in touch
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-5 max-w-[520px] text-[17px] leading-[1.7] text-white/85">
                We are eager to connect with families seeking autism support and
                ABA programs across New Jersey. Whether you have questions about
                our services, want to schedule a consultation, or need guidance
                for your child’s developmental journey, our team is here to
                help.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-col gap-2 text-[18px] font-semibold">
                <a
                  href={`mailto:${EMAIL}`}
                  className="w-fit break-all transition-colors duration-300 hover:text-lime"
                >
                  {EMAIL}
                </a>
                <a
                  href={`tel:${PHONE.replace(/-/g, "")}`}
                  className="w-fit transition-colors duration-300 hover:text-lime"
                >
                  {PHONE}
                </a>
                <a
                  href={`tel:${PHONE_2.replace(/-/g, "")}`}
                  className="w-fit transition-colors duration-300 hover:text-lime"
                >
                  {PHONE_2}
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.26}>
              <ul className="mt-9 grid gap-3 sm:grid-cols-1">
                {centers.map((s) => (
                  <li
                    className="group flex items-start gap-4 rounded-2xl border border-white/20 p-4 transition-all duration-500 hover:border-lime hover:bg-white/5"
                    style={{
                      transitionTimingFunction: "var(--ease)",
                    }}
                    key={s.name}
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-2.5 w-2.5 flex-none rounded-full bg-lime"
                    />
                    <div>
                      <p className="text-[13px] font-semibold uppercase tracking-[2px] text-white/70">
                        {s.name}
                      </p>
                      <p className="mt-1 text-[16px] leading-snug text-white">
                        {s.address}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={0.12} variant="scale">
            <div className="rounded-[24px] bg-white p-6 text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)] sm:p-9">
              {K ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex min-h-[420px] flex-col items-start justify-center"
                >
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-lime text-navy">
                    <svg
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m5 12 5 5 9-10" />
                    </svg>
                  </span>
                  <h3 className="mt-6 text-[30px] font-extrabold leading-tight text-navy">
                    {"Thank you, "}
                    {K}.
                  </h3>
                  <p className="mt-3 text-[16px] leading-[1.7] text-ink/75">
                    {
                      "Your email app should now be open with your inquiry ready to send to "
                    }
                    {EMAIL}
                    {". If nothing opened, please email us directly or call "}
                    {PHONE}
                    {" — we’d love to hear from you."}
                  </p>
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <Button variant="secondary" onClick={() => q(null)}>
                      Send another inquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={p} className="grid gap-5">
                  <div>
                    <h3 className="text-[26px] font-extrabold leading-tight text-navy">
                      Fill out an inquiry
                    </h3>
                    <p className="mt-1.5 text-[15px] text-ink/65">
                      The conversation starts with you.
                    </p>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className={labelCls}>
                        Your name
                      </label>
                      <input
                        id="c-name"
                        name="name"
                        required={!0}
                        autoComplete="name"
                        className={inputCls}
                        placeholder="Parent / guardian"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-age" className={labelCls}>
                        Child’s age
                      </label>
                      <input
                        id="c-age"
                        name="age"
                        required={!0}
                        className={inputCls}
                        placeholder="e.g. 4 years"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-email" className={labelCls}>
                        Email
                      </label>
                      <input
                        id="c-email"
                        name="email"
                        type="email"
                        required={!0}
                        autoComplete="email"
                        className={inputCls}
                        placeholder="you@email.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-phone" className={labelCls}>
                        {"Phone "}
                        <span className="font-medium normal-case tracking-normal text-ink/50">
                          (optional)
                        </span>
                      </label>
                      <input
                        id="c-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        className={inputCls}
                        placeholder="732-000-0000"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="c-interest" className={labelCls}>
                      I’m interested in
                    </label>
                    <select
                      id="c-interest"
                      name="interest"
                      className={inputCls}
                      defaultValue={interests[0]}
                    >
                      {interests.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="c-message" className={labelCls}>
                      How can we help?
                    </label>
                    <textarea
                      id="c-message"
                      name="message"
                      rows={4}
                      className={`${inputCls} h-auto py-3.5`}
                      placeholder="Tell us a little about your child and your family."
                    />
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                    <Button
                      type="submit"
                      variant="primary"
                      arrow="lime"
                      full={!0}
                      className="w-full justify-between sm:w-auto sm:justify-center"
                    >
                      Send inquiry
                    </Button>
                    <p className="text-[13px] leading-snug text-ink/55">
                      Opens your email app with your message addressed to our
                      office.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
