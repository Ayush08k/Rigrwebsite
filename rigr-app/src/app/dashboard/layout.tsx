"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Truck,
  Users,
  FileText,
  Building2,
  ShieldCheck,
  User,
  LogOut,
  Bell,
  ArrowUpRight,
  ExternalLink
} from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const navItems = [
    {
      name: "1. List Equipment",
      href: "/dashboard/equipment",
      icon: Truck,
      badge: "Fleet & Tech",
    },
    {
      name: "2. Owner Community",
      href: "/dashboard/community",
      icon: Users,
      badge: "Anonymous",
    },
    {
      name: "3. Order History",
      href: "/dashboard/orders",
      icon: FileText,
      badge: "Payment Advices",
    },
    {
      name: "4. Free Parking",
      href: "/dashboard/parking",
      icon: Building2,
      badge: "Yard Booking",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0c0d0f] text-[#f3f4f6] flex flex-col">
      
      {/* Top Bar */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#0c0d0f]/90 border-b border-white/[0.08] px-6 lg:px-10 py-3 flex items-center justify-between">
        
        {/* Left: Brand & Portal Badge */}
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#c5a880] to-[#8d7554] flex items-center justify-center font-display font-extrabold text-[#0c0d0f] text-xs">
              R
            </div>
            <span className="font-display text-base font-bold tracking-[0.25em] text-white">
              R I G R
            </span>
          </Link>

          <span className="h-4 w-px bg-white/10 hidden sm:block" />

          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#c5a880] bg-[#c5a880]/10 border border-[#c5a880]/20 px-2.5 py-0.5 rounded-full hidden sm:block">
            Owner Portal
          </span>
        </div>

        {/* Center: 4 Tab Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-[#14171c] p-1 rounded-full border border-white/[0.08]">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs transition-all ${
                  isActive
                    ? "bg-white text-[#0c0d0f] font-semibold shadow-sm"
                    : "text-neutral-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Owner Alias Pill & Admin Link */}
        <div className="flex items-center gap-3">
          <Link
            href="/admin"
            className="text-xs text-neutral-400 hover:text-[#c5a880] flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/5 hover:border-white/10 transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#c5a880]" />
            <span className="hidden sm:inline">Admin Mode</span>
          </Link>

          {/* User Alias Badge */}
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="font-semibold text-white">Granite Crusher</span>
            <span className="text-[10px] text-neutral-500 hidden sm:inline">(Alias)</span>
          </div>

          <Link
            href="/"
            title="Return to Public Site"
            className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
          </Link>
        </div>

      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {children}
      </main>

      {/* Bottom Legal / Helper Footer */}
      <footer className="border-t border-white/[0.06] py-4 px-6 text-center text-xs text-neutral-500">
        RIGR Owner App v1.0 · Dedicated verified machinery network · Free technician & operator dispatch
      </footer>

    </div>
  );
}
