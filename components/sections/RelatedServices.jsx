"use client";
import Link from "next/link";
import { GraduationCap, Award, Compass, BookOpen } from "lucide-react";

const ALL_SERVICES = [
  {
    href: "/complete-mentorship-program",
    icon: GraduationCap,
    label: "Mentorship Program",
    desc: "Live 1:1 sessions with mentors currently abroad",
    color: "#364bc5",
  },
  {
    href: "/scholarships",
    icon: Award,
    label: "Scholarship Guidance",
    desc: "National & regional funding opportunities",
    color: "#d97706",
  },
  {
    href: "/services",
    icon: Compass,
    label: "Consultancy Services",
    desc: "End-to-end application & visa support",
    color: "#059669",
  },
  {
    href: "/#courses",
    icon: BookOpen,
    label: "Our All Courses",
    desc: "University, SOP, scholarship & visa courses",
    color: "#7c3aed",
  },
];

export default function RelatedServices({
  exclude,
  title = "Our Other Services",
  gridClassName = "grid grid-cols-1 sm:grid-cols-3 gap-4",
}) {
  const services = ALL_SERVICES.filter((s) => s.href !== exclude);
  return (
    <div className="mt-14 mb-4">
      <p className="mb-1 text-xs font-medium tracking-wider text-gray-500 uppercase">
        Explore More
      </p>
      <h3 className="mb-5 text-xl font-semibold text-gray-900 sm:text-2xl">
        {title}
      </h3>
      <div className={gridClassName}>
        {services.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="group flex items-start gap-3 rounded-2xl border border-gray-100 bg-white p-4 transition-all duration-300 hover:shadow-md"
            style={{ borderTop: `3px solid ${s.color}` }}
          >
            <div
              className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
              style={{ backgroundColor: `${s.color}12` }}
            >
              <s.icon className="h-5 w-5" style={{ color: s.color }} />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900 underline-offset-2 group-hover:underline">
                {s.label}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-gray-500">
                {s.desc}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
