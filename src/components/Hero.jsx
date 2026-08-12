import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import SmartImage from "./SmartImage";
import CountUp from "./CountUp";
import { IMAGES } from "../data/images";
import { STATS } from "../data/content";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-sunrise overflow-hidden pt-28 pb-20 sm:pt-32"
    >
      {/* decorative rising arc */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-40 flex justify-center opacity-70">
        <svg width="1100" height="550" viewBox="0 0 1100 550" fill="none">
          <path
            d="M50 500 A500 500 0 0 1 1050 500"
            stroke="url(#arcGrad)"
            strokeWidth="1.5"
            strokeDasharray="2 10"
          />
          <defs>
            <linearGradient id="arcGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#B8894A" />
              <stop offset="100%" stopColor="#6E2C3B" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-[1.05fr_0.95fr] gap-14 items-center">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={item} className="eyebrow text-brass-dark mb-5">
            Uttarayan Academy · Est. 2011 · Lucknow
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-[2.6rem] leading-[1.08] sm:text-6xl sm:leading-[1.05] text-ink"
          >
            Discipline before dawn.
            <br />
            <span className="italic text-oxblood">Distinction</span> by design.
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-lg text-stone leading-relaxed">
            A premier coaching institute for UPSC, State PCS, Banking, SSC and
            Judiciary examinations — built on personal mentorship, rigorous
            practice, and a decade of documented results.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#programs"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-oxblood"
            >
              Explore Programs
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#admissions"
              className="inline-flex items-center gap-2 rounded-full border border-brass px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-brass hover:text-white"
            >
              Book Free Counselling
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-8 max-w-xl"
          >
            {STATS.map((s) => (
              <div key={s.label}>
                <CountUp value={s.value} suffix={s.suffix} />
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-stone">
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-ink/10 aspect-[4/5]">
            <SmartImage
              src={IMAGES.hero}
              alt="Student preparing with focused study at Uttarayan Academy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
          </div>

          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-10 -bottom-10 w-48 rounded-2xl overflow-hidden shadow-2xl border-4 border-white"
          >
            <SmartImage
              src={IMAGES.heroSecondary}
              alt="Candidate writing a practice examination"
              className="h-32 w-full object-cover"
            />
          </motion.div>

          <div className="absolute -right-6 top-10 rounded-2xl bg-white/90 backdrop-blur px-5 py-4 shadow-xl border border-brass-light/40">
            <p className="font-display text-2xl text-oxblood">97%</p>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-stone">
              batch satisfaction
            </p>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#philosophy"
        aria-label="Scroll to philosophy section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-stone hover:text-brass-dark transition-colors"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown size={26} />
      </motion.a>
    </section>
  );
}
