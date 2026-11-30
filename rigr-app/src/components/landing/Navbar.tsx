"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Menu, X, ArrowRight } from "lucide-react";
import { ContactModal } from "./ContactModal";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  // Smooth close handler with animation delay
  const handleCloseMenu = () => {
    setIsClosing(true);
    setTimeout(() => {
      setMobileMenuOpen(false);
      setIsClosing(false);
    }, 260);
  };

  // Prevent background scrolling while menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="w-full px-4 sm:px-8 pt-4 pb-2 z-40 relative">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Brand Logo & Name */}
          <Link href="/" className="flex items-center gap-3 group transition-transform duration-300 hover:scale-[1.02]">
            <div className="w-9 h-9 rounded-full bg-[#1b1c1e] border border-[#c5a880]/30 flex items-center justify-center font-display text-[#c5a880] text-sm font-bold tracking-widest shrink-0 shadow-sm shadow-[#c5a880]/20">
              R
            </div>
            <div className="flex flex-col">
              <span className="font-display text-sm sm:text-base font-bold tracking-[0.25em] text-white uppercase group-hover:text-[#c5a880] transition-colors">
                R I G R
              </span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-[#a1a1aa] font-medium">
                Architecture &amp; Interiors
              </span>
            </div>
          </Link>

          {/* Center Pill Navigation Menu (Desktop & Tablet landscape unchanged) */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#181a1d]/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-xs font-normal text-[#d4d4d8] shadow-lg">
            <Link
              href="/"
              className="px-4 py-1.5 rounded-full bg-white text-[#0c0d0f] font-semibold shadow-sm transition-all"
            >
              Home
            </Link>
            <a
              href="#about"
              className="px-3.5 py-1.5 rounded-full hover:text-white hover:bg-white/5 transition-all"
            >
              About Us
            </a>
            <a
              href="#machines"
              className="px-3.5 py-1.5 rounded-full hover:text-white hover:bg-white/5 transition-all"
            >
              Machines and listings
            </a>
            <a
              href="#projects"
              className="px-3.5 py-1.5 rounded-full hover:text-white hover:bg-white/5 transition-all"
            >
              Projects
            </a>
            <Link
              href="/auth"
              className="px-3.5 py-1.5 rounded-full hover:text-white hover:bg-white/5 transition-all text-[#c5a880] font-semibold"
            >
              Vendor/Admin
            </Link>
            <a
              href="#testimonials"
              className="px-3.5 py-1.5 rounded-full hover:text-white hover:bg-white/5 transition-all"
            >
              Testimonials
            </a>
            <button
              type="button"
              onClick={() => setContactModalOpen(true)}
              className="px-3.5 py-1.5 rounded-full hover:text-white hover:bg-white/5 transition-all"
            >
              Contact
            </button>
          </nav>

          {/* Right Action Consultation Pill */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/onboarding"
              className="flex items-center gap-2 bg-white text-[#0c0d0f] font-semibold text-xs pl-3.5 sm:pl-4 pr-1.5 py-1.5 rounded-full hover:bg-neutral-200 transition-all shadow-md group hover:shadow-white/10"
            >
              <span>Consultation</span>
              <div className="w-6 h-6 rounded-full bg-[#0c0d0f] flex items-center justify-center text-white group-hover:rotate-45 transition-transform duration-300">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </Link>

            <Link
              href="/admin"
              title="Admin & Operations Portal"
              className="w-8 h-8 rounded-full bg-[#181a1d] border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:border-[#c5a880]/30 transition-all"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#c5a880]" />
            </Link>

            {/* Mobile / Tablet Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden w-8 h-8 rounded-full bg-[#181a1d] border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white hover:bg-white/5 transition-all active:scale-95"
              aria-label="Open Navigation"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>

        </div>
      </header>

      {/* FIXED FLOATING OVERLAY DRAWER WITH IN & OUT ANIMATION */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col justify-start">
          
          {/* Frosted Glass Backdrop Overlay with in/out animation */}
          <div
            onClick={handleCloseMenu}
            className={`fixed inset-0 bg-black/65 backdrop-blur-md transition-all ${
              isClosing ? "backdrop-out" : "backdrop-in"
            }`}
          />

          {/* Floating Drawer Card with in/out animation */}
          <div
            className={`relative z-10 m-4 p-5 rounded-3xl bg-[#14171d]/95 backdrop-blur-2xl border border-white/15 shadow-2xl space-y-4 ${
              isClosing ? "menu-drawer-out" : "menu-drawer-in"
            }`}
          >
            
            {/* Header row inside Drawer */}
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#1b1c1e] border border-[#c5a880]/30 flex items-center justify-center font-display text-[#c5a880] text-xs font-bold">
                  R
                </div>
                <span className="font-display text-sm font-bold tracking-[0.2em] text-white">
                  R I G R
                </span>
              </div>

              <button
                onClick={handleCloseMenu}
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white transition-colors"
                aria-label="Close Navigation"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="space-y-1 text-sm font-medium">
              <Link
                href="/"
                onClick={handleCloseMenu}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white text-[#0c0d0f] font-semibold transition-transform active:scale-[0.98]"
              >
                <span>Home</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href="#about"
                onClick={handleCloseMenu}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-neutral-300 hover:text-white hover:bg-white/5 transition-all"
              >
                <span>About Us</span>
              </a>
              <a
                href="#machines"
                onClick={handleCloseMenu}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-neutral-300 hover:text-white hover:bg-white/5 transition-all"
              >
                <span>Machines and listings</span>
              </a>
              <a
                href="#projects"
                onClick={handleCloseMenu}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-neutral-300 hover:text-white hover:bg-white/5 transition-all"
              >
                <span>Projects</span>
              </a>
              <Link
                href="/auth"
                onClick={handleCloseMenu}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[#c5a880] font-semibold hover:text-white hover:bg-white/5 transition-all"
              >
                <span>Vendor/Admin Portal</span>
                <ShieldCheck className="w-4 h-4 text-[#c5a880]" />
              </Link>
              <a
                href="#testimonials"
                onClick={handleCloseMenu}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-neutral-300 hover:text-white hover:bg-white/5 transition-all"
              >
                <span>Testimonials</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  handleCloseMenu();
                  setTimeout(() => setContactModalOpen(true), 280);
                }}
                className="w-full text-left flex items-center justify-between px-3.5 py-2.5 rounded-xl text-neutral-300 hover:text-white hover:bg-white/5 transition-all"
              >
                <span>Contact Form</span>
              </button>
            </nav>

            {/* Bottom Actions inside Drawer */}
            <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between gap-2">
              <Link
                href="/onboarding"
                onClick={handleCloseMenu}
                className="flex-1 text-center bg-white text-[#0c0d0f] font-semibold text-xs py-2.5 rounded-full hover:bg-neutral-200 transition-all shadow-md active:scale-[0.98]"
              >
                Book Consultation
              </Link>
              <Link
                href="/admin"
                onClick={handleCloseMenu}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs text-[#c5a880] border border-[#c5a880]/30 hover:bg-[#c5a880]/10 transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin</span>
              </Link>
            </div>

          </div>
        </div>
      )}

      {/* Reusable Contact Modal */}
      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />
    </>
  );
}
