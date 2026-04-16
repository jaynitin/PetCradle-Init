"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import StarRating from "@/components/ui/StarRating";
import Card from "@/components/ui/Card";

// ─── Mock Data ───────────────────────────────────────────────────────────────

const MOCK_CRECHES: Record<string, Creche> = {
  default: {
    id: "1",
    name: "Pawsome Haven",
    city: "Bangalore",
    area: "Indiranagar",
    rating: 4.7,
    reviewCount: 42,
    verified: true,
    tier: "premium",
    description:
      "Pawsome Haven is a cozy, home-based pet creche run by certified animal behaviourists. We provide a safe, loving environment where your pet feels truly at home. Our space is fully air-conditioned, with a dedicated play area, nap zones, and 24/7 live camera access for peace of mind.",
    capacity: 8,
    petTypes: ["Dogs", "Cats", "Rabbits"],
    houseRules: [
      "Pets must be vaccinated and up to date on anti-rabies shots.",
      "No aggressive pets — we do a trial visit before confirming bookings.",
      "Owners must provide food for the first stay.",
      "Pick-up and drop-off between 7 AM – 8 PM only.",
      "A minimum 24-hour advance booking is required.",
    ],
    vetReference: true,
    pricePerNight: 850,
  },
};

interface Creche {
  id: string;
  name: string;
  city: string;
  area: string;
  rating: number;
  reviewCount: number;
  verified: boolean;
  tier: "basic" | "premium" | "featured";
  description: string;
  capacity: number;
  petTypes: string[];
  houseRules: string[];
  vetReference: boolean;
  pricePerNight: number;
}

const MOCK_REVIEWS = [
  {
    id: "r1",
    reviewer: "Ananya S.",
    date: "March 2026",
    rating: 5,
    text: "Absolutely wonderful experience! Our golden retriever Bruno came back so happy and well-cared for. The live camera feed was such a relief. Will definitely book again.",
  },
  {
    id: "r2",
    reviewer: "Ravi M.",
    date: "February 2026",
    rating: 4,
    text: "Great setup, clean and safe. The team is very communicative. Knocked off one star because pick-up timings are a bit strict, but overall fantastic service.",
  },
  {
    id: "r3",
    reviewer: "Priya K.",
    date: "January 2026",
    rating: 5,
    text: "Our two cats were anxious about being in a new place, but the caretakers gave them so much attention. Highly recommend for multi-pet families.",
  },
];

// ─── Calendar Helper ─────────────────────────────────────────────────────────

const UNAVAILABLE_DATES = new Set([3, 7, 8, 14, 21, 22, 28]);

function AvailabilityCalendar() {
  const now = new Date(2026, 3, 1); // April 2026
  const year = now.getFullYear();
  const month = now.getMonth();
  const monthName = now.toLocaleString("default", { month: "long" });
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay(); // 0 = Sun
  const dayLabels = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  // pad to complete last row
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div className="max-w-sm">
      <p className="font-display text-xl font-semibold text-bark mb-4">
        {monthName} {year}
      </p>
      <div className="border-2 border-bark shadow-hard bg-white p-4">
        <div className="grid grid-cols-7 gap-1 mb-2">
          {dayLabels.map((d) => (
            <div key={d} className="text-center text-xs font-body text-muted py-1">
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {cells.map((day, idx) => {
            if (!day)
              return <div key={`empty-${idx}`} className="h-9" />;
            const unavailable = UNAVAILABLE_DATES.has(day);
            return (
              <div
                key={day}
                className={[
                  "h-9 flex items-center justify-center text-sm font-body border",
                  unavailable
                    ? "bg-terracotta/20 border-terracotta text-terracotta line-through cursor-not-allowed"
                    : "border-sand bg-cream text-bark hover:bg-amber hover:text-white hover:border-bark cursor-pointer transition-colors",
                ].join(" ")}
              >
                {day}
              </div>
            );
          })}
        </div>
        <div className="flex gap-4 mt-4 pt-3 border-t-2 border-sand">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-cream border border-sand" />
            <span className="text-xs font-body text-muted">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-terracotta/20 border border-terracotta" />
            <span className="text-xs font-body text-muted">Unavailable</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Chat Modal ───────────────────────────────────────────────────────────────

function ChatModal({ crecheName, onClose }: { crecheName: string; onClose: () => void }) {
  const [messages, setMessages] = useState([
    { from: "creche", text: `Hi! Welcome to ${crecheName}. How can we help you today?` },
  ]);
  const [input, setInput] = useState("");

  function send() {
    const trimmed = input.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { from: "user", text: trimmed },
      { from: "creche", text: "Thanks for your message! We'll get back to you shortly." },
    ]);
    setInput("");
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-bark/40 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ type: "spring", damping: 22, stiffness: 280 }}
        className="w-full max-w-md bg-white border-2 border-bark shadow-hard flex flex-col"
        style={{ maxHeight: "85vh" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b-2 border-bark bg-cream">
          <div>
            <p className="font-display font-semibold text-bark">{crecheName}</p>
            <p className="text-xs font-body text-muted">Typically replies within 1 hr</p>
          </div>
          <button
            onClick={onClose}
            className="text-muted hover:text-bark text-xl leading-none font-body"
          >
            ✕
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={[
                  "max-w-[78%] px-4 py-2.5 text-sm font-body border-2",
                  msg.from === "user"
                    ? "bg-amber text-white border-bark shadow-hard-sm"
                    : "bg-sand text-bark border-bark",
                ].join(" ")}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="border-t-2 border-bark p-3 flex gap-2 bg-white">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Type a message…"
            className="flex-1 border-2 border-bark bg-cream px-3 py-2 text-sm font-body text-bark placeholder:text-muted focus:outline-none focus:border-amber"
          />
          <Button size="sm" onClick={send}>
            Send
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Booking Widget ───────────────────────────────────────────────────────────

function BookingWidget({
  pricePerNight,
  onMessage,
}: {
  pricePerNight: number;
  onMessage: () => void;
}) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const nights =
    checkIn && checkOut
      ? Math.max(
          0,
          Math.round(
            (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
              (1000 * 60 * 60 * 24)
          )
        )
      : 0;

  const subtotal = nights * pricePerNight;
  const serviceFee = nights > 0 ? Math.round(subtotal * 0.05) : 0;
  const total = subtotal + serviceFee;

  return (
    <Card shadow="amber" padding="lg" className="sticky top-8">
      <p className="font-display text-2xl font-semibold text-bark mb-1">
        ₹{pricePerNight.toLocaleString("en-IN")}
        <span className="text-sm font-body text-muted font-normal"> / night</span>
      </p>
      <div className="flex items-center gap-1 mb-5">
        <StarRating rating={4.7} size="sm" />
        <span className="text-xs font-body text-muted">4.7 (42 reviews)</span>
      </div>

      <div className="border-2 border-bark mb-4">
        <div className="p-3 border-b-2 border-bark">
          <label className="block text-xs font-body text-muted mb-1 uppercase tracking-wider">
            Check-In
          </label>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full bg-transparent font-body text-sm text-bark focus:outline-none"
          />
        </div>
        <div className="p-3">
          <label className="block text-xs font-body text-muted mb-1 uppercase tracking-wider">
            Check-Out
          </label>
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full bg-transparent font-body text-sm text-bark focus:outline-none"
          />
        </div>
      </div>

      <Button variant="primary" size="lg" className="w-full mb-3">
        Book Now
      </Button>
      <Button variant="ghost" size="lg" className="w-full" onClick={onMessage}>
        Message Creche
      </Button>

      {nights > 0 && (
        <div className="mt-5 pt-4 border-t-2 border-sand space-y-2">
          <div className="flex justify-between text-sm font-body text-bark">
            <span>
              ₹{pricePerNight.toLocaleString("en-IN")} × {nights} night{nights !== 1 ? "s" : ""}
            </span>
            <span>₹{subtotal.toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between text-sm font-body text-muted">
            <span>Service fee (5%)</span>
            <span>₹{serviceFee.toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between text-base font-body font-semibold text-bark border-t-2 border-bark pt-2 mt-2">
            <span>Total</span>
            <span>₹{total.toLocaleString("en-IN")}</span>
          </div>
        </div>
      )}
    </Card>
  );
}

// ─── Tab Content ─────────────────────────────────────────────────────────────

function AboutTab({ creche }: { creche: Creche }) {
  return (
    <div className="space-y-8">
      {/* Description */}
      <div>
        <h3 className="font-display text-xl font-semibold text-bark mb-3">About</h3>
        <p className="font-body text-bark leading-relaxed">{creche.description}</p>
      </div>

      {/* Capacity */}
      <div>
        <h3 className="font-display text-xl font-semibold text-bark mb-3">Capacity</h3>
        <div className="inline-flex items-center gap-2 bg-sand border-2 border-bark px-4 py-2 shadow-hard">
          <span className="text-xl">🐾</span>
          <span className="font-body text-bark">
            Up to <strong>{creche.capacity} pets</strong> at a time
          </span>
        </div>
      </div>

      {/* Pet Types */}
      <div>
        <h3 className="font-display text-xl font-semibold text-bark mb-3">Accepts</h3>
        <div className="flex flex-wrap gap-2">
          {creche.petTypes.map((pt) => (
            <Badge key={pt} variant="sage">
              {pt}
            </Badge>
          ))}
        </div>
      </div>

      {/* House Rules */}
      <div>
        <h3 className="font-display text-xl font-semibold text-bark mb-3">House Rules</h3>
        <ul className="space-y-2">
          {creche.houseRules.map((rule, i) => (
            <li key={i} className="flex gap-3 font-body text-sm text-bark">
              <span className="mt-0.5 text-amber flex-shrink-0">▸</span>
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Vet Reference */}
      <div className="bg-cream border-2 border-bark p-4 shadow-hard-sage flex items-start gap-3">
        <span className="text-2xl">{creche.vetReference ? "✅" : "⚠️"}</span>
        <div>
          <p className="font-display font-semibold text-bark">
            {creche.vetReference ? "Vet Reference Verified" : "Vet Reference Pending"}
          </p>
          <p className="text-sm font-body text-muted mt-0.5">
            {creche.vetReference
              ? "This creche has a registered vet on record and conducts regular health checks."
              : "Vet reference has not yet been verified by PetCradle."}
          </p>
        </div>
      </div>
    </div>
  );
}

function ReviewsTab() {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-4 pb-4 border-b-2 border-sand">
        <div className="text-center">
          <p className="font-display text-5xl font-semibold text-bark">4.7</p>
          <StarRating rating={5} size="lg" />
          <p className="text-xs font-body text-muted mt-1">42 reviews</p>
        </div>
        <div className="flex-1 space-y-2 pl-4">
          {[
            { label: "Cleanliness", val: 5 },
            { label: "Care Quality", val: 5 },
            { label: "Communication", val: 4 },
            { label: "Value", val: 4 },
          ].map(({ label, val }) => (
            <div key={label} className="flex items-center gap-3">
              <span className="text-xs font-body text-muted w-28 flex-shrink-0">{label}</span>
              <div className="flex-1 h-2 bg-sand border border-bark">
                <div
                  className="h-full bg-amber"
                  style={{ width: `${(val / 5) * 100}%` }}
                />
              </div>
              <span className="text-xs font-body text-bark w-4">{val}</span>
            </div>
          ))}
        </div>
      </div>

      {MOCK_REVIEWS.map((review) => (
        <Card key={review.id} shadow="hard" padding="md">
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="font-body font-medium text-bark">{review.reviewer}</p>
              <p className="text-xs font-body text-muted">{review.date}</p>
            </div>
            <StarRating rating={review.rating} size="sm" />
          </div>
          <p className="text-sm font-body text-bark leading-relaxed">{review.text}</p>
        </Card>
      ))}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

type Tab = "about" | "reviews" | "availability";

export default function CrechePage({ params }: { params: { id: string } }) {
  const creche = MOCK_CRECHES[params.id] ?? MOCK_CRECHES["default"];
  const [activeTab, setActiveTab] = useState<Tab>("about");
  const [chatOpen, setChatOpen] = useState(false);

  const tabs: { id: Tab; label: string }[] = [
    { id: "about", label: "About" },
    { id: "reviews", label: "Reviews" },
    { id: "availability", label: "Availability" },
  ];

  return (
    <div className="min-h-screen bg-cream">
      {/* ── Photo Gallery ── */}
      <section className="border-b-2 border-bark">
        <div className="max-w-6xl mx-auto px-4 pt-6 pb-0">
          <div className="grid grid-cols-3 gap-2 h-72 sm:h-96">
            {/* Large photo */}
            <div className="col-span-2 bg-sand border-2 border-bark flex items-center justify-center shadow-hard">
              <span className="text-6xl select-none">🏡</span>
            </div>
            {/* Two small photos */}
            <div className="flex flex-col gap-2">
              <div className="flex-1 bg-sand border-2 border-bark flex items-center justify-center shadow-hard-sand">
                <span className="text-4xl select-none">🐶</span>
              </div>
              <div className="flex-1 bg-sand border-2 border-bark flex items-center justify-center shadow-hard-sand">
                <span className="text-4xl select-none">🐱</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* ── Left: Main Content ── */}
          <div className="flex-1 min-w-0">
            {/* Header */}
            <div className="mb-6">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {creche.verified && (
                  <Badge variant="verified">🏅 Verified</Badge>
                )}
                <Badge
                  variant={
                    creche.tier === "premium"
                      ? "premium"
                      : creche.tier === "featured"
                      ? "featured"
                      : "basic"
                  }
                >
                  {creche.tier === "premium"
                    ? "★ Premium"
                    : creche.tier === "featured"
                    ? "⚡ Featured"
                    : "Basic"}
                </Badge>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-bark mb-1">
                {creche.name}
              </h1>
              <p className="font-body text-muted mb-3">
                📍 {creche.area}, {creche.city}
              </p>
              <div className="flex items-center gap-2">
                <StarRating rating={Math.round(creche.rating)} size="md" />
                <span className="font-body text-bark font-medium">{creche.rating}</span>
                <span className="text-muted font-body text-sm">
                  ({creche.reviewCount} reviews)
                </span>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b-2 border-bark mb-6">
              <div className="flex gap-0">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={[
                      "relative px-5 py-3 font-body text-sm font-medium transition-colors",
                      activeTab === tab.id
                        ? "text-bark bg-amber border-b-0"
                        : "text-muted hover:text-bark hover:bg-sand",
                    ].join(" ")}
                  >
                    {tab.label}
                    {activeTab === tab.id && (
                      <motion.div
                        layoutId="tab-underline"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-bark"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
              >
                {activeTab === "about" && <AboutTab creche={creche} />}
                {activeTab === "reviews" && <ReviewsTab />}
                {activeTab === "availability" && <AvailabilityCalendar />}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ── Right: Booking Widget ── */}
          <div className="lg:w-80 xl:w-96 flex-shrink-0">
            <BookingWidget
              pricePerNight={creche.pricePerNight}
              onMessage={() => setChatOpen(true)}
            />
          </div>
        </div>
      </div>

      {/* ── Chat Modal ── */}
      <AnimatePresence>
        {chatOpen && (
          <ChatModal
            crecheName={creche.name}
            onClose={() => setChatOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
