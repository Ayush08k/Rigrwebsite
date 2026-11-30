"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";
import {
  ArrowRight,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Compass,
  Home,
  Building,
  Factory,
  PenTool,
  Star,
  Plus,
  ArrowUpRight,
  Users,
  Layers,
  Award
} from "lucide-react";

export default function HomePage() {
  const [activeProjectTab, setActiveProjectTab] = useState("all");

  return (
    <div className="min-h-screen bg-[#0c0d0f] text-[#f3f4f6] font-sans selection:bg-[#c5a880]/30 selection:text-white pb-12">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 pt-2">
        
        {/* ========================================================= */}
        {/* 1. HERO SECTION (Desktop design preserved, tuned for mobile/tablet) */}
        {/* ========================================================= */}
        <section className="relative rounded-[1.8rem] sm:rounded-[2.2rem] overflow-hidden border border-white/[0.08] bg-[#14161a] shadow-2xl">
          {/* Background Hero Image */}
          <div className="relative h-[620px] sm:h-[600px] md:h-[540px] lg:h-[580px] w-full">
            <img
              src="/hero_section_image.png"
              alt="AAKRITI Architecture & Interiors Luxury Villa"
              className="w-full h-full object-cover object-center brightness-[0.78] contrast-[1.05]"
            />
            {/* Subtle Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0f] via-black/35 to-black/30 md:to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/60 md:to-black/50" />

            {/* Giant Architectural Watermark: R I G R */}
            <div className="absolute top-8 sm:top-10 md:top-14 left-0 right-0 text-center pointer-events-none select-none z-10 px-4">
              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[7.5rem] font-black tracking-[0.2em] sm:tracking-[0.25em] text-white/90 uppercase font-display leading-none drop-shadow-md">
                R I G R
              </h1>
              <p className="text-[9px] sm:text-[10px] md:text-xs tracking-[0.3em] sm:tracking-[0.38em] uppercase text-[#d4af37] font-semibold mt-1.5 sm:mt-2">
                I N T E R I O R S &nbsp;&amp;&nbsp; A R C H I T E C T U R E
              </p>
            </div>

            {/* Left Narrative Box */}
            <div className="absolute top-28 sm:top-auto sm:bottom-8 left-5 sm:left-8 md:left-12 max-w-xs sm:max-w-sm z-20 space-y-1.5 sm:space-y-2">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-white tracking-tight leading-snug">
                Designing spaces.<br />
                Elevating lives.
              </h2>
              <p className="text-[11px] sm:text-xs text-neutral-300 font-light leading-relaxed">
                Architecture that inspires.<br />
                Interiors that reflect you.
              </p>
              <div className="pt-1 sm:pt-2 text-[9px] sm:text-[10px] text-neutral-400 font-mono tracking-widest uppercase">
                SINCE 2000
              </div>
            </div>

            {/* Center Bottom Action Pill: View Projects */}
            <div className="absolute bottom-6 sm:bottom-8 left-5 sm:left-1/2 sm:-translate-x-1/2 z-20">
              <a
                href="#projects"
                className="flex items-center gap-2 bg-white text-[#0c0d0f] text-xs font-semibold pl-4 sm:pl-5 pr-1.5 sm:pr-2 py-1.5 sm:py-2 rounded-full hover:bg-neutral-200 transition-all shadow-xl group"
              >
                <span>View Projects</span>
                <div className="w-5 sm:w-6 h-5 sm:h-6 rounded-full bg-[#0c0d0f] flex items-center justify-center text-white group-hover:rotate-45 transition-transform duration-300">
                  <ArrowUpRight className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
                </div>
              </a>
            </div>

            {/* Right Metric Boxes (Bottom right on desktop/tablet, stacked gracefully on mobile) */}
            <div className="absolute bottom-6 sm:bottom-8 right-4 sm:right-8 md:right-10 flex flex-col gap-1.5 sm:gap-2 z-20 text-right">
              <div className="glass-panel-subtle px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl border border-white/10 text-right">
                <div className="text-base sm:text-lg md:text-xl font-bold text-white leading-none">25+</div>
                <div className="text-[8px] text-neutral-400 uppercase tracking-wider mt-0.5">Years of Design Experience</div>
              </div>

              <div className="glass-panel-subtle px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl border border-white/10 text-right">
                <div className="text-base sm:text-lg md:text-xl font-bold text-white leading-none">250+</div>
                <div className="text-[8px] text-neutral-400 uppercase tracking-wider mt-0.5">Projects Completed</div>
              </div>

              <div className="glass-panel-subtle px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl sm:rounded-2xl border border-white/10 text-right">
                <div className="text-[11px] sm:text-xs font-bold text-white leading-none">Ambala, Haryana</div>
                <div className="text-[8px] text-neutral-400 uppercase tracking-wider mt-0.5">Proudly rooted in and serving India</div>
              </div>
            </div>

          </div>
        </section>

        {/* ========================================================= */}
        {/* 2. ABOUT AAKRITI SECTION (Desktop unchanged, stacks on mobile) */}
        {/* ========================================================= */}
        <section id="about" className="rounded-[1.8rem] sm:rounded-[2.2rem] overflow-hidden border border-white/[0.08] bg-[#111316] p-5 sm:p-8 lg:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#c5a880] font-semibold block">
                ABOUT AAKRITI
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
                Inspired by purpose.<br />
                Driven by detail.
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-light">
                AAKRITI ARCHITECTS is a premier architecture and interior design studio based in Ambala, creating timeless spaces since 2000. We believe in thoughtful design that blends functionality, aesthetics, and craftsmanship—tailored to the way you live, work, and dream.
              </p>

              {/* 3 Pillars Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 sm:pt-3">
                <div className="space-y-1 p-2 sm:p-0 rounded-xl bg-white/[0.02] sm:bg-transparent">
                  <div className="text-[#c5a880]">
                    <Users className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-bold text-white">Client-First</h4>
                  <p className="text-[10px] text-neutral-500">Your vision is our blueprint.</p>
                </div>

                <div className="space-y-1 p-2 sm:p-0 rounded-xl bg-white/[0.02] sm:bg-transparent">
                  <div className="text-[#c5a880]">
                    <Layers className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-bold text-white">Timeless Design</h4>
                  <p className="text-[10px] text-neutral-500">Spaces that age beautifully and function effortlessly.</p>
                </div>

                <div className="space-y-1 p-2 sm:p-0 rounded-xl bg-white/[0.02] sm:bg-transparent">
                  <div className="text-[#c5a880]">
                    <Award className="w-4 h-4" />
                  </div>
                  <h4 className="text-xs font-bold text-white">End-to-End Expertise</h4>
                  <p className="text-[10px] text-neutral-500">From concept to execution, we handle it all.</p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/onboarding"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-full transition-all"
                >
                  <span>More About Us</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Architectural Image with Floating 'Since 2000' Badge */}
            <div className="lg:col-span-7 relative">
              <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 relative h-64 sm:h-72 lg:h-84">
                <img
                  src="/about_interior.jpg"
                  alt="Luxury Living Room Interior Design"
                  className="w-full h-full object-cover"
                />

                {/* Floating 'Since 2000' Glass Badge */}
                <div className="absolute bottom-4 sm:bottom-5 left-4 sm:left-5 glass-panel px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-2xl border border-white/15 shadow-xl max-w-[160px] sm:max-w-[170px]">
                  <span className="text-[9px] sm:text-[10px] text-[#c5a880] uppercase tracking-wider block font-semibold">Since</span>
                  <div className="text-xl sm:text-2xl font-black text-white font-display leading-tight">2000</div>
                  <p className="text-[9px] sm:text-[10px] text-neutral-300 leading-tight mt-0.5">
                    Building trust. Designing dreams.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ========================================================= */}
        {/* 3. OUR SERVICES SECTION (Responsive 2/3/6 column grid)   */}
        {/* ========================================================= */}
        <section id="services" className="rounded-[1.8rem] sm:rounded-[2.2rem] overflow-hidden border border-white/[0.08] bg-[#111316] p-5 sm:p-8 lg:p-10 shadow-2xl space-y-6">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#c5a880] font-semibold block">
              OUR SERVICES
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
              Complete design solutions for every space.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
            
            {/* Service 1: Architectural Design */}
            <div className="glass-panel p-4 rounded-2xl border border-white/[0.08] flex flex-col justify-between hover:border-[#c5a880]/40 transition-all group">
              <div>
                <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center text-[#c5a880] mb-3 group-hover:scale-105 transition-transform">
                  <Compass className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-white mb-1.5 leading-snug">Architectural Design</h3>
                <p className="text-[10px] text-neutral-400 leading-relaxed">
                  Innovative architectural built-forms that reflect prestige and comfort.
                </p>
              </div>
              <div className="pt-3">
                <span className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center text-neutral-400 group-hover:text-white">
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* Service 2: Interior Design */}
            <div className="glass-panel p-4 rounded-2xl border border-white/[0.08] flex flex-col justify-between hover:border-[#c5a880]/40 transition-all group">
              <div>
                <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center text-[#c5a880] mb-3 group-hover:scale-105 transition-transform">
                  <Home className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-white mb-1.5 leading-snug">Interior Design</h3>
                <p className="text-[10px] text-neutral-400 leading-relaxed">
                  Bespoke interiors tailored for comfortable and stylish modern living.
                </p>
              </div>
              <div className="pt-3">
                <span className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center text-neutral-400 group-hover:text-white">
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* Service 3: Residential Projects */}
            <div className="glass-panel p-4 rounded-2xl border border-white/[0.08] flex flex-col justify-between hover:border-[#c5a880]/40 transition-all group">
              <div>
                <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center text-[#c5a880] mb-3 group-hover:scale-105 transition-transform">
                  <Building className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-white mb-1.5 leading-snug">Residential Projects</h3>
                <p className="text-[10px] text-neutral-400 leading-relaxed">
                  Custom luxury homes crafted around client lifestyle and personal taste.
                </p>
              </div>
              <div className="pt-3">
                <span className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center text-neutral-400 group-hover:text-white">
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* Service 4: Commercial Projects */}
            <div className="glass-panel p-4 rounded-2xl border border-white/[0.08] flex flex-col justify-between hover:border-[#c5a880]/40 transition-all group">
              <div>
                <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center text-[#c5a880] mb-3 group-hover:scale-105 transition-transform">
                  <Building className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-white mb-1.5 leading-snug">Commercial Projects</h3>
                <p className="text-[10px] text-neutral-400 leading-relaxed">
                  High-end corporate offices, retail spaces, and boutique commercial hubs.
                </p>
              </div>
              <div className="pt-3">
                <span className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center text-neutral-400 group-hover:text-white">
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* Service 5: Industrial Projects */}
            <div className="glass-panel p-4 rounded-2xl border border-white/[0.08] flex flex-col justify-between hover:border-[#c5a880]/40 transition-all group">
              <div>
                <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center text-[#c5a880] mb-3 group-hover:scale-105 transition-transform">
                  <Factory className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-white mb-1.5 leading-snug">Industrial Projects</h3>
                <p className="text-[10px] text-neutral-400 leading-relaxed">
                  Efficient layout design for production facilities and logistics hubs.
                </p>
              </div>
              <div className="pt-3">
                <span className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center text-neutral-400 group-hover:text-white">
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </div>

            {/* Service 6: Planning & Consultation */}
            <div className="glass-panel p-4 rounded-2xl border border-white/[0.08] flex flex-col justify-between hover:border-[#c5a880]/40 transition-all group">
              <div>
                <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center text-[#c5a880] mb-3 group-hover:scale-105 transition-transform">
                  <PenTool className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-white mb-1.5 leading-snug">Planning &amp; Consultation</h3>
                <p className="text-[10px] text-neutral-400 leading-relaxed">
                  Master planning, site evaluation, and turnkey architectural guidance.
                </p>
              </div>
              <div className="pt-3">
                <span className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center text-neutral-400 group-hover:text-white">
                  <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </div>

          </div>
        </section>

        {/* ========================================================= */}
        {/* 4. SELECTED PROJECTS (4-card gallery, responsive on mobile) */}
        {/* ========================================================= */}
        <section id="projects" className="rounded-[1.8rem] sm:rounded-[2.2rem] overflow-hidden border border-white/[0.08] bg-[#111316] p-5 sm:p-8 lg:p-10 shadow-2xl space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#c5a880] font-semibold block">
                SELECTED PROJECTS
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                Spaces that speak our design language.
              </h2>
            </div>

            <a
              href="#contact"
              className="hidden sm:flex items-center gap-2 text-xs font-medium text-neutral-300 hover:text-white bg-white/5 border border-white/10 px-4 py-2 rounded-full transition-colors"
            >
              <span>Explore All Projects</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* 4 Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Card 1 */}
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#16181d] group cursor-pointer">
              <div className="h-44 sm:h-48 overflow-hidden relative">
                <img
                  src="/project_1.jpg"
                  alt="Modern Minimalist Villa Exterior"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#16181d] group cursor-pointer">
              <div className="h-44 sm:h-48 overflow-hidden relative">
                <img
                  src="/project_2.jpg"
                  alt="Opulent Living Room and Chandelier Design"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Card 3 */}
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#16181d] group cursor-pointer">
              <div className="h-44 sm:h-48 overflow-hidden relative">
                <img
                  src="/project_3.jpg"
                  alt="Two-Storey Contemporary Architectural Villa"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Card 4 */}
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#16181d] group cursor-pointer">
              <div className="h-44 sm:h-48 overflow-hidden relative">
                <img
                  src="/project_4.jpg"
                  alt="Master Bedroom Suite with Ambient Wood Accents"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

          </div>
        </section>

        {/* ========================================================= */}
        {/* 5. FEATURED PROJECT (Matching the wide horizontal card)   */}
        {/* ========================================================= */}
        <section className="rounded-[1.8rem] sm:rounded-[2.2rem] overflow-hidden border border-white/[0.08] bg-[#111316] p-5 sm:p-8 lg:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Specs & Narrative */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#c5a880] font-semibold block">
                FEATURED PROJECT
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
                Modern living.<br />
                Timeless elegance.
              </h3>
              <p className="text-xs text-neutral-400 font-light leading-relaxed">
                This residence is a perfect balance of modern architecture and warm interiors, designed to offer comfort, openness, and sophistication.
              </p>

              {/* Bullet Details */}
              <div className="space-y-2 text-xs text-neutral-300 pt-1 font-light">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#c5a880]" />
                  <span>Location: Ambala, Haryana</span>
                </div>
                <div className="flex items-center gap-2">
                  <Building className="w-3.5 h-3.5 text-[#c5a880]" />
                  <span>Project Type: Residential</span>
                </div>
                <div className="flex items-center gap-2">
                  <Compass className="w-3.5 h-3.5 text-[#c5a880]" />
                  <span>Area: 7,500 sq.ft</span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/onboarding"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-full transition-all"
                >
                  <span>View Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Wide Image */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 relative h-56 sm:h-64 lg:h-76 shadow-xl">
                <img
                  src="/featured_project.jpg"
                  alt="Modern Luxury Residence by Aakriti Architects"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

          </div>
        </section>

        {/* ========================================================= */}
        {/* 6. CLIENTS LOVE OUR WORK / TESTIMONIALS                   */}
        {/* ========================================================= */}
        <section id="testimonials" className="rounded-[1.8rem] sm:rounded-[2.2rem] overflow-hidden border border-white/[0.08] bg-[#111316] p-5 sm:p-8 lg:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            
            <div className="lg:col-span-4">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#c5a880] font-semibold block">
                CLIENTS LOVE OUR WORK
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1 leading-snug">
                Trusted by homeowners<br />and businesses alike.
              </h2>
            </div>

            <div className="lg:col-span-8">
              <div className="glass-panel p-5 sm:p-7 rounded-2xl sm:rounded-3xl border border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
                
                <div className="space-y-3 max-w-md">
                  <div className="flex items-start gap-2">
                    <span className="text-3xl text-[#c5a880] font-serif leading-none">“</span>
                    <p className="text-xs sm:text-sm text-neutral-200 font-light leading-relaxed">
                      AAKRITI Architects transformed our vision into a stunning reality. Their attention to detail, creativity, and professionalism made the entire journey seamless and memorable.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-1 pl-4">
                    <div className="flex text-amber-400 text-xs">
                      {"★★★★★"}
                    </div>
                    <span className="text-[11px] text-neutral-400 font-medium">5.0 Rating on Google</span>
                  </div>
                </div>

                {/* Client Avatar and Identity */}
                <div className="flex items-center gap-3 shrink-0 sm:border-l sm:border-white/[0.08] sm:pl-6 self-end sm:self-center">
                  <div className="text-right">
                    <h5 className="text-xs font-bold text-white">Rohit &amp; Anjali Mehta</h5>
                    <span className="text-[10px] text-neutral-500">Ambala</span>
                  </div>
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-white/20 shrink-0">
                    <img
                      src="/client_avatar.jpg"
                      alt="Rohit & Anjali Mehta"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* ========================================================= */}
        {/* 7. CONTACT / CONSULTATION CTA                             */}
        {/* ========================================================= */}
        <section id="contact" className="rounded-[1.8rem] sm:rounded-[2.2rem] overflow-hidden border border-white/[0.08] bg-[#111316] p-5 sm:p-8 lg:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
                Let's create something<br />extraordinary together.
              </h2>
              <p className="text-xs text-neutral-400 font-light">
                Book a consultation with our design experts.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4 sm:gap-6 text-xs text-neutral-300">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#c5a880]" />
                  <span>+91 94160 22107</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#c5a880]" />
                  <span>aakritiambala@gmail.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#c5a880]" />
                  <span>Manali House, Ambala, Haryana 134003</span>
                </div>
              </div>
            </div>

            {/* Right Mini Consultation Box */}
            <div className="lg:col-span-5 flex justify-start sm:justify-end">
              <div className="relative rounded-2xl overflow-hidden border border-white/10 w-full sm:w-80 h-36">
                <img
                  src="/bottom_consultation.jpg"
                  alt="Interior Consultation Studio"
                  className="w-full h-full object-cover brightness-75"
                />
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <Link
                    href="/onboarding"
                    className="flex items-center gap-2 bg-white text-[#0c0d0f] font-bold text-xs pl-5 pr-2 py-2 rounded-full hover:bg-neutral-200 transition-all shadow-xl group"
                  >
                    <span>Book Consultation</span>
                    <div className="w-6 h-6 rounded-full bg-[#0c0d0f] flex items-center justify-center text-white group-hover:rotate-45 transition-transform duration-300">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ========================================================= */}
        {/* 8. FOOTER                                                 */}
        {/* ========================================================= */}
        <footer className="pt-6 pb-2 text-[11px] text-neutral-500 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/[0.06]">
          <div className="flex items-center gap-3">
            <span className="font-display font-bold text-white tracking-[0.2em] text-xs">AAKRITI</span>
            <span>© 2026 Aakriti Architects. All Rights Reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
            <Link href="/admin" className="text-[#c5a880] hover:underline font-medium">Portal / Admin</Link>
          </div>
        </footer>

      </main>
    </div>
  );
}
