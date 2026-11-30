"use client";

import React, { useState } from "react";
import { INITIAL_PARKING_LOCATIONS, INITIAL_MACHINES, ParkingLocation, ParkingBooking } from "@/lib/mockStore";
import {
  Building2,
  MapPin,
  Calendar,
  CheckCircle2,
  Shield,
  Truck,
  Clock,
  AlertCircle,
  Plus,
  ArrowRight
} from "lucide-react";

export default function ParkingTab() {
  const [locations, setLocations] = useState<ParkingLocation[]>(INITIAL_PARKING_LOCATIONS);
  const [selectedYard, setSelectedYard] = useState<ParkingLocation>(locations[0]);
  const [selectedMachineId, setSelectedMachineId] = useState(INITIAL_MACHINES[0].id);

  // Form State
  const [startDate, setStartDate] = useState("2026-12-05");
  const [endDate, setEndDate] = useState("2026-12-15");
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Existing Bookings
  const [bookings, setBookings] = useState<ParkingBooking[]>([
    {
      id: "pb_101",
      ownerId: "own_101",
      machineId: "mch_1",
      machineName: "Tata Hitachi EX 200LC",
      yardId: "yrd_delhi_1",
      yardName: "RIGR Hub - KMP Expressway Logistics Yard",
      startDate: "2026-12-01",
      endDate: "2026-12-07",
      status: "Approved",
      createdAt: "2026-11-28",
    }
  ]);

  const handleBookSlot = (e: React.FormEvent) => {
    e.preventDefault();
    const machine = INITIAL_MACHINES.find(m => m.id === selectedMachineId);
    if (!machine) return;

    const newBooking: ParkingBooking = {
      id: `pb_${Date.now()}`,
      ownerId: "own_101",
      machineId: machine.id,
      machineName: machine.makeModel,
      yardId: selectedYard.id,
      yardName: selectedYard.name,
      startDate,
      endDate,
      status: "Pending",
      createdAt: "Today",
    };

    setBookings([newBooking, ...bookings]);
    setBookingSuccess(true);
    setTimeout(() => setBookingSuccess(false), 5000);
  };

  return (
    <div className="space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#c5a880] font-semibold">
            Tab 4 · Fleet Transit Logistics
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
            Free Secure Yard Parking
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Complimentary staging yards with 24/7 security, high-mast lighting, and heavy trailer turnaround access.
          </p>
        </div>

        {/* Live Stat Banner */}
        <div className="glass-panel px-4 py-2 rounded-2xl border border-white/10 flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs text-white font-medium">
            <strong>7 of 20 slots</strong> free at Central KMP Yard
          </span>
        </div>
      </div>

      {/* Yard Selector Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {locations.map((yard) => {
          const isSelected = selectedYard.id === yard.id;
          return (
            <div
              key={yard.id}
              onClick={() => setSelectedYard(yard)}
              className={`p-5 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? "bg-[#181c22] border-[#c5a880] ring-1 ring-[#c5a880]/50 shadow-xl"
                  : "glass-panel border-white/[0.08] hover:border-white/20"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-[#c5a880] tracking-wider">
                    {yard.city}
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                    {yard.availableSlots} Slots Free
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white">
                  {yard.name}
                </h3>

                <p className="text-xs text-neutral-400 leading-relaxed">
                  {yard.address}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-neutral-400">
                <span className="flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-[#c5a880]" /> 24/7 CCTV & Guards
                </span>
                <span className="flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-neutral-400" /> Multi-axle access
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Booking Form and Active Reservations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Booking Form */}
        <div className="lg:col-span-5 glass-panel p-6 rounded-3xl border border-white/[0.08] shadow-xl space-y-5">
          <div>
            <span className="text-[10px] uppercase font-bold text-[#c5a880] tracking-wider">
              Reserve Complimentary Bay
            </span>
            <h3 className="text-lg font-bold text-white mt-0.5">
              Book a Parking Slot
            </h3>
            <p className="text-xs text-neutral-400 mt-1">
              Select your listed equipment and transit dates. Slots are approved within 2 business hours.
            </p>
          </div>

          {bookingSuccess && (
            <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Booking request submitted to yard supervisor!</span>
            </div>
          )}

          <form onSubmit={handleBookSlot} className="space-y-4">
            <div>
              <label className="text-xs text-neutral-300 font-medium block mb-1">Selected Yard Location</label>
              <input
                type="text"
                disabled
                value={selectedYard.name}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-neutral-300 font-medium"
              />
            </div>

            <div>
              <label className="text-xs text-neutral-300 font-medium block mb-1">Equipment Unit to Park</label>
              <select
                value={selectedMachineId}
                onChange={(e) => setSelectedMachineId(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#c5a880]"
              >
                {INITIAL_MACHINES.map((m) => (
                  <option key={m.id} value={m.id} className="bg-[#14171c]">
                    {m.makeModel} ({m.equipmentType})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-neutral-300 font-medium block mb-1">Entry Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-xs text-neutral-300 font-medium block mb-1">Departure Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                  required
                />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] text-[11px] text-neutral-400">
              Free parking is valid up to 14 consecutive days between project mobilizations.
            </div>

            <button
              type="submit"
              className="w-full bg-white text-[#0c0d0f] font-bold text-xs py-3 rounded-full hover:bg-neutral-200 transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <span>Confirm Reservation Request</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

        {/* Existing Reservations Table */}
        <div className="lg:col-span-7 glass-panel p-6 rounded-3xl border border-white/[0.08] shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#c5a880] tracking-wider">
                Fleet Tracking
              </span>
              <h3 className="text-lg font-bold text-white">
                Active Yard Bookings
              </h3>
            </div>
            <span className="text-xs text-neutral-400">{bookings.length} Registered</span>
          </div>

          <div className="space-y-3">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-white">{booking.machineName}</span>
                    <span
                      className={`text-[9px] font-semibold px-2 py-0.5 rounded-full ${
                        booking.status === "Approved"
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                          : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                    <span>{booking.yardName}</span>
                  </p>
                </div>

                <div className="text-left sm:text-right text-xs text-neutral-300">
                  <div className="flex sm:justify-end items-center gap-1 text-neutral-400">
                    <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                    <span>{booking.startDate} to {booking.endDate}</span>
                  </div>
                  <span className="text-[10px] text-neutral-500">Free Partner Pass</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
