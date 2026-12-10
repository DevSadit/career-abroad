import Landing from "@/components/home/Landing";

export const metadata = {
  description:
    "Study in Europe with live 1:1 mentorship from current Masters & PhD students abroad — admission, scholarships, SOP, visa and relocation guidance for 15 countries.",
  alternates: { canonical: "https://www.ahsansuny.com" },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Career Abroad Mentors",
  url: "https://www.ahsansuny.com",
  logo: "https://www.ahsansuny.com/unnamed.png",
  email: "mentors.career.abroad26@gmail.com",
  sameAs: [
    "https://www.facebook.com/CareerAbroadMentors",
    "https://www.youtube.com/@AhsanSuny",
    "https://www.instagram.com/careerabroadmentor/",
    "https://t.me/+XqNJTqNTww04YTRk",
  ],
};

export default function Home() {
  return (
    <div className="mx-auto container">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <Landing />
    </div>
  );
}
