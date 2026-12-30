"use client";

import type React from "react";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import ThankYouModal from "@/components/thank-you-modal";

export default function SalesPage() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [teamSize, setTeamSize] = useState("10-50");
  const [message, setMessage] = useState("");
  const [showThankYou, setShowThankYou] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowThankYou(true);
    setName("");
    setCompany("");
    setEmail("");
    setMessage("");
  };

  return (
    <section className="w-full bg-[#f4f7fb] py-10 md:py-14 min-h-[70vh]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-2">
            Talk to Sales
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
            Scale verified hiring across your organization with flexible
            credit-based or Enterprise skill assessment plans.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-12">
          {/* Sales Highlights */}
          <div className="md:col-span-5 bg-[#00418d] text-white p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-bold mb-4">Enterprise Benefits</h2>
              <ul className="space-y-3 text-sm text-white/90">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#f6c648] shrink-0 mt-0.5" />
                  <span>Biometric-verified testing at secure centers</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#f6c648] shrink-0 mt-0.5" />
                  <span>Custom skill libraries tailored to your roles</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#f6c648] shrink-0 mt-0.5" />
                  <span>Flexible pay-per-report or unlimited plans</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#f6c648] shrink-0 mt-0.5" />
                  <span>Instant downloadable candidate reports</span>
                </li>
              </ul>
            </div>
            <div className="mt-8 pt-6 border-t border-white/20">
              <a
                href="/sample-report.pdf"
                download="SkillKwiz-Sample-Report.pdf"
                onClick={() =>
                  toast.success("Downloaded SkillKwiz-Sample-Report.pdf")
                }
                className="text-sm text-[#f6c648] hover:underline font-medium"
              >
                View Sample Assessment Report (PDF)
              </a>
            </div>
          </div>

          {/* Sales Form */}
          <form onSubmit={handleSubmit} className="md:col-span-7 p-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="sales-name" className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  id="sales-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#00418d]"
                />
              </div>
              <div>
                <label htmlFor="sales-company" className="block text-sm font-medium text-gray-700 mb-1">
                  Company
                </label>
                <input
                  id="sales-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company name"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#00418d]"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="sales-email" className="block text-sm font-medium text-gray-700 mb-1">
                  Work Email
                </label>
                <input
                  id="sales-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#00418d]"
                />
              </div>
              <div>
                <label htmlFor="sales-size" className="block text-sm font-medium text-gray-700 mb-1">
                  Monthly Hires
                </label>
                <select
                  id="sales-size"
                  value={teamSize}
                  onChange={(e) => setTeamSize(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-[#00418d]"
                >
                  <option value="1-10">1–10 hires/month</option>
                  <option value="10-50">10–50 hires/month</option>
                  <option value="50-200">50–200 hires/month</option>
                  <option value="200+">200+ hires/month</option>
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="sales-message" className="block text-sm font-medium text-gray-700 mb-1">
                Requirements
              </label>
              <textarea
                id="sales-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about the skills or roles you want to assess"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#00418d]"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#f73e5d] text-white py-3 rounded-lg font-medium hover:bg-opacity-90 transition-all"
            >
              Request Demo &amp; Pricing
            </button>
          </form>
        </div>
      </div>

      <ThankYouModal
        isOpen={showThankYou}
        onClose={() => setShowThankYou(false)}
        title="Thank You!"
        message="Thank you for your sales inquiry. A SkillKwiz specialist will reach out to you soon."
      />
    </section>
  );
}
