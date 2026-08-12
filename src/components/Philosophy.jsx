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
    <section id="philosophy" className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="relative"
          >
            <div className="relative rounded-[1.75rem] overflow-hidden aspect-[5/4] shadow-xl shadow-ink/5">
              <SmartImage
                src={IMAGES.about}
                alt="Mentor guiding students in a focused classroom session"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-8 w-40 sm:w-48 rounded-2xl overflow-hidden border-4 border-white shadow-2xl">
              <SmartImage
                src={IMAGES.aboutSecondary}
                alt="Study desk with notes and morning light"
                className="h-32 w-full object-cover"
              />
            </div>
          </motion.div>

          <div>
            <motion.p
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="eyebrow text-brass-dark mb-4"
            >
              Our Philosophy
            </motion.p>
            <motion.h2
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              custom={1}
              className="font-display text-4xl sm:text-5xl leading-tight text-ink"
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
              className="mt-6 text-lg text-stone leading-relaxed max-w-lg"
            >
              Uttarayan Academy was founded on a simple observation: candidates
              rarely fail from a lack of information — they fail from a lack of
              structure, feedback, and someone who notices when they drift off
              course. Everything here is built to close that gap.
            </motion.p>
          </div>
        </div>

        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              variants={fadeUp}
              custom={i}
              className="group rounded-2xl border border-ivory bg-ivory/40 p-7 transition-all duration-300 hover:border-brass-light hover:bg-white hover:shadow-xl hover:shadow-brass/5 hover:-translate-y-1"
            >
              <span className="eyebrow text-brass">{`0${i + 1}`}</span>
              <h3 className="mt-4 font-display text-xl text-ink">{p.title}</h3>
              <p className="mt-3 text-sm text-stone leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
