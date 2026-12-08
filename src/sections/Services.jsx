import { useState } from "react";
import { Reveal } from "../components/Reveal";
import { ArrowUpRight, Pill, Plus } from "../components/ui";
import { services } from "../data/content";

export function Services() {
  const [K, q] = useState(4),
    p = "THERAPY - SUPPORT - GROWTH - ";
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-navy py-24 text-white md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[34%] select-none overflow-hidden"
      >
        <div
          className="bg-marquee"
          style={{
            animationDuration: "140s",
          }}
        >
          {[0, 1].map((s) => (
            <span
              className="font-cond whitespace-nowrap text-[180px] font-extrabold leading-none md:text-[300px]"
              style={{
                color: "transparent",
                WebkitTextStroke: "2px rgba(255,255,255,0.05)",
              }}
              key={s}
            >
              {p.repeat(3)}
            </span>
          ))}
        </div>
      </div>
      <div className="wrap relative">
        <Reveal>
          <Pill tone="dark">Services</Pill>
        </Reveal>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:items-end lg:gap-16">
          <Reveal delay={0.08}>
            <h2 className="font-cond text-[36px] font-extrabold uppercase leading-[0.98] tracking-[0.3px] text-white sm:text-[56px] lg:text-[72px]">
              <span className="block">Comprehensive ABA</span>
              <span className="block">Therapy Services for</span>
              <span className="block">Children and Families</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="text-[17px] leading-[1.7] text-white/85 lg:pb-2">
              We provide full-spectrum ABA therapy solutions for children with
              autism and their families. From hands-on in-home therapy to
              clinic-based programs and parent coaching, every service is
              designed to maximize skill-building, promote independence, and
              strengthen family involvement.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="mt-12 md:mt-16">
          <div className="svc-row">
            {services.map((s, Q) => {
              const I = Q === K;
              return (
                <article
                  className={`svc ${I ? "open" : ""}`}
                  tabIndex={0}
                  aria-label={`${s.n} ${s.title}`}
                  aria-expanded={I}
                  onPointerEnter={(Y) => {
                    Y.pointerType === "mouse" && q(Q);
                  }}
                  onClick={() => q(Q)}
                  onFocus={() => q(Q)}
                  onKeyDown={(Y) => {
                    Y.key === "Enter" && Y.target === Y.currentTarget && q(Q);
                  }}
                  key={s.n}
                >
                  <img src={s.img} alt="" loading="lazy" draggable={!1} />
                  <span className="shade" />
                  <span className="grad" />
                  <span className="svc-num">{s.n}</span>
                  <span className="svc-plus" aria-hidden="true">
                    <Plus size={16} />
                  </span>
                  <span className="svc-vtitle" aria-hidden="true">
                    {s.title}
                  </span>
                  <div className="svc-body">
                    <h3 className="svc-title">{s.title}</h3>
                    <p className="mb-5 mt-3.5 max-w-[640px] text-[15px] leading-[1.55] text-white/90 md:text-[16px]">
                      {s.desc}
                    </p>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      tabIndex={I ? 0 : -1}
                      className="btn btn-white !h-12 !gap-3 !pl-5 !pr-1.5 !text-[14px]"
                    >
                      <span>learn more</span>
                      <span className="arrow arrow-lime !h-9 !w-9">
                        <ArrowUpRight size={16} />
                      </span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
