"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Phone, MessageSquare, ShieldCheck } from "lucide-react";

export function Navbar() {
  return (
    <header className="w-full px-4 sm:px-8 pt-4 pb-2 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#1b1c1e] border border-white/10 flex items-center justify-center font-serif text-[#c5a880] text-sm font-bold tracking-widest">
            AA
          </div>
          <div className="flex flex-col">
            <span className="font-display text-sm sm:text-base font-bold tracking-[0.25em] text-white uppercase">
              AAKRITI
            </span>
            <span className="text-[9px] uppercase tracking-[0.2em] text-[#a1a1aa] font-medium">
              Architecture & Interiors
            </span>
          </div>
        </Link>

        {/* Center Pill Navigation Menu */}
        <nav className="hidden md:flex items-center gap-1 bg-[#181a1d]/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-xs font-normal text-[#d4d4d8]">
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
        <div className="flex items-center gap-3">
          <Link
            href="/onboarding"
            className="flex items-center gap-2 bg-white text-[#0c0d0f] font-semibold text-xs pl-4 pr-1.5 py-1.5 rounded-full hover:bg-neutral-200 transition-all shadow-md group"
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
        </div>

      </div>
    </header>
  );
}
