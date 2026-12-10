import Image from "next/image";
import PageShell from "@/components/layout/PageShell";
import Link from "next/link";
import { FAQ_REGISTRY } from "@/lib/faqRegistry";
import { pageMetadata } from "@/lib/seo";

const primary = "#364bc5";

export const metadata = pageMetadata({
  title: "Study Abroad FAQ by Country | Career Abroad Mentors",
  description:
    "Country-by-country FAQ for studying in Europe — admission, scholarships, visa and documents for France, Germany, Italy, Spain and 11 more destinations.",
  path: "/faq",
});

export default function FaqIndexPage() {
  const countries = Object.entries(FAQ_REGISTRY).map(([key, config]) => ({
    key,
    name: config.name,
    flag: config.flag,
    count: config.data.length,
  }));

  return (
    <PageShell className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-wider text-gray-500">
            Frequently Asked Questions
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900">
            FAQ — <span style={{ color: primary }}>Based On Countries</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600">
            Pick your destination to see real answers about admission,
            scholarships, visa and documents — written from our mentors&apos;
            own experience.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {countries.map((country) => (
            <Link
              key={country.key}
              href={`/faq/${country.key}`}
              className="group flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 transition-all hover:shadow-md hover:-translate-y-0.5"
              style={{ minHeight: "64px" }}
            >
              <span className="inline-flex shrink-0 rounded-[3px] border border-gray-200 p-0.5">
                <Image
                  src={country.flag}
                  alt=""
                  width={28}
                  height={20}
                  className="h-5 w-7 object-cover"
                />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-gray-900 group-hover:text-[#364bc5] transition-colors">
                  {country.name}
                </span>
                <span className="block text-xs text-gray-400">
                  {country.count} answers
                </span>
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-gray-200 bg-gray-50 p-6 sm:p-8 text-center">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
            Didn&apos;t find your question?
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Ask MentorBOT (bottom-right corner) or book a 1:1 session with a
            country-specific mentor.
          </p>
          <Link
            href="/#mentors"
            className="mt-4 inline-flex items-center justify-center rounded-2xl px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            style={{ backgroundColor: primary }}
          >
            Book a 1:1 Session
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
