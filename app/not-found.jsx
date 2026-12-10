import Link from "next/link";
import site from "@/data/site.json";

const primary = "#364bc5";

export const metadata = {
  title: "Page Not Found | Career Abroad Mentors",
};

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-white px-4">
      <div className="w-full max-w-xl py-16 text-center">
        <p
          className="text-7xl font-bold tracking-tight sm:text-8xl"
          style={{ color: `${primary}22` }}
        >
          404
        </p>
        <h1 className="mt-4 text-2xl font-semibold text-gray-900 sm:text-3xl">
          This page doesn&apos;t exist
        </h1>
        <p className="mt-3 text-sm text-gray-600 sm:text-base">
          The link may be outdated or mistyped. Here are some useful places to
          continue your study-abroad journey:
        </p>

        <div className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-3">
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
