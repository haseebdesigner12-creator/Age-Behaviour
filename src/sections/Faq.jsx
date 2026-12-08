import { useState } from "react";
import { Reveal } from "../components/Reveal";
import { Pill } from "../components/ui";
import { faqs } from "../data/content";

export function Faq() {
  const [K, q] = useState(0);
  return (
    <section id="faq" className="relative bg-mist py-24 md:py-32">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <Pill>FAQ</Pill>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 text-[36px] font-extrabold leading-[1.05] tracking-[-0.02em] text-navy md:text-[52px]">
              Questions parents often ask
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-5 max-w-[420px] text-[17px] leading-[1.65] text-ink/70">
              The short answers, straight from how we work with families.
              Anything else — we’re happy to talk it through.
            </p>
            <a href="#contact" className="tlink mt-6">
              {"Ask us directly "}
              <span aria-hidden="true">→</span>
            </a>
          </Reveal>
        </div>
        <ul className="flex flex-col gap-3">
          {faqs.map((p, s) => {
            const Q = K === s;
            return (
              <Reveal as="li" delay={s * 0.05} key={p.q}>
                <div
                  className={`faq-item overflow-hidden rounded-[20px] border bg-white ${Q ? "border-navy" : "border-transparent hover:border-navy/30"}`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={Q}
                      aria-controls={`faq-a-${s}`}
                      id={`faq-q-${s}`}
                      onClick={() => q(Q ? null : s)}
                      className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left text-[18px] font-bold leading-snug text-navy md:px-8 md:py-6 md:text-[20px]"
                    >
                      {p.q}
                      <span
                        className={`grid h-10 w-10 flex-none place-items-center rounded-full transition-all duration-500 ${Q ? "rotate-45 bg-navy text-white" : "bg-lime text-navy"}`}
                        style={{
                          transitionTimingFunction: "var(--ease)",
                        }}
                        aria-hidden="true"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                        >
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-a-${s}`}
                    role="region"
                    aria-labelledby={`faq-q-${s}`}
                    className={`expand ${Q ? "open" : ""}`}
                  >
                    <div>
                      <p className="px-6 pb-6 text-[16px] leading-[1.7] text-ink/75 md:px-8 md:pb-7">
                        {p.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
