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
      className={`
        absolute left-0 right-0 top-full z-20 w-full bg-white border-b border-gray-900 md:hidden
        transform transition-all duration-500 ease-in-out overflow-y-auto backdrop-blur-sm
        ${
          menuOpen
            ? "max-h-[80vh] opacity-100 scale-y-100"
            : "max-h-0 opacity-0 scale-y-95"
        }
      `}
    >
      <div className="px-2 py-4 space-y-3 flex flex-col items-center">
        {navLinks.map((link, index) => {
          const hasDropdown =
            Array.isArray(link.dropdown) && link.dropdown.length > 0;
          const isOpen = openMobileDropdown === link.name;

          if (!hasDropdown) {
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`
                  block px-5 py-2.5 text-base font-medium text-gray-900 hover:text-black
                  hover:bg-[#f9004d]/20 rounded-md transition-all duration-300
                  ${menuOpen ? "animate-fadeIn" : ""}
                `}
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
            <div
              key={link.name}
              className="w-full flex flex-col items-center"
            >
              <button
                type="button"
                className={`
                  block px-5 py-2.5 text-base font-medium text-gray-900 hover:text-black
                  hover:bg-[#f9004d]/20 rounded-md transition-all duration-300 w-fit
                  ${menuOpen ? "animate-fadeIn" : ""}
                `}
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
                  isOpen ? "max-h-[32rem] opacity-100 mt-2" : "max-h-0 opacity-0"
                }`}
              >
                <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-2">
                  <Link
                    href="/faq"
                    className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#364bc5] hover:bg-gray-100 transition-colors"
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
                      className="block rounded-lg px-3 py-2 text-sm text-gray-900 hover:bg-gray-100 transition-colors"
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
