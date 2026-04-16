"use client";

import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";

// ─── Types ────────────────────────────────────────────────────────────────────
type MainTab = "applications" | "users" | "stats";
type AppStatus = "pending" | "approved" | "rejected";
type AppFilter = "all" | AppStatus;
type UserRole = "owner" | "creche" | "admin";
type UserStatus = "active" | "suspended";

interface CrecheApplication {
  id: string;
  crecheName: string;
  ownerName: string;
  city: string;
  submittedDate: string;
  status: AppStatus;
}

interface PlatformUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  joinedDate: string;
  status: UserStatus;
}

// ─── Mock Data ─────────────────────────────────────────────────────────────────
const INITIAL_APPLICATIONS: CrecheApplication[] = [
  { id: "a1", crecheName: "Happy Paws Boarding", ownerName: "Divya Krishnan",  city: "Chennai",   submittedDate: "April 5, 2026",  status: "pending"  },
  { id: "a2", crecheName: "Urban Pet Nest",      ownerName: "Arjun Malhotra",  city: "Mumbai",    submittedDate: "April 3, 2026",  status: "pending"  },
  { id: "a3", crecheName: "Green Paw Retreat",   ownerName: "Meena Subramaniam",city: "Hyderabad", submittedDate: "March 28, 2026", status: "approved" },
  { id: "a4", crecheName: "Waggy Tales Stay",    ownerName: "Deepak Rajan",    city: "Kolkata",   submittedDate: "March 22, 2026", status: "rejected" },
];

const MOCK_USERS: PlatformUser[] = [
  { id: "u1", name: "Anjali Sharma",   email: "anjali@example.com",  role: "owner",  joinedDate: "Jan 12, 2026",  status: "active"    },
  { id: "u2", name: "Rohan Mehta",     email: "rohan@example.com",   role: "owner",  joinedDate: "Feb 3, 2026",   status: "active"    },
  { id: "u3", name: "Divya Krishnan",  email: "divya@example.com",   role: "creche", joinedDate: "Mar 10, 2026",  status: "active"    },
  { id: "u4", name: "Arjun Malhotra",  email: "arjun@example.com",   role: "creche", joinedDate: "Mar 22, 2026",  status: "active"    },
  { id: "u5", name: "Sneha Reddy",     email: "sneha@example.com",   role: "owner",  joinedDate: "Apr 1, 2026",   status: "suspended" },
  { id: "u6", name: "Admin User",      email: "admin@petcradle.in",  role: "admin",  joinedDate: "Jan 1, 2026",   status: "active"    },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const tabVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.25, ease: "easeOut" } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.18 } },
};

function RoleBadge({ role }: { role: UserRole }) {
  const cfg: Record<UserRole, { label: string; cls: string }> = {
    owner:  { label: "Owner",  cls: "bg-sand text-bark border border-bark"         },
    creche: { label: "Creche", cls: "bg-amber text-white border border-bark"        },
    admin:  { label: "Admin",  cls: "bg-bark text-cream border border-bark"         },
  };
  const { label, cls } = cfg[role];
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-body font-medium ${cls}`}>
      {label}
    </span>
  );
}

function AppStatusBadge({ status }: { status: AppStatus }) {
  const cfg: Record<AppStatus, { variant: "pending" | "sage" | "terra" }> = {
    pending:  { variant: "pending" },
    approved: { variant: "sage"    },
    rejected: { variant: "terra"   },
  };
  return <Badge variant={cfg[status].variant} className="capitalize">{status}</Badge>;
}

// ─── Applications Tab ─────────────────────────────────────────────────────────
function ApplicationsTab() {
  const [apps, setApps] = useState<CrecheApplication[]>(INITIAL_APPLICATIONS);
  const [filter, setFilter] = useState<AppFilter>("all");

  const filtered = apps.filter((a) => filter === "all" || a.status === filter);

  function approve(id: string) {
    setApps((prev) => prev.map((a) => a.id === id ? { ...a, status: "approved" as AppStatus } : a));
  }
  function reject(id: string) {
    setApps((prev) => prev.map((a) => a.id === id ? { ...a, status: "rejected" as AppStatus } : a));
  }

  const counts: Record<AppFilter, number> = {
    all: apps.length,
    pending:  apps.filter((a) => a.status === "pending").length,
    approved: apps.filter((a) => a.status === "approved").length,
    rejected: apps.filter((a) => a.status === "rejected").length,
  };

  return (
    <div>
      {/* Filter pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {(["all", "pending", "approved", "rejected"] as AppFilter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 text-xs font-body font-medium border-2 border-bark transition-all duration-100 capitalize flex items-center gap-1.5
              ${filter === f ? "bg-bark text-cream shadow-hard-amber" : "bg-white text-bark hover:bg-sand"}`}
          >
            {f}
            <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${filter === f ? "bg-white/20 text-cream" : "bg-sand text-muted"}`}>
              {counts[f]}
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={filter} variants={tabVariants} initial="initial" animate="animate" exit="exit" className="space-y-4">
          {filtered.length === 0 && (
            <Card className="text-center text-muted font-body text-sm py-12">No applications in this category.</Card>
          )}
          {filtered.map((app) => (
            <Card key={app.id} shadow="hard" className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap mb-1">
                  <h3 className="font-display font-semibold text-bark text-lg">{app.crecheName}</h3>
                  <AppStatusBadge status={app.status} />
                </div>
                <p className="text-xs font-body text-muted">Owner: {app.ownerName}</p>
                <p className="text-xs font-body text-muted">📍 {app.city} · Submitted {app.submittedDate}</p>
              </div>
              {app.status === "pending" && (
                <div className="flex gap-2 shrink-0">
                  <Button size="sm" variant="sage" onClick={() => approve(app.id)}>Approve</Button>
                  <Button size="sm" variant="danger" onClick={() => reject(app.id)}>Reject</Button>
                </div>
              )}
              {app.status === "approved" && (
                <Button size="sm" variant="ghost" onClick={() => reject(app.id)}>Revoke</Button>
              )}
              {app.status === "rejected" && (
                <Button size="sm" variant="secondary" onClick={() => approve(app.id)}>Re-approve</Button>
              )}
            </Card>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// ─── Users Tab ────────────────────────────────────────────────────────────────
function UsersTab() {
  const [users] = useState<PlatformUser[]>(MOCK_USERS);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display font-semibold text-bark text-xl">{users.length} Users</h2>
      </div>

      {/* Desktop table */}
      <div className="hidden md:block border-2 border-bark overflow-hidden shadow-hard">
        <table className="w-full">
          <thead>
            <tr className="bg-bark text-cream">
              {["Name", "Email", "Role", "Joined", "Status"].map((h) => (
                <th key={h} className="text-left px-4 py-3 font-body text-xs tracking-wide font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map((user, i) => (
              <motion.tr
                key={user.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.04 }}
                className={`border-t border-sand ${i % 2 === 0 ? "bg-white" : "bg-cream"} hover:bg-sand/50 transition-colors`}
              >
                <td className="px-4 py-3">
                  <p className="font-body text-sm font-medium text-bark">{user.name}</p>
                </td>
                <td className="px-4 py-3">
                  <p className="font-body text-xs text-muted">{user.email}</p>
                </td>
                <td className="px-4 py-3">
                  <RoleBadge role={user.role} />
                </td>
                <td className="px-4 py-3">
                  <p className="font-body text-xs text-muted">{user.joinedDate}</p>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-body font-medium border
                      ${user.status === "active" ? "bg-sage/10 text-sage border-sage" : "bg-terracotta/10 text-terracotta border-terracotta"}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${user.status === "active" ? "bg-sage" : "bg-terracotta"}`} />
                    <span className="capitalize">{user.status}</span>
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile card list */}
      <div className="md:hidden space-y-4">
        {users.map((user, i) => (
          <motion.div
            key={user.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <Card shadow="hard">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <p className="font-body font-medium text-bark">{user.name}</p>
                  <p className="text-xs text-muted font-body">{user.email}</p>
                </div>
                <RoleBadge role={user.role} />
              </div>
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted font-body">Joined {user.joinedDate}</p>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-body border
                    ${user.status === "active" ? "bg-sage/10 text-sage border-sage" : "bg-terracotta/10 text-terracotta border-terracotta"}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${user.status === "active" ? "bg-sage" : "bg-terracotta"}`} />
                  <span className="capitalize">{user.status}</span>
                </span>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── Platform Stats Tab ───────────────────────────────────────────────────────
function PlatformStatsTab() {
  const stats = [
    { label: "Total Creches",  value: "24",       icon: "🏡", trend: "+3",  trendLabel: "+14% this month", positive: true  },
    { label: "Pet Owners",     value: "187",      icon: "🐾", trend: "+22", trendLabel: "+13% this month", positive: true  },
    { label: "Total Bookings", value: "432",      icon: "📅", trend: "+47", trendLabel: "+12% this month", positive: true  },
    { label: "Revenue MRR",    value: "₹48,750",  icon: "💰", trend: "+9%", trendLabel: "vs last month",   positive: true  },
  ];

  return (
    <div className="space-y-8">
      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Card shadow="hard" className="flex flex-col gap-3">
              <div className="flex items-start justify-between">
                <span className="text-3xl">{s.icon}</span>
                <span
                  className={`flex items-center gap-1 text-xs font-body font-medium px-2 py-0.5 rounded-full border
                    ${s.positive ? "bg-sage/10 text-sage border-sage" : "bg-terracotta/10 text-terracotta border-terracotta"}`}
                >
                  {s.positive ? "▲" : "▼"} {s.trend}
                </span>
              </div>
              <div>
                <p className="font-display font-semibold text-bark text-3xl leading-tight">{s.value}</p>
                <p className="text-xs font-body text-muted mt-1">{s.label}</p>
              </div>
              <p className="text-[11px] font-body text-muted border-t border-sand pt-2">{s.trendLabel}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Platform health section */}
      <Card shadow="hard">
        <h3 className="font-display font-semibold text-bark text-lg mb-5">Platform Health</h3>
        <div className="space-y-4">
          {[
            { label: "Creche Verification Rate",  value: 79, color: "bg-sage"       },
            { label: "Booking Completion Rate",   value: 91, color: "bg-amber"      },
            { label: "Owner Retention (30d)",     value: 63, color: "bg-bark"       },
            { label: "Support Tickets Resolved",  value: 87, color: "bg-terracotta" },
          ].map((item) => (
            <div key={item.label}>
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-xs font-body text-bark">{item.label}</span>
                <span className="text-xs font-body font-medium text-bark">{item.value}%</span>
              </div>
              <div className="h-3 bg-sand border border-bark w-full">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.value}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" as const }}
                  className={`h-full ${item.color}`}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent activity */}
      <Card shadow="hard">
        <h3 className="font-display font-semibold text-bark text-lg mb-4">Recent Activity</h3>
        <ul className="space-y-3">
          {[
            { icon: "✅", text: "Green Paw Retreat application approved",      time: "2 hours ago"  },
            { icon: "🆕", text: "New user registered: sneha@example.com",      time: "4 hours ago"  },
            { icon: "📅", text: "47th booking completed on the platform",       time: "Yesterday"    },
            { icon: "🏡", text: "Happy Paws Boarding submitted application",    time: "April 5"      },
            { icon: "⚠️", text: "User account suspended: sneha@example.com",   time: "April 4"      },
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 py-2 border-b border-sand last:border-0">
              <span className="text-lg leading-none shrink-0 mt-0.5">{item.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-body text-bark">{item.text}</p>
              </div>
              <span className="text-xs font-body text-muted shrink-0">{item.time}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
const MAIN_TABS: { key: MainTab; label: string }[] = [
  { key: "applications", label: "Applications" },
  { key: "users", label: "Users" },
  { key: "stats", label: "Platform Stats" },
];

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState<MainTab>("applications");

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-5xl mx-auto px-4 py-10">

        {/* Header */}
        <div className="flex items-center justify-between mb-10 gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-bark border-2 border-bark shadow-hard flex items-center justify-center text-xl select-none text-cream">
              🛡️
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="font-display font-semibold text-bark text-3xl leading-tight">Admin Panel</h1>
                <Badge variant="amber">Admin</Badge>
              </div>
              <p className="text-xs text-muted font-body mt-0.5">PetCradle Platform Management</p>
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
            {activeTab === "applications" && <ApplicationsTab />}
            {activeTab === "users" && <UsersTab />}
            {activeTab === "stats" && <PlatformStatsTab />}
          </motion.div>
        </AnimatePresence>

      </div>
    </div>
  );
}
