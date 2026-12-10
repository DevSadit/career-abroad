import Landing from "@/components/home/Landing";
import site from "@/data/site.json";
import { jsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  description:
    "Study in Europe with live 1:1 mentorship from current Masters & PhD students abroad — admission, scholarships, SOP, visa and relocation guidance for 15 countries.",
  path: "",
});

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Career Abroad Mentors",
  url: "https://www.ahsansuny.com",
  logo: "https://www.ahsansuny.com/unnamed.png",
  email: site.contact.email,
  sameAs: [
    site.socials.facebook,
    site.socials.youtube,
    site.socials.instagram,
    site.socials.telegram,
  ],
};

export default function Home() {
  return (
    <div className="container mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(organizationJsonLd)}
      />
      <Landing />
    </div>
  );
}
