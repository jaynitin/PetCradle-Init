"use client";

import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";

// ─── Types ────────────────────────────────────────────────────────────────────
type MainTab = "bookings" | "calendar" | "reviews" | "analytics" | "subscription";
type BookingSubTab = "incoming" | "confirmed" | "completed";
type BookingStatus = "incoming" | "confirmed" | "completed";
type DateState = "booked" | "available" | "blocked";

interface OperatorBooking {
  id: string;
  ownerName: string;
  petType: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  amount: number;
  status: BookingStatus;
}

interface Review {
  id: string;
  ownerName: string;
  rating: number;
  text: string;
  date: string;
}

// ─── Mock Data ─────────────────────────────────────────────────────────────────
const MOCK_BOOKINGS: OperatorBooking[] = [
  { id: "ob1", ownerName: "Anjali Sharma", petType: "Dog (Labrador)", checkIn: "2026-04-15", checkOut: "2026-04-18", nights: 3, amount: 4500, status: "incoming" },
  { id: "ob2", ownerName: "Rohan Mehta",   petType: "Cat (Persian)",  checkIn: "2026-04-20", checkOut: "2026-04-23", nights: 3, amount: 3900, status: "incoming" },
  { id: "ob3", ownerName: "Priya Iyer",    petType: "Dog (Beagle)",   checkIn: "2026-04-10", checkOut: "2026-04-13", nights: 3, amount: 4200, status: "confirmed" },
  { id: "ob4", ownerName: "Karan Bose",    petType: "Rabbit",         checkIn: "2026-03-20", checkOut: "2026-03-25", nights: 5, amount: 5500, status: "confirmed" },
  { id: "ob5", ownerName: "Sneha Reddy",   petType: "Cat (Siamese)",  checkIn: "2026-03-01", checkOut: "2026-03-05", nights: 4, amount: 4800, status: "completed" },
  { id: "ob6", ownerName: "Vishi Nair",    petType: "Dog (Poodle)",   checkIn: "2026-02-14", checkOut: "2026-02-16", nights: 2, amount: 2600, status: "completed" },
];

const MOCK_REVIEWS: Review[] = [
  {
    id: "r1",
    ownerName: "Anjali Sharma",
    rating: 5,
    text: "Absolutely wonderful experience! Bruno came back happy and well-fed. The staff sent daily updates with photos. Will definitely rebook!",
    date: "March 28, 2026",
  },
  {
    id: "r2",
    ownerName: "Rohan Mehta",
    rating: 4,
    text: "Very clean facility and caring staff. My cat was initially shy but settled in quickly. Minor delay in response to messages, but overall great.",
    date: "March 15, 2026",
  },
  {
    id: "r3",
    ownerName: "Sneha Reddy",
    rating: 5,
    text: "The best pet boarding experience in Bengaluru, hands down. Professional, loving, and the facilities are spotless. Highly recommended!",
    date: "March 5, 2026",
  },
];

const BAR_DATA = [
  { month: "Nov", bookings: 6 },
  { month: "Dec", bookings: 11 },
  { month: "Jan", bookings: 8 },
  { month: "Feb", bookings: 9 },
  { month: "Mar", bookings: 13 },
  { month: "Apr", bookings: 7 },
];

const PLANS = [
  {
    key: "basic",
    name: "Basic",
    price: 999,
    current: true,
    features: ["Listed in search results", "Up to 10 bookings/month", "Basic profile page", "Email support", "Standard response time"],
  },
  {
    key: "featured",
    name: "Featured",
    price: 1999,
    current: false,
    features: ["✦ Featured badge on profile", "Unlimited bookings", "Priority search placement", "In-app messaging", "Faster response SLA"],
  },
  {
    key: "premium",
    name: "Premium",
    price: 3499,
    current: false,
    features: ["⭐ Premium badge", "Top of search results", "Dedicated account manager", "Analytics dashboard", "Custom profile branding"],
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

function StarDisplay({ rating, size = "sm" }: { rating: number; size?: "sm" | "lg" }) {
  const sz = size === "lg" ? "text-2xl" : "text-sm";
  return (
    <span className={sz}>
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} className={s <= rating ? "text-amber" : "text-sand"}>★</span>
      ))}
    </span>
  );
}

const tabVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.25, ease: "easeOut" } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.18 } },
};

// ─── Bookings Tab ─────────────────────────────────────────────────────────────
function BookingsTab() {
  const [sub, setSub] = useState<BookingSubTab>("incoming");
  const [bookings, setBookings] = useState<OperatorBooking[]>(MOCK_BOOKINGS);

  const filtered = bookings.filter((b) => b.status === sub);

  function accept(id: string) {
    setBookings((prev) => prev.map((b) => b.id === id ? { ...b, status: "confirmed" as BookingStatus } : b));
  }
  function decline(id: string) {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  }

  return (
    <div>
      <div className="flex gap-2 mb-6">
        {(["incoming", "confirmed", "completed"] as BookingSubTab[]).map((s) => (
          <button
            key={s}
            onClick={() => setSub(s)}
            className={`px-4 py-1.5 text-xs font-body font-medium border-2 border-bark transition-all duration-100 capitalize
              ${sub === s ? "bg-bark text-cream shadow-hard-amber" : "bg-white text-bark hover:bg-sand"}`}
          >
            {s}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={sub} variants={tabVariants} initial="initial" animate="animate" exit="exit" className="space-y-4">
          {filtered.length === 0 && (
            <Card className="text-center text-muted font-body text-sm py-12">No {sub} bookings.</Card>
          )}
          {filtered.map((b) => (
            <div
              key={b.id}
              className={`border-2 border-bark bg-white p-5 shadow-hard flex flex-col sm:flex-row sm:items-center gap-4
                ${b.status === "incoming" ? "animate-[pulse-border_2s_ease-in-out_infinite]" : ""}`}
              style={b.status === "incoming" ? { outline: "2px solid transparent", animationName: "none", boxShadow: "4px 4px 0 #2C1A0E, 0 0 0 2px #D4780A" } : {}}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1 flex-wrap">
                  <h3 className="font-display font-semibold text-bark text-lg">{b.ownerName}</h3>
                  {b.status === "incoming" && (
                    <span className="relative flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-body bg-amber text-white border border-bark">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                      </span>
                      New Request
                    </span>
                  )}
                  {b.status === "confirmed" && <Badge variant="sage">Confirmed</Badge>}
                  {b.status === "completed" && <Badge variant="muted">Completed</Badge>}
                </div>
                <p className="text-xs font-body text-muted mb-0.5">{b.petType}</p>
                <p className="text-xs font-body text-bark">
                  {formatDate(b.checkIn)} → {formatDate(b.checkOut)} · {b.nights} night{b.nights > 1 ? "s" : ""}
                </p>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <span className="font-display font-semibold text-bark text-xl">₹{b.amount.toLocaleString("en-IN")}</span>
                {b.status === "incoming" && (
                  <div className="flex gap-2">
                    <Button size="sm" variant="sage" onClick={() => accept(b.id)}>Accept</Button>
                    <Button size="sm" variant="danger" onClick={() => decline(b.id)}>Decline</Button>
                  </div>
                )}
                {b.status === "confirmed" && (
                  <Button size="sm" variant="ghost">Message</Button>
                )}
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// ─── Calendar Tab ─────────────────────────────────────────────────────────────
function CalendarTab() {
  const today = new Date(2026, 3, 9); // April 2026
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [dateStates, setDateStates] = useState<Record<string, DateState>>({
    "2026-04-10": "booked",
    "2026-04-11": "booked",
    "2026-04-12": "booked",
    "2026-04-15": "booked",
    "2026-04-16": "booked",
    "2026-04-17": "booked",
    "2026-04-18": "booked",
    "2026-04-22": "blocked",
    "2026-04-23": "blocked",
    "2026-04-28": "booked",
  });

  const MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const DAY_NAMES = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  function prevMonth() {
    if (viewMonth === 0) { setViewMonth(11); setViewYear((y) => y - 1); }
    else setViewMonth((m) => m - 1);
  }
  function nextMonth() {
    if (viewMonth === 11) { setViewMonth(0); setViewYear((y) => y + 1); }
    else setViewMonth((m) => m + 1);
  }

  function dateKey(day: number) {
    return `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }

  function toggleBlock(day: number) {
    const key = dateKey(day);
    setDateStates((prev) => {
      const current = prev[key];
      if (current === "booked") return prev; // can't unblock booked
      if (current === "blocked") return { ...prev, [key]: "available" };
      return { ...prev, [key]: "blocked" };
    });
  }

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div>
      {/* Month navigation */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={prevMonth}
          className="px-4 py-2 border-2 border-bark bg-white font-body text-sm hover:bg-sand transition-colors shadow-hard"
        >
          ← Prev
        </button>
        <h2 className="font-display font-semibold text-bark text-xl">
          {MONTH_NAMES[viewMonth]} {viewYear}
        </h2>
        <button
          onClick={nextMonth}
          className="px-4 py-2 border-2 border-bark bg-white font-body text-sm hover:bg-sand transition-colors shadow-hard"
        >
          Next →
        </button>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-5">
        {[
          { label: "Booked", cls: "bg-bark" },
          { label: "Blocked", cls: "bg-sand border border-muted" },
          { label: "Available", cls: "bg-white border border-bark" },
        ].map(({ label, cls }) => (
          <div key={label} className="flex items-center gap-2">
            <span className={`w-4 h-4 inline-block ${cls}`} />
            <span className="text-xs font-body text-muted">{label}</span>
          </div>
        ))}
        <span className="text-xs font-body text-muted ml-auto">Click available/blocked dates to toggle block</span>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 mb-1">
        {DAY_NAMES.map((d) => (
          <div key={d} className="text-center text-xs font-body text-muted py-1.5">{d}</div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 border-l-2 border-t-2 border-bark">
        {cells.map((day, idx) => {
          if (!day) {
            return <div key={`empty-${idx}`} className="border-r-2 border-b-2 border-bark bg-cream/50 h-14" />;
          }
          const key = dateKey(day);
          const state: DateState = dateStates[key] ?? "available";
          const isToday = viewYear === today.getFullYear() && viewMonth === today.getMonth() && day === today.getDate();
          const cellCls =
            state === "booked"
              ? "bg-bark text-cream cursor-default"
              : state === "blocked"
              ? "bg-sand text-muted cursor-pointer hover:bg-sand/70"
              : "bg-white text-bark cursor-pointer hover:bg-cream";

          return (
            <button
              key={day}
              onClick={() => toggleBlock(day)}
              disabled={state === "booked"}
              className={`border-r-2 border-b-2 border-bark h-14 flex flex-col items-center justify-center text-sm font-body transition-colors duration-100 ${cellCls} ${isToday && state !== "booked" ? "ring-2 ring-inset ring-amber" : ""}`}
            >
              <span className={`font-medium ${isToday ? "underline underline-offset-2" : ""}`}>{day}</span>
              {state === "blocked" && <span className="text-[9px] text-muted mt-0.5">blocked</span>}
              {state === "booked" && <span className="text-[9px] text-cream/70 mt-0.5">booked</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Reviews Tab ──────────────────────────────────────────────────────────────
function ReviewsTab() {
  const avg = MOCK_REVIEWS.reduce((a, r) => a + r.rating, 0) / MOCK_REVIEWS.length;

  return (
    <div>
      {/* Average */}
      <Card shadow="amber" className="flex flex-col sm:flex-row items-center gap-6 mb-8">
        <div className="text-center">
          <p className="font-display font-semibold text-bark text-6xl leading-none">{avg.toFixed(1)}</p>
          <StarDisplay rating={Math.round(avg)} size="lg" />
          <p className="text-xs font-body text-muted mt-1">{MOCK_REVIEWS.length} reviews</p>
        </div>
        <div className="flex-1 space-y-2">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = MOCK_REVIEWS.filter((r) => r.rating === star).length;
            const pct = Math.round((count / MOCK_REVIEWS.length) * 100);
            return (
              <div key={star} className="flex items-center gap-3">
                <span className="text-xs font-body text-muted w-4">{star}★</span>
                <div className="flex-1 h-3 bg-sand border border-bark">
                  <div className="h-full bg-amber transition-all" style={{ width: `${pct}%` }} />
                </div>
                <span className="text-xs font-body text-muted w-6 text-right">{count}</span>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Review list */}
      <div className="space-y-4">
        {MOCK_REVIEWS.map((r, i) => (
          <motion.div
            key={r.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Card shadow="hard">
              <div className="flex items-start justify-between gap-4 mb-3 flex-wrap">
                <div>
                  <p className="font-body font-medium text-bark text-sm">{r.ownerName}</p>
                  <p className="text-xs text-muted font-body">{r.date}</p>
                </div>
                <StarDisplay rating={r.rating} />
              </div>
              <p className="text-sm font-body text-bark leading-relaxed">{r.text}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── Analytics Tab ────────────────────────────────────────────────────────────
function AnalyticsTab() {
  const stats = [
    { label: "Total Bookings", value: "47", icon: "📅" },
    { label: "Revenue This Month", value: "₹23,400", icon: "💰" },
    { label: "Profile Views", value: "312", icon: "👁️" },
    { label: "Repeat Guests", value: "8", icon: "🔁" },
  ];

  const maxBookings = Math.max(...BAR_DATA.map((d) => d.bookings));

  return (
    <div className="space-y-8">
      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
          >
            <Card shadow="hard">
              <div className="text-3xl mb-2">{s.icon}</div>
              <p className="font-display font-semibold text-bark text-2xl leading-tight">{s.value}</p>
              <p className="text-xs font-body text-muted mt-1">{s.label}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Bar chart */}
      <Card shadow="hard">
        <h3 className="font-display font-semibold text-bark text-lg mb-6">Bookings — Last 6 Months</h3>
        <div className="flex items-end gap-3 h-40">
          {BAR_DATA.map((d) => {
            const heightPct = (d.bookings / maxBookings) * 100;
            return (
              <div key={d.month} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-xs font-body text-muted">{d.bookings}</span>
                <div className="w-full flex items-end" style={{ height: 100 }}>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${heightPct}%` }}
                    transition={{ duration: 0.6, delay: BAR_DATA.findIndex((x) => x === d) * 0.08, ease: "easeOut" as const }}
                    className="w-full bg-amber border-2 border-bark"
                  />
                </div>
                <span className="text-xs font-body text-muted">{d.month}</span>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

// ─── Subscription Tab ─────────────────────────────────────────────────────────
function SubscriptionTab() {
  return (
    <div>
      <div className="mb-6">
        <h2 className="font-display font-semibold text-bark text-xl mb-1">Your Subscription</h2>
        <p className="text-sm font-body text-muted">Upgrade to get more visibility and bookings.</p>
      </div>

      {/* Current plan highlight */}
      <Card shadow="sand" className="bg-sand border-bark mb-8 flex items-center gap-4">
        <span className="text-3xl">📋</span>
        <div>
          <p className="text-xs font-body text-muted">Current Plan</p>
          <p className="font-display font-semibold text-bark text-xl">Basic — ₹999/mo</p>
          <p className="text-xs font-body text-muted mt-0.5">Renews on May 1, 2026</p>
        </div>
      </Card>

      {/* Plan cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {PLANS.map((plan, i) => (
          <motion.div
            key={plan.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Card
              shadow={plan.key === "premium" ? "amber" : "hard"}
              className={`flex flex-col h-full ${plan.key === "premium" ? "border-amber" : ""}`}
            >
              <div className="flex items-start justify-between mb-1">
                <h3 className="font-display font-semibold text-bark text-xl">{plan.name}</h3>
                {plan.current && (
                  <Badge variant="basic">Current</Badge>
                )}
                {plan.key === "featured" && !plan.current && (
                  <Badge variant="featured">Popular</Badge>
                )}
                {plan.key === "premium" && (
                  <Badge variant="premium">Best</Badge>
                )}
              </div>
              <p className="font-display font-semibold text-amber text-2xl mb-4">
                ₹{plan.price.toLocaleString("en-IN")}
                <span className="text-sm text-muted font-body font-normal">/mo</span>
              </p>
              <ul className="space-y-2 flex-1 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-xs font-body text-bark">
                    <span className="text-sage mt-0.5">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              {plan.current ? (
                <button disabled className="w-full py-2 border-2 border-muted text-muted font-body text-sm bg-sand cursor-not-allowed">
                  Current Plan
                </button>
              ) : (
                <Button variant={plan.key === "premium" ? "primary" : "secondary"} className="w-full justify-center">
                  Upgrade to {plan.name}
                </Button>
              )}
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
const MAIN_TABS: { key: MainTab; label: string }[] = [
  { key: "bookings", label: "Bookings" },
  { key: "calendar", label: "Calendar" },
  { key: "reviews", label: "Reviews" },
  { key: "analytics", label: "Analytics" },
  { key: "subscription", label: "Subscription" },
];

export default function CrecheDashboard() {
  const [activeTab, setActiveTab] = useState<MainTab>("bookings");

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-5xl mx-auto px-4 py-10">

        {/* Header */}
        <div className="flex items-center justify-between mb-10 gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-sand border-2 border-bark shadow-hard flex items-center justify-center text-xl select-none">
              🏡
            </div>
            <div>
              <h1 className="font-display font-semibold text-bark text-3xl leading-tight">Creche Dashboard</h1>
              <p className="text-xs text-muted font-body mt-0.5">Pawsome Haven · Bengaluru</p>
            </div>
          </div>
          <Button variant="ghost" size="sm">Sign Out</Button>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-8">
          {MAIN_TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-2 font-body text-sm font-medium border-2 border-bark transition-all duration-100
                ${activeTab === tab.key
                  ? "bg-amber text-white shadow-hard-amber"
                  : "bg-white text-bark hover:bg-sand shadow-hard"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={tabVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {activeTab === "bookings" && <BookingsTab />}
            {activeTab === "calendar" && <CalendarTab />}
            {activeTab === "reviews" && <ReviewsTab />}
            {activeTab === "analytics" && <AnalyticsTab />}
            {activeTab === "subscription" && <SubscriptionTab />}
          </motion.div>
        </AnimatePresence>

      </div>
    </div>
  );
}
