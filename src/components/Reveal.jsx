import { useEffect, useRef } from "react";

let observer = null;

export const getObserver = () => (
  !observer &&
    typeof IntersectionObserver < "u" &&
    (observer = new IntersectionObserver(
      (K) => {
        K.forEach((q) => {
          q.isIntersecting &&
            (q.target.classList.add("in"), observer?.unobserve(q.target));
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -6% 0px",
      },
    )),
  observer
);

export function Reveal({
  as: K = "div",
  delay: q = 0,
  variant: p = "up",
  className: s = "",
  style: Q,
  children: I,
  ...Y
}) {
  const G = useRef(null);
  useEffect(() => {
    const R = G.current;
    if (!R) return;
    const B = getObserver();
    if (!B) {
      R.classList.add("in");
      return;
    }
    return (B.observe(R), () => B.unobserve(R));
  }, []);
  const W = p === "up" ? "" : `reveal-${p}`;
  return (
    <K
      ref={G}
      className={`reveal ${W} ${s}`}
      style={{
        ...Q,
        "--d": `${q}s`,
      }}
      {...Y}
    >
      {I}
    </K>
  );
}
