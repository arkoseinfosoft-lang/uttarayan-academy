import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Lock, ShieldCheck } from "lucide-react";
import { PROGRAMS } from "../data/content";
import { useProgramSelection } from "../context/ProgramContext";
import { priceToPaise } from "../utils/currency";

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

const STATUS = {
  IDLE: "idle",
  LOADING: "loading",
  NOT_CONFIGURED: "not_configured",
  ERROR: "error",
  SUCCESS: "success",
};

export default function PaymentCard({ lead }) {
  const { selectedProgramId, setSelectedProgramId } = useProgramSelection();
  const [status, setStatus] = useState(STATUS.IDLE);
  const [errorMsg, setErrorMsg] = useState("");
  const [paymentId, setPaymentId] = useState("");

  const program = PROGRAMS.find((p) => p.id === selectedProgramId) || PROGRAMS[0];
  const amountPaise = priceToPaise(program.price);

  async function handlePayNow() {
    setStatus(STATUS.LOADING);
    setErrorMsg("");

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        setStatus(STATUS.ERROR);
        setErrorMsg("Could not load the payment gateway. Check your connection and try again.");
        return;
      }

      const res = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: amountPaise,
          programId: program.id,
          programTitle: program.title,
        }),
      });

      if (res.status === 503) {
        setStatus(STATUS.NOT_CONFIGURED);
        return;
      }

      if (!res.ok) {
        throw new Error("order_failed");
      }

      const order = await res.json();

      const options = {
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        order_id: order.orderId,
        name: "Uttarayan Academy",
        description: `Seat reservation — ${program.title}`,
        prefill: {
          name: lead?.name || "",
          email: lead?.email || "",
          contact: lead?.phone || "",
        },
        theme: { color: "#B8894A" },
        handler: function (response) {
          setPaymentId(response.razorpay_payment_id);
          setStatus(STATUS.SUCCESS);
        },
        modal: {
          ondismiss: function () {
            setStatus(STATUS.IDLE);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", function () {
        setStatus(STATUS.ERROR);
        setErrorMsg("The payment could not be completed. No amount was charged.");
      });
      rzp.open();
      setStatus(STATUS.IDLE);
    } catch (err) {
      console.error(err);
      setStatus(STATUS.ERROR);
      setErrorMsg("Something went wrong while starting the payment. Please try again.");
    }
  }

  if (status === STATUS.SUCCESS) {
    return (
      <div className="rounded-2xl border border-brass-light/50 bg-white p-6 sm:p-8 text-center">
        <CheckCircle2 size={40} className="mx-auto text-brass" />
        <h3 className="mt-4 font-display text-xl sm:text-2xl text-ink">Seat Reserved</h3>
        <p className="mt-2 text-xs sm:text-sm text-stone">
          Payment reference <span className="font-semibold text-ink">{paymentId}</span>. A
          confirmation has been recorded — our admissions team will reach out within one
          business day.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-ivory bg-white p-5 sm:p-8 shadow-xl shadow-ink/[0.04]">
      <div className="flex items-center gap-2 text-brass-dark">
        <Lock size={16} />
        <span className="eyebrow">Secure Reservation</span>
      </div>

      <h3 className="mt-3 font-display text-xl sm:text-2xl text-ink">Reserve your seat</h3>
      <p className="mt-1 text-xs sm:text-sm text-stone">
        A confirmed seat holds your place in the next batch intake.
      </p>

      <label className="mt-5 sm:mt-6 block text-xs font-semibold uppercase tracking-wide text-stone">
        Select program
      </label>
      <select
        value={selectedProgramId}
        onChange={(e) => setSelectedProgramId(e.target.value)}
        className="mt-1.5 sm:mt-2 w-full rounded-xl border border-ivory bg-ivory/60 px-4 py-3 text-base sm:text-sm font-medium text-ink outline-none transition-colors focus:border-brass focus:bg-white"
      >
        {PROGRAMS.map((p) => (
          <option key={p.id} value={p.id}>
            {p.title} — {p.price}
          </option>
        ))}
      </select>

      <div className="mt-5 sm:mt-6 flex items-end justify-between border-t border-ivory pt-4 sm:pt-5">
        <span className="text-xs sm:text-sm text-stone">Amount payable</span>
        <span className="font-display text-2xl sm:text-3xl text-oxblood">{program.price}</span>
      </div>

      {status === STATUS.NOT_CONFIGURED && (
        <p className="mt-4 rounded-lg bg-brass-light/15 px-4 py-3 text-xs text-brass-dark leading-relaxed">
          Online payment isn't live yet — add <code>RAZORPAY_KEY_ID</code> and{" "}
          <code>RAZORPAY_KEY_SECRET</code> in your Vercel project settings to activate it. See
          the README for the two-minute setup.
        </p>
      )}

      {status === STATUS.ERROR && (
        <p className="mt-4 rounded-lg bg-oxblood/10 px-4 py-3 text-xs text-oxblood leading-relaxed">
          {errorMsg}
        </p>
      )}

      <motion.button
        whileTap={{ scale: 0.98 }}
        onClick={handlePayNow}
        disabled={status === STATUS.LOADING}
        className="mt-5 sm:mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 sm:py-4 text-sm font-semibold text-white transition-colors hover:bg-oxblood disabled:opacity-60"
      >
        {status === STATUS.LOADING ? "Starting secure checkout…" : `Pay ${program.price} Now`}
      </motion.button>

      <p className="mt-3.5 sm:mt-4 flex items-center justify-center gap-1.5 text-[11px] text-stone">
        <ShieldCheck size={13} className="text-brass" />
        Payments processed securely via Razorpay
      </p>
    </div>
  );
}
