import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaArrowRight, FaCheck } from "react-icons/fa";
import StatsCounter from "@/components/home/StatsCounter";

const Hero = () => {
  const features = [
    { text: "Best Mentors Guidance" },
    { text: "Trusted by Students" },
    { text: "Realistic Information" },
    { text: "Live One on One Classes" },
  ];
  return (
    <section
      id="/"
      className="flex items-center justify-center overflow-x-clip px-4 py-8 sm:px-6 lg:min-h-[calc(100svh-var(--header-h))] lg:px-8 lg:py-4"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:gap-16">
          {/* Right Side - Image (appears below content on mobile) */}
          <div className="order-2 w-full max-w-md flex-1 lg:order-2 lg:max-w-lg">
            <div className="relative">
              {/* Soft background glow */}
              <div className="absolute"></div>

              {/* Simple image with clean styling */}
              <div className="relative">
                <div className="absolute -top-4 -left-4 h-20 w-20 rounded-tl-3xl border-t-4 border-l-4 border-[#364bc5]"></div>
                <div className="absolute -right-4 -bottom-4 h-20 w-20 rounded-br-3xl border-r-4 border-b-4 border-[#364bc5]"></div>

                <Image
                  src={"/MentorsPanel.png"}
                  width={600}
                  height={700}
                  alt="Students studying abroad"
                  className="short:w-auto! short:max-h-[440px]! short:mx-auto! h-auto w-full rounded-xl"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>

              {/* Subtle decorative elements */}
              <div className="absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-indigo-200 opacity-30 blur-2xl"></div>
              <div className="absolute -top-6 -left-6 h-32 w-32 rounded-full bg-purple-200 opacity-30 blur-2xl"></div>
            </div>

            {/* Slogan below photo */}
            <p
              className="short:mt-5! mt-8 text-center text-base font-medium italic sm:text-lg"
              style={{ color: "#364bc5" }}
            >
              &ldquo;An Expert Mentor&rsquo;s session can change your
              future.&rdquo;
            </p>
          </div>

          {/* Left Side - Content (appears first on mobile) */}
          <div className="squat:space-y-5! short:space-y-4! order-1 flex-1 space-y-6 text-center lg:order-1 lg:text-left">
            <h1 className="short:text-5xl! text-4xl leading-tight font-bold text-gray-900 sm:text-5xl lg:text-6xl">
              <span className="bg-clip-text text-[#364bc5]">Career Abroad</span>{" "}
              Mentors
            </h1>
            {/* Underline decoration */}
            <div className="mx-auto h-1 w-20 rounded-full bg-indigo-600 md:mx-0 md:w-28"></div>

            <p className="max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">
              LIVE guidance to help you win scholarships, funding, admission,
              and visas for studying abroad. Connect directly with mentors who
              are currently studying/working abroad and learn the complete
              process through interactive 1:1 sessions + recordings.
            </p>

            {/* features */}
            <div className="squat:py-3! short:py-2! grid grid-cols-1 gap-3 py-4 sm:grid-cols-2 md:gap-4 lg:gap-5">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-2 md:gap-3">
                  <div className="mt-1 shrink-0">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 md:h-6 md:w-6">
                      <FaCheck className="h-2.5 w-2.5 text-white md:h-3 md:w-3" />
                    </div>
                  </div>
                  <span className="text-sm font-medium text-gray-700 md:text-base">
                    {feature.text}
                  </span>
                </div>
              ))}
            </div>

            {/* btn */}
            <div className="short:pt-3! flex flex-col items-center justify-between pt-4 md:flex-row md:pt-6">
              <div className="grid w-full grid-cols-2 gap-2.5 md:w-auto">
                <Link
                  href={"/complete-mentorship-program"}
                  className="inline-flex items-center justify-between gap-2 rounded-full bg-[#364bc5] px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#2a3ba0] hover:shadow-xl"
                >
                  Mentorship
                  <FaArrowRight className="h-3.5 w-3.5 shrink-0" />
                </Link>
                <Link
                  href={"/courses"}
                  className="inline-flex items-center justify-between gap-2 rounded-full bg-[#364bc5] px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#2a3ba0] hover:shadow-xl"
                >
                  Courses
                  <FaArrowRight className="h-3.5 w-3.5 shrink-0" />
                </Link>
                <Link
                  href={"/services"}
                  className="inline-flex items-center justify-between gap-2 rounded-full border-2 border-[#364bc5] px-5 py-2.5 text-sm font-semibold text-[#364bc5] transition-all duration-300 hover:bg-[#364bc5] hover:text-white"
                >
                  Services
                  <FaArrowRight className="h-3.5 w-3.5 shrink-0" />
                </Link>
                <Link
                  href={"/scholarships"}
                  className="inline-flex items-center justify-between gap-2 rounded-full border-2 border-[#364bc5] px-5 py-2.5 text-sm font-semibold text-[#364bc5] transition-all duration-300 hover:bg-[#364bc5] hover:text-white"
                >
                  Scholarships
                  <FaArrowRight className="h-3.5 w-3.5 shrink-0" />
                </Link>
              </div>

              {/* Stats or Features */}
              <StatsCounter />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
