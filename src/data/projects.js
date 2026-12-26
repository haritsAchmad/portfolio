const projectPriority = [
  "Local Agent Playground",
  "naskahCheck",
  "Tandatangan",
  "COSMO",
  "ORBIT",
  "SICAKEP",
  "Employee Self-Service & Cooperative Management Tools",
  "SI Inventaris SBRC IPB",
  "NaskahTranslate",
  "LaTeX Studio",
  "Convertbox",
  "Go POS",
  "dmj-remote",
  "Headset Jadul",
  "Fishee GIS Platform"
];

export const projects = [
  {
    id: 3,
    kind: "professional",
    title: "COSMO",
    category: "internal-tools",
    categoryName: "Internal Tools",
    description: "Sistem Informasi Career Opportunity System and Modern Core untuk administrasi kandidat, wawancara, penilaian, dan keputusan rekrutmen berbasis peran.",
    role: "Development Team Member (Professional Project)",
    techStack: ["Golang", "Gin", "Nuxt", "PostgreSQL", "REST API", "SQL"],
    features: [
      "Berkontribusi pada pengembangan awal COSMO sebagai bagian dari tim.",
      "Membantu mengembangkan endpoint backend, pencarian, filter, dan pengelolaan status proses seleksi.",
      "Berkontribusi pada antarmuka rekrutmen dan penilaian wawancara bersama tim pengembangan."
    ],
    impact: "Ditujukan untuk mengurangi proses manual dan membantu pemantauan tahapan rekrutmen secara lebih terstruktur.",
    status: "Kontribusi selesai Agustus 2026 · Source code tidak dipublikasikan",
    primaryTech: "Go + Nuxt",
    colorClass: "glow-modern",
    badgeColor: "#0EA5E9"
    ,en: {
      categoryName: "Internal Tools",
      description: "Career Opportunity System and Modern Core, an internal system that centralizes candidate administration, interviews, assessments, and hiring decisions in a role-based workflow.",
      role: "Development Team Member · Professional Project",
      features: ["Contributed to the initial development of COSMO as part of the team.", "Helped develop backend endpoints, search, filtering, and selection-status management.", "Contributed to recruitment and interview-assessment interfaces with the development team."],
      impact: "Designed to reduce manual administration and make recruitment stages easier to monitor consistently.",
      status: "Contribution completed August 2026 · Source code confidential"
    }
  },
  {
    id: 4,
    kind: "professional",
    title: "SICAKEP",
    category: "legacy-modernization",
    categoryName: "Modernisasi Legacy",
    description: "Sistem Informasi Capaian Kinerja Pegawai untuk mendukung pengelolaan capaian kinerja dan digitalisasi workflow SDM.",
    role: "Development Team Member (Professional Project)",
    techStack: ["PHP", "Symfony", "PostgreSQL", "JavaScript"],
    features: [
      "Berkontribusi pada Iterasi 1 dan 2 sebagai bagian dari tim pengembangan.",
      "Mendukung pengelolaan capaian kinerja pegawai dan digitalisasi workflow yang sebelumnya dilakukan secara manual.",
      "Melakukan testing, debugging, dan penyempurnaan fitur secara iteratif berdasarkan kebutuhan serta umpan balik internal."
    ],
    impact: "Mendukung proses pengelolaan capaian kinerja pegawai melalui workflow sistem yang lebih terstruktur.",
    status: "Kontribusi selesai Agustus 2026 · Source code tidak dipublikasikan",
    primaryTech: "PHP + Symfony",
    colorClass: "glow-legacy",
    badgeColor: "#EF4444"
    ,en: {
      categoryName: "Legacy Modernization",
      description: "Sistem Informasi Capaian Kinerja Pegawai, an HR information system supporting employee-performance achievement management and workflow digitalization.",
      role: "Development Team Member · Professional Project",
      features: ["Contributed to Iterations 1 and 2 as part of the development team.", "Supported employee-performance achievement management and the digitalization of previously manual workflows.", "Performed testing, debugging, and iterative feature improvements based on internal requirements and feedback."],
      impact: "Supports employee-performance achievement management through a more structured system workflow.",
      status: "Contribution completed August 2026 · Source code confidential"
    }
  },
  {
    id: 5,
    kind: "professional",
    title: "ORBIT",
    category: "legacy-modernization",
    categoryName: "Modernisasi Legacy",
    description: "Sistem Informasi Organization, Role, Business Process and Talent Analytic untuk analisis jabatan, beban kerja, data pegawai, dan workflow organisasi.",
    role: "Developer (Professional Project)",
    techStack: ["Legacy PHP", "Symfony", "PostgreSQL", "JavaScript"],
    features: [
      "Menangani development Iterasi 1 dan 2, sementara kebutuhan, desain, dan pengujian melibatkan kolaborasi internal.",
      "Mengembangkan analisis jabatan dan beban kerja, pengelolaan data pegawai, monitoring, pelaporan, serta workflow organisasi.",
      "Memelihara aplikasi legacy dan menyelesaikan isu produksi terkait business rules, session, serta anomali data."
    ],
    impact: "Mendukung digitalisasi proses organisasi dan SDM sekaligus meningkatkan keterlacakan data serta workflow internal.",
    status: "Kontribusi selesai Agustus 2026 · Source code tidak dipublikasikan",
    primaryTech: "Legacy PHP",
    colorClass: "glow-legacy",
    badgeColor: "#F97316",
    en: {
      categoryName: "Legacy Modernization",
      description: "Sistem Informasi Organization, Role, Business Process and Talent Analytic for job analysis, workload analysis, employee data, and organizational workflows.",
      role: "Developer · Professional Project",
      features: ["Handled development for Iterations 1 and 2, while requirements, design, and testing involved internal collaboration.", "Developed job and workload analysis, employee-data management, monitoring, reporting, and organizational workflows.", "Maintained the legacy application and resolved production issues involving business rules, sessions, and anomalous data."],
      impact: "Supports the digitalization of organizational and HR processes while improving internal data and workflow traceability.",
      status: "Contribution completed August 2026 · Source code confidential"
    }
  },
  {
    id: 6,
    kind: "professional",
    title: "Employee Self-Service & Cooperative Management Tools",
    category: "business-systems",
    categoryName: "Sistem Bisnis",
    description: "Pengembangan beberapa tools internal untuk mendukung layanan mandiri karyawan, administrasi koperasi, pembaruan data, presensi, dan pembuatan dokumen PDF.",
    role: "IT Programmer Intern",
    techStack: ["Angular", "TypeScript", "PHP", "Lumen", "REST API", "MySQL"],
    features: [
      "Merancang dan mengembangkan Sistem Informasi Manajemen Koperasi menggunakan Angular dan PHP/Lumen API.",
      "Mengembangkan fitur pembaruan data dan sinkronisasi presensi mandiri pada modul kepegawaian.",
      "Mengimplementasikan generator PDF dinamis serta menyiapkan environment pengembangan lokal."
    ],
    impact: "Membantu mengurangi proses administrasi manual dan memusatkan beberapa kebutuhan layanan karyawan ke dalam aplikasi internal.",
    status: "Selesai · Proyek kantor",
    primaryTech: "Angular + PHP",
    colorClass: "glow-modern",
    badgeColor: "#6366F1"
    ,en: {
      categoryName: "Business Systems",
      description: "A collection of internal tools supporting employee self-service, cooperative administration, attendance synchronization, data updates, and PDF generation.",
      role: "IT Programmer Intern · Professional Project",
      features: ["Designed and developed a cooperative management system using Angular and a PHP/Lumen API.", "Developed employee-data updates and attendance synchronization for a self-service module.", "Implemented dynamic PDF generation and prepared a compatible local development environment."],
      impact: "Helped reduce manual administration and consolidate several employee-service workflows into internal applications.",
      status: "Completed · Office project"
    }
  },
  {
    id: 7,
    kind: "professional",
    title: "SI Inventaris SBRC IPB",
    category: "business-systems",
    categoryName: "Sistem Bisnis",
    description: "Sistem informasi inventarisasi alat dan bahan penelitian laboratorium untuk membantu pencatatan stok, peminjaman, serta ketersediaan aset.",
    role: "Web Developer Intern",
    techStack: ["PHP 8.2+", "Laravel", "MySQL", "Composer", "Git"],
    features: [
      "Membangun pengelolaan data alat, bahan, stok, dan peminjaman.",
      "Menyesuaikan alur aplikasi terhadap kebutuhan inventaris laboratorium.",
      "Menyusun pencatatan riwayat dan ketersediaan aset agar lebih mudah ditelusuri."
    ],
    impact: "Mendigitalkan pencatatan inventaris laboratorium dan membantu pencarian data aset.",
    status: "Selesai · Proyek kantor",
    primaryTech: "Laravel",
    colorClass: "glow-modern",
    badgeColor: "#6366F1"
    ,en: {
      categoryName: "Business Systems",
      description: "A laboratory equipment and materials inventory system for tracking stock, borrowing activity, history, and asset availability.",
      role: "Web Developer Intern · Professional Project",
      features: ["Built equipment, materials, stock, and borrowing management features.", "Adapted application workflows to laboratory inventory requirements.", "Added history and availability records to make assets easier to trace."],
      impact: "Digitalized laboratory inventory records and improved access to asset information.",
      status: "Completed · Office project"
    }
  },
  {
    "id": 9,
    "kind": "personal",
    "title": "Local Agent Playground",
    "category": "ai-experimentation",
    "categoryName": "Eksperimen AI",
    "description": "Coding agent lokal berbasis Go dan Ollama dengan chat streaming melalui CLI maupun web, session persisten, tool registry, dan kontrol approval di dalam workspace.",
    "role": "Software Engineer (Personal Project)",
    "techStack": [
      "Go",
      "Ollama",
      "SQLite",
      "Local LLM",
      "CLI",
      "Security"
    ],
    "features": [
      "Membangun antarmuka CLI dan web lokal dengan chat streaming, session SQLite yang dapat dilanjutkan, serta audit tool call dan keputusan approval.",
      "Membatasi akses ke workspace dan menerapkan preview diff, approval perubahan file, command allowlist tanpa shell, timeout, serta batas langkah dan output.",
      "Mengembangkan registry tool eksternal dan mode hybrid opsional untuk pencarian web serta pembacaan halaman HTTPS dengan approval akses jaringan."
    ],
    "impact": "Mengeksplorasi fondasi coding agent local-first yang berguna sekaligus menjaga kontrol pengguna, keterlacakan, dan batas keamanan yang eksplisit.",
    "status": "MVP · Aktif dikembangkan · Repository privat",
    "primaryTech": "Go + Ollama",
    "colorClass": "glow-ai",
    "badgeColor": "#A855F7",
    "en": {
      "categoryName": "AI Experimentation",
      "description": "A Go and Ollama local coding agent with streaming CLI and web chat, persistent sessions, a tool registry, and approval controls within a configured workspace.",
      "role": "Software Engineer · Personal Project",
      "features": [
        "Built CLI and local web interfaces with streaming chat, resumable SQLite sessions, and auditable tool calls and approval decisions.",
        "Enforced workspace boundaries, diff previews, approval for file changes, shell-free command allowlisting, timeouts, and step and output limits.",
        "Developed an external tool registry and an optional hybrid mode for web search and HTTPS page reading with network-access approval."
      ],
      "impact": "Explores a useful local-first coding-agent foundation while preserving user control, traceability, and explicit safety boundaries.",
      "status": "MVP · Active development · Private repository"
    }
  },
  {
    "id": 12,
    "kind": "personal",
    "title": "naskahCheck",
    "category": "internal-tools",
    "categoryName": "Alat Dokumen",
    "description": "Aplikasi web lokal untuk meninjau naskah akademik DOCX dan PDF melalui pemeriksaan bahasa, pola kutipan, dan aturan struktur yang dikonfigurasi pengguna.",
    "role": "Software Engineer (Personal Project)",
    "techStack": [
      "Python",
      "Django",
      "SQLite",
      "pdfminer.six",
      "pikepdf",
      "JavaScript"
    ],
    "features": [
      "Membangun upload tervalidasi dan worker antrean dengan ekstraksi DOCX/PDF terisolasi, pembatalan job, serta snapshot aturan dan istilah per pemeriksaan.",
      "Mengembangkan pemeriksaan bahasa mekanis, kandidat typo, pola kutipan APA/IEEE, dan struktur naskah dengan cakupan serta batas penilaian yang ditampilkan kepada pengguna.",
      "Menyediakan tinjauan istilah per kemunculan, pengecualian pengguna, laporan temuan, serta highlight dan komentar pada PDF yang memiliki temuan berlokasi."
    ],
    "impact": "Membantu penulis meninjau naskah dengan temuan yang dapat ditelusuri ke lokasi dan aturan pemeriksaan, sambil mempertahankan keputusan koreksi pada pengguna.",
    "status": "Aktif dikembangkan · Aplikasi lokal",
    "primaryTech": "Python + Django",
    "colorClass": "glow-modern",
    "badgeColor": "#06B6D4",
    "en": {
      "categoryName": "Document Tools",
      "description": "A local web application for reviewing academic DOCX and PDF manuscripts through language checks, citation-pattern screening, and user-configured structural rules.",
      "role": "Software Engineer · Personal Project",
      "features": [
        "Built validated uploads and a queued worker with isolated DOCX/PDF extraction, job cancellation, and per-job snapshots of rules and terms.",
        "Developed mechanical language checks, typo candidates, APA/IEEE citation-pattern screening, and structural checks with visible coverage and assessment limits.",
        "Provided per-occurrence term review, user exclusions, findings reports, and PDF highlights and comments for findings with identifiable locations."
      ],
      "impact": "Helps authors review manuscripts with findings traceable to locations and checking rules while keeping correction decisions in the user's hands.",
      "status": "Actively developed · Local application"
    }
  },
  {
    id: 13,
    kind: "personal",
    title: "Tandatangan",
    category: "internal-tools",
    categoryName: "Alat Dokumen",
    description: "Situs untuk menempelkan tanda tangan ke PDF langsung di browser. PDF dan tanda tangannya tidak dikirim ke mana pun.",
    role: "Software Engineer (Personal Project)",
    techStack: ["JavaScript", "Vite", "pdf-lib", "PDF.js"],
    features: [
      "Mencari sendiri tempat tanda tangan dari nama, \"Hormat saya\", atau garis titik-titik.",
      "Memeriksa tanda tangan digital yang sudah ada dan isi berbahaya pada PDF yang dibuka.",
      "Menyediakan urungkan dan ulangi, serta beberapa tanda tangan sekaligus."
    ],
    impact: "Dokumen bisa ditandatangani dari laptop atau ponsel tanpa mengunggahnya. Hasilnya tempelan gambar, bukan tanda tangan elektronik tersertifikasi.",
    status: "Selesai · Bisa dipakai online",
    siteUrl: "https://tandatangan-mu.vercel.app",
    primaryTech: "JavaScript",
    colorClass: "glow-modern",
    badgeColor: "#06B6D4",
    en: {
      categoryName: "Document Tools",
      description: "A website for placing a signature on a PDF right in the browser. The PDF and the signature are not sent anywhere.",
      role: "Software Engineer · Personal Project",
      features: ["Finds the signing spot by itself from a name, a closing line, or a dotted line.", "Checks an opened PDF for existing digital signatures and harmful content.", "Supports undo and redo, and more than one saved signature."],
      impact: "Documents can be signed from a laptop or phone without uploading them. The result is a placed image, not a certified electronic signature.",
      status: "Completed · Available online"
    }
  },
  {
    id: 14,
    kind: "personal",
    title: "LaTeX Studio",
    category: "internal-tools",
    categoryName: "Alat Dokumen",
    description: "Editor LaTeX untuk Windows dalam satu aplikasi: tulis di kiri, PDF-nya langsung tampil di kanan.",
    role: "Software Engineer (Personal Project)",
    techStack: ["Go", "Wails", "JavaScript", "CodeMirror", "Tectonic"],
    features: [
      "PDF dibuat ulang otomatis sesaat setelah berhenti mengetik.",
      "Mesin LaTeX (Tectonic) disiapkan sendiri oleh aplikasi, jadi TeX Live atau MiKTeX tidak perlu dipasang.",
      "Menyediakan pewarnaan sintaks, pelengkapan perintah, dan ekspor PDF."
    ],
    impact: "Dokumen LaTeX bisa mulai ditulis tanpa memasang distribusi TeX yang besar.",
    status: "Bisa dipakai · Source code terbuka",
    repositoryUrl: "https://github.com/haritsAchmad/latex-studio",
    primaryTech: "Go + Wails",
    colorClass: "glow-modern",
    badgeColor: "#06B6D4",
    en: {
      categoryName: "Document Tools",
      description: "A LaTeX editor for Windows in a single app: write on the left, see the PDF on the right.",
      role: "Software Engineer · Personal Project",
      features: ["Rebuilds the PDF automatically shortly after you stop typing.", "Sets up its own LaTeX engine (Tectonic), so TeX Live or MiKTeX is not needed.", "Provides syntax highlighting, command completion, and PDF export."],
      impact: "Makes it possible to start writing LaTeX without installing a large TeX distribution.",
      status: "Usable · Open source"
    }
  },
  {
    id: 15,
    kind: "personal",
    title: "Convertbox",
    category: "internal-tools",
    categoryName: "Alat Berkas",
    description: "Layanan konversi file yang di-host sendiri. File diunggah, diubah formatnya, diunduh, lalu terhapus otomatis.",
    role: "Software Engineer (Personal Project)",
    techStack: ["Go", "Redis", "Docker", "LibreOffice", "ffmpeg"],
    features: [
      "Mengonversi data terstruktur, gambar, dokumen, serta audio dan video.",
      "Memisahkan API dan worker lewat antrean, dengan worker tersendiri untuk PDF.",
      "Menjalankan container tanpa akses root dan dengan batas memori serta CPU."
    ],
    impact: "File bisa dikonversi di komputer sendiri, tanpa menitipkannya ke situs konversi.",
    status: "Bisa dipakai · Source code terbuka",
    repositoryUrl: "https://github.com/haritsAchmad/converter-tool-playground",
    primaryTech: "Go + Docker",
    colorClass: "glow-modern",
    badgeColor: "#0EA5E9",
    en: {
      categoryName: "File Tools",
      description: "A self-hosted file conversion service. Upload a file, convert it, download the result, and it is removed automatically.",
      role: "Software Engineer · Personal Project",
      features: ["Converts structured data, images, documents, audio, and video.", "Separates the API from its workers with a queue, including a dedicated PDF worker.", "Runs containers without root access and with memory and CPU limits."],
      impact: "Files can be converted on your own computer instead of being handed to a conversion website.",
      status: "Usable · Open source"
    }
  },
  {
    id: 16,
    kind: "personal",
    title: "Go POS",
    category: "business-systems",
    categoryName: "Sistem Bisnis",
    description: "Aplikasi kasir dan operasional koperasi: penjualan, pembelian, stok, dan piutang.",
    role: "Software Engineer (Personal Project)",
    techStack: ["Go", "PostgreSQL", "Nuxt", "REST API", "JWT"],
    features: [
      "Menjaga stok tetap sesuai saat penjualan dan pembelian lewat transaksi database.",
      "Menyediakan peran admin, kasir, dan viewer dengan hak akses berbeda.",
      "Menyediakan impor dan ekspor Excel, laporan PDF, serta rekap harian dan bulanan."
    ],
    impact: "Menjadi tempat belajar arsitektur backend Go lewat alur bisnis yang nyata.",
    status: "Proyek belajar · Source code terbuka",
    repositoryUrl: "https://github.com/haritsAchmad/go-pos-playground",
    primaryTech: "Go + Nuxt",
    colorClass: "glow-modern",
    badgeColor: "#6366F1",
    en: {
      categoryName: "Business Systems",
      description: "A point-of-sale and operations app for a cooperative: sales, purchases, stock, and receivables.",
      role: "Software Engineer · Personal Project",
      features: ["Keeps stock consistent across sales and purchases with database transactions.", "Provides admin, cashier, and viewer roles with different permissions.", "Offers Excel import and export, PDF reports, and daily and monthly summaries."],
      impact: "A place to learn Go backend architecture through a realistic business workflow.",
      status: "Learning project · Open source"
    }
  },
  {
    id: 17,
    kind: "personal",
    title: "dmj-remote",
    category: "internal-tools",
    categoryName: "Alat Jarak Jauh",
    description: "Remote desktop ringan untuk Windows. Layar laptop bisa dilihat dan dikontrol dari browser ponsel, tanpa memasang aplikasi di ponsel.",
    role: "Software Engineer (Personal Project)",
    techStack: ["Go", "Windows API", "MJPEG", "Tailscale"],
    features: [
      "Berjalan sebagai satu file di laptop, tanpa server perantara buatan sendiri.",
      "Hanya menampilkan layar secara bawaan; kontrol mouse dan keyboard harus diaktifkan dulu.",
      "Bekerja di jaringan lokal atau lewat Tailscale."
    ],
    impact: "Laptop bisa dicek dari ruangan lain cukup dengan browser.",
    status: "Masih dikerjakan · Repository privat",
    primaryTech: "Go",
    colorClass: "glow-modern",
    badgeColor: "#0EA5E9",
    en: {
      categoryName: "Remote Tools",
      description: "A lightweight remote desktop for Windows. View and control a laptop from a phone's browser, with no app to install on the phone.",
      role: "Software Engineer · Personal Project",
      features: ["Runs as a single file on the laptop, without a relay server of its own.", "Shows the screen only by default; mouse and keyboard control must be turned on first.", "Works on a local network or through Tailscale."],
      impact: "Makes it easy to check on a laptop from another room with just a browser.",
      status: "Work in progress · Private repository"
    }
  },
  {
    id: 18,
    kind: "personal",
    title: "NaskahTranslate",
    category: "ai-experimentation",
    categoryName: "Eksperimen AI",
    description: "Penerjemah PDF yang menjaga tata letak: teksnya diterjemahkan di posisi yang sama, memakai model yang berjalan di laptop sendiri.",
    role: "Software Engineer (Personal Project)",
    techStack: ["Python", "Django", "Ollama", "Local LLM"],
    features: [
      "Menerjemahkan antara bahasa Indonesia, Inggris, dan Jepang.",
      "Mempertahankan gambar, garis, tabel, dan halaman dua kolom.",
      "Menyediakan tinjauan dan penyuntingan per blok, serta ekspor ke Word."
    ],
    impact: "Dokumen bisa diterjemahkan tanpa mengirim isinya ke layanan online.",
    status: "Aktif dikembangkan · Repository privat",
    primaryTech: "Python + Django",
    colorClass: "glow-ai",
    badgeColor: "#A855F7",
    en: {
      categoryName: "AI Experimentation",
      description: "A PDF translator that keeps the layout: text is translated in place, using a model that runs on your own laptop.",
      role: "Software Engineer · Personal Project",
      features: ["Translates between Indonesian, English, and Japanese.", "Preserves images, lines, tables, and two-column pages.", "Provides block-by-block review and editing, and export to Word."],
      impact: "Documents can be translated without sending their contents to an online service.",
      status: "Actively developed · Private repository"
    }
  },
  {
    id: 19,
    kind: "personal",
    title: "Headset Jadul",
    category: "internal-tools",
    categoryName: "Alat Audio",
    description: "Program kecil yang membuat headset ponsel lama terdengar normal di laptop sekarang.",
    role: "Software Engineer (Personal Project)",
    techStack: ["Go", "Equalizer APO", "PowerShell"],
    features: [
      "Mengatasi perbedaan susunan pin colokan (OMTP dan CTIA) lewat pengaturan suara.",
      "Berganti mode lewat shortcut, menu, atau baris perintah."
    ],
    impact: "Headset lama bisa dipakai lagi untuk mendengarkan. Mikrofonnya tetap butuh adapter.",
    status: "Selesai · Repository privat",
    primaryTech: "Go",
    colorClass: "glow-modern",
    badgeColor: "#0EA5E9",
    en: {
      categoryName: "Audio Tools",
      description: "A small program that makes old phone headsets sound right on a modern laptop.",
      role: "Software Engineer · Personal Project",
      features: ["Works around the different plug wiring (OMTP and CTIA) through audio settings.", "Switches modes from a shortcut, a menu, or the command line."],
      impact: "Old headsets can be used for listening again. The microphone still needs an adapter.",
      status: "Completed · Private repository"
    }
  },
  {
    id: 10,
    kind: "academic",
    title: "Fishee GIS Platform",
    category: "gis-public",
    categoryName: "GIS & Web Publik",
    description: "Aplikasi direktori dan pemetaan interaktif UMKM perikanan serta produk olahan ikan lokal berbasis peta digital.",
    role: "Lead Developer (Academic Project)",
    techStack: ["Native PHP 7.4", "Leaflet.js", "Bootstrap", "jQuery", "MySQL"],
    features: [
      "Mengintegrasikan Leaflet.js dengan marker dinamis berdasarkan koordinat lokasi.",
      "Membangun fitur CRUD produk dan pengelolaan profil mitra.",
      "Mengembangkan pencarian, ulasan, rating, dan penyaringan data pada peta."
    ],
    impact: "Menyajikan informasi UMKM dan produk lokal melalui pengalaman pencarian berbasis peta.",
    status: "Selesai · Proyek akademik",
    primaryTech: "PHP + Leaflet",
    colorClass: "glow-public",
    badgeColor: "#10B981"
    ,en: {
      categoryName: "GIS & Public Web",
      description: "An interactive directory and mapping platform for fisheries SMEs and locally processed fish products.",
      role: "Lead Developer · Academic Project",
      features: ["Integrated Leaflet.js with dynamic markers based on location coordinates.", "Built product CRUD features and partner-profile management.", "Developed search, reviews, ratings, and map-based data filtering."],
      impact: "Presented local SME and product information through a map-based discovery experience.",
      status: "Completed · Academic project"
    }
  }
].sort(
  (left, right) =>
    projectPriority.indexOf(left.title) - projectPriority.indexOf(right.title)
);

// All projects are on their own page; the home page shows the first few.
export const PROJECTS_PAGE = "/projects/";
export const featuredProjects = projects.slice(0, 6);
