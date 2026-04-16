"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./ui/Button";
import { Input } from "./ui/Input";

interface BookingFlowProps {
  crecheId: string;
  crecheName: string;
  pricePerNight: number;
  onClose: () => void;
  onSuccess?: (bookingId: string) => void;
}

const steps = ["Dates", "Pets", "Confirm", "Pay"];

export default function BookingFlow({
  crecheId,
  crecheName,
  pricePerNight,
  onClose,
  onSuccess,
}: BookingFlowProps) {
  const [step, setStep] = useState(0);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  const nights =
    checkIn && checkOut
      ? Math.max(
          0,
          Math.ceil(
            (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
              (1000 * 60 * 60 * 24)
          )
        )
      : 0;

  const subtotal = nights * pricePerNight;
  const serviceFee = Math.round(subtotal * 0.05);
  const total = subtotal + serviceFee;

  const handlePay = async () => {
    setLoading(true);
    // In production: call /api/payment/create-order, then openRazorpayCheckout
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    onSuccess?.("mock_booking_id");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-bark/60 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white border-2 border-bark shadow-hard w-full max-w-lg"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b-2 border-bark bg-cream">
          <h2 className="font-display font-semibold text-bark text-lg">
            Book {crecheName}
          </h2>
          <button
            onClick={onClose}
            className="text-muted hover:text-bark transition-colors text-xl"
          >
            ✕
          </button>
        </div>

        {/* Step indicator */}
        <div className="flex border-b-2 border-bark">
          {steps.map((s, i) => (
            <div
              key={s}
              className={`flex-1 py-2.5 text-center text-xs font-body border-r-2 border-bark last:border-r-0 ${
                i === step
                  ? "bg-amber text-white font-medium"
                  : i < step
                  ? "bg-sage text-white"
                  : "bg-cream text-muted"
              }`}
            >
              {i < step ? "✓ " : ""}{s}
            </div>
          ))}
        </div>

        {/* Step content */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="dates"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <h3 className="font-display font-semibold text-bark text-base mb-4">
                  Choose your dates
                </h3>
                <Input
                  label="Check-In"
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                />
                <Input
                  label="Check-Out"
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  min={checkIn || new Date().toISOString().split("T")[0]}
                />
                {nights > 0 && (
                  <div className="bg-sand border-2 border-bark p-3 text-sm font-body text-bark">
                    {nights} night{nights > 1 ? "s" : ""} × ₹{pricePerNight.toLocaleString("en-IN")} ={" "}
                    <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
                  </div>
                )}
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="pets"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="font-display font-semibold text-bark text-base mb-4">
                  Which pets are staying?
                </h3>
                <div className="bg-sand border-2 border-bark p-4 text-sm font-body text-muted mb-4">
                  No pets added yet. You can add pets from your{" "}
                  <a href="/dashboard/owner" className="text-amber underline">
                    dashboard
                  </a>
                  .
                </div>
                <Input
                  label="Special notes for the creche"
                  placeholder="Dietary needs, medications, behaviour notes..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="confirm"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="font-display font-semibold text-bark text-base mb-4">
                  Confirm booking
                </h3>
                <div className="space-y-3">
                  {[
                    ["Creche", crecheName],
                    ["Check-In", checkIn || "—"],
                    ["Check-Out", checkOut || "—"],
                    ["Nights", String(nights)],
                    ["Subtotal", `₹${subtotal.toLocaleString("en-IN")}`],
                    ["Service Fee (5%)", `₹${serviceFee.toLocaleString("en-IN")}`],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between text-sm font-body border-b border-sand pb-2">
                      <span className="text-muted">{k}</span>
                      <span className="text-bark font-medium">{v}</span>
                    </div>
                  ))}
                  <div className="flex justify-between text-base font-display font-semibold border-t-2 border-bark pt-3">
                    <span>Total</span>
                    <span className="text-amber">₹{total.toLocaleString("en-IN")}</span>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="pay"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="text-center"
              >
                <h3 className="font-display font-semibold text-bark text-base mb-2">
                  Complete payment
                </h3>
                <p className="text-xs text-muted font-body mb-6">
                  Secured by Razorpay. Your contact details are not shared.
                </p>
                <div className="bg-sand border-2 border-bark p-4 mb-6 text-left space-y-1">
                  <div className="flex justify-between text-sm font-body">
                    <span className="text-muted">Total Due</span>
                    <span className="font-display font-semibold text-amber text-xl">
                      ₹{total.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  loading={loading}
                  onClick={handlePay}
                >
                  Pay ₹{total.toLocaleString("en-IN")} via Razorpay →
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="flex gap-3 px-6 pb-6">
          {step > 0 && (
            <Button variant="ghost" size="md" onClick={() => setStep(step - 1)} className="flex-1">
              ← Back
            </Button>
          )}
          {step < steps.length - 1 && (
            <Button
              variant="primary"
              size="md"
              onClick={() => setStep(step + 1)}
              disabled={step === 0 && nights === 0}
              className="flex-1"
            >
              Next →
            </Button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
