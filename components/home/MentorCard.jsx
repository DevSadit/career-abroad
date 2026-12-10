import Image from "next/image";
import Link from "next/link";
import React from "react";

const MentorCard = ({ mentor }) => {
  return (
    <div className="group transform overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md transition-all duration-500 hover:-translate-y-1 hover:border-[#364bc5]/30 hover:shadow-2xl hover:shadow-[#364bc5]/10">
      <div className="p-6 md:p-8">
        <div className="flex flex-col gap-6 sm:flex-row">
          {/* Profile Image */}
          <div className="mx-auto shrink-0 sm:mx-0">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-linear-to-r from-[#364bc5] to-indigo-400 opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-30" />
              <div className="relative h-28 w-28 overflow-hidden rounded-full ring-4 ring-gray-100 transition-all duration-300 group-hover:ring-[#364bc5]/20 md:h-32 md:w-32">
                <Image
                  className="rounded-full object-cover transition-transform duration-500 group-hover:scale-110"
                  src={mentor.image}
                  width={128}
                  height={128}
                  alt={`${mentor.name} profile`}
                />
              </div>
              {/* Status Badge */}
              <div className="absolute -right-2 -bottom-2 scale-90 transform rounded-full bg-[#364bc5] px-3 py-1 text-xs text-white opacity-0 shadow-lg transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                Expert
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 space-y-4">
            {/* Name and Status */}
            <div>
              <h3 className="mb-2 text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-[#364bc5] md:text-2xl">
                {mentor.name}
              </h3>
              {mentor.currentStatus && (
                <div className="inline-flex items-center rounded-full border border-[#364bc5]/20 bg-linear-to-r from-[#364bc5]/10 to-indigo-100 px-3 py-1">
                  <span className="text-sm font-medium text-gray-700 italic md:text-base">
                    {mentor.currentStatus}
                  </span>
                </div>
              )}
            </div>

            {/* Experience */}
            <div className="relative border-l-2 border-[#364bc5]/20 pl-4 transition-colors duration-300 group-hover:border-[#364bc5]">
              <div className="space-y-2">
                {mentor.education.map((edu, index) => (
                  <div key={index} className="group/edu flex items-start gap-2">
                    <div className="mt-1.5 shrink-0">
                      <div className="h-1.5 w-1.5 rounded-full bg-[#364bc5] transition-transform duration-300 group-hover/edu:scale-150" />
                    </div>
                    <p className="text-sm font-medium text-gray-700 transition-colors duration-200 group-hover/edu:text-[#364bc5] md:text-base">
                      {edu}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Expertise Countries */}
            {mentor.expertiseCountries?.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {mentor.expertiseCountries.map((country) => (
                  <span
                    key={country.code}
                    className="inline-flex rounded-[3px] border border-gray-200 bg-white p-0.5"
                    title={country.name}
                  >
                    <Image
                      src={`/flags/${country.code}.svg`}
                      alt={country.name}
                      width={20}
                      height={14}
                      className="h-3.5 w-5 object-cover"
                    />
                  </span>
                ))}
              </div>
            )}

            {/* ✅ Book a Session Button (Conditional) */}
            {mentor.book_a_session && (
              <div className="pt-2">
                <Link
                  href={mentor.book_a_session}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="book_session_click"
                  data-track-mentor-name={mentor.name}
                  data-track-placement="home_mentors"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-linear-to-r from-[#364bc5] to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#364bc5]/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#364bc5]/40 active:scale-95 sm:w-fit md:text-base"
                >
                  Book a Session
                  <svg
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Accent Bar */}
      <div className="h-1.5 bg-linear-to-r from-transparent via-[#364bc5] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </div>
  );
};

export default MentorCard;
