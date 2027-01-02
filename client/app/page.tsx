import React from "react";

export default function RootPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-[#0b1f44] via-[#132f63] to-[#0b1f44] text-white flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-lg bg-white text-[#13223b] rounded-3xl shadow-2xl p-8 sm:p-10 text-center border-t-4 border-[#ffc21c]">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-black uppercase tracking-wider mb-4 border border-amber-200">
          VBIMT · Admissions 2026
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-[#0b1f44] tracking-tight mb-3">
          Welcome to VBIMT Online Programs
        </h1>

        <p className="text-sm text-slate-600 leading-relaxed mb-7">
          Explore our UGC-DEB approved Online MBA program with flexible weekend
          classes, no-cost EMI options, and dedicated career support.
        </p>

        <a
          href="https://mba.vbimt.org.in"
          className="inline-flex items-center justify-center w-full py-3.5 px-6 rounded-xl bg-[#ff9900] hover:bg-[#e68a00] text-white font-black text-base shadow-lg transition-all"
        >
          Visit Online MBA Portal (mba.vbimt.org.in) →
        </a>

        <p className="text-[11px] text-slate-400 mt-5">
          © {new Date().getFullYear()} VBIMT. All rights reserved.
        </p>
      </div>
    </div>
  );
}
