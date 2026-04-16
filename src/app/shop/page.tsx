"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

// ─── Mock Data ───────────────────────────────────────────────────────────────

type Category = "All" | "Food" | "Toys" | "Grooming" | "Accessories";

interface Product {
  id: string;
  name: string;
  category: Exclude<Category, "All">;
  price: number;
  emoji: string;
  description: string;
}

const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Grain-Free Kibble Pack",
    category: "Food",
    price: 1299,
    emoji: "🦴",
    description: "High-protein, vet-formulated dry food for adult dogs.",
  },
  {
    id: "p2",
    name: "Feathered Wand Toy",
    category: "Toys",
    price: 349,
    emoji: "🪶",
    description: "Interactive wand for cats — keeps them active and happy.",
  },
  {
    id: "p3",
    name: "Waterless Shampoo Foam",
    category: "Grooming",
    price: 499,
    emoji: "🛁",
    description: "pH-balanced foam for quick freshening between baths.",
  },
  {
    id: "p4",
    name: "Adjustable Harness",
    category: "Accessories",
    price: 799,
    emoji: "🦺",
    description: "Escape-proof, padded harness for dogs of all sizes.",
  },
  {
    id: "p5",
    name: "Freeze-Dried Salmon Treats",
    category: "Food",
    price: 649,
    emoji: "🐟",
    description: "Single-ingredient treats — great for training rewards.",
  },
  {
    id: "p6",
    name: "Crinkle Tunnel Toy",
    category: "Toys",
    price: 599,
    emoji: "🌀",
    description: "Collapsible tunnel with dangling toys for cats and small pets.",
  },
];

const CATEGORIES: Category[] = ["All", "Food", "Toys", "Grooming", "Accessories"];

const CATEGORY_BADGE_VARIANT: Record<
  Exclude<Category, "All">,
  "amber" | "sage" | "terra" | "muted"
> = {
  Food: "amber",
  Toys: "sage",
  Grooming: "terra",
  Accessories: "muted",
};

// ─── Animation Variants ───────────────────────────────────────────────────────

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" as const } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.2 } },
};

// ─── Product Card ─────────────────────────────────────────────────────────────

function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div
      variants={cardVariants}
      layout
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="h-full"
    >
      <Card shadow="hard" padding="none" className="flex flex-col h-full overflow-hidden">
        {/* Image Placeholder */}
        <div className="h-44 bg-sand border-b-2 border-bark flex flex-col items-center justify-center gap-2">
          <span className="text-6xl select-none">{product.emoji}</span>
        </div>

        <div className="p-5 flex flex-col flex-1 gap-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-base font-semibold text-bark leading-snug">
              {product.name}
            </h3>
            <Badge variant={CATEGORY_BADGE_VARIANT[product.category]} className="flex-shrink-0">
              {product.category}
            </Badge>
          </div>

          <p className="text-xs font-body text-muted leading-relaxed">{product.description}</p>

          <div className="mt-auto pt-4 border-t-2 border-sand">
            <div className="flex items-center justify-between mb-3">
              <span className="font-display text-xl font-semibold text-bark">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              <span className="text-xs font-body text-muted">MRP incl. taxes</span>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="primary" size="sm" disabled className="flex-1">
                Add to Cart
              </Button>
              <Badge variant="terra">Coming Soon</Badge>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-cream">
      {/* ── Hero ── */}
      <motion.section
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="border-b-2 border-bark bg-cream"
      >
        <div className="max-w-6xl mx-auto px-4 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 border-2 border-terracotta bg-terracotta/10 px-4 py-1.5 mb-5 shadow-hard-terra">
                <span className="text-sm">🛍️</span>
                <span className="font-body text-terracotta text-xs tracking-widest uppercase font-medium">
                  Pet Accessories — Coming Soon
                </span>
              </div>
              <h1 className="font-display text-4xl sm:text-6xl font-semibold text-bark leading-tight mb-3">
                Curated for Pets,
                <br />
                <span className="text-amber">Loved by Owners</span>
              </h1>
              <p className="font-body text-muted text-sm sm:text-base max-w-lg leading-relaxed">
                Hand-picked food, toys, grooming supplies, and accessories — recommended by
                verified creches and trusted by thousands of pet parents.
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:text-right">
              {[
                { num: "500+", label: "Products launching" },
                { num: "100%", label: "Vet-reviewed picks" },
                { num: "Free", label: "Shipping above ₹499" },
              ].map(({ num, label }) => (
                <div key={label} className="flex sm:flex-col items-baseline sm:items-end gap-2">
                  <span className="font-display text-2xl font-semibold text-terracotta">
                    {num}
                  </span>
                  <span className="font-body text-xs text-muted">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* ── Category Filter Tabs ── */}
      <div className="border-b-2 border-bark bg-white sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex gap-0 overflow-x-auto">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={[
                  "relative px-5 py-4 font-body text-sm font-medium whitespace-nowrap transition-colors border-b-2 -mb-0.5",
                  activeCategory === cat
                    ? "text-bark border-amber bg-amber/5"
                    : "text-muted border-transparent hover:text-bark hover:bg-cream",
                ].join(" ")}
              >
                {cat}
                {activeCategory === cat && (
                  <motion.div
                    layoutId="shop-tab-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Product Grid ── */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <p className="font-body text-sm text-muted">
            Showing{" "}
            <strong className="text-bark">
              {filtered.length} product{filtered.length !== 1 ? "s" : ""}
            </strong>
            {activeCategory !== "All" && (
              <>
                {" "}
                in <span className="text-amber">{activeCategory}</span>
              </>
            )}
          </p>
          <div className="flex items-center gap-2">
            <Badge variant="terra">Store Opening Soon</Badge>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* ── Referral Note ── */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.45 }}
        className="bg-sand border-y-2 border-bark py-10"
      >
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
          <div className="text-5xl select-none flex-shrink-0">🏅</div>
          <div>
            <h3 className="font-display text-xl font-semibold text-bark mb-1">
              Creche Referral Rewards
            </h3>
            <p className="font-body text-sm text-muted leading-relaxed">
              Creches on PetCradle can recommend products to pet parents and earn referral
              rewards for every purchase. More reasons for creches to give your pets the best
              care — right from the product shelf.
            </p>
          </div>
          <div className="flex-shrink-0">
            <Button variant="ghost" size="sm" disabled>
              Learn More
            </Button>
          </div>
        </div>
      </motion.section>

      {/* ── Newsletter / Notify Banner ── */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.65, duration: 0.45 }}
        className="max-w-6xl mx-auto px-4 py-14"
      >
        <div className="border-2 border-bark shadow-hard-amber bg-white p-8 sm:p-12 text-center max-w-2xl mx-auto">
          <p className="text-4xl mb-4 select-none">📦</p>
          <h2 className="font-display text-2xl font-semibold text-bark mb-2">
            Be the first to shop
          </h2>
          <p className="font-body text-muted text-sm mb-6 max-w-md mx-auto">
            Drop your email and we will notify you the moment our shop goes live — with an
            exclusive early-bird discount.
          </p>
          <NotifyForm />
        </div>
      </motion.section>
    </div>
  );
}

// ─── Notify Form ─────────────────────────────────────────────────────────────

function NotifyForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit() {
    if (!email.trim()) return;
    setDone(true);
  }

  if (done) {
    return (
      <div className="bg-amber/10 border-2 border-amber px-6 py-4 shadow-hard-amber">
        <p className="font-body text-amber font-medium">
          You are on the list! Expect a special discount when we launch.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        placeholder="your@email.com"
        className="flex-1 border-2 border-bark bg-cream px-4 py-2.5 font-body text-sm text-bark placeholder:text-muted focus:outline-none focus:border-amber shadow-hard"
      />
      <Button variant="primary" size="md" onClick={handleSubmit}>
        Notify Me
      </Button>
    </div>
  );
}
