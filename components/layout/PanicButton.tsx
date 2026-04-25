'use client';

import { useState } from 'react';

const EMERGENCY_CONTACTS = [
  { label: 'Hotline Anak (KPAI)', number: '119' },
  { label: 'Hotline KPPPA', number: '1500454' },
  { label: 'PMI / Bencana', number: '021-7992325' },
  { label: 'Polisi', number: '110' },
  { label: 'Ambulans', number: '118' },
];

export function PanicButton() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-[9999] flex flex-col items-end gap-3">
      {/* Contact list — shown when expanded */}
      {isExpanded && (
        <div className="animate-slide-up bg-[#1a1a2e] border border-[#374151] rounded-2xl shadow-2xl overflow-hidden w-72">
          <div className="px-4 py-3 border-b border-[#374151]">
            <p className="text-sm font-sora font-semibold text-white">Kontak Darurat</p>
            <p className="text-xs text-[#9CA3AF] mt-0.5">Pilih untuk langsung menghubungi</p>
          </div>
          <div className="py-1">
            {EMERGENCY_CONTACTS.map((contact) => (
              <a
                key={contact.number}
                href={`tel:${contact.number}`}
                className="flex items-center justify-between px-4 py-3 hover:bg-[#DC2626]/10 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#DC2626]/20 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{contact.label}</p>
                    <p className="text-xs text-[#9CA3AF]">{contact.number}</p>
                  </div>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
            ))}
          </div>
          <div className="px-4 py-3 border-t border-[#374151]">
            <a
              href="/darurat"
              className="block text-center text-xs text-[#06B6D4] hover:underline"
            >
              Lihat semua kontak darurat →
            </a>
          </div>
        </div>
      )}

      {/* Main panic button — ALWAYS RED, hardcoded */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="group flex items-center gap-2 px-5 py-3.5 rounded-full shadow-lg shadow-[#DC2626]/30 transition-all duration-200 hover:shadow-xl hover:shadow-[#DC2626]/40 active:scale-95"
        style={{
          backgroundColor: '#DC2626',
          color: '#FFFFFF',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#B91C1C';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#DC2626';
        }}
        aria-label="Tombol darurat"
      >
        {/* Phone ringing icon */}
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
          className={isExpanded ? '' : 'animate-pulse'}
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          {!isExpanded && (
            <>
              <path d="M14.05 2a9 9 0 0 1 8 7.94" className="animate-ping opacity-75" />
              <path d="M14.05 6A5 5 0 0 1 18 10" />
            </>
          )}
        </svg>
        <span className="font-sora font-bold text-sm">
          {isExpanded ? 'Tutup' : 'Darurat'}
        </span>
      </button>
    </div>
  );
}
