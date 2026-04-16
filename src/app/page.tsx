"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const trustPoints = [
  { icon: "", label: "Verified Creches", desc: "Every creche is inspected & vet-referenced before listing." },
  { icon: "", label: "In-App Payments", desc: "Pay through platform. Contact never shared." },
  { icon: "", label: "Real Reviews", desc: "Only guests who stayed can leave a review." },
  { icon: "", label: "Safe Messaging", desc: "Chat in-app — no phone numbers exposed." },
];

const moatPills = [
  "Verified Trust",
  "Portability-Proof Reviews",
  "In-App Payments",
  "Pet Health OS",
  "Hyperlocal Supply",
  "Multi-Service Stickiness",
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* ── HERO ── */}
      <section className="relative bg-cream border-b-2 border-bark overflow-hidden">
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#2C1A0E 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="max-w-5xl mx-auto px-4 py-20 md:py-32 text-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 bg-amber text-white text-xs font-body tracking-widest uppercase mb-6 border-2 border-bark shadow-hard-sm">
              India&apos;s Pet Care Marketplace
            </span>
            <h1 className="font-display font-black text-5xl md:text-7xl text-bark leading-[1.0] tracking-tight mb-6">
              Find a safe home<br />
              <em className="not-italic text-amber">for your pet</em><br />
              while you&apos;re away.
            </h1>
            <p className="text-muted font-body text-sm md:text-base max-w-xl mx-auto mb-10 leading-relaxed">
              Browse verified pet creches, chat with sitters, pay securely —
              all without sharing your contact details.
            </p>
          </motion.div>

          {/* Hero search bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-0 max-w-2xl mx-auto bg-white border-2 border-bark shadow-hard mb-8"
          >
            <input
              type="text"
              placeholder="Your city or area..."
              className="flex-1 px-5 py-4 text-sm font-body text-bark placeholder:text-muted bg-transparent focus:outline-none sm:border-r-2 border-bark"
            />
            <select className="px-4 py-4 text-sm font-body text-bark bg-white focus:outline-none border-t-2 sm:border-t-0 sm:border-r-2 border-bark">
              <option value="">Any pet type</option>
              <option>Dog</option>
              <option>Cat</option>
              <option>Bird</option>
              <option>Rabbit</option>
            </select>
            <Link href="/creches">
              <Button variant="primary" size="lg" className="w-full sm:w-auto">
                Search →
              </Button>
            </Link>
          </motion.div>

          {/* CTA float */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="inline-block"
          >
            <Link href="/onboarding/creche">
              <span className="text-xs font-body text-muted underline underline-offset-4 hover:text-amber transition-colors">
                Own a pet creche? List it free →
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── TRUST SECTION ── */}
      <section className="py-20 bg-white border-b-2 border-bark">
        <div className="max-w-5xl mx-auto px-4">
          <p className="text-center text-xs font-body uppercase tracking-widest text-muted mb-4">
            Why PetCradle
          </p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-center text-bark mb-14">
            Built on trust, not luck.
          </h2>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5"
          >
            {trustPoints.map((point, i) => (
              <motion.div key={point.label} custom={i} variants={fadeUp}>
                <Card shadow="sand" className="text-center h-full">
                  <span className="text-3xl block mb-3">{point.icon}</span>
                  <h3 className="font-display font-semibold text-bark text-base mb-2">
                    {point.label}
                  </h3>
                  <p className="text-xs text-muted font-body leading-relaxed">
                    {point.desc}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── MOAT / CTA BLOCK ── */}
      <section className="py-20 bg-terracotta border-b-2 border-bark">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-black text-4xl md:text-5xl text-white mb-5 leading-tight">
              🏰 The Long-Term Moat
            </h2>
            <p className="text-sm font-body text-white opacity-90 leading-relaxed mb-8 max-w-xl mx-auto">
              The goal is not just a directory — it&apos;s the{" "}
              <strong>operating system for pet care</strong>. The more services a
              pet owner uses, the harder it is to leave.
            </p>
            <div className="flex flex-wrap gap-2 justify-center mb-10">
              {moatPills.map((pill) => (
                <span
                  key={pill}
                  className="px-4 py-1.5 bg-white/20 border border-white/40 text-white text-xs font-body tracking-wide rounded-full"
                >
                  {pill}
                </span>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/creches">
                <Button variant="secondary" size="lg">
                  Find a Creche →
                </Button>
              </Link>
              <Link href="/onboarding/creche">
                <Button
                  variant="ghost"
                  size="lg"
                  className="border-white text-white hover:bg-white/10"
                >
                  List Your Creche
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURES ROW ── */}
      <section className="py-20 bg-bark">
        <div className="max-w-5xl mx-auto px-4">
          <p className="text-center text-xs font-body uppercase tracking-widest mb-4" style={{ color: "#8A7A6A" }}>
            Everything in one place
          </p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-center text-cream mb-14">
            More than just boarding.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: "📅",
                title: "Creche Bookings",
                desc: "Verified boarding homes. Real reviews. Safe payments. Your pet, cared for.",
                color: "text-amber",
                href: "/creches",
              },
              {
                icon: "💊",
                title: "Vet Consultations",
                desc: "Connect with licensed vets via video or chat. Book and pay in-app.",
                color: "text-sage",
                href: "/vets",
              },
              {
                icon: "🛍️",
                title: "Pet Accessories",
                desc: "Curated shop for food, toys & care. Creches can recommend products.",
                color: "text-terracotta",
                href: "/shop",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <Link href={item.href}>
                  <div className="bg-white/5 border-2 border-white/20 p-6 hover:bg-white/10 transition-colors cursor-pointer h-full shadow-hard-amber">
                    <span className="text-4xl block mb-4">{item.icon}</span>
                    <h3 className={`font-display font-semibold text-xl mb-2 ${item.color}`}>
                      {item.title}
                    </h3>
                    <p className="text-xs font-body leading-relaxed" style={{ color: "#C8B99A" }}>
                      {item.desc}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
