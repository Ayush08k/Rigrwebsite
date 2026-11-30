"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";
import { ContactModal } from "@/components/landing/ContactModal";
import { INITIAL_MACHINES, Machine } from "@/lib/mockStore";
import { formatINR } from "@/lib/utils";
import {
  ArrowRight,
  ChevronRight,
  ChevronLeft,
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
  Award,
  Truck,
  CheckCircle2,
  Sparkles,
  SlidersHorizontal
} from "lucide-react";

export default function HomePage() {
  const [activeProjectTab, setActiveProjectTab] = useState("all");
  const [contactModalOpen, setContactModalOpen] = useState(false);

  // Machinery selection state for Consultation
  const [machinesList, setMachinesList] = useState<Machine[]>(INITIAL_MACHINES);
  const [selectedMachinesForConsult, setSelectedMachinesForConsult] = useState<Machine[]>([]);
  const [filterType, setFilterType] = useState<string>("All");
  const [visibleCount, setVisibleCount] = useState<number>(5);

  // Slider scroll ref for horizontal slide
  const sliderRef = React.useRef<HTMLDivElement>(null);

  const slideLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -320, behavior: "smooth" });
    }
  };

  const slideRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 320, behavior: "smooth" });
    }
  };

  // Handler: Request Consultant for a single machine
  const handleRequestConsultantForMachine = (machine: Machine) => {
    if (!selectedMachinesForConsult.some(m => m.id === machine.id)) {
      setSelectedMachinesForConsult([...selectedMachinesForConsult, machine]);
    }
    setContactModalOpen(true);
  };

  // Handler: Remove machine from modal
  const handleRemoveSelectedMachine = (machineId: string) => {
    setSelectedMachinesForConsult(prev => prev.filter(m => m.id !== machineId));
  };

  // Handler: "Add More" clicked inside modal -> closes modal and scrolls smoothly to #machines
  const handleAddMoreFromModal = () => {
    setContactModalOpen(false);
    const element = document.getElementById("machines");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Filtered list
  const filteredMachines = filterType === "All"
    ? machinesList
    : machinesList.filter(m => m.equipmentType === filterType);

  // Machines displayed on screen limited by visibleCount (initially 5)
  const displayedMachines = filteredMachines.slice(0, visibleCount);
  const hasMoreMachines = visibleCount < filteredMachines.length;

  return (
    <div className="min-h-screen bg-[#0c0d0f] text-[#f3f4f6] font-sans selection:bg-[#c5a880]/30 selection:text-white pb-12 relative overflow-x-hidden">
      {/* Top Ambient Edge Blur Gradient */}
      <div className="fixed top-0 left-0 right-0 h-16 sm:h-20 bg-gradient-to-b from-[#0c0d0f]/90 via-[#0c0d0f]/50 to-transparent backdrop-blur-md pointer-events-none z-30" />

      {/* Bottom Ambient Edge Blur Gradient */}
      <div className="fixed bottom-0 left-0 right-0 h-16 sm:h-20 bg-gradient-to-t from-[#0c0d0f]/95 via-[#0c0d0f]/60 to-transparent backdrop-blur-md pointer-events-none z-30" />

      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 pt-16 sm:pt-20">
        
        {/* ========================================================= */}
        {/* 1. HERO SECTION (Desktop preserved, mobile center-aligned & animated) */}
        {/* ========================================================= */}
        <section className="relative rounded-[1.8rem] sm:rounded-[2.2rem] overflow-hidden border border-white/[0.08] bg-[#14161a] shadow-2xl">
          {/* Background Hero Image */}
          <div className="relative h-[560px] sm:h-[520px] md:h-[540px] lg:h-[580px] w-full">
            <img
              src="/hero_section_image.png"
              alt="RIGR Architecture & Interiors Luxury Villa"
              className="w-full h-full object-cover object-center brightness-[0.72] contrast-[1.05]"
            />
            {/* Subtle Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d0f] via-black/45 to-black/30 md:to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-transparent to-black/75 md:to-black/50" />

            {/* Giant Architectural Watermark: R I G R */}
            <div className="absolute top-5 sm:top-8 md:top-14 left-0 right-0 text-center pointer-events-none select-none z-10 px-4 animate-fade-slide">
              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[7.5rem] font-black tracking-[0.2em] sm:tracking-[0.25em] text-white/90 uppercase font-display leading-none drop-shadow-md">
                R I G R
              </h1>
              <p className="text-[9px] sm:text-[10px] md:text-xs tracking-[0.3em] sm:tracking-[0.38em] uppercase text-[#d4af37] font-semibold mt-1 sm:mt-2">
                I N T E R I O R S &nbsp;&amp;&nbsp; A R C H I T E C T U R E
              </p>
            </div>

            {/* Narrative Box - Centered on mobile with smooth animated slide-up, Left-aligned on Desktop/Tablet */}
            <div className="absolute top-24 sm:top-auto sm:bottom-8 left-4 right-4 sm:right-auto sm:left-8 md:left-12 max-w-sm mx-auto sm:mx-0 text-center sm:text-left z-20 space-y-1.5 sm:space-y-2 animate-fade-slide-delay-1">
              <h2 className="text-2xl sm:text-2xl md:text-3xl font-semibold text-white tracking-tight leading-snug">
                Designing spaces.<br />
                Elevating lives.
              </h2>
              <p className="text-xs sm:text-xs text-neutral-300 font-light leading-relaxed">
                Architecture that inspires. Interiors that reflect you.
              </p>
              <div className="pt-1 text-[9px] sm:text-[10px] text-neutral-400 font-mono tracking-widest uppercase">
                SINCE 2000
              </div>
            </div>

            {/* Action Buttons & Contact CTA - Centered on both Mobile and Desktop */}
            <div className="absolute bottom-20 sm:bottom-10 left-0 right-0 z-20 flex items-center justify-center px-4 animate-fade-slide-delay-2 pointer-events-none">
              <div className="flex items-center gap-2 pointer-events-auto">
                <button
                  type="button"
                  onClick={() => setContactModalOpen(true)}
                  className="flex items-center justify-center bg-white text-[#0c0d0f] text-xs sm:text-sm font-bold px-7 sm:px-9 py-2.5 sm:py-3.5 rounded-full hover:bg-neutral-200 transition-all shadow-2xl group animate-glow-pill cursor-pointer"
                >
                  <span>Contact Now</span>
                </button>
              </div>
            </div>

            {/* 3 Metric Cards - Horizontal Glass Strip on Mobile, Stacked on Desktop with increased size strictly on desktop */}
            <div className="absolute bottom-4 sm:bottom-8 left-4 right-4 sm:left-auto sm:right-8 md:right-10 flex sm:flex-col justify-center sm:justify-end gap-1.5 sm:gap-2.5 lg:gap-3 z-20 text-center sm:text-right animate-fade-slide-delay-3">
              <div className="glass-panel-subtle flex-1 sm:flex-initial px-2.5 sm:px-4 lg:px-6 py-1.5 sm:py-3 lg:py-3.5 rounded-xl sm:rounded-2xl border border-white/10 shadow-lg min-w-0 sm:min-w-[140px] lg:min-w-[170px]">
                <div className="text-sm sm:text-lg md:text-2xl lg:text-3xl font-black text-white leading-none">25+</div>
                <div className="text-[7.5px] sm:text-[9px] lg:text-[10px] text-neutral-300 font-medium uppercase tracking-wider mt-0.5 sm:mt-1">Years Experience</div>
              </div>

              <div className="glass-panel-subtle flex-1 sm:flex-initial px-2.5 sm:px-4 lg:px-6 py-1.5 sm:py-3 lg:py-3.5 rounded-xl sm:rounded-2xl border border-white/10 shadow-lg min-w-0 sm:min-w-[140px] lg:min-w-[170px]">
                <div className="text-sm sm:text-lg md:text-2xl lg:text-3xl font-black text-white leading-none">250+</div>
                <div className="text-[7.5px] sm:text-[9px] lg:text-[10px] text-neutral-300 font-medium uppercase tracking-wider mt-0.5 sm:mt-1">Projects Done</div>
              </div>

              <div className="glass-panel-subtle flex-1 sm:flex-initial px-2.5 sm:px-4 lg:px-6 py-1.5 sm:py-3 lg:py-3.5 rounded-xl sm:rounded-2xl border border-white/10 shadow-lg min-w-0 sm:min-w-[140px] lg:min-w-[170px]">
                <div className="text-xs sm:text-base md:text-lg lg:text-xl font-bold text-white leading-none">Ambala</div>
                <div className="text-[7.5px] sm:text-[9px] lg:text-[10px] text-neutral-300 font-medium uppercase tracking-wider mt-0.5 sm:mt-1">Haryana, India</div>
              </div>
            </div>

          </div>
        </section>

        {/* ========================================================= */}
        {/* 2. ABOUT RIGR SECTION (Desktop unchanged, stacks on mobile) */}
        {/* ========================================================= */}
        <section id="about" className="rounded-[1.8rem] sm:rounded-[2.2rem] overflow-hidden border border-white/[0.08] bg-[#111316] p-5 sm:p-8 lg:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#c5a880] font-semibold block">
                ABOUT RIGR
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
                Inspired by purpose.<br />
                Driven by detail.
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-light">
                RIGR ARCHITECTS is a premier architecture and interior design studio based in Ambala, creating timeless spaces since 2000. We believe in thoughtful design that blends functionality, aesthetics, and craftsmanship—tailored to the way you live, work, and dream.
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
        {/* 3. MACHINES AND LISTINGS (Added by Owners/Vendors/Partners) */}
        {/* ========================================================= */}
        <section id="machines" className="rounded-[1.8rem] sm:rounded-[2.2rem] overflow-hidden border border-white/[0.08] bg-[#111316] p-5 sm:p-8 lg:p-10 shadow-2xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#c5a880] font-semibold block">
                PARTNER &amp; VENDOR FLEET
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                Machines and listings
              </h2>
              <p className="text-xs text-neutral-400 mt-1 max-w-xl">
                Commercial heavy machinery and fleet units registered by verified owners and partners across India.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5 self-start md:self-auto">
              {["All", "Excavator", "Backhoe Loader", "Hydraulic Crane", "Motor Grader"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilterType(cat)}
                  className={`text-xs px-3.5 py-1.5 rounded-full border transition-all ${
                    filterType === cat
                      ? "bg-white text-[#0c0d0f] font-semibold border-white"
                      : "border-white/10 text-neutral-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Machinery Carousel with Left & Right Side Slider Navigation Buttons */}
          <div className="relative group/slider">
            {/* Left Side Floating Slide Button */}
            <button
              type="button"
              onClick={slideLeft}
              className="absolute -left-2 sm:-left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#121418]/90 hover:bg-white text-white hover:text-black border border-white/20 shadow-2xl flex items-center justify-center transition-all opacity-80 hover:opacity-100 hover:scale-110 active:scale-95"
              aria-label="Slide previous machines"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Right Side Floating Slide Button */}
            <button
              type="button"
              onClick={slideRight}
              className="absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#121418]/90 hover:bg-white text-white hover:text-black border border-white/20 shadow-2xl flex items-center justify-center transition-all opacity-80 hover:opacity-100 hover:scale-110 active:scale-95"
              aria-label="Slide next machines"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Machinery Cards in a Single Horizontal Sliding Line */}
            <div
              ref={sliderRef}
              className="flex items-stretch gap-4 overflow-x-auto px-1 sm:px-2 pb-3 pt-1 scroll-smooth no-scrollbar snap-x snap-mandatory"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {displayedMachines.map((machine) => {
                const isAlreadySelected = selectedMachinesForConsult.some(m => m.id === machine.id);

                return (
                  <div
                    key={machine.id}
                    className="w-[280px] sm:w-[300px] shrink-0 snap-start glass-panel card-hover-lift rounded-3xl overflow-hidden border border-white/[0.08] hover:border-[#c5a880]/40 transition-all flex flex-col justify-between bg-[#14171d]"
                  >
                    <div>
                      {/* Machine Photo */}
                      <div className="relative h-44 w-full overflow-hidden bg-neutral-900">
                        <img
                          src={machine.photos[0]}
                          alt={machine.makeModel}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-95"
                        />
                        <div className="absolute top-2.5 left-2.5">
                          <span className="text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-md text-[#c5a880] border border-white/10">
                            {machine.equipmentType}
                          </span>
                        </div>
                        <div className="absolute top-2.5 right-2.5">
                          <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full ${
                            machine.isAvailable ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-neutral-800 text-neutral-400"
                          }`}>
                            {machine.isAvailable ? "Available" : "Rented"}
                          </span>
                        </div>
                      </div>

                      {/* Details */}
                      <div className="p-4 space-y-2.5">
                        <div className="flex items-start justify-between gap-1">
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-white leading-snug truncate max-w-[190px]">
                              {machine.makeModel}
                            </h4>
                            <span className="text-[10px] text-neutral-400 flex items-center gap-1 mt-0.5">
                              <MapPin className="w-3 h-3 text-neutral-500" />
                              {machine.location}
                            </span>
                          </div>
                          <span className="text-[10px] bg-white/5 border border-white/5 px-1.5 py-0.5 rounded text-neutral-300 font-mono">
                            {machine.year}
                          </span>
                        </div>

                        <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04] flex items-center justify-between text-xs">
                          <span className="text-[10px] text-neutral-500 uppercase">Monthly Base</span>
                          <span className="font-bold text-white">{formatINR(machine.monthlyRate)}</span>
                        </div>

                        <div className="text-[10px] text-neutral-400 truncate">
                          <strong>Spec:</strong> {machine.capacity}
                        </div>
                      </div>
                    </div>

                    {/* Request Consultant Action Button */}
                    <div className="p-4 pt-0">
                      <button
                        type="button"
                        onClick={() => handleRequestConsultantForMachine(machine)}
                        className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-full text-xs font-semibold bg-white text-[#0c0d0f] hover:bg-neutral-200 transition-all shadow-md group"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#8d7554]" />
                        <span>Request Consultant</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Show More Button at the end (Only visible if not all machines are already displayed) */}
          {hasMoreMachines && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 5)}
                className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-xs px-6 py-2.5 rounded-full transition-all flex items-center gap-2 hover:border-[#c5a880]/40 shadow-lg"
              >
                <span>Show More Machines</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Bottom Prompt Bar */}
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-neutral-400">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#c5a880]" />
              <span>Are you an equipment owner? Add and list your commercial machinery through the Vendor/Admin portal.</span>
            </div>
            <Link
              href="/auth"
              className="text-[#c5a880] hover:underline font-semibold flex items-center gap-1 shrink-0"
            >
              <span>List Fleet in Portal</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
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
                  alt="Modern Luxury Residence by RIGR Architects"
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
                      RIGR Architects transformed our vision into a stunning reality. Their attention to detail, creativity, and professionalism made the entire journey seamless and memorable.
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
                  <span>contact@rigr.in</span>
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
                  <button
                    type="button"
                    onClick={() => setContactModalOpen(true)}
                    className="flex items-center gap-2 bg-white text-[#0c0d0f] font-bold text-xs pl-5 pr-2 py-2 rounded-full hover:bg-neutral-200 transition-all shadow-xl group"
                  >
                    <span>Book Consultation</span>
                    <div className="w-6 h-6 rounded-full bg-[#0c0d0f] flex items-center justify-center text-white group-hover:rotate-45 transition-transform duration-300">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </button>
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
            <span className="font-display font-bold text-white tracking-[0.2em] text-xs">R I G R</span>
            <span>© 2026 RIGR Architects &amp; Interiors. All Rights Reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
            <Link href="/admin" className="text-[#c5a880] hover:underline font-medium">Portal / Admin</Link>
          </div>
        </footer>

      </main>

      {/* Interactive Contact Modal with Machinery Details & Remove / Add More */}
      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        selectedMachines={selectedMachinesForConsult}
        onRemoveMachine={handleRemoveSelectedMachine}
        onAddMoreMachines={handleAddMoreFromModal}
      />
    </div>
  );
}
