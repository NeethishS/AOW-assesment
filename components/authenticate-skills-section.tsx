"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function AuthenticateSkillsSection() {
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const [row1Visible, setRow1Visible] = useState(false);
  const [row2Visible, setRow2Visible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === row1Ref.current) setRow1Visible(true);
            if (entry.target === row2Ref.current) setRow2Visible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (row1Ref.current) observer.observe(row1Ref.current);
    if (row2Ref.current) observer.observe(row2Ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-10 md:py-14 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 space-y-12 md:space-y-16">
        {/* Row 1: Single tilted cards flanking center text */}
        <div
          ref={row1Ref}
          className="flex flex-col md:flex-row items-center justify-between gap-8"
        >
          {/* Left card: Businessman */}
          <div
            className={`w-full md:w-1/3 flex justify-center transition-all duration-700 ease-out will-change-transform ${
              row1Visible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="animate-float w-[78%] max-w-[260px]">
              <div className="transition-transform duration-300 ease-out hover:scale-105 hover:-translate-y-1">
                <Image
                  src="/images/homepage/skills_2.png"
                  alt="Professional facing digital assessment grid"
                  width={350}
                  height={521}
                  className="w-full h-auto object-contain drop-shadow-lg"
                />
              </div>
            </div>
          </div>

          {/* Center text */}
          <div
            className={`w-full md:w-1/3 text-center px-2 transition-all duration-700 ease-out delay-100 ${
              row1Visible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            <h2 className="text-3xl font-bold text-[#00418d] mb-4 leading-snug">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700 leading-relaxed">
              SkillKwiz seeks to benchmark people&apos;s skills in their chosen
              profession. We conduct skill testing in secure centers with
              candidate authentication. The skill reports will be available to
              you, so you no longer have to conduct technical interviews.
            </p>
          </div>

          {/* Right card: Developer at laptop */}
          <div
            className={`w-full md:w-1/3 flex justify-center transition-all duration-700 ease-out delay-150 will-change-transform ${
              row1Visible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            <div className="animate-float-delay-1 w-[78%] max-w-[260px]">
              <div className="transition-transform duration-300 ease-out hover:scale-105 hover:-translate-y-1">
                <Image
                  src="/images/homepage/skills_1.png"
                  alt="Developer working at night"
                  width={350}
                  height={521}
                  className="w-full h-auto object-contain drop-shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Crossed X-fan card stacks flanking center text */}
        <div
          ref={row2Ref}
          className="flex flex-col md:flex-row items-center justify-between gap-8"
        >
          {/* Left crossed stack: skills_2 behind skills_3 */}
          <div
            className={`group relative w-full md:w-1/3 h-[340px] sm:h-[380px] flex items-center justify-center transition-all duration-700 ease-out will-change-transform ${
              row2Visible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            <div
              className={`absolute w-[74%] max-w-[255px] z-10 transition-transform duration-500 ease-out will-change-transform ${
                row2Visible
                  ? "rotate-6 translate-x-3 translate-y-2 group-hover:rotate-12 group-hover:translate-x-5"
                  : "rotate-0 translate-x-0 translate-y-0"
              }`}
            >
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional facing digital assessment grid"
                width={350}
                height={521}
                className="w-full h-auto object-contain drop-shadow-md"
              />
            </div>

            <div
              className={`absolute w-[74%] max-w-[255px] z-20 transition-transform duration-500 ease-out will-change-transform ${
                row2Visible
                  ? "-rotate-3 -translate-x-2 -translate-y-2 group-hover:-rotate-6 group-hover:-translate-x-4 group-hover:-translate-y-3"
                  : "rotate-0 translate-x-0 translate-y-0"
              }`}
            >
              <Image
                src="/images/homepage/skills_3.png"
                alt="Professional working on digital tablet"
                width={350}
                height={520}
                className="w-full h-auto object-contain drop-shadow-xl"
              />
            </div>
          </div>

          {/* Center text */}
          <div
            className={`w-full md:w-1/3 text-center px-2 z-20 transition-all duration-700 ease-out delay-100 ${
              row2Visible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            <h2 className="text-3xl font-bold text-[#00418d] mb-4 leading-snug">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700 leading-relaxed">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Right crossed stack: skills_1 behind skills_4 */}
          <div
            className={`group relative w-full md:w-1/3 h-[340px] sm:h-[380px] flex items-center justify-center transition-all duration-700 ease-out delay-150 will-change-transform ${
              row2Visible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            <div
              className={`absolute w-[74%] max-w-[255px] z-10 transition-transform duration-500 ease-out will-change-transform ${
                row2Visible
                  ? "-rotate-6 -translate-x-3 translate-y-2 group-hover:-rotate-12 group-hover:-translate-x-5"
                  : "rotate-0 translate-x-0 translate-y-0"
              }`}
            >
              <Image
                src="/images/homepage/skills_1.png"
                alt="Developer working at night"
                width={350}
                height={521}
                className="w-full h-auto object-contain drop-shadow-md"
              />
            </div>

            <div
              className={`absolute w-[74%] max-w-[255px] z-20 transition-transform duration-500 ease-out will-change-transform ${
                row2Visible
                  ? "rotate-3 translate-x-2 -translate-y-2 group-hover:rotate-6 group-hover:translate-x-4 group-hover:-translate-y-3"
                  : "rotate-0 translate-x-0 translate-y-0"
              }`}
            >
              <Image
                src="/images/homepage/skills_4.png"
                alt="Business professional at workstation"
                width={350}
                height={520}
                className="w-full h-auto object-contain drop-shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
