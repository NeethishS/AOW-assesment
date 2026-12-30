"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const valueCards = [
  {
    title: "Skill Library",
    gif: "/images/homepage/books.gif",
    description:
      "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
  },
  {
    title: "Secure Testing",
    gif: "/images/homepage/guard.gif",
    description:
      "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition, security numbers, which are then periodically validated throughout the test.",
  },
  {
    title: "Flexible Pricing",
    gif: "/images/homepage/dollar.gif",
    description:
      "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
  },
];

export default function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-10 md:py-12 text-white relative overflow-hidden bg-white"
    >
      {/* Full-section blue banner background */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          className="w-full h-full object-cover"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[#001d4a]/25" />

        {/* Globe animation on lower background */}
        <div className="absolute bottom-0 left-0 right-0 h-[40%] flex justify-center items-center opacity-80">
          <img
            src="/images/homepage/home_globe.gif"
            alt=""
            className="w-56 sm:w-72 md:w-96 h-auto object-contain"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-2">
          Why Choose{" "}
          <span className="text-white">
            Skill<span className="text-[#f73e5d]">Kwiz</span>
          </span>{" "}
          ?
        </h2>
        <p className="text-center max-w-3xl mx-auto mb-8 text-sm text-white/95">
          Discover our unique value propositions designed to enhance your
          recruitment strategy.
          <br />
          Experience the difference SkillKwiz can make in your organization.
        </p>

        {/* Responsive 3-column grid — zero overlap, zero text cut off */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 items-stretch">
          {valueCards.map((card, index) => (
            <div
              key={card.title}
              className={`transition-all duration-700 ease-out will-change-transform ${
                isVisible
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-8 scale-95"
              }`}
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <div className="h-full bg-white rounded-xl p-6 text-black shadow-lg border border-gray-100 flex flex-col items-center text-center transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl">
                <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden p-1 mb-4 shrink-0">
                  <img
                    src={card.gif}
                    alt={card.title}
                    className="w-14 h-14 object-contain"
                  />
                </div>
                <h3 className="text-[#00418d] text-xl font-bold mb-3">
                  {card.title}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-4 relative z-20">
          <h3 className="text-2xl font-bold mb-2">
            Join the Talent Revolution
          </h3>
          <p className="max-w-2xl mx-auto mb-5 text-sm text-white/95">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-medium hover:bg-opacity-90 hover:scale-[1.02] transition-all"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
