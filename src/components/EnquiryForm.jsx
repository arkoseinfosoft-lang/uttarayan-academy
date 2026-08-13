import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { PROGRAMS } from "../data/content";

const FIELDS = [
  { name: "name", label: "Full name", type: "text", required: true },
  { name: "phone", label: "Phone number", type: "tel", required: true },
  { name: "email", label: "Email address", type: "email", required: true },
];

export default function EnquiryForm({ onLeadChange }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    programId: PROGRAMS[0].id,
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function update(field, value) {
    const next = { ...form, [field]: value };
    setForm(next);
    onLeadChange?.(next);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.phone || !form.email) {
      setError("Please fill in your name, phone, and email so we can reach you.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-brass-light/50 bg-ivory/50 p-6 sm:p-8 text-center">
        <CheckCircle2 size={36} className="mx-auto text-brass" />
        <h3 className="mt-4 font-display text-xl text-ink">Thank you, {form.name.split(" ")[0]}</h3>
        <p className="mt-2 text-xs sm:text-sm text-stone">
          We've noted your interest in {PROGRAMS.find((p) => p.id === form.programId)?.title}. A
          counsellor will call you within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
      <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
        {FIELDS.map((f) => (
          <div key={f.name} className={f.name === "email" ? "sm:col-span-2" : ""}>
            <label className="block text-xs font-semibold uppercase tracking-wide text-stone">
              {f.label}
            </label>
            <input
              type={f.type}
              required={f.required}
              value={form[f.name]}
              onChange={(e) => update(f.name, e.target.value)}
              className="mt-1.5 sm:mt-2 w-full rounded-xl border border-ivory bg-ivory/60 px-4 py-3 text-base sm:text-sm text-ink outline-none transition-colors focus:border-brass focus:bg-white"
              placeholder={f.label}
            />
          </div>
        ))}
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-stone">
          Program of interest
        </label>
        <select
          value={form.programId}
          onChange={(e) => update("programId", e.target.value)}
          className="mt-1.5 sm:mt-2 w-full rounded-xl border border-ivory bg-ivory/60 px-4 py-3 text-base sm:text-sm font-medium text-ink outline-none transition-colors focus:border-brass focus:bg-white"
        >
          {PROGRAMS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-stone">
          Message <span className="normal-case font-normal text-stone/70">(optional)</span>
        </label>
        <textarea
          rows={3}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          className="mt-1.5 sm:mt-2 w-full resize-none rounded-xl border border-ivory bg-ivory/60 px-4 py-3 text-base sm:text-sm text-ink outline-none transition-colors focus:border-brass focus:bg-white"
          placeholder="Tell us about your target exam or timeline"
        />
      </div>

      {error && <p className="text-xs font-medium text-oxblood">{error}</p>}

      <motion.button
        whileTap={{ scale: 0.98 }}
        type="submit"
        className="w-full rounded-full border border-ink px-6 py-3.5 sm:py-4 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white active:bg-ink active:text-white"
      >
        Request a Callback
      </motion.button>
    </form>
  );
}
