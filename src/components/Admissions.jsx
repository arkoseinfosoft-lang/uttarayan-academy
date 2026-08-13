import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import EnquiryForm from "./EnquiryForm";
import PaymentCard from "./PaymentCard";

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const CONTACT = [
  { icon: MapPin, label: "Hazratganj, Lucknow, Uttar Pradesh" },
  { icon: Phone, label: "+91 98765 43210" },
  { icon: Mail, label: "admissions@uttarayanacademy.example" },
];

export default function Admissions() {
  const [lead, setLead] = useState(null);

  return (
    <section id="admissions" className="relative bg-white py-16 sm:py-28 lg:py-32 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="max-w-2xl">
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="eyebrow text-brass-dark mb-3 sm:mb-4"
          >
            Admissions
          </motion.p>
          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={1}
            className="font-display text-3xl xs:text-4xl sm:text-5xl text-ink leading-tight"
          >
            Begin the climb.
          </motion.h2>
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={2}
            className="mt-4 sm:mt-5 text-base sm:text-lg text-stone leading-relaxed"
          >
            Speak with a counsellor first, or reserve your seat directly —
            either way, the next batch is filling up.
          </motion.p>

          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={3}
            className="mt-6 sm:mt-8 space-y-2.5 sm:space-y-3"
          >
            {CONTACT.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-xs sm:text-sm text-ink">
                <span className="flex h-8 sm:h-9 w-8 sm:w-9 shrink-0 items-center justify-center rounded-full bg-ivory text-brass-dark">
                  <Icon size={15} />
                </span>
                <span className="break-all sm:break-normal">{label}</span>
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="mt-12 sm:mt-16 grid lg:grid-cols-2 gap-6 sm:gap-8 items-start">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="rounded-2xl border border-ivory bg-ivory/30 p-5 sm:p-8"
          >
            <h3 className="font-display text-xl sm:text-2xl text-ink mb-1">Request a callback</h3>
            <p className="text-xs sm:text-sm text-stone mb-5 sm:mb-6">
              No commitment — a counsellor will help you pick the right program.
            </p>
            <EnquiryForm onLeadChange={setLead} />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            custom={1}
          >
            <PaymentCard lead={lead} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
