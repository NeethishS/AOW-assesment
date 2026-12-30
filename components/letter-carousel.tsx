"use client";
import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  title: string;
  backgroundImage: string;
  alt: string;
}

const slides: CarouselSlide[] = [
  {
    title: "Skill Assessment",
    backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
    alt: "Verified identity and skill assessment credentials",
  },
  {
    title: "Quiz Excellence",
    backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
    alt: "Selecting top talent through interactive quizzes",
  },
  {
    title: "Learning Journey",
    backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
    alt: "Candidates taking assessments in secure testing centers",
  },
  {
    title: "Hiring Simplified",
    backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
    alt: "Tested skills library and verified certifications",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, []);

  // Continuously auto-advance slides every 3.5s
  useEffect(() => {
    const interval = setInterval(nextSlide, 3500);
    return () => clearInterval(interval);
  }, [currentSlide, nextSlide]);

  // Keyboard Left/Right arrow navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  return (
    <section
      className="relative w-full mt-4 pt-2 pb-2 bg-white overflow-hidden border-b border-gray-100"
      aria-label="SkillKwiz Hero Banner"
    >
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
        <div className="relative w-full h-[420px] md:h-[520px] overflow-hidden">
          {slides.map((slide, index) => {
            const isActive = index === currentSlide;
            const HeadingTag = isActive ? "h1" : "h2";

            return (
              <div
                key={slide.title}
                className={`absolute inset-0 w-full h-full bg-white transition-all duration-500 ease-in-out ${
                  isActive
                    ? "opacity-100 translate-x-0 z-10"
                    : index < currentSlide
                    ? "opacity-0 -translate-x-full z-0 pointer-events-none"
                    : "opacity-0 translate-x-full z-0 pointer-events-none"
                }`}
                aria-hidden={!isActive}
              >
                {/* Consistent vertical layout: heading cleanly at top above the image */}
                <div className="h-full px-10 sm:px-14 pt-4 pb-12 flex flex-col items-center gap-3 md:gap-4">
                  {/* Dedicated top heading container */}
                  <div className="relative z-10 w-full max-w-xl text-center shrink-0">
                    <HeadingTag className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-[1.2] py-1 bg-gradient-to-r from-[#00418d] via-[#1a62b8] to-[#f6c648] bg-clip-text text-transparent">
                      {slide.title}
                    </HeadingTag>
                    <div className="mt-1.5 mx-auto h-1 w-20 rounded-full bg-gradient-to-r from-[#00418d] to-[#f6c648]" />
                  </div>

                  {/* Image container strictly below the heading */}
                  <div className="relative flex-1 w-full min-h-0">
                    <Image
                      src={slide.backgroundImage}
                      alt={slide.alt}
                      fill
                      sizes="(max-width: 768px) 90vw, 760px"
                      className="object-contain object-center"
                      priority={index === 0}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation buttons brought closer to the carousel image */}
        <button
          type="button"
          onClick={prevSlide}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-white border border-gray-200 p-2 sm:p-2.5 rounded-full shadow-md z-20 transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6 text-[#00418d]" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-white border border-gray-200 p-2 sm:p-2.5 rounded-full shadow-md z-20 transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6 text-[#00418d]" />
        </button>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm border border-gray-200/80">
        {slides.map((slide, index) => (
          <button
            type="button"
            key={slide.title}
            onClick={() => setCurrentSlide(index)}
            className={`h-2.5 rounded-full transition-all ${
              index === currentSlide
                ? "bg-[#f73e5d] w-8"
                : "bg-[#00418d]/35 hover:bg-[#00418d]/60 w-2.5"
            }`}
            aria-label={`Go to slide ${index + 1}: ${slide.title}`}
          />
        ))}
      </div>
    </section>
  );
}
