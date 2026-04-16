"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Badge from "./ui/Badge";
import StarRating from "./ui/StarRating";
import { Creche } from "@/lib/types";

interface CrecheCardProps {
  creche: Creche;
  index?: number;
}

export default function CrecheCard({ creche, index = 0 }: CrecheCardProps) {
  const tierBadgeVariant =
    creche.subscriptionTier === "premium"
      ? "premium"
      : creche.subscriptionTier === "featured"
      ? "featured"
      : "basic";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.07 }}
      whileHover={{ y: -3, transition: { duration: 0.15 } }}
    >
      <Link href={`/creches/${creche.id}`} className="block group">
        <div className="bg-white border-2 border-bark shadow-hard hover:shadow-[6px_6px_0_#2C1A0E] transition-shadow duration-150 overflow-hidden">
          {/* Photo */}
          <div className="relative h-48 bg-sand border-b-2 border-bark overflow-hidden">
            {creche.photos?.[0] ? (
              <img
                src={creche.photos[0]}
                alt={creche.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-5xl opacity-30">
                🏡
              </div>
            )}
            {/* Tier badge top-right */}
            <div className="absolute top-3 right-3">
              <Badge variant={tierBadgeVariant}>
                {creche.subscriptionTier === "premium"
                  ? "⭐ Premium"
                  : creche.subscriptionTier === "featured"
                  ? "✦ Featured"
                  : "Basic"}
              </Badge>
            </div>
          </div>

          {/* Body */}
          <div className="p-4">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-display font-semibold text-bark text-lg leading-tight">
                {creche.name}
              </h3>
              {creche.verified && (
                <Badge variant="verified" className="shrink-0">
                  🏅 Verified
                </Badge>
              )}
            </div>

            <p className="text-xs text-muted font-body mb-3">
              📍 {creche.area}, {creche.city}
            </p>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-3">
              <StarRating rating={creche.rating} size="sm" />
              <span className="text-xs text-muted font-body">
                {creche.rating.toFixed(1)} ({creche.reviewCount} reviews)
              </span>
            </div>

            {/* Pet types */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              {creche.petTypes.slice(0, 4).map((type) => (
                <span
                  key={type}
                  className="px-2 py-0.5 bg-sand border border-bark text-xs font-body text-bark capitalize"
                >
                  {type}
                </span>
              ))}
              {creche.petTypes.length > 4 && (
                <span className="px-2 py-0.5 bg-sand border border-bark text-xs font-body text-muted">
                  +{creche.petTypes.length - 4}
                </span>
              )}
            </div>

            {/* Price */}
            <div className="flex items-center justify-between border-t-2 border-sand pt-3">
              <div>
                <span className="font-display font-semibold text-bark text-lg">
                  ₹{creche.pricePerNight.toLocaleString("en-IN")}
                </span>
                <span className="text-xs text-muted font-body"> / night</span>
              </div>
              <span className="text-xs text-muted font-body">
                Capacity: {creche.capacity}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
