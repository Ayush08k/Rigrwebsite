"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/landing/Navbar";
import { validatePAN, validateGSTIN } from "@/lib/validators";
import { ALIAS_POOL } from "@/lib/mockStore";
import {
  ShieldCheck,
  CheckCircle2,
  FileText,
  UploadCloud,
  ArrowRight,
  ArrowLeft,
  Smartphone,
  RefreshCw,
  Sparkles,
  AlertCircle
} from "lucide-react";

export default function OnboardingPage() {
  const router = useRouter();

  // Step Tracker: 1 = Phone & OTP, 2 = Entity & Tax ID, 3 = Document Uploads, 4 = Alias Selection, 5 = Review Submitted
  const [step, setStep] = useState<number>(1);

  // Form State
  const [phone, setPhone] = useState<string>("9818012345");
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const [otp, setOtp] = useState<string>("");
  const [otpError, setOtpError] = useState<string>("");

  const [businessName, setBusinessName] = useState<string>("Apex Infra Haulers LLP");
  const [pan, setPan] = useState<string>("AABCA1234F");
  const [gstin, setGstin] = useState<string>("07AABCA1234F1Z8");
  const [email, setEmail] = useState<string>("fleet@apexinfra.in");
  const [taxError, setTaxError] = useState<string>("");

  const [docs, setDocs] = useState<{ [key: string]: string }>({
    panDoc: "PAN_Card_ApexInfra.pdf",
    gstDoc: "GST_Registration_Certificate.pdf",
    bankDoc: "Cancelled_Cheque_HDFC.pdf",
    addressDoc: "Electricity_Bill_Yard.pdf",
  });

  // Alias state: select from 3 offered, can refresh up to 2 times (total 9)
  const [aliasBatchIndex, setAliasBatchIndex] = useState<number>(0);
  const [selectedAlias, setSelectedAlias] = useState<string>("");

  const availableAliases = ALIAS_POOL.slice(aliasBatchIndex * 3, (aliasBatchIndex + 1) * 3);

  // Send / Verify OTP
  const handleSendOtp = () => {
    if (!phone || phone.length < 10) {
      setOtpError("Please enter a valid 10-digit mobile number");
      return;
    }
    setOtpError("");
    setOtpSent(true);
    setOtp("7890"); // Simulated OTP for instant test
  };

  const handleVerifyOtp = () => {
    if (otp !== "7890" && otp.length !== 4) {
      setOtpError("Incorrect verification code. (Hint: Use 7890 for quick test)");
      return;
    }
    setOtpError("");
    setStep(2);
  };

  // Validate Step 2 (PAN & GSTIN)
  const handleValidateTax = () => {
    setTaxError("");
    if (!businessName.trim()) {
      setTaxError("Please enter registered business name");
      return;
    }
    const panCheck = validatePAN(pan);
    if (!panCheck.valid) {
      setTaxError(panCheck.message || "Invalid PAN");
      return;
    }
    const gstCheck = validateGSTIN(gstin, pan);
    if (!gstCheck.valid) {
      setTaxError(gstCheck.message || "Invalid GSTIN");
      return;
    }
    setStep(3);
  };

  // Move from Docs to Alias
  const handleDocsDone = () => {
    setStep(4);
    if (!selectedAlias && availableAliases.length > 0) {
      setSelectedAlias(availableAliases[0]);
    }
  };

  // Refresh Aliases
  const handleRefreshAliases = () => {
    if (aliasBatchIndex < 2) {
      setAliasBatchIndex(aliasBatchIndex + 1);
    } else {
      setAliasBatchIndex(0);
    }
  };

  // Complete Submission
  const handleFinishKyc = () => {
    if (!selectedAlias) {
      setSelectedAlias("Steel Rhino");
    }
    setStep(5);
  };

  return (
    <div className="min-h-screen bg-[#0c0d0f] text-[#f3f4f6]">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 py-12">
        
        {/* Step Indicator */}
        <div className="mb-10">
          <div className="flex items-center justify-between text-xs text-neutral-400 mb-3">
            <span className={step >= 1 ? "text-white font-semibold" : ""}>1. WhatsApp OTP</span>
            <span className={step >= 2 ? "text-white font-semibold" : ""}>2. Tax & Entity</span>
            <span className={step >= 3 ? "text-white font-semibold" : ""}>3. Documents</span>
            <span className={step >= 4 ? "text-white font-semibold" : ""}>4. Alias Choice</span>
            <span className={step >= 5 ? "text-[#c5a880] font-semibold" : ""}>5. Approval</span>
          </div>
          <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-[#c5a880] to-white h-full transition-all duration-300"
              style={{ width: `${(step / 5) * 100}%` }}
            />
          </div>
        </div>

        {/* CONTAINER */}
        <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-white/[0.08] shadow-2xl relative">
          
          {/* STEP 1: MOBILE & OTP */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#c5a880] font-semibold">
                  Step 1 of 4
                </span>
                <h2 className="text-2xl font-bold text-white tracking-tight mt-1">
                  Owner WhatsApp Verification
                </h2>
                <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                  We use WhatsApp OTP for secure, spam-free equipment notifications and deployment payment updates.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs text-neutral-300 font-medium block mb-1.5">
                    Registered Mobile Number
                  </label>
                  <div className="flex gap-2">
                    <span className="bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-neutral-300 flex items-center font-mono">
                      +91
                    </span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98180 12345"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                    />
                    {!otpSent ? (
                      <button
                        onClick={handleSendOtp}
                        className="bg-white text-[#0c0d0f] font-semibold text-xs px-5 py-2.5 rounded-xl hover:bg-neutral-200 transition-all shrink-0"
                      >
                        Send OTP
                      </button>
                    ) : (
                      <button
                        onClick={handleSendOtp}
                        className="bg-white/10 text-white text-xs px-3 py-2.5 rounded-xl hover:bg-white/20 transition-all shrink-0"
                      >
                        Resend
                      </button>
                    )}
                  </div>
                </div>

                {otpSent && (
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-neutral-300">Enter 4-Digit Code (Sent on WhatsApp)</span>
                      <span className="text-[11px] text-[#c5a880] font-mono">Demo code: 7890</span>
                    </div>
                    <input
                      type="text"
                      maxLength={4}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      placeholder="• • • •"
                      className="w-full text-center tracking-[1em] font-mono text-lg bg-white/5 border border-white/10 rounded-xl py-3 text-white focus:outline-none focus:border-[#c5a880]"
                    />
                  </div>
                )}

                {otpError && (
                  <div className="flex items-center gap-2 text-rose-400 text-xs">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{otpError}</span>
                  </div>
                )}
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  onClick={handleVerifyOtp}
                  disabled={!otpSent}
                  className="bg-white disabled:opacity-40 text-[#0c0d0f] font-bold text-xs px-6 py-3 rounded-full hover:bg-neutral-200 transition-all flex items-center gap-2"
                >
                  <span>Verify & Proceed</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: BUSINESS & TAX VALIDATION */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#c5a880] font-semibold">
                  Step 2 of 4
                </span>
                <h2 className="text-2xl font-bold text-white tracking-tight mt-1">
                  Business Entity & Tax Credentials
                </h2>
                <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                  Only verified commercial equipment owners trade on RIGR. Characters 3 to 12 of your GSTIN must match your PAN.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-xs text-neutral-300 font-medium block mb-1.5">
                    Registered Business / Firm Name
                  </label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Acre Terra Earthmovers LLP"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                  />
                  <span className="text-[10px] text-neutral-500 mt-1 block">
                    Seen by RIGR administrators only; never visible to other owners.
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-neutral-300 font-medium block mb-1.5">
                      Business PAN (10 Characters)
                    </label>
                    <input
                      type="text"
                      maxLength={10}
                      value={pan}
                      onChange={(e) => setPan(e.target.value.toUpperCase())}
                      placeholder="AAACT1234F"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white font-mono uppercase focus:outline-none focus:border-[#c5a880]"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-neutral-300 font-medium block mb-1.5">
                      GSTIN (15 Characters)
                    </label>
                    <input
                      type="text"
                      maxLength={15}
                      value={gstin}
                      onChange={(e) => setGstin(e.target.value.toUpperCase())}
                      placeholder="07AAACT1234F1Z5"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white font-mono uppercase focus:outline-none focus:border-[#c5a880]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-neutral-300 font-medium block mb-1.5">
                    Official Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="fleet@company.in"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                  />
                </div>

                {taxError && (
                  <div className="flex items-center gap-2 text-rose-400 text-xs p-3 rounded-xl bg-rose-500/10 border border-rose-500/20">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{taxError}</span>
                  </div>
                )}
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-white/[0.06]">
                <button
                  onClick={() => setStep(1)}
                  className="text-xs text-neutral-400 hover:text-white flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
                <button
                  onClick={handleValidateTax}
                  className="bg-white text-[#0c0d0f] font-bold text-xs px-6 py-3 rounded-full hover:bg-neutral-200 transition-all flex items-center gap-2"
                >
                  <span>Verify Tax IDs</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: DOCUMENT UPLOAD */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#c5a880] font-semibold">
                  Step 3 of 4
                </span>
                <h2 className="text-2xl font-bold text-white tracking-tight mt-1">
                  Upload Verification Proofs
                </h2>
                <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                  Stored securely in private, encrypted storage per the Digital Personal Data Protection Act (DPDP 2023). Only reviewed by authorized KYC admins.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Doc 1 */}
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-[#c5a880]">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-white">PAN Card Copy</h4>
                      <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> {docs.panDoc}
                      </span>
                    </div>
                  </div>
                  <button className="text-[11px] text-neutral-400 hover:text-white">Replace</button>
                </div>

                {/* Doc 2 */}
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-[#c5a880]">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-white">GST Certificate</h4>
                      <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> {docs.gstDoc}
                      </span>
                    </div>
                  </div>
                  <button className="text-[11px] text-neutral-400 hover:text-white">Replace</button>
                </div>

                {/* Doc 3 */}
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-[#c5a880]">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-white">Cancelled Cheque / Bank Proof</h4>
                      <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> {docs.bankDoc}
                      </span>
                    </div>
                  </div>
                  <button className="text-[11px] text-neutral-400 hover:text-white">Replace</button>
                </div>

                {/* Doc 4 */}
                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-[#c5a880]">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-white">Yard / Office Address Proof</h4>
                      <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> {docs.addressDoc}
                      </span>
                    </div>
                  </div>
                  <button className="text-[11px] text-neutral-400 hover:text-white">Replace</button>
                </div>

              </div>

              <div className="text-[11px] text-neutral-500 bg-white/[0.02] p-3 rounded-xl border border-white/[0.04]">
                Accepts JPG, PNG or PDF up to 5 MB per file. By proceeding, you declare all equipment listed is free of legal disputes and under active company ownership.
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-white/[0.06]">
                <button
                  onClick={() => setStep(2)}
                  className="text-xs text-neutral-400 hover:text-white flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
                <button
                  onClick={handleDocsDone}
                  className="bg-white text-[#0c0d0f] font-bold text-xs px-6 py-3 rounded-full hover:bg-neutral-200 transition-all flex items-center gap-2"
                >
                  <span>Select Community Alias</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: COMMUNITY ALIAS PICKER */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#c5a880] font-semibold">
                  Step 4 of 4
                </span>
                <h2 className="text-2xl font-bold text-white tracking-tight mt-1">
                  Pick Your Anonymous Alias
                </h2>
                <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                  Every owner receives one alias. This is the <strong>only identity other fleet owners will ever see</strong> in the community forum.
                </p>
              </div>

              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {availableAliases.map((aliasName) => (
                    <div
                      key={aliasName}
                      onClick={() => setSelectedAlias(aliasName)}
                      className={`p-4 rounded-2xl border text-center cursor-pointer transition-all ${
                        selectedAlias === aliasName
                          ? "bg-[#c5a880]/15 border-[#c5a880] ring-1 ring-[#c5a880]"
                          : "bg-white/5 border-white/10 hover:border-white/20"
                      }`}
                    >
                      <span className="text-xs text-neutral-400 block mb-1">Proposed Alias</span>
                      <h4 className="text-sm font-bold text-white tracking-wide">
                        {aliasName}
                      </h4>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-[11px] text-neutral-500">
                    Showing batch {aliasBatchIndex + 1} of 3 (9 held aliases)
                  </span>
                  <button
                    onClick={handleRefreshAliases}
                    className="text-xs text-[#c5a880] hover:underline flex items-center gap-1.5"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Show 3 More Names</span>
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed">
                <strong>Anonymity Guarantee:</strong> Your real company name ({businessName}) and contact details remain strictly isolated. Only RIGR administrators see your identity for KYC verification and order contracts.
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-white/[0.06]">
                <button
                  onClick={() => setStep(3)}
                  className="text-xs text-neutral-400 hover:text-white flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
                <button
                  onClick={handleFinishKyc}
                  className="bg-white text-[#0c0d0f] font-bold text-xs px-8 py-3.5 rounded-full hover:bg-neutral-200 transition-all flex items-center gap-2 shadow-xl"
                >
                  <span>Submit Application</span>
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: PENDING REVIEW STATUS */}
          {step === 5 && (
            <div className="text-center py-6 space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="max-w-md mx-auto">
                <span className="text-xs uppercase tracking-widest text-[#c5a880] font-semibold">
                  Application Under KYC Review
                </span>
                <h2 className="text-2xl font-bold text-white tracking-tight mt-1 mb-2">
                  Welcome aboard, {selectedAlias}!
                </h2>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  Your business credentials ({businessName}) have been queued for administrative verification against the public GST portal. You will receive an alert as soon as your account is approved.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] max-w-sm mx-auto text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Assigned Alias:</span>
                  <span className="text-white font-semibold">{selectedAlias}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">PAN & GSTIN:</span>
                  <span className="text-white font-mono">{pan} · {gstin.substring(0, 5)}...</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Status:</span>
                  <span className="text-amber-400 font-medium">Pending Review</span>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href="/dashboard/equipment"
                  className="w-full sm:w-auto bg-white text-[#0c0d0f] font-bold text-xs px-6 py-3 rounded-full hover:bg-neutral-200 transition-all"
                >
                  Preview Owner Dashboard
                </Link>
                <Link
                  href="/admin"
                  className="w-full sm:w-auto glass-pill text-white text-xs px-6 py-3 rounded-full hover:bg-white/10 transition-all"
                >
                  Switch to Admin Review Portal
                </Link>
              </div>
            </div>
          )}

        </div>

      </main>
    </div>
  );
}
