"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import Button from "./ui/Button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/creches", label: "Find Creches" },
  { href: "/vets", label: "Vets" },
  { href: "/shop", label: "Shop" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const unsubscribe = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await signOut(auth);
    setOpen(false);
  };

  return (
    <nav
      className="sticky top-0 z-50 bg-white border-b-2 border-bark"
      style={{ boxShadow: "0 2px 0 #2C1A0E" }}
    >
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <img src="/logo.png" alt="PetCradle" className="h-12 w-auto" />
          <span className="font-display font-900 text-xl text-bark tracking-tight">
            Pet<span className="text-amber">Cradle</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={[
                "text-sm font-body transition-colors",
                pathname === link.href
                  ? "text-amber font-medium"
                  : "text-bark hover:text-amber",
              ].join(" ")}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        {mounted && (
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <span className="text-sm font-body text-muted">
                  {user.displayName || user.email}
                </span>
                <Button variant="ghost" size="sm" onClick={handleSignOut}>
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Link href="/auth">
                  <Button variant="ghost" size="sm">Sign In</Button>
                </Link>
                <Link href="/auth?tab=signup">
                  <Button variant="primary" size="sm">Get Started</Button>
                </Link>
              </>
            )}
          </div>
        )}

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 border-2 border-bark"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <div className="w-5 flex flex-col gap-1">
            <span className={`block h-0.5 bg-bark transition-all ${open ? "rotate-45 translate-y-1.5" : ""}`} />
            <span className={`block h-0.5 bg-bark transition-all ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 bg-bark transition-all ${open ? "-rotate-45 -translate-y-1.5" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t-2 border-bark bg-white px-4 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-body text-bark hover:text-amber"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex flex-col gap-2 pt-2 border-t-2 border-sand">
            {mounted && (user ? (
              <Button variant="ghost" size="sm" className="w-full" onClick={handleSignOut}>
                Sign Out
              </Button>
            ) : (
              <>
                <Link href="/auth" onClick={() => setOpen(false)}>
                  <Button variant="ghost" size="sm" className="w-full">Sign In</Button>
                </Link>
                <Link href="/auth?tab=signup" onClick={() => setOpen(false)}>
                  <Button variant="primary" size="sm" className="w-full">Get Started</Button>
                </Link>
              </>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}