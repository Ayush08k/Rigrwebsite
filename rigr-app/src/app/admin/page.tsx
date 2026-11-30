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
  Sparkles,
  Plus,
  Play,
  RotateCcw,
  MapPin,
  Calendar,
  DollarSign,
  Info,
  Layers,
  Settings,
  HelpCircle,
  Clock,
  PhoneCall,
  Search,
  Filter,
  Check,
  X
} from "lucide-react";

export default function AdminPage() {
  // Navigation tabs: 'operations' (real dashboard) | 'features' (the 22 interactive features) | 'kyc' | 'machines' | 'inquiries' | 'moderation'
  const [activeTab, setActiveTab] = useState<"operations" | "features" | "kyc" | "machines" | "inquiries" | "moderation">("operations");

  const [owners, setOwners] = useState<Owner[]>(INITIAL_OWNERS);
  const [machines, setMachines] = useState<Machine[]>(INITIAL_MACHINES);

  // Modal State for adding new machine / vehicle
  const [isAddMachineOpen, setIsAddMachineOpen] = useState(false);
  const [newEquipmentType, setNewEquipmentType] = useState("Excavator");
  const [newMakeModel, setNewMakeModel] = useState("");
  const [newCapacity, setNewCapacity] = useState("");
  const [newLocation, setNewLocation] = useState("");
  const [newMonthlyRate, setNewMonthlyRate] = useState("180000");
  const [newYear, setNewYear] = useState("2023");

  // Interactive feature modal / drawer
  const [selectedFeature, setSelectedFeature] = useState<{
    id: number;
    title: string;
    category: string;
    description: string;
    status: "v1" | "phase2";
    actionType: string;
    actionLabel: string;
  } | null>(null);

  // Inquiries / Consultant Requests State
  const [inquiries, setInquiries] = useState([
    {
      id: "inq_1",
      name: "Rajesh Kumar",
      phone: "+91 98765 43210",
      email: "rajesh@infratech.in",
      company: "InfraTech Construction Pvt Ltd",
      location: "Gurugram, Haryana",
      machine: "Tata Hitachi EX 200 LC (20-Ton Excavator)",
      date: "Today, 02:40 PM",
      status: "pending"
    },
    {
      id: "inq_2",
      name: "Vikram Malhotra",
      phone: "+91 98111 22334",
      email: "vikram@malhotrabuilders.com",
      company: "Malhotra Heavy Civil Works",
      location: "Manesar Highway Project",
      machine: "Schwing Stetter AM 7 FHC (Transit Mixer)",
      date: "Yesterday, 05:15 PM",
      status: "contacted"
    }
  ]);

  // Alert notice toast
  const [adminNotice, setAdminNotice] = useState<string>("");
  const triggerNotice = (msg: string) => {
    setAdminNotice(msg);
    setTimeout(() => setAdminNotice(""), 4000);
  };

  // Add Machine Handler
  const handleCreateMachine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMakeModel || !newLocation) {
      triggerNotice("Please fill in the equipment make & model and location.");
      return;
    }

    const created: Machine = {
      id: `mch_${Date.now()}`,
      ownerId: "own_101",
      equipmentType: newEquipmentType,
      makeModel: newMakeModel,
      capacity: newCapacity || "Standard Commercial Duty",
      year: parseInt(newYear) || 2023,
      location: newLocation,
      monthlyRate: parseInt(newMonthlyRate) || 150000,
      isAvailable: true,
      status: "live",
      photos: [
        "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=800&q=80"
      ],
      proofOfOwnership: { rcDocumentUrl: "/docs/rc_generated.pdf" },
      addedByAdmin: true
    };

    setMachines([created, ...machines]);
    setIsAddMachineOpen(false);
    setNewMakeModel("");
    setNewCapacity("");
    setNewLocation("");
    triggerNotice(`Successfully listed ${created.makeModel} into Live Fleet!`);
  };

  // Toggle machine availability
  const toggleMachineAvailability = (machineId: string) => {
    setMachines(prev =>
      prev.map(m => (m.id === machineId ? { ...m, isAvailable: !m.isAvailable } : m))
    );
    triggerNotice("Machine operating status updated!");
  };

  // Delete machine
  const handleDeleteMachine = (machineId: string) => {
    setMachines(prev => prev.filter(m => m.id !== machineId));
    triggerNotice("Equipment listing removed.");
  };

  // KYC Approval
  const handleApproveKyc = (ownerId: string) => {
    setOwners(prev =>
      prev.map(o => (o.id === ownerId ? { ...o, status: "approved" } : o))
    );
    triggerNotice("Vendor Business KYC Approved! Access granted.");
  };

  const handleRejectKyc = (ownerId: string) => {
    setOwners(prev =>
      prev.map(o => (o.id === ownerId ? { ...o, status: "rejected" } : o))
    );
    triggerNotice("Owner registration marked as rejected.");
  };

  // 22 Features Data with Interactive Actions
  const FEATURES_LIST = [
    // 1. Machines and listings
    {
      id: 1,
      category: "Machines and listings",
      title: "1. List machines",
      description: "Owners can add and list their commercial vehicles and machines directly to the platform.",
      status: "v1" as const,
      actionType: "open_add_machine",
      actionLabel: "Launch Vehicle Listing Modal"
    },
    {
      id: 2,
      category: "Machines and listings",
      title: "2. Machine status",
      description: "Owners can see real-time operating status (Live, In-Transit, Maintenance, Booked).",
      status: "v1" as const,
      actionType: "goto_fleet",
      actionLabel: "Manage Live Fleet Status"
    },
    {
      id: 3,
      category: "Machines and listings",
      title: "3. Google Maps integration",
      description: "Show machines, operating yards, work sites, and service centres on an interactive map.",
      status: "phase2" as const,
      actionType: "show_map_preview",
      actionLabel: "Launch Map Yard Preview"
    },

    // 2. Quotes and orders
    {
      id: 4,
      category: "Quotes and orders",
      title: "4. Submit quotes",
      description: "Owners can submit competitive quotes against enterprise hire requirements.",
      status: "phase2" as const,
      actionType: "open_quote_demo",
      actionLabel: "Test Quote Submission Engine"
    },
    {
      id: 5,
      category: "Quotes and orders",
      title: "5. Quote history",
      description: "Owners can inspect status of previous submissions and win/loss analytics.",
      status: "phase2" as const,
      actionType: "view_quote_history",
      actionLabel: "Inspect Quote Pipeline"
    },
    {
      id: 6,
      category: "Quotes and orders",
      title: "6. Order ROI",
      description: "Calculate return on investment, net billing, fuel expense, and operator costs.",
      status: "phase2" as const,
      actionType: "calculate_roi",
      actionLabel: "Open ROI Calculator"
    },

    // 3. Maintenance, parts and service
    {
      id: 7,
      category: "Maintenance, parts and service",
      title: "7. Maintenance data",
      description: "Owners can view maintenance records, log engine hours, and schedule grease services.",
      status: "phase2" as const,
      actionType: "maintenance_records",
      actionLabel: "View Maintenance Logs"
    },
    {
      id: 8,
      category: "Maintenance, parts and service",
      title: "8. Spare parts RFQ",
      description: "Owners can broadcast requests for quotation (RFQs) for fast-wearing spare parts.",
      status: "phase2" as const,
      actionType: "parts_rfq",
      actionLabel: "Draft Spare Parts RFQ"
    },
    {
      id: 9,
      category: "Maintenance, parts and service",
      title: "9. Unused spares",
      description: "Owners can list surplus or unused spare parts inventory for other fleet owners.",
      status: "phase2" as const,
      actionType: "unused_spares",
      actionLabel: "Browse Surplus Inventory"
    },
    {
      id: 10,
      category: "Maintenance, parts and service",
      title: "10. Parts manual requests",
      description: "Owners can request OEM parts manuals; RIGR support procures and provides them.",
      status: "phase2" as const,
      actionType: "request_manual",
      actionLabel: "Request OEM Parts Manual"
    },
    {
      id: 11,
      category: "Maintenance, parts and service",
      title: "11. Service centres",
      description: "Find certified heavy equipment mechanics and authorized service centres nearby.",
      status: "phase2" as const,
      actionType: "service_centres",
      actionLabel: "Locate Service Centres"
    },
    {
      id: 12,
      category: "Maintenance, parts and service",
      title: "12. Expert help",
      description: "Get real-time troubleshooting from master hydraulic and diesel mechanics.",
      status: "v1" as const,
      actionType: "goto_tech_queue",
      actionLabel: "Open Expert Tech Dispatch"
    },
    {
      id: 13,
      category: "Maintenance, parts and service",
      title: "13. Shared transport",
      description: "Find and book space on low-bed transport trailers to move machines at lower cost.",
      status: "phase2" as const,
      actionType: "shared_transport",
      actionLabel: "Book Shared Transport Trailer"
    },

    // 4. Reminders and alerts
    {
      id: 14,
      category: "Reminders and alerts",
      title: "14. Maintenance reminders",
      description: "Automated engine hour reminders when hydraulic fluids and filters are due for change.",
      status: "phase2" as const,
      actionType: "test_alert",
      actionLabel: "Trigger Service Alert Test"
    },
    {
      id: 15,
      category: "Reminders and alerts",
      title: "15. Paperwork & insurance reminders",
      description: "Notifications 30/15 days before fitness certificate, road tax, and policy expire.",
      status: "phase2" as const,
      actionType: "test_doc_alert",
      actionLabel: "Simulate Insurance Alert"
    },
    {
      id: 16,
      category: "Reminders and alerts",
      title: "16. Local operating alerts",
      description: "Geo-alerts on GRAP bans, monsoon road limits, or regional transport restrictions.",
      status: "phase2" as const,
      actionType: "operating_alerts",
      actionLabel: "Broadcast Local Alert"
    },

    // 5. Community and trust
    {
      id: 17,
      category: "Community and trust",
      title: "17. Community",
      description: "Peer forum where construction equipment owners exchange operational insights.",
      status: "v1" as const,
      actionType: "open_community_hub",
      actionLabel: "Enter Owner Community Feed"
    },
    {
      id: 18,
      category: "Community and trust",
      title: "18. Profanity filter",
      description: "Natural language filter blocking abusive words, threats, and spam across all chats.",
      status: "v1" as const,
      actionType: "goto_moderation",
      actionLabel: "View Moderation Logs"
    },
    {
      id: 19,
      category: "Community and trust",
      title: "19. No mobile number sharing",
      description: "Smart regex engine intercepting phone numbers to protect platform integrity.",
      status: "v1" as const,
      actionType: "goto_moderation",
      actionLabel: "Check Intercept Rules"
    },
    {
      id: 20,
      category: "Community and trust",
      title: "20. Auto-assigned display names",
      description: "Generates private pseudonym aliases (e.g. HaryanaFleet_88) to protect identity.",
      status: "v1" as const,
      actionType: "open_alias_generator",
      actionLabel: "Test Alias Assignment"
    },
    {
      id: 21,
      category: "Community and trust",
      title: "21. Business verification",
      description: "Verify GSTIN, PAN, and Aadhaar documents before equipment trading goes live.",
      status: "v1" as const,
      actionType: "goto_kyc",
      actionLabel: "Open KYC Verification Queue"
    },

    // 6. Engagement
    {
      id: 22,
      category: "Engagement",
      title: "22. Equipment lessons",
      description: "Interactive bite-sized maintenance micro-lessons with reward incentives.",
      status: "phase2" as const,
      actionType: "open_lesson_sample",
      actionLabel: "Preview Equipment Lesson"
    }
  ];

  // Execute interactive feature actions
  const handleFeatureAction = (feature: typeof FEATURES_LIST[0]) => {
    switch (feature.actionType) {
      case "open_add_machine":
        setIsAddMachineOpen(true);
        triggerNotice("Vehicle Registration Modal Opened!");
        break;
      case "goto_fleet":
        setActiveTab("machines");
        triggerNotice("Navigated to Fleet Management!");
        break;
      case "goto_kyc":
        setActiveTab("kyc");
        triggerNotice("Navigated to Business KYC Queue!");
        break;
      case "goto_moderation":
        setActiveTab("moderation");
        triggerNotice("Navigated to AI Moderation & Filter Logs!");
        break;
      case "open_community_hub":
        window.location.href = "/dashboard/community";
        break;
      default:
        setSelectedFeature(feature);
        break;
    }
  };

  return (
    <div className="min-h-screen bg-[#0c0d0f] text-[#f3f4f6]">
      {/* Top Admin Nav */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#0c0d0f]/95 border-b border-white/[0.08] px-6 lg:px-12 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#c5a880] flex items-center justify-center font-bold text-[#0c0d0f] text-xs">
              R
            </div>
            <span className="font-display text-base font-bold tracking-[0.25em] text-white">
              R I G R
            </span>
          </Link>
          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-semibold">
            ADMIN &amp; FLEET CONSOLE
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAddMachineOpen(true)}
            className="bg-white text-[#0c0d0f] font-bold text-xs px-3.5 py-1.5 rounded-full hover:bg-neutral-200 transition-all flex items-center gap-1.5 shadow-md"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>List Vehicle</span>
          </button>
          <Link
            href="/"
            className="text-xs text-neutral-400 hover:text-white flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/5 hover:border-white/10"
          >
            <span>Exit to Site</span>
            <ExternalLink className="w-3 h-3" />
          </Link>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-10 space-y-6">
        
        {/* Notice Toast */}
        {adminNotice && (
          <div className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 p-4 rounded-2xl flex items-center gap-3 text-xs shadow-lg animate-fade-slide">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span className="font-medium">{adminNotice}</span>
          </div>
        )}

        {/* Console Header Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-panel p-6 rounded-3xl border border-white/[0.08]">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#c5a880]">
                Vendor &amp; Fleet Operations
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Equipment Operations &amp; Control Center
            </h1>
            <p className="text-xs text-neutral-400 max-w-2xl">
              Register vehicles, manage live equipment availability, inspect customer consultation inquiries, and execute the 22 owner platform features.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAddMachineOpen(true)}
              className="bg-gradient-to-r from-[#c5a880] to-[#b09268] text-[#0c0d0f] font-bold text-xs px-5 py-2.5 rounded-full hover:brightness-110 transition-all flex items-center gap-2 shadow-lg"
            >
              <Truck className="w-4 h-4" />
              <span>Register New Vehicle</span>
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center gap-2 border-b border-white/[0.08] pb-3">
          <button
            onClick={() => setActiveTab("operations")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "operations"
                ? "bg-white text-[#0c0d0f] shadow-md"
                : "text-neutral-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Dashboard Overview</span>
          </button>

          <button
            onClick={() => setActiveTab("machines")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "machines"
                ? "bg-white text-[#0c0d0f] shadow-md"
                : "text-neutral-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Truck className="w-4 h-4" />
            <span>Fleet &amp; Machines ({machines.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("inquiries")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "inquiries"
                ? "bg-white text-[#0c0d0f] shadow-md"
                : "text-neutral-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <PhoneCall className="w-4 h-4" />
            <span>Consultant Requests ({inquiries.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("features")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "features"
                ? "bg-white text-[#0c0d0f] shadow-md"
                : "text-neutral-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Sparkles className="w-4 h-4 text-[#c5a880]" />
            <span>22 Interactive Features</span>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded-full font-mono">
              Executable
            </span>
          </button>

          <button
            onClick={() => setActiveTab("kyc")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "kyc"
                ? "bg-white text-[#0c0d0f] shadow-md"
                : "text-neutral-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>KYC Verification ({owners.filter(o => o.status === "pending_review").length})</span>
          </button>

          <button
            onClick={() => setActiveTab("moderation")}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === "moderation"
                ? "bg-white text-[#0c0d0f] shadow-md"
                : "text-neutral-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>AI Moderation</span>
          </button>
        </div>

        {/* ========================================================================= */}
        {/* TAB 1: OPERATIONS / OVERVIEW DASHBOARD                                   */}
        {/* ========================================================================= */}
        {activeTab === "operations" && (
          <div className="space-y-6">
            {/* Quick Actions Panel */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div
                onClick={() => setIsAddMachineOpen(true)}
                className="glass-panel p-5 rounded-3xl border border-white/[0.08] hover:border-[#c5a880]/50 transition-all cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#c5a880]/10 flex items-center justify-center text-[#c5a880] mb-3 group-hover:bg-[#c5a880] group-hover:text-black transition-all">
                  <Plus className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-white mb-1">List New Machinery</h3>
                <p className="text-xs text-neutral-400">
                  Register heavy machinery, cranes, transit mixers, or commercial haulers into the live directory.
                </p>
              </div>

              <div
                onClick={() => setActiveTab("inquiries")}
                className="glass-panel p-5 rounded-3xl border border-white/[0.08] hover:border-[#c5a880]/50 transition-all cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white mb-3 group-hover:bg-white group-hover:text-black transition-all">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-white mb-1">Consultation Inquiries</h3>
                <p className="text-xs text-neutral-400">
                  Review incoming requests submitted from machine cards with user contact details and equipment specs.
                </p>
              </div>

              <div
                onClick={() => setActiveTab("features")}
                className="glass-panel p-5 rounded-3xl border border-white/[0.08] hover:border-[#c5a880]/50 transition-all cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#c5a880] mb-3 group-hover:bg-[#c5a880] group-hover:text-black transition-all">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-white mb-1">Interactive 22 Features</h3>
                <p className="text-xs text-neutral-400">
                  Directly trigger and test any of the 22 owner features with working modals and workflows.
                </p>
              </div>
            </div>

            {/* Live Fleet Preview */}
            <div className="glass-panel p-6 rounded-3xl border border-white/[0.08] space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-white">Live Fleet Status</h3>
                  <p className="text-xs text-neutral-400">Equipment listed on the public Machines directory.</p>
                </div>
                <button
                  onClick={() => setActiveTab("machines")}
                  className="text-xs text-[#c5a880] hover:underline flex items-center gap-1 font-semibold"
                >
                  <span>View All Fleet</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-white/[0.08] text-neutral-400">
                    <tr>
                      <th className="py-2.5 px-3">Equipment</th>
                      <th className="py-2.5 px-3">Category</th>
                      <th className="py-2.5 px-3">Yard Location</th>
                      <th className="py-2.5 px-3">Rate / Month</th>
                      <th className="py-2.5 px-3">Status</th>
                      <th className="py-2.5 px-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.04]">
                    {machines.slice(0, 5).map((machine) => (
                      <tr key={machine.id} className="hover:bg-white/[0.02]">
                        <td className="py-3 px-3 font-semibold text-white">
                          {machine.makeModel}
                        </td>
                        <td className="py-3 px-3 text-neutral-300">{machine.equipmentType}</td>
                        <td className="py-3 px-3 text-neutral-400">{machine.location}</td>
                        <td className="py-3 px-3 text-neutral-200">
                          ₹{machine.monthlyRate ? machine.monthlyRate.toLocaleString("en-IN") : "Contact"}
                        </td>
                        <td className="py-3 px-3">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-medium border ${
                              machine.isAvailable
                                ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                                : "bg-amber-500/10 border-amber-500/20 text-amber-300"
                            }`}
                          >
                            {machine.isAvailable ? "Available" : "Rented / Active"}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <button
                            onClick={() => toggleMachineAvailability(machine.id)}
                            className="text-xs text-neutral-400 hover:text-white px-2.5 py-1 rounded-lg bg-white/5 border border-white/10"
                          >
                            Toggle Status
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: INTERACTIVE 22 FEATURES (NOT PLAIN TEXT)                           */}
        {/* ========================================================================= */}
        {activeTab === "features" && (
          <div className="space-y-6">
            <div className="glass-panel p-6 rounded-3xl border border-white/[0.08] space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#c5a880] tracking-wider">
                    Interactive Feature Console
                  </span>
                  <h3 className="text-xl font-bold text-white">All 22 RIGR Owner &amp; Vendor Features</h3>
                </div>
                <span className="text-xs bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 px-3 py-1.5 rounded-full font-medium">
                  Click Any Feature Card to Execute
                </span>
              </div>
              <p className="text-xs text-neutral-400">
                Each card below represents a real capability of the platform. Click on any card or its action button to launch the corresponding workflow, modal, or queue.
              </p>
            </div>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {FEATURES_LIST.map((feature) => (
                <div
                  key={feature.id}
                  onClick={() => handleFeatureAction(feature)}
                  className="glass-panel p-5 rounded-2xl border border-white/[0.08] hover:border-[#c5a880]/60 transition-all cursor-pointer group flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-mono text-[#c5a880] font-semibold">
                        {feature.category}
                      </span>
                      <span
                        className={`text-[9px] px-2 py-0.5 rounded-full font-semibold border ${
                          feature.status === "v1"
                            ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
                            : "bg-blue-500/10 text-blue-300 border-blue-500/30"
                        }`}
                      >
                        {feature.status === "v1" ? "Active (V1)" : "Interactive Preview"}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-white group-hover:text-[#c5a880] transition-colors">
                      {feature.title}
                    </h4>

                    <p className="text-xs text-neutral-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-3 border-t border-white/[0.06] flex items-center justify-between">
                    <span className="text-xs font-semibold text-white group-hover:text-[#c5a880] transition-colors flex items-center gap-1.5">
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{feature.actionLabel}</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-neutral-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: FLEET & MACHINES MANAGEMENT                                       */}
        {/* ========================================================================= */}
        {activeTab === "machines" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white">Registered Machinery &amp; Vehicles</h3>
                <p className="text-xs text-neutral-400">Total {machines.length} units listed in live catalog.</p>
              </div>
              <button
                onClick={() => setIsAddMachineOpen(true)}
                className="bg-white text-[#0c0d0f] font-bold text-xs px-4 py-2 rounded-full hover:bg-neutral-200 transition-all flex items-center gap-1.5 shadow-md"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Machine</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {machines.map((machine) => (
                <div key={machine.id} className="glass-panel p-5 rounded-2xl border border-white/[0.08] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-[#c5a880] uppercase tracking-wider">
                      {machine.equipmentType}
                    </span>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-medium border ${
                        machine.isAvailable
                          ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/20"
                          : "bg-amber-500/10 text-amber-300 border-amber-500/20"
                      }`}
                    >
                      {machine.isAvailable ? "Available" : "Rented / Unavailable"}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-white">{machine.makeModel}</h4>

                  <div className="space-y-1.5 text-xs text-neutral-400">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                      <span>{machine.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Layers className="w-3.5 h-3.5 text-neutral-500" />
                      <span>Capacity: {machine.capacity}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-3.5 h-3.5 text-neutral-500" />
                      <span>Rate: ₹{machine.monthlyRate ? machine.monthlyRate.toLocaleString("en-IN") : "Inquire"}/mo</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                    <button
                      onClick={() => toggleMachineAvailability(machine.id)}
                      className="text-xs px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white font-medium transition-all"
                    >
                      {machine.isAvailable ? "Mark Rented" : "Mark Available"}
                    </button>
                    <button
                      onClick={() => handleDeleteMachine(machine.id)}
                      className="text-xs px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 font-medium transition-all"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: CONSULTANT INQUIRIES                                               */}
        {/* ========================================================================= */}
        {activeTab === "inquiries" && (
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-bold text-white">Consultant Requests &amp; Leads</h3>
              <p className="text-xs text-neutral-400">
                Inquiries captured via the "Request Consultant" button with machine details pre-attached.
              </p>
            </div>

            <div className="space-y-3">
              {inquiries.map((inq) => (
                <div key={inq.id} className="glass-panel p-5 rounded-2xl border border-white/[0.08] space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-[#c5a880]/15 flex items-center justify-center text-[#c5a880] font-bold text-xs">
                        {inq.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">{inq.name}</h4>
                        <span className="text-xs text-neutral-400">{inq.company} • {inq.location}</span>
                      </div>
                    </div>
                    <span className="text-[10px] text-neutral-400 font-mono">{inq.date}</span>
                  </div>

                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.04] text-xs space-y-1">
                    <div className="text-neutral-400">Attached Machinery:</div>
                    <div className="font-semibold text-emerald-300 flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5" />
                      <span>{inq.machine}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs pt-1">
                    <div className="flex items-center gap-4 text-neutral-300">
                      <span>Phone: <strong className="text-white">{inq.phone}</strong></span>
                      <span>Email: <strong className="text-white">{inq.email}</strong></span>
                    </div>
                    <button
                      onClick={() => triggerNotice(`Contacted ${inq.name}! Status updated.`)}
                      className="px-3.5 py-1.5 rounded-full bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition-all"
                    >
                      Mark Contacted
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 5: KYC APPROVAL QUEUE                                                */}
        {/* ========================================================================= */}
        {activeTab === "kyc" && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">Owner Document &amp; Business KYC Queue</h3>
            <div className="grid grid-cols-1 gap-4">
              {owners.map((owner) => (
                <div key={owner.id} className="glass-panel p-6 rounded-3xl border border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <h4 className="text-base font-bold text-white">{owner.businessName}</h4>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-neutral-300">
                        {owner.alias}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-400">
                      Owner Contact: {owner.phone} • Status: {owner.status.toUpperCase()}
                    </p>
                    <div className="text-xs text-neutral-300 flex items-center gap-3">
                      <span>GSTIN: <strong className="font-mono text-white">{owner.gstin || "Pending"}</strong></span>
                      <span>PAN: <strong className="font-mono text-white">{owner.pan || "Pending"}</strong></span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {owner.status === "pending_review" ? (
                      <>
                        <button
                          onClick={() => handleApproveKyc(owner.id)}
                          className="px-4 py-2 rounded-full bg-emerald-500 text-black font-bold text-xs hover:bg-emerald-400 transition-all flex items-center gap-1.5"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Approve KYC</span>
                        </button>
                        <button
                          onClick={() => handleRejectKyc(owner.id)}
                          className="px-4 py-2 rounded-full bg-rose-500/20 text-rose-300 font-semibold text-xs hover:bg-rose-500/30 transition-all flex items-center gap-1.5"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Reject</span>
                        </button>
                      </>
                    ) : (
                      <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Verified Partner</span>
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 6: AI MODERATION                                                     */}
        {/* ========================================================================= */}
        {activeTab === "moderation" && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">AI Content Moderation &amp; Policy Intercepts</h3>
            <div className="glass-panel p-6 rounded-3xl border border-white/[0.08] space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-2">
                  <span className="font-bold text-white block">Feature 18: Profanity Filter</span>
                  <p className="text-neutral-400">
                    Status: <span className="text-emerald-400 font-semibold">Active Engine</span>. Abusive text, profanity, and offensive slang are automatically flagged and masked across forums.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-2">
                  <span className="font-bold text-white block">Feature 19: Mobile Number Shield</span>
                  <p className="text-neutral-400">
                    Status: <span className="text-emerald-400 font-semibold">Enforced</span>. Strict 10-digit phone patterns are masked with [PHONE HIDDEN BY SYSTEM] to maintain platform transaction escrow.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs">
                <span className="font-semibold text-white">Recent Intercept Log:</span>
                <div className="mt-2 text-neutral-400 font-mono text-[11px] space-y-1">
                  <div>[14:12:08] Intercepted user phone string in Community Chat: +91 98******10 → Masked</div>
                  <div>[11:05:43] Business verification check on GSTIN 07AAACT1234F1Z5 → Valid Format</div>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* ========================================================================= */}
      {/* MODAL: REGISTER NEW VEHICLE / MACHINE (FEATURE 1)                         */}
      {/* ========================================================================= */}
      {isAddMachineOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#121418] border border-white/15 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl relative">
            <button
              onClick={() => setIsAddMachineOpen(false)}
              className="absolute top-5 right-5 text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-[#c5a880] tracking-wider">
                Feature 1: List Machines
              </span>
              <h3 className="text-xl font-bold text-white">Register Commercial Vehicle / Machine</h3>
              <p className="text-xs text-neutral-400">
                Add equipment to the live public directory under "Machines and listings".
              </p>
            </div>

            <form onSubmit={handleCreateMachine} className="space-y-4 text-xs">
              <div>
                <label className="text-neutral-300 font-medium block mb-1">Equipment Category</label>
                <select
                  value={newEquipmentType}
                  onChange={(e) => setNewEquipmentType(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#c5a880]"
                >
                  <option value="Excavator" className="bg-[#121418]">Excavator (20-Ton to 35-Ton)</option>
                  <option value="Transit Mixer" className="bg-[#121418]">Transit Mixer (6-8 CuM)</option>
                  <option value="Mobile Crane" className="bg-[#121418]">Mobile Crane (40-Ton to 100-Ton)</option>
                  <option value="Backhoe Loader" className="bg-[#121418]">Backhoe Loader (JCB 3DX / Cat)</option>
                  <option value="Motor Grader" className="bg-[#121418]">Motor Grader (Cat / Komatsu)</option>
                  <option value="Tipper Truck" className="bg-[#121418]">Tipper / Dumper Commercial Truck</option>
                </select>
              </div>

              <div>
                <label className="text-neutral-300 font-medium block mb-1">Make &amp; Model *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tata Hitachi EX 200 LC or JCB 3DX Super"
                  value={newMakeModel}
                  onChange={(e) => setNewMakeModel(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-neutral-300 font-medium block mb-1">Operating Capacity</label>
                  <input
                    type="text"
                    placeholder="e.g. 20-Ton or 7 CuM"
                    value={newCapacity}
                    onChange={(e) => setNewCapacity(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                  />
                </div>
                <div>
                  <label className="text-neutral-300 font-medium block mb-1">Manufacturing Year</label>
                  <input
                    type="number"
                    value={newYear}
                    onChange={(e) => setNewYear(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-neutral-300 font-medium block mb-1">Operating Yard Location *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Gurugram Yard"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                  />
                </div>
                <div>
                  <label className="text-neutral-300 font-medium block mb-1">Monthly Rate (₹)</label>
                  <input
                    type="number"
                    value={newMonthlyRate}
                    onChange={(e) => setNewMonthlyRate(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-white text-black font-bold text-xs py-3 rounded-full hover:bg-neutral-200 transition-all flex items-center justify-center gap-2 shadow-lg pt-3 mt-4"
              >
                <Plus className="w-4 h-4" />
                <span>Confirm &amp; List Machinery Live</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: INTERACTIVE FEATURE PREVIEW & EXECUTION MODAL                     */}
      {/* ========================================================================= */}
      {selectedFeature && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#121418] border border-white/15 rounded-3xl max-w-md w-full p-6 sm:p-7 space-y-4 shadow-2xl relative">
            <button
              onClick={() => setSelectedFeature(null)}
              className="absolute top-5 right-5 text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-[#c5a880] tracking-wider">
                {selectedFeature.category}
              </span>
              <h3 className="text-lg font-bold text-white">{selectedFeature.title}</h3>
            </div>

            <p className="text-xs text-neutral-300 leading-relaxed">
              {selectedFeature.description}
            </p>

            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] text-xs space-y-2">
              <span className="text-[11px] font-semibold text-white block">Feature Workflow Action:</span>
              <p className="text-[11px] text-neutral-400">
                Triggering this feature connects to the simulated vendor sub-system for "{selectedFeature.title}".
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => {
                  triggerNotice(`Executed action: ${selectedFeature.actionLabel}!`);
                  setSelectedFeature(null);
                }}
                className="flex-1 bg-white text-black font-bold text-xs py-2.5 rounded-full hover:bg-neutral-200 transition-all"
              >
                Execute {selectedFeature.actionLabel}
              </button>
              <button
                onClick={() => setSelectedFeature(null)}
                className="px-4 py-2.5 rounded-full border border-white/10 text-neutral-400 hover:text-white text-xs font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
