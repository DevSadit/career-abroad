import CoursesSection from "@/app/courses/_components/CoursesSection";
import PageShell from "@/components/layout/PageShell";
import Courses from "@/app/courses/_components/Courses";
import StudentPortalBanner from "@/components/sections/StudentPortalBanner";
import vedio_courses from "@/data/vedio_courses.json";
import coursesData from "@/data/courses.json";

export const metadata = {
  title: "Courses | Career Abroad Mentor",
  description:
    "Live and recorded study-abroad courses from Career Abroad Mentors — University Application, SOP Writing, Scholarships, Visa Documentation, CV/LOR and Academic Emailing.",
  alternates: { canonical: "https://www.ahsansuny.com/courses" },
};

const coursesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: coursesData
    .filter((c) => !c.hidden)
    .map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Course",
        name: c.title,
        description: c.goal,
        provider: {
          "@type": "Organization",
          name: "Career Abroad Mentors",
          url: "https://www.ahsansuny.com",
        },
        offers: {
          "@type": "Offer",
          price: c.price,
          priceCurrency: c.currency === "BDT" ? "BDT" : c.currency,
        },
      },
    })),
};

export default function CoursesPage() {
  return (
    <PageShell className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(coursesJsonLd) }}
      />
      <CoursesSection />
      <StudentPortalBanner />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <Courses courses={vedio_courses} />
      </div>
    </PageShell>
  );
}
