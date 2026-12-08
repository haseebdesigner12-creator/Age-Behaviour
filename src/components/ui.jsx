import { IMG } from "../lib/images";

export const ArrowUpRight = ({ size: K = 18 }) => (
  <svg
    width={K}
    height={K}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

export const Plus = ({ size: K = 18 }) => (
  <svg
    width={K}
    height={K}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const CloseIcon = ({ size: K = 18 }) => (
  <svg
    width={K}
    height={K}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export function Logo({ className: K = "h-12" }) {
  return (
    <img
      src={IMG.logo}
      alt="New Age Behavior"
      className={`block w-auto select-none ${K}`}
      draggable={!1}
    />
  );
}

export function Pill({ children: K, tone: q = "light", className: p = "" }) {
  const s = q === "dark" ? "border-white text-white" : "border-navy text-navy";
  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-[13px] font-semibold uppercase leading-none tracking-[2px] ${s} ${p}`}
    >
      <span aria-hidden="true" className="h-2 w-2 rounded-full bg-lime" />
      {K}
    </span>
  );
}

export function Button({
  href: K,
  onClick: q,
  variant: p = "primary",
  arrow: s = !1,
  className: Q = "",
  children: I,
  external: Y,
  type: G = "button",
  full: W,
  disabled: R,
}) {
  const B = `btn btn-${p} ${s ? "" : "no-arrow"} ${W ? "w-full sm:w-auto" : ""} ${Q}`,
    j = (
      <>
        <span>{I}</span>
        {s && (
          <span
            className={`arrow ${s === "lime" ? "arrow-lime" : "arrow-navy"}`}
          >
            <ArrowUpRight size={18} />
          </span>
        )}
      </>
    );
  return K ? (
    <a
      href={K}
      onClick={q}
      className={B}
      {...(Y
        ? {
            target: "_blank",
            rel: "noreferrer noopener",
          }
        : {})}
    >
      {j}
    </a>
  ) : (
    <button type={G} onClick={q} className={B} disabled={R}>
      {j}
    </button>
  );
}
