// Vercel serverless function: POST /api/create-order
// Creates a Razorpay order server-side so the amount can never be tampered
// with from the browser, and the key secret never reaches the client.
//
// Requires these environment variables to be set in your Vercel project
// (Project Settings -> Environment Variables):
//   RAZORPAY_KEY_ID
//   RAZORPAY_KEY_SECRET
//
// Until those are set, this endpoint responds with a clear 503 instead of
// crashing, and the frontend shows a friendly "not configured yet" message.

import Razorpay from "razorpay";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET } = process.env;

  if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) {
    return res.status(503).json({
      error: "payment_not_configured",
      message:
        "Razorpay keys are not set on the server yet. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in Vercel project settings.",
    });
  }

  try {
    const { amount, programId, programTitle } = req.body || {};

    const amountInPaise = Number(amount);
    if (!amountInPaise || amountInPaise <= 0) {
      return res.status(400).json({ error: "invalid_amount" });
    }

    const razorpay = new Razorpay({
      key_id: RAZORPAY_KEY_ID,
      key_secret: RAZORPAY_KEY_SECRET,
    });

    const order = await razorpay.orders.create({
      amount: amountInPaise,
      currency: "INR",
      receipt: `uttarayan_${programId || "program"}_${Date.now()}`,
      notes: {
        programId: programId || "",
        programTitle: programTitle || "",
      },
    });

    return res.status(200).json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: RAZORPAY_KEY_ID,
    });
  } catch (err) {
    console.error("create-order error:", err);
    return res.status(500).json({ error: "order_creation_failed" });
  }
}
