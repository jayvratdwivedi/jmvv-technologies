"use client";

import * as React from "react";
import { MotionConfig, motion } from "motion/react";

/* Services carousel — adapts @rmahammad/border-beam-panel (conic-gradient comet
   ring) to the JMVV palette; the ring wraps ONLY the active center card.
   Content comes entirely from the CMS collections; no copy lives here. */

type ServiceItem = {
  title: string;
  description?: string;
  link?: string;
  list?: string[];
  image: string;
};

/* ---- border beam ring (from border-beam-panel) ---- */

function useReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

class Spring {
  x: number;
  v = 0;
  target: number;
  constructor(value: number, private k: number, private d: number) {
    this.x = value;
    this.target = value;
  }
  step(dt: number): number {
    const a = this.k * (this.target - this.x) - this.d * this.v;
    this.v += a * dt;
    this.x += this.v * dt;
    return this.x;
  }
}

// One restrained blue comet: a ~45deg tail easing into a bright head.
function comet(color: string, start: number): string {
  const head = `color-mix(in srgb, ${color} 55%, #ffffff)`;
  return [
    `color-mix(in srgb, ${color} 4%, transparent) ${start + 18}deg`,
    `color-mix(in srgb, ${color} 40%, transparent) ${start + 46}deg`,
    `${color} ${start + 56}deg`,
    `${head} ${start + 60}deg`,
    `transparent ${start + 63}deg`,
  ].join(", ");
}

const PARKED_ANGLE = 40;

function BeamRing({ children }: { children: React.ReactNode }) {
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const cls = `mk-beam-${uid}`;
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const onScreen = useOnScreen(rootRef);
  const animate = !reduced && onScreen;

  const speedRef = React.useRef(new Spring(42, 30, 11));
  const angleRef = React.useRef(17);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (!animate) {
      root.style.setProperty("--mk-beam-a", `${PARKED_ANGLE}deg`);
      return;
    }
    let raf = 0;
    let last = 0;
    const frame = (now: number) => {
      const dt = Math.min(Math.max((now - last) / 1000, 0), 0.05);
      last = now;
      angleRef.current += speedRef.current.step(dt) * dt;
      root.style.setProperty(
        "--mk-beam-a",
        `${(((angleRef.current % 360) + 360) % 360).toFixed(2)}deg`,
      );
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [animate]);

  const surge = () => (speedRef.current.target = 240);
  const settle = () => (speedRef.current.target = 42);

  const gradient = `conic-gradient(from var(--mk-beam-a, 0deg), transparent 0deg, ${comet("#287CCB", 0)}, transparent 360deg)`;
  const css = `
.${cls} .mk-beam-ring{position:absolute;inset:-2px;border-radius:12px;pointer-events:none;background:${gradient};padding:2px;-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);mask-composite:exclude}
@media (forced-colors: active){.${cls} .mk-beam-ring{display:none}}`;

  return (
    <div
      ref={rootRef}
      onPointerEnter={surge}
      onPointerLeave={settle}
      onFocus={surge}
      onBlur={settle}
      className={`relative rounded-lg ${cls}`}
      style={{ ["--mk-beam-a" as string]: "17deg" }}
    >
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div aria-hidden="true" className="mk-beam-ring" />
      {children}
    </div>
  );
}

function useOnScreen(ref: React.RefObject<HTMLDivElement | null>): boolean {
  const [onScreen, setOnScreen] = React.useState(true);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => setOnScreen(entries.some((e) => e.isIntersecting)),
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return onScreen;
}

/* ---- card ---- */

function ServiceCard({ item }: { item: ServiceItem }) {
  return (
    <article className="group flex h-full flex-col rounded-lg border border-[#DCE3EB] bg-white p-5 sm:p-6 transition-shadow duration-300 hover:shadow-[0_8px_24px_-12px_rgba(23,43,69,0.18)] focus-within:shadow-[0_8px_24px_-12px_rgba(23,43,69,0.18)]">
      <img
        src={item.image}
        alt=""
        loading="lazy"
        className="mb-5 h-32 w-full shrink-0 rounded-md object-cover sm:h-36"
      />
      <h3 className="font-secondary text-xl font-semibold tracking-tight text-slate-800">
        {item.title}
      </h3>
      {item.description && (
        <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
      )}
      {item.list && item.list.length > 0 && (
        <ul className="stars-list mt-5 text-sm text-slate-600">
          {item.list.map((li) => (
            <li key={li}>{li}</li>
          ))}
        </ul>
      )}
      {item.link && (
        <a
          href={item.link}
          className="mt-auto inline-block pt-6 text-sm font-medium text-primary transition-colors hover:text-primary-light"
        >
          Learn more <span aria-hidden="true">→</span>
        </a>
      )}
    </article>
  );
}

/* ---- center-focused carousel: 5 slots on desktop, side peeks on mobile ---- */

const SPRING = { type: "spring", stiffness: 260, damping: 28 } as const;

function useDesktop(): boolean {
  const [desktop, setDesktop] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    setDesktop(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setDesktop(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return desktop;
}

export default function ServicesCarousel({ services }: { services: ServiceItem[] }) {
  const [active, setActive] = React.useState(0);
  const desktop = useDesktop();
  const n = services.length;

  // Slot gap as a % of card width; mobile/tablet keeps only the side peeks.
  const spacing = desktop ? 62 : 46;
  const maxOff = desktop ? 2 : 1;

  const offsetOf = (i: number) => {
    let o = (((i - active) % n) + n) % n;
    if (o > n / 2) o -= n;
    return o;
  };

  const prev = () => setActive((a) => (a - 1 + n) % n);
  const next = () => setActive((a) => (a + 1) % n);

  return (
    <MotionConfig reducedMotion="user">
      <div aria-roledescription="carousel" aria-label="Services">
        <div className="relative h-[38rem] overflow-hidden lg:h-[36rem]">
          {services.map((item, i) => {
            const off = offsetOf(i);
            const abs = Math.abs(off);
            const shown = abs <= maxOff;
            const isActive = off === 0;
            const scale = isActive ? 1 : abs === 1 ? (desktop ? 0.84 : 0.9) : 0.72;
            const opacity = isActive ? 1 : abs === 1 ? 0.55 : 0.3;
            return (
              <motion.div
                key={item.title}
                initial={false}
                onClick={isActive ? undefined : () => setActive(i)}
                inert={!shown}
                aria-hidden={!shown}
                className={`absolute left-1/2 top-1/2 w-[min(84vw,24rem)] lg:w-[26rem] ${
                  shown && !isActive ? "cursor-pointer" : ""
                }`}
                style={{ zIndex: isActive ? 10 : 5 - abs }}
                animate={{
                  x: `calc(-50% + ${off * spacing}%)`,
                  y: "-50%",
                  scale: shown ? scale : 0.72,
                  opacity: shown ? opacity : 0,
                }}
                transition={SPRING}
              >
                {isActive ? (
                  <BeamRing>
                    <ServiceCard item={item} />
                  </BeamRing>
                ) : (
                  <ServiceCard item={item} />
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="mt-2 flex items-center justify-center gap-3">
          <button
            type="button"
            aria-label="Previous service"
            onClick={prev}
            className="flex size-11 items-center justify-center rounded-full border border-[#DCE3EB] bg-white text-xl text-slate-700 transition-colors hover:border-[#287CCB]/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#287CCB]"
          >
            <span aria-hidden="true">‹</span>
          </button>
          <button
            type="button"
            aria-label="Next service"
            onClick={next}
            className="flex size-11 items-center justify-center rounded-full border border-[#DCE3EB] bg-white text-xl text-slate-700 transition-colors hover:border-[#287CCB]/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#287CCB]"
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>
      </div>
    </MotionConfig>
  );
}
