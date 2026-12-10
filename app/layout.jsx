import {
  Geist,
  Geist_Mono,
  Noto_Serif_Bengali,
  Parkinsans,
} from "next/font/google";
import "@/app/globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ClientComponents from "@/components/layout/ClientComponents";
import Analytics from "@/components/layout/Analytics";
import { TitleMarkDefs } from "@/components/ui/TitleMark";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://www.ahsansuny.com"),
  title: "Career Abroad Mentor",
  description:
    "Your Global Journey Partner — Guidance for studying in Europe from Bangladesh.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Career Abroad Mentor",
    description:
      "Your Global Journey Partner — Guidance for studying in Europe from Bangladesh.",
    url: "https://www.ahsansuny.com",
    siteName: "Career Abroad Mentor",
    images: [
      {
        url: "https://www.ahsansuny.com/unnamed.png",
        width: 800,
        height: 800,
        alt: "Career Abroad Mentor",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Career Abroad Mentor",
    description:
      "Your Global Journey Partner — Guidance for studying in Europe from Bangladesh.",
    images: ["https://www.ahsansuny.com/unnamed.png"],
  },
};

const parkinsans = Parkinsans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"], // regular and bold
  variable: "--font-parkinsans", // optional CSS variable
  adjustFontFallback: false,
});

const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bn",
  // The face stays defined everywhere (MentorBOT renders Bangla on any page),
  // but the ~187KB file is no longer preloaded — it downloads on first use.
  preload: false,
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="light">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${parkinsans.variable} ${parkinsans.className} ${notoSerifBengali.variable} antialiased`}
      >
        <TitleMarkDefs />
        <Navbar />
        <main className="pt-[var(--header-h)]">
          <ClientComponents>{children}</ClientComponents>
        </main>
        <Footer />

        <Analytics />
      </body>
    </html>
  );
}
