import { motion } from "framer-motion";
import { Check, Clock, Users2 } from "lucide-react";
import SmartImage from "./SmartImage";
import { IMAGES } from "../data/images";
import { PROGRAMS } from "../data/content";
import { useProgramSelection } from "../context/ProgramContext";

const imageFor = {
  "civil-services": IMAGES.programs.civilServices,
  "state-pcs": IMAGES.programs.statePcs,
  "banking-ssc": IMAGES.programs.bankingSsc,
  judiciary: IMAGES.programs.judiciary,
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Programs() {
  const { setSelectedProgramId } = useProgramSelection();

  return (
    <section id="programs" className="relative bg-ivory py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="eyebrow text-brass-dark mb-4"
          >
            Programs
          </motion.p>
          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
            className="font-display text-4xl sm:text-5xl text-ink leading-tight"
          >
            Four paths. One standard of rigor.
          </motion.h2>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 gap-8">
          {PROGRAMS.map((p, i) => (
            <motion.article
              key={p.id}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              variants={fadeUp}
              custom={i}
              className="group flex flex-col overflow-hidden rounded-[1.5rem] bg-white shadow-lg shadow-ink/[0.04] transition-all duration-300 hover:shadow-2xl hover:shadow-brass/10 hover:-translate-y-1.5"
            >
              <div className="relative h-52 overflow-hidden">
                <SmartImage
                  src={imageFor[p.id]}
                  alt={p.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/0 to-transparent" />
                <span className="absolute top-4 left-4 rounded-full bg-white/90 backdrop-blur px-3 py-1 text-xs font-bold text-oxblood">
                  {p.price}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-display text-2xl text-ink">{p.title}</h3>

                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs font-semibold text-stone">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={14} className="text-brass" /> {p.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users2 size={14} className="text-brass" /> {p.format}
                  </span>
                </div>

                <p className="mt-4 text-sm text-stone leading-relaxed">{p.description}</p>

                <ul className="mt-5 space-y-2">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-ink">
                      <Check size={16} className="mt-0.5 shrink-0 text-brass" />
                      {h}
                    </li>
                  ))}
                </ul>

                <a
                  href="#admissions"
                  onClick={() => setSelectedProgramId(p.id)}
                  className="mt-7 inline-flex items-center justify-center rounded-full border border-ink px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
                >
                  Reserve a Seat
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
