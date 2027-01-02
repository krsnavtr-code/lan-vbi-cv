"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import CompliantFooter from "@/app/components/CompliantFooter";

const MCA_TRACKS = [
  {
    name: "Artificial Intelligence & ML",
    badge: "High Demand",
    desc: "Deep learning, NLP, Python, neural networks & generative AI systems.",
  },
  {
    name: "Cloud Computing & DevOps",
    badge: "Cloud",
    desc: "AWS, Azure, Docker, Kubernetes, CI/CD pipelines & cloud architecture.",
  },
  {
    name: "Data Science & Big Data",
    badge: "Analytics",
    desc: "Data engineering, Spark, SQL, statistical modelling & visualization.",
  },
  {
    name: "Cybersecurity & Forensics",
    badge: "Security",
    desc: "Ethical hacking, network defense, cryptography & threat intelligence.",
  },
  {
    name: "Full Stack Development",
    badge: "Core Tech",
    desc: "React, Next.js, Node.js, microservices & scalable web engineering.",
  },
  {
    name: "Computer Science & IT",
    badge: "General",
    desc: "Algorithms, DBMS, distributed systems & enterprise software design.",
  },
];

const FAQS = [
  {
    q: "What are the eligibility criteria for Online MCA 2027?",
    a: "A Bachelor's degree (BCA / B.Sc. CS / B.Tech / Graduation with Mathematics at 10+2 or graduation level) from a recognised university.",
  },
  {
    q: "Is Online MCA valid for software & IT jobs?",
    a: "Yes. A UGC-DEB entitled Online MCA holds the same academic value as a regular on-campus MCA degree.",
  },
  {
    q: "Can working IT professionals join without leaving their job?",
    a: "Yes, classes are held on weekends with 24/7 recorded lectures, virtual labs, and online proctored exams.",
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

export default function McaLandingPage() {
  const router = useRouter();
  const formRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    state: "",
    specialisation: "Artificial Intelligence & ML",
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
          program: "Online MCA",
          subdomain: "mca",
          source: "google-ads-mca",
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
    <div className="min-h-screen bg-[#070d19] text-slate-100 font-sans pb-20 md:pb-0">
      {/* Top Tech Banner */}
      <div className="bg-emerald-500 text-[#051b14] text-center py-2 px-4 text-xs sm:text-sm font-black tracking-wide">
        💻 ADMISSIONS OPEN 2027 BATCH · UGC-DEB APPROVED ONLINE MCA · NO-COST EMI
      </div>

      {/* Header */}
      <header className="bg-[#0b1324]/95 backdrop-blur-md border-b border-white/10 sticky top-0 z-40">
        <div className="w-[min(1160px,92%)] mx-auto h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="text-xl sm:text-2xl font-black tracking-tight text-white">
              Online<span className="text-emerald-400">MCA</span>
            </span>
            <span className="hidden sm:inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
              2027 Batch
            </span>
          </div>
          <button
            onClick={() => openModal()}
            className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#051b14] font-black text-xs sm:text-sm transition-colors cursor-pointer"
          >
            Apply Now →
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-10 sm:py-16 bg-linear-to-b from-[#0b1324] to-[#070d19]">
        <div className="w-[min(1160px,92%)] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Form First on Dark Tech Theme */}
          <div className="lg:col-span-5 order-1 lg:order-2" ref={formRef}>
            <div className="bg-white text-slate-900 rounded-2xl shadow-2xl p-6 sm:p-7 border-t-4 border-emerald-500">
              <div className="text-center mb-4">
                <span className="inline-block px-3 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-black uppercase tracking-wider mb-1.5">
                  MCA 2027 · Fee &amp; Syllabus
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-[#0b1324]">
                  Request Free Counselling
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Get complete fee structure, EMI &amp; specialisation details
                </p>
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
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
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
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />

                <input
                  type="email"
                  required
                  placeholder="Email Address *"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <select
                    value={formData.state}
                    onChange={(e) =>
                      setFormData({ ...formData, state: e.target.value })
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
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
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {MCA_TRACKS.map((sp) => (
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
                    className="mt-0.5 accent-emerald-600"
                  />
                  <span>
                    I authorize VBIMT to contact me via Call/WhatsApp/Email
                    regarding Online MCA admissions, and agree to the{" "}
                    <Link
                      href="/privacy-policy"
                      onClick={(e) => e.stopPropagation()}
                      className="text-emerald-700 underline font-semibold"
                    >
                      Privacy Policy
                    </Link>{" "}
                    &amp;{" "}
                    <Link
                      href="/terms-and-conditions"
                      onClick={(e) => e.stopPropagation()}
                      className="text-emerald-700 underline font-semibold"
                    >
                      Terms
                    </Link>
                    .
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm sm:text-base shadow-lg transition-all cursor-pointer disabled:opacity-60"
                >
                  {submitting
                    ? "Submitting..."
                    : "Get MCA Brochure & Fee Details →"}
                </button>
              </form>
            </div>
          </div>

          {/* Right: Tech Value Proposition */}
          <div className="lg:col-span-7 order-2 lg:order-1 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
              <span>✓</span> UGC-DEB Entitled · 2-Year Master&apos;s in Computer Applications
            </div>

            <h1 className="text-3xl sm:text-5xl font-black leading-[1.12] tracking-tight text-white">
              Upgrade Your Tech Career with{" "}
              <span className="text-emerald-400">Online MCA</span> 2027
            </h1>

            <p className="text-sm sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Designed for working IT professionals and graduates. Master AI,
              Cloud Computing, Data Science &amp; Full Stack Engineering with
              hands-on virtual labs and weekend live classes.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                <div className="text-lg font-black text-emerald-400">2 Years</div>
                <div className="text-[11px] text-slate-300">4 Semesters</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                <div className="text-lg font-black text-emerald-400">0% EMI</div>
                <div className="text-[11px] text-slate-300">Flexible Plans</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                <div className="text-lg font-black text-emerald-400">Labs</div>
                <div className="text-[11px] text-slate-300">Cloud &amp; Coding</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-xl p-3">
                <div className="text-lg font-black text-emerald-400">100%</div>
                <div className="text-[11px] text-slate-300">Online Exams</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialisations */}
      <section className="py-12 border-t border-white/10 bg-[#0b1324]">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Industry-Ready MCA Specialisations
            </h2>
            <p className="text-sm text-slate-400 mt-1.5">
              Select a track to get its detailed curriculum &amp; fee breakdown
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {MCA_TRACKS.map((track) => (
              <div
                key={track.name}
                onClick={() => openModal(track.name)}
                className="p-5 rounded-2xl border border-white/10 hover:border-emerald-400/60 bg-[#0f172a] transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-black uppercase px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300">
                    {track.badge}
                  </span>
                  <span className="text-xs font-bold text-emerald-400">
                    Enquire →
                  </span>
                </div>
                <h3 className="text-base font-black text-white mb-1">
                  {track.name}
                </h3>
                <p className="text-xs text-slate-400">{track.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 w-[min(860px,92%)] mx-auto">
        <h2 className="text-2xl sm:text-3xl font-black text-center text-white mb-6">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {FAQS.map((faq, idx) => (
            <div
              key={faq.q}
              className="bg-[#0f172a] rounded-xl border border-white/10 overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full px-5 py-4 text-left flex items-center justify-between font-bold text-sm sm:text-base text-white cursor-pointer"
              >
                <span>{faq.q}</span>
                <span className="text-lg font-black text-emerald-400">
                  {openFaq === idx ? "−" : "+"}
                </span>
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#0b1324] border-t border-white/10 p-3 md:hidden">
        <button
          onClick={() => openModal()}
          className="w-full py-3 rounded-xl bg-emerald-500 text-[#051b14] font-black text-sm"
        >
          Apply Now · Get Online MCA Fee Structure →
        </button>
      </div>

      {/* Popup Lead Form Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-white text-slate-900 rounded-2xl shadow-2xl w-full max-w-md p-6 relative border-t-4 border-emerald-500"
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
              <span className="inline-block px-3 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[11px] font-black uppercase tracking-wider mb-1">
                MCA 2027 · Fee &amp; Syllabus
              </span>
              <h3 className="text-xl font-black text-[#0b1324]">
                Apply for Online MCA 2027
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
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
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
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <input
                type="email"
                required
                placeholder="Email Address *"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={formData.state}
                  onChange={(e) =>
                    setFormData({ ...formData, state: e.target.value })
                  }
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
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
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {MCA_TRACKS.map((sp) => (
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
                  className="mt-0.5 accent-emerald-600"
                />
                <span>
                  I authorize VBIMT to contact me regarding Online MCA
                  admissions, and agree to the{" "}
                  <Link
                    href="/privacy-policy"
                    onClick={(e) => e.stopPropagation()}
                    className="text-emerald-700 underline font-semibold"
                  >
                    Privacy Policy
                  </Link>{" "}
                  &amp;{" "}
                  <Link
                    href="/terms-and-conditions"
                    onClick={(e) => e.stopPropagation()}
                    className="text-emerald-700 underline font-semibold"
                  >
                    Terms
                  </Link>
                  .
                </span>
              </label>
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm shadow-lg transition-all cursor-pointer disabled:opacity-60"
              >
                {submitting
                  ? "Submitting..."
                  : "Get MCA Brochure & Fee Details →"}
              </button>
            </form>
          </div>
        </div>
      )}

      <CompliantFooter />
    </div>
  );
}
