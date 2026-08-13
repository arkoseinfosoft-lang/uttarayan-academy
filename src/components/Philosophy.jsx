import { motion } from "framer-motion";
import SmartImage from "./SmartImage";
import { IMAGES } from "../data/images";
import { PILLARS } from "../data/content";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Philosophy() {
  return (
    <section id="philosophy" className="relative bg-white py-16 sm:py-28 lg:py-32 scroll-mt-20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="relative pr-4 sm:pr-8"
          >
            <div className="relative rounded-[1.5rem] sm:rounded-[1.75rem] overflow-hidden aspect-[5/4] shadow-xl shadow-ink/5 border border-ivory">
              <SmartImage
                src={IMAGES.about}
                alt="Mentor guiding students in a focused classroom session"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 right-0 sm:-bottom-8 sm:-right-4 w-36 xs:w-44 sm:w-52 rounded-xl sm:rounded-2xl overflow-hidden border-3 sm:border-4 border-white shadow-2xl">
              <SmartImage
                src={IMAGES.aboutSecondary}
                alt="Study desk with notes and morning light"
                className="h-28 sm:h-36 w-full object-cover"
              />
            </div>
          </motion.div>

          <div className="mt-4 lg:mt-0">
            <motion.p
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="eyebrow text-brass-dark mb-3 sm:mb-4"
            >
              Our Philosophy
            </motion.p>
            <motion.h2
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
              className="font-display text-3xl xs:text-4xl sm:text-5xl leading-tight text-ink"
            >
              Preparation is a craft.
              <br />
              We treat it like one.
            </motion.h2>
            <motion.p
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={2}
              className="mt-4 sm:mt-6 text-base sm:text-lg text-stone leading-relaxed max-w-lg"
            >
              Uttarayan Academy was founded on a simple observation: candidates
              rarely fail from a lack of information — they fail from a lack of
              structure, feedback, and someone who notices when they drift off
              course. Everything here is built to close that gap.
            </motion.p>
          </div>
        </div>

        <div className="mt-14 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              custom={i}
              className="group rounded-2xl border border-ivory bg-ivory/40 p-5 sm:p-7 transition-all duration-300 hover:border-brass-light hover:bg-white hover:shadow-xl hover:shadow-brass/5 hover:-translate-y-1"
            >
              <span className="eyebrow text-brass">{`0${i + 1}`}</span>
              <h3 className="mt-3 sm:mt-4 font-display text-lg sm:text-xl text-ink">{p.title}</h3>
              <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-stone leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
