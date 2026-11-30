"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  INITIAL_OWNERS,
  INITIAL_MACHINES,
  Owner,
  Machine,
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
  ChevronLeft,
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
  X,
  Send,
  Download,
  BookOpen,
  Package,
  FileQuestion,
  MessageSquare,
  Award,
  TrendingUp,
  Tag
} from "lucide-react";

export default function AdminPage() {
  // Navigation tabs: 'operations' | 'features' | 'machines' | 'inquiries' | 'kyc'
  const [activeTab, setActiveTab] = useState<"operations" | "features" | "machines" | "inquiries" | "kyc">("features");

  // Filter inside the features section
  const [selectedFeatureTab, setSelectedFeatureTab] = useState<string>("all");

  // Scroll ref for horizontal jump navigation
  const jumpBarRef = React.useRef<HTMLDivElement>(null);

  const scrollJumpBarLeft = () => {
    if (jumpBarRef.current) {
      jumpBarRef.current.scrollBy({ left: -260, behavior: "smooth" });
    }
  };

  const scrollJumpBarRight = () => {
    if (jumpBarRef.current) {
      jumpBarRef.current.scrollBy({ left: 260, behavior: "smooth" });
    }
  };

  const [owners, setOwners] = useState<Owner[]>(INITIAL_OWNERS);
  const [machines, setMachines] = useState<Machine[]>(INITIAL_MACHINES);

  // Status Confirmation Modal State
  const [statusConfirmMachine, setStatusConfirmMachine] = useState<Machine | null>(null);

  // Modal State for adding new machine / vehicle (Feature 1)
  const [isAddMachineOpen, setIsAddMachineOpen] = useState(false);
  const [newEquipmentType, setNewEquipmentType] = useState("Excavator");
  const [newMakeModel, setNewMakeModel] = useState("");
  const [newCapacity, setNewCapacity] = useState("");
  const [newLocation, setNewLocation] = useState("");
  const [newMonthlyRate, setNewMonthlyRate] = useState("180000");
  const [newYear, setNewYear] = useState("2023");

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

  // Quotes data (Feature 4 & 5)
  const [quotes, setQuotes] = useState([
    {
      id: "QT-902",
      client: "L&T Expressway Package 4",
      site: "Delhi-Mumbai Corridor, Sohna",
      equipmentRequired: "Tata Hitachi 20-Ton Excavator (2 Units)",
      quotedRate: "₹1,85,000 / mo per unit",
      duration: "6 Months Guaranteed",
      submittedDate: "28 Nov 2026",
      status: "Under Client Review",
      statusCode: "pending"
    },
    {
      id: "QT-889",
      client: "Afcons Infrastructure",
      site: "Urban Metro Pillar Works, Rewari",
      equipmentRequired: "ACE 40-Ton Mobile Crane",
      quotedRate: "₹2,40,000 / mo",
      duration: "3 Months",
      submittedDate: "24 Nov 2026",
      status: "Won & Approved",
      statusCode: "approved"
    },
    {
      id: "QT-871",
      client: "NCC Urban Projects",
      site: "Industrial Hub Sec-18, Bhiwadi",
      equipmentRequired: "Schwing Stetter 7 CuM Transit Mixer",
      quotedRate: "₹1,20,000 / mo",
      duration: "4 Months",
      submittedDate: "19 Nov 2026",
      status: "Closed / Completed",
      statusCode: "completed"
    }
  ]);

  // Submit quote form state (Feature 4)
  const [isSubmitQuoteModal, setIsSubmitQuoteModal] = useState(false);
  const [quoteClient, setQuoteClient] = useState("");
  const [quoteEquipment, setQuoteEquipment] = useState("");
  const [quoteRate, setQuoteRate] = useState("");
  const [quoteSite, setQuoteSite] = useState("");

  // Maintenance Data (Feature 7)
  const [maintenanceRecords, setMaintenanceRecords] = useState([
    {
      id: "maint_1",
      machine: "Tata Hitachi EX 200 LC",
      hours: "4,250 hrs",
      lastService: "15 Nov 2026",
      type: "Hydraulic Fluid & Filter Overhaul",
      technician: "Ramesh Sharma (Cert. Level 3)",
      cost: "₹38,500",
      healthStatus: "Excellent"
    },
    {
      id: "maint_2",
      machine: "Schwing Stetter AM 7 FHC",
      hours: "2,890 hrs",
      lastService: "02 Nov 2026",
      type: "Drum Roller Bearing Greasing & Seal Check",
      technician: "RIGR Mobile Care Unit 2",
      cost: "₹14,200",
      healthStatus: "Optimal"
    },
    {
      id: "maint_3",
      machine: "JCB 3DX Super Backhoe",
      hours: "6,100 hrs",
      lastService: "22 Oct 2026",
      type: "Transmission Oil Replacement & Boom Bushing",
      technician: "Gurugram Central Yard Workshop",
      cost: "₹22,800",
      healthStatus: "Attention Soon"
    }
  ]);

  // Spare Parts RFQ (Feature 8)
  const [spareRfqs, setSpareRfqs] = useState([
    {
      id: "RFQ-401",
      partName: "Hydraulic Main Pump Assembly (HPV-02)",
      compatibleMachine: "Tata Hitachi EX 200 Series",
      quantity: "1 Unit",
      deliveryYard: "Bhiwadi Industrial Estate",
      urgency: "Immediate (Breakdown)",
      bidsReceived: 3,
      status: "Active - Bids Open"
    },
    {
      id: "RFQ-398",
      partName: "Transit Mixer Drum Water Pump & Hose Set",
      compatibleMachine: "Schwing Stetter 6-8 CuM",
      quantity: "2 Sets",
      deliveryYard: "Manesar Hub",
      urgency: "Normal (3 Days)",
      bidsReceived: 5,
      status: "PO Issued"
    }
  ]);
  const [isRfqModalOpen, setIsRfqModalOpen] = useState(false);
  const [rfqPartName, setRfqPartName] = useState("");
  const [rfqMachine, setRfqMachine] = useState("");
  const [rfqQuantity, setRfqQuantity] = useState("1 Unit");

  // Unused Spares Inventory (Feature 9)
  const [unusedSpares, setUnusedSpares] = useState([
    {
      id: "spr_1",
      title: "Genuine Komatsu PC210 Final Drive Sprockets",
      condition: "Brand New In Crate",
      listedBy: "Apex Earthmovers (Verified Owner)",
      location: "Faridabad Yard",
      originalPrice: "₹45,000",
      askingPrice: "₹31,000",
      discount: "31% OFF"
    },
    {
      id: "spr_2",
      title: "JCB 3DX Bucket Teeth (Pack of 8 with Pins)",
      condition: "Unused Surplus Stock",
      listedBy: "Kalyan Infra Fleet",
      location: "Gurugram Sec-37",
      originalPrice: "₹12,800",
      askingPrice: "₹8,500",
      discount: "34% OFF"
    },
    {
      id: "spr_3",
      title: "Danfoss Hydraulic Proportional Valve Block",
      condition: "Surplus OEM Reserve",
      listedBy: "Haryana Heavy Haul",
      location: "Ambala Hub",
      originalPrice: "₹78,000",
      askingPrice: "₹52,000",
      discount: "33% OFF"
    }
  ]);

  // Parts Manual Requests (Feature 10)
  const [manualRequests, setManualRequests] = useState([
    {
      id: "MAN-108",
      machineModel: "Kobelco SK 210 Generation 10",
      manualType: "Complete Hydraulic & Electric Schematic Manual",
      owner: "Modern Infratech",
      status: "PDF Sourced & Delivered",
      downloadUrl: "#"
    },
    {
      id: "MAN-112",
      machineModel: "Volvo EC 210 D Prime",
      manualType: "Engine Overhaul & Fuel Injector Torque Specs",
      owner: "Star Fleet Logistics",
      status: "Searching OEM Library",
      downloadUrl: ""
    }
  ]);
  const [reqMachineModel, setReqMachineModel] = useState("");

  // Service Centres (Feature 11)
  const serviceCentres = [
    {
      id: "sc_1",
      name: "RIGR Certified Heavy Workshop - North Hub",
      location: "NH-48 Kherki Daula, Gurugram",
      specialization: "Excavator Hydraulics & Final Drives",
      rating: "4.9 ★ (120+ Fleet Reviews)",
      contact: "+91 98111 00223",
      distance: "4.2 km from your hub"
    },
    {
      id: "sc_2",
      name: "NCR Hydraulic Doctor & Mobile Fleet Rig",
      location: "Manesar Industrial Sector 8",
      specialization: "On-Site Hose Crimping & Mobile Crane Rigging",
      rating: "4.8 ★ (85 Fleet Reviews)",
      contact: "+91 98222 33441",
      distance: "8.5 km from your hub"
    },
    {
      id: "sc_3",
      name: "Ambala Heavy Machinery Works",
      location: "GT Road Transport Nagar, Ambala",
      specialization: "Engine Rebuilds, Transit Mixer Gearboxes",
      rating: "4.9 ★ (190+ Fleet Reviews)",
      contact: "+91 98789 12345",
      distance: "Ambala Regional Hub"
    }
  ];

  // Expert Help (Feature 12)
  const [expertThreads, setExpertThreads] = useState([
    {
      id: "exp_1",
      expertName: "Gurpreet Singh (22 Yrs OEM Master Mechanic)",
      topic: "Sudden Boom Drop & Pressure Loss in 20-Ton Excavator",
      question: "Our machine is losing hydraulic pressure under load above 180 bar. Main relief valve or spool leak?",
      response: "Inspect the secondary port relief valve on boom circuit first. If o-ring backup ring is extruded, oil bypasses directly to tank.",
      time: "25 mins ago",
      resolved: true
    },
    {
      id: "exp_2",
      expertName: "Anand Verma (Electrical & CAN-Bus Specialist)",
      topic: "ECM Error Code E-45 on Tata Hitachi Wheel Loader",
      question: "Machine goes into limp mode after 20 minutes of continuous operation.",
      response: "Check turbocharger boost sensor wiring harness near exhaust manifold. Heat degrades the shielding causing sensor glitch.",
      time: "2 hours ago",
      resolved: true
    }
  ]);
  const [expertQuestion, setExpertQuestion] = useState("");

  // Shared Transport (Feature 13)
  const [transportTrailers, setTransportTrailers] = useState([
    {
      id: "tr_1",
      route: "Gurugram (Haryana) → Jaipur (Rajasthan)",
      trailerType: "Triple Axle Low-Bed Semi-Trailer (40-Ton Capacity)",
      emptyDeckSpace: "12 Meters Available (Enough for 20-Ton Excavator or 2 Backhoes)",
      departureTime: "Tomorrow, 06:00 AM",
      transporter: "Shekhawat Heavy Carriers",
      discountedRate: "₹38,000 (45% Savings vs Full Charter)",
      seatsLeft: "Space Available"
    },
    {
      id: "tr_2",
      route: "Manesar (Haryana) → Chandigarh / Mohali",
      trailerType: "Hydraulic Multi-Axle Puller",
      emptyDeckSpace: "8 Meters Available (Backhoe Loader / Roller space)",
      departureTime: "Dec 02, 09:00 PM",
      transporter: "Punjab Roadlines Logistics",
      discountedRate: "₹24,500 (40% Savings)",
      seatsLeft: "Space Available"
    }
  ]);

  // Community Feed (Feature 17)
  const [communityPosts, setCommunityPosts] = useState([
    {
      id: "cp_1",
      authorAlias: "Haryana_Fleet_88",
      location: "Gurugram",
      title: "GRAP Stage-IV operating advisory for NCR sites",
      content: "Ensure all diesel generators on your site have dual-fuel retrofit kits installed. Flying squad inspections are active across Dwarka Expressway.",
      likes: 24,
      comments: 9,
      time: "1 hour ago"
    },
    {
      id: "cp_2",
      authorAlias: "Punjab_Crane_Master",
      location: "Ludhiana",
      title: "Genuine hydraulic oil vendor recommendation?",
      content: "Anyone using Servo 68 vs Shell Tellus S2 for high-temperature summer works in stone crushers? Looking for real operating hours report.",
      likes: 18,
      comments: 14,
      time: "3 hours ago"
    }
  ]);
  const [newCommunityPost, setNewCommunityPost] = useState("");

  // Equipment Lessons (Feature 22)
  const equipmentLessons = [
    {
      id: "les_1",
      title: "Daily Walk-Around: Hydraulic Hose Inspection & Swivel Joint Health",
      duration: "4 mins read",
      reward: "₹500 RIGR Spare Credit",
      level: "Essential for All Operators",
      tags: ["Hydraulics", "Preventive Maintenance"]
    },
    {
      id: "les_2",
      title: "Turbocharger Cooldown Protocols: Preventing Shaft Seizure",
      duration: "3 mins read",
      reward: "₹500 RIGR Spare Credit",
      level: "Intermediate Fleet Management",
      tags: ["Diesel Engines", "Fuel Efficiency"]
    },
    {
      id: "les_3",
      title: "Tire Pressure & Ballast Optimization in Backhoe Loaders",
      duration: "5 mins read",
      reward: "₹500 RIGR Spare Credit",
      level: "Fuel Saving Guide",
      tags: ["Tires", "Operating Cost"]
    }
  ];

  // Success alert
  const [adminNotice, setAdminNotice] = useState<string>("");
  const triggerNotice = (msg: string) => {
    setAdminNotice(msg);
    setTimeout(() => setAdminNotice(""), 4000);
  };

  // Add Machine Handler (Feature 1)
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

  // Trigger confirmation modal for machine availability toggle
  const requestToggleMachineAvailability = (machine: Machine) => {
    setStatusConfirmMachine(machine);
  };

  // Confirm and apply status change
  const confirmToggleStatus = () => {
    if (!statusConfirmMachine) return;
    const targetId = statusConfirmMachine.id;
    const newStatus = !statusConfirmMachine.isAvailable;

    setMachines(prev =>
      prev.map(m => (m.id === targetId ? { ...m, isAvailable: newStatus } : m))
    );
    setStatusConfirmMachine(null);
    triggerNotice(
      `Machine "${statusConfirmMachine.makeModel}" status changed to ${
        newStatus ? "Available for Deployment" : "Booked / Rented"
      }!`
    );
  };

  // Legacy fallback toggle if needed
  const toggleMachineAvailability = (machineId: string) => {
    const target = machines.find(m => m.id === machineId);
    if (target) {
      requestToggleMachineAvailability(target);
    }
  };

  // Submit quote handler (Feature 4)
  const handleCreateQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quoteClient || !quoteEquipment) return;
    const newQ = {
      id: `QT-${Math.floor(Math.random() * 900 + 100)}`,
      client: quoteClient,
      site: quoteSite || "Industrial Project Site",
      equipmentRequired: quoteEquipment,
      quotedRate: quoteRate || "₹1,75,000 / mo",
      duration: "3-6 Months",
      submittedDate: "Just now",
      status: "Submitted to Client",
      statusCode: "pending"
    };
    setQuotes([newQ, ...quotes]);
    setIsSubmitQuoteModal(false);
    setQuoteClient("");
    setQuoteEquipment("");
    setQuoteRate("");
    setQuoteSite("");
    triggerNotice(`Quote ${newQ.id} submitted successfully!`);
  };

  // Submit RFQ handler (Feature 8)
  const handleCreateRfq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rfqPartName) return;
    const newR = {
      id: `RFQ-${Math.floor(Math.random() * 900 + 100)}`,
      partName: rfqPartName,
      compatibleMachine: rfqMachine || "Heavy Commercial Unit",
      quantity: rfqQuantity,
      deliveryYard: "Primary Operating Yard",
      urgency: "Immediate",
      bidsReceived: 0,
      status: "Active - Bids Open"
    };
    setSpareRfqs([newR, ...spareRfqs]);
    setIsRfqModalOpen(false);
    setRfqPartName("");
    setRfqMachine("");
    triggerNotice(`RFQ ${newR.id} broadcasted to all certified vendors!`);
  };

  // Post in community (Feature 17)
  const handlePostCommunity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommunityPost.trim()) return;
    const newP = {
      id: `cp_${Date.now()}`,
      authorAlias: "Verified_Fleet_Owner",
      location: "NCR Region",
      title: "Owner Discussion Note",
      content: newCommunityPost,
      likes: 1,
      comments: 0,
      time: "Just now"
    };
    setCommunityPosts([newP, ...communityPosts]);
    setNewCommunityPost("");
    triggerNotice("Community insight posted successfully!");
  };

  // Request manual handler (Feature 10)
  const handleRequestManual = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqMachineModel) return;
    const newM = {
      id: `MAN-${Math.floor(Math.random() * 900 + 100)}`,
      machineModel: reqMachineModel,
      manualType: "OEM Operations & Parts Breakdown Manual",
      owner: "Fleet Admin",
      status: "Searching OEM Library",
      downloadUrl: ""
    };
    setManualRequests([newM, ...manualRequests]);
    setReqMachineModel("");
    triggerNotice("Manual request submitted to RIGR Technical Desk!");
  };

  // Submit expert question (Feature 12)
  const handleAskExpert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expertQuestion.trim()) return;
    const newT = {
      id: `exp_${Date.now()}`,
      expertName: "Senior Diagnostic Engineer (RIGR Desk)",
      topic: "Technical Troubleshooting Inquiry",
      question: expertQuestion,
      response: "Inquiry assigned to master hydraulic specialist. Diagnostic review in progress.",
      time: "Just now",
      resolved: false
    };
    setExpertThreads([newT, ...expertThreads]);
    setExpertQuestion("");
    triggerNotice("Question dispatched to Master Technical Team!");
  };

  return (
    <div className="min-h-screen bg-[#0c0d0f] text-[#f3f4f6]">
      {/* Top Admin Nav */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#0c0d0f]/95 border-b border-white/[0.08] px-4 sm:px-6 lg:px-12 py-2.5 sm:py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <Link href="/" className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-[#c5a880] flex items-center justify-center font-bold text-[#0c0d0f] text-xs">
              R
            </div>
            <span className="font-display text-sm sm:text-base font-bold tracking-[0.2em] sm:tracking-[0.25em] text-white">
              R I G R
            </span>
          </Link>
          <span className="text-[9px] sm:text-[11px] font-mono px-2 sm:px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-semibold truncate">
            ADMIN CONSOLE
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <button
            onClick={() => setIsAddMachineOpen(true)}
            className="bg-white text-[#0c0d0f] font-bold text-[11px] sm:text-xs px-2.5 sm:px-3.5 py-1.5 rounded-full hover:bg-neutral-200 transition-all flex items-center gap-1 shadow-md"
          >
            <Plus className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
            <span className="hidden xs:inline sm:inline">List Vehicle</span>
            <span className="inline xs:hidden sm:hidden">Add</span>
          </button>
          <Link
            href="/"
            className="text-[11px] sm:text-xs text-neutral-400 hover:text-white flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg border border-white/5 hover:border-white/10"
          >
            <span className="hidden sm:inline">Exit to Site</span>
            <span className="inline sm:hidden">Exit</span>
            <ExternalLink className="w-3 h-3" />
          </Link>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto p-3 sm:p-6 lg:p-10 space-y-4 sm:space-y-6">
        
        {/* Notice Toast */}
        {adminNotice && (
          <div className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 p-3 sm:p-4 rounded-2xl flex items-center gap-2.5 sm:gap-3 text-xs shadow-lg animate-fade-slide">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span className="font-medium text-[11px] sm:text-xs">{adminNotice}</span>
          </div>
        )}

        {/* Console Header Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 glass-panel p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-white/[0.08]">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-widest text-[#c5a880]">
                Vendor &amp; Fleet Operations
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight">
              Equipment Operations &amp; Control Center
            </h1>
            <p className="text-[11px] sm:text-xs text-neutral-400 max-w-2xl">
              Each section below represents a live, operational capability of the RIGR Owner platform complete with real data, interactive tools, and management queues.
            </p>
          </div>

          <div className="flex items-center gap-3 pt-1 md:pt-0">
            <button
              onClick={() => setIsAddMachineOpen(true)}
              className="w-full sm:w-auto justify-center bg-gradient-to-r from-[#c5a880] to-[#b09268] text-[#0c0d0f] font-bold text-xs px-4 sm:px-5 py-2 sm:py-2.5 rounded-full hover:brightness-110 transition-all flex items-center gap-2 shadow-lg"
            >
              <Truck className="w-4 h-4" />
              <span>Register New Vehicle</span>
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1.5 sm:gap-2 border-b border-white/[0.08] pb-2.5 sm:pb-3 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab("features")}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-semibold shrink-0 transition-all ${
              activeTab === "features"
                ? "bg-white text-[#0c0d0f] shadow-md"
                : "text-neutral-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Sparkles className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-[#c5a880]" />
            <span>Interactive Features</span>
          </button>

          <button
            onClick={() => setActiveTab("machines")}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-semibold shrink-0 transition-all ${
              activeTab === "machines"
                ? "bg-white text-[#0c0d0f] shadow-md"
                : "text-neutral-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Truck className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
            <span>Live Fleet ({machines.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("inquiries")}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-semibold shrink-0 transition-all ${
              activeTab === "inquiries"
                ? "bg-white text-[#0c0d0f] shadow-md"
                : "text-neutral-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <PhoneCall className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
            <span>Consultant Leads ({inquiries.length})</span>
          </button>
        </div>

        {/* ========================================================================= */}
        {/* TAB: INTERACTIVE FEATURES WITH INDIVIDUAL SECTIONS & DATA                 */}
        {/* ========================================================================= */}
        {activeTab === "features" && (
          <div className="space-y-10">

            {/* Quick Feature Jump Navigation Bar with Visible Sliding Arrow Buttons (Desktop) & Touch Slide with Edge Blurs (Mobile/Tablet) */}
            <div className="relative flex items-center gap-1.5 sm:gap-2">
              {/* Left Arrow Button (Desktop Only) */}
              <button
                type="button"
                onClick={scrollJumpBarLeft}
                className="hidden lg:flex w-9 h-9 rounded-full bg-white/10 hover:bg-white text-neutral-300 hover:text-black border border-white/15 items-center justify-center shrink-0 transition-all shadow-lg active:scale-95"
                title="Slide jump options left"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="relative flex-1 min-w-0 overflow-hidden rounded-xl sm:rounded-2xl">
                {/* Left Edge Ambient Blur/Fade for Mobile & Tablet touch sliding */}
                <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-12 bg-gradient-to-r from-[#0c0d0f] via-[#0c0d0f]/80 to-transparent pointer-events-none z-10 lg:hidden backdrop-blur-[2px]" />

                {/* Right Edge Ambient Blur/Fade for Mobile & Tablet touch sliding */}
                <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-12 bg-gradient-to-l from-[#0c0d0f] via-[#0c0d0f]/80 to-transparent pointer-events-none z-10 lg:hidden backdrop-blur-[2px]" />

                <div
                  ref={jumpBarRef}
                  className="glass-panel p-2.5 sm:p-3.5 px-4 sm:px-5 lg:px-3.5 rounded-xl sm:rounded-2xl border border-white/[0.08] flex items-center gap-1.5 sm:gap-2 overflow-x-auto text-[11px] sm:text-xs scroll-smooth no-scrollbar"
                  style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                >
                  {[
                    { label: "All Sections", id: "all" },
                    { label: "List Machines", id: "feat-1" },
                    { label: "Machine Status", id: "feat-2" },
                    { label: "Submit Quotes", id: "feat-4" },
                    { label: "Quote History", id: "feat-5" },
                    { label: "Maintenance Data", id: "feat-7" },
                    { label: "Spare Parts RFQ", id: "feat-8" },
                    { label: "Unused Spares", id: "feat-9" },
                    { label: "Parts Manuals", id: "feat-10" },
                    { label: "Service Centres", id: "feat-11" },
                    { label: "Expert Help", id: "feat-12" },
                    { label: "Shared Transport", id: "feat-13" },
                    { label: "Community", id: "feat-17" },
                    { label: "Equipment Lessons", id: "feat-22" },
                  ].map(item => (
                    <button
                      key={item.id}
                      onClick={() => setSelectedFeatureTab(item.id)}
                      className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full shrink-0 transition-all font-medium text-[11px] sm:text-xs whitespace-nowrap ${
                        selectedFeatureTab === item.id
                          ? "bg-[#c5a880] text-black font-bold shadow-md"
                          : "bg-white/5 hover:bg-white/10 text-neutral-300"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Arrow Button (Desktop Only) */}
              <button
                type="button"
                onClick={scrollJumpBarRight}
                className="hidden lg:flex w-9 h-9 rounded-full bg-white/10 hover:bg-white text-neutral-300 hover:text-black border border-white/15 items-center justify-center shrink-0 transition-all shadow-lg active:scale-95"
                title="Slide jump options right"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* =================================================================== */}
            {/* FEATURE 1 & 2: LIST MACHINES & REAL-TIME MACHINE STATUS             */}
            {/* =================================================================== */}
            {(selectedFeatureTab === "all" || selectedFeatureTab === "feat-1" || selectedFeatureTab === "feat-2") && (
              <section id="feat-1" className="glass-panel p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl border border-white/[0.08] space-y-4 sm:space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-3 sm:pb-4 border-b border-white/[0.08]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] sm:text-[10px] font-bold text-[#c5a880] uppercase tracking-wider font-mono">
                        Equipment Management
                      </span>
                      <span className="text-[8px] sm:text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-semibold">
                        Live Fleet Active
                      </span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold text-white">List Machines &amp; Machine Status Management</h2>
                    <p className="text-[11px] sm:text-xs text-neutral-400">
                      Owners can add, register, and monitor current status (Available, Rented, In-Transit) of each commercial vehicle.
                    </p>
                  </div>

                  <button
                    onClick={() => setIsAddMachineOpen(true)}
                    className="w-full sm:w-auto justify-center bg-white text-black font-bold text-xs px-4 py-2 sm:py-2.5 rounded-full hover:bg-neutral-200 transition-all flex items-center gap-2 shadow-md"
                  >
                    <Plus className="w-4 h-4" />
                    <span>List New Vehicle</span>
                  </button>
                </div>

                {/* Machines Data Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
                  {machines.slice(0, 6).map((m) => (
                    <div key={m.id} className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] uppercase font-mono text-[#c5a880] font-semibold">
                          {m.equipmentType}
                        </span>
                        <span
                          className={`text-[9px] px-2 py-0.5 rounded-full font-semibold border ${
                            m.isAvailable
                              ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
                              : "bg-amber-500/10 text-amber-300 border-amber-500/30"
                          }`}
                        >
                          {m.isAvailable ? "● Live / Available" : "● Booked / Rented"}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl overflow-hidden bg-neutral-900 shrink-0">
                          <img src={m.photos[0]} alt={m.makeModel} className="w-full h-full object-cover" />
                        </div>
                        <div className="overflow-hidden">
                          <h4 className="text-xs sm:text-sm font-bold text-white truncate">{m.makeModel}</h4>
                          <span className="text-[11px] sm:text-xs text-neutral-400 truncate block">{m.location}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-neutral-300 pt-1">
                        <span>Rate: <strong className="text-white">₹{m.monthlyRate?.toLocaleString("en-IN")}/mo</strong></span>
                        <span className="truncate max-w-[120px] text-right">Spec: <strong className="text-white">{m.capacity}</strong></span>
                      </div>

                      <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between">
                        <button
                          onClick={() => toggleMachineAvailability(m.id)}
                          className="text-xs px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white font-medium transition-all"
                        >
                          {m.isAvailable ? "Set Booked" : "Set Available"}
                        </button>
                        <span className="text-[10px] text-neutral-500 font-mono">ID: {m.id}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* =================================================================== */}
            {/* FEATURE 4 & 5: SUBMIT QUOTES & QUOTE HISTORY PIPELINE               */}
            {/* =================================================================== */}
            {(selectedFeatureTab === "all" || selectedFeatureTab === "feat-4" || selectedFeatureTab === "feat-5") && (
              <section id="feat-4" className="glass-panel p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl border border-white/[0.08] space-y-4 sm:space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-3 sm:pb-4 border-b border-white/[0.08]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] sm:text-[10px] font-bold text-[#c5a880] uppercase tracking-wider font-mono">
                        Quotes &amp; Proposals
                      </span>
                      <span className="text-[8px] sm:text-[9px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded-full font-semibold">
                        Bidding Engine
                      </span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold text-white">Submit Quotes &amp; Quote History Pipeline</h2>
                    <p className="text-[11px] sm:text-xs text-neutral-400">
                      Submit competitive hire quotations against corporate inquiries, monitor quotation pipelines, and track wins.
                    </p>
                  </div>

                  <button
                    onClick={() => setIsSubmitQuoteModal(true)}
                    className="w-full sm:w-auto justify-center bg-[#c5a880] text-black font-bold text-xs px-4 py-2 sm:py-2.5 rounded-full hover:brightness-110 transition-all flex items-center gap-2 shadow-md"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit New Enterprise Quote</span>
                  </button>
                </div>

                {/* Quotes Table Data with Mobile Horizontal Scroll Indicator */}
                <div className="overflow-x-auto -mx-1 sm:mx-0">
                  <table className="w-full text-left text-xs min-w-[620px]">
                    <thead className="border-b border-white/[0.08] text-neutral-400">
                      <tr>
                        <th className="py-2.5 px-3">Quote ID</th>
                        <th className="py-2.5 px-3">Enterprise Client</th>
                        <th className="py-2.5 px-3">Project Site</th>
                        <th className="py-2.5 px-3">Equipment Quoted</th>
                        <th className="py-2.5 px-3">Quoted Rate</th>
                        <th className="py-2.5 px-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.04]">
                      {quotes.map((q) => (
                        <tr key={q.id} className="hover:bg-white/[0.02]">
                          <td className="py-3 px-3 font-mono font-bold text-[#c5a880]">{q.id}</td>
                          <td className="py-3 px-3 font-semibold text-white">{q.client}</td>
                          <td className="py-3 px-3 text-neutral-400">{q.site}</td>
                          <td className="py-3 px-3 text-neutral-300">{q.equipmentRequired}</td>
                          <td className="py-3 px-3 font-mono text-white">{q.quotedRate}</td>
                          <td className="py-3 px-3">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[10px] font-semibold border ${
                                q.statusCode === "approved"
                                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                                  : q.statusCode === "completed"
                                  ? "bg-neutral-800 border-white/10 text-neutral-400"
                                  : "bg-amber-500/10 border-amber-500/30 text-amber-300"
                              }`}
                            >
                              {q.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* =================================================================== */}
            {/* FEATURE 7: MAINTENANCE DATA & ENGINE LOGS                            */}
            {/* =================================================================== */}
            {(selectedFeatureTab === "all" || selectedFeatureTab === "feat-7") && (
              <section id="feat-7" className="glass-panel p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl border border-white/[0.08] space-y-4 sm:space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pb-3 sm:pb-4 border-b border-white/[0.08]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] sm:text-[10px] font-bold text-[#c5a880] uppercase tracking-wider font-mono">
                        Maintenance &amp; Diagnostics
                      </span>
                      <span className="text-[8px] sm:text-[9px] bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded-full font-semibold">
                        Health Telematics
                      </span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold text-white">Maintenance Data &amp; Equipment Service Logs</h2>
                    <p className="text-[11px] sm:text-xs text-neutral-400">
                      Track operating hours, overhaul records, and certified technician sign-offs for complete fleet reliability.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
                  {maintenanceRecords.map((m) => (
                    <div key={m.id} className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white truncate max-w-[170px]">{m.machine}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-neutral-300">
                          {m.hours}
                        </span>
                      </div>

                      <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.04] text-xs space-y-1">
                        <div className="text-neutral-400">Recent Service:</div>
                        <div className="font-semibold text-white">{m.type}</div>
                        <div className="text-[11px] text-neutral-500">Date: {m.lastService} • Cost: {m.cost}</div>
                      </div>

                      <div className="flex items-center justify-between text-xs pt-1">
                        <span className="text-[11px] text-neutral-400">{m.technician}</span>
                        <span className="text-[10px] text-emerald-400 font-semibold">{m.healthStatus}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* =================================================================== */}
            {/* FEATURE 8: SPARE PARTS RFQ                                          */}
            {/* =================================================================== */}
            {(selectedFeatureTab === "all" || selectedFeatureTab === "feat-8") && (
              <section id="feat-8" className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/[0.08] space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-[#c5a880] uppercase tracking-wider font-mono">
                        Procurement &amp; Parts
                      </span>
                      <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-semibold">
                        Procurement Broadcast
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-white">Spare Parts RFQ Broadcast Engine</h2>
                    <p className="text-xs text-neutral-400">
                      Send out requests for quotation for critical breakdown parts and receive competing quotes from verified distributors.
                    </p>
                  </div>

                  <button
                    onClick={() => setIsRfqModalOpen(true)}
                    className="bg-white text-black font-bold text-xs px-4 py-2.5 rounded-full hover:bg-neutral-200 transition-all flex items-center gap-2 self-start sm:self-auto shadow-md"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Create Spare Parts RFQ</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {spareRfqs.map((rfq) => (
                    <div key={rfq.id} className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-[#c5a880]">{rfq.id}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20">
                          {rfq.status}
                        </span>
                      </div>

                      <h4 className="text-sm font-bold text-white">{rfq.partName}</h4>
                      
                      <div className="text-xs text-neutral-400 space-y-1">
                        <div>Compatibility: <strong className="text-white">{rfq.compatibleMachine}</strong></div>
                        <div>Quantity: {rfq.quantity} • Delivery Hub: {rfq.deliveryYard}</div>
                        <div>Urgency: <span className="text-amber-400 font-semibold">{rfq.urgency}</span></div>
                      </div>

                      <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-xs">
                        <span className="text-neutral-400 font-medium">Bids received: <strong>{rfq.bidsReceived} quotes</strong></span>
                        <button
                          onClick={() => triggerNotice(`Reviewing quotes for ${rfq.id}`)}
                          className="text-[#c5a880] hover:underline font-semibold"
                        >
                          Review Supplier Bids →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* =================================================================== */}
            {/* FEATURE 9: UNUSED SPARES MARKETPLACE                                */}
            {/* =================================================================== */}
            {(selectedFeatureTab === "all" || selectedFeatureTab === "feat-9") && (
              <section id="feat-9" className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/[0.08] space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-[#c5a880] uppercase tracking-wider font-mono">
                        Surplus Spares
                      </span>
                      <span className="text-[9px] bg-amber-500/10 text-amber-300 border border-amber-500/20 px-2 py-0.5 rounded-full font-semibold">
                        Peer Inventory
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-white">Unused Spares Inventory (Peer-to-Peer Trading)</h2>
                    <p className="text-xs text-neutral-400">
                      List surplus parts, valves, filters, and hydraulics so other fleet owners can buy at discounted rates.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {unusedSpares.map((sp) => (
                    <div key={sp.id} className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-3 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                            {sp.discount}
                          </span>
                          <span className="text-[10px] text-neutral-400">{sp.condition}</span>
                        </div>

                        <h4 className="text-xs sm:text-sm font-bold text-white leading-snug">{sp.title}</h4>

                        <p className="text-xs text-neutral-400">
                          Listed by: {sp.listedBy} • {sp.location}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
                        <div>
                          <div className="text-[10px] text-neutral-500 line-through">{sp.originalPrice}</div>
                          <div className="text-sm font-bold text-white">{sp.askingPrice}</div>
                        </div>
                        <button
                          onClick={() => triggerNotice(`Contact request sent to ${sp.listedBy}`)}
                          className="px-3 py-1.5 rounded-full bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition-all"
                        >
                          Buy Spare
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* =================================================================== */}
            {/* FEATURE 10: PARTS MANUAL REQUESTS                                   */}
            {/* =================================================================== */}
            {(selectedFeatureTab === "all" || selectedFeatureTab === "feat-10") && (
              <section id="feat-10" className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/[0.08] space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-[#c5a880] uppercase tracking-wider font-mono">
                        Technical Library
                      </span>
                      <span className="text-[9px] bg-blue-500/10 text-blue-300 border border-blue-500/20 px-2 py-0.5 rounded-full font-semibold">
                        OEM Documentation
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-white">Parts Manual Requests Desk</h2>
                    <p className="text-xs text-neutral-400">
                      Request hard-to-find OEM service manuals, wiring diagrams, and parts catalogs; RIGR engineers source and provide them.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Request Form */}
                  <form onSubmit={handleRequestManual} className="md:col-span-5 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-3">
                    <h4 className="text-xs font-bold text-white">Submit New Manual Request</h4>
                    <div>
                      <label className="text-[11px] text-neutral-300 block mb-1">Machine Model &amp; Series</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Komatsu PC 210-10M0 or CAT 320D2"
                        value={reqMachineModel}
                        onChange={(e) => setReqMachineModel(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-[#c5a880] text-black font-bold text-xs py-2 rounded-full hover:brightness-110 transition-all flex items-center justify-center gap-1.5 shadow-md"
                    >
                      <FileQuestion className="w-3.5 h-3.5" />
                      <span>Request OEM Manual</span>
                    </button>
                  </form>

                  {/* Active Requests List */}
                  <div className="md:col-span-7 space-y-3">
                    {manualRequests.map((req) => (
                      <div key={req.id} className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between text-xs">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-[#c5a880]">{req.id}</span>
                            <span className="font-semibold text-white">{req.machineModel}</span>
                          </div>
                          <div className="text-neutral-400 text-[11px]">{req.manualType}</div>
                        </div>

                        <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          {req.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* =================================================================== */}
            {/* FEATURE 11: SERVICE CENTRES                                         */}
            {/* =================================================================== */}
            {(selectedFeatureTab === "all" || selectedFeatureTab === "feat-11") && (
              <section id="feat-11" className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/[0.08] space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-[#c5a880] uppercase tracking-wider font-mono">
                        Workshop Network
                      </span>
                      <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-semibold">
                        Authorized Network
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-white">Verified Service Centres &amp; Heavy Workshops</h2>
                    <p className="text-xs text-neutral-400">
                      Locate and connect with heavy equipment workshops and authorized repair facilities across transport hubs.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {serviceCentres.map((sc) => (
                    <div key={sc.id} className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[10px] text-amber-300 font-semibold">{sc.rating}</span>
                        <span className="text-[10px] text-neutral-400">{sc.distance}</span>
                      </div>

                      <h4 className="text-sm font-bold text-white">{sc.name}</h4>

                      <div className="text-xs text-neutral-400 space-y-1">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#c5a880] shrink-0" />
                          <span>{sc.location}</span>
                        </div>
                        <div className="text-[11px] text-neutral-300">
                          Specialty: {sc.specialization}
                        </div>
                      </div>

                      <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-xs">
                        <span className="font-mono text-white font-semibold">{sc.contact}</span>
                        <button
                          onClick={() => triggerNotice(`Calling ${sc.name}...`)}
                          className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium"
                        >
                          Connect
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* =================================================================== */}
            {/* FEATURE 12: EXPERT HELP                                             */}
            {/* =================================================================== */}
            {(selectedFeatureTab === "all" || selectedFeatureTab === "feat-12") && (
              <section id="feat-12" className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/[0.08] space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-[#c5a880] uppercase tracking-wider font-mono">
                        Direct Engineering Support
                      </span>
                      <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-semibold">
                        Master Mechanics Desk
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-white">Expert Help &amp; Diagnostic Troubleshooting</h2>
                    <p className="text-xs text-neutral-400">
                      Direct diagnostic support from senior hydraulic and diesel engineers for on-site breakdowns and error codes.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Ask Question Form */}
                  <form onSubmit={handleAskExpert} className="md:col-span-5 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-3">
                    <h4 className="text-xs font-bold text-white">Ask an OEM Master Mechanic</h4>
                    <p className="text-[11px] text-neutral-400">
                      Describe the abnormal noise, pressure loss, or dashboard error code:
                    </p>
                    <textarea
                      rows={3}
                      required
                      placeholder="e.g. CAT 320D engine stalling under high boom lift load..."
                      value={expertQuestion}
                      onChange={(e) => setExpertQuestion(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                    />
                    <button
                      type="submit"
                      className="w-full bg-white text-black font-bold text-xs py-2.5 rounded-full hover:bg-neutral-200 transition-all flex items-center justify-center gap-1.5 shadow-md"
                    >
                      <Wrench className="w-3.5 h-3.5" />
                      <span>Dispatch Question to Expert</span>
                    </button>
                  </form>

                  {/* Solved Threads */}
                  <div className="md:col-span-7 space-y-3">
                    {expertThreads.map((thread) => (
                      <div key={thread.id} className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-2 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white">{thread.topic}</span>
                          <span className="text-[10px] text-neutral-500 font-mono">{thread.time}</span>
                        </div>
                        <p className="text-neutral-400 text-[11px]">
                          <strong>Q:</strong> {thread.question}
                        </p>
                        <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[11px] space-y-0.5">
                          <span className="font-semibold block">{thread.expertName}:</span>
                          <p>{thread.response}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* =================================================================== */}
            {/* FEATURE 13: SHARED TRANSPORT                                        */}
            {/* =================================================================== */}
            {(selectedFeatureTab === "all" || selectedFeatureTab === "feat-13") && (
              <section id="feat-13" className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/[0.08] space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-[#c5a880] uppercase tracking-wider font-mono">
                        Logistics &amp; Transport
                      </span>
                      <span className="text-[9px] bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 px-2 py-0.5 rounded-full font-semibold">
                        Cost Optimization
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-white">Shared Low-Bed Transport Trailer Booking</h2>
                    <p className="text-xs text-neutral-400">
                      Book spare deck capacity on return-trip low-bed trailers to transport machinery at 40-50% reduced costs.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {transportTrailers.map((tr) => (
                    <div key={tr.id} className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-emerald-400 font-semibold">{tr.seatsLeft}</span>
                        <span className="text-neutral-400 font-mono">{tr.departureTime}</span>
                      </div>

                      <h4 className="text-sm font-bold text-white flex items-center gap-2">
                        <Truck className="w-4 h-4 text-[#c5a880]" />
                        <span>{tr.route}</span>
                      </h4>

                      <div className="text-xs text-neutral-400 space-y-1">
                        <div>Trailer: <strong className="text-neutral-200">{tr.trailerType}</strong></div>
                        <div>Available Deck: <span className="text-white">{tr.emptyDeckSpace}</span></div>
                        <div>Transporter: {tr.transporter}</div>
                      </div>

                      <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between">
                        <span className="font-bold text-base text-white">{tr.discountedRate}</span>
                        <button
                          onClick={() => triggerNotice(`Booking slot on trailer ${tr.id}...`)}
                          className="px-4 py-1.5 rounded-full bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition-all shadow-md"
                        >
                          Book Deck Space
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* =================================================================== */}
            {/* FEATURE 17: COMMUNITY                                               */}
            {/* =================================================================== */}
            {(selectedFeatureTab === "all" || selectedFeatureTab === "feat-17") && (
              <section id="feat-17" className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/[0.08] space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-[#c5a880] uppercase tracking-wider font-mono">
                        Community &amp; Discussion
                      </span>
                      <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-semibold">
                        Peer Networking
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-white">Owner Community &amp; Verified Operator Forum</h2>
                    <p className="text-xs text-neutral-400">
                      Collaborative space where machinery owners share local ground alerts, contractor advisories, and technical tips.
                    </p>
                  </div>
                </div>

                {/* Post New Topic */}
                <form onSubmit={handlePostCommunity} className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-3">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-[#c5a880]" />
                    <span className="text-xs font-bold text-white">Share an operational update with fleet owners:</span>
                  </div>
                  <textarea
                    rows={2}
                    required
                    placeholder="Share advice, road restriction alert, or project inquiry..."
                    value={newCommunityPost}
                    onChange={(e) => setNewCommunityPost(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                  />
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="bg-white text-black font-bold text-xs px-5 py-2 rounded-full hover:bg-neutral-200 transition-all shadow-md"
                    >
                      Post to Community
                    </button>
                  </div>
                </form>

                {/* Posts Feed */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {communityPosts.map((post) => (
                    <div key={post.id} className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[#c5a880]">{post.authorAlias}</span>
                          <span className="text-neutral-500 text-[10px]">({post.location})</span>
                        </div>
                        <span className="text-neutral-500 text-[10px]">{post.time}</span>
                      </div>

                      <h4 className="text-sm font-bold text-white">{post.title}</h4>
                      <p className="text-xs text-neutral-300 leading-relaxed">{post.content}</p>

                      <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-xs text-neutral-400">
                        <span>❤️ {post.likes} Likes • 💬 {post.comments} Comments</span>
                        <button
                          onClick={() => triggerNotice("Liked community post!")}
                          className="hover:text-white"
                        >
                          Like Post
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* =================================================================== */}
            {/* FEATURE 22: EQUIPMENT LESSONS                                       */}
            {/* =================================================================== */}
            {(selectedFeatureTab === "all" || selectedFeatureTab === "feat-22") && (
              <section id="feat-22" className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/[0.08] space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-[#c5a880] uppercase tracking-wider font-mono">
                        Training &amp; Rewards
                      </span>
                      <span className="text-[9px] bg-amber-500/10 text-amber-300 border border-amber-500/20 px-2 py-0.5 rounded-full font-semibold">
                        Interactive Knowledge
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-white">Equipment Lessons &amp; Operator Incentive Modules</h2>
                    <p className="text-xs text-neutral-400">
                      Short 3-minute lessons on heavy machinery preventive maintenance, fuel savings, and daily checks with reward credits.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {equipmentLessons.map((les) => (
                    <div key={les.id} className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-3 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-neutral-400 font-mono text-[10px]">{les.duration}</span>
                          <span className="text-emerald-400 font-bold text-[10px]">{les.reward}</span>
                        </div>

                        <h4 className="text-sm font-bold text-white leading-snug">{les.title}</h4>
                        <div className="text-[11px] text-neutral-400">{les.level}</div>
                      </div>

                      <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
                        <div className="flex gap-1">
                          {les.tags.map(t => (
                            <span key={t} className="text-[9px] bg-white/5 px-1.5 py-0.5 rounded text-neutral-400">{t}</span>
                          ))}
                        </div>
                        <button
                          onClick={() => triggerNotice(`Started Lesson: ${les.title}`)}
                          className="px-3.5 py-1.5 rounded-full bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition-all flex items-center gap-1"
                        >
                          <BookOpen className="w-3 h-3" />
                          <span>Start Lesson</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB: FLEET & MACHINES DIRECTORY                                          */}
        {/* ========================================================================= */}
        {activeTab === "machines" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white">Registered Fleet Directory</h3>
                <p className="text-xs text-neutral-400">Total {machines.length} commercial units listed in live catalog.</p>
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
                      onClick={() => {
                        setMachines(prev => prev.filter(m => m.id !== machine.id));
                        triggerNotice("Equipment removed from fleet.");
                      }}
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
        {/* TAB: CONSULTANT INQUIRIES                                               */}
        {/* ========================================================================= */}
        {activeTab === "inquiries" && (
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-bold text-white">Consultant Leads &amp; Inquiries</h3>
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

      </main>

      {/* ========================================================================= */}
      {/* MODAL: REGISTER VEHICLE (FEATURE 1)                                       */}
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
      {/* MODAL: SUBMIT QUOTE (FEATURE 4)                                           */}
      {/* ========================================================================= */}
      {isSubmitQuoteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#121418] border border-white/15 rounded-3xl max-w-md w-full p-6 sm:p-7 space-y-4 shadow-2xl relative">
            <button
              onClick={() => setIsSubmitQuoteModal(false)}
              className="absolute top-5 right-5 text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-[#c5a880] tracking-wider">
                Feature 4: Submit Quotes
              </span>
              <h3 className="text-lg font-bold text-white">Submit Enterprise Hire Quote</h3>
            </div>

            <form onSubmit={handleCreateQuote} className="space-y-3 text-xs">
              <div>
                <label className="text-neutral-300 block mb-1">Client Name / Project *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Larsen & Toubro Delhi Metro Package"
                  value={quoteClient}
                  onChange={(e) => setQuoteClient(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                />
              </div>

              <div>
                <label className="text-neutral-300 block mb-1">Equipment Quoted *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 2x Tata Hitachi 20-Ton Excavators"
                  value={quoteEquipment}
                  onChange={(e) => setQuoteEquipment(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-neutral-300 block mb-1">Quoted Rate *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. ₹1,85,000 / mo"
                    value={quoteRate}
                    onChange={(e) => setQuoteRate(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                  />
                </div>
                <div>
                  <label className="text-neutral-300 block mb-1">Project Site</label>
                  <input
                    type="text"
                    placeholder="e.g. Sohna Expressway"
                    value={quoteSite}
                    onChange={(e) => setQuoteSite(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-white text-black font-bold text-xs py-2.5 rounded-full hover:bg-neutral-200 transition-all flex items-center justify-center gap-1.5 shadow-md mt-4"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Official Quote</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: CREATE SPARE PARTS RFQ (FEATURE 8)                                 */}
      {/* ========================================================================= */}
      {isRfqModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#121418] border border-white/15 rounded-3xl max-w-md w-full p-6 sm:p-7 space-y-4 shadow-2xl relative">
            <button
              onClick={() => setIsRfqModalOpen(false)}
              className="absolute top-5 right-5 text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-[#c5a880] tracking-wider">
                Feature 8: Spare Parts RFQ
              </span>
              <h3 className="text-lg font-bold text-white">Broadcast Parts RFQ</h3>
            </div>

            <form onSubmit={handleCreateRfq} className="space-y-3 text-xs">
              <div>
                <label className="text-neutral-300 block mb-1">Part Name &amp; OEM Part # *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Hydraulic Boom Cylinder Seal Kit (Part 43219)"
                  value={rfqPartName}
                  onChange={(e) => setRfqPartName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                />
              </div>

              <div>
                <label className="text-neutral-300 block mb-1">Target Machine Model</label>
                <input
                  type="text"
                  placeholder="e.g. Tata Hitachi EX 200 LC"
                  value={rfqMachine}
                  onChange={(e) => setRfqMachine(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                />
              </div>

              <div>
                <label className="text-neutral-300 block mb-1">Quantity Needed</label>
                <input
                  type="text"
                  value={rfqQuantity}
                  onChange={(e) => setRfqQuantity(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-white text-black font-bold text-xs py-2.5 rounded-full hover:bg-neutral-200 transition-all flex items-center justify-center gap-1.5 shadow-md mt-4"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Broadcast RFQ to Suppliers</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: CONFIRM MACHINE STATUS CHANGE                                      */}
      {/* ========================================================================= */}
      {statusConfirmMachine && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="bg-[#121418] border border-white/20 rounded-3xl max-w-md w-full p-6 sm:p-7 space-y-5 shadow-2xl relative animate-fade-slide">
            <button
              onClick={() => setStatusConfirmMachine(null)}
              className="absolute top-5 right-5 text-neutral-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header Icon */}
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-[#c5a880] tracking-wider font-mono">
                  Confirm Operating Status
                </span>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  Change Machine Availability?
                </h3>
              </div>
            </div>

            {/* Target Machine Detail Card */}
            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl overflow-hidden bg-neutral-900 shrink-0">
                <img
                  src={statusConfirmMachine.photos[0]}
                  alt={statusConfirmMachine.makeModel}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="overflow-hidden">
                <h4 className="text-xs sm:text-sm font-bold text-white truncate">
                  {statusConfirmMachine.makeModel}
                </h4>
                <div className="text-[11px] text-neutral-400 truncate">
                  {statusConfirmMachine.equipmentType} • {statusConfirmMachine.location}
                </div>
              </div>
            </div>

            {/* Status Change Indicator */}
            <div className="text-xs text-neutral-300 space-y-2 bg-black/30 p-3.5 rounded-xl border border-white/5">
              <div className="flex items-center justify-between">
                <span className="text-neutral-400">Current Status:</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                    statusConfirmMachine.isAvailable
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                      : "bg-amber-500/10 border-amber-500/30 text-amber-300"
                  }`}
                >
                  {statusConfirmMachine.isAvailable ? "Available for Deployment" : "Booked / Rented"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-neutral-400">New Status:</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                    !statusConfirmMachine.isAvailable
                      ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"
                      : "bg-amber-500/20 border-amber-500/40 text-amber-300"
                  }`}
                >
                  {!statusConfirmMachine.isAvailable ? "Available for Deployment" : "Booked / Rented"}
                </span>
              </div>
            </div>

            <p className="text-[11px] text-neutral-400 leading-relaxed">
              Updating this machine will immediately synchronize availability across the public catalog and consultation workflows.
            </p>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStatusConfirmMachine(null)}
                className="flex-1 px-4 py-2.5 rounded-full border border-white/10 text-neutral-300 hover:text-white text-xs font-semibold hover:bg-white/5 transition-all"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmToggleStatus}
                className="flex-1 bg-white text-black font-bold text-xs py-2.5 rounded-full hover:bg-neutral-200 transition-all shadow-lg flex items-center justify-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>Yes, Confirm Change</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
