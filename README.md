# 🌍 Career Abroad Mentorship

**Career Abroad Mentorship** is a web-based platform designed to guide students who aspire to pursue higher education abroad. The platform focuses on mentorship, guidance, and structured information to help students make informed decisions about studying overseas.

---

## 🚀 Live Website - www.ahsansuny.com

This project is deployed on **Vercel** and connected with a custom domain purchased from **Namecheap**.

> ✅ The live domain always reflects the latest successful deployment from GitHub.

---

## 🎯 Project Objective

The main goal of this project is to:

- Help students understand the study-abroad process clearly
- Provide mentorship-focused information in a structured and user-friendly way
- Build trust through clean UI, clear content, and professional presentation

---

## ✨ Key Features

- Responsive and modern UI
- Mentorship-focused content structure
- Optimized image handling using Next.js `Image` component
- Fast performance with Vercel hosting
- Automatic deployments via GitHub
- Custom domain integration (Namecheap + Vercel)
- SEO-friendly structure

---

## 🛠 Tech Stack

- **Framework:** Next.js
- **Frontend:** React
- **Styling:** Tailwind CSS
- **Deployment:** Vercel
- **Domain Provider:** Namecheap
- **Version Control:** Git & GitHub

---

## 📁 Folder structure

```
app/                  Routes (App Router). Route-only components live next to
                      their route in _components/ (e.g. app/courses/_components).
components/
  layout/             Navbar, Footer, PageShell, Analytics, smooth-scroll glue
  ui/                 Small reusable pieces (Title, TitleMark, PriceDisplay,
                      ExternalLink, SessionFeePills)
  sections/           Blocks reused on several pages (PremiumCard,
                      RelatedServices, StudentPortalBanner, Videos,
                      EvaluatorNotice)
  home/               Landing sections (Hero, Mentors, Achievements, Faq,
                      ProfileEvaluator + evaluator/ UI parts)
  chat/               MentorBOT (widget, chat panel, session/sound hooks)
lib/                  Pure logic: faqSearch, faqRegistry, evaluator/ rules,
                      analytics, seo helpers, supabase client
data/                 All content as JSON: mentors, courses, students,
                      countries, FAQs, visa processes, site constants
tests/                node:test suites (npm test)
```

Imports always use the `@/` alias (`@/components/...`, `@/lib/...`, `@/data/...`).

## ⚙️ Scripts

| Command          | What it does                                  |
| ---------------- | --------------------------------------------- |
| `npm run dev`    | Dev server on localhost:3000                  |
| `npm run build`  | Production build                              |
| `npm run lint`   | ESLint                                        |
| `npm run format` | Prettier (with Tailwind class sorting)        |
| `npm test`       | Unit tests (pins the evaluator matching rules)|

Copy `.env.example` to `.env.local` and fill in the keys before running
MentorBOT or the class-recordings portal locally.

## ✏️ How to add content

All of these are JSON edits — no component changes needed.

- **Mentor** — add an entry to `data/mentors.json` (name, role, education,
  countries with ISO codes, cal.com booking link) and put the photo in
  `public/mentors/`. The mentor count on the mentorship page updates
  automatically.
- **Course** — add to `data/courses.json` (card) and, for recordings, to
  `data/class_recordings.json`. Never edit existing `storagePath` values —
  they are Supabase storage keys (including the old misspelled folder names).
- **Country** — add to `data/countries.json` (`key`, `name`, `code`), create
  `data/<key>_faq.json`, register it in `lib/faqRegistry.js` imports, add the
  flag SVG as `public/flags/<code>.svg`, and optionally
  `data/visa_process/<key>.json`. The navbar dropdown, home chips, /faq page,
  MentorBOT and sitemap all pick the country up from `data/countries.json`
  (new countries append after the curated display orders).
- **FAQ entry** — append to the country's `data/<key>_faq.json` with a unique
  `id`. Both English and Bangla text are searchable by MentorBOT.
- **Achievement / student review** — add to `data/students.json` and put the
  photo in `public/students/`; the flag comes from the `country` name via the
  map in `components/home/Achievements.jsx`.
- **Site constants** (WhatsApp, email, socials, fees) live in
  `data/site.json` and are used everywhere — change them once there.
