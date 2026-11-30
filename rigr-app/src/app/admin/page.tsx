"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  INITIAL_OWNERS,
  INITIAL_MACHINES,
  Owner,
  Machine,
  INITIAL_PARKING_LOCATIONS
} from "@/lib/mockStore";
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  FileText,
  Truck,
  Wrench,
  HardHat,
  Building2,
  Users,
  AlertTriangle,
  ArrowRight,
  ExternalLink,
  Lock,
  ChevronRight,
  Shield,
  Sparkles
} from "lucide-react";

export default function AdminPage() {
  const [activeQueue, setActiveQueue] = useState<"kyc" | "machines" | "tech" | "moderation" | "features">("features");
  const [owners, setOwners] = useState<Owner[]>(INITIAL_OWNERS);
  const [machines, setMachines] = useState<Machine[]>(INITIAL_MACHINES);

  // Success alert
  const [adminNotice, setAdminNotice] = useState<string>("");

  const triggerNotice = (msg: string) => {
    setAdminNotice(msg);
    setTimeout(() => setAdminNotice(""), 4000);
  };

  // KYC Approval
  const handleApproveKyc = (ownerId: string) => {
    setOwners(prev =>
      prev.map(o => o.id === ownerId ? { ...o, status: "approved" } : o)
    );
    triggerNotice(`Owner KYC Approved! Granted full live access to all 4 tabs.`);
  };

  const handleRejectKyc = (ownerId: string) => {
    setOwners(prev =>
      prev.map(o => o.id === ownerId ? { ...o, status: "rejected" } : o)
    );
    triggerNotice(`Owner marked rejected with re-upload requirement.`);
  };

  // Machine Listing Approval
  const handleApproveMachine = (machineId: string) => {
    setMachines(prev =>
      prev.map(m => m.id === machineId ? { ...m, status: "live" } : m)
    );
    triggerNotice(`Equipment marked Live! Technician & Operator buttons unlocked.`);
  };

  // Add Machine for an Owner (Admin capability required in spec)
  const handleAdminAddMachine = () => {
    const newM: Machine = {
      id: `mch_admin_${Date.now()}`,
      ownerId: "own_101",
      equipmentType: "Transit Mixer",
      makeModel: "Schwing Stetter AM 7 FHC",
      capacity: "7 CuM Drum",
      year: 2023,
      location: "Bhiwadi Industrial Yard",
      monthlyRate: 110000,
      isAvailable: true,
      status: "live",
      photos: [
        "https://images.unsplash.com/photo-1541888946425-d0fbb186f5f8?auto=format&fit=crop&w=800&q=80"
      ],
      proofOfOwnership: { rcDocumentUrl: "/docs/rc_schwing.pdf" },
      addedByAdmin: true,
    };
    setMachines([newM, ...machines]);
    triggerNotice(`New machine listed on behalf of owner! Instant live sync.`);
  };

  return (
    <div className="min-h-screen bg-[#0c0d0f] text-[#f3f4f6]">
      
      {/* Admin Header */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#0c0d0f]/95 border-b border-white/[0.08] px-6 lg:px-12 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-[#c5a880] flex items-center justify-center font-bold text-[#0c0d0f] text-xs">
            R
          </div>
          <span className="font-display text-base font-bold tracking-[0.25em] text-white">
            R I G R
          </span>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-300">
            ADMIN CONSOLE (SUPER ADMIN)
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/equipment"
            className="text-xs text-neutral-400 hover:text-white flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/5 hover:border-white/10"
          >
            <span>Exit to Owner View</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-10 space-y-8">
        
        {/* Notice Toast */}
        {adminNotice && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 p-4 rounded-2xl flex items-center gap-3 text-xs">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{adminNotice}</span>
          </div>
        )}

        {/* Console Overview & Queues Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#c5a880] font-semibold">
              Operations Control
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
              Multi-Queue Administrative Dashboard
            </h1>
            <p className="text-xs text-neutral-400 mt-1">
              Process pending KYC document reviews, equipment listings, dispatch requests, and moderation audit trails.
            </p>
          </div>

          <button
            onClick={handleAdminAddMachine}
            className="bg-white text-[#0c0d0f] font-bold text-xs px-4 py-2.5 rounded-full hover:bg-neutral-200 transition-all flex items-center gap-2 self-start sm:self-auto shadow-md"
          >
            <Truck className="w-3.5 h-3.5" />
            <span>Add Equipment for Owner</span>
          </button>
        </div>

        {/* Discrete Queues Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-white/[0.08] pb-3">
          <button
            onClick={() => setActiveQueue("features")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeQueue === "features"
                ? "bg-white text-[#0c0d0f]"
                : "text-neutral-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Sparkles className="w-4 h-4 text-[#c5a880]" />
            <span>22 Features Roadmap</span>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded-full font-mono">
              V1 Scope
            </span>
          </button>

          <button
            onClick={() => setActiveQueue("kyc")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeQueue === "kyc"
                ? "bg-white text-[#0c0d0f]"
                : "text-neutral-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Owner KYC Queue</span>
            <span className="text-[10px] bg-black/20 px-1.5 py-0.5 rounded-full font-mono">
              {owners.filter(o => o.status === "pending_review").length}
            </span>
          </button>

          <button
            onClick={() => setActiveQueue("machines")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeQueue === "machines"
                ? "bg-white text-[#0c0d0f]"
                : "text-neutral-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Truck className="w-4 h-4" />
            <span>Machine Listing Review</span>
            <span className="text-[10px] bg-black/20 px-1.5 py-0.5 rounded-full font-mono">
              {machines.filter(m => m.status === "pending_review").length}
            </span>
          </button>

          <button
            onClick={() => setActiveQueue("tech")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeQueue === "tech"
                ? "bg-white text-[#0c0d0f]"
                : "text-neutral-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Wrench className="w-4 h-4" />
            <span>Technician & Operator Queue</span>
            <span className="text-[10px] bg-black/20 px-1.5 py-0.5 rounded-full font-mono">1</span>
          </button>

          <button
            onClick={() => setActiveQueue("moderation")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeQueue === "moderation"
                ? "bg-white text-[#0c0d0f]"
                : "text-neutral-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>AI Moderation Audit Log</span>
          </button>
        </div>

        {/* QUEUE 0: 22 FEATURES ROADMAP & V1 BUILD SCOPE */}
        {activeQueue === "features" && (
          <div className="space-y-6">
            
            {/* Header info */}
            <div className="glass-panel p-6 rounded-3xl border border-white/[0.08] space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#c5a880] tracking-wider">
                    Specification Document Extract (24 Nov 2026)
                  </span>
                  <h3 className="text-lg font-bold text-white">RIGR Owner App: Complete Feature List (22 Features)</h3>
                </div>
                <span className="text-xs bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-neutral-300 self-start sm:self-auto font-mono">
                  From Claude Doc: RIGR Owner App Feature List
                </span>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                All 22 features captured for the vendor-side app, grouped by area. These represent the original wishes. The build decisions that narrowed them for version one are derived from the companion document <em>"RIGR Web App: Requirements and Open Questions"</em>.
              </p>

              {/* V1 Scope Highlights */}
              <div className="p-4 rounded-2xl bg-[#c5a880]/10 border border-[#c5a880]/20 text-xs text-neutral-200 space-y-1.5">
                <span className="font-bold text-[#c5a880] block">What Version One Covers:</span>
                <p className="text-[11px] leading-relaxed text-neutral-300">
                  The first build implements four tabs plus extras: <strong>Equipment</strong> (listing, status, technician and operator requests), <strong>Community</strong> (moderated, aliased), <strong>Orders</strong>, and <strong>Parking</strong>, with KYC registration, an admin panel, a logged-out teaser and a Hindi screen set.
                </p>
                <p className="text-[10px] text-neutral-400 pt-1">
                  Features not in version one include: 3 (maps), 4 to 6 (quotes and ROI), 7 to 11, 13 to 16, and 22.
                </p>
              </div>
            </div>

            {/* Categorized Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              
              {/* Category 1: Machines and Listings */}
              <div className="glass-panel p-5 rounded-3xl border border-white/[0.08] space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider text-[#c5a880]">
                    Machines and listings
                  </h4>
                  <span className="text-[10px] text-neutral-400">Features 1 - 3</span>
                </div>
                
                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">1. List machines</span>
                      <span className="text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-medium">In Version 1</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">Owners can add and list their machines on the app.</p>
                  </div>

                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">2. Machine status</span>
                      <span className="text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-medium">In Version 1</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">Owners can see the current status of each of their machines.</p>
                  </div>

                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">3. Google Maps integration</span>
                      <span className="text-[9px] bg-neutral-800 text-neutral-400 border border-white/10 px-2 py-0.5 rounded-full">Phase 2</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">Show machines, sites and service centres on a map.</p>
                  </div>
                </div>
              </div>

              {/* Category 2: Quotes and orders */}
              <div className="glass-panel p-5 rounded-3xl border border-white/[0.08] space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider text-[#c5a880]">
                    Quotes and orders
                  </h4>
                  <span className="text-[10px] text-neutral-400">Features 4 - 6</span>
                </div>
                
                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">4. Submit quotes</span>
                      <span className="text-[9px] bg-neutral-800 text-neutral-400 border border-white/10 px-2 py-0.5 rounded-full">Phase 2</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">Owners can submit quotes against requirements.</p>
                  </div>

                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">5. Quote history</span>
                      <span className="text-[9px] bg-neutral-800 text-neutral-400 border border-white/10 px-2 py-0.5 rounded-full">Phase 2</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">Owners can see the status of their previous quotes.</p>
                  </div>

                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">6. Order ROI</span>
                      <span className="text-[9px] bg-neutral-800 text-neutral-400 border border-white/10 px-2 py-0.5 rounded-full">Phase 2</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">Owners can see the return on investment from their last order.</p>
                  </div>
                </div>
              </div>

              {/* Category 3: Maintenance, parts and service */}
              <div className="glass-panel p-5 rounded-3xl border border-white/[0.08] space-y-3 md:col-span-2">
                <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider text-[#c5a880]">
                    Maintenance, parts and service
                  </h4>
                  <span className="text-[10px] text-neutral-400">Features 7 - 13</span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">7. Maintenance data</span>
                      <span className="text-[9px] bg-neutral-800 text-neutral-400 border border-white/10 px-2 py-0.5 rounded-full">Phase 2</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">Owners can view maintenance records and data for their machines.</p>
                  </div>

                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">8. Spare parts RFQ</span>
                      <span className="text-[9px] bg-neutral-800 text-neutral-400 border border-white/10 px-2 py-0.5 rounded-full">Phase 2</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">Owners can send out requests for quotation (RFQs) for spare parts.</p>
                  </div>

                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">9. Unused spares</span>
                      <span className="text-[9px] bg-neutral-800 text-neutral-400 border border-white/10 px-2 py-0.5 rounded-full">Phase 2</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">Owners can list their unused spare parts inventory so other owners can buy it.</p>
                  </div>

                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">10. Parts manual requests</span>
                      <span className="text-[9px] bg-neutral-800 text-neutral-400 border border-white/10 px-2 py-0.5 rounded-full">Phase 2</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">Owners can request a parts manual for their machine, and the RIGR team will find and provide it.</p>
                  </div>

                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">11. Service centres</span>
                      <span className="text-[9px] bg-neutral-800 text-neutral-400 border border-white/10 px-2 py-0.5 rounded-full">Phase 2</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">Owners can find and connect with nearby service centres.</p>
                  </div>

                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">12. Expert help</span>
                      <span className="text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-medium">In Version 1</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">Owners can get help from an experienced technician (Daily Ask an Expert thread &amp; Free Tech requests).</p>
                  </div>

                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] space-y-1 sm:col-span-2 lg:col-span-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">13. Shared transport</span>
                      <span className="text-[9px] bg-neutral-800 text-neutral-400 border border-white/10 px-2 py-0.5 rounded-full">Phase 2</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">Owners can find and book space on semi-empty transport trailers to move their machines at a lower cost.</p>
                  </div>
                </div>
              </div>

              {/* Category 4: Reminders and alerts */}
              <div className="glass-panel p-5 rounded-3xl border border-white/[0.08] space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider text-[#c5a880]">
                    Reminders and alerts
                  </h4>
                  <span className="text-[10px] text-neutral-400">Features 14 - 16</span>
                </div>
                
                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">14. Maintenance reminders</span>
                      <span className="text-[9px] bg-neutral-800 text-neutral-400 border border-white/10 px-2 py-0.5 rounded-full">Phase 2</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">Owners get reminders when their machines are due for service.</p>
                  </div>

                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">15. Paperwork &amp; insurance reminders</span>
                      <span className="text-[9px] bg-neutral-800 text-neutral-400 border border-white/10 px-2 py-0.5 rounded-full">Phase 2</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">Owners get reminders before machine documents and insurance policies are due for renewal.</p>
                  </div>

                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">16. Local operating alerts</span>
                      <span className="text-[9px] bg-neutral-800 text-neutral-400 border border-white/10 px-2 py-0.5 rounded-full">Phase 2</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">Owners get alerts about local conditions or restrictions that affect where and when machines can operate.</p>
                  </div>
                </div>
              </div>

              {/* Category 5: Community and trust */}
              <div className="glass-panel p-5 rounded-3xl border border-white/[0.08] space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider text-[#c5a880]">
                    Community and trust
                  </h4>
                  <span className="text-[10px] text-neutral-400">Features 17 - 21</span>
                </div>
                
                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">17. Community</span>
                      <span className="text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-medium">In Version 1</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">A space where owners can interact with each other.</p>
                  </div>

                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">18. Profanity filter</span>
                      <span className="text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-medium">In Version 1</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">Automatically filter abusive language in community posts and chats.</p>
                  </div>

                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">19. No mobile number sharing</span>
                      <span className="text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-medium">In Version 1</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">Block users from sharing phone numbers in chats and posts, so deals stay on the platform.</p>
                  </div>

                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">20. Auto-assigned display names</span>
                      <span className="text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-medium">In Version 1</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">Give users automatically assigned names, possibly chosen from a drop-down list, instead of their real names.</p>
                  </div>

                  <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">21. Business verification</span>
                      <span className="text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-medium">In Version 1</span>
                    </div>
                    <p className="text-[11px] text-neutral-400">Verify each owner's business before they can trade on the platform (PAN/GSTIN format &amp; document match).</p>
                  </div>
                </div>
              </div>

              {/* Category 6: Engagement */}
              <div className="glass-panel p-5 rounded-3xl border border-white/[0.08] space-y-3 md:col-span-2">
                <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider text-[#c5a880]">
                    Engagement
                  </h4>
                  <span className="text-[10px] text-neutral-400">Feature 22</span>
                </div>
                
                <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-white">22. Equipment lessons</span>
                    <span className="text-[9px] bg-neutral-800 text-neutral-400 border border-white/10 px-2 py-0.5 rounded-full">Phase 2</span>
                  </div>
                  <p className="text-[11px] text-neutral-400">Short lessons on equipment, with prizes to encourage owners to take part.</p>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* QUEUE 1: KYC APPROVALS */}
        {activeQueue === "kyc" && (
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white">Owner Document Verification</h3>
            
            <div className="grid grid-cols-1 gap-4">
              {owners.map((owner) => (
                <div
                  key={owner.id}
                  className="glass-panel p-6 rounded-3xl border border-white/[0.08] flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <h4 className="text-base font-bold text-white">{owner.businessName}</h4>
                      <span className="text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full bg-white/5 text-neutral-300">
                        Alias: {owner.alias}
                      </span>
                      <span
                        className={`text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full ${
                          owner.status === "approved"
                            ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                            : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                        }`}
                      >
                        {owner.status.replace("_", " ")}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-neutral-400 pt-1">
                      <div>
                        <span className="text-[10px] text-neutral-500 block">Mobile (WhatsApp Verified)</span>
                        <span className="font-mono text-white">+91 {owner.phone}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-neutral-500 block">PAN</span>
                        <span className="font-mono text-white">{owner.pan}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-neutral-500 block">GSTIN (Validated Match)</span>
                        <span className="font-mono text-white">{owner.gstin}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-neutral-500 block">Registered At</span>
                        <span>{new Date(owner.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>

                    {/* Document Proof Links */}
                    <div className="flex flex-wrap gap-2 pt-2 text-[11px]">
                      <span className="text-neutral-500">Proofs:</span>
                      <span className="text-[#c5a880] bg-white/5 px-2 py-0.5 rounded cursor-pointer hover:underline">
                        📄 PAN Card Copy
                      </span>
                      <span className="text-[#c5a880] bg-white/5 px-2 py-0.5 rounded cursor-pointer hover:underline">
                        📄 GST Certificate
                      </span>
                      <span className="text-[#c5a880] bg-white/5 px-2 py-0.5 rounded cursor-pointer hover:underline">
                        📄 Cancelled Cheque
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 shrink-0">
                    {owner.status !== "approved" ? (
                      <>
                        <button
                          onClick={() => handleRejectKyc(owner.id)}
                          className="px-4 py-2 rounded-xl text-xs font-semibold text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 transition-all"
                        >
                          Reject
                        </button>
                        <button
                          onClick={() => handleApproveKyc(owner.id)}
                          className="px-5 py-2 rounded-xl text-xs font-semibold text-[#0c0d0f] bg-white hover:bg-neutral-200 transition-all flex items-center gap-1.5 shadow-md"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Approve KYC</span>
                        </button>
                      </>
                    ) : (
                      <span className="text-xs text-emerald-400 font-medium flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Verified Partner Active</span>
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* QUEUE 2: MACHINE LISTINGS REVIEW */}
        {activeQueue === "machines" && (
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white">Equipment Listing Approval Queue</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {machines.map((machine) => (
                <div
                  key={machine.id}
                  className="glass-panel p-5 rounded-3xl border border-white/[0.08] space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-[#c5a880] tracking-wider">
                        {machine.equipmentType} · {machine.year}
                      </span>
                      <h4 className="text-base font-bold text-white">{machine.makeModel}</h4>
                      <span className="text-xs text-neutral-400">{machine.location}</span>
                    </div>

                    <span
                      className={`text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full ${
                        machine.status === "live"
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                          : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                      }`}
                    >
                      {machine.status.replace("_", " ")}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs bg-white/[0.02] p-2.5 rounded-xl text-neutral-300">
                    <div>
                      <span className="text-[10px] text-neutral-500 block">Monthly Rate</span>
                      <span className="font-semibold text-white">₹{machine.monthlyRate.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-neutral-500 block">Capacity Spec</span>
                      <span>{machine.capacity}</span>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between border-t border-white/[0.06]">
                    <span className="text-[11px] text-[#c5a880] hover:underline cursor-pointer">
                      Inspect RC & Proof Document
                    </span>

                    {machine.status !== "live" ? (
                      <button
                        onClick={() => handleApproveMachine(machine.id)}
                        className="bg-white text-[#0c0d0f] font-bold text-xs px-4 py-1.5 rounded-full hover:bg-neutral-200"
                      >
                        Approve & Publish Live
                      </button>
                    ) : (
                      <span className="text-[11px] text-emerald-400 flex items-center gap-1 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Live on Network
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* QUEUE 3: TECHNICIANS & OPERATORS */}
        {activeQueue === "tech" && (
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white">Active Service Dispatch Requests</h3>

            <div className="glass-panel p-5 rounded-3xl border border-white/[0.08] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold text-[#c5a880] tracking-wider">
                  Technician Request #TECH-4410
                </span>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full">
                  Urgency: Today (SLA 48h)
                </span>
              </div>

              <h4 className="text-sm font-bold text-white">
                Hydraulic Pressure Loss on ACE 25X Pick & Carry (Panipat Yard)
              </h4>
              <p className="text-xs text-neutral-400">
                Main cylinder seal leaking under load test. Requires pressure testing gauge and replacement Viton seals.
              </p>

              <div className="pt-3 flex items-center justify-between border-t border-white/[0.06]">
                <div className="text-xs text-neutral-300">
                  <span className="text-neutral-500">Assigned Tech:</span> <strong>RIGR Tech Lead (Sunil Kumar)</strong>
                </div>
                <button
                  onClick={() => triggerNotice("Technician Sunil Kumar dispatched with mobile tool van.")}
                  className="bg-white text-[#0c0d0f] font-bold text-xs px-4 py-1.5 rounded-full hover:bg-neutral-200"
                >
                  Confirm Dispatch & Alert Owner
                </button>
              </div>
            </div>
          </div>
        )}

        {/* QUEUE 4: MODERATION AUDIT LOG */}
        {activeQueue === "moderation" && (
          <div className="glass-panel p-6 rounded-3xl border border-white/[0.08] space-y-4">
            <div>
              <h3 className="text-sm font-bold text-white">Automated Community AI Filter Records</h3>
              <p className="text-xs text-neutral-400">
                Log of real-time intercepted messages preventing off-platform transactions and rate collusion.
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-300 flex items-center justify-between">
                <div>
                  <span className="font-semibold block">[BLOCKED] Phone Number Pattern Detected</span>
                  <span className="text-neutral-400 font-mono text-[11px]">"Call me for excavator hire on 9812-34-XXXX"</span>
                </div>
                <span className="text-[10px] text-neutral-500 font-mono">15 mins ago · Auto-rejected</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-300 flex items-center justify-between">
                <div>
                  <span className="font-semibold block">[BLOCKED] Rate Negotiation Attempt</span>
                  <span className="text-neutral-400 font-mono text-[11px]">"What is final per month rate diesel extra?"</span>
                </div>
                <span className="text-[10px] text-neutral-500 font-mono">1 hour ago · Sender warned</span>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
