import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full bg-[#00418d] text-white overflow-hidden pt-4">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-16 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            ELEVATE YOUR BUSINESS
          </h1>
          <p className="text-center max-w-3xl mx-auto text-sm mb-6">
            Skill Assessments Done With The Utmost Knowledge, Integrity, Trust,
            Respect And Security. Our Objective Is To Provide You With Accurate
            Insights Into The Skill Levels Of Your Current And Prospective
            Workforce.
          </p>
          <div className="flex justify-center">
            <Link
              href="/services?mode=signup"
              className="inline-flex items-center justify-center bg-[#f73e5d] text-white px-8 py-3 rounded-md font-medium hover:bg-opacity-90 transition-all"
            >
              Sign Up
            </Link>
          </div>
        </div>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden sm:flex items-center justify-center opacity-70 pointer-events-none z-[1]">
          <img
            src="/images/homepage/home_globe.gif"
            alt=""
            className="w-48 md:w-64 lg:w-72 h-auto object-contain"
            aria-hidden="true"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full bg-white py-8 md:py-10">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-6">
          <div className="group bg-white hover:bg-[#00418d] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl p-6 rounded-xl shadow-md border border-gray-100 flex flex-col items-center text-center min-h-[280px] will-change-transform">
            <img
              src="/images/aboutpage/eye.gif"
              alt="Our Vision"
              className="w-24 h-24 object-contain mb-4 rounded-lg bg-white p-1"
            />
            <h3 className="text-[#00418d] font-bold text-lg mb-3 group-hover:text-white transition-colors duration-300">
              OUR VISION
            </h3>
            <p className="text-sm text-gray-600 group-hover:text-white/90 transition-colors duration-300">
              We envision a future where skill assessments empower companies to
              grow confidently by hiring and developing talent based on data,
              not guesswork.
            </p>
          </div>

          <div className="group bg-white hover:bg-[#00418d] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl p-6 rounded-xl shadow-md border border-gray-100 flex flex-col items-center text-center min-h-[280px] will-change-transform">
            <img
              src="/images/aboutpage/mission.gif"
              alt="Our Mission"
              className="w-24 h-24 object-contain mb-4 rounded-lg bg-white p-1"
            />
            <h3 className="text-[#00418d] font-bold text-lg mb-3 group-hover:text-white transition-colors duration-300">
              OUR MISSION
            </h3>
            <p className="text-sm text-gray-600 group-hover:text-white/90 transition-colors duration-300">
              To deliver accurate, secure, and authenticated skill evaluations
              in trusted testing centers that simplify hiring decisions for
              organizations worldwide.
            </p>
          </div>

          <div className="group bg-white hover:bg-[#00418d] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl p-6 rounded-xl shadow-md border border-gray-100 flex flex-col items-center text-center min-h-[280px] will-change-transform">
            <img
              src="/images/aboutpage/purpose.gif"
              alt="Our Purpose"
              className="w-24 h-24 object-contain mb-4 rounded-lg bg-white p-1"
            />
            <h3 className="text-[#00418d] font-bold text-lg mb-3 group-hover:text-white transition-colors duration-300">
              OUR PURPOSE
            </h3>
            <p className="text-sm text-gray-600 group-hover:text-white/90 transition-colors duration-300">
              To create lasting stakeholder value by bridging the gap between
              verified talent capabilities and real-world business needs.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="w-full bg-white py-8 md:py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-[#00418d] mb-4">
                Who We Are ?
              </h2>
              <p className="text-[#272727] mb-4">
                We are your partner in skill assessment. Our expertise lies in
                assessing skill levels in people and quantifying them...
              </p>
              <p className="text-sm text-[#272727] mb-3">
                "SkillKwiz has a single purpose and that is to create
                stakeholder value..."
              </p>
              <p className="text-sm text-[#272727]">
                -Venugopal B A<br />
                CEO, SkillKwiz
              </p>
            </div>

            <div className="w-full md:w-1/2 flex justify-center items-center gap-4 py-4">
              <Image
                src="/images/aboutpage/about_who_we_are-0.png"
                alt="Team collaboration"
                height={463}
                width={171}
                className="rounded-2xl w-24 sm:w-28 md:w-32 h-52 sm:h-60 md:h-64 object-cover shadow-md will-change-transform animate-float-delay-2"
              />
              <Image
                src="/images/aboutpage/about_who_we_are-1.png"
                alt="Team collaboration"
                height={527}
                width={179}
                className="rounded-2xl w-24 sm:w-28 md:w-32 h-56 sm:h-64 md:h-72 object-cover shadow-md will-change-transform animate-float-delay-1"
              />
              <Image
                src="/images/aboutpage/about_who_we_are-2.png"
                alt="Team collaboration"
                height={469}
                width={179}
                className="rounded-2xl w-24 sm:w-28 md:w-32 h-52 sm:h-60 md:h-64 object-cover shadow-md will-change-transform animate-float"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="w-full bg-white py-8 md:py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-full md:w-1/3">
              <div className="relative">
                <div className="bg-[#f73e5d] p-4">
                  <Image
                    src="/images/aboutpage/Venugopal.png"
                    alt="CEO"
                    width={300}
                    height={300}
                    className="w-full h-auto"
                  />
                </div>
                <div className="bg-[#f73e5d] text-white text-center py-3 font-bold text-xl">
                  CEO
                </div>
              </div>
            </div>
            <div className="w-full md:w-2/3">
              <p className="text-[#272727] mb-6">
                Venugopal B A, a veteran leader in the IT industry with
                experience spanning 24 years in senior leadership roles, has
                chosen to take on the mantle of leading SkillKwiz. His
                understanding of one of the key challenges faced by the services
                sector gave birth to the vision that is SkillKwiz today.
              </p>
              <p className="text-[#272727]">
                With a rich background in the technology industry, he aims to
                establish SkillKwiz as an AI first and foremost company. He is
                poised to take SkillKwiz to its next level of growth by turning
                it into a company that is shaped entirely by the market it
                serves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section id="video" className="w-full bg-white py-8 md:py-10">
        <div className="max-w-5xl mx-auto px-6">
          <div className="relative rounded-xl overflow-hidden shadow-lg bg-black">
            <video
              className="w-full aspect-video block"
              controls
              playsInline
              preload="metadata"
              poster="/images/aboutpage/about_video_thumb.jpg"
            >
              <source
                src="/images/aboutpage/about_video.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>
    </>
  );
}
