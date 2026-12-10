import { Suspense } from "react";
import PageShell from "@/components/layout/PageShell";
import ClassesClient from "@/app/courses/content/ClassesClient";

export const metadata = {
  title: "Class Recordings | Career Abroad Mentor",
  description:
    "Watch your enrolled course recordings — France, Italy, Belgium, Estonia. Verify your enrolled email to access the videos and downloadable resources.",
};

export default function CoursesContentPage() {
  return (
    <PageShell className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Suspense>
          <ClassesClient />
        </Suspense>
      </div>
    </PageShell>
  );
}
