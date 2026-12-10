import Link from "next/link";
import site from "@/data/site.json";

const primary = "#364bc5";

export const metadata = {
  title: "Page Not Found | Career Abroad Mentors",
};

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-white px-4">
      <div className="max-w-xl w-full text-center py-16">
        <p
          className="text-7xl sm:text-8xl font-bold tracking-tight"
          style={{ color: `${primary}22` }}
        >
          404
        </p>
        <h1 className="mt-4 text-2xl sm:text-3xl font-semibold text-gray-900">
          This page doesn&apos;t exist
        </h1>
        <p className="mt-3 text-sm sm:text-base text-gray-600">
          The link may be outdated or mistyped. Here are some useful places to
          continue your study-abroad journey:
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3 max-w-md mx-auto">
          <Link
            href="/"
            className="rounded-2xl px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            style={{ backgroundColor: primary }}
          >
            Home
          </Link>
          <Link
            href="/complete-mentorship-program"
            className="rounded-2xl border px-5 py-3 text-sm font-semibold transition-colors hover:bg-gray-50"
            style={{ borderColor: `${primary}44`, color: primary }}
          >
            Mentorship
          </Link>
          <Link
            href="/faq"
            className="rounded-2xl border px-5 py-3 text-sm font-semibold transition-colors hover:bg-gray-50"
            style={{ borderColor: `${primary}44`, color: primary }}
          >
            FAQ
          </Link>
          <a
            href={site.contact.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp (opens in new tab)"
            data-track-placement="not_found"
            className="rounded-2xl px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            style={{ backgroundColor: "#25D366" }}
          >
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
