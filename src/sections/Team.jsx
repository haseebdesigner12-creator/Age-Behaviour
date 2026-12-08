import { useState } from "react";
import { Reveal } from "../components/Reveal";
import { team } from "../data/content";

/*
  Portrait crop (3:4) focus point for each real team photo, chosen so that
  every face stays fully inside the frame.
  Order matches the `team` data: Meghan, Cindy, Jesse, Laura, T.J., Jessica, Courtney, Mark.
*/
const facePosition = {
  "Meghan Schneck": "50% 8%",
  "Cindy Villazon": "55% 12%",
  "Jesse Hill": "68% 0%",
  "Laura Orlando": "50% 8%",
  "T.J. Gavor": "45% 0%",
  "Jessica S.": "50% 10%",
  "Courtney Singletary": "50% 6%",
  "Mark Orlando": "48% 0%",
};

const pad = (n) => String(n).padStart(2, "0");

export function Team() {
  const [sel, setSel] = useState(0);
  const m = team[sel];
  const count = pad(team.length);

  const rows = [
    { k: "Role", v: m.role },
    { k: "Team", v: "New Age Behavior" },
    { k: "Member", v: `${pad(sel + 1)} / ${count}` },
  ];

  return (
    <section
      id="team"
      className="relative overflow-hidden bg-deep py-24 text-white md:py-32"
    >
      {/* soft light behind the photos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[620px] w-[620px] rounded-full bg-[#2b4a72]/40 blur-[120px]"
      />

      <div className="wrap relative grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        {/* ---------- text side ---------- */}
        <div>
          <Reveal>
            <p className="flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[2px] text-lime">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-lime" />
              New Age Behavior Team
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 text-[40px] font-extrabold leading-[1.04] tracking-[-0.02em] text-white md:text-[56px]">
              Meet the team
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-4 max-w-[520px] text-[16px] leading-[1.6] text-white/70">
              <span className="hidden md:inline">Hover over a photo to say hello.</span>
              <span className="md:hidden">Tap a photo to say hello.</span>
              {" Every face behind your child’s care."}
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 border-t border-white/15 pt-8">
            {/* key remounts the block so the text refreshes when the member changes */}
            <div key={m.n} className="tm-swap" aria-live="polite">
              <p className="font-cond text-[20px] font-bold tracking-[2px] text-lime">
                {m.n}
              </p>
              <h3 className="font-cond mt-1 text-[52px] font-extrabold uppercase leading-[0.95] tracking-wide text-white sm:text-[68px] lg:text-[76px]">
                {m.name}
              </h3>
              <p className="mt-4 text-[13px] font-semibold uppercase tracking-[2px] text-white/70">
                {m.role}
              </p>
              <p className="mt-5 min-h-[7.5rem] max-w-[520px] text-[17px] leading-[1.7] text-white/90 sm:min-h-[6.5rem]">
                {m.bio}
              </p>
            </div>

            <dl className="mt-8 max-w-[520px] border-b border-white/15">
              {rows.map((r) => (
                <div
                  key={r.k}
                  className="flex items-baseline justify-between gap-6 border-t border-white/15 py-4"
                >
                  <dt className="text-[12px] font-semibold uppercase tracking-[2px] text-white/60">
                    {r.k}
                  </dt>
                  <dd className="text-right text-[15px] font-semibold text-white">{r.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* ---------- photo side ---------- */}
        <Reveal delay={0.1} variant="scale">
          <ul
            className="grid grid-cols-4 gap-2.5 sm:gap-4"
            role="group"
            aria-label="Team members"
          >
            {team.map((p, i) => {
              const on = i === sel;
              return (
                <li key={p.n}>
                  <button
                    type="button"
                    className={`tm-photo ${on ? "on" : ""}`}
                    aria-pressed={on}
                    aria-label={`${p.name}, ${p.role}`}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setSel(i)}
                    onClick={() => setSel(i)}
                    onFocus={() => setSel(i)}
                  >
                    <img
                      src={p.img}
                      alt={p.name}
                      loading="lazy"
                      draggable={false}
                      style={{ objectPosition: facePosition[p.name] ?? "50% 0%" }}
                    />
                    <span className="tm-n" aria-hidden="true">
                      {p.n}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
