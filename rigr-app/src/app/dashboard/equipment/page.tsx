"use client";

import React, { useState } from "react";
import { INITIAL_MACHINES, Machine } from "@/lib/mockStore";
import { formatINR } from "@/lib/utils";
import {
  Plus,
  Wrench,
  HardHat,
  MapPin,
  CheckCircle2,
  Clock,
  AlertTriangle,
  UploadCloud,
  FileCheck,
  ChevronRight,
  Shield,
  X,
  Sparkles
} from "lucide-react";

export default function EquipmentTab() {
  const [machines, setMachines] = useState<Machine[]>(INITIAL_MACHINES);
  
  // Modals state
  const [showAddModal, setShowAddModal] = useState(false);
  const [techModalMachine, setTechModalMachine] = useState<Machine | null>(null);
  const [operatorModalMachine, setOperatorModalMachine] = useState<Machine | null>(null);

  // Success notifications
  const [toastMessage, setToastMessage] = useState<string>("");

  // Instant Availability Toggle Handler
  const toggleAvailability = (machineId: string) => {
    setMachines(prev =>
      prev.map(m => {
        if (m.id === machineId) {
          const updated = !m.isAvailable;
          showToast(`${m.makeModel} marked as ${updated ? "AVAILABLE" : "RENTED / BUSY"}`);
          return { ...m, isAvailable: updated };
        }
        return m;
      })
    );
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 4000);
  };

  // Form states for Add Machine
  const [newType, setNewType] = useState("Excavator");
  const [newModel, setNewModel] = useState("");
  const [newCapacity, setNewCapacity] = useState("");
  const [newYear, setNewYear] = useState("2023");
  const [newLocation, setNewLocation] = useState("");
  const [newRate, setNewRate] = useState("");

  const handleAddMachine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newModel || !newLocation || !newRate) return;

    const newMachineObj: Machine = {
      id: `mch_${Date.now()}`,
      ownerId: "own_101",
      equipmentType: newType,
      makeModel: newModel,
      capacity: newCapacity || "Standard Commercial",
      year: parseInt(newYear, 10),
      location: newLocation,
      monthlyRate: parseInt(newRate, 10),
      isAvailable: true,
      status: "pending_review", // Must be approved by admin before going live
      photos: [
        "https://images.unsplash.com/photo-1579847188804-ecba0e2ea330?auto=format&fit=crop&w=800&q=80"
      ],
      proofOfOwnership: {
        rcDocumentUrl: "/docs/rc_uploaded.pdf",
      }
    };

    setMachines([newMachineObj, ...machines]);
    setShowAddModal(false);
    showToast("Machine submitted! Sent to RIGR Admin for document review.");
  };

  // Technician Request State
  const [techProblem, setTechProblem] = useState("Hydraulics");
  const [techDesc, setTechDesc] = useState("");
  const [techUrgency, setTechUrgency] = useState<"Today" | "Within 3 days" | "Planned">("Within 3 days");

  const submitTechnicianRequest = () => {
    if (!techModalMachine) return;
    setMachines(prev =>
      prev.map(m => m.id === techModalMachine.id ? { ...m, hasOpenTechnicianRequest: true } : m)
    );
    setTechModalMachine(null);
    showToast("Technician Request logged! RIGR dispatch will contact within 2 hours.");
  };

  // Operator Request State
  const [operatorShift, setOperatorShift] = useState<"Day" | "Night" | "12 Hours">("Day");
  const [operatorDuration, setOperatorDuration] = useState("1 Month");
  const [operatorLanguage, setOperatorLanguage] = useState<"Hindi" | "English" | "Either">("Hindi");

  const submitOperatorRequest = () => {
    if (!operatorModalMachine) return;
    setMachines(prev =>
      prev.map(m => m.id === operatorModalMachine.id ? { ...m, hasOpenOperatorRequest: true } : m)
    );
    setOperatorModalMachine(null);
    showToast("Operator Sourcing Request logged! Matching vetted operators in your region.");
  };

  return (
    <div className="space-y-8">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#161a20] border border-[#c5a880] text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-[#c5a880] shrink-0" />
          <span className="text-xs font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#c5a880] font-semibold">
            Tab 1 · Fleet Management
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
            Registered Equipment & Machinery
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Toggle availability instantly, request certified free technicians, or hire vetted operators.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-white text-[#0c0d0f] font-bold text-xs px-5 py-2.5 rounded-full hover:bg-neutral-200 transition-all flex items-center gap-2 self-start sm:self-auto shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>List New Machine</span>
        </button>
      </div>

      {/* Machine Fleet Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {machines.map((machine) => {
          const isLive = machine.status === "live";

          return (
            <div
              key={machine.id}
              className="glass-panel rounded-3xl overflow-hidden border border-white/[0.08] hover:border-white/20 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Photo Header */}
                <div className="relative h-48 w-full overflow-hidden bg-neutral-900">
                  <img
                    src={machine.photos[0] || "https://images.unsplash.com/photo-1579847188804-ecba0e2ea330?auto=format&fit=crop&w=800&q=80"}
                    alt={machine.makeModel}
                    className="w-full h-full object-cover brightness-95"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-[#c5a880] border border-white/10">
                      {machine.equipmentType}
                    </span>
                    {machine.addedByAdmin && (
                      <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                        Added by RIGR
                      </span>
                    )}
                  </div>

                  {/* Machine Status Pill */}
                  <div className="absolute top-3 right-3">
                    <span
                      className={`text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                        machine.status === "live"
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                          : machine.status === "pending_review"
                          ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                          : "bg-neutral-800 text-neutral-400 border border-white/10"
                      }`}
                    >
                      {machine.status.replace("_", " ")}
                    </span>
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-5 space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-white leading-tight">
                        {machine.makeModel}
                      </h3>
                      <p className="text-xs text-neutral-400 flex items-center gap-1.5 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                        <span>{machine.location}</span>
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-xs font-bold text-white block">
                        {formatINR(machine.monthlyRate)}
                      </span>
                      <span className="text-[10px] text-neutral-500 uppercase">per month</span>
                    </div>
                  </div>

                  {/* Specs & Capacity */}
                  <div className="grid grid-cols-2 gap-2 text-xs text-neutral-300 bg-white/[0.03] p-3 rounded-2xl border border-white/[0.04]">
                    <div>
                      <span className="text-[10px] text-neutral-500 block">Spec / Size</span>
                      <span className="font-medium">{machine.capacity}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-neutral-500 block">Mfg Year</span>
                      <span className="font-medium">{machine.year}</span>
                    </div>
                  </div>

                  {/* Instant Availability Toggle */}
                  <div className="flex items-center justify-between p-3 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
                    <div>
                      <span className="text-xs font-semibold text-white block">
                        Deployment Switch
                      </span>
                      <span className="text-[11px] text-neutral-400">
                        {machine.isAvailable ? "Ready for deployment" : "Currently on site / Busy"}
                      </span>
                    </div>

                    <button
                      onClick={() => toggleAvailability(machine.id)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        machine.isAvailable ? "bg-emerald-500" : "bg-neutral-700"
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          machine.isAvailable ? "translate-x-6" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons (Free Technician & Operator) */}
              <div className="p-5 pt-0 grid grid-cols-2 gap-2">
                {/* Technician Button */}
                <button
                  disabled={!isLive || machine.hasOpenTechnicianRequest}
                  onClick={() => setTechModalMachine(machine)}
                  className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-semibold transition-all ${
                    !isLive
                      ? "bg-white/5 text-neutral-500 cursor-not-allowed"
                      : machine.hasOpenTechnicianRequest
                      ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                      : "bg-[#c5a880]/15 text-[#c5a880] border border-[#c5a880]/30 hover:bg-[#c5a880]/25"
                  }`}
                  title={!isLive ? "List this machine first: add photos, rates & proof of ownership" : ""}
                >
                  <Wrench className="w-3.5 h-3.5" />
                  <span>{machine.hasOpenTechnicianRequest ? "Tech Assigned" : "Free Tech"}</span>
                </button>

                {/* Operator Button */}
                <button
                  disabled={!isLive || machine.hasOpenOperatorRequest}
                  onClick={() => setOperatorModalMachine(machine)}
                  className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-semibold transition-all ${
                    !isLive
                      ? "bg-white/5 text-neutral-500 cursor-not-allowed"
                      : machine.hasOpenOperatorRequest
                      ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                      : "bg-white/10 text-white hover:bg-white/15 border border-white/10"
                  }`}
                  title={!isLive ? "List this machine first: add photos, rates & proof of ownership" : ""}
                >
                  <HardHat className="w-3.5 h-3.5" />
                  <span>{machine.hasOpenOperatorRequest ? "Matching..." : "Get Operator"}</span>
                </button>

                {!isLive && (
                  <div className="col-span-2 text-[10px] text-amber-300/80 text-center pt-1">
                    Buttons activate once KYC & ownership documents are approved.
                  </div>
                )}
              </div>

            </div>
          );
        })}
      </div>

      {/* MODAL: ADD MACHINE */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel max-w-lg w-full p-6 sm:p-8 rounded-3xl border border-white/10 shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#c5a880] tracking-wider">Four-Step Form</span>
                <h3 className="text-xl font-bold text-white">List New Commercial Equipment</h3>
              </div>
              <button onClick={() => setShowAddModal(false)} className="text-neutral-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddMachine} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-neutral-300 font-medium block mb-1">Equipment Type</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                  >
                    <option value="Excavator" className="bg-[#14171c]">Excavator</option>
                    <option value="Backhoe Loader" className="bg-[#14171c]">Backhoe Loader</option>
                    <option value="Hydraulic Crane" className="bg-[#14171c]">Hydraulic Crane</option>
                    <option value="Motor Grader" className="bg-[#14171c]">Motor Grader</option>
                    <option value="Transit Mixer" className="bg-[#14171c]">Transit Mixer</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-neutral-300 font-medium block mb-1">Mfg Year</label>
                  <input
                    type="number"
                    value={newYear}
                    onChange={(e) => setNewYear(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-neutral-300 font-medium block mb-1">Make & Model</label>
                <input
                  type="text"
                  placeholder="e.g. Kobelco SK210 LC"
                  value={newModel}
                  onChange={(e) => setNewModel(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-neutral-300 font-medium block mb-1">Size / Capacity</label>
                  <input
                    type="text"
                    placeholder="e.g. 21 Ton / 1.0 cum"
                    value={newCapacity}
                    onChange={(e) => setNewCapacity(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                  />
                </div>

                <div>
                  <label className="text-xs text-neutral-300 font-medium block mb-1">Current Parking City</label>
                  <input
                    type="text"
                    placeholder="e.g. Manesar, HR"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-neutral-300 font-medium block mb-1">Monthly Base Rate (₹ INR)</label>
                <input
                  type="number"
                  placeholder="240000"
                  value={newRate}
                  onChange={(e) => setNewRate(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                  required
                />
                <span className="text-[10px] text-neutral-500 mt-1 block">
                  Diesel, operator accommodation, and transportation are excluded and billed to renter separately.
                </span>
              </div>

              {/* Upload Proof */}
              <div className="p-3 rounded-xl bg-white/[0.02] border border-dashed border-white/20 text-center">
                <UploadCloud className="w-6 h-6 text-neutral-400 mx-auto mb-1" />
                <span className="text-xs text-white font-medium block">Upload RC or Insurance Copy</span>
                <span className="text-[10px] text-neutral-500">Proof of ownership mandatory for review</span>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="text-xs text-neutral-400 hover:text-white px-4 py-2"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-white text-[#0c0d0f] font-bold text-xs px-5 py-2.5 rounded-full hover:bg-neutral-200"
                >
                  Submit for Approval
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: REQUEST FREE TECHNICIAN */}
      {techModalMachine && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel max-w-md w-full p-6 rounded-3xl border border-white/10 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#c5a880] tracking-wider">Free Service · 48h SLA</span>
                <h3 className="text-lg font-bold text-white">Request RIGR Technician</h3>
              </div>
              <button onClick={() => setTechModalMachine(null)} className="text-neutral-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-white/5 p-3 rounded-2xl border border-white/5 text-xs">
              <span className="text-neutral-400 block">Machine:</span>
              <span className="font-semibold text-white">{techModalMachine.makeModel} ({techModalMachine.location})</span>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs text-neutral-300 font-medium block mb-1">Issue Category</label>
                <select
                  value={techProblem}
                  onChange={(e) => setTechProblem(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                >
                  <option value="Engine" className="bg-[#14171c]">Engine Overheating / Knocking</option>
                  <option value="Hydraulics" className="bg-[#14171c]">Hydraulic Pump / Cylinder Pressure Drop</option>
                  <option value="Electrical" className="bg-[#14171c]">Electrical / Starter / Sensor Error</option>
                  <option value="Undercarriage" className="bg-[#14171c]">Track Chain / Sprocket Wear</option>
                  <option value="Other" className="bg-[#14171c]">Other Mechanical Failure</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-neutral-300 font-medium block mb-1">Problem Description</label>
                <textarea
                  rows={3}
                  value={techDesc}
                  onChange={(e) => setTechDesc(e.target.value)}
                  placeholder="Describe breakdown symptoms (checked by moderation agent: do not share contact details)"
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                />
              </div>

              <div>
                <label className="text-xs text-neutral-300 font-medium block mb-1">Urgency</label>
                <div className="grid grid-cols-3 gap-2">
                  {(["Today", "Within 3 days", "Planned"] as const).map((urg) => (
                    <button
                      key={urg}
                      type="button"
                      onClick={() => setTechUrgency(urg)}
                      className={`py-2 text-xs rounded-xl border transition-all ${
                        techUrgency === urg
                          ? "bg-[#c5a880] text-[#0c0d0f] font-bold border-[#c5a880]"
                          : "bg-white/5 border-white/10 text-neutral-400"
                      }`}
                    >
                      {urg}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-white/[0.08]">
              <button
                onClick={() => setTechModalMachine(null)}
                className="text-xs text-neutral-400 hover:text-white px-3 py-2"
              >
                Cancel
              </button>
              <button
                onClick={submitTechnicianRequest}
                className="bg-white text-[#0c0d0f] font-bold text-xs px-5 py-2.5 rounded-full hover:bg-neutral-200"
              >
                Confirm Dispatch
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: REQUEST OPERATOR */}
      {operatorModalMachine && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel max-w-md w-full p-6 rounded-3xl border border-white/10 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#c5a880] tracking-wider">Zero Sourcing Fee</span>
                <h3 className="text-lg font-bold text-white">Source Qualified Operator</h3>
              </div>
              <button onClick={() => setOperatorModalMachine(null)} className="text-neutral-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-white/5 p-3 rounded-2xl border border-white/5 text-xs">
              <span className="text-neutral-400 block">Equipment:</span>
              <span className="font-semibold text-white">{operatorModalMachine.makeModel}</span>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-neutral-300 font-medium block mb-1">Shift Type</label>
                  <select
                    value={operatorShift}
                    onChange={(e) => setOperatorShift(e.target.value as any)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  >
                    <option value="Day" className="bg-[#14171c]">Day (8-10h)</option>
                    <option value="Night" className="bg-[#14171c]">Night Shift</option>
                    <option value="12 Hours" className="bg-[#14171c]">Continuous 12h</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-neutral-300 font-medium block mb-1">Duration</label>
                  <input
                    type="text"
                    value={operatorDuration}
                    onChange={(e) => setOperatorDuration(e.target.value)}
                    placeholder="e.g. 2 Months"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-neutral-300 font-medium block mb-1">Language</label>
                <div className="grid grid-cols-3 gap-2">
                  {(["Hindi", "English", "Either"] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setOperatorLanguage(lang)}
                      className={`py-2 text-xs rounded-xl border transition-all ${
                        operatorLanguage === lang
                          ? "bg-[#c5a880] text-[#0c0d0f] font-bold border-[#c5a880]"
                          : "bg-white/5 border-white/10 text-neutral-400"
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <p className="text-[11px] text-neutral-400 leading-normal">
              RIGR introduces vetted operators with valid commercial licenses. The owner negotiates and pays monthly salary directly.
            </p>

            <div className="flex justify-end gap-3 pt-3 border-t border-white/[0.08]">
              <button
                onClick={() => setOperatorModalMachine(null)}
                className="text-xs text-neutral-400 hover:text-white px-3 py-2"
              >
                Cancel
              </button>
              <button
                onClick={submitOperatorRequest}
                className="bg-white text-[#0c0d0f] font-bold text-xs px-5 py-2.5 rounded-full hover:bg-neutral-200"
              >
                Submit Operator Request
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
