const EMERGENCY_SECTIONS = [
  {
    title: 'Kekerasan & Perlindungan',
    color: '#EF4444',
    contacts: [
      { name: 'Hotline Perlindungan Anak (KPAI)', number: '119', desc: '24 jam, gratis' },
      { name: 'Kementerian PPPA', number: '1500454', desc: 'Senin-Jumat' },
      { name: 'Komnas Perempuan', number: '(021) 3903963', desc: 'Senin-Jumat' },
      { name: 'LBH APIK Jakarta', number: '(021) 87797289', desc: 'Konsultasi hukum' },
    ],
  },
  {
    title: 'Kesehatan & Darurat Medis',
    color: '#06B6D4',
    contacts: [
      { name: 'Ambulans', number: '118', desc: '24 jam' },
      { name: 'Ambulans (alternatif)', number: '119', desc: '24 jam' },
      { name: 'PMI (Palang Merah Indonesia)', number: '(021) 7992325', desc: '24 jam' },
      { name: 'BPJS Kesehatan', number: '165', desc: 'Senin-Jumat' },
    ],
  },
  {
    title: 'Keamanan & Kepolisian',
    color: '#F59E0B',
    contacts: [
      { name: 'Polisi', number: '110', desc: '24 jam' },
      { name: 'Search & Rescue (Basarnas)', number: '115', desc: '24 jam' },
      { name: 'Pemadam Kebakaran', number: '113', desc: '24 jam' },
      { name: 'PLN (Listrik Darurat)', number: '123', desc: '24 jam' },
    ],
  },
  {
    title: 'Kesehatan Mental & Konseling',
    color: '#8B5CF6',
    contacts: [
      { name: 'Into The Light (Bunuh Diri)', number: '119 ext. 8', desc: '24 jam, gratis' },
      { name: 'Sejiwa (Kesehatan Jiwa)', number: '119 ext. 8', desc: '24 jam' },
      { name: 'Yayasan Pulih', number: '(021) 78842580', desc: 'Senin-Jumat' },
      { name: 'LSM Jangan Bunuh Diri', number: '(021) 9696 9293', desc: 'Senin-Jumat' },
    ],
  },
  {
    title: 'Bencana Alam',
    color: '#F97316',
    contacts: [
      { name: 'BNPB (Badan Bencana)', number: '117', desc: '24 jam' },
      { name: 'PMI Pusat', number: '(021) 7992325', desc: '24 jam' },
      { name: 'Basarnas', number: '115', desc: '24 jam' },
      { name: 'BMKG (Cuaca & Gempa)', number: '(021) 6546315', desc: '24 jam' },
    ],
  },
];

export default function DaruratPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-danger/20 mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </div>
        <h1 className="text-3xl md:text-4xl font-sora font-bold text-text-primary mb-3">
          Kontak Darurat
        </h1>
        <p className="text-text-secondary max-w-xl mx-auto">
          Daftar nomor darurat nasional yang dapat Anda hubungi kapan saja. Klik nomor untuk langsung menelepon.
        </p>
      </div>

      {/* Sections */}
      <div className="space-y-8">
        {EMERGENCY_SECTIONS.map((section) => (
          <div key={section.title} className="glass-card overflow-hidden animate-fade-in">
            <div className="px-6 py-4 border-b border-border" style={{ borderLeftWidth: '4px', borderLeftColor: section.color }}>
              <h2 className="text-lg font-sora font-bold text-text-primary">{section.title}</h2>
            </div>
            <div className="divide-y divide-border/50">
              {section.contacts.map((contact) => (
                <a
                  key={contact.number}
                  href={`tel:${contact.number.replace(/[() -]/g, '')}`}
                  className="flex items-center justify-between px-6 py-4 hover:bg-bg-tertiary/50 transition-colors group"
                >
                  <div>
                    <p className="font-medium text-text-primary group-hover:text-accent-cyan transition-colors">
                      {contact.name}
                    </p>
                    <p className="text-xs text-text-secondary mt-0.5">{contact.desc}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-sora font-semibold text-accent-cyan">{contact.number}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <div className="mt-12 p-6 glass-card text-center">
        <p className="text-sm text-text-secondary">
          💡 Informasi di halaman ini diperbarui secara berkala. Jika Anda dalam bahaya langsung, segera hubungi <strong className="text-danger">110</strong> (Polisi) atau <strong className="text-danger">118</strong> (Ambulans).
        </p>
      </div>
    </div>
  );
}
