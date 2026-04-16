// Razorpay utility — order creation must happen server-side
// Use this in API routes only (never expose secret on client)

export interface RazorpayOrder {
  id: string;
  amount: number; // in paise (₹1 = 100 paise)
  currency: string;
  receipt: string;
}

export interface RazorpayCheckoutOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: {
    name: string;
    email: string;
    contact?: string;
  };
  theme: {
    color: string;
  };
  handler: (response: RazorpayResponse) => void;
}

export interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

/**
 * Opens Razorpay checkout on the client side.
 * Call this after creating an order via the /api/payment/create-order API route.
 */
export function openRazorpayCheckout(options: RazorpayCheckoutOptions) {
  if (typeof window === "undefined") return;

  // Razorpay checkout script must be loaded — see layout.tsx
  const rzp = new (window as any).Razorpay(options);
  rzp.open();
}

/**
 * Formats amount in paise to Indian Rupee display string.
 */
export function formatINR(paise: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(paise / 100);
}
