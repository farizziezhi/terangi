"use client";

import { useState } from "react";

const EMERGENCY_CONTACTS = [
  { label: "Hotline Anak (KPAI)", number: "119" },
  { label: "Hotline KPPPA", number: "1500454" },
  { label: "PMI / Bencana", number: "021-7992325" },
  { label: "Polisi", number: "110" },
  { label: "Ambulans", number: "118" },
];

export function PanicButton() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-[9999] flex flex-col items-end gap-3">
      {/* Contact list — shown when expanded */}
      {isExpanded && (
        <div className="animate-slide-up bg-porcelain border border-platinum shadow-md rounded-card overflow-hidden w-72">
          <div className="px-6 py-4 border-b border-platinum">
            <p className="font-editorial text-xl text-ink">Kontak Darurat</p>
            <p className="text-sm text-graphite mt-0.5">
              Pilih untuk langsung menghubungi
            </p>
          </div>
          <div className="py-1">
            {EMERGENCY_CONTACTS.map((contact) => (
              <a
                key={contact.number}
                href={`tel:${contact.number}`}
                className="flex items-center justify-between px-6 py-3 hover:bg-cloud-canvas transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-button bg-danger/10 flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-danger"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-ink">
                      {contact.label}
                    </p>
                    <p className="text-xs text-deep-plum">{contact.number}</p>
                  </div>
                </div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-graphite"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
            ))}
          </div>
          <div className="px-6 py-3 border-t border-platinum bg-cloud-canvas">
            <a
              href="/darurat"
              className="block text-center text-xs text-graphite hover:text-ink font-medium"
            >
              Lihat semua kontak darurat →
            </a>
          </div>
        </div>
      )}

      {/* Main panic button — danger red, distinctive */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="group flex items-center gap-2 px-5 py-3 bg-danger text-porcelain font-medium rounded-large shadow-md hover:bg-danger/90 transition-colors"
        aria-label="Tombol darurat"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={isExpanded ? "" : "animate-pulse"}
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        <span className="text-sm">{isExpanded ? "Tutup" : "Darurat"}</span>
      </button>
    </div>
  );
}
