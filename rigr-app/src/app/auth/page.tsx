"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/landing/Navbar";
import {
  ShieldCheck,
  Mail,
  Lock,
  User,
  Phone,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowRight,
  Eye,
  EyeOff,
  RefreshCw,
  Truck,
  Sparkles
} from "lucide-react";

export default function AuthPage() {
  const router = useRouter();
  
  // Tab Mode: 'login' | 'register' | 'forgot'
  const [mode, setMode] = useState<"login" | "register" | "forgot">("login");

  // ==================== LOGIN STATE ====================
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [loginError, setLoginError] = useState("");

  // ==================== FORGOT PASSWORD STATE ====================
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotSubmitted, setForgotSubmitted] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(60);
  const [timerActive, setTimerActive] = useState(false);

  // 1-minute countdown timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timerActive && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0) {
      setTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [timerActive, timerSeconds]);

  const handleSendResetEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setForgotSubmitted(true);
    setTimerSeconds(60);
    setTimerActive(true);
  };

  const handleResendOtp = () => {
    if (timerSeconds === 0) {
      setTimerSeconds(60);
      setTimerActive(true);
    }
  };

  // ==================== REGISTER STATE ====================
  // Required: email, name, number, number verification, email verification, location, gst, captcha, acknowledge checkbox, password, re-enter password
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [emailOtp, setEmailOtp] = useState("");
  const [emailVerified, setEmailVerified] = useState(false);
  const [emailOtpSent, setEmailOtpSent] = useState(false);

  const [regPhone, setRegPhone] = useState("");
  const [phoneOtp, setPhoneOtp] = useState("");
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);

  const [regLocation, setRegLocation] = useState("");
  const [regGst, setRegGst] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");
  const [showRegPassword, setShowRegPassword] = useState(false);

  const [captchaCode, setCaptchaCode] = useState("7X9R");
  const [captchaInput, setCaptchaInput] = useState("");
  const [acknowledged, setAcknowledged] = useState(false);
  const [regError, setRegError] = useState("");
  const [regSuccess, setRegSuccess] = useState(false);

  // Generate random 4-char captcha
  const generateCaptcha = () => {
    const chars = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
    let code = "";
    for (let i = 0; i < 4; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaCode(code);
  };

  // Verification triggers
  const sendEmailOtp = () => {
    if (!regEmail.includes("@")) {
      setRegError("Please enter a valid email to verify");
      return;
    }
    setRegError("");
    setEmailOtpSent(true);
    setEmailOtp("4589"); // simulated test code
  };

  const verifyEmailCode = () => {
    if (emailOtp === "4589" || emailOtp.length === 4) {
      setEmailVerified(true);
      setRegError("");
    } else {
      setRegError("Incorrect Email verification code (use 4589 for test)");
    }
  };

  const sendPhoneOtp = () => {
    if (regPhone.length < 10) {
      setRegError("Please enter a 10-digit phone number");
      return;
    }
    setRegError("");
    setPhoneOtpSent(true);
    setPhoneOtp("7890"); // simulated test code
  };

  const verifyPhoneCode = () => {
    if (phoneOtp === "7890" || phoneOtp.length === 4) {
      setPhoneVerified(true);
      setRegError("");
    } else {
      setRegError("Incorrect Phone OTP (use 7890 for test)");
    }
  };

  // Handle Login Submission
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      setLoginError("Please enter both email and password");
      return;
    }
    setLoginError("");
    // Redirect to Admin Console
    router.push("/admin");
  };

  // Handle Registration Submission
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError("");

    if (!regName.trim()) {
      setRegError("Full legal or business name is required");
      return;
    }
    if (!emailVerified) {
      setRegError("Please verify your email address");
      return;
    }
    if (!phoneVerified) {
      setRegError("Please verify your mobile number with OTP");
      return;
    }
    if (!regLocation.trim()) {
      setRegError("Operational Yard / Hub location is required");
      return;
    }
    if (!regGst.trim()) {
      setRegError("GSTIN number is required (e.g. 07AAACT1234F1Z5)");
      return;
    }
    if (regPassword.length < 6) {
      setRegError("Password must be at least 6 characters");
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setRegError("Passwords do not match");
      return;
    }
    if (captchaInput.toUpperCase() !== captchaCode) {
      setRegError("Incorrect CAPTCHA code. Please re-enter.");
      return;
    }
    if (!acknowledged) {
      setRegError("Please agree to the Terms & Conditions and Vehicle Registration policy");
      return;
    }

    setRegSuccess(true);
    setTimeout(() => {
      // Redirect to Vehicle Registration / Admin Panel
      router.push("/admin");
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-[#0c0d0f] text-[#f3f4f6]">
      <Navbar />

      <main className="max-w-2xl mx-auto px-4 py-8 sm:py-12">
        
        {/* Top Header Card */}
        <div className="text-center mb-8 space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#c5a880] mx-auto shadow-lg">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            {mode === "login"
              ? "Admin & Fleet Portal Login"
              : mode === "register"
              ? "Register New Fleet Partner"
              : "Reset Account Password"}
          </h1>
          <p className="text-xs text-neutral-400 max-w-md mx-auto">
            {mode === "login"
              ? "Sign in to manage fleet listings, operator dispatches, technician requests, and parking reservations."
              : mode === "register"
              ? "Complete verification to register your machinery fleet and commercial vehicles under RIGR."
              : "Enter your registered email to receive a secure password recovery link."}
          </p>

          {/* Mode Switcher Tabs */}
          <div className="pt-4 flex items-center justify-center gap-2">
            <button
              onClick={() => { setMode("login"); setLoginError(""); }}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all ${
                mode === "login"
                  ? "bg-white text-[#0c0d0f] shadow-md"
                  : "glass-pill text-neutral-400 hover:text-white"
              }`}
            >
              Partner Login
            </button>
            <button
              onClick={() => { setMode("register"); setRegError(""); }}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all ${
                mode === "register"
                  ? "bg-white text-[#0c0d0f] shadow-md"
                  : "glass-pill text-neutral-400 hover:text-white"
              }`}
            >
              New Registration
            </button>
          </div>
        </div>

        {/* CONTAINER CARD */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/[0.08] shadow-2xl relative">
          
          {/* ========================================================= */}
          {/* 1. LOGIN FORM                                             */}
          {/* ========================================================= */}
          {mode === "login" && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-xs text-neutral-300 font-medium block mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="partner@fleet.in"
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs text-neutral-300 font-medium">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => { setMode("forgot"); setForgotSubmitted(false); }}
                    className="text-xs text-[#c5a880] hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
                  <input
                    type={showLoginPassword ? "text" : "password"}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-10 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    className="text-neutral-400 hover:text-white absolute right-3.5 top-3"
                  >
                    {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {loginError && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-white text-[#0c0d0f] font-bold text-xs py-3 rounded-full hover:bg-neutral-200 transition-all flex items-center justify-center gap-2 shadow-lg pt-3"
              >
                <span>Sign In to Admin Console</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <div className="text-center pt-2">
                <span className="text-xs text-neutral-400">
                  New equipment owner?{" "}
                  <button
                    type="button"
                    onClick={() => setMode("register")}
                    className="text-[#c5a880] hover:underline font-semibold"
                  >
                    Register your vehicle &amp; fleet
                  </button>
                </span>
              </div>
            </form>
          )}

          {/* ========================================================= */}
          {/* 2. FORGOT PASSWORD (WITH 1-MINUTE TIMER)                  */}
          {/* ========================================================= */}
          {mode === "forgot" && (
            <div className="space-y-5">
              {!forgotSubmitted ? (
                <form onSubmit={handleSendResetEmail} className="space-y-4">
                  <div>
                    <label className="text-xs text-neutral-300 font-medium block mb-1.5">
                      Enter Registered Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
                      <input
                        type="email"
                        required
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        placeholder="fleet@company.in"
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-white text-[#0c0d0f] font-bold text-xs py-3 rounded-full hover:bg-neutral-200 transition-all flex items-center justify-center gap-2 shadow-lg"
                  >
                    <span>Send Password Reset Link</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              ) : (
                <div className="text-center space-y-4 py-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Reset Link Dispatched</h3>
                    <p className="text-xs text-neutral-300 mt-1">
                      We have sent password instructions to <strong>{forgotEmail}</strong>.
                    </p>
                  </div>

                  {/* 1-Minute Countdown Timer */}
                  <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] max-w-sm mx-auto space-y-2">
                    <div className="flex items-center justify-center gap-2 text-xs text-neutral-400">
                      <Clock className="w-4 h-4 text-[#c5a880]" />
                      <span>Resend link available in:</span>
                      <span className="font-mono font-bold text-white text-sm">
                        00:{timerSeconds < 10 ? `0${timerSeconds}` : timerSeconds}
                      </span>
                    </div>

                    <button
                      type="button"
                      disabled={timerSeconds > 0}
                      onClick={handleResendOtp}
                      className="text-xs text-[#c5a880] disabled:text-neutral-600 disabled:cursor-not-allowed hover:underline font-semibold"
                    >
                      Resend Reset Email
                    </button>
                  </div>
                </div>
              )}

              <div className="text-center pt-2 border-t border-white/[0.06]">
                <button
                  type="button"
                  onClick={() => setMode("login")}
                  className="text-xs text-neutral-400 hover:text-white"
                >
                  ← Back to Login
                </button>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* 3. NEW CUSTOMER / VEHICLE REGISTRATION FORM               */}
          {/* ========================================================= */}
          {mode === "register" && (
            <form onSubmit={handleRegister} className="space-y-4">
              
              {/* Legal Name */}
              <div>
                <label className="text-xs text-neutral-300 font-medium block mb-1">
                  Full Name / Company Representative Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="e.g. Ramesh Chandra Sharma"
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                  />
                </div>
              </div>

              {/* Email with in-line verification */}
              <div>
                <label className="text-xs text-neutral-300 font-medium block mb-1">
                  Official Email Address *
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Mail className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
                    <input
                      type="email"
                      required
                      value={regEmail}
                      onChange={(e) => { setRegEmail(e.target.value); setEmailVerified(false); }}
                      placeholder="fleet@company.in"
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                    />
                  </div>
                  {!emailVerified ? (
                    <button
                      type="button"
                      onClick={sendEmailOtp}
                      className="bg-white/10 hover:bg-white/15 text-white text-xs px-3.5 py-2 rounded-xl border border-white/10 shrink-0 font-medium"
                    >
                      {emailOtpSent ? "Resend" : "Send Code"}
                    </button>
                  ) : (
                    <span className="flex items-center gap-1 text-emerald-400 text-xs px-2 shrink-0 font-medium">
                      <CheckCircle2 className="w-4 h-4" /> Verified
                    </span>
                  )}
                </div>

                {emailOtpSent && !emailVerified && (
                  <div className="mt-2 flex gap-2 items-center bg-white/[0.02] p-2 rounded-xl border border-white/[0.06]">
                    <span className="text-[11px] text-neutral-400">Email Code:</span>
                    <input
                      type="text"
                      maxLength={4}
                      value={emailOtp}
                      onChange={(e) => setEmailOtp(e.target.value)}
                      placeholder="4589"
                      className="w-24 text-center font-mono text-xs bg-white/5 border border-white/10 rounded-lg py-1 text-white"
                    />
                    <button
                      type="button"
                      onClick={verifyEmailCode}
                      className="bg-white text-[#0c0d0f] text-xs font-semibold px-3 py-1 rounded-lg hover:bg-neutral-200"
                    >
                      Verify
                    </button>
                  </div>
                )}
              </div>

              {/* Phone with in-line verification */}
              <div>
                <label className="text-xs text-neutral-300 font-medium block mb-1">
                  Mobile Number (WhatsApp Verification) *
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Phone className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
                    <input
                      type="tel"
                      required
                      value={regPhone}
                      onChange={(e) => { setRegPhone(e.target.value); setPhoneVerified(false); }}
                      placeholder="98180 12345"
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                    />
                  </div>
                  {!phoneVerified ? (
                    <button
                      type="button"
                      onClick={sendPhoneOtp}
                      className="bg-white/10 hover:bg-white/15 text-white text-xs px-3.5 py-2 rounded-xl border border-white/10 shrink-0 font-medium"
                    >
                      {phoneOtpSent ? "Resend" : "Send OTP"}
                    </button>
                  ) : (
                    <span className="flex items-center gap-1 text-emerald-400 text-xs px-2 shrink-0 font-medium">
                      <CheckCircle2 className="w-4 h-4" /> Verified
                    </span>
                  )}
                </div>

                {phoneOtpSent && !phoneVerified && (
                  <div className="mt-2 flex gap-2 items-center bg-white/[0.02] p-2 rounded-xl border border-white/[0.06]">
                    <span className="text-[11px] text-neutral-400">WhatsApp OTP:</span>
                    <input
                      type="text"
                      maxLength={4}
                      value={phoneOtp}
                      onChange={(e) => setPhoneOtp(e.target.value)}
                      placeholder="7890"
                      className="w-24 text-center font-mono text-xs bg-white/5 border border-white/10 rounded-lg py-1 text-white"
                    />
                    <button
                      type="button"
                      onClick={verifyPhoneCode}
                      className="bg-white text-[#0c0d0f] text-xs font-semibold px-3 py-1 rounded-lg hover:bg-neutral-200"
                    >
                      Verify
                    </button>
                  </div>
                )}
              </div>

              {/* Location & GST */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-neutral-300 font-medium block mb-1">
                    Operating City / Yard Location *
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      required
                      value={regLocation}
                      onChange={(e) => setRegLocation(e.target.value)}
                      placeholder="e.g. Manesar / Gurugram"
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#c5a880]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-neutral-300 font-medium block mb-1">
                    GSTIN Number (15 Characters) *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={15}
                    value={regGst}
                    onChange={(e) => setRegGst(e.target.value.toUpperCase())}
                    placeholder="07AAACT1234F1Z5"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-mono uppercase focus:outline-none focus:border-[#c5a880]"
                  />
                </div>
              </div>

              {/* Password & Confirm Password */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-neutral-300 font-medium block mb-1">
                    Create Password *
                  </label>
                  <input
                    type={showRegPassword ? "text" : "password"}
                    required
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                  />
                </div>

                <div>
                  <label className="text-xs text-neutral-300 font-medium block mb-1">
                    Re-enter Password *
                  </label>
                  <input
                    type={showRegPassword ? "text" : "password"}
                    required
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c5a880]"
                  />
                </div>
              </div>

              {/* CAPTCHA Box */}
              <div>
                <label className="text-xs text-neutral-300 font-medium block mb-1">
                  Security CAPTCHA *
                </label>
                <div className="flex items-center gap-3">
                  <div className="bg-[#1b1c20] border border-white/15 px-4 py-2 rounded-xl tracking-widest font-mono font-bold text-base text-[#c5a880] select-none line-through">
                    {captchaCode}
                  </div>
                  <button
                    type="button"
                    onClick={generateCaptcha}
                    className="p-2 rounded-xl text-neutral-400 hover:text-white bg-white/5 hover:bg-white/10"
                    title="Refresh CAPTCHA"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                  <input
                    type="text"
                    maxLength={4}
                    required
                    value={captchaInput}
                    onChange={(e) => setCaptchaInput(e.target.value.toUpperCase())}
                    placeholder="Enter CAPTCHA"
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-mono uppercase focus:outline-none focus:border-[#c5a880]"
                  />
                </div>
              </div>

              {/* Acknowledge Checkbox */}
              <div className="flex items-start gap-2.5 pt-1">
                <input
                  type="checkbox"
                  id="ack"
                  checked={acknowledged}
                  onChange={(e) => setAcknowledged(e.target.checked)}
                  className="mt-0.5 rounded bg-white/10 border-white/20 text-[#c5a880] focus:ring-0 cursor-pointer"
                />
                <label htmlFor="ack" className="text-[11px] text-neutral-300 cursor-pointer leading-tight">
                  I acknowledge and confirm that the commercial machinery and vehicles registered are legally owned or leased under this business entity and free of disputes.
                </label>
              </div>

              {/* Error Notice */}
              {regError && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{regError}</span>
                </div>
              )}

              {/* Success Notice */}
              {regSuccess && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Account registered successfully! Redirecting to Vehicle Registration panel...</span>
                </div>
              )}

              <button
                type="submit"
                disabled={regSuccess}
                className="w-full bg-white text-[#0c0d0f] font-bold text-xs py-3 rounded-full hover:bg-neutral-200 transition-all flex items-center justify-center gap-2 shadow-lg pt-3"
              >
                <Truck className="w-4 h-4" />
                <span>Register &amp; Proceed to Vehicle Registration</span>
              </button>

              <div className="text-center pt-1">
                <span className="text-xs text-neutral-400">
                  Already registered?{" "}
                  <button
                    type="button"
                    onClick={() => setMode("login")}
                    className="text-[#c5a880] hover:underline font-semibold"
                  >
                    Partner Login
                  </button>
                </span>
              </div>
            </form>
          )}

        </div>

      </main>
    </div>
  );
}
