"use client";

import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface Testimonial {
  id: number;
  name: string;
  title: string;
  quote: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Jennifer Cooper",
    title: "Startup Founder, TechFlow",
    quote:
      "SkillKwiz has transformed our hiring process. We've reduced our time-to-hire by 40% and improved candidate quality significantly. The detailed skill reports give us confidence in every hiring decision.",
    image: "/images/homepage/5.png",
  },
  {
    id: 2,
    name: "Michael Donovan",
    title: "HR Director, Global Systems",
    quote:
      "As an enterprise with hundreds of technical hires annually, SkillKwiz has been invaluable. Their comprehensive skill assessments and secure testing environment ensure we get accurate insights into candidate capabilities.",
    image: "/images/homepage/6.png",
  },
  {
    id: 3,
    name: "Sarah Johnson",
    title: "Talent Acquisition, InnovateTech",
    quote:
      "The flexibility of SkillKwiz's platform is what sets it apart. We can customize assessments to our specific needs, and the detailed reports help us make data-driven hiring decisions every time.",
    image: "/images/homepage/6.png",
  },
  {
    id: 4,
    name: "David Chen",
    title: "CTO, FutureTech Solutions",
    quote:
      "The technical assessments from SkillKwiz have been spot-on. We're able to quickly identify candidates with the right skills, saving our engineering team countless hours of interview time.",
    image: "/images/homepage/5.png",
  },
  {
    id: 5,
    name: "Emily Rodriguez",
    title: "Recruiting Manager, Innovate Inc",
    quote:
      "SkillKwiz has become an essential part of our hiring toolkit. The platform is intuitive, the assessments are comprehensive, and the customer support is exceptional.",
    image: "/images/homepage/7.png",
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-rotate testimonials cleanly without stale closures
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [activeIndex]);

  const total = testimonials.length;
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;
  const visibleTestimonials = [
    testimonials[prevIndex],
    testimonials[activeIndex],
    testimonials[nextIndex],
  ];

  const goToPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section className="py-10 md:py-12 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading with subtle watermark matching reference mockup */}
        <div className="relative flex items-center justify-center mb-8">
          <span
            aria-hidden="true"
            className="hidden sm:block select-none pointer-events-none text-5xl md:text-7xl font-black tracking-[0.2em] text-gray-100 uppercase leading-none"
          >
            TESTIMONIALS
          </span>
          <h2 className="sm:absolute text-3xl font-bold text-center text-gray-900">
            What Our Clients Say
          </h2>
        </div>

        <div className="relative px-0 md:px-10">
          {/* Navigation buttons */}
          <button
            type="button"
            onClick={goToPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-30 bg-white border border-gray-200 rounded-full p-2 shadow-md hover:bg-gray-50 focus:outline-none hidden md:flex items-center justify-center"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-[#00418d]" />
          </button>

          <button
            type="button"
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-30 bg-white border border-gray-200 rounded-full p-2 shadow-md hover:bg-gray-50 focus:outline-none hidden md:flex items-center justify-center"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-[#00418d]" />
          </button>

          {/* Testimonial cards (SSR-consistent, zero hydration flash) */}
          <div className="flex justify-center items-center gap-4 md:gap-6 mb-6">
            {visibleTestimonials.map((testimonial, slot) => {
              const isCenter = slot === 1;
              return (
                <div
                  key={`${testimonial.id}-${slot}`}
                  className={`bg-[#00418d] rounded-xl text-white transition-all duration-300 ease-out flex-col items-center justify-start ${
                    isCenter
                      ? "flex w-full md:w-[46%] min-h-[280px] p-6 z-20 shadow-xl"
                      : "hidden md:flex md:w-[27%] min-h-[230px] p-4 opacity-85 z-10 shadow-md hover:opacity-100"
                  }`}
                >
                  <div className="flex flex-col items-center mb-3">
                    <div
                      className={`rounded-full overflow-hidden mb-2 border-2 border-white bg-gray-100 ${
                        isCenter ? "w-20 h-20" : "w-14 h-14"
                      }`}
                    >
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        width={isCenter ? 80 : 56}
                        height={isCenter ? 80 : 56}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3
                      className={`font-bold text-center ${
                        isCenter ? "text-lg" : "text-sm"
                      }`}
                    >
                      {testimonial.name}
                    </h3>
                    <p
                      className={`text-center text-blue-100 ${
                        isCenter ? "text-sm" : "text-xs"
                      }`}
                    >
                      {testimonial.title}
                    </p>
                    <div className="flex mt-1.5 gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`fill-[#f6c648] text-[#f6c648] ${
                            isCenter ? "w-4 h-4" : "w-3 h-3"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p
                    className={`text-center text-white/95 leading-relaxed ${
                      isCenter ? "text-sm" : "text-xs line-clamp-3"
                    }`}
                  >
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                </div>
              );
            })}
          </div>

          {/* Pagination dots */}
          <div className="flex justify-center space-x-2">
            {testimonials.map((t, index) => (
              <button
                type="button"
                key={t.id}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === activeIndex
                    ? "bg-[#00418d]"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
