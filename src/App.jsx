import { useEffect, useRef, useState } from 'react';

const NAV_ITEMS = [
  { id: 'profil', label: 'Profil' },
  { id: 'pengalaman', label: 'Pengalaman' },
  { id: 'kompetensi', label: 'Kompetensi' },
  { id: 'kredensial', label: 'Kredensial' },
  { id: 'dokumen', label: 'Dokumen' },
];

const EXPERIENCES = [
  {
    number: '01',
    period: 'Sekarang',
    company: 'PT Huayue Nickel Cobalt (HYNC)',
    role: 'Safety Lantas',
    current: true,
    details: [
      'Melakukan pengawasan, pengaturan, dan penegakan aturan berlalu lintas di area kerja.',
      'Menjaga keamanan, keselamatan, ketertiban, dan kelancaran lalu lintas operasional.',
    ],
  },
  {
    number: '02',
    period: '2025 - 2026',
    company: 'Mandiri Utama Finance',
    role: 'Credit Marketing Officer',
    details: [
      'Melakukan survei serta analisis kelayakan calon konsumen.',
      'Menjalin relasi dengan dealer dan pelanggan.',
      'Memantau pembayaran konsumen dan kualitas kredit.',
    ],
  },
  {
    number: '03',
    period: '2023 - 2025',
    company: 'IPRO Management',
    role: 'Koordinator Produksi EO dan WO',
    details: [
      'Mengoordinasikan persiapan dan pelaksanaan acara agar berjalan sesuai rundown.',
      'Mengatur tim produksi, vendor, dan kebutuhan teknis acara.',
      'Mengawasi dekorasi, perlengkapan, serta ketepatan waktu pelaksanaan.',
    ],
  },
  {
    number: '04',
    period: '2020 - 2021',
    company: 'Telkom Akses Indonesia',
    role: 'Teknisi Telkom Akses',
    details: [
      'Melakukan pengecekan perangkat dan kabel jaringan di lapangan.',
      'Memberikan pelayanan teknis kepada pelanggan sesuai standar perusahaan.',
      'Membuat laporan hasil pekerjaan dan pemeliharaan jaringan.',
    ],
  },
];

const COMPETENCIES = [
  {
    code: 'OPS-01',
    title: 'Koordinasi Operasional',
    description: 'Menyelaraskan tim, vendor, jadwal, dan kebutuhan teknis agar pekerjaan berjalan tertib.',
  },
  {
    code: 'FLD-02',
    title: 'Analisis & Survei Lapangan',
    description: 'Mengumpulkan informasi lapangan, memeriksa kondisi, dan menyusun dasar keputusan.',
    delay: 60,
  },
  {
    code: 'K3-03',
    title: 'Keselamatan Kerja',
    description: 'Memahami norma K3, pengendalian lalu lintas area kerja, dan kepatuhan terhadap SOP.',
    delay: 120,
  },
  {
    code: 'COM-04',
    title: 'Komunikasi & Negosiasi',
    description: 'Membangun relasi yang jelas dan profesional dengan pelanggan, mitra, dan tim.',
  },
  {
    code: 'ADM-05',
    title: 'Administrasi & Pelaporan',
    description: 'Mendokumentasikan hasil kerja dengan teliti serta memantau tindak lanjut pekerjaan.',
    delay: 60,
  },
  {
    code: 'TEC-06',
    title: 'Dukungan Teknis',
    description: 'Pengecekan perangkat, kabel jaringan, pelayanan pelanggan, dan pemeliharaan dasar.',
    delay: 120,
  },
];

const DOCUMENTS = [
  {
    id: 'k3',
    sequence: '01',
    format: 'PDF',
    mark: 'K3',
    category: 'kredensial',
    categoryLabel: 'Sertifikasi',
    title: 'Sertifikat Pembinaan Norma K3',
    dialogTitle: 'Sertifikat Pembinaan Pengawasan Norma K3',
    description: 'Kemenaker RI, diterbitkan Agustus 2026.',
    source: '/assets/documents/sertifikat-k3-wiwin-ashari.pdf',
    type: 'pdf',
    cardClass: 'card-k3',
  },
  {
    id: 'academic',
    sequence: '02',
    format: 'PDF / 3 Halaman',
    mark: 'S1',
    category: 'kredensial',
    categoryLabel: 'Akademik',
    title: 'Ijazah & Transkrip Akademik',
    dialogTitle: 'Ijazah dan Transkrip Akademik',
    description: 'Ekonomi Islam, IPK 3,64, lulus tahun 2022.',
    source: '/assets/documents/ijazah-transkrip-wiwin-ashari.pdf',
    type: 'pdf',
    cardClass: 'card-academic',
  },
  {
    id: 'license',
    sequence: '03',
    format: 'PDF / 2 Halaman',
    mark: 'A/C',
    category: 'kredensial',
    categoryLabel: 'Lisensi',
    title: 'SIM A, SIM C & Lampiran AK1',
    dialogTitle: 'SIM A, SIM C, dan Lampiran AK1',
    description: 'Lisensi mobilitas untuk kendaraan roda empat dan dua.',
    availability: 'SIM A & C tersedia',
    source: '/assets/documents/sim-dan-ak1-wiwin-ashari.pdf',
    type: 'pdf',
    cardClass: 'card-license',
  },
  {
    id: 'ak1',
    sequence: '04',
    format: 'JPG',
    mark: 'AK1',
    category: 'administrasi',
    categoryLabel: 'Administrasi',
    title: 'Kartu Pencari Kerja',
    dialogTitle: 'Kartu Pencari Kerja AK1',
    description: 'Salinan terpisah kartu AK1 Kabupaten Kepulauan Selayar.',
    availability: 'Dokumen tersedia',
    source: '/assets/documents/kartu-ak1-wiwin-ashari.jpg',
    type: 'image',
    cardClass: 'card-admin',
  },
  {
    id: 'skck',
    sequence: '05',
    format: 'PDF',
    mark: 'SKCK',
    category: 'administrasi',
    categoryLabel: 'Administrasi',
    title: 'Surat Keterangan Catatan Kepolisian',
    dialogTitle: 'Surat Keterangan Catatan Kepolisian',
    description: 'Diterbitkan Polres Kepulauan Selayar pada Maret 2026.',
    availability: 'Dokumen tersedia',
    source: '/assets/documents/skck-wiwin-ashari.pdf',
    type: 'pdf',
    cardClass: 'card-admin',
  },
  {
    id: 'health',
    sequence: '06',
    format: 'PDF',
    mark: 'SEHAT',
    category: 'administrasi',
    categoryLabel: 'Administrasi',
    title: 'Surat Keterangan Berbadan Sehat',
    dialogTitle: 'Surat Keterangan Berbadan Sehat',
    description: 'Diterbitkan UPT Puskesmas Polebunging pada Maret 2026.',
    availability: 'Dokumen tersedia',
    source: '/assets/documents/surat-keterangan-sehat-wiwin-ashari.pdf',
    type: 'pdf',
    cardClass: 'card-admin',
  },
  {
    id: 'identity',
    sequence: '07',
    format: 'PDF',
    mark: 'KTP',
    category: 'identitas',
    categoryLabel: 'Identitas',
    title: 'Kartu Tanda Penduduk',
    dialogTitle: 'Kartu Tanda Penduduk',
    description: 'Dokumen identitas asli untuk kebutuhan verifikasi data.',
    availability: 'Dokumen tersedia',
    source: '/assets/documents/ktp-wiwin-ashari.pdf',
    type: 'pdf',
    cardClass: 'card-identity',
  },
  {
    id: 'family',
    sequence: '08',
    format: 'PDF',
    mark: 'KK',
    category: 'identitas',
    categoryLabel: 'Identitas Keluarga',
    title: 'Kartu Keluarga',
    dialogTitle: 'Kartu Keluarga',
    description: 'Dokumen keluarga asli untuk kebutuhan verifikasi data.',
    availability: 'Dokumen tersedia',
    source: '/assets/documents/kartu-keluarga-wiwin-ashari.pdf',
    type: 'pdf',
    cardClass: 'card-identity',
  },
  {
    id: 'cv',
    sequence: '09',
    format: 'PDF / 11 Halaman',
    mark: 'CV',
    category: 'cv',
    categoryLabel: 'Curriculum Vitae',
    title: 'CV Wiwin Ashari',
    dialogTitle: 'CV Wiwin Ashari',
    description: 'CV terbaru beserta lampiran pendukung dalam satu dokumen PDF.',
    source: '/assets/documents/cv-wiwin-ashari.pdf',
    type: 'pdf',
    cardClass: 'card-cv',
  },
];

const FILTERS = [
  { id: 'all', label: 'Semua', count: '09' },
  { id: 'kredensial', label: 'Kredensial', count: '03' },
  { id: 'administrasi', label: 'Administrasi', count: '03' },
  { id: 'identitas', label: 'Identitas', count: '02' },
  { id: 'cv', label: 'CV', count: '01' },
];

function Icon({ name, className = '' }) {
  return (
    <svg className={`icon ${className}`.trim()} aria-hidden="true">
      <use href={`#icon-${name}`} />
    </svg>
  );
}

function IconSprite() {
  return (
    <svg className="icon-sprite" aria-hidden="true">
      <symbol id="icon-arrow" viewBox="0 0 24 24">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </symbol>
      <symbol id="icon-download" viewBox="0 0 24 24">
        <path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14" />
      </symbol>
      <symbol id="icon-eye" viewBox="0 0 24 24">
        <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
        <circle cx="12" cy="12" r="2.5" />
      </symbol>
      <symbol id="icon-mail" viewBox="0 0 24 24">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </symbol>
      <symbol id="icon-phone" viewBox="0 0 24 24">
        <path d="M7.5 3.5 4.8 5.1c-1.2.7-.9 3.3.8 6.3 1.7 3 3.8 5.6 6.8 7.3 3 1.7 5.6 2 6.3.8l1.6-2.7-4.6-2.7-1.5 1.8a14 14 0 0 1-3.2-2.1 14 14 0 0 1-2.1-3.2l1.8-1.5-2.7-4.6Z" />
      </symbol>
      <symbol id="icon-pin" viewBox="0 0 24 24">
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </symbol>
      <symbol id="icon-shield" viewBox="0 0 24 24">
        <path d="M12 2 20 5v6c0 5.2-3.4 9-8 11-4.6-2-8-5.8-8-11V5l8-3Z" />
        <path d="m8.5 12 2.2 2.2 4.8-5" />
      </symbol>
      <symbol id="icon-menu" viewBox="0 0 24 24">
        <path d="M4 7h16M4 12h16M4 17h16" />
      </symbol>
      <symbol id="icon-close" viewBox="0 0 24 24">
        <path d="m5 5 14 14M19 5 5 19" />
      </symbol>
      <symbol id="icon-external" viewBox="0 0 24 24">
        <path d="M14 4h6v6M20 4l-9 9M19 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6" />
      </symbol>
    </svg>
  );
}

function useRevealAnimations() {
  useEffect(() => {
    const revealItems = [...document.querySelectorAll('.reveal')];

    revealItems.forEach((item) => {
      const delay = Number(item.dataset.delay || 0);
      if (delay) item.style.transitionDelay = `${delay}ms`;
    });

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
}

function DocumentDialog({ item, onClose }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const [viewerState, setViewerState] = useState('loading');

  useEffect(() => {
    if (!item) return undefined;

    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    setViewerState('loading');
    if (!dialog.open) dialog.showModal();
    document.body.classList.add('dialog-open');
    closeButtonRef.current?.focus();

    return () => document.body.classList.remove('dialog-open');
  }, [item]);

  if (!item) return null;

  const closeDialog = () => dialogRef.current?.close();

  return (
    <dialog
      className="document-dialog"
      ref={dialogRef}
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeDialog();
      }}
    >
      <div className="dialog-shell">
        <header className="dialog-header">
          <div>
            <span>Pratinjau dokumen asli</span>
            <h2 id="dialog-title">{item.dialogTitle}</h2>
          </div>
          <button
            className="dialog-close"
            ref={closeButtonRef}
            type="button"
            aria-label="Tutup pratinjau dokumen"
            onClick={closeDialog}
          >
            <Icon name="close" />
          </button>
        </header>
        <div className="dialog-notice">
          <Icon name="shield" />
          Dokumen memuat data pribadi. Gunakan secara bertanggung jawab untuk verifikasi profesional.
        </div>
        <div className={`document-viewer${item.type === 'image' ? ' is-image' : ''}`} aria-live="polite">
          {viewerState !== 'loaded' && (
            <div className={`viewer-loading${viewerState === 'error' ? ' is-error' : ''}`}>
              {viewerState === 'error'
                ? 'Pratinjau gagal dimuat. Gunakan tombol buka di tab baru.'
                : 'Memuat dokumen asli'}
            </div>
          )}
          {item.type === 'pdf' ? (
            <iframe
              className={viewerState === 'loaded' ? 'is-loaded' : ''}
              title={item.dialogTitle}
              src={`${item.source}#toolbar=1&navpanes=0&view=FitH`}
              loading="eager"
              onLoad={() => setViewerState('loaded')}
            />
          ) : (
            <img
              src={item.source}
              alt={item.dialogTitle}
              onLoad={() => setViewerState('loaded')}
              onError={() => setViewerState('error')}
            />
          )}
        </div>
        <footer className="dialog-footer">
          <span>{item.type === 'pdf' ? 'Dokumen PDF asli' : 'Dokumen gambar asli'}</span>
          <div>
            <a className="button button-secondary" href={item.source} target="_blank" rel="noopener noreferrer">
              Buka di tab baru
              <Icon name="external" />
            </a>
            <a className="button button-primary" href={item.source} download>
              <Icon name="download" />
              Unduh
            </a>
          </div>
        </footer>
      </div>
    </dialog>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedDocument, setSelectedDocument] = useState(null);
  const previousFocusRef = useRef(null);

  useRevealAnimations();

  useEffect(() => {
    const updateHeaderAndNav = () => {
      setScrolled(window.scrollY > 30);

      const marker = window.scrollY + 180;
      let currentSection = '';
      NAV_ITEMS.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= marker) currentSection = id;
      });
      setActiveSection(currentSection);
    };

    updateHeaderAndNav();
    window.addEventListener('scroll', updateHeaderAndNav, { passive: true });
    return () => window.removeEventListener('scroll', updateHeaderAndNav);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('nav-open', menuOpen);
    return () => document.body.classList.remove('nav-open');
  }, [menuOpen]);

  useEffect(() => {
    const closeDesktopMenu = () => {
      if (window.innerWidth > 900) setMenuOpen(false);
    };

    window.addEventListener('resize', closeDesktopMenu);
    return () => window.removeEventListener('resize', closeDesktopMenu);
  }, []);

  useEffect(() => {
    if (!window.location.hash) return undefined;

    let cancelled = false;
    const restoreHashPosition = () => {
      try {
        const targetId = decodeURIComponent(window.location.hash.slice(1));
        const hashTarget = document.getElementById(targetId);
        if (!hashTarget) return;

        hashTarget.querySelectorAll('.reveal').forEach((item) => item.classList.add('is-visible'));

        const scrollToTarget = () => {
          if (cancelled) return;
          const previousBehavior = document.documentElement.style.scrollBehavior;
          document.documentElement.style.scrollBehavior = 'auto';
          hashTarget.scrollIntoView({ block: 'start' });
          document.documentElement.style.scrollBehavior = previousBehavior;
        };

        requestAnimationFrame(scrollToTarget);
        document.fonts?.ready.then(() => requestAnimationFrame(scrollToTarget));
      } catch {
        // Ignore malformed hashes.
      }
    };

    if (document.readyState === 'complete') restoreHashPosition();
    else window.addEventListener('load', restoreHashPosition, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener('load', restoreHashPosition);
    };
  }, []);

  const openDocument = (item, trigger) => {
    if (typeof window.HTMLDialogElement?.prototype.showModal !== 'function') {
      window.open(item.source, '_blank', 'noopener,noreferrer');
      return;
    }

    previousFocusRef.current = trigger;
    setSelectedDocument(item);
  };

  const finishClosingDocument = () => {
    const previousFocus = previousFocusRef.current;
    setSelectedDocument(null);
    previousFocusRef.current = null;
    requestAnimationFrame(() => previousFocus?.focus());
  };

  const k3Document = DOCUMENTS[0];
  const academicDocument = DOCUMENTS[1];

  return (
    <>
      <a className="skip-link" href="#konten-utama">Lewati ke konten utama</a>
      <IconSprite />

      <header className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' is-menu-open' : ''}`} id="site-header">
        <div className="container nav-shell">
          <a className="brand" href="#beranda" aria-label="Wiwin Ashari, kembali ke beranda" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark">WA</span>
            <span className="brand-copy">
              <strong>Wiwin Ashari</strong>
              <small>Safety Officer &amp; Operational</small>
            </span>
          </a>

          <button
            className="nav-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            <Icon name="menu" className="menu-icon" />
            <Icon name="close" className="close-icon" />
          </button>

          <nav className="primary-nav" id="primary-nav" aria-label="Navigasi utama">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                className={activeSection === item.id ? 'is-active' : undefined}
                href={`#${item.id}`}
                aria-current={activeSection === item.id ? 'location' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            className="nav-contact"
            href="https://wa.me/6285242512620"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hubungi Wiwin Ashari melalui WhatsApp"
          >
            Hubungi
            <Icon name="arrow" />
          </a>
        </div>
      </header>

      <main id="konten-utama">
        <section className="hero" id="beranda" aria-labelledby="hero-title">
          <div className="hero-grid-lines" aria-hidden="true" />
          <div className="container hero-layout">
            <div className="hero-copy reveal">
              <div className="hero-kicker">
                <span className="status-dot" aria-hidden="true" />
                Safety Officer &amp; Operational
              </div>
              <p className="hero-name">Wiwin Ashari</p>
              <h1 id="hero-title">
                Keselamatan dan kesehatan kerja.
                <span>Ketepatan dalam operasional.</span>
              </h1>
              <p className="hero-lead">
                Profesional lapangan dengan pengalaman di bidang keselamatan lalu lintas area kerja, pembiayaan, layanan teknis jaringan, dan koordinasi produksi acara.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#pengalaman">
                  Lihat pengalaman
                  <Icon name="arrow" />
                </a>
                <a className="button button-ghost" href="/assets/documents/cv-wiwin-ashari.pdf" download>
                  <Icon name="download" />
                  Unduh CV
                </a>
              </div>
              <dl className="hero-facts" aria-label="Ringkasan profil">
                <div><dt>Basis</dt><dd>Makassar, Sulawesi Selatan</dd></div>
                <div><dt>Pendidikan</dt><dd>S.E. Ekonomi Islam</dd></div>
                <div><dt>Fokus</dt><dd>Safety &amp; Operations</dd></div>
              </dl>
            </div>

            <div className="hero-visual reveal" data-delay="150">
              <div className="portrait-coordinate coordinate-top">05.15 S / 119.43 E</div>
              <figure className="portrait-frame">
                <img
                  src="/assets/images/wiwin-ashari.jpeg"
                  alt="Wiwin Ashari mengenakan seragam Ahli K3 Umum"
                  width="1200"
                  height="1600"
                />
                <figcaption>
                  <span>Posisi saat ini</span>
                  <strong>Safety Lantas</strong>
                  <small>PT Huayue Nickel Cobalt (HYNC)</small>
                </figcaption>
              </figure>
              <div className="portrait-badge" aria-label="Pelatihan K3 Kementerian Ketenagakerjaan tahun 2026">
                <Icon name="shield" />
                <span><strong>K3</strong><small>Kemenaker RI / 2026</small></span>
              </div>
              <div className="portrait-coordinate coordinate-bottom">FIELD UNIT / 01</div>
            </div>
          </div>

          <div className="hero-rail" aria-label="Bidang pengalaman">
            <div className="container hero-rail-inner">
              <span>Keselamatan Kerja</span>
              <span>Koordinasi Operasional</span>
              <span>Survei Lapangan</span>
              <span>Pelaporan</span>
            </div>
          </div>
        </section>

        <section className="section profile-section" id="profil" aria-labelledby="profil-title">
          <div className="container">
            <div className="section-heading reveal">
              <div className="section-index">01 / Profil</div>
              <h2 id="profil-title">Tenang di lapangan.<br />Tegas pada standar.</h2>
            </div>

            <div className="profile-layout">
              <div className="profile-story reveal">
                <p className="large-copy">
                  Lulusan Ekonomi Islam yang membangun pengalaman lintas bidang, dari teknisi jaringan dan produksi acara hingga pembiayaan dan keselamatan lalu lintas area kerja.
                </p>
                <p>
                  Terbiasa bekerja dengan target dan mobilitas tinggi, berkomunikasi dengan pelanggan, dealer, vendor, serta tim lapangan. Memiliki kemampuan adaptasi, negosiasi, pemecahan masalah, dan koordinasi operasional yang baik.
                </p>
                <p>
                  Memahami prinsip Keselamatan dan Kesehatan Kerja (K3), teliti dalam pelaporan, serta konsisten bekerja sesuai prosedur operasional dan standar keselamatan perusahaan.
                </p>
              </div>

              <aside className="profile-panel reveal" data-delay="120" aria-label="Informasi singkat">
                <div className="profile-panel-header">
                  <span>Professional snapshot</span>
                  <span className="panel-code">WA-03</span>
                </div>
                <dl className="profile-list">
                  <div><dt>Peran saat ini</dt><dd>Safety Lantas, HYNC</dd></div>
                  <div><dt>Gelar</dt><dd>Sarjana Ekonomi (S.E.)</dd></div>
                  <div><dt>Lisensi mengemudi</dt><dd>SIM A &amp; SIM C</dd></div>
                  <div><dt>Karakter kerja</dt><dd>Disiplin, adaptif, bertanggung jawab</dd></div>
                </dl>
              </aside>
            </div>

            <div className="profile-metrics reveal">
              <div className="metric"><strong>04</strong><span>Lingkungan kerja<br />yang berbeda</span></div>
              <div className="metric"><strong>3,64</strong><span>Indeks Prestasi<br />Kumulatif</span></div>
              <div className="metric"><strong>K3</strong><span>Pembinaan norma<br />keselamatan kerja</span></div>
              <div className="metric"><strong>A/C</strong><span>Lisensi mobilitas<br />lapangan</span></div>
            </div>
          </div>
        </section>

        <section className="section experience-section" id="pengalaman" aria-labelledby="pengalaman-title">
          <div className="container">
            <div className="section-heading section-heading-light reveal">
              <div className="section-index">02 / Pengalaman</div>
              <h2 id="pengalaman-title">Pengalaman yang bergerak<br />dari lapangan ke operasional.</h2>
            </div>

            <div className="experience-list">
              {EXPERIENCES.map((experience) => (
                <article key={experience.number} className={`experience-item${experience.current ? ' is-current' : ''} reveal`}>
                  <div className="experience-meta">
                    <span className="experience-number">{experience.number}</span>
                    <time>{experience.period}</time>
                  </div>
                  <div className="experience-main">
                    {experience.current ? (
                      <div className="experience-title-row">
                        <div>
                          <p className="company">{experience.company}</p>
                          <h3>{experience.role}</h3>
                        </div>
                        <span className="current-badge">Posisi saat ini</span>
                      </div>
                    ) : (
                      <>
                        <p className="company">{experience.company}</p>
                        <h3>{experience.role}</h3>
                      </>
                    )}
                    <ul>
                      {experience.details.map((detail) => <li key={detail}>{detail}</li>)}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section competence-section" id="kompetensi" aria-labelledby="kompetensi-title">
          <div className="container">
            <div className="section-heading reveal">
              <div className="section-index">03 / Kompetensi</div>
              <h2 id="kompetensi-title">Keterampilan yang siap<br />dipakai di lapangan.</h2>
            </div>

            <div className="competence-grid">
              {COMPETENCIES.map((competency) => (
                <article key={competency.code} className="competence-card reveal" data-delay={competency.delay}>
                  <span className="competence-code">{competency.code}</span>
                  <h3>{competency.title}</h3>
                  <p>{competency.description}</p>
                </article>
              ))}
            </div>

            <div className="toolkit reveal" aria-label="Perangkat kerja dan karakter">
              <span>Microsoft Word</span>
              <span>Microsoft Excel</span>
              <span>PowerPoint</span>
              <span>Problem Solving</span>
              <span>Mobilitas Tinggi</span>
              <span>Kerja Tim</span>
            </div>
          </div>
        </section>

        <section className="section credentials-section" id="kredensial" aria-labelledby="kredensial-title">
          <div className="credential-grid-lines" aria-hidden="true" />
          <div className="container">
            <div className="section-heading section-heading-light reveal">
              <div className="section-index">04 / Kredensial</div>
              <h2 id="kredensial-title">Dasar akademik.<br />Komitmen keselamatan.</h2>
            </div>

            <div className="credential-layout">
              <article className="certificate-feature reveal">
                <div className="certificate-visual" aria-hidden="true">
                  <div className="certificate-topline" />
                  <div className="certificate-emblem"><Icon name="shield" /></div>
                  <p>Kementerian Ketenagakerjaan RI</p>
                  <strong>SERTIFIKAT K3</strong>
                  <span>Wiwin Ashari</span>
                  <small>Nomor 5/362267/AS.01.03/VIII/2026</small>
                </div>
                <div className="certificate-copy">
                  <div className="credential-label">Kredensial Utama / 2026</div>
                  <h3>Pembinaan Pengawasan Norma Keselamatan dan Kesehatan Kerja (K3)</h3>
                  <p>
                    Pemegang sertifikat memenuhi persyaratan sebagai <strong>Calon Ahli Keselamatan dan Kesehatan Kerja</strong> sesuai keterangan pada dokumen resmi.
                  </p>
                  <dl className="credential-details">
                    <div><dt>Penyelenggara</dt><dd>PT Indotama Jasa Sertifikasi</dd></div>
                    <div><dt>Pelaksanaan</dt><dd>Makassar, 13 - 24 April 2026</dd></div>
                    <div><dt>Diterbitkan</dt><dd>Kemenaker RI, 26 Agustus 2026</dd></div>
                  </dl>
                  <div className="credential-actions">
                    <button
                      className="button button-primary document-trigger"
                      type="button"
                      onClick={(event) => openDocument(k3Document, event.currentTarget)}
                    >
                      <Icon name="eye" />
                      Lihat sertifikat asli
                    </button>
                    <a className="text-link light-link" href={k3Document.source} download>
                      Unduh PDF
                      <Icon name="download" />
                    </a>
                  </div>
                </div>
              </article>

              <article className="education-feature reveal">
                <div className="education-year">2017 <span>/</span> 2022</div>
                <div>
                  <div className="credential-label">Pendidikan Tinggi</div>
                  <h3>Universitas Muhammadiyah Makassar</h3>
                  <p className="education-program">S1 Ekonomi Islam, Sarjana Ekonomi (S.E.)</p>
                </div>
                <div className="education-score">
                  <span>IPK</span>
                  <strong>3,64</strong>
                  <small>Sangat Memuaskan</small>
                </div>
                <p className="education-thesis">
                  Karya ilmiah: Potensi Pengembangan Pariwisata Halal dalam Meningkatkan Kesejahteraan Masyarakat di Kabupaten Kepulauan Selayar.
                </p>
                <button
                  className="text-link document-trigger"
                  type="button"
                  onClick={(event) => openDocument(academicDocument, event.currentTarget)}
                >
                  Lihat ijazah &amp; transkrip
                  <Icon name="arrow" />
                </button>
              </article>
            </div>
          </div>
        </section>

        <section className="section documents-section" id="dokumen" aria-labelledby="dokumen-title">
          <div className="container">
            <div className="documents-heading-row">
              <div className="section-heading reveal">
                <div className="section-index">05 / Dokumen</div>
                <h2 id="dokumen-title">Arsip lengkap untuk<br />verifikasi profesional.</h2>
              </div>
              <div className="privacy-notice reveal" data-delay="100">
                <Icon name="shield" />
                <p>Dokumen asli memuat data pribadi. Gunakan hanya untuk kebutuhan verifikasi rekrutmen dan jangan disebarluaskan tanpa izin.</p>
              </div>
            </div>

            <div className="document-filters reveal" aria-label="Filter dokumen">
              {FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  className={`filter-button${activeFilter === filter.id ? ' is-active' : ''}`}
                  type="button"
                  aria-pressed={activeFilter === filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {filter.label} <span>{filter.count}</span>
                </button>
              ))}
            </div>

            <div className="document-grid" id="document-grid">
              {DOCUMENTS.map((item) => (
                <article
                  key={item.id}
                  className={`document-card ${item.cardClass} reveal`}
                  data-category={item.category}
                  hidden={activeFilter !== 'all' && activeFilter !== item.category}
                >
                  <div className="document-card-top">
                    <span className="document-sequence">{item.sequence}</span>
                    <span className="document-format">{item.format}</span>
                  </div>
                  <div className="document-mark">{item.mark}</div>
                  <div className="document-card-copy">
                    <span className="document-category">{item.categoryLabel}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    {item.availability && <span className="validity-status">{item.availability}</span>}
                  </div>
                  <button
                    className="document-open document-trigger"
                    type="button"
                    onClick={(event) => openDocument(item, event.currentTarget)}
                  >
                    Lihat dokumen <Icon name="eye" />
                  </button>
                </article>
              ))}
            </div>

            <p className="asset-note reveal">CV terbaru tersedia dalam format PDF 11 halaman bersama seluruh dokumen pendukung.</p>
          </div>
        </section>

        <section className="contact-section" id="kontak" aria-labelledby="kontak-title">
          <div className="container contact-layout">
            <div className="contact-copy reveal">
              <div className="section-index">06 / Kontak</div>
              <h2 id="kontak-title">Siap berdiskusi tentang<br />peluang berikutnya.</h2>
              <p>Terbuka untuk komunikasi profesional terkait peran keselamatan, operasional, dan dukungan lapangan.</p>
            </div>
            <div className="contact-actions reveal" data-delay="100">
              <a href="https://wa.me/6285242512620" target="_blank" rel="noopener noreferrer">
                <span className="contact-icon"><Icon name="phone" /></span>
                <span><small>WhatsApp / Telepon</small><strong>+62 852 4251 2620</strong></span>
                <Icon name="arrow" className="contact-arrow" />
              </a>
              <a href="mailto:wiwinashari07@gmail.com">
                <span className="contact-icon"><Icon name="mail" /></span>
                <span><small>Email</small><strong>wiwinashari07@gmail.com</strong></span>
                <Icon name="arrow" className="contact-arrow" />
              </a>
              <div className="contact-location">
                <span className="contact-icon"><Icon name="pin" /></span>
                <span><small>Domisili</small><strong>Makassar, Sulawesi Selatan</strong></span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand"><span>WA</span><strong>Wiwin Ashari</strong></div>
          <p>&copy; {new Date().getFullYear()} Wiwin Ashari. Dibuat untuk kebutuhan profesional.</p>
          <a href="#beranda">Kembali ke atas <Icon name="arrow" /></a>
        </div>
      </footer>

      <DocumentDialog item={selectedDocument} onClose={finishClosingDocument} />
    </>
  );
}

export default App;
