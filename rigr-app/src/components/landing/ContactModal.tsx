"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  Send,
  CheckCircle2,
  User,
  Phone,
  Mail,
  Building2,
  MapPin,
  Sparkles,
  Truck,
  Plus,
  Trash2
} from "lucide-react";
import { Machine } from "@/lib/mockStore";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedMachines?: Machine[];
  onRemoveMachine?: (machineId: string) => void;
  onAddMoreMachines?: () => void;
}

export function ContactModal({
  isOpen,
  onClose,
  selectedMachines = [],
  onRemoveMachine,
  onAddMoreMachines,
}: ContactModalProps) {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [companyAddress, setCompanyAddress] = useState("");

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  if (!isOpen) return null;

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
      setIsClosing(false);
      setIsSubmitted(false);
    }, 250);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !number || !email || !companyName || !companyAddress) return;

    setIsSubmitted(true);
    setTimeout(() => {
      handleClose();
      setName("");
      setNumber("");
      setEmail("");
      setCompanyName("");
      setCompanyAddress("");
    }, 2400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Frosted Glass Backdrop */}
      <div
        onClick={handleClose}
        className={`fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity duration-300 ${
          isClosing ? "backdrop-out" : "backdrop-in"
        }`}
      />

      {/* Modal Dialog Card */}
      <div
        className={`relative z-10 w-full max-w-lg p-6 sm:p-8 rounded-3xl bg-[#14171d]/95 backdrop-blur-2xl border border-white/15 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto ${
          isClosing ? "menu-drawer-out" : "menu-drawer-in"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-white/5 border border-[#c5a880]/30 flex items-center justify-center text-[#c5a880]">
              <Truck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                Request Machinery Consultant
              </h3>
              <p className="text-[11px] text-neutral-400">
                Direct deployment inquiry &amp; technician coordination.
              </p>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Selected Machinery Attachment Strip */}
        {selectedMachines.length > 0 && (
          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[11px] uppercase tracking-wider text-[#c5a880] font-bold flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5" />
                Attached Machinery ({selectedMachines.length})
              </span>

              {onAddMoreMachines && (
                <button
                  type="button"
                  onClick={onAddMoreMachines}
                  className="text-[11px] text-[#c5a880] hover:underline flex items-center gap-1 font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add More Machinery</span>
                </button>
              )}
            </div>

            <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
              {selectedMachines.map((m) => (
                <div
                  key={m.id}
                  className="flex items-center justify-between p-2 rounded-xl bg-white/5 border border-white/5 text-xs"
                >
                  <div className="flex items-center gap-2 overflow-hidden">
                    <div className="w-7 h-7 rounded-lg overflow-hidden bg-neutral-900 shrink-0">
                      <img
                        src={m.photos[0]}
                        alt={m.makeModel}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="truncate">
                      <span className="font-semibold text-white truncate block">
                        {m.makeModel}
                      </span>
                      <span className="text-[10px] text-neutral-400">
                        {m.equipmentType} · {m.location}
                      </span>
                    </div>
                  </div>

                  {onRemoveMachine && (
                    <button
                      type="button"
                      onClick={() => onRemoveMachine(m.id)}
                      className="p-1.5 text-neutral-400 hover:text-rose-400 transition-colors shrink-0"
                      title="Remove this machinery"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Form Body or Success State */}
        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {/* Full Name */}
            <div>
              <label className="text-xs text-neutral-300 font-medium block mb-1">
                Your Full Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ramesh Chandra"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                />
              </div>
            </div>

            {/* Mobile Number & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-neutral-300 font-medium block mb-1">
                  Mobile Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
                  <input
                    type="tel"
                    required
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                    placeholder="+91 98180 12345"
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-neutral-300 font-medium block mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.in"
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                  />
                </div>
              </div>
            </div>

            {/* Company Name */}
            <div>
              <label className="text-xs text-neutral-300 font-medium block mb-1">
                Company / Business Name *
              </label>
              <div className="relative">
                <Building2 className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Apex Infra Fleet Pvt Ltd"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                />
              </div>
            </div>

            {/* Company Address */}
            <div>
              <label className="text-xs text-neutral-300 font-medium block mb-1">
                Company / Yard Address *
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
                <textarea
                  rows={2}
                  required
                  value={companyAddress}
                  onChange={(e) => setCompanyAddress(e.target.value)}
                  placeholder="e.g. Plot 42, Sector 8 Industrial Area, Manesar, Haryana 122050"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 rounded-full text-xs text-neutral-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-white text-[#0c0d0f] font-bold text-xs px-6 py-2.5 rounded-full hover:bg-neutral-200 transition-all flex items-center gap-2 shadow-lg"
              >
                <span>Submit Consultant Request</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        ) : (
          <div className="text-center py-8 space-y-4 relative overflow-hidden">
            {/* Animated Celebration Container with Ring Pulse and Floating Sparkles */}
            <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
              
              {/* Outer expanding energy rings */}
              <div className="absolute inset-0 rounded-full border-2 border-emerald-400/40 animate-ring-expand" />
              <div className="absolute inset-2 rounded-full border border-[#c5a880]/30 animate-ping opacity-30" />
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-emerald-500/20 via-[#c5a880]/15 to-transparent blur-md" />

              {/* Floating Sparkles around the check icon */}
              <div className="absolute -top-1 -right-1 text-[#c5a880] animate-sparkle-1">
                <Sparkles className="w-5 h-5 fill-current drop-shadow-[0_0_8px_rgba(197,168,128,0.8)]" />
              </div>
              <div className="absolute -bottom-2 -left-2 text-emerald-400 animate-sparkle-2">
                <Sparkles className="w-4 h-4 fill-current drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              </div>
              <div className="absolute top-2 -left-3 text-[#c5a880] animate-sparkle-3">
                <Sparkles className="w-3.5 h-3.5 fill-current" />
              </div>
              <div className="absolute -bottom-1 right-2 text-amber-300 animate-sparkle-4">
                <Sparkles className="w-3 h-3 fill-current" />
              </div>

              {/* Core animated checkmark disc */}
              <div className="relative w-16 h-16 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 text-black flex items-center justify-center shadow-[0_0_25px_rgba(16,185,129,0.5)] animate-check-pop">
                <CheckCircle2 className="w-9 h-9 stroke-[2.5]" />
              </div>
            </div>

            <div className="space-y-1.5 animate-fade-slide">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[11px] font-semibold">
                <Sparkles className="w-3 h-3" />
                <span>Verified Deployment Inquiry</span>
              </div>
              <h4 className="text-xl font-bold text-white tracking-tight">
                Consultant Request Received!
              </h4>
              <p className="text-xs text-neutral-300 max-w-sm mx-auto leading-relaxed pt-1">
                Thank you, <strong className="text-white">{name}</strong>! We have attached your inquiry for{" "}
                <strong className="text-[#c5a880]">{companyName}</strong>
                {selectedMachines.length > 0 && (
                  <span> regarding <strong className="text-white">{selectedMachines.map(m => m.makeModel).join(", ")}</strong></span>
                )}.
              </p>
              <p className="text-[11px] text-neutral-400 max-w-xs mx-auto">
                Our heavy commercial coordinator will contact you at <span className="text-white font-mono">{number}</span> within 2 hours.
              </p>
            </div>

            <div className="pt-3">
              <button
                type="button"
                onClick={handleClose}
                className="bg-white/10 hover:bg-white/20 border border-white/15 text-white font-semibold text-xs px-6 py-2 rounded-full transition-all"
              >
                Close &amp; Return to Listings
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
