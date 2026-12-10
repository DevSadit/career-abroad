"use client";
import React, { useState } from "react";
import { Video, Clock, AlertCircle, Mail, X, Zap } from "lucide-react";
import site from "@/data/site.json";
import SessionFeePills from "@/components/ui/SessionFeePills";

const BKASH = {
  title: "Pay via bKash",
  color: "#e2136e",
  bg: "#fdf2f8",
  rows: [
    { label: "Name", value: "Shahmiraj Ehesan" },
    { label: "bKash Number", value: "01806293786" },
  ],
  note: 'Use "Send Money" option — not payment.',
};

const BANK = {
  title: "Pay via Bank Transfer (BDT)",
  color: "#364bc5",
  bg: "#eef0fb",
  rows: [
    { label: "Bank Name", value: "NRB Commercial Bank" },
    { label: "Branch", value: "OR Nizam Road Branch" },
    { label: "Account Number", value: "011831400000041" },
    { label: "Account Name", value: "Shahmiraj Ehesan" },
    { label: "SWIFT Code", value: "NRBBBDDHORN" },
  ],
  note: null,
};

const WA_SVG = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function SessionInfoBanner() {
  const [activeModal, setActiveModal] = useState(null);
  const modal =
    activeModal === "bkash" ? BKASH : activeModal === "bank" ? BANK : null;

  return (
    <>
      {/* Session Info Banner */}
      <div className="mt-10 overflow-hidden rounded-3xl border border-gray-200 bg-white">
        <div className="p-6 sm:p-8">
          {/* Title + price pills */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs tracking-wider text-gray-500 uppercase">
                1-on-1 Sessions
              </p>
              <h3 className="mt-1 text-xl font-semibold text-gray-900">
                Book a Session with Our Mentors
              </h3>
            </div>
            <SessionFeePills />
          </div>

          {/* Session details + payment method pills */}
          <div className="mb-5 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm text-gray-700">
              <Clock className="h-3.5 w-3.5 text-[#364bc5]" /> 40 Minutes
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm text-gray-700">
              <Video className="h-3.5 w-3.5 text-[#364bc5]" /> Zoom
            </span>

            {/* Wise — external link */}
            <a
              href="https://wise.com/pay/me/mdshahnauzea"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-opacity hover:opacity-80"
              style={{
                borderColor: "#1FD14A33",
                color: "#16a34a",
                background: "#f0fdf4",
              }}
            >
              Wise ↗
            </a>

            {/* PayPal — external link */}
            <a
              href="https://www.paypal.com/paypalme/ahsan7280"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-opacity hover:opacity-80"
              style={{
                borderColor: "#00308733",
                color: "#003087",
                background: "#eff6ff",
              }}
            >
              PayPal ↗
            </a>

            {/* bKash — opens modal */}
            <button
              onClick={() => setActiveModal("bkash")}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-opacity hover:opacity-80"
              style={{
                borderColor: "#e2136e44",
                color: "#e2136e",
                background: "#fdf2f8",
              }}
            >
              bKash
            </button>

            {/* Bank Transfer — opens modal */}
            <button
              onClick={() => setActiveModal("bank")}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-gray-300 bg-gray-50 px-3 py-1.5 text-sm text-gray-600 transition-opacity hover:opacity-80"
            >
              Bank Transfer
            </button>
          </div>

          {/* Urgent slot notice */}
          <div
            className="mb-5 flex items-center gap-3 rounded-xl bg-[#eef0fb] px-4 py-3"
            style={{ borderLeft: "4px solid #364bc5" }}
          >
            <Zap className="h-4 w-4 shrink-0" style={{ color: "#364bc5" }} />
            <p className="text-sm" style={{ color: "#1e2e7a" }}>
              <span className="font-semibold">
                Urgent Slots available on request
              </span>
              <span className="mx-2 text-[#364bc5]/40">|</span>
              Fee:{" "}
              <span className="font-semibold">
                {site.fees.urgent.eur} Euro
              </span>{" "}
              or{" "}
              <span className="font-semibold">{site.fees.urgent.bdt} BDT</span>
            </p>
          </div>

          {/* 24-hour warning + receipt buttons */}
          <div className="flex flex-col gap-4 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 sm:flex-row sm:items-center">
            <div className="flex flex-1 items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <p className="text-sm leading-relaxed text-amber-800">
                <strong>Pay within 24 hours</strong> of booking to avoid
                automatic cancellation. After payment, send your receipt to our
                WhatsApp or email.
              </p>
            </div>
            <div className="flex shrink-0 gap-3">
              <a
                href={site.contact.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                data-track-placement="session_info_banner"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white"
                style={{ backgroundColor: "#25D366" }}
              >
                {WA_SVG} WhatsApp
              </a>
              <a
                href={`mailto:${site.contact.email}`}
                data-track-placement="session_info_banner"
                className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                <Mail className="h-4 w-4" /> Email
              </a>
            </div>
          </div>
        </div>
        <div className="h-1.5 bg-[#364bc5]" aria-hidden="true" />
      </div>

      {/* Modal */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="relative mx-4 w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 rounded-full p-1.5 text-gray-500 hover:bg-gray-100"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Modal header */}
            <div
              className="mb-4 border-b pb-3 text-sm font-bold"
              style={{ color: modal.color, borderColor: `${modal.color}22` }}
            >
              {modal.title}
            </div>

            {/* Rows */}
            <div className="space-y-3">
              {modal.rows.map(({ label, value }) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-4"
                >
                  <span className="shrink-0 text-sm text-gray-500">
                    {label}
                  </span>
                  <span className="text-right text-sm font-semibold text-gray-900">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            {/* Note */}
            {modal.note && (
              <p className="mt-4 rounded-xl bg-gray-50 px-3 py-2 text-xs text-gray-500">
                {modal.note}
              </p>
            )}

            {/* Close button */}
            <button
              onClick={() => setActiveModal(null)}
              className="mt-5 w-full rounded-2xl py-2.5 text-sm font-semibold text-white"
              style={{ backgroundColor: modal.color }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
