"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Phone, MessageSquare, ShieldCheck, Menu, X } from "lucide-react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full px-4 sm:px-8 pt-4 pb-2 z-50 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#1b1c1e] border border-white/10 flex items-center justify-center font-serif text-[#c5a880] text-sm font-bold tracking-widest shrink-0">
            AA
          </div>
          <div className="flex flex-col">
            <span className="font-display text-sm sm:text-base font-bold tracking-[0.25em] text-white uppercase">
              AAKRITI
            </span>
            <span className="text-[9px] uppercase tracking-[0.2em] text-[#a1a1aa] font-medium">
              Architecture &amp; Interiors
            </span>
          </div>
        </Link>

        {/* Center Pill Navigation Menu (Desktop & Tablet landscape unchanged) */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#181a1d]/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-xs font-normal text-[#d4d4d8]">
          <Link
            href="/"
            className="px-4 py-1.5 rounded-full bg-white text-[#0c0d0f] font-semibold shadow-sm"
          >
            Home
          </Link>
          <a
            href="#about"
            className="px-3.5 py-1.5 rounded-full hover:text-white hover:bg-white/5 transition-colors"
          >
            About Us
          </a>
          <a
            href="#services"
            className="px-3.5 py-1.5 rounded-full hover:text-white hover:bg-white/5 transition-colors"
          >
            Services
          </a>
          <a
            href="#projects"
            className="px-3.5 py-1.5 rounded-full hover:text-white hover:bg-white/5 transition-colors"
          >
            Projects
          </a>
          <Link
            href="/dashboard/community"
            className="px-3.5 py-1.5 rounded-full hover:text-white hover:bg-white/5 transition-colors"
          >
            Process
          </Link>
          <a
            href="#testimonials"
            className="px-3.5 py-1.5 rounded-full hover:text-white hover:bg-white/5 transition-colors"
          >
            Testimonials
          </a>
          <a
            href="#contact"
            className="px-3.5 py-1.5 rounded-full hover:text-white hover:bg-white/5 transition-colors"
          >
            Contact
          </a>
        </nav>

        {/* Right Action Consultation Pill */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/onboarding"
            className="flex items-center gap-2 bg-white text-[#0c0d0f] font-semibold text-xs pl-3.5 sm:pl-4 pr-1.5 py-1.5 rounded-full hover:bg-neutral-200 transition-all shadow-md group"
          >
            <span>Consultation</span>
            <div className="w-6 h-6 rounded-full bg-[#0c0d0f] flex items-center justify-center text-white group-hover:rotate-45 transition-transform duration-300">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </Link>

          <Link
            href="/admin"
            title="Admin & Operations Portal"
            className="w-8 h-8 rounded-full bg-[#181a1d] border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#c5a880]" />
          </Link>

          {/* Mobile / Tablet Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-8 h-8 rounded-full bg-[#181a1d] border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

      </div>

      {/* Mobile & Tablet Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 max-w-7xl mx-auto glass-panel rounded-2xl border border-white/10 p-4 space-y-2 shadow-2xl animate-fade-in">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-xs font-semibold bg-white text-[#0c0d0f]"
          >
            Home
          </Link>
          <a
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-xs text-neutral-300 hover:text-white hover:bg-white/5"
          >
            About Us
          </a>
          <a
            href="#services"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-xs text-neutral-300 hover:text-white hover:bg-white/5"
          >
            Services
          </a>
          <a
            href="#projects"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-xs text-neutral-300 hover:text-white hover:bg-white/5"
          >
            Projects
          </a>
          <Link
            href="/dashboard/community"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-xs text-neutral-300 hover:text-white hover:bg-white/5"
          >
            Process &amp; Community
          </Link>
          <a
            href="#testimonials"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-xs text-neutral-300 hover:text-white hover:bg-white/5"
          >
            Testimonials
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-xl text-xs text-neutral-300 hover:text-white hover:bg-white/5"
          >
            Contact
          </a>
        </div>
      )}
    </header>
  );
}
