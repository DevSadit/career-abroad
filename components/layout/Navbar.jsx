"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import countries from "@/data/countries.json";
import site from "@/data/site.json";
import FaqDropdown from "@/components/layout/FaqDropdown";
import MobileMenu from "@/components/layout/MobileMenu";

// Dropdown display order; countries not listed here are appended in
// countries.json order, so new entries show up automatically.
const NAV_FAQ_ORDER = [
  "france",
  "germany",
  "netherlands",
  "belgium",
  "austria",
  "spain",
  "italy",
  "norway",
  "sweden",
  "denmark",
  "finland",
  "poland",
  "lithuania",
  "hungary",
  "estonia",
];

const faqDropdown = [
  ...NAV_FAQ_ORDER.filter((k) => countries.some((c) => c.key === k)),
  ...countries.map((c) => c.key).filter((k) => !NAV_FAQ_ORDER.includes(k)),
].map((k) => {
  const c = countries.find((x) => x.key === k);
  return { name: c.name, href: `/faq/${c.key}` };
});

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about-us" },
  { name: "Mentorship", href: "/complete-mentorship-program" },
  { name: "Courses", href: "/courses" },
  { name: "Services", href: "/services" },
  { name: "Scholarships", href: "/scholarships" },
  { name: "FAQ", href: "/faq", dropdown: faqDropdown },
];

const contactUrl = site.contact.whatsappLink;

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [openMobileDropdown, setOpenMobileDropdown] = useState(null);
  const [openDesktopDropdown, setOpenDesktopDropdown] = useState(null);

  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const lastScrollYRef = useRef(0);
  const scrollFrameRef = useRef(null);

  useEffect(() => {
    const controlNavbar = () => {
      if (scrollFrameRef.current !== null) return;

      scrollFrameRef.current = window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        const delta = currentScrollY - lastScrollYRef.current;

        if (currentScrollY <= 24 || menuOpen) {
          setVisible(true);
        } else if (delta > 10 && currentScrollY > 80) {
          setVisible(false);
        } else if (delta < -10) {
          setVisible(true);
        }

        lastScrollYRef.current = currentScrollY;
        scrollFrameRef.current = null;
      });
    };

    lastScrollYRef.current = window.scrollY;
    window.addEventListener("scroll", controlNavbar, { passive: true });

    return () => {
      if (scrollFrameRef.current !== null) {
        window.cancelAnimationFrame(scrollFrameRef.current);
      }
      window.removeEventListener("scroll", controlNavbar);
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
        setOpenMobileDropdown(null);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
        setOpenMobileDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  const toggleMenu = () => {
    setMenuOpen((current) => {
      if (current) {
        setOpenMobileDropdown(null);
      }
      return !current;
    });
  };

  return (
    <nav
      className={`fixed top-0 right-0 left-0 z-50 bg-white px-4 py-3 shadow-sm backdrop-blur-[2px] transition-transform duration-300 md:py-4 ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="mx-auto flex items-center justify-between">
        <Link href="/">
          <Image
            src="/unnamed.png"
            width={100}
            height={100}
            alt="Career Abroad logo"
          />
        </Link>

        <div className="flex items-center md:hidden">
          <Link
            target="_blank"
            rel="noopener noreferrer"
            href={contactUrl}
            className="mr-3 rounded bg-[#364bc5] px-3 py-1.5 text-sm text-white transition-transform duration-300 hover:shadow-md"
          >
            Contact Us!
          </Link>

          <button
            ref={buttonRef}
            type="button"
            onClick={toggleMenu}
            className="inline-flex items-center justify-center rounded-md p-2 text-gray-900 hover:text-gray-950 focus:outline-none"
            aria-expanded={menuOpen ? "true" : "false"}
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className={`${menuOpen ? "hidden" : "block"} h-6 w-6`}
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
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
            <svg
              className={`${menuOpen ? "block" : "hidden"} h-6 w-6`}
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
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="hidden md:flex md:items-center md:space-x-8">
          {navLinks.map((link) => {
            const hasDropdown =
              Array.isArray(link.dropdown) && link.dropdown.length > 0;

            if (!hasDropdown) {
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className="relative text-black after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-black after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.name}
                </Link>
              );
            }

            return (
              <FaqDropdown
                key={link.name}
                link={link}
                isDesktopOpen={openDesktopDropdown === link.name}
                setOpenDesktopDropdown={setOpenDesktopDropdown}
              />
            );
          })}

          <Link
            target="_blank"
            rel="noopener noreferrer"
            href={contactUrl}
            className="rounded bg-[#364bc5] px-4 py-2 text-xl text-white transition-transform duration-300 hover:-translate-y-1 hover:shadow-md"
          >
            Contact Us!
          </Link>
        </div>
      </div>

      <MobileMenu
        navLinks={navLinks}
        menuOpen={menuOpen}
        menuRef={menuRef}
        openMobileDropdown={openMobileDropdown}
        setOpenMobileDropdown={setOpenMobileDropdown}
        setMenuOpen={setMenuOpen}
      />
    </nav>
  );
};

export default Navbar;
