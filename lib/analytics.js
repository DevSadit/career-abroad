// Lightweight GA4 event helper.
// Loading of the GA script is gated to the production host (see
// app/_components/Analytics.jsx); track() itself always forwards to
// window.gtag when it exists, so events can be smoke-tested anywhere
// by stubbing window.gtag.

export function track(name, params = {}) {
  if (typeof window === "undefined") return;

  const payload = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "") {
      payload[key] = value;
    }
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", name, payload);
    return;
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: name, ...payload });
  }
}

// Remove email addresses and phone numbers from free text before it is
// sent as an event parameter.
export function stripPII(text) {
  if (!text) return "";
  return String(text)
    .replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, "[email]")
    .replace(/\+?\d[\d\s().-]{7,}\d/g, "[phone]");
}
