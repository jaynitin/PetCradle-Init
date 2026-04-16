import Link from "next/link";

const links = {
  Platform: [
    { label: "Find Creches", href: "/creches" },
    { label: "Vet Consultations", href: "/vets" },
    { label: "Pet Accessories", href: "/shop" },
  ],
  "For Creches": [
    { label: "List Your Creche", href: "/onboarding/creche" },
    { label: "Creche Dashboard", href: "/dashboard/creche" },
    { label: "Subscription Plans", href: "/onboarding/creche#plans" },
  ],
  Company: [
    { label: "About PetCradle", href: "#" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Contact", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-bark text-cream border-t-2 border-bark mt-20">
      <div className="max-w-6xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🐾</span>
              <span className="font-display font-black text-xl text-cream tracking-tight">
                Pet<span className="text-amber">Cradle</span>
              </span>
            </div>
            <p className="text-xs text-muted font-body leading-relaxed" style={{ color: "#C8B99A" }}>
              The operating system for pet care in India. Verified creches, vet
              consultations, and everything your pet needs — in one place.
            </p>
            <div className="flex gap-2 mt-4">
              <span
                className="px-2.5 py-1 text-xs font-body border border-amber text-amber"
                style={{ borderRadius: 0 }}
              >
                Verified Trust
              </span>
              <span
                className="px-2.5 py-1 text-xs font-body border border-sage text-sage"
                style={{ borderRadius: 0 }}
              >
                Safe Payments
              </span>
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="font-display font-semibold text-amber text-sm mb-4 tracking-wide">
                {category}
              </h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-xs font-body hover:text-amber transition-colors"
                      style={{ color: "#C8B99A" }}
                    >
                      → {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-3"
          style={{ borderColor: "#3D2A1A" }}
        >
          <p className="text-xs font-body" style={{ color: "#8A7A6A" }}>
            © 2025 PetCradle. Built with love for pets across India.
          </p>
          <p className="text-xs font-body" style={{ color: "#8A7A6A" }}>
            Payments secured by Razorpay
          </p>
        </div>
      </div>
    </footer>
  );
}
