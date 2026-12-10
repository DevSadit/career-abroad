export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/session-payment", "/courses/content", "/api/"],
    },
    sitemap: "https://www.ahsansuny.com/sitemap.xml",
  };
}
