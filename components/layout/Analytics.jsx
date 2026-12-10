"use client";

import { useEffect, useState } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";
import { track } from "@/lib/analytics";

const GA_ID = "G-ZCEWQN2PE6";
const PROD_HOSTS = ["ahsansuny.com", "www.ahsansuny.com"];
const INTERNAL_KEY = "ca-internal";

// Converts a dataset key like "trackMentorName" to "mentor_name".
function paramKey(datasetKey) {
  return datasetKey
    .slice("track".length)
    .replace(/^[A-Z]/, (c) => c.toLowerCase())
    .replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);
}

function defaultPlacement(el) {
  if (el.closest("footer")) return "footer";
  if (el.closest("nav")) return "navbar";
  const path = window.location.pathname;
  if (path === "/") return "home";
  return path.replace(/^\/|\/$/g, "").replace(/\//g, "_");
}

function handleDocumentClick(event) {
  const el = event.target?.closest?.("[data-track], a[href]");
  if (!el) return;

  let name = el.dataset?.track;
  const params = {};

  if (el.dataset) {
    for (const [key, value] of Object.entries(el.dataset)) {
      if (key !== "track" && key.startsWith("track")) {
        params[paramKey(key)] = value;
      }
    }
  }

  if (!name) {
    const href = el.getAttribute("href") || "";
    if (href.startsWith("mailto:")) name = "email_click";
    else if (/wa\.me|api\.whatsapp\.com|^whatsapp:/i.test(href))
      name = "whatsapp_click";
    else if (/cal\.com/i.test(href)) name = "book_session_click";
    else return;
  }

  if (
    ["whatsapp_click", "email_click", "book_session_click"].includes(name) &&
    !params.placement
  ) {
    params.placement = defaultPlacement(el);
  }

  params.page_path = window.location.pathname;
  track(name, params);
}

export default function Analytics() {
  const [gaEnabled, setGaEnabled] = useState(false);

  useEffect(() => {
    // Owner opt-out: /?internal=1 marks this browser as internal traffic,
    // /?internal=0 clears it. The parameter is stripped from the URL.
    try {
      const url = new URL(window.location.href);
      const internal = url.searchParams.get("internal");
      if (internal === "1") window.localStorage.setItem(INTERNAL_KEY, "1");
      else if (internal === "0") window.localStorage.removeItem(INTERNAL_KEY);
      if (internal !== null) {
        url.searchParams.delete("internal");
        window.history.replaceState(
          window.history.state,
          "",
          url.pathname + url.search + url.hash,
        );
      }
    } catch {}

    // Load GA only on the production host — never on localhost or previews.
    let isProd = false;
    try {
      isProd = PROD_HOSTS.includes(window.location.hostname);
    } catch {}

    if (isProd) {
      try {
        if (window.localStorage.getItem(INTERNAL_KEY) === "1") {
          // Tag all subsequent hits as internal traffic. Must be pushed as
          // a gtag()-style arguments entry before the GA snippet runs.
          window.dataLayer = window.dataLayer || [];
          function gtagShim() {
            window.dataLayer.push(arguments);
          }
          gtagShim("set", { traffic_type: "internal" });
        }
      } catch {}
      // GA must stay out of the server render; enabling it post-mount is the point.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setGaEnabled(true);
    }

    document.addEventListener("click", handleDocumentClick, true);
    return () =>
      document.removeEventListener("click", handleDocumentClick, true);
  }, []);

  return gaEnabled ? <GoogleAnalytics gaId={GA_ID} /> : null;
}
