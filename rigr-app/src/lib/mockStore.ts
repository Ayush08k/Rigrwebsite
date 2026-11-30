export interface Owner {
  id: string;
  phone: string;
  businessName: string;
  pan: string;
  gstin: string;
  email?: string;
  alias: string;
  status: "draft" | "pending_review" | "approved" | "rejected" | "suspended";
  kycDocuments: {
    panCardUrl: string;
    gstCertUrl: string;
    bankProofUrl: string;
    addressProofUrl: string;
  };
  createdAt: string;
}

export interface Machine {
  id: string;
  ownerId: string;
  equipmentType: string;
  makeModel: string;
  capacity: string;
  year: number;
  location: string;
  monthlyRate: number;
  isAvailable: boolean;
  status: "draft" | "pending_review" | "live" | "paused" | "rejected";
  photos: string[];
  proofOfOwnership: {
    rcDocumentUrl?: string;
    insuranceUrl?: string;
    purchaseInvoiceUrl?: string;
  };
  addedByAdmin?: boolean;
  hasOpenTechnicianRequest?: boolean;
  hasOpenOperatorRequest?: boolean;
}

export interface TechnicianRequest {
  id: string;
  machineId: string;
  ownerId: string;
  machineName: string;
  problemType: string;
  description: string;
  urgency: "Today" | "Within 3 days" | "Planned";
  location: string;
  preferredTime: string;
  status: "Requested" | "Assigned" | "Visited" | "Closed";
  technicianName?: string;
  scheduledTime?: string;
  createdAt: string;
}

export interface OperatorRequest {
  id: string;
  machineId: string;
  ownerId: string;
  machineName: string;
  skillNeeded: string;
  shift: "Day" | "Night" | "12 Hours";
  startDate: string;
  duration: string;
  location: string;
  language: "Hindi" | "English" | "Either";
  status: "Requested" | "Being matched" | "Operator provided" | "Closed";
  createdAt: string;
}

export interface CommunityPost {
  id: string;
  roomId: string;
  authorAlias: string;
  isRIGRStaff?: boolean;
  isOP?: boolean;
  content: string;
  timestamp: string;
  replies?: CommunityPost[];
  upvotes: number;
  isSolved?: boolean;
  tags?: string[];
}

export interface Order {
  id: string;
  orderNumber: string;
  machineId: string;
  machineName: string;
  ownerId: string;
  siteCity: string;
  siteType: string;
  startDate: string;
  endDate: string;
  amount: number;
  status: "Confirmed" | "In progress" | "Completed" | "Cancelled";
  paymentStatus: "Pending" | "Paid";
  paymentAdvicePdfName?: string;
  erpReference?: string;
}

export interface ParkingLocation {
  id: string;
  name: string;
  city: string;
  address: string;
  totalSlots: number;
  availableSlots: number;
  security24x7: boolean;
  heavyTrailerAccess: boolean;
}

export interface ParkingBooking {
  id: string;
  ownerId: string;
  machineId: string;
  machineName: string;
  yardId: string;
  yardName: string;
  startDate: string;
  endDate: string;
  status: "Pending" | "Approved" | "Declined";
  createdAt: string;
}

// Initial seed data reflecting realistic Indian industrial machinery operations
export const INITIAL_OWNERS: Owner[] = [
  {
    id: "own_101",
    phone: "9818012345",
    businessName: "Acre Terra Earthmovers LLP",
    pan: "AAACT1234F",
    gstin: "07AAACT1234F1Z5",
    email: "fleet@acreterra.in",
    alias: "Granite Crusher",
    status: "approved",
    kycDocuments: {
      panCardUrl: "/docs/pan_acreterra.pdf",
      gstCertUrl: "/docs/gst_acreterra.pdf",
      bankProofUrl: "/docs/cheque_acreterra.pdf",
      addressProofUrl: "/docs/electricity_bill.pdf",
    },
    createdAt: "2026-11-20T10:00:00Z",
  },
  {
    id: "own_102",
    phone: "9876543210",
    businessName: "Vanguard Infra Fleet Pvt Ltd",
    pan: "AABCV9876C",
    gstin: "06AABCV9876C1Z9",
    email: "accounts@vanguardinfra.com",
    alias: "Steel Rhino",
    status: "pending_review",
    kycDocuments: {
      panCardUrl: "/docs/pan_vanguard.pdf",
      gstCertUrl: "/docs/gst_vanguard.pdf",
      bankProofUrl: "/docs/cheque_vanguard.pdf",
      addressProofUrl: "/docs/rent_agreement.pdf",
    },
    createdAt: "2026-11-28T14:30:00Z",
  },
];

export const INITIAL_MACHINES: Machine[] = [
  {
    id: "mch_1",
    ownerId: "own_101",
    equipmentType: "Excavator",
    makeModel: "Tata Hitachi EX 200LC",
    capacity: "20 Ton / 0.9 cum",
    year: 2022,
    location: "Manesar, Haryana",
    monthlyRate: 235000,
    isAvailable: true,
    status: "live",
    photos: [
      "https://images.unsplash.com/photo-1579847188804-ecba0e2ea330?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1541888946425-d0fbb186f5f8?auto=format&fit=crop&w=800&q=80"
    ],
    proofOfOwnership: {
      rcDocumentUrl: "/docs/rc_ex200.pdf",
      insuranceUrl: "/docs/insurance_ex200.pdf",
    },
    hasOpenTechnicianRequest: false,
    hasOpenOperatorRequest: false,
  },
  {
    id: "mch_2",
    ownerId: "own_101",
    equipmentType: "Backhoe Loader",
    makeModel: "JCB 3DX Plus EcoXpert",
    capacity: "76 HP / 4WD",
    year: 2023,
    location: "Greater Noida, Uttar Pradesh",
    monthlyRate: 95000,
    isAvailable: true,
    status: "live",
    photos: [
      "https://images.unsplash.com/photo-1508873696983-2df5293cb395?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
    ],
    proofOfOwnership: {
      rcDocumentUrl: "/docs/rc_jcb3dx.pdf",
    },
    hasOpenTechnicianRequest: false,
    hasOpenOperatorRequest: false,
  },
  {
    id: "mch_3",
    ownerId: "own_101",
    equipmentType: "Hydraulic Crane",
    makeModel: "ACE 25X Pick & Carry",
    capacity: "25 Ton",
    year: 2021,
    location: "Panipat, Haryana",
    monthlyRate: 140000,
    isAvailable: false,
    status: "live",
    photos: [
      "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=1200&q=80"
    ],
    proofOfOwnership: {
      rcDocumentUrl: "/docs/rc_ace25.pdf",
    },
    hasOpenTechnicianRequest: true,
    hasOpenOperatorRequest: false,
  },
  {
    id: "mch_4",
    ownerId: "own_101",
    equipmentType: "Motor Grader",
    makeModel: "CAT 120 GC",
    capacity: "140 HP / 14 Ft Blade",
    year: 2024,
    location: "Jaipur, Rajasthan",
    monthlyRate: 290000,
    isAvailable: true,
    status: "pending_review",
    photos: [
      "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1200&q=80"
    ],
    proofOfOwnership: {
      rcDocumentUrl: "/docs/rc_cat120.pdf",
    },
  }
];

export const INITIAL_PARKING_LOCATIONS: ParkingLocation[] = [
  {
    id: "yrd_delhi_1",
    name: "RIGR Hub - KMP Expressway Logistics Yard",
    city: "Gurugram / Manesar",
    address: "Pataudi Road Exit, NH-48 / KMP Junction, Haryana 122505",
    totalSlots: 20,
    availableSlots: 7,
    security24x7: true,
    heavyTrailerAccess: true,
  },
  {
    id: "yrd_noida_2",
    name: "RIGR Hub - Yamuna Expressway Transit Yard",
    city: "Greater Noida",
    address: "Sector 32, Near Formula 1 Circuit, Gautam Buddha Nagar, UP 203201",
    totalSlots: 15,
    availableSlots: 4,
    security24x7: true,
    heavyTrailerAccess: true,
  },
  {
    id: "yrd_rajasthan_3",
    name: "RIGR Hub - Neemrana Industrial Corridor",
    city: "Neemrana",
    address: "RIICO Industrial Area Phase II, Delhi-Jaipur Highway, RJ 301705",
    totalSlots: 12,
    availableSlots: 6,
    security24x7: true,
    heavyTrailerAccess: true,
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: "ord_8901",
    orderNumber: "RIGR-ORD-2026-0891",
    machineId: "mch_1",
    machineName: "Tata Hitachi EX 200LC",
    ownerId: "own_101",
    siteCity: "Delhi Metro Ph-4 (Aerocity)",
    siteType: "Infrastructure / Excavation",
    startDate: "2026-10-01",
    endDate: "2026-11-15",
    amount: 352500,
    status: "Completed",
    paymentStatus: "Paid",
    paymentAdvicePdfName: "Advice_RIGR_ORD_0891_AcreTerra.pdf",
    erpReference: "ERP-SO-2026-4412",
  },
  {
    id: "ord_8902",
    orderNumber: "RIGR-ORD-2026-0924",
    machineId: "mch_2",
    machineName: "JCB 3DX Plus EcoXpert",
    ownerId: "own_101",
    siteCity: "NHAI Highway Bypass, Panipat",
    siteType: "Road Widening & Trenching",
    startDate: "2026-11-05",
    endDate: "2026-12-05",
    amount: 95000,
    status: "In progress",
    paymentStatus: "Paid",
    paymentAdvicePdfName: "Advice_RIGR_ORD_0924_AcreTerra.pdf",
    erpReference: "ERP-SO-2026-4590",
  },
  {
    id: "ord_8903",
    orderNumber: "RIGR-ORD-2026-1045",
    machineId: "mch_3",
    machineName: "ACE 25X Pick & Carry",
    ownerId: "own_101",
    siteCity: "Industrial Warehouse, Bawal",
    siteType: "Precast Girder Erection",
    startDate: "2026-11-25",
    endDate: "2026-12-25",
    amount: 140000,
    status: "Confirmed",
    paymentStatus: "Pending",
    erpReference: "ERP-SO-2026-4811",
  }
];

export const INITIAL_COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: "post_1",
    roomId: "breakdown-support",
    authorAlias: "Turbine Torque",
    isOP: true,
    content: "Hitachi EX200 LC boom cylinder seals blowing out after every 400 hours of heavy basalt rock breaking. We are using OEM hydraulic oil ISO 68. Any other fleet owners faced this in NCR heat?",
    timestamp: "2 hours ago",
    upvotes: 12,
    isSolved: true,
    replies: [
      {
        id: "rep_1_1",
        roomId: "breakdown-support",
        authorAlias: "RIGR Technical Expert",
        isRIGRStaff: true,
        content: "Check main relief valve (MRV) pressure setting on the control block. When working rock breaker continuous, heat thins ISO 68 rapidly causing localized pressure spikes over 340 bar. Recommend installing an auxiliary return oil cooler line and checking the back-pressure check valve.",
        timestamp: "1 hour ago",
        upvotes: 18,
      },
      {
        id: "rep_1_2",
        roomId: "breakdown-support",
        authorAlias: "Iron Falcon",
        content: "@Turbine Torque We had the exact issue at Sohna stone quarry. Switched to high-temp Parker polyurethane packings with Viton backup rings. Completely stopped blow-by.",
        timestamp: "45 mins ago",
        upvotes: 7,
      }
    ]
  },
  {
    id: "post_2",
    roomId: "general",
    authorAlias: "Granite Crusher",
    isOP: true,
    content: "Reminder for owners operating around Kundli border: Green tax cess checking has intensified on older commercial trailers today morning. Ensure fitness certificate barcode and PUC are updated in mParivahan app.",
    timestamp: "4 hours ago",
    upvotes: 24,
    replies: []
  },
  {
    id: "post_3",
    roomId: "excavator-tech",
    authorAlias: "Apex Hauler",
    isOP: true,
    content: "Kobelco SK210 showing error code P0234 (turbocharger overboost condition) under high load digging. Actuator rod seems free. Has anyone serviced the boost control solenoid valve?",
    timestamp: "Yesterday",
    upvotes: 9,
    isSolved: false,
    replies: []
  }
];

export const ALIAS_POOL = [
  "Steel Rhino", "Apex Hauler", "Granite Crusher", "Iron Falcon",
  "Titan Track", "Atlas Derrick", "Vanguard Roller", "Hydra Boom",
  "Kodiak Loader", "Canyon Shovel", "Obsidian Crane", "Cobalt Trencher",
  "Bison Blade", "Vector Earth", "Stonewall Rig", "Pioneer Ripper"
];
