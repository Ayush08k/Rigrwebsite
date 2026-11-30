"use client";

import React, { useState } from "react";
import { INITIAL_ORDERS, Order } from "@/lib/mockStore";
import { formatINR } from "@/lib/utils";
import {
  FileText,
  Download,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Filter,
  ShieldCheck,
  Building
} from "lucide-react";

export default function OrdersTab() {
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const filteredOrders = statusFilter === "All"
    ? orders
    : orders.filter(o => o.paymentStatus === statusFilter);

  // Simulated PDF download with transient state
  const handleDownloadAdvice = (order: Order) => {
    setDownloadingId(order.id);
    setTimeout(() => {
      setDownloadingId(null);
      // Trigger download prompt of generated text/pdf blob
      const content = `RIGR PAYMENT ADVICE & SETTLEMENT CERTIFICATE\n` +
        `-----------------------------------------\n` +
        `Order Ref: ${order.orderNumber}\n` +
        `ERPNext Ref: ${order.erpReference}\n` +
        `Equipment: ${order.machineName}\n` +
        `Deployment Site: ${order.siteCity} (${order.siteType})\n` +
        `Billing Period: ${order.startDate} to ${order.endDate}\n` +
        `Gross Amount: INR ${order.amount.toLocaleString()}\n` +
        `TDS Deducted (u/s 194-I 2%): INR ${(order.amount * 0.02).toLocaleString()}\n` +
        `Net Remittance: INR ${(order.amount * 0.98).toLocaleString()}\n` +
        `Payment Status: ${order.paymentStatus}\n` +
        `Generated: ${new Date().toLocaleDateString()}\n` +
        `Issued by: RIGR Technologies Pvt Ltd.`;

      const blob = new Blob([content], { type: "text/plain" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = order.paymentAdvicePdfName || `PaymentAdvice_${order.orderNumber}.txt`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#c5a880] font-semibold">
            Tab 3 · Contracts & Payouts
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
            Order Deployments & Payment Advices
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Verified contractor orders, site dates, and downloadable official payment advice certificates.
          </p>
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-2">
          {["All", "Paid", "Pending"].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`text-xs px-4 py-1.5 rounded-full border transition-all ${
                statusFilter === status
                  ? "bg-white text-[#0c0d0f] font-semibold border-white"
                  : "border-white/10 text-neutral-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table Container */}
      <div className="glass-panel rounded-3xl border border-white/[0.08] overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-white/[0.03] text-neutral-400 uppercase tracking-wider text-[10px] border-b border-white/[0.06]">
              <tr>
                <th className="py-4 px-6 font-semibold">Order ID & ERP Ref</th>
                <th className="py-4 px-6 font-semibold">Machinery Unit</th>
                <th className="py-4 px-6 font-semibold">Site & Project</th>
                <th className="py-4 px-6 font-semibold">Deployment Period</th>
                <th className="py-4 px-6 font-semibold">Gross Amount</th>
                <th className="py-4 px-6 font-semibold">Status</th>
                <th className="py-4 px-6 font-semibold text-right">Payment Advice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04] text-neutral-300">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-white/[0.02] transition-colors">
                  
                  {/* Order Number & ERP */}
                  <td className="py-4 px-6">
                    <span className="font-mono font-bold text-white block">
                      {order.orderNumber}
                    </span>
                    <span className="text-[10px] text-neutral-500 font-mono">
                      {order.erpReference}
                    </span>
                  </td>

                  {/* Machine */}
                  <td className="py-4 px-6">
                    <span className="font-semibold text-white block">
                      {order.machineName}
                    </span>
                  </td>

                  {/* Site & City */}
                  <td className="py-4 px-6">
                    <span className="text-white block">{order.siteCity}</span>
                    <span className="text-[10px] text-neutral-500 block">{order.siteType}</span>
                  </td>

                  {/* Period */}
                  <td className="py-4 px-6 text-neutral-400">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                      <span>{order.startDate} to {order.endDate}</span>
                    </div>
                  </td>

                  {/* Amount */}
                  <td className="py-4 px-6">
                    <span className="font-bold text-white block text-sm">
                      {formatINR(order.amount)}
                    </span>
                    <span className="text-[10px] text-neutral-500">Excl. Diesel / Mobilization</span>
                  </td>

                  {/* Status */}
                  <td className="py-4 px-6">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                        order.paymentStatus === "Paid"
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                          : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        order.paymentStatus === "Paid" ? "bg-emerald-400" : "bg-amber-400 animate-pulse"
                      }`} />
                      {order.paymentStatus}
                    </span>
                  </td>

                  {/* Download Action */}
                  <td className="py-4 px-6 text-right">
                    {order.paymentStatus === "Paid" ? (
                      <button
                        onClick={() => handleDownloadAdvice(order)}
                        disabled={downloadingId === order.id}
                        className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white font-medium text-xs px-3.5 py-1.5 rounded-xl border border-white/10 transition-all shadow-sm"
                      >
                        <Download className="w-3.5 h-3.5 text-[#c5a880]" />
                        <span>{downloadingId === order.id ? "Generating..." : "Advice PDF"}</span>
                      </button>
                    ) : (
                      <span className="text-[10px] text-neutral-500 italic">
                        Available on payout
                      </span>
                    )}
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Tax & Reconciliation Info Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-neutral-400">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center text-[#c5a880] shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-semibold text-white">Direct ERPNext Ledger Reconciliation</h4>
            <p className="text-[11px] text-neutral-500">All payment advices carry digital signatures and valid TDS (Tax Deducted at Source) challan cross-references.</p>
          </div>
        </div>

        <span className="text-[11px] text-[#c5a880] font-medium shrink-0">
          Financial Year 2026-27 Active
        </span>
      </div>

    </div>
  );
}
