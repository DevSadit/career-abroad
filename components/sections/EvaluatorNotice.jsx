import Link from "next/link";
import site from "@/data/site.json";
import ExternalLink from "@/components/ui/ExternalLink";

const primary = "#364bc5";

/**
 * The Bangla "use the Free Profile Evaluator / book a 1:1 session" notice
 * shown on About, Mentorship (twice), Scholarships and Services.
 * `className` carries the per-page top margin; `whatsappAriaLabel` is set
 * only where the original markup carried one.
 */
export default function EvaluatorNotice({ className = "", whatsappAriaLabel }) {
  return (
    <div
      className={`rounded-2xl border p-4 ${className}`.trim()}
      style={{
        borderColor: `${primary}33`,
        borderLeft: `3px solid ${primary}`,
        backgroundColor: `${primary}06`,
      }}
    >
      <p lang="bn" className="font-bn text-sm leading-relaxed text-gray-700">
        কান্ট্রি স্পেসিফিক প্রোফাইল ইভালুয়েশনের জন্য আমাদের{" "}
        <Link
          href="/#profile-evaluator"
          className="font-semibold underline underline-offset-2"
          style={{ color: primary }}
        >
          Free Profile Evaluator
        </Link>{" "}
        টুলটি ব্যাবহার করুন। বিস্তারিত আলোচনার জন্য দেশভিত্তিক মেন্টরদের{" "}
        <Link
          href="/#mentors"
          className="font-semibold underline underline-offset-2"
          style={{ color: primary }}
        >
          1:1 পেইড সেশন
        </Link>{" "}
        বুক করুন। আমাদের অফিশিয়াল{" "}
        <ExternalLink
          href={site.contact.whatsappLink}
          {...(whatsappAriaLabel ? { "aria-label": whatsappAriaLabel } : {})}
          className="font-semibold underline underline-offset-2"
          style={{ color: "#25D366" }}
        >
          WhatsApp
        </ExternalLink>{" "}
        নাম্বারটি শুধুমাত্র এনরোলমেন্ট ও স্পেসিফিক প্রশ্নের জন্য। অনুগ্রহ করে এনরোলড স্টুডেন্ট
        ব্যতীত কেউ ফোন কলের অনুরোধ করবেন না।
      </p>
    </div>
  );
}
