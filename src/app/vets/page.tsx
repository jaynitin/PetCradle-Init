"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

// ─── Mock Data ───────────────────────────────────────────────────────────────

const MOCK_VETS = [
  {
    id: "v1",
    name: "Dr. Meera Nair",
    specialization: "Small Animals & Exotics",
    city: "Bangalore",
    emoji: "🩺",
    experience: "12 years",
    languages: ["English", "Kannada", "Malayalam"],
  },
  {
    id: "v2",
    name: "Dr. Arjun Sharma",
    specialization: "Dogs & Cats — Internal Medicine",
    city: "Mumbai",
    emoji: "🐾",
    experience: "8 years",
    languages: ["English", "Hindi", "Marathi"],
  },
  {
    id: "v3",
    name: "Dr. Priya Venkatesh",
    specialization: "Avian & Reptile Specialist",
    city: "Chennai",
    emoji: "🦜",
    experience: "10 years",
    languages: ["English", "Tamil"],
  },
  {
    id: "v4",
    name: "Dr. Kabir Rahman",
    specialization: "Emergency & Critical Care",
    city: "Delhi",
    emoji: "⚕️",
    experience: "15 years",
    languages: ["English", "Hindi", "Bengali"],
  },
];

// ─── Animation Variants ───────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.4, ease: "easeOut" as const },
  }),
};

const heroVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

// ─── Vet Card ─────────────────────────────────────────────────────────────────

function VetCard({
  vet,
  index,
}: {
  vet: (typeof MOCK_VETS)[number];
  index: number;
}) {
  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      <Card shadow="hard" padding="none" className="overflow-hidden h-full flex flex-col">
        {/* Photo placeholder */}
        <div className="h-44 bg-sand border-b-2 border-bark flex items-center justify-center">
          <span className="text-6xl select-none">{vet.emoji}</span>
        </div>

        <div className="p-5 flex flex-col flex-1 gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold text-bark">{vet.name}</h3>
            <p className="text-xs font-body text-muted mt-0.5">{vet.specialization}</p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <Badge variant="muted">📍 {vet.city}</Badge>
            <Badge variant="muted">{vet.experience} exp.</Badge>
          </div>

          <div className="flex flex-wrap gap-1">
            {vet.languages.map((lang) => (
              <span
                key={lang}
                className="text-xs font-body text-muted border border-sand px-2 py-0.5 bg-cream"
              >
                {lang}
              </span>
            ))}
          </div>

          <div className="mt-auto pt-3 border-t-2 border-sand flex items-center gap-2">
            <Button variant="primary" size="sm" disabled className="flex-1">
              Book Consultation
            </Button>
            <Badge variant="amber">Coming Soon</Badge>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

// ─── Waitlist Section ─────────────────────────────────────────────────────────

function WaitlistSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubscribe() {
    if (!email.trim()) return;
    setSubmitted(true);
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.45, ease: "easeOut" as const }}
      className="border-2 border-bark shadow-hard-sage bg-white max-w-2xl mx-auto p-8 text-center"
    >
      <p className="text-2xl mb-3">🩺</p>
      <h2 className="font-display text-2xl font-semibold text-bark mb-2">
        Want to list as a vet?
      </h2>
      <p className="font-body text-muted text-sm mb-6">
        Join our waitlist and be among the first licensed veterinarians on PetCradle. Help pet
        parents across India get expert guidance from the comfort of their homes.
      </p>

      {submitted ? (
        <div className="bg-sage/10 border-2 border-sage px-6 py-4 shadow-hard-sage">
          <p className="font-body text-sage font-medium">
            You are on the list! We will reach out soon.
          </p>
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
            placeholder="your@email.com"
            className="flex-1 border-2 border-bark bg-cream px-4 py-2.5 font-body text-sm text-bark placeholder:text-muted focus:outline-none focus:border-sage shadow-hard"
          />
          <Button variant="sage" size="md" onClick={handleSubscribe}>
            Join Waitlist
          </Button>
        </div>
      )}
    </motion.section>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function VetsPage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* ── Hero Banner ── */}
      <motion.section
        variants={heroVariants}
        initial="hidden"
        animate="visible"
        className="bg-sage border-b-2 border-bark"
      >
        <div className="max-w-6xl mx-auto px-4 py-16 sm:py-20 text-center">
          <div className="inline-block border-2 border-white/40 bg-white/10 px-4 py-1.5 mb-6">
            <span className="font-body text-white text-xs tracking-widest uppercase">
              Vet Consultations — Coming Soon
            </span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold text-white mb-4 leading-tight">
            Online Vet Counseling
          </h1>
          <p className="font-body text-white/80 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Connect with licensed veterinarians from the comfort of your home. Get expert advice
            on nutrition, health, behaviour, and emergency care — for every kind of pet.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {["Dogs & Cats", "Birds & Exotics", "Rabbits & Rodents", "Emergency Advice"].map(
              (tag) => (
                <span
                  key={tag}
                  className="font-body text-xs text-white border border-white/40 px-3 py-1.5 bg-white/10"
                >
                  {tag}
                </span>
              )
            )}
          </div>
        </div>
      </motion.section>

      {/* ── Vet Cards ── */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <div className="mb-8 text-center">
          <h2 className="font-display text-3xl font-semibold text-bark mb-2">
            Meet Our Upcoming Vet Panel
          </h2>
          <p className="font-body text-muted text-sm max-w-lg mx-auto">
            These licensed veterinarians are gearing up to join PetCradle. Consultations will be
            available for booking once we launch.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_VETS.map((vet, i) => (
            <VetCard key={vet.id} vet={vet} index={i} />
          ))}
        </div>
      </section>

      {/* ── How It Will Work ── */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="bg-sand border-y-2 border-bark py-14"
      >
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="font-display text-2xl font-semibold text-bark text-center mb-10">
            How It Will Work
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "Pick a Vet",
                body: "Browse licensed vets by specialization, language, and availability.",
                icon: "🔍",
              },
              {
                step: "02",
                title: "Book a Slot",
                body: "Choose a convenient time and pay securely through PetCradle.",
                icon: "📅",
              },
              {
                step: "03",
                title: "Consult Online",
                body: "Connect via video or chat and get a detailed follow-up summary.",
                icon: "💬",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white border-2 border-bark shadow-hard p-6 text-center"
              >
                <div className="text-4xl mb-3">{item.icon}</div>
                <p className="font-body text-xs text-muted mb-1 tracking-widest">
                  STEP {item.step}
                </p>
                <h3 className="font-display text-lg font-semibold text-bark mb-2">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ── Waitlist CTA ── */}
      <section className="max-w-6xl mx-auto px-4 py-14">
        <WaitlistSection />
      </section>
    </div>
  );
}
