import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { NAV_SECTIONS } from "../data/content";

export default function AscensionArc({ activeId }) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  });

  const scaleY = smoothProgress;
  const sunTop = useTransform(smoothProgress, (v) => `${v * 100}%`);

  return (
    <div
      className="hidden lg:flex fixed right-7 top-1/2 -translate-y-1/2 z-40 flex-col items-center h-[46vh]"
      aria-hidden="true"
    >
      <div className="relative w-px h-full bg-ink/10">
        <motion.div
          className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-brass via-brass-light to-oxblood origin-top"
          style={{ scaleY }}
        />

        {NAV_SECTIONS.map((s, i) => {
          const pct = (i / (NAV_SECTIONS.length - 1)) * 100;
          const isActive = activeId === s.id;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="group absolute -left-[5px] flex items-center"
              style={{ top: `${pct}%` }}
              aria-label={`Go to ${s.label}`}
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-[11px] h-[11px] bg-brass shadow-[0_0_0_4px_rgba(184,137,74,0.18)]"
                    : "w-[7px] h-[7px] bg-ink/20 group-hover:bg-brass-light"
                }`}
              />
              <span className="pointer-events-none absolute right-5 whitespace-nowrap rounded-md bg-ink px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                {s.label}
              </span>
            </a>
          );
        })}

        <motion.div
          className="absolute -left-[7px] w-[15px] h-[15px] rounded-full bg-brass-light shadow-[0_0_12px_rgba(217,182,124,0.9)]"
          style={{ top: sunTop }}
        />
      </div>
    </div>
  );
}
