import { IMG } from "../lib/images";

export const Sparkle = () => (
  <span aria-hidden="true" className="text-lime">
    ✦
  </span>
);

export function MarqueePhoto({ src: K }) {
  return (
    <img
      src={K}
      alt=""
      loading="lazy"
      className="h-[70px] w-[140px] flex-none rounded-full border-[4px] border-white object-cover shadow-[0_10px_24px_-10px_rgba(20,30,45,0.45)] md:h-[110px] md:w-[220px]"
    />
  );
}

export function MarqueeRow({ phrases: K, pills: q, outline: p }) {
  const s = p ? "text-outline-navy" : "text-navy";
  return (
    <div className="flex flex-none items-center gap-5 pr-5 md:gap-9 md:pr-9">
      {[0, 1].map((Q) =>
        K.map((I, Y) => (
          <div
            className="flex flex-none items-center gap-5 md:gap-9"
            key={`${Q}-${Y}`}
          >
            <span
              className={`font-cond whitespace-nowrap text-[40px] font-extrabold uppercase leading-none tracking-wide md:text-[88px] ${s}`}
            >
              {I}
            </span>
            <Sparkle />
            <MarqueePhoto src={q[(Q * K.length + Y) % q.length]} />
            <Sparkle />
          </div>
        )),
      )}
    </div>
  );
}

export function Marquee() {
  const K = ["Personalized ABA Therapy", "Evidence-Based Care"],
    q = ["In-Home & Clinic Programs", "Parent Guidance"],
    p = [IMG.gymSlide, IMG.treeRoom, IMG.classroomRug, IMG.playRoom],
    s = [IMG.classroomTables, IMG.gymClimb, IMG.playRoom, IMG.treeRoom];
  return (
    <section
      aria-label="What we do"
      className="relative z-0 bg-white pb-[72px] pt-[72px] md:pb-[112px] md:pt-[128px]"
    >
      <div className="flex flex-col gap-4 md:gap-7">
        <div className="marquee-wrap" role="presentation">
          <div
            className="marquee"
            style={{
              "--dur": "90s",
            }}
          >
            <MarqueeRow phrases={K} pills={p} />
            <div aria-hidden="true">
              <MarqueeRow phrases={K} pills={p} />
            </div>
          </div>
        </div>
        <div className="marquee-wrap" role="presentation">
          <div
            className="marquee rev"
            style={{
              "--dur": "100s",
            }}
          >
            <MarqueeRow phrases={q} pills={s} outline={!0} />
            <div aria-hidden="true">
              <MarqueeRow phrases={q} pills={s} outline={!0} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
