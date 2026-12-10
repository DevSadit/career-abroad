import {
  Mail,
  MapPin,
  Clock,
  ExternalLink,
  ArrowDown,
  CheckCircle,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const COLOR_MAP = {
  blue: { bg: "bg-[#4472C4]", text: "text-white" },
  yellow: { bg: "bg-[#FFC000]", text: "text-gray-900" },
  gray: { bg: "bg-[#A6A6A6]", text: "text-white" },
  green: { bg: "bg-[#70AD47]", text: "text-white" },
  lightyellow: {
    bg: "bg-[#FFF2CC] border border-yellow-200",
    text: "text-gray-800",
  },
  silver: { bg: "bg-[#767171]", text: "text-white" },
  orange: { bg: "bg-[#F4B183]", text: "text-gray-900" },
  lightblue: { bg: "bg-[#2E9DB5]", text: "text-white" },
  purple: { bg: "bg-[#7030A0]", text: "text-white" },
  red: { bg: "bg-[#C00000]", text: "text-white" },
};

function Step({ step, showArrow }) {
  const { bg, text } = COLOR_MAP[step.color] ?? {
    bg: "bg-gray-200",
    text: "text-gray-800",
  };
  return (
    <div className="flex flex-col">
      <div
        className={`rounded-lg px-4 py-3 text-sm leading-snug font-medium ${bg} ${text}`}
      >
        <p className="whitespace-pre-line">{step.label}</p>
        {step.bullets?.length > 0 && (
          <ul className="mt-2 space-y-1 pl-1">
            {step.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-1.5 text-sm">
                <span className="mt-0.5 shrink-0">•</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      {showArrow && (
        <div className="flex justify-center py-1 text-gray-500">
          <ArrowDown className="h-4 w-4" />
        </div>
      )}
    </div>
  );
}

function NoticeText({ text }) {
  const match = text?.match(/^(NEW[^:]+:)\s*(.*)/is);
  if (!match) return <p className="text-sm text-green-800">{text}</p>;
  return (
    <p className="text-sm text-green-800">
      <span className="font-bold">{match[1]}</span> {match[2]}
    </p>
  );
}

// Reusable contact card — accent color driven by c.accent (hex string)
function ContactCard({ c }) {
  return (
    <div
      className="flex flex-col rounded-xl border border-l-4 border-gray-200 bg-white shadow-sm transition-all duration-200 hover:shadow-md"
      style={{ borderLeftColor: c.accent ?? "#364bc5" }}
    >
      {/* Header: name + logo */}
      <div className="flex items-center justify-between gap-3 border-b border-gray-100 px-4 pt-3 pb-2.5">
        <p className="text-[10px] font-extrabold tracking-widest text-gray-500 uppercase">
          {c.name}
        </p>
        {c.logo && (
          <div className="flex h-8 w-24 shrink-0 items-center justify-end">
            <Image
              src={c.logo}
              alt={c.name}
              width={96}
              height={32}
              className="h-8 w-auto max-w-[96px] object-contain"
            />
          </div>
        )}
      </div>
      {/* Details */}
      <div className="flex flex-col gap-2 px-4 py-3">
        <Link
          href={`mailto:${c.email}`}
          className="inline-flex items-center gap-2 text-sm font-semibold break-all text-[#364bc5] transition-colors hover:text-[#2d3fb1] hover:underline"
        >
          <Mail className="h-3.5 w-3.5 shrink-0" />
          {c.email}
        </Link>
        <p className="flex items-start gap-2 text-sm leading-relaxed text-gray-500">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-400" />
          {c.address}
        </p>
        {c.hours && (
          <p className="flex items-center gap-2 text-sm text-gray-500">
            <Clock className="h-3.5 w-3.5 shrink-0 text-gray-400" />
            {c.hours}
          </p>
        )}
      </div>
    </div>
  );
}

// Belgium: right = cost steps + single contact card
function CostAndContactColumn({ costSteps, contact }) {
  return (
    <div className="flex flex-col gap-5 p-5">
      <div>
        {costSteps.map((step, i) => (
          <Step key={i} step={step} showArrow={i < costSteps.length - 1} />
        ))}
      </div>
      {contact && (
        <ContactCard
          c={{
            ...contact,
            accent: contact.accent ?? "#E31837",
            name: contact.name ?? "Embassy / VAC Contact",
          }}
        />
      )}
    </div>
  );
}

// France: right = multiple contact cards only (no cost steps)
function MultiContactColumn({ contacts }) {
  return (
    <div className="flex h-full flex-col justify-between gap-3 p-5">
      {contacts.map((c, i) => (
        <div key={i} className="flex-1">
          <ContactCard c={c} />
        </div>
      ))}
    </div>
  );
}

// Spain: right = cost steps + multiple contact cards below
function CostAndMultiContactColumn({ costSteps, contacts }) {
  return (
    <div className="flex flex-col gap-5 p-5">
      <div>
        {costSteps.map((step, i) => (
          <Step key={i} step={step} showArrow={i < costSteps.length - 1} />
        ))}
      </div>
      <div className="flex flex-col gap-3">
        {contacts.map((c, i) => (
          <ContactCard key={i} c={c} />
        ))}
      </div>
    </div>
  );
}

export default function VisaProcessSection({ data }) {
  if (!data) return null;

  const hasMultipleContacts =
    Array.isArray(data.contacts) && data.contacts.length > 0;
  const hasCostSteps =
    Array.isArray(data.costSteps) && data.costSteps.length > 0;

  return (
    <div className="mx-auto mb-10 max-w-6xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 border-b border-gray-200 bg-gray-50 px-6 py-4">
        <h2 className="text-base font-bold text-gray-900 md:text-lg">
          {data.title}
        </h2>
        {data.infoLink && (
          <Link
            href={data.infoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#364bc5]/20 bg-[#364bc5]/8 px-3 py-1.5 text-xs font-semibold text-[#364bc5] transition-colors hover:bg-[#364bc5]/15"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Official Source
          </Link>
        )}
      </div>

      {/* Notice banner */}
      {data.notice && (
        <div className="flex items-start gap-3 border-b border-green-200 bg-green-50 px-6 py-3">
          <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
          <NoticeText text={data.notice} />
        </div>
      )}

      {/* Single centered label */}
      <div className="border-b border-gray-100 bg-gray-50/60 px-5 py-2 text-center">
        <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">
          Process Steps &amp; Cost Breakdown
        </p>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 divide-y divide-gray-100 md:grid-cols-2 md:divide-x md:divide-y-0">
        {/* Left — Process Steps (always shown) */}
        <div className="p-5">
          {data.processSteps.map((step, i) => (
            <Step
              key={i}
              step={step}
              showArrow={i < data.processSteps.length - 1}
            />
          ))}
        </div>

        {/* Right — layout depends on data shape */}
        {hasMultipleContacts && hasCostSteps ? (
          <CostAndMultiContactColumn
            costSteps={data.costSteps}
            contacts={data.contacts}
          />
        ) : hasMultipleContacts ? (
          <MultiContactColumn contacts={data.contacts} />
        ) : (
          <CostAndContactColumn
            costSteps={data.costSteps ?? []}
            contact={data.contact}
          />
        )}
      </div>
    </div>
  );
}
