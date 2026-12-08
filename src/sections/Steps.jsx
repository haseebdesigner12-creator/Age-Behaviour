import { useEffect, useRef, useState } from "react";
import { scrollToEl } from "../lib/scroll";
import stepsBg from "../assets/steps-bg.svg";
import { Reveal } from "../components/Reveal";
import { Pill } from "../components/ui";
import { steps } from "../data/content";

export function StepCard({ s: K, side: q, active: p }) {
  const [s, Q] = useState(!1),
    I = `step-full-${K.n}`;
  return (
    <div
      className={`step-card relative overflow-hidden rounded-[24px] bg-white p-6 shadow-[0_24px_50px_-32px_rgba(55,73,95,0.45)] sm:p-9 ${p ? "ring-2 ring-navy/20" : "ring-0 ring-transparent"}`}
    >
      <span
        aria-hidden="true"
        className="font-cond pointer-events-none absolute -top-3 right-5 select-none text-[130px] font-extrabold leading-none text-navy/[0.07] sm:text-[160px]"
      >
        {K.n}
      </span>
      <span className="relative inline-flex rounded-full bg-mist px-3.5 py-1.5 text-[13px] font-semibold text-navy">
        {K.when}
      </span>
      <h3 className="relative mt-5 text-[28px] font-extrabold leading-[1.1] tracking-[-0.01em] text-navy">
        {K.title}
      </h3>
      <p className="relative mt-3 text-[16px] leading-[1.7] text-ink/75">
        {K.short}
      </p>
      <div
        id={I}
        className={`expand relative ${s ? "open" : ""}`}
        aria-hidden={!s}
      >
        <div>
          <p className="pt-3 text-[16px] leading-[1.7] text-ink/75">{K.rest}</p>
        </div>
      </div>
      <div className="relative mt-6 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6 ">
        <button
          type="button"
          className="btn btn-primary !h-12 w-full !px-6 !text-[15px] sm:w-auto"
          aria-expanded={s}
          aria-controls={I}
          onClick={() => Q((Y) => !Y)}
        >
          <span>{s ? "Hide the full step" : "Read the full step"}</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            style={{
              transform: s ? "rotate(180deg)" : "none",
              transition: "transform .5s var(--ease)",
            }}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
        <a
          href={K.href}
          target="_blank"
          rel="noreferrer noopener"
          className="tlink self-start sm:self-auto"
        >
          {"Learn More "}
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  );
}

export function Steps() {
  const [K, q] = useState(0),
    p = useRef(null),
    s = useRef(null),
    Q = useRef(null),
    I = useRef([]),
    Y = useRef([]);
  (useEffect(() => {
    let W = 0;
    const R = () => {
        W = 0;
        const j = p.current;
        if (!j) return;
        const D = window.innerHeight,
          X = j.getBoundingClientRect(),
          el = Math.max(0, Math.min(1, (D * 0.55 - X.top) / X.height));
        s.current && (s.current.style.transform = `scaleY(${el})`);
        let J = 0,
          pl = 1 / 0;
        (Y.current.forEach((tl, nl) => {
          if (!tl) return;
          const ql = tl.getBoundingClientRect(),
            _ = Math.abs(ql.top + Math.min(ql.height, 260) / 2 - D * 0.5);
          _ < pl && ((pl = _), (J = nl));
        }),
          q(J));
      },
      B = () => {
        W || (W = requestAnimationFrame(R));
      };
    return (
      R(),
      window.addEventListener("scroll", B, {
        passive: !0,
      }),
      window.addEventListener("resize", B),
      () => {
        (window.removeEventListener("scroll", B),
          window.removeEventListener("resize", B),
          W && cancelAnimationFrame(W));
      }
    );
  }, []),
    useEffect(() => {
      const W = Q.current,
        R = I.current[K];
      !W ||
        !R ||
        W.scrollTo({
          left: R.offsetLeft - W.clientWidth / 2 + R.clientWidth / 2,
          behavior: "smooth",
        });
    }, [K]));
  const G = (W) => {
    (q(W), scrollToEl(Y.current[W], -190));
  };
  return (
    <section id="steps" className="relative bg-mist py-24 md:py-32">
      {/* Our Steps background image + soft overlay (keeps all text readable) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src={stepsBg}
          alt=""
          draggable={false}
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/55 via-white/40 to-white/55" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <span
          className="absolute left-[4%] top-14 text-[56px] leading-none md:left-[6%] md:top-20 md:text-[84px]"
          style={{
            color: "#F59E42",
          }}
        >
          ✦
        </span>
        <span className="absolute -right-14 top-10 h-40 w-40 rounded-full border-[22px] border-[#C9D9E6]/70 md:right-[5%] md:top-16 md:h-56 md:w-56 md:border-[30px]" />
      </div>
      <div className="wrap relative">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <Pill>Our Steps</Pill>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 text-[36px] font-extrabold leading-[1.05] tracking-[-0.02em] text-navy md:text-[56px]">
              What Steps You’ll Take
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-5 max-w-[620px] text-[17px] leading-[1.6] text-[#5a6675] md:text-[18px]">
              From your very first hello to ongoing support, here’s your roadmap
              — and roughly when each stop happens.
            </p>
          </Reveal>
        </div>
        <div className="sticky top-[88px] z-30 mt-10 flex justify-center md:top-[100px]">
          <div
            ref={Q}
            role="tablist"
            aria-label="Jump to a step"
            className="step-nav flex max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1.5 shadow-[0_14px_36px_-18px_rgba(55,73,95,0.55)]"
          >
            {steps.map((W, R) => (
              <button
                ref={(B) => {
                  I.current[R] = B;
                }}
                type="button"
                role="tab"
                aria-selected={K === R}
                onClick={() => G(R)}
                className={`flex flex-none flex-col items-start rounded-full px-5 py-2.5 text-left transition-all duration-500 ${K === R ? "bg-navy text-white" : "text-navy hover:bg-mist"}`}
                style={{
                  transitionTimingFunction: "var(--ease)",
                }}
                key={W.n}
              >
                <span
                  className={`text-[11px] font-bold uppercase tracking-[2px] ${K === R ? "text-lime" : "text-navy/60"}`}
                >
                  {"Step "}
                  {W.n}
                </span>
                <span className="whitespace-nowrap text-[14px] font-semibold leading-tight">
                  {W.when}
                </span>
              </button>
            ))}
          </div>
        </div>
        <ol ref={p} className="relative mt-14 list-none md:mt-16">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-5 top-0 w-[2px] -translate-x-1/2 bg-navy/12 md:left-1/2"
            style={{
              background: "rgba(55,73,95,0.13)",
            }}
          >
            <div
              ref={s}
              className="h-full w-full origin-top bg-navy"
              style={{
                transform: "scaleY(0)",
              }}
            />
          </div>
          {steps.map((W, R) => {
            const B = R % 2 === 0;
            return (
              <li
                id={`step-${W.n}`}
                ref={(j) => {
                  Y.current[R] = j;
                }}
                className="relative mb-8 pl-14 last:mb-0 md:mb-12 md:grid md:grid-cols-[1fr_96px_1fr] md:pl-0"
                key={W.n}
              >
                <span
                  className={`absolute left-0 top-8 z-10 grid h-10 w-10 place-items-center rounded-full text-[14px] font-bold ring-[6px] ring-mist transition-all duration-500 md:static md:col-start-2 md:row-start-1 md:mx-auto md:mt-8 ${K === R ? "scale-110 bg-lime text-navy" : "bg-navy text-white"}`}
                  style={{
                    transitionTimingFunction: "var(--ease)",
                  }}
                  aria-hidden="true"
                >
                  {W.n}
                </span>
                <Reveal
                  variant={B ? "left" : "right"}
                  className={`md:row-start-1 ${B ? "md:col-start-1 md:pr-2" : "md:col-start-3 md:pl-2"}`}
                >
                  <StepCard
                    s={W}
                    side={B ? "left" : "right"}
                    active={K === R}
                  />
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
