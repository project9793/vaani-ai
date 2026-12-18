// ---------------------------------------------------------------------------
// Product switches
//
// Payments are intentionally OFF: no gateway is wired, no checkout runs and
// nothing can be charged. Flip PAYMENTS_ENABLED to true once Razorpay /
// Cashfree / Stripe is connected and the buy buttons become live again.
// ---------------------------------------------------------------------------

export const PAYMENTS_ENABLED = false;

export const PAYMENTS_NOTE =
  "Payments abhi active nahi hain. Koi charge nahi hoga — plans sirf preview ke liye hain.";

export const PAYMENTS_CTA = "Payment coming soon";
