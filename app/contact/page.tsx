"use client";

import type React from "react";
import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { toast } from "sonner";
import ThankYouModal from "@/components/thank-you-modal";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [showThankYou, setShowThankYou] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowThankYou(true);
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
  };

  return (
    <section className="w-full bg-[#f4f7fb] py-10 md:py-14 min-h-[70vh]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-2">
            Contact Us
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
            Have questions about SkillKwiz assessments or testing centers? Send
            us a message and our team will get back to you shortly.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-12">
          {/* Contact Details */}
          <div className="md:col-span-5 bg-[#00418d] text-white p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-bold mb-4">Get in Touch</h2>
              <p className="text-sm text-white/85 mb-6">
                Reach out to our Bangalore office for general inquiries,
                candidate support, or partnerships.
              </p>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#f6c648] shrink-0 mt-0.5" />
                  <span>5th Block, Jayanagar, Bangalore 560041</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#f6c648] shrink-0" />
                  <a href="mailto:info@skillkwiz.com" className="hover:underline">
                    info@skillkwiz.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#f6c648] shrink-0" />
                  <a href="tel:+919740377330" className="hover:underline">
                    +91-9740377330
                  </a>
                </div>
              </div>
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
                Download Sample Assessment Report (PDF)
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="md:col-span-7 p-8 space-y-4">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#00418d]"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#00418d]"
                />
              </div>
              <div>
                <label htmlFor="contact-phone" className="block text-sm font-medium text-gray-700 mb-1">
                  Phone
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91-XXXXXXXXXX"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#00418d]"
                />
              </div>
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700 mb-1">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help you?"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#00418d]"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#f73e5d] text-white py-3 rounded-lg font-medium hover:bg-opacity-90 transition-all"
            >
              Submit Message
            </button>
          </form>
        </div>
      </div>

      <ThankYouModal
        isOpen={showThankYou}
        onClose={() => setShowThankYou(false)}
        title="Thank You!"
        message="Thank you for contacting SkillKwiz. Our team has received your message and will respond shortly."
      />
    </section>
  );
}
