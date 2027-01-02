"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import CompliantFooter from "@/app/components/CompliantFooter";

const SPECIALISATIONS = [
  {
    name: "Marketing Management",
    tag: "Most Popular",
    desc: "Brand strategy, digital marketing, consumer analytics & growth.",
  },
  {
    name: "Finance Management",
    tag: "High ROI",
    desc: "Corporate finance, investment banking, valuation & risk management.",
  },
  {
    name: "Human Resource (HR)",
    tag: "Leadership",
    desc: "Talent acquisition, people analytics, HRBP & organizational culture.",
  },
  {
    name: "Business Analytics",
    tag: "Trending",
    desc: "Data-driven decision making, SQL, Tableau & predictive modelling.",
  },
  {
    name: "Operations & Supply Chain",
    tag: "Core",
    desc: "Logistics, Six Sigma, procurement & global operations strategy.",
  },
  {
    name: "IT & Systems Management",
    tag: "Tech",
    desc: "IT strategy, cloud governance, product management & enterprise tech.",
  },
];

const HIGHLIGHTS = [
  {
    title: "UGC-DEB Entitled Degree",
    desc: "100% valid & recognised globally for private, govt jobs & higher studies.",
  },
  {
    title: "Zero-Cost EMI Available",
    desc: "Flexible monthly instalments starting from ₹4,500/month.",
  },
  {
    title: "Live + Recorded Classes",
    desc: "Learn on weekends without quitting your current job.",
  },
  {
    title: "Placement & Career Support",
    desc: "Resume building, mock interviews & hiring drives with 300+ partners.",
  },
];

const FAQS = [
  {
    q: "Is an Online MBA valid for jobs and government exams?",
    a: "Yes. An Online MBA from a UGC-DEB entitled university holds the exact same academic value as a regular on-campus MBA degree.",
  },
  {
    q: "What are the eligibility criteria for Online MBA 2027?",
    a: "Graduation in any discipline from a recognised university (minimum 50% aggregate; 45% for reserved categories). Final-year students can also apply.",
  },
  {
    q: "Can working professionals pursue this without leaving their job?",
    a: "Yes, the program is specifically designed for working professionals with weekend live sessions, 24/7 recorded lectures, and online exams.",
  },
  {
    q: "Are scholarships or EMI options available?",
    a: "Yes, merit-based scholarships and 0% interest EMI plans are available. Submit the form above to check your exact eligibility.",
  },
];

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Other",
];

export default function MbaLandingPage() {
  const router = useRouter();
  const formRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    state: "",
    specialisation: "Marketing Management",
  });
  const [consent, setConsent] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const openModal = (spec?: string) => {
    if (spec) {
      setFormData((prev) => ({ ...prev, specialisation: spec }));
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const cleanPhone = formData.phone.replace(/\D/g, "");
    if (!formData.name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (cleanPhone.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!formData.email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!consent) {
      setError("Please accept the privacy policy to submit your enquiry.");
      return;
    }

    setSubmitting(true);
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "";
      const res = await fetch(`${apiUrl}/api/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: cleanPhone,
          email: formData.email.trim(),
          state: formData.state || "Not Specified",
          specialisation: formData.specialisation,
          program: "Online MBA",
          subdomain: "mba",
          source: "google-ads-mba",
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Submission failed. Please try again.");
      }

      router.push("/thank-you");
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f8fc] text-[#13223b] font-sans pb-20 md:pb-0">
      {/* Urgency Top Bar */}
      <div className="bg-[#ffc21c] text-[#0b1f44] text-center py-2 px-4 text-xs sm:text-sm font-extrabold tracking-wide">
        🎓 ADMISSIONS OPEN 2027 BATCH · UGC-DEB APPROVED ONLINE MBA · LIMITED
        SCHOLARSHIP SEATS
      </div>

      {/* Minimal Distraction-Free Header */}
      <header className="bg-[#0b1f44] text-white sticky top-0 z-40 shadow-md">
        <div className="w-[min(1160px,92%)] mx-auto h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="text-xl sm:text-2xl font-black tracking-tight">
              Online<span className="text-[#ffc21c]">MBA</span>
            </span>
            <span className="hidden sm:inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/10 text-[#ffd24a] border border-white/15">
              2027 Admissions
            </span>
          </div>
          <button
            onClick={() => openModal()}
            className="px-4 py-2 rounded-lg bg-[#ffc21c] hover:bg-[#ffb300] text-[#0b1f44] font-black text-xs sm:text-sm transition-colors cursor-pointer"
          >
            Apply Now →
          </button>
        </div>
      </header>

      {/* Hero Section with Above-the-Fold Lead Form */}
      <section className="bg-linear-to-br from-[#0b1f44] via-[#132f63] to-[#0b1f44] text-white py-10 sm:py-14">
        <div className="w-[min(1160px,92%)] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Value Proposition */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
              <span>✓</span> UGC-DEB Entitled · NAAC A+ Top Universities
            </div>

            <h1 className="text-3xl sm:text-5xl font-black leading-[1.12] tracking-tight">
              Accelerate Your Career with an{" "}
              <span className="text-[#ffc21c]">Online MBA</span> Degree
            </h1>

            <p className="text-sm sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
              Get 1-on-1 expert counselling to compare India&apos;s top
              UGC-approved Online MBA universities, fee structures, 0% EMI
              plans, and placement records — all in one place.
            </p>

            {/* Trust Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl p-3">
                <div className="text-lg sm:text-xl font-black text-[#ffc21c]">
                  2 Years
                </div>
                <div className="text-[11px] text-slate-200 font-medium">
                  4 Semesters · Flexible
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl p-3">
                <div className="text-lg sm:text-xl font-black text-[#ffc21c]">
                  ₹4,500/mo
                </div>
                <div className="text-[11px] text-slate-200 font-medium">
                  No-Cost EMI Starts
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl p-3">
                <div className="text-lg sm:text-xl font-black text-[#ffc21c]">
                  100% Online
                </div>
                <div className="text-[11px] text-slate-200 font-medium">
                  Live + Recorded Classes
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl p-3">
                <div className="text-lg sm:text-xl font-black text-[#ffc21c]">
                  300+
                </div>
                <div className="text-[11px] text-slate-200 font-medium">
                  Hiring Partners
                </div>
              </div>
            </div>
          </div>

          {/* Right: High-Converting Lead Form */}
          <div className="lg:col-span-5" ref={formRef}>
            <div className="bg-white text-[#13223b] rounded-2xl shadow-2xl p-6 sm:p-7 border-t-4 border-[#ffc21c]">
              <div className="text-center mb-4">
                <span className="inline-block px-3 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[11px] font-black uppercase tracking-wider mb-1.5">
                  Free Counselling &amp; Fee Brochure
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-[#0b1f44]">
                  Enquire Now for 2027 Batch
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Get instant callback with scholarship &amp; EMI details
                </p>
              </div>

              {error && (
                <div className="mb-3 p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3">
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0b1f44]"
                  />
                </div>

                <div>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    required
                    placeholder="10-Digit Mobile Number *"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0b1f44]"
                  />
                </div>

                <div>
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0b1f44]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <select
                    value={formData.state}
                    onChange={(e) =>
                      setFormData({ ...formData, state: e.target.value })
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0b1f44]"
                  >
                    <option value="">Select State</option>
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>

                  <select
                    value={formData.specialisation}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        specialisation: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0b1f44]"
                  >
                    {SPECIALISATIONS.map((sp) => (
                      <option key={sp.name} value={sp.name}>
                        {sp.name}
                      </option>
                    ))}
                  </select>
                </div>

                <label className="flex items-start gap-2 text-[11px] text-slate-600 cursor-pointer leading-snug">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 accent-[#0b1f44]"
                  />
                  <span>
                    I authorize VBIMT to contact me via Call/WhatsApp/Email
                    regarding Online MBA admissions, and I agree to the{" "}
                    <Link
                      href="/privacy-policy"
                      onClick={(e) => e.stopPropagation()}
                      className="text-[#0b1f44] underline font-semibold"
                    >
                      Privacy Policy
                    </Link>{" "}
                    &amp;{" "}
                    <Link
                      href="/terms-and-conditions"
                      onClick={(e) => e.stopPropagation()}
                      className="text-[#0b1f44] underline font-semibold"
                    >
                      Terms
                    </Link>
                    .
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl bg-[#ff9900] hover:bg-[#e68a00] text-white font-black text-sm sm:text-base shadow-lg transition-all cursor-pointer disabled:opacity-60"
                >
                  {submitting
                    ? "Submitting..."
                    : "Get Free MBA Fee & Brochure →"}
                </button>

                <p className="text-[11px] text-center text-slate-400">
                  🔒 100% Privacy Guaranteed · No Spam Calls
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="py-12 w-[min(1160px,92%)] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs"
            >
              <div className="w-9 h-9 rounded-lg bg-[#0b1f44] text-[#ffc21c] flex items-center justify-center font-black mb-3">
                ✓
              </div>
              <h3 className="font-black text-base text-[#0b1f44] mb-1">
                {item.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Specialisations Section */}
      <section className="py-10 bg-white border-y border-slate-200">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0b1f44]">
              In-Demand MBA Specialisations
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              Click any specialisation to get its syllabus, fee structure &amp;
              career scope
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SPECIALISATIONS.map((spec) => (
              <div
                key={spec.name}
                onClick={() => openModal(spec.name)}
                className="p-5 rounded-2xl border border-slate-200 hover:border-[#0b1f44] hover:shadow-md transition-all cursor-pointer bg-[#f8fafc]"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-black uppercase px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                    {spec.tag}
                  </span>
                  <span className="text-xs font-bold text-[#0b1f44]">
                    Enquire →
                  </span>
                </div>
                <h3 className="text-base font-black text-[#0b1f44] mb-1">
                  {spec.name}
                </h3>
                <p className="text-xs text-slate-600">{spec.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 w-[min(860px,92%)] mx-auto">
        <h2 className="text-2xl sm:text-3xl font-black text-center text-[#0b1f44] mb-6">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {FAQS.map((faq, idx) => (
            <div
              key={faq.q}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full px-5 py-4 text-left flex items-center justify-between font-bold text-sm sm:text-base text-[#0b1f44] cursor-pointer"
              >
                <span>{faq.q}</span>
                <span className="text-lg font-black">
                  {openFaq === idx ? "−" : "+"}
                </span>
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Sticky Mobile Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 p-3 md:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <button
          onClick={() => openModal()}
          className="w-full py-3 rounded-xl bg-[#ff9900] text-white font-black text-sm shadow-md"
        >
          Apply Now · Get Free MBA Fee Structure →
        </button>
      </div>

      {/* Popup Lead Form Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-white text-[#13223b] rounded-2xl shadow-2xl w-full max-w-md p-6 relative border-t-4 border-[#ffc21c]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              aria-label="Close"
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-black flex items-center justify-center cursor-pointer"
            >
              ×
            </button>
            <div className="text-center mb-4">
              <span className="inline-block px-3 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[11px] font-black uppercase tracking-wider mb-1">
                Free Counselling &amp; Fee Brochure
              </span>
              <h3 className="text-xl font-black text-[#0b1f44]">
                Apply for Online MBA 2027
              </h3>
            </div>
            {error && (
              <div className="mb-3 p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                required
                placeholder="Full Name *"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0b1f44]"
              />
              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                required
                placeholder="10-Digit Mobile Number *"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    phone: e.target.value.replace(/\D/g, "").slice(0, 10),
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0b1f44]"
              />
              <input
                type="email"
                required
                placeholder="Email Address *"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0b1f44]"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={formData.state}
                  onChange={(e) =>
                    setFormData({ ...formData, state: e.target.value })
                  }
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0b1f44]"
                >
                  <option value="">Select State</option>
                  {INDIAN_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                <select
                  value={formData.specialisation}
                  onChange={(e) =>
                    setFormData({ ...formData, specialisation: e.target.value })
                  }
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0b1f44]"
                >
                  {SPECIALISATIONS.map((sp) => (
                    <option key={sp.name} value={sp.name}>
                      {sp.name}
                    </option>
                  ))}
                </select>
              </div>
              <label className="flex items-start gap-2 text-[11px] text-slate-600 cursor-pointer leading-snug">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 accent-[#0b1f44]"
                />
                <span>
                  I authorize VBIMT to contact me regarding Online MBA
                  admissions, and agree to the{" "}
                  <Link
                    href="/privacy-policy"
                    onClick={(e) => e.stopPropagation()}
                    className="text-[#0b1f44] underline font-semibold"
                  >
                    Privacy Policy
                  </Link>{" "}
                  &amp;{" "}
                  <Link
                    href="/terms-and-conditions"
                    onClick={(e) => e.stopPropagation()}
                    className="text-[#0b1f44] underline font-semibold"
                  >
                    Terms
                  </Link>
                  .
                </span>
              </label>
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl bg-[#ff9900] hover:bg-[#e68a00] text-white font-black text-sm shadow-lg transition-all cursor-pointer disabled:opacity-60"
              >
                {submitting
                  ? "Submitting..."
                  : "Get Free MBA Fee & Brochure →"}
              </button>
            </form>
          </div>
        </div>
      )}

      <CompliantFooter />
    </div>
  );
}
