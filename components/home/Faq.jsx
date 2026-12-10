// "use client";
import Image from "next/image";
import React from "react";
import countries from "@/data/countries.json";
import Link from "next/link";
import Title from "@/components/ui/Title";

const Faq = () => {
  if (!countries || countries.length === 0) {
    return (
      <section className="bg-white py-12 md:py-16 lg:py-20 xl:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500">
            No countries data available
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="faq" className="bg-white py-8 md:py-12 lg:py-26 xl:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* head text */}
        <Title title={"Faq"} subtitle={" Based On Countries"} />

        {/* Countries Pill Row */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {countries.map((country, index) => (
            <Link
              href={`/faq/${country.key}`}
              key={country.code}
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-gray-200 bg-white px-3.5 py-2.5 transition-all duration-200 hover:border-[#364bc5] hover:bg-[#364bc5]/5 hover:shadow-md"
              style={{
                animation: `fadeInUp 0.4s ease-out ${index * 0.05}s both`,
              }}
            >
              {country.code && (
                <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full shadow-sm">
                  <Image
                    src={`/flags/${country.code}.svg`}
                    alt={`${country.name} flag`}
                    width={32}
                    height={32}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <span className="text-sm font-semibold whitespace-nowrap text-gray-700 transition-colors duration-200 group-hover:text-[#364bc5]">
                {country.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
