import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Play,
  BookOpen,
  ArrowRight,
  Award,
  Youtube,
  Search,
} from "lucide-react";

function renderTopicContent(topic) {
  if (typeof topic === "string") {
    return <span className="line-clamp-1">{topic}</span>;
  }

  if (topic?.type === "flags" && Array.isArray(topic.countries)) {
    const label = topic.countries.map((country) => country.name).join(", ");

    return (
      <span
        className="flex flex-wrap items-center gap-1.5"
        aria-label={label}
        title={label}
      >
        {topic.countries.map((country) => (
          <span
            key={country.code}
            className="inline-flex rounded-[3px] border border-gray-200 bg-white p-0.5"
            title={country.name}
          >
            <Image
              src={`/flags/${country.code}.svg`}
              alt={country.name}
              width={14}
              height={10}
              className="h-3 w-[18px]"
            />
          </span>
        ))}
      </span>
    );
  }

  return null;
}

export default function CourseCard({ course }) {
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Accent bar */}
      <div className="h-1.5 w-full bg-linear-to-r from-[#364bc5] to-[#5b6fd8]"></div>

      <div className="flex grow flex-col justify-between p-4">
        {/* Header */}
        <div className="mb-2">
          <h2 className="mb-2 line-clamp-2 h-15 text-2xl font-bold text-gray-900 transition-colors group-hover:text-[#364bc5]">
            {course.title}
          </h2>
          <p className="text-md line-clamp-2 h-12 text-gray-600">
            {course.goal || "\u00A0"}
          </p>
        </div>

        {/* Price Badge */}
        <div className="mb-4 inline-flex items-baseline gap-2 rounded-lg bg-linear-to-r from-[#364bc5]/10 to-[#5b6fd8]/10 px-4 py-2">
          <span className="text-2xl font-bold text-[#364bc5]">
            {course.currency} {course.price}
          </span>
          <span className="text-sm text-gray-400 line-through">
            {course.fake_price} ৳
          </span>
        </div>

        {/* Classes Info - Compact */}
        {course.classes && (
          <div className="text-md mb-4 flex items-center gap-3">
            <div className="text-md flex items-center gap-1.5">
              <BookOpen size={14} className="text-[#364bc5]" />
              <span className="font-semibold text-gray-900">
                {course.classes.total}
              </span>
              <span className="text-gray-500">Classes</span>
            </div>
            {course.classes.live > 0 && (
              <>
                <span className="text-gray-300">•</span>
                <span className="text-gray-600">
                  {course.classes.recorded === 0
                    ? "All Live 1:1"
                    : `${course.classes.live} Live`}
                </span>
              </>
            )}
            {course.classes.recorded > 0 && (
              <>
                <span className="text-gray-300">•</span>
                <span className="text-gray-600">
                  {course.classes.recorded} Recorded
                </span>
              </>
            )}
          </div>
        )}

        {/* Key Topics - Compact List */}
        <div className="mb-4 grow">
          <p className="mb-2 text-sm font-semibold tracking-wide text-gray-900 uppercase">
            What {"You'll"} Learn
          </p>
          <ul className="min-h-30 space-y-1.5">
            {course.topics &&
              course.topics.slice(0, 4).map((topic, index) => (
                <li
                  key={index}
                  className="text-md flex items-start gap-2 text-gray-700"
                >
                  <CheckCircle2
                    size={12}
                    className="mt-0.5 shrink-0 text-[#364bc5]"
                  />
                  {renderTopicContent(topic)}
                </li>
              ))}
          </ul>
        </div>

        {/* Course eligibility note */}
        {course.note && (
          <p className="mb-3 rounded-lg border border-[#364bc5]/20 bg-[#364bc5]/8 px-3 py-2 text-xs leading-relaxed text-[#364bc5]">
            ℹ️ {course.note}
          </p>
        )}

        <div className="mb-5 flex min-h-8 flex-wrap gap-1.5">
          {course.includes &&
            course.includes.slice(0, 3).map((item, index) => (
              <span
                key={index}
                className="rounded-md bg-gray-300 px-2.5 py-1 text-xs font-bold text-black"
              >
                {item}
              </span>
            ))}
          {course.includes && course.includes.length > 3 && (
            <span className="rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
              +{course.includes.length - 3}
            </span>
          )}
        </div>

        {/* CTA Button - Fixed at bottom */}
        <div className="mt-auto flex items-center justify-between gap-3">
          {course.know_more && (
            <div className="w-full">
              <Link
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Know more about ${course.title} on YouTube (opens in new tab)`}
                href={course.know_more}
                className="group/btn flex w-full items-center justify-center gap-2 rounded-lg bg-[#364bc5] px-4 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-[#2d3da8] hover:shadow-lg"
              >
                Know More
                <Youtube
                  size={16}
                  className="transition-transform group-hover/btn:translate-x-1"
                />
              </Link>
            </div>
          )}

          <div className="w-full">
            <Link
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Register for ${course.title} (opens in new tab)`}
              href={`https://forms.gle/WQybuADYXdPmXrqn7`}
              data-track="enroll_click"
              data-track-item={course.id}
              className="group/btn flex w-full items-center justify-center gap-2 rounded-lg bg-[#364bc5] px-4 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-[#2d3da8] hover:shadow-lg"
            >
              Register Now
              <ArrowRight
                size={16}
                className="transition-transform group-hover/btn:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Hover Effect Overlay */}
      <div className="pointer-events-none absolute inset-0 rounded-xl border-2 border-[#364bc5] opacity-0 transition-opacity group-hover:opacity-100"></div>
    </div>
  );
}
