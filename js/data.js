/**
 * ============================================================================
 *  DATA PORTOFOLIO (SATU FILE UNTUK SEMUA KONTEN)
 * ============================================================================
 *  Edit file ini untuk mengganti nama, bio, proyek, pengalaman, skill,
 *  link sosial, dan teks UI dalam Bahasa Inggris (en) & Bahasa Indonesia (id).
 *  Tidak perlu mengedit index.html atau app.js untuk mengubah konten.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  // Bahasa default saat pertama kali dibuka: "en" atau "id"
  defaultLang: "en",

  // Data profil utama (Ganti sesuai identitas lo)
  profile: {
    name: "Irfan Noval Ibnu Putra",
    initials: "IN",
    handle: "@irfannoval",
    email: "hello@irfannoval.dev",
    phone: "+62 812-3456-7890",
    address: {
      en: "South Jakarta, DKI Jakarta, Indonesia",
      id: "Jakarta Selatan, DKI Jakarta, Indonesia",
    },
    location: {
      en: "Jakarta, Indonesia",
      id: "Jakarta, Indonesia",
    },
    timezone: "Asia/Jakarta",
    timezoneLabel: "WIB",
    resumeUrl: "#contact", // Ganti dengan path file CV, mis. "assets/CV-Irfan-Noval-Ibnu-Putra.pdf"
    heroImage: "assets/profile-irfan.jpg",
    heroImageAlt: {
      en: "Portrait of Irfan Noval Ibnu Putra",
      id: "Foto profil Irfan Noval Ibnu Putra",
    },
    heroCaptionIndex: "01",
    heroCaption: {
      en: "Independent Software Engineer — Web, Mobile & Systems",
      id: "Software Engineer Independen — Web, Mobile & Sistem",
    },
    availability: {
      active: true,
      en: "Available for Q1 2027 projects & full-time roles",
      id: "Terbuka untuk proyek Q1 2027 & posisi full-time",
    },
  },

  // Metrik singkat di banner Boxes (mengikuti referensi Figma)
  stats: [
    {
      value: "05",
      featured: false,
      label: { en: "Years Experience", id: "Tahun Pengalaman" },
    },
    {
      value: "28",
      featured: true,
      label: { en: "Completed Projects", id: "Proyek Selesai" },
    },
    {
      value: "4.9",
      featured: false,
      label: { en: "Stars Rating", id: "Rating Klien" },
    },
    {
      value: "99%",
      featured: false,
      label: { en: "Client Satisfaction", id: "Kepuasan Klien" },
    },
  ],

  // Layanan utama (What Do I Offer — 3-card interactive showcase)
  services: [
    {
      id: "content-design",
      icon: "content",
      title: { en: "Product & UI Design", id: "Desain Produk & UI" },
      description: {
        en: "Clean interface systems, wireframes, and interactive prototypes oriented toward real user needs.",
        id: "Sistem antarmuka bersih, wireframe, dan prototipe interaktif yang berorientasi pada kebutuhan pengguna.",
      },
    },
    {
      id: "mobile-dev",
      icon: "mobile",
      title: { en: "Mobile App Development", id: "Aplikasi Mobile" },
      description: {
        en: "Smooth iOS & Android experiences built with Flutter and React Native, engineered for offline resilience.",
        id: "Pengalaman iOS & Android yang mulus dengan Flutter dan React Native, tangguh saat offline.",
      },
    },
    {
      id: "web-dev",
      icon: "web",
      title: { en: "Web Development", id: "Pengembangan Web" },
      description: {
        en: "Fast, responsive, SEO-ready web apps and landing pages with disciplined architecture and motion.",
        id: "Aplikasi web dan landing page yang cepat, responsif, SEO-ready dengan arsitektur rapi.",
      },
    },
  ],

  // Alasan memilih (Why Hire Me — 4 columns)
  whyHireMe: [
    {
      icon: "workaholic",
      title: { en: "Dedicated", id: "Berdedikasi" },
      description: {
        en: "I'm a builder who thrives on turning ideas into shipped products with consistent focus and ownership.",
        id: "Gw tipe yang suka langsung mengeksekusi ide jadi produk nyata dengan fokus dan tanggung jawab penuh.",
      },
    },
    {
      icon: "communicative",
      title: { en: "Communicative", id: "Komunikatif" },
      description: {
        en: "Clear updates, honest trade-offs, and smooth async collaboration across design and engineering teams.",
        id: "Update progres jelas, diskusi teknis jujur, dan kolaborasi lancar bersama tim desain maupun engineering.",
      },
    },
    {
      icon: "cooperative",
      title: { en: "Cooperative", id: "Kooperatif" },
      description: {
        en: "Behind every successful launch is a great team. I adapt quickly and stay aligned with shared goals.",
        id: "Di balik produk sukses selalu ada tim solid. Gw mudah beradaptasi dan tetap fokus pada target bersama.",
      },
    },
    {
      icon: "perfectionist",
      title: { en: "Detail-Oriented", id: "Teliti & Perfeksionis" },
      description: {
        en: "Strong intuition for spacing, performance, and reliability to deliver a polished, worthy end result.",
        id: "Kepekaan tinggi pada detail visual, performa, dan keandalan demi hasil akhir yang maksimal.",
      },
    },
  ],

  // Testimoni klien (What Do They Say About Me)
  testimonials: [
    {
      name: "Iqbal Hafish",
      initials: "IH",
      role: { en: "Project Manager, Kala Studio", id: "Project Manager, Kala Studio" },
      quote: {
        en: "Irfan has been one of the best developers I've worked with. The interfaces he built are top-notch and his clean architecture made iteration straightforward across every area of the app.",
        id: "Irfan salah satu developer terbaik yang pernah bekerja bareng tim kami. Antarmuka yang dibuat rapi banget dan arsitekturnya bersih sehingga pengembangan fitur berikutnya jauh lebih cepat.",
      },
    },
    {
      name: "Nadia Kusuma",
      initials: "NK",
      role: { en: "Product Lead, RuangKas Labs", id: "Product Lead, RuangKas Labs" },
      quote: {
        en: "Rare combination of strong UI taste and dependable engineering. Our mobile app hit a 4.8 rating shortly after launch with zero critical crash reports.",
        id: "Kombinasi langka antara selera UI yang kuat dan kemampuan engineering yang solid. Aplikasi mobile kami langsung meraih rating 4.8 tanpa kendala crash berarti.",
      },
    },
    {
      name: "Arif Santoso",
      initials: "AS",
      role: { en: "Engineering Manager, Nusa Commerce", id: "Engineering Manager, Nusa Commerce" },
      quote: {
        en: "He turned a messy multi-carrier integration into a rock-solid API gateway that handled peak flash sales effortlessly while keeping the code easy to maintain.",
        id: "Ia menyulap integrasi multi-kurir yang rumit menjadi gateway API yang super stabil saat puncak promo sekaligus tetap mudah dirawat tim.",
      },
    },
  ],

  // Tools & Skills (grid 5 kartu ikon)
  tools: [
    { id: "figma", name: "Figma" },
    { id: "html", name: "HTML5" },
    { id: "css", name: "CSS3" },
    { id: "js", name: "JavaScript" },
    { id: "flutter", name: "Flutter" },
  ],

  // Daftar kategori filter proyek
  categories: [
    { id: "all", label: { en: "All", id: "Semua" } },
    { id: "web", label: { en: "Web", id: "Web" } },
    { id: "mobile", label: { en: "Mobile", id: "Mobile" } },
    { id: "systems", label: { en: "Systems", id: "Sistem" } },
  ],

  // Proyek unggulan (Ganti gambar di folder assets/ & sesuaikan detailnya)
  projects: [
    {
      id: "kala-studio",
      index: "01",
      featured: true,
      category: "web",
      categoryLabel: { en: "Web App", id: "Aplikasi Web" },
      year: "2026",
      title: "Kala Studio",
      subtitle: {
        en: "Calm markdown workspace and publishing platform for independent writers and engineering teams.",
        id: "Ruang tulis markdown dan platform publikasi yang tenang untuk penulis dan tim engineering.",
      },
      role: {
        en: "Lead Frontend & Product Engineer",
        id: "Lead Frontend & Product Engineer",
      },
      client: {
        en: "Independent Product",
        id: "Produk Independen",
      },
      image: "assets/project-kala.jpg",
      imageAlt: {
        en: "Minimalist laptop mockup displaying Kala Studio editorial writing interface",
        id: "Mockup laptop minimalis menampilkan antarmuka menulis editorial Kala Studio",
      },
      tags: ["TypeScript", "Next.js", "PostgreSQL", "CRDT"],
      links: {
        live: "https://example.com/kala-studio",
        github: "https://github.com/irfannoval/kala-studio",
      },
      metrics: [
        { value: "42k", label: { en: "Monthly Active Writers", id: "Penulis Aktif / Bulan" } },
        { value: "18ms", label: { en: "Median Sync Latency", id: "Latensi Sinkronisasi" } },
        { value: "99", label: { en: "Lighthouse Performance", id: "Skor Lighthouse" } },
      ],
      caseStudy: {
        overview: {
          en: "Built a distraction-free collaborative editor that combines local-first responsiveness with clean static publishing. Writers draft offline, collaborate in real time, and publish crisp editorial pages with one click.",
          id: "Membangun editor kolaboratif bebas gangguan yang menggabungkan kecepatan local-first dengan publikasi statis yang rapi. Penulis bisa menulis offline, berkolaborasi real-time, dan menerbitkan halaman editorial dengan sekali klik.",
        },
        challenge: {
          en: "Existing writing tools felt cluttered and sluggish on large technical documents with dozens of code blocks, footnotes, and embedded media.",
          id: "Banyak aplikasi menulis terasa penuh sesak dan lambat saat membuka dokumen teknis panjang berisi blok kode, catatan kaki, dan media.",
        },
        approach: {
          en: "Designed a custom virtualized document model backed by Yjs CRDTs and IndexedDB caching. Focused heavily on typographic rhythm, keyboard-first workflows, and zero-layout-shift rendering.",
          id: "Merancang model dokumen tervirtualisasi dengan Yjs CRDT dan cache IndexedDB. Fokus penuh pada ritme tipografi, alur kerja berbasis keyboard, dan render tanpa pergeseran layout.",
        },
        outcome: {
          en: "Adopted by over 140 small publications and engineering blogs within its first six months, maintaining a 99 Lighthouse score and sub-20ms sync latency across Southeast Asia.",
          id: "Digunakan oleh lebih dari 140 publikasi kecil dan blog engineering dalam enam bulan pertama, dengan skor Lighthouse 99 dan latensi sinkronisasi di bawah 20ms.",
        },
      },
    },
    {
      id: "ruangkas",
      index: "02",
      featured: false,
      category: "mobile",
      categoryLabel: { en: "Mobile App", id: "Aplikasi Mobile" },
      year: "2025",
      title: "RuangKas",
      subtitle: {
        en: "Personal cashflow and envelope budgeting app built for everyday clarity without spreadsheet fatigue.",
        id: "Aplikasi pencatat arus kas dan budgeting amplop harian yang sederhana tanpa ribet spreadsheet.",
      },
      role: {
        en: "Mobile Engineer",
        id: "Mobile Engineer",
      },
      client: {
        en: "RuangKas Labs",
        id: "RuangKas Labs",
      },
      image: "assets/project-ruangkas.jpg",
      imageAlt: {
        en: "Two minimal smartphones showing RuangKas personal finance UI cards",
        id: "Dua smartphone minimalis menampilkan antarmuka keuangan pribadi RuangKas",
      },
      tags: ["Flutter", "Dart", "SQLite", "Go API"],
      links: {
        live: "https://example.com/ruangkas",
        github: "https://github.com/irfannoval/ruangkas",
      },
      metrics: [
        { value: "4.8★", label: { en: "App Store Rating", id: "Rating Pengguna" } },
        { value: "120k+", label: { en: "Downloads", id: "Unduhan" } },
        { value: "0.4s", label: { en: "Cold Start Time", id: "Waktu Cold Start" } },
      ],
      caseStudy: {
        overview: {
          en: "Crafted a fast, offline-first budgeting app tailored to Indonesian banking habits, allowing users to log expenses in under three seconds and review clean monthly digests.",
          id: "Merancang aplikasi budgeting yang cepat dan offline-first sesuai kebiasaan transaksi lokal, memungkinkan pengguna mencatat pengeluaran kurang dari tiga detik dengan ringkasan bulanan yang bersih.",
        },
        challenge: {
          en: "Most finance apps overwhelmed first-time budgeters with upsells, dense charts, and mandatory bank linking that raised privacy concerns.",
          id: "Kebanyakan aplikasi keuangan membuat pengguna pemula kewalahan dengan promo, grafik padat, dan kewajiban koneksi rekening bank.",
        },
        approach: {
          en: "Built an encrypted local SQLite store with optional cloud backup via Go microservices. Kept the interface quiet, tactile, and focused on daily remaining balance.",
          id: "Membangun penyimpanan SQLite lokal terenkripsi dengan backup cloud opsional via microservice Go. Antarmuka dijaga tetap tenang dan fokus pada sisa anggaran harian.",
        },
        outcome: {
          en: "Reached 120,000+ organic downloads with a 4.8-star rating and 68% thirty-day retention — three times the category average.",
          id: "Mencapai lebih dari 120.000 unduhan organik dengan rating 4.8 dan retensi 30 hari sebesar 68%.",
        },
      },
    },
    {
      id: "lintas-api",
      index: "03",
      featured: false,
      category: "systems",
      categoryLabel: { en: "Systems & API", id: "Sistem & API" },
      year: "2025",
      title: "Lintas API",
      subtitle: {
        en: "High-throughput webhook router and multi-carrier shipping API layer for regional commerce brands.",
        id: "Router webhook throughput tinggi dan layer API logistik multi-kurir untuk brand e-commerce regional.",
      },
      role: {
        en: "Backend & Systems Engineer",
        id: "Backend & Systems Engineer",
      },
      client: {
        en: "Nusa Commerce Group",
        id: "Nusa Commerce Group",
      },
      image: "assets/project-lintas.jpg",
      imageAlt: {
        en: "Minimal geometric sculpture representing Lintas API distributed architecture",
        id: "Komposisi geometris minimalis merepresentasikan arsitektur terdistribusi Lintas API",
      },
      tags: ["Go", "Redis", "PostgreSQL", "Docker"],
      links: {
        live: "https://example.com/lintas-api",
        github: "https://github.com/irfannoval/lintas-api",
      },
      metrics: [
        { value: "14M", label: { en: "Monthly Requests", id: "Request / Bulan" } },
        { value: "99.98%", label: { en: "Delivery Success", id: "Keberhasilan Delivery" } },
        { value: "62ms", label: { en: "P95 Response Time", id: "Waktu Respons P95" } },
      ],
      caseStudy: {
        overview: {
          en: "Unified seven inconsistent third-party logistics APIs behind one predictable, strongly typed REST & webhook gateway with automatic retry policies and dead-letter replay.",
          id: "Menyatukan tujuh API logistik pihak ketiga yang berbeda ke dalam satu gateway REST & webhook yang konsisten dengan retry otomatis dan replay dead-letter.",
        },
        challenge: {
          en: "Flash sales regularly caused dropped shipment notifications and manual reconciliation headaches for operations teams.",
          id: "Lonjakan traffic saat flash sale sering menyebabkan notifikasi pengiriman hilang dan tim operasional harus melakukan rekonsiliasi manual.",
        },
        approach: {
          en: "Implemented idempotent queue workers in Go backed by Redis Streams, circuit breakers per carrier, structured OpenTelemetry tracing, and a concise operational dashboard.",
          id: "Mengimplementasikan queue worker idempoten dengan Go dan Redis Streams, circuit breaker per kurir, tracing OpenTelemetry, dan dashboard operasional yang ringkas.",
        },
        outcome: {
          en: "Eliminated missed webhook incidents across peak campaign weekends and cut average carrier integration time from three weeks to two days.",
          id: "Menghilangkan insiden webhook hilang saat puncak promo dan memangkas waktu integrasi kurir baru dari tiga minggu menjadi dua hari.",
        },
      },
    },
    {
      id: "sora-route",
      index: "04",
      featured: false,
      category: "mobile",
      categoryLabel: { en: "Mobile & Web", id: "Mobile & Web" },
      year: "2024",
      title: "Sora Route",
      subtitle: {
        en: "Quiet urban transit companion mapping walkable connections across MRT, LRT, and commuter rail.",
        id: "Pendamping mobilitas kota yang memetakan rute jalan kaki antar MRT, LRT, dan KRL dengan rapi.",
      },
      role: {
        en: "Fullstack Developer & Designer",
        id: "Fullstack Developer & Designer",
      },
      client: {
        en: "Open Source Initiative",
        id: "Inisiatif Open Source",
      },
      image: "assets/project-sora.jpg",
      imageAlt: {
        en: "Minimal smartphone on warm linen showing Sora Route clean transit path map",
        id: "Smartphone minimalis di atas latar linen hangat menampilkan peta rute Sora Route",
      },
      tags: ["React Native", "Node.js", "PostGIS", "MapLibre"],
      links: {
        live: "https://example.com/sora-route",
        github: "https://github.com/irfannoval/sora-route",
      },
      metrics: [
        { value: "1.9k", label: { en: "GitHub Stars", id: "Bintang GitHub" } },
        { value: "180+", label: { en: "Stations Mapped", id: "Stasiun Terpetakan" } },
        { value: "35k", label: { en: "Weekly Route Lookups", id: "Pencarian Rute / Minggu" } },
      ],
      caseStudy: {
        overview: {
          en: "Created a calm, legible transit guide that focuses on real walking transfer times, shaded pathways, and live timetable reliability instead of cluttered map layers.",
          id: "Membuat panduan transportasi publik yang bersih dan mudah dibaca, fokus pada waktu pindah stasiun realistis, jalur teduh, dan akurasi jadwal.",
        },
        challenge: {
          en: "General-purpose map apps often suggested unrealistic one-minute transfers or buried simple station exit guidance under ads and business pins.",
          id: "Aplikasi peta umum sering menyarankan transfer satu menit yang tidak realistis dan menenggelamkan info pintu keluar di balik pin iklan.",
        },
        approach: {
          en: "Combined open GTFS schedules with community-verified pedestrian paths stored in PostGIS, rendered through custom low-contrast MapLibre vector styles.",
          id: "Menggabungkan data jadwal GTFS terbuka dengan jalur pejalan kaki terverifikasi komunitas di PostGIS, dirender menggunakan gaya vektor MapLibre kontras lembut.",
        },
        outcome: {
          en: "Grew into an active open-source project with 1,900+ GitHub stars, 24 local contributors, and daily use by commuters across Greater Jakarta.",
          id: "Berkembang menjadi proyek open-source aktif dengan 1.900+ bintang GitHub, 24 kontributor lokal, dan digunakan harian oleh komuter Jabodetabek.",
        },
      },
    },
  ],

  // Keahlian & Kapabilitas
  capabilities: [
    {
      index: "01",
      title: { en: "Frontend & Web", id: "Frontend & Web" },
      description: {
        en: "Accessible, fast, and editorial-grade web applications with disciplined typography and smooth micro-interactions.",
        id: "Aplikasi web cepat, aksesibel, dan bernilai editorial dengan tipografi rapi serta interaksi halus.",
      },
      stack: ["TypeScript", "JavaScript", "HTML / CSS", "React", "Next.js", "Astro", "Tailwind CSS"],
    },
    {
      index: "02",
      title: { en: "Mobile Engineering", id: "Mobile Engineering" },
      description: {
        en: "Native-feeling cross-platform apps designed for offline resilience, crisp gestures, and low memory overhead.",
        id: "Aplikasi lintas platform yang terasa native, tangguh saat offline, ringan, dan responsif.",
      },
      stack: ["Flutter", "Dart", "React Native", "SwiftUI", "SQLite", "App Store / Play"],
    },
    {
      index: "03",
      title: { en: "Backend & Systems", id: "Backend & Sistem" },
      description: {
        en: "Predictable APIs, durable async pipelines, clean data modeling, and pragmatic production observability.",
        id: "API yang konsisten, pipeline asinkron yang andal, pemodelan data rapi, dan monitoring produksi pragmatis.",
      },
      stack: ["Go", "Node.js", "PostgreSQL", "Redis", "Docker", "REST / GraphQL", "CI / CD"],
    },
  ],

  // Riwayat pengalaman & pendidikan
  experience: [
    {
      period: "2024 — Present",
      periodId: "2024 — Sekarang",
      role: {
        en: "Senior Software Engineer",
        id: "Senior Software Engineer",
      },
      company: "Arka Digital Studio",
      location: { en: "Jakarta (Hybrid)", id: "Jakarta (Hybrid)" },
      summary: {
        en: "Leading architecture for client web and mobile platforms, mentoring a team of four engineers, and establishing design-system engineering standards.",
        id: "Memimpin arsitektur platform web dan mobile klien, membimbing tim berisi empat engineer, serta menyusun standar engineering design system.",
      },
    },
    {
      period: "2022 — 2024",
      periodId: "2022 — 2024",
      role: {
        en: "Fullstack Developer",
        id: "Fullstack Developer",
      },
      company: "Nusa Commerce Group",
      location: { en: "Bandung / Remote", id: "Bandung / Remote" },
      summary: {
        en: "Built multi-carrier shipping APIs handling 14M+ monthly requests and rebuilt the merchant dashboard, reducing page load time by 58%.",
        id: "Membangun API logistik multi-kurir untuk 14 juta+ request per bulan dan membangun ulang dashboard merchant hingga waktu muat turun 58%.",
      },
    },
    {
      period: "2021 — 2022",
      periodId: "2021 — 2022",
      role: {
        en: "Mobile Application Engineer",
        id: "Mobile Application Engineer",
      },
      company: "RuangKas Labs",
      location: { en: "Jakarta", id: "Jakarta" },
      summary: {
        en: "Shipped the first iOS and Android versions of RuangKas in Flutter with encrypted local storage and sub-second cold start.",
        id: "Meluncurkan versi awal iOS dan Android RuangKas dengan Flutter, penyimpanan lokal terenkripsi, dan waktu cold start di bawah satu detik.",
      },
    },
    {
      period: "2017 — 2021",
      periodId: "2017 — 2021",
      role: {
        en: "B.Sc. in Computer Science",
        id: "S1 Ilmu Komputer",
      },
      company: "Universitas Indonesia",
      location: { en: "Depok, Indonesia", id: "Depok, Indonesia" },
      summary: {
        en: "Focused on software engineering, distributed systems, and human-computer interaction. Graduated Cum Laude.",
        id: "Berfokus pada rekayasa perangkat lunak, sistem terdistribusi, dan interaksi manusia-komputer. Lulus dengan predikat Cum Laude.",
      },
    },
  ],

  // Link sosial (Ganti dengan URL profil lo)
  socials: [
    { label: "GitHub", url: "https://github.com/irfannoval", handle: "github.com/irfannoval" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/irfan-noval-ibnu-putra-67343a3a7/", handle: "in/irfannoval" },
    { label: "X / Twitter", url: "https://x.com/irfannoval", handle: "@irfannoval" },
    { label: "Read.cv", url: "https://read.cv/irfannoval", handle: "read.cv/irfannoval" },
  ],

  // Seluruh label UI & paragraf bilingual
  ui: {
    en: {
      pageTitle: "Irfan Noval Ibnu Putra — Software & UI Developer",
      pageDescription: "Dark editorial personal portfolio of Irfan Noval Ibnu Putra — Software, Web & Mobile Developer based in Jakarta.",
      skipToContent: "Skip to content",
      nav: {
        home: "Home",
        services: "Services",
        work: "Project",
        about: "About",
        experience: "Experience",
        contact: "Contact Me",
      },
      hero: {
        greeting: "Hello Buds",
        introPrefix: "I am",
        role: "Software · Web & UI Developer",
        lead: "I'm a developer who cares deeply about clean interfaces and solid engineering. To create a great product, I focus on thoughtful composition, smooth interactions, and reliable code so everything feels effortless and professional.",
        downloadCv: "Download CV",
        moreCta: "More",
        findMeOn: "Find Me On",
        localTime: "Local time",
      },
      services: {
        eyebrow: "What Do I Offer",
        title: "Creates Professional Products Oriented Towards Client Needs",
      },
      work: {
        watermark: "MY PROJECT",
        title: "Latest Project",
        viewGrid: "Grid",
        viewIndex: "List",
        openCase: "View Details",
        empty: "No projects in this category yet.",
        columns: {
          no: "No.",
          project: "Project",
          category: "Discipline",
          year: "Year",
        },
      },
      offering: {
        title: "Have any project in mind?",
        subtitle: "I'm available for freelancing & collaborations",
        moreProjects: "See More Project",
        emailMe: "Email Me",
      },
      whyHire: {
        watermark: "WHY HIRE ME",
        title: "Why Hire Me",
      },
      testimonials: {
        eyebrow: "Testimonials",
        title: "What Do They Say About Me",
      },
      tools: {
        watermark: "TOOLS AND SKILLS",
        title: "Tools and Skills",
      },
      modal: {
        close: "Close",
        role: "Role",
        client: "Client",
        year: "Year",
        stack: "Tech Stack",
        overview: "Overview",
        challenge: "The Challenge",
        approach: "Approach",
        outcome: "Outcome",
        liveDemo: "Visit Live Site",
        sourceCode: "View Source",
        prev: "Previous Project",
        next: "Next Project",
      },
      about: {
        sectionIndex: "02",
        sectionLabel: "About & Practice",
        title: "Engineering guided by clarity and restraint.",
        paragraphs: [
          "Over the past five years, I've worked across product startups and independent studios to turn complex ideas into software that feels effortless to use and straightforward to maintain.",
          "My process bridges design sensitivity with systems thinking: I care just as much about optical spacing and keyboard flow as I do about database indexes, graceful error states, and predictable latency.",
          "When I'm not shipping code, I contribute to open-source transit maps, read essays on industrial design, and tinker with minimalist typography.",
        ],
        capabilitiesHeading: "Core Capabilities",
      },
      experience: {
        sectionIndex: "03",
        sectionLabel: "Experience",
        title: "Experience & Education",
      },
      contact: {
        title: "Get in Touch",
        lead: "For business and partnership inquiry please contact me below!",
        phoneLabel: "Phone",
        emailLabel: "Email",
        addressLabel: "Address",
        copyEmail: "Copy",
        socialsHeading: "Find Me On",
        formHeading: "Send a note",
        nameLabel: "Name",
        namePlaceholder: "Your name",
        emailFormLabel: "Email",
        emailPlaceholder: "you@company.com",
        messageLabel: "Project brief or message",
        messagePlaceholder: "Tell me a bit about what you're building, timeline, and goals...",
        submit: "Prepare Message",
        formNote: "Static form — validates locally and prepares a one-click email draft.",
        errors: {
          name: "Please enter your name.",
          email: "Please enter a valid email address.",
          message: "Please write a short message (at least 10 characters).",
        },
        successTitle: "Draft ready to send",
        successBody: "Your message passed validation. Open it directly in your email client.",
        openMailClient: "Open in Email App",
        sendAnother: "Write another note",
      },
      toast: {
        copied: "Email copied to clipboard",
        copyFailed: "Couldn't copy — please select the email manually",
      },
      footer: {
        note: "Designed with Figma inspiration · Built with HTML, CSS & JS.",
        backToTop: "Back to top",
      },
    },
    id: {
      pageTitle: "Irfan Noval Ibnu Putra — Software & UI Developer",
      pageDescription: "Portofolio personal dark mode modern milik Irfan Noval Ibnu Putra — Software, Web & Mobile Developer di Jakarta.",
      skipToContent: "Langsung ke konten",
      nav: {
        home: "Beranda",
        services: "Layanan",
        work: "Proyek",
        about: "Tentang",
        experience: "Pengalaman",
        contact: "Hubungi Saya",
      },
      hero: {
        greeting: "Halo Teman",
        introPrefix: "Saya",
        role: "Software · Web & UI Developer",
        lead: "Gw seorang developer yang sangat peduli pada antarmuka bersih dan engineering yang solid. Untuk menghasilkan produk yang baik, gw fokus pada komposisi yang tepat, interaksi halus, dan kode andal agar tampil profesional.",
        downloadCv: "Unduh CV",
        moreCta: "Lainnya",
        findMeOn: "Temukan Saya",
        localTime: "Waktu lokal",
      },
      services: {
        eyebrow: "Apa Yang Saya Tawarkan",
        title: "Membuat Produk Profesional Sesuai Kebutuhan Klien",
      },
      work: {
        watermark: "MY PROJECT",
        title: "Proyek Terbaru",
        viewGrid: "Grid",
        viewIndex: "Daftar",
        openCase: "Lihat Detail",
        empty: "Belum ada proyek di kategori ini.",
        columns: {
          no: "No.",
          project: "Proyek",
          category: "Bidang",
          year: "Tahun",
        },
      },
      offering: {
        title: "Punya proyek dalam pikiran?",
        subtitle: "Tersedia untuk freelance & kolaborasi",
        moreProjects: "Lihat Proyek Lain",
        emailMe: "Email Saya",
      },
      whyHire: {
        watermark: "WHY HIRE ME",
        title: "Kenapa Memilih Saya",
      },
      testimonials: {
        eyebrow: "Testimoni",
        title: "Kata Mereka Tentang Saya",
      },
      tools: {
        watermark: "TOOLS AND SKILLS",
        title: "Tools dan Keahlian",
      },
      modal: {
        close: "Tutup",
        role: "Peran",
        client: "Klien",
        year: "Tahun",
        stack: "Teknologi",
        overview: "Ringkasan",
        challenge: "Tantangan",
        approach: "Pendekatan",
        outcome: "Hasil",
        liveDemo: "Buka Live Site",
        sourceCode: "Lihat Kode",
        prev: "Proyek Sebelumnya",
        next: "Proyek Berikutnya",
      },
      about: {
        sectionIndex: "02",
        sectionLabel: "Tentang & Praktik",
        title: "Engineering yang dipandu kejelasan dan kesederhanaan.",
        paragraphs: [
          "Selama lima tahun terakhir, gw bekerja bersama startup produk dan studio independen untuk mengubah ide kompleks menjadi software yang terasa ringan digunakan dan mudah dirawat.",
          "Pendekatan gw memadukan kepekaan desain dengan cara berpikir sistem: gw peduli pada ritme spasi dan alur keyboard sama seriusnya dengan indeks database, penanganan error, dan latensi yang stabil.",
          "Di luar ngoding, gw aktif berkontribusi pada proyek peta transportasi open-source, membaca esai desain industri, dan mengeksplorasi tipografi minimalis.",
        ],
        capabilitiesHeading: "Keahlian Utama",
      },
      experience: {
        sectionIndex: "03",
        sectionLabel: "Pengalaman",
        title: "Pengalaman & Pendidikan",
      },
      contact: {
        title: "Get in Touch",
        lead: "Untuk kebutuhan bisnis, freelance, atau kolaborasi silakan hubungi saya di bawah!",
        phoneLabel: "Telepon",
        emailLabel: "Email",
        addressLabel: "Alamat",
        copyEmail: "Salin",
        socialsHeading: "Temukan Saya",
        formHeading: "Kirim pesan singkat",
        nameLabel: "Nama",
        namePlaceholder: "Nama lengkap",
        emailFormLabel: "Email",
        emailPlaceholder: "nama@perusahaan.com",
        messageLabel: "Brief proyek atau pesan",
        messagePlaceholder: "Ceritakan sedikit tentang produk yang ingin dibangun, timeline, dan tujuannya...",
        submit: "Siapkan Pesan",
        formNote: "Form statis — validasi otomatis dan menyiapkan draf email sekali klik.",
        errors: {
          name: "Mohon isi nama terlebih dahulu.",
          email: "Mohon masukkan alamat email yang valid.",
          message: "Mohon tulis pesan singkat (minimal 10 karakter).",
        },
        successTitle: "Draf pesan siap dikirim",
        successBody: "Pesan sudah tervalidasi. Silakan buka langsung di aplikasi email untuk mengirimnya.",
        openMailClient: "Buka Aplikasi Email",
        sendAnother: "Tulis pesan lain",
      },
      toast: {
        copied: "Email berhasil disalin",
        copyFailed: "Gagal menyalin — silakan salin email manual",
      },
      footer: {
        note: "Terinspirasi dari referensi Figma · Dibangun dengan HTML, CSS & JS.",
        backToTop: "Kembali ke atas",
      },
    },
  },
};
