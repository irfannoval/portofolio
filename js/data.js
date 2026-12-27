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
        email: "novalirfan290@gmail.com",
        phone: "+62895385302776",
        address: {
            en: "Indramayu, jawa Barat, indonesia",
            id: "Indramayu, jawa Barat, indonesia",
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
            id: "system-analyst",
            icon: "content",
            title: { en: "System Analyst", id: "System Analyst" },
            description: {
                en: "Requirements analysis, business process mapping (BPMN), Use Case Diagrams, and system design tailored to real-world needs.",
                id: "Analisis kebutuhan sistem, pemetaan proses bisnis (BPMN), Use Case Diagram, serta perancangan solusi digital sesuai kebutuhan nyata.",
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
        { id: "drawio", name: "Draw.io" },
        { id: "laravel", name: "Laravel" },
        { id: "mysql", name: "MySQL" },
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
            id: "sim-rumah-edukasi-kenangga",
            index: "01",
            featured: true,
            category: "systems",
            categoryLabel: { en: "Web system", id: "Web system" },
            year: "2026",
            title: "SIM Rumah Edukasi Kenangga",
            subtitle: {
                en: "Management information system for an entrepreneurship learning center with online registration and GIS-based participant attendance.",
                id: "Sistem manajemen balai kewirausahaan dengan pendaftaran online dan absensi peserta berbasis GIS.",
            },
            role: {
                en: "System Analyst & Developer",
                id: "System Analyst & Developer",
            },
            client: {
                en: "Rumah Edukasi Kenangga, Indramayu",
                id: "Rumah Edukasi Kenangga, Indramayu",
            },
            image: "assets/project-kenangga.jpg",
            imageAlt: {
                en: "SIM Rumah Edukasi Kenangga web management system preview",
                id: "Pratinjau sistem informasi manajemen Rumah Edukasi Kenangga",
            },
            tags: ["Sistem Informasi", "GIS", "Laravel", "MySQL"],
            links: {
                live: "",
                github: "",
            },
            metrics: [
                { value: "Online", label: { en: "Registration Flow", id: "Pendaftaran Digital" } },
                { value: "GIS", label: { en: "Attendance Tracking", id: "Absensi Berbasis Lokasi" } },
                { value: "Active", label: { en: "Used by Administrators", id: "Digunakan Pengelola" } },
            ],
            caseStudy: {
                overview: {
                    en: "Management information system for Rumah Edukasi Kenangga, an entrepreneurship learning center in Indramayu, designed to digitize daily operations and administrative workflows.",
                    id: "Sistem informasi manajemen untuk Rumah Edukasi Kenangga, balai pembelajaran kewirausahaan di Indramayu, yang dirancang untuk mendigitalisasi pengelolaan operasional dan administrasi.",
                },
                challenge: {
                    en: "Previously, registration, participant attendance, and administrative record-keeping were handled conventionally, making data harder to organize and track.",
                    id: "Sebelumnya, pendaftaran peserta, absensi, dan pencatatan pengurus dilakukan secara konvensional sehingga pengelolaan data menjadi kurang efisien.",
                },
                approach: {
                    en: "Defined end-to-end system requirements to transition conventional processes into a digital platform featuring online registration, GIS-based attendance, and admin management modules built with Laravel and MySQL.",
                    id: "Menyusun kebutuhan sistem secara menyeluruh untuk mengubah pengelolaan konvensional menjadi platform digital yang mencakup pendaftaran online, absensi peserta berbasis teknologi GIS, dan fitur manajemen pengurus menggunakan Laravel dan MySQL.",
                },
                outcome: {
                    en: "Already adopted by the center's administrators to manage participant data, online registrations, and location-based attendance more neatly and efficiently.",
                    id: "Telah digunakan oleh pengelola Rumah Edukasi Kenangga untuk mengelola pendaftaran, absensi berbasis GIS, dan kebutuhan administrasi pengurus secara lebih rapi dan efisien.",
                },
            },
        },
        {
            id: "bank-sampah-bersih-sejahtera",
            index: "02",
            featured: false,
            category: "mobile",
            categoryLabel: { en: "Application", id: "Aplikasi" },
            year: "2026",
            title: "Bank Sampah Bersih Sejahtera",
            subtitle: {
                en: "Waste bank management information system used in Majasih Village, Sliyeg, Indramayu.",
                id: "Sistem informasi pengelolaan bank sampah yang digunakan di Desa Majasih, Sliyeg, Indramayu.",
            },
            role: {
                en: "System Analyst",
                id: "System Analyst",
            },
            client: {
                en: "Desa Majasih, Sliyeg, Indramayu",
                id: "Desa Majasih, Sliyeg, Indramayu",
            },
            image: "assets/project-ruangkas.jpg",
            imageAlt: {
                en: "Bank Sampah Bersih Sejahtera information system preview",
                id: "Pratinjau sistem informasi Bank Sampah Bersih Sejahtera",
            },
            tags: ["System Analysis", "BPMN", "UML"],
            links: {
                live: "",
                github: "",
            },
            metrics: [
                { value: "BPMN", label: { en: "Process Mapping", id: "Pemetaan Proses Bisnis" } },
                { value: "UML", label: { en: "Use Case & Description", id: "Use Case Diagram" } },
                { value: "Active", label: { en: "Used in Majasih Village", id: "Digunakan di Desa Majasih" } },
            ],
            caseStudy: {
                overview: {
                    en: "Designed an information system for Bank Sampah Bersih Sejahtera to support structured waste bank management in Majasih Village, Sliyeg District, Indramayu.",
                    id: "Merancang sistem informasi Bank Sampah Bersih Sejahtera untuk mendukung pengelolaan bank sampah secara terstruktur di Desa Majasih, Kecamatan Sliyeg, Indramayu.",
                },
                challenge: {
                    en: "Waste bank operational workflows needed clear documentation and structured mapping before being translated into a dependable digital system.",
                    id: "Alur operasional bank sampah membutuhkan dokumentasi dan pemetaan proses yang jelas sebelum dituangkan ke dalam sistem informasi yang andal.",
                },
                approach: {
                    en: "Mapped end-to-end business processes using BPMN and authored comprehensive Use Case Diagrams and Use Case Descriptions to capture every actor and interaction.",
                    id: "Melakukan pemetaan proses bisnis menggunakan BPMN serta menyusun Use Case Diagram dan Use Case Description untuk menggambarkan setiap aktor dan interaksi sistem.",
                },
                outcome: {
                    en: "The resulting system design has been put into use in Majasih Village, Sliyeg, Indramayu to support organized waste bank operations.",
                    id: "Hasil perancangan sistem informasi telah digunakan di Desa Majasih, Kecamatan Sliyeg, Indramayu untuk mendukung pengelolaan bank sampah.",
                },
            },
        },
        {
            id: "nusavara-towing",
            index: "03",
            featured: false,
            category: "web",
            categoryLabel: { en: "Website", id: "Website" },
            year: "2026",
            title: "Nusavara Towing",
            subtitle: {
                en: "Website for a towing service showcasing available services and making it easy for customers to contact the provider.",
                id: "Website untuk jasa towing yang menampilkan informasi layanan dan memudahkan pelanggan menghubungi penyedia jasa.",
            },
            role: {
                en: "Web Developer",
                id: "Web Developer",
            },
            client: {
                en: "Nusavara Towing",
                id: "Nusavara Towing",
            },
            image: "assets/project-nusavara.jpg",
            imageAlt: {
                en: "Nusavara Towing service website preview",
                id: "Pratinjau website jasa Nusavara Towing",
            },
            tags: ["PHP"],
            links: {
                live: "",
                github: "",
            },
            metrics: [
                { value: "Web", label: { en: "Service Catalog", id: "Informasi Layanan" } },
                { value: "Direct", label: { en: "Customer Contact", id: "Akses Kontak Cepat" } },
                { value: "PHP", label: { en: "Core Technology", id: "Teknologi Utama" } },
            ],
            caseStudy: {
                overview: {
                    en: "Built a straightforward, informative website for Nusavara Towing so customers can quickly understand available towing services and reach out when they need assistance.",
                    id: "Membangun website yang ringkas dan informatif untuk Nusavara Towing agar pelanggan dapat dengan mudah mengetahui layanan yang tersedia dan menghubungi penyedia jasa.",
                },
                challenge: {
                    en: "Towing customers often need urgent help, so service details and contact options must be easy to find without unnecessary clutter.",
                    id: "Pelanggan jasa towing membutuhkan akses informasi layanan dan kontak yang cepat dan jelas tanpa tampilan yang rumit.",
                },
                approach: {
                    en: "Developed a clean PHP website presenting clear service descriptions and direct contact pathways for prospective customers.",
                    id: "Mengembangkan website berbasis PHP yang menyajikan deskripsi layanan secara jelas serta alur kontak langsung bagi pelanggan.",
                },
                outcome: {
                    en: "Provides a professional online presence that helps customers discover Nusavara Towing services and connect with the provider effortlessly.",
                    id: "Menghadirkan profil digital yang rapi untuk membantu pelanggan menemukan layanan dan menghubungi Nusavara Towing dengan lebih mudah.",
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
            period: "2025 — Present",
            periodId: "2025 — Sekarang",
            role: {
                en: "Web Developer / Software Developer",
                id: "Web Developer / Software Developer",
            },
            company: "Relieft Agensi",
            location: { en: "Hybrid", id: "Hybrid" },
            summary: {
                en: "Developing websites tailored to client needs, including the Nusavara Towing service website.",
                id: "Mengembangkan website sesuai kebutuhan klien, salah satunya website layanan jasa towing Nusavaratowing.",
            },
        },
        {
            period: "2025 — Present",
            periodId: "2025 — Sekarang",
            role: {
                en: "D4 Smart City Information Systems",
                id: "D4 Sistem Informasi Kota Cerdas",
            },
            company: "Politeknik Negeri Indramayu",
            location: { en: "Indramayu", id: "Indramayu" },
            summary: {
                en: "Studying information systems analysis and design, including business process modeling and UML, to support digital solutions in the community.",
                id: "Mempelajari analisis dan perancangan sistem informasi, termasuk pemodelan proses bisnis dan UML, untuk mendukung solusi digital di masyarakat.",
            },
        },
        {
            period: "August – December 2025 · 4 months",
            periodId: "Agustus – Desember 2025 · 4 bulan",
            role: {
                en: "Content Creator Staff (Internship)",
                id: "Staf Konten Kreator (PKL)",
            },
            company: "PT Maha Indo Telekomunikasi",
            location: { en: "", id: "" },
            summary: {
                en: "Developed ideas and produced digital content for company publication needs.",
                id: "Menyusun ide serta memproduksi konten digital untuk kebutuhan publikasi perusahaan.",
            },
        },
        {
            period: "2022 — 2025",
            periodId: "2022 — 2025",
            role: {
                en: "Visual Communication Design",
                id: "Desain Komunikasi Visual",
            },
            company: "SMK Islam Terisi",
            location: { en: "Indramayu", id: "Indramayu" },
            summary: {
                en: "Studied fundamentals of graphic design, visual communication, and creative content production.",
                id: "Mempelajari dasar desain grafis, komunikasi visual, dan produksi konten kreatif.",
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
                lead: "Hello, I'm Irfan Noval Ibnu Putra, a 3rd-semester D4 Smart City Information Systems student at Politeknik Negeri Indramayu. I have a strong interest in systems analysis and design, especially in building digital solutions for real-world problems.\n\nOne of my projects is a management information system for Rumah Edukasi Kenangga, an entrepreneurship learning center in Indramayu, which is already in use by its administrators. I defined the system requirements to transition conventional management into digital workflows, covering online registration, GIS-based participant attendance, and various administrative management needs.\n\nIn addition, I designed the information system for Bank Sampah Bersih Sejahtera, which is used in Majasih Village, Sliyeg District, Indramayu. The design included business process mapping using BPMN as well as developing the Use Case Diagram and Use Case Description.\n\nI continue to develop my skills in requirements analysis and systems design, and I'm open to opportunities to learn and collaborate.",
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
                sectionLabel: "About Me",
                title: "About Me",
                watermark: "ABOUT ME",
                paragraphs: [
                    "Hello, I'm Irfan Noval Ibnu Putra, a 3rd-semester D4 Smart City Information Systems student at Politeknik Negeri Indramayu. I have a strong interest in systems analysis and design, especially in building digital solutions for real-world problems.",
                    "One of my projects is a management information system for Rumah Edukasi Kenangga, an entrepreneurship learning center in Indramayu, which is already in use by its administrators. I defined the system requirements to transition conventional management into digital workflows, covering online registration, GIS-based participant attendance, and various administrative management needs.",
                    "In addition, I designed the information system for Bank Sampah Bersih Sejahtera, which is used in Majasih Village, Sliyeg District, Indramayu. The design included business process mapping using BPMN as well as developing the Use Case Diagram and Use Case Description.",
                    "I continue to develop my skills in requirements analysis and systems design, and I'm open to opportunities to learn and collaborate.",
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
                lead: "Halo, saya Irfan Noval Ibnu Putra, mahasiswa semester 3 D4 Sistem Informasi Kota Cerdas di Politeknik Negeri Indramayu. Saya memiliki ketertarikan pada analisis dan perancangan sistem, khususnya dalam menghadirkan solusi digital untuk permasalahan nyata.\n\nSalah satu proyek saya adalah sistem informasi manajemen untuk Rumah Edukasi Kenangga, sebuah balai pembelajaran kewirausahaan di Indramayu, yang telah digunakan oleh pengelolanya. Saya menyusun kebutuhan sistem untuk mengubah pengelolaan konvensional menjadi digital, mulai dari pendaftaran online, absensi peserta berbasis teknologi GIS, hingga berbagai kebutuhan manajemen pengurus.\n\nSelain itu, saya merancang sistem informasi Bank Sampah Bersih Sejahtera yang telah digunakan di Desa Majasih, Kecamatan Sliyeg, Indramayu. Perancangannya meliputi pemetaan proses bisnis menggunakan BPMN serta penyusunan Use Case Diagram dan Use Case Description.\n\nSaya terus mengembangkan kemampuan di bidang analisis kebutuhan dan perancangan sistem, serta terbuka untuk kesempatan belajar dan berkolaborasi.",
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
                sectionLabel: "Tentang Saya",
                title: "Tentang Saya",
                watermark: "ABOUT ME",
                paragraphs: [
                    "Halo, saya Irfan Noval Ibnu Putra, mahasiswa semester 3 D4 Sistem Informasi Kota Cerdas di Politeknik Negeri Indramayu. Saya memiliki ketertarikan pada analisis dan perancangan sistem, khususnya dalam menghadirkan solusi digital untuk permasalahan nyata.",
                    "Salah satu proyek saya adalah sistem informasi manajemen untuk Rumah Edukasi Kenangga, sebuah balai pembelajaran kewirausahaan di Indramayu, yang telah digunakan oleh pengelolanya. Saya menyusun kebutuhan sistem untuk mengubah pengelolaan konvensional menjadi digital, mulai dari pendaftaran online, absensi peserta berbasis teknologi GIS, hingga berbagai kebutuhan manajemen pengurus.",
                    "Selain itu, saya merancang sistem informasi Bank Sampah Bersih Sejahtera yang telah digunakan di Desa Majasih, Kecamatan Sliyeg, Indramayu. Perancangannya meliputi pemetaan proses bisnis menggunakan BPMN serta penyusunan Use Case Diagram dan Use Case Description.",
                    "Saya terus mengembangkan kemampuan di bidang analisis kebutuhan dan perancangan sistem, serta terbuka untuk kesempatan belajar dan berkolaborasi.",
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
