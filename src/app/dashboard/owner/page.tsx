"use client";

import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";

// ─── Types ────────────────────────────────────────────────────────────────────
type MainTab = "bookings" | "pets" | "messages" | "favourites";
type BookingSubTab = "upcoming" | "past" | "cancelled";
type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";

interface Booking {
  id: string;
  creche: string;
  city: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  status: BookingStatus;
  amount: number;
  pets: string[];
}

interface Pet {
  id: string;
  name: string;
  species: "dog" | "cat" | "bird" | "rabbit" | "other";
  breed: string;
  age: number;
  healthNotes: string;
}

interface Message {
  id: string;
  sender: "me" | "them";
  text: string;
  time: string;
}

interface Conversation {
  id: string;
  creche: string;
  lastMessage: string;
  timestamp: string;
  unread: boolean;
  messages: Message[];
}

interface FavouriteCreche {
  id: string;
  name: string;
  city: string;
  rating: number;
  pricePerNight: number;
  petTypes: string[];
}

// ─── Mock Data ─────────────────────────────────────────────────────────────────
const MOCK_BOOKINGS: Booking[] = [
  {
    id: "b1",
    creche: "Pawsome Haven",
    city: "Bengaluru",
    checkIn: "2026-04-15",
    checkOut: "2026-04-18",
    nights: 3,
    status: "pending",
    amount: 4500,
    pets: ["Bruno"],
  },
  {
    id: "b2",
    creche: "The Pet Lodge",
    city: "Mumbai",
    checkIn: "2026-03-10",
    checkOut: "2026-03-14",
    nights: 4,
    status: "confirmed",
    amount: 6200,
    pets: ["Mochi"],
  },
  {
    id: "b3",
    creche: "Whisker & Wag",
    city: "Delhi",
    checkIn: "2026-02-01",
    checkOut: "2026-02-03",
    nights: 2,
    status: "completed",
    amount: 2800,
    pets: ["Bruno", "Luna"],
  },
  {
    id: "b4",
    creche: "Fluffy Stays",
    city: "Pune",
    checkIn: "2026-01-20",
    checkOut: "2026-01-22",
    nights: 2,
    status: "cancelled",
    amount: 3100,
    pets: ["Luna"],
  },
];

const MOCK_PETS: Pet[] = [
  {
    id: "p1",
    name: "Bruno",
    species: "dog",
    breed: "Labrador Retriever",
    age: 3,
    healthNotes: "Vaccinated up-to-date. Mild hip dysplasia, no impact on play. Prefers dry kibble.",
  },
  {
    id: "p2",
    name: "Luna",
    species: "cat",
    breed: "British Shorthair",
    age: 2,
    healthNotes: "Indoor cat, spayed. Sensitive stomach — avoid fish-based food. Very shy initially.",
  },
];

const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: "c1",
    creche: "Pawsome Haven",
    lastMessage: "Sure! Bruno is welcome. We'll send the check-in instructions shortly.",
    timestamp: "2:34 PM",
    unread: true,
    messages: [
      { id: "m1", sender: "me", text: "Hi! I'd like to book for Bruno from April 15–18.", time: "2:20 PM" },
      { id: "m2", sender: "them", text: "Hello! We'd love to host Bruno. Can you share his vaccination records?", time: "2:28 PM" },
      { id: "m3", sender: "me", text: "Sure! Sending them over now.", time: "2:30 PM" },
      { id: "m4", sender: "them", text: "Sure! Bruno is welcome. We'll send the check-in instructions shortly.", time: "2:34 PM" },
    ],
  },
  {
    id: "c2",
    creche: "The Pet Lodge",
    lastMessage: "Your booking is confirmed. See you on March 10th!",
    timestamp: "Yesterday",
    unread: false,
    messages: [
      { id: "m1", sender: "me", text: "Is there space for my cat Mochi from March 10–14?", time: "11:00 AM" },
      { id: "m2", sender: "them", text: "Yes, we have a cozy cat suite available!", time: "11:15 AM" },
      { id: "m3", sender: "me", text: "Wonderful, please go ahead and confirm.", time: "11:20 AM" },
      { id: "m4", sender: "them", text: "Your booking is confirmed. See you on March 10th!", time: "11:25 AM" },
    ],
  },
];

const MOCK_FAVOURITES: FavouriteCreche[] = [
  {
    id: "f1",
    name: "Pawsome Haven",
    city: "Bengaluru",
    rating: 4.8,
    pricePerNight: 1500,
    petTypes: ["dogs", "cats"],
  },
  {
    id: "f2",
    name: "Whisker & Wag",
    city: "Delhi",
    rating: 4.6,
    pricePerNight: 1400,
    petTypes: ["cats", "rabbits"],
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const SPECIES_EMOJI: Record<string, string> = {
  dog: "🐶",
  cat: "🐱",
  bird: "🐦",
  rabbit: "🐰",
  other: "🐾",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function StatusPill({ status }: { status: BookingStatus }) {
  const cfg: Record<BookingStatus, { label: string; cls: string; pulse: boolean }> = {
    pending: { label: "Pending", cls: "bg-amber text-white border border-bark", pulse: true },
    confirmed: { label: "Confirmed", cls: "bg-sage text-white border border-bark", pulse: false },
    completed: { label: "Completed", cls: "bg-sand text-muted border border-muted", pulse: false },
    cancelled: { label: "Cancelled", cls: "bg-terracotta text-white border border-bark", pulse: false },
  };
  const { label, cls, pulse } = cfg[status];
  return (
    <span className={`relative inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-body font-medium ${cls}`}>
      {pulse && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
        </span>
      )}
      {label}
    </span>
  );
}

// ─── Tab panel animation variants ─────────────────────────────────────────────
const tabVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.25, ease: "easeOut" } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.18 } },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function BookingsTab() {
  const [sub, setSub] = useState<BookingSubTab>("upcoming");

  const filtered = MOCK_BOOKINGS.filter((b) => {
    if (sub === "upcoming") return b.status === "pending" || b.status === "confirmed";
    if (sub === "past") return b.status === "completed";
    return b.status === "cancelled";
  });

  return (
    <div>
      {/* Sub-tabs */}
      <div className="flex gap-2 mb-6">
        {(["upcoming", "past", "cancelled"] as BookingSubTab[]).map((s) => (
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
            <Card className="text-center text-muted font-body text-sm py-12">
              No {sub} bookings found.
            </Card>
          )}
          {filtered.map((b) => (
            <Card key={b.id} shadow="hard" className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1 flex-wrap">
                  <h3 className="font-display font-semibold text-bark text-lg">{b.creche}</h3>
                  <StatusPill status={b.status} />
                </div>
                <p className="text-xs text-muted font-body mb-1">📍 {b.city}</p>
                <p className="text-xs font-body text-bark">
                  {formatDate(b.checkIn)} → {formatDate(b.checkOut)} · {b.nights} night{b.nights > 1 ? "s" : ""}
                </p>
                <p className="text-xs text-muted font-body mt-1">Pets: {b.pets.join(", ")}</p>
              </div>
              <div className="flex flex-col items-end gap-3 shrink-0">
                <span className="font-display font-semibold text-bark text-xl">₹{b.amount.toLocaleString("en-IN")}</span>
                {b.status === "pending" && (
                  <Button size="sm" variant="ghost">Cancel Request</Button>
                )}
                {b.status === "confirmed" && (
                  <Button size="sm" variant="secondary">View Details</Button>
                )}
                {b.status === "completed" && (
                  <Button size="sm" variant="sage">Write Review</Button>
                )}
                {b.status === "cancelled" && (
                  <Button size="sm" variant="primary">Rebook</Button>
                )}
              </div>
            </Card>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function PetsTab() {
  const [pets, setPets] = useState<Pet[]>(MOCK_PETS);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", species: "dog", breed: "", age: "", healthNotes: "" });

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) return;
    const newPet: Pet = {
      id: `p${Date.now()}`,
      name: form.name,
      species: form.species as Pet["species"],
      breed: form.breed,
      age: parseInt(form.age) || 0,
      healthNotes: form.healthNotes,
    };
    setPets((prev) => [...prev, newPet]);
    setForm({ name: "", species: "dog", breed: "", age: "", healthNotes: "" });
    setShowForm(false);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display font-semibold text-bark text-xl">Your Pets</h2>
        <Button size="sm" variant="primary" onClick={() => setShowForm((v) => !v)}>
          {showForm ? "✕ Cancel" : "+ Add Pet"}
        </Button>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden mb-6"
          >
            <Card shadow="amber" className="border-2 border-amber">
              <h3 className="font-display font-semibold text-bark text-lg mb-4">Add a New Pet</h3>
              <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-body text-muted">Pet Name *</label>
                  <input
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    required
                    placeholder="e.g. Bruno"
                    className="border-2 border-bark px-3 py-2 font-body text-sm bg-white focus:outline-none focus:border-amber"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-body text-muted">Species *</label>
                  <select
                    value={form.species}
                    onChange={(e) => setForm((f) => ({ ...f, species: e.target.value }))}
                    className="border-2 border-bark px-3 py-2 font-body text-sm bg-white focus:outline-none focus:border-amber"
                  >
                    <option value="dog">Dog</option>
                    <option value="cat">Cat</option>
                    <option value="bird">Bird</option>
                    <option value="rabbit">Rabbit</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-body text-muted">Breed</label>
                  <input
                    value={form.breed}
                    onChange={(e) => setForm((f) => ({ ...f, breed: e.target.value }))}
                    placeholder="e.g. Labrador Retriever"
                    className="border-2 border-bark px-3 py-2 font-body text-sm bg-white focus:outline-none focus:border-amber"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-body text-muted">Age (years)</label>
                  <input
                    type="number"
                    value={form.age}
                    onChange={(e) => setForm((f) => ({ ...f, age: e.target.value }))}
                    placeholder="e.g. 3"
                    min="0"
                    max="30"
                    className="border-2 border-bark px-3 py-2 font-body text-sm bg-white focus:outline-none focus:border-amber"
                  />
                </div>
                <div className="flex flex-col gap-1 sm:col-span-2">
                  <label className="text-xs font-body text-muted">Health Notes</label>
                  <textarea
                    value={form.healthNotes}
                    onChange={(e) => setForm((f) => ({ ...f, healthNotes: e.target.value }))}
                    placeholder="Vaccinations, diet restrictions, medical conditions..."
                    rows={3}
                    className="border-2 border-bark px-3 py-2 font-body text-sm bg-white focus:outline-none focus:border-amber resize-none"
                  />
                </div>
                <div className="sm:col-span-2 flex justify-end gap-3">
                  <Button type="button" variant="ghost" size="sm" onClick={() => setShowForm(false)}>Cancel</Button>
                  <Button type="submit" variant="primary" size="sm">Save Pet</Button>
                </div>
              </form>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-4">
        {pets.map((pet, i) => (
          <motion.div
            key={pet.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
          >
            <Card shadow="hard" className="flex items-start gap-5">
              <div className="text-5xl leading-none select-none shrink-0">{SPECIES_EMOJI[pet.species]}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap mb-1">
                  <h3 className="font-display font-semibold text-bark text-xl">{pet.name}</h3>
                  <Badge variant="basic" className="capitalize">{pet.species}</Badge>
                </div>
                <p className="text-xs font-body text-muted mb-0.5">{pet.breed} · {pet.age} yr{pet.age !== 1 ? "s" : ""} old</p>
                <p className="text-xs font-body text-bark mt-2 line-clamp-2 leading-relaxed">
                  <span className="text-muted">Health: </span>{pet.healthNotes || "No notes added."}
                </p>
              </div>
              <Button size="sm" variant="ghost" className="shrink-0">Edit</Button>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function MessagesTab() {
  const [convos, setConvos] = useState<Conversation[]>(MOCK_CONVERSATIONS);
  const [activeConvo, setActiveConvo] = useState<string | null>(null);
  const [inputVal, setInputVal] = useState("");

  const openConvo = convos.find((c) => c.id === activeConvo) ?? null;

  function sendMessage() {
    if (!inputVal.trim() || !activeConvo) return;
    const now = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
    setConvos((prev) =>
      prev.map((c) =>
        c.id === activeConvo
          ? {
              ...c,
              messages: [...c.messages, { id: `m${Date.now()}`, sender: "me", text: inputVal.trim(), time: now }],
              lastMessage: inputVal.trim(),
              timestamp: now,
            }
          : c
      )
    );
    setInputVal("");
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4" style={{ minHeight: 440 }}>
      {/* Conversation list */}
      <div className="sm:w-72 shrink-0 space-y-3">
        {convos.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveConvo(c.id)}
            className={`w-full text-left border-2 border-bark p-4 transition-all duration-100 block
              ${activeConvo === c.id ? "bg-amber text-white shadow-hard" : "bg-white hover:bg-sand text-bark shadow-hard"}`}
          >
            <div className="flex justify-between items-start mb-1 gap-2">
              <span className="font-display font-semibold text-base leading-tight">{c.creche}</span>
              <span className={`text-xs font-body shrink-0 ${activeConvo === c.id ? "text-white/80" : "text-muted"}`}>{c.timestamp}</span>
            </div>
            <p className={`text-xs font-body line-clamp-2 leading-relaxed ${activeConvo === c.id ? "text-white/90" : "text-muted"}`}>
              {c.lastMessage}
            </p>
            {c.unread && activeConvo !== c.id && (
              <span className="inline-block mt-2 w-2 h-2 rounded-full bg-amber" />
            )}
          </button>
        ))}
      </div>

      {/* Chat panel */}
      <div className="flex-1 border-2 border-bark bg-white flex flex-col shadow-hard">
        {openConvo ? (
          <>
            <div className="px-5 py-3 border-b-2 border-bark bg-sand">
              <h3 className="font-display font-semibold text-bark">{openConvo.creche}</h3>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ maxHeight: 320 }}>
              {openConvo.messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-xs px-4 py-2 border-2 border-bark text-sm font-body leading-relaxed
                      ${msg.sender === "me" ? "bg-amber text-white shadow-hard-amber" : "bg-sand text-bark shadow-hard-sand"}`}
                  >
                    <p>{msg.text}</p>
                    <p className={`text-[10px] mt-1 ${msg.sender === "me" ? "text-white/70 text-right" : "text-muted"}`}>{msg.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t-2 border-bark p-3 flex gap-2">
              <input
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Type a message…"
                className="flex-1 border-2 border-bark px-3 py-2 font-body text-sm bg-cream focus:outline-none focus:border-amber"
              />
              <Button size="sm" variant="primary" onClick={sendMessage}>Send</Button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-muted font-body text-sm">
            Select a conversation to read messages.
          </div>
        )}
      </div>
    </div>
  );
}

function FavouritesTab() {
  const [favs, setFavs] = useState<FavouriteCreche[]>(MOCK_FAVOURITES);

  function removeFav(id: string) {
    setFavs((prev) => prev.filter((f) => f.id !== id));
  }

  return (
    <div className="space-y-4">
      {favs.length === 0 && (
        <Card className="text-center text-muted font-body text-sm py-12">
          No saved favourites yet. Browse creches and heart the ones you love!
        </Card>
      )}
      {favs.map((f, i) => (
        <motion.div
          key={f.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ delay: i * 0.06 }}
        >
          <Card shadow="hard" className="flex items-center gap-5">
            <div className="text-4xl select-none shrink-0">🏡</div>
            <div className="flex-1 min-w-0">
              <h3 className="font-display font-semibold text-bark text-lg">{f.name}</h3>
              <p className="text-xs text-muted font-body">📍 {f.city}</p>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="text-amber text-sm">{"★".repeat(Math.round(f.rating))}</span>
                <span className="text-xs text-muted font-body">{f.rating.toFixed(1)}</span>
                <span className="text-xs text-muted font-body">·</span>
                <span className="text-xs font-body text-bark">
                  ₹{f.pricePerNight.toLocaleString("en-IN")}<span className="text-muted">/night</span>
                </span>
              </div>
              <div className="flex flex-wrap gap-1 mt-2">
                {f.petTypes.map((t) => (
                  <span key={t} className="px-2 py-0.5 bg-sand border border-bark text-xs font-body capitalize">{t}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-2 items-end shrink-0">
              <Button size="sm" variant="primary">Book Now</Button>
              <button
                onClick={() => removeFav(f.id)}
                className="text-xs font-body text-terracotta underline underline-offset-2 hover:text-bark transition-colors"
              >
                Remove
              </button>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
const MAIN_TABS: { key: MainTab; label: string }[] = [
  { key: "bookings", label: "Bookings" },
  { key: "pets", label: "My Pets" },
  { key: "messages", label: "Messages" },
  { key: "favourites", label: "Favourites" },
];

export default function OwnerDashboard() {
  const [activeTab, setActiveTab] = useState<MainTab>("bookings");

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-5xl mx-auto px-4 py-10">

        {/* Header */}
        <div className="flex items-center justify-between mb-10 gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-sand border-2 border-bark shadow-hard flex items-center justify-center text-xl select-none">
              🐾
            </div>
            <div>
              <h1 className="font-display font-semibold text-bark text-3xl leading-tight">My Dashboard</h1>
              <p className="text-xs text-muted font-body mt-0.5">Welcome back, Shibam</p>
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
            {activeTab === "pets" && <PetsTab />}
            {activeTab === "messages" && <MessagesTab />}
            {activeTab === "favourites" && <FavouritesTab />}
          </motion.div>
        </AnimatePresence>

      </div>
    </div>
  );
}
