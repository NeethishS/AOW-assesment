"use client";

import Image from "next/image";
import Link from "next/link";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* Hero Section matching reference mockup */}
      <section className="relative w-full bg-white overflow-hidden">
        {/* Upper dark blue video hero with reduced width and curved edges */}
        <div className="max-w-[1520px] mx-auto px-1.5 sm:px-2 mt-3">
          <div className="relative w-full bg-[#021b52] text-white rounded-3xl overflow-hidden shadow-lg">
            <video
              className="absolute inset-0 w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
            >
              <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div className="absolute inset-0 bg-[#021b52]/35 pointer-events-none" />

            <div className="max-w-6xl mx-auto px-6 sm:px-10 pt-14 md:pt-16 pb-36 sm:pb-44 md:pb-52 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 text-left">
                  <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-tight mb-3">
                    Master Your Skills with
                    <br />
                    Engaging Quizzes!
                  </h1>
                  <p className="text-sm sm:text-base text-white/90 max-w-md mb-5 leading-relaxed">
                    Interactive, fun, and personalized learning designed to boost
                    your knowledge effortlessly.
                  </p>
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center bg-[#f73e5d] text-white px-8 py-2.5 rounded-full text-sm sm:text-base font-medium hover:bg-opacity-90 transition-all shadow-md"
                  >
                    Get Started
                  </Link>
                </div>

                <div className="md:col-span-5 flex justify-center md:justify-end items-center md:pr-4">
                  <img
                    src="/images/homepage/home_globe.gif"
                    alt="SkillKwiz global assessment platform"
                    className="w-44 sm:w-52 md:w-60 h-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Overlapping 3D figures with orange headsets & laptops */}
        <div className="relative z-20 -mt-24 sm:-mt-32 md:-mt-40 w-full px-4">
          <div className="max-w-5xl mx-auto flex justify-center">
            <Image
              src="/images/homepage/call-center.png"
              alt="Candidates taking SkillKwiz assessments with headsets"
              width={1280}
              height={636}
              priority
              className="w-full max-w-4xl h-auto max-h-[320px] sm:max-h-[380px] md:max-h-[420px] object-contain"
            />
          </div>
        </div>

        {/* Bottom-left orange chevron ribbon */}
        <div className="relative z-30 -mt-8 sm:-mt-12 md:-mt-16 pb-6">
          <div
            className="bg-[#e87c00] text-white py-3 sm:py-3.5 pl-6 sm:pl-10 pr-12 sm:pr-16 inline-block shadow-md"
            style={{
              clipPath: "polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%)",
            }}
          >
            <h2 className="text-base sm:text-lg font-bold leading-snug">
              SkillKwiz – Verified Skills,
              <br />
              Simplified Hiring
            </h2>
          </div>
        </div>
      </section>

      {/* 4-Slide Feature Carousel */}
      <LetterCarousel />

      <div className="bg-white relative">
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
