"use client";

import Link from "next/link";
import CompliantFooter from "@/app/components/CompliantFooter";

export default function MbaThankYou({
  subdomain = "mba",
}: {
  subdomain?: string;
}) {
  return (
    <div className="min-h-screen bg-[#f5f7fb] text-[#17243a] font-sans flex flex-col justify-between selection:bg-[#ffc21c] selection:text-[#071f58]">
      {/* Top Header */}
      <header className="bg-[#0f2347] shadow-md">
        <div className="w-[min(1160px,92%)] mx-auto h-[68px] flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="text-lg sm:text-xl font-black text-white tracking-tight">
              Online<span className="text-[#ffc21c]">MBA</span>
            </span>
            <span className="hidden sm:inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/10 text-[#ffd24a]">
              Admissions 2026
            </span>
          </Link>
          <Link
            href="/"
            className="text-xs sm:text-sm font-bold text-white/80 hover:text-white flex items-center gap-1"
          >
            ← Back to MBA Program
          </Link>
        </div>
      </header>

      {/* Main Thank You Card */}
      <main className="w-[min(820px,92%)] mx-auto py-10 sm:py-16 my-auto">
        <div className="bg-white rounded-[28px] border border-[#e4e8ef] shadow-[0_20px_60px_rgba(15,35,71,0.08)] p-6 sm:p-10 md:p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-2 bg-linear-to-r from-[#ffae13] via-[#ffd04a] to-[#ffae13]"></div>

          <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center text-4xl sm:text-5xl font-black mb-6 border border-emerald-200 shadow-xs">
            ✓
          </div>

          <span className="inline-block px-3.5 py-1 bg-amber-50 text-amber-800 text-xs font-black rounded-full border border-amber-200 uppercase tracking-wider mb-3">
            Application Received · 2026 Batch
          </span>

          <h1 className="text-2xl sm:text-4xl font-black text-[#0f2347] tracking-tight mb-3">
            Thank You for Applying!
          </h1>

          <p className="text-sm sm:text-base text-[#4a5568] max-w-xl mx-auto leading-relaxed mb-8">
            Your Online MBA enquiry has been registered. Our senior academic
            counsellor will call you shortly with{" "}
            <strong className="text-[#0f2347]">
              university comparisons, fee structure, EMI plans, and scholarship
              eligibility
            </strong>
            .
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left mb-8">
            <div className="p-4 rounded-2xl bg-[#f8fafc] border border-[#e2e8f0]">
              <div className="text-xs font-black text-[#ff9900] uppercase mb-1">
                Step 1
              </div>
              <div className="text-sm font-bold text-[#0f2347]">
                Profile Review
              </div>
              <p className="text-xs text-[#64748b] mt-1">
                Counsellor checks your eligibility & preferred specialisation.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#f8fafc] border border-[#e2e8f0]">
              <div className="text-xs font-black text-[#ff9900] uppercase mb-1">
                Step 2
              </div>
              <div className="text-sm font-bold text-[#0f2347]">
                Fee & Brochure
              </div>
              <p className="text-xs text-[#64748b] mt-1">
                Get official brochures, syllabus & no-cost EMI options on
                WhatsApp.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#f8fafc] border border-[#e2e8f0]">
              <div className="text-xs font-black text-[#ff9900] uppercase mb-1">
                Step 3
              </div>
              <div className="text-sm font-bold text-[#0f2347]">
                Fast-Track Admission
              </div>
              <p className="text-xs text-[#64748b] mt-1">
                Complete online documentation & lock your 2026 batch seat.
              </p>
            </div>
          </div>

          <Link
            href="/"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-[#0f2347] text-white font-bold text-sm hover:bg-[#1a3668] transition-colors"
          >
            ← Return to Online MBA Page
          </Link>
        </div>
      </main>

      <CompliantFooter />
    </div>
  );
}
