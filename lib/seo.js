const SITE_URL = "https://www.ahsansuny.com";

/**
 * Metadata for simple pages: title + description + canonical.
 * Pages with openGraph/twitter blocks keep their own metadata objects.
 * Omit `path` to skip the canonical; pass "" for the home page.
 */
export function pageMetadata({ title, description, path }) {
  return {
    ...(title ? { title } : {}),
    description,
    ...(path !== undefined
      ? { alternates: { canonical: `${SITE_URL}${path}` } }
      : {}),
  };
}

/** Value for <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(obj)} />. */
export const jsonLd = (obj) => ({ __html: JSON.stringify(obj) });
