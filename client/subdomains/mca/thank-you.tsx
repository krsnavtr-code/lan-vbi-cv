"use client";

import Link from "next/link";
import CompliantFooter from "@/app/components/CompliantFooter";

export default function McaThankYou() {
  return (
    <div className="min-h-screen bg-[#070d19] text-slate-100 font-sans flex flex-col justify-between">
      <header className="border-b border-white/10 bg-[#0b1324]">
        <div className="w-[min(1160px,92%)] mx-auto h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-black tracking-tight text-white">
            Online<span className="text-emerald-400">MCA</span>
          </Link>
          <Link
            href="/"
            className="text-xs sm:text-sm font-bold text-slate-300 hover:text-white"
          >
            ← Back to MCA Program
          </Link>
        </div>
      </header>

      <main className="w-[min(780px,92%)] mx-auto py-12 my-auto">
        <div className="bg-[#0f172a] border border-emerald-500/30 rounded-3xl p-8 sm:p-12 text-center shadow-2xl">
          <div className="w-20 h-20 mx-auto rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-400 flex items-center justify-center text-4xl font-black mb-6">
            ✓
          </div>

          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 text-xs font-bold uppercase tracking-wider border border-emerald-500/20 mb-3">
            Enquiry Confirmed · 2027 Batch
          </span>

          <h1 className="text-2xl sm:text-4xl font-black text-white mb-3">
            Thank You for Applying!
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed mb-8">
            Your Online MCA 2027 enquiry has been received. Our academic team
            will connect with you shortly with the{" "}
            <strong className="text-white">
              syllabus, fee structure, EMI plans, and eligibility details
            </strong>
            .
          </p>

          <Link
            href="/"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#071318] font-black text-sm transition-colors"
          >
            ← Return to Online MCA Page
          </Link>
        </div>
      </main>

      <CompliantFooter variant="dark" />
    </div>
  );
}
