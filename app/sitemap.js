import { FAQ_COUNTRY_KEYS } from "@/lib/faqRegistry";

const BASE_URL = "https://www.ahsansuny.com";

export default function sitemap() {
  const staticRoutes = [
    { path: "", priority: 1.0 },
    { path: "/complete-mentorship-program", priority: 0.9 },
    { path: "/services", priority: 0.9 },
    { path: "/courses", priority: 0.8 },
    { path: "/scholarships", priority: 0.8 },
    { path: "/about-us", priority: 0.6 },
    { path: "/mentorship-policy", priority: 0.5 },
    { path: "/service-policy", priority: 0.5 },
    { path: "/faq", priority: 0.7 },
  ].map(({ path, priority }) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority,
  }));

  const faqRoutes = FAQ_COUNTRY_KEYS.map((country) => ({
    url: `${BASE_URL}/faq/${country}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...faqRoutes];
}
