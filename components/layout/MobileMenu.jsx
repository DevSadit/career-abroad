"use client";

import Link from "next/link";

export default function MobileMenu({
  navLinks,
  menuOpen,
  menuRef,
  openMobileDropdown,
  setOpenMobileDropdown,
  setMenuOpen,
}) {
  return (
    <div
      ref={menuRef}
      className={`absolute top-full right-0 left-0 z-20 w-full transform overflow-y-auto border-b border-gray-900 bg-white backdrop-blur-sm transition-all duration-500 ease-in-out md:hidden ${
        menuOpen
          ? "max-h-[80vh] scale-y-100 opacity-100"
          : "max-h-0 scale-y-95 opacity-0"
      } `}
    >
      <div className="flex flex-col items-center space-y-3 px-2 py-4">
        {navLinks.map((link, index) => {
          const hasDropdown =
            Array.isArray(link.dropdown) && link.dropdown.length > 0;
          const isOpen = openMobileDropdown === link.name;

          if (!hasDropdown) {
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`block rounded-md px-5 py-2.5 text-base font-medium text-gray-900 transition-all duration-300 hover:bg-[#f9004d]/20 hover:text-black ${menuOpen ? "animate-fadeIn" : ""} `}
                style={{
                  animationDelay: `${index * 100}ms`,
                  transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                  opacity: menuOpen ? 1 : 0,
                  transition: `transform 400ms ease ${
                    index * 50
                  }ms, opacity 400ms ease ${index * 50}ms`,
                }}
                onClick={() => {
                  setMenuOpen(false);
                  setOpenMobileDropdown(null);
                }}
              >
                {link.name}
              </Link>
            );
          }

          return (
            <div key={link.name} className="flex w-full flex-col items-center">
              <button
                type="button"
                className={`block w-fit rounded-md px-5 py-2.5 text-base font-medium text-gray-900 transition-all duration-300 hover:bg-[#f9004d]/20 hover:text-black ${menuOpen ? "animate-fadeIn" : ""} `}
                style={{
                  animationDelay: `${index * 100}ms`,
                  transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                  opacity: menuOpen ? 1 : 0,
                  transition: `transform 400ms ease ${
                    index * 50
                  }ms, opacity 400ms ease ${index * 50}ms`,
                }}
                onClick={() =>
                  setOpenMobileDropdown((current) =>
                    current === link.name ? null : link.name,
                  )
                }
              >
                {link.name}
              </button>

              <div
                className={`w-full max-w-xs overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? "mt-2 max-h-[32rem] opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="rounded-xl border border-gray-200 bg-white p-2 shadow-sm">
                  <Link
                    href="/faq"
                    className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#364bc5] transition-colors hover:bg-gray-100"
                    onClick={() => {
                      setMenuOpen(false);
                      setOpenMobileDropdown(null);
                    }}
                  >
                    All countries →
                  </Link>
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="block rounded-lg px-3 py-2 text-sm text-gray-900 transition-colors hover:bg-gray-100"
                      onClick={() => {
                        setMenuOpen(false);
                        setOpenMobileDropdown(null);
                      }}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
