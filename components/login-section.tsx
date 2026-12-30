"use client";

import type React from "react";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import ThankYouModal from "@/components/thank-you-modal";

export default function LoginSection() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showThankYou, setShowThankYou] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowThankYou(true);
    setFullName("");
    setEmail("");
    setPassword("");
  };

  return (
    <section className="py-10 md:py-12 bg-[#001d4a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Left side - Light-themed Skill Assessment Library illustration */}
          <div className="md:col-span-6">
            <div className="relative bg-white rounded-2xl shadow-xl p-6 flex items-center justify-center overflow-hidden aspect-[4/3]">
              <Image
                src="/images/homepage/8.png"
                alt="Skill Assessment Library"
                width={661}
                height={505}
                className="w-full h-full object-contain"
              />
              <Link
                href="/about#video"
                className="absolute inset-0 flex items-center justify-center group"
                aria-label="Watch SkillKwiz overview video"
              >
                <span className="w-16 h-16 rounded-full bg-white/90 shadow-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <img
                    src="/images/homepage/9.svg"
                    alt=""
                    className="w-14 h-14 object-contain"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </div>
          </div>

          {/* Right side - Sign In / Sign Up Form */}
          <div className="md:col-span-6 bg-[#00418d] rounded-2xl p-8 shadow-xl">
            <div className="flex items-center justify-between gap-4 mb-5">
              <h2 className="text-xl font-bold text-white">
                {mode === "signin"
                  ? "Sign in to SkillKwiz"
                  : "Sign up for SkillKwiz"}
              </h2>
              <div className="flex rounded-full bg-white/15 p-1 text-xs font-medium shrink-0">
                <button
                  type="button"
                  onClick={() => setMode("signin")}
                  className={`px-3 py-1 rounded-full transition-colors ${
                    mode === "signin"
                      ? "bg-white text-[#00418d]"
                      : "text-white hover:text-yellow-200"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setMode("signup")}
                  className={`px-3 py-1 rounded-full transition-colors ${
                    mode === "signup"
                      ? "bg-white text-[#00418d]"
                      : "text-white hover:text-yellow-200"
                  }`}
                >
                  Sign Up
                </button>
              </div>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              {mode === "signup" && (
                <div>
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    className="w-full bg-white/90 text-gray-800 placeholder-gray-500 px-5 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                  />
                </div>
              )}

              <div>
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-white/90 text-gray-800 placeholder-gray-500 px-5 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                />
              </div>

              <div>
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-white/90 text-gray-800 placeholder-gray-500 px-5 py-3 rounded-full focus:outline-none focus:ring-2 focus:ring-[#f6c648]"
                />
              </div>

              {mode === "signin" && (
                <div className="flex items-center justify-between text-sm px-1">
                  <label className="flex items-center text-white/95">
                    <input type="checkbox" className="h-4 w-4 mr-2 rounded" />
                    Remember me
                  </label>
                  <a
                    href="/sample-report.pdf"
                    download="SkillKwiz-Sample-Report.pdf"
                    onClick={() =>
                      toast.success("Downloaded SkillKwiz-Sample-Report.pdf")
                    }
                    className="text-blue-200 hover:text-white underline"
                  >
                    Forget Password?
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-[#f73e5d] text-white py-3 rounded-full font-semibold hover:bg-opacity-90 transition-all shadow-md"
              >
                {mode === "signin" ? "Sign In" : "Create Account"}
              </button>

              <p className="text-center text-sm text-white/90">
                {mode === "signin" ? (
                  <>
                    Don&apos;t have an account?{" "}
                    <Link
                      href="/services?mode=signup"
                      className="text-[#f6c648] font-semibold hover:underline"
                    >
                      Sign Up on Services
                    </Link>
                  </>
                ) : (
                  <>
                    Already have an account?{" "}
                    <button
                      type="button"
                      onClick={() => setMode("signin")}
                      className="text-[#f6c648] font-semibold hover:underline"
                    >
                      Sign In
                    </button>
                  </>
                )}
              </p>

              <div className="text-center text-white pt-1">
                <p className="text-xs text-white/80 mb-3">— Or Login with —</p>
                <div className="flex justify-center space-x-4">
                  <button
                    type="button"
                    className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow hover:scale-105 transition-transform"
                    aria-label="Login with Google"
                  >
                    <img
                      src="/images/homepage/google 1.svg"
                      alt="Google"
                      className="w-5 h-5 object-contain"
                    />
                  </button>
                  <button
                    type="button"
                    className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow hover:scale-105 transition-transform"
                    aria-label="Login with Apple"
                  >
                    <img
                      src="/images/homepage/Vector.svg"
                      alt="Apple"
                      className="w-5 h-5 object-contain"
                    />
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      <ThankYouModal
        isOpen={showThankYou}
        onClose={() => setShowThankYou(false)}
        title="Thank You!"
        message={
          mode === "signin"
            ? "Thank you for signing in to SkillKwiz. Your request has been submitted."
            : "Thank you for signing up with SkillKwiz! Your account request has been received."
        }
      />
    </section>
  );
}

