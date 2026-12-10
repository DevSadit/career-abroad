"use client";

import Link from "next/link";

export default function FaqDropdown({
  link,
  isDesktopOpen,
  setOpenDesktopDropdown,
}) {
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpenDesktopDropdown(link.name)}
      onMouseLeave={() => setOpenDesktopDropdown(null)}
      onFocusCapture={() => setOpenDesktopDropdown(link.name)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setOpenDesktopDropdown(null);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setOpenDesktopDropdown(null);
          event.currentTarget.querySelector("a, button")?.focus();
        }
      }}
    >
      <span className="inline-flex items-center gap-1">
        <Link
          href={link.href}
          className="relative text-black after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-black after:transition-all after:duration-300 hover:after:w-full"
        >
          {link.name}
        </Link>
        <button
          type="button"
          aria-expanded={isDesktopOpen}
          aria-label={`Open ${link.name} countries menu`}
          className="p-1 text-black"
          onClick={() =>
            setOpenDesktopDropdown((current) =>
              current === link.name ? null : link.name,
            )
          }
        >
          <svg
            className={`h-3.5 w-3.5 transition-transform ${isDesktopOpen ? "rotate-180" : ""}`}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
      </span>

      <div
        className={`absolute top-full right-0 transition-all duration-200 ${
          isDesktopOpen
            ? "visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-1 opacity-0"
        }`}
      >
        <div className="mt-3 w-72 max-w-[calc(100vw-2rem)] rounded-xl border border-gray-200 bg-white p-2 shadow-lg">
          <Link
            href="/faq"
            className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#364bc5] transition-colors hover:bg-gray-100"
            onClick={() => setOpenDesktopDropdown(null)}
          >
            All countries →
          </Link>
          <div className="grid grid-cols-2 gap-0.5">
            {link.dropdown.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block rounded-lg px-3 py-2 text-sm text-gray-900 transition-colors hover:bg-gray-100"
                onClick={() => setOpenDesktopDropdown(null)}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
