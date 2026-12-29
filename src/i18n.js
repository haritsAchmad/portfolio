import { computed, ref } from "vue";
import { readPreference, savePreference } from "./preferences";

const LANGUAGE_KEY = "portfolio_language";
export const LOCALES = [
  { code: "en", name: "English" },
  { code: "id", name: "Bahasa Indonesia" }
];

const locale = ref(readPreference(LANGUAGE_KEY) === "id" ? "id" : "en");

const messages = {
  en: {
    meta: {
      title: "Harits Achmad Fauzan | Software Developer",
      description: "Harits Achmad Fauzan is a software developer who builds and maintains internal web applications, REST APIs, and database workflows with Go, PHP, and PostgreSQL. Open to freelance IT projects."
    },
    projectsMeta: {
      title: "Projects | Harits Achmad Fauzan",
      description: "Office, personal, and academic projects by Harits Achmad Fauzan: internal web applications, document tools, and local AI experiments, each with its stack, role, and current status."
    },
    nav: {
      home: "Home", projects: "Projects", services: "Services", experience: "Experience", certifications: "Certifications", contact: "Contact", cv: "Download CV",
      main: "Main navigation", menuOpen: "Open navigation menu", menuClose: "Close navigation menu", language: "Language", themeLight: "Switch to light theme", themeDark: "Switch to dark theme", skip: "Skip to main content"
    },
    hero: {
      badge: "Open to freelance projects",
      title: "I build office systems for HR, Recruitment, and Inventory",
      intro: "Backend and web development with Go, PHP, Nuxt, Vue and PostgreSQL, from new internal tools to older applications that still need care.",
      job: "Software developer",
      card: { place: "Based in", education: "Education", degree: "Applied Computer Science, IPB University", certified: "Certified", status: "Status", files: "Files" },
      projects: "View My Work",
      services: "Explore IT Services",
      photoAlt: "Photo of Harits Achmad Fauzan",
      cv: "Download CV (PDF)",
      github: "GitHub"
    },
    projects: {
      title: "What I've built so far...",
      subtitle: "Office projects I contributed to as part of my job, and personal projects I build on my own.",
      featured: "A selection of office and personal projects.",
      seeAll: "See all projects",
      back: "Back to home",
      details: "Contributions and outcome",
      contribution: "Key contributions",
      result: "Outcome:",
      repository: "View repository",
      site: "Open the site",
      specs: { title: "Stack & compatibility", stack: "Stack", platform: "Runs on", hardware: "Hardware", needs: "Needs" },
      kind: { professional: "Office project", personal: "Personal project", academic: "Academic project" },
      filters: { all: "All Projects", internal: "Tools", ai: "AI Experiments", business: "Business Systems", legacy: "Legacy Modernization", gis: "GIS & Public Web" }
    },
    services: {
      title: "IT Services",
      subtitle: "Independent IT services that I offer and work on personally: building internal applications, maintaining existing ones, and connecting and reporting data.",
      includes: "What this covers",
      evidence: "Related experience",
      limits: "Good to know",
      evidenceHint: "Opens the project card on this page",
      honesty: "I offer these services directly and work on each project independently, on terms we agree on. I do not have a team or a company; if a project needs other specialists, any collaboration is discussed and agreed with you first. The services build on my professional roles and personal projects, not on previous freelance contracts. Professional projects are confidential: I can describe my role, but I do not share their source code, screenshots, or data.",
      ctaTitle: "Have a project in mind?",
      ctaText: "Describe what you need, and I will reply with questions or a proposed scope."
    },
    process: {
      title: "How We Work Together",
      subtitle: "A simple process that keeps scope and progress visible.",
      consultation: "Every project starts with an initial discussion to understand the requirements, technical constraints, and expected outcomes before any commitment is made.",
      note: "Scope, pricing, timelines, and support terms are agreed individually for each project. There are no fixed packages, and support covers only what is agreed: no round-the-clock support or service-level agreement."
    },
    contactOptions: {
      label: "Project inquiry options",
      whatsapp: "Discuss via WhatsApp",
      whatsappHint: "Opens WhatsApp in a new tab with a prefilled message.",
      whatsappMessage: "Hello Harits, I found your portfolio and would like to discuss an IT project. My requirements are: ",
      email: "Contact via Email",
      emailHint: "Opens your email app with a prefilled subject and message.",
      emailSubject: "IT Project Inquiry - Portfolio",
      emailBody: "Hello Harits,\n\nI found your portfolio and would like to discuss an IT project.\n\nWhat I need: \nCurrent situation (existing application, spreadsheets, etc.): \nPreferred timeline: \n\nThank you."
    },
    about: {
      title: "Profile & Experience",
      subtitle: "A summary of my professional experience, education, and technical capabilities in internal systems, APIs, and web development.",
      profile: "Education & Profile",
      bio: "I am a software engineer and backend web developer with professional experience building and maintaining business applications using Go, PHP, Symfony, PostgreSQL, JavaScript, and modern web frameworks. I digitalize business workflows, develop HR information systems, debug production issues, and build maintainable backend solutions.",
      skills: "Core Technical Skills",
      experience: "My work experience, so far...",
      degree: "Bachelor of Applied Computer Science",
      learning: "Learning"
    },
    contact: {
      title: "Contact & Collaboration",
      subtitle: "Open to opportunities and conversations about internal systems, backend APIs, databases, and workflow digitalization.",
      heading: "Let's Connect",
      description: "Reach me by email, phone, or through the professional profiles below.",
      phone: "Phone", location: "Location", place: "Bogor, West Java", profiles: "Profiles",
      formName: "Name", formEmail: "Email", formMessage: "Message",
      namePlaceholder: "Your name", emailPlaceholder: "email@example.com", messagePlaceholder: "Write your message here...",
      send: "Send Message", sending: "Sending...", success: "Message sent!", successDescription: "Thank you. I will reply to your email as soon as possible.",
      errors: {
        required: "Please fill in all fields.",
        tooLong: "Your message exceeds the allowed length.",
        markup: "HTML, scripts, and JavaScript URLs are not allowed.",
        cooldown: "Please wait 30 seconds before sending another message.",
        failed: "Sorry, something went wrong while sending your message. Please try again or email me directly."
      }
    },
    footer: { rights: "All rights reserved.", built: "Crafted with Vue 3 & Vite", links: "Profiles and contact" },
    visits: { title: "Visits", total: "visits so far", now: "viewing right now", last: "last visit", more: "more countries", note: "Countries have been recorded since late December 2026, so they do not add up to the total." },
    privacy: {
      title: "Privacy",
      analytics: "To understand how this site is used, it records page views: the page path, the domain of the site that linked here (not the full address), your browser's primary language, whether you are on a phone or a computer, and your country. The hosting provider estimates the country from your IP address; the IP address is not stored with the record. The footer shows only the total number of visits, the total and latest visit date per country, and how many people are viewing now. A random ID is kept in your browser only for the current visit, so one visit is not counted twice. While the page is open, its record is updated about once a minute with the time, to count how many people are viewing the site now. This analytics uses no permanent visitor ID, no cookies, and no name or email address.",
      form: "Messages sent through the contact form are delivered to my email by Web3Forms.",
      providers: "The site is hosted on Vercel, which also provides Vercel Web Analytics. Page-view records are stored in a Neon database, and fonts are loaded from Google Fonts. These services receive your IP address as part of normal web requests.",
      retention: "Page-view records are not yet deleted automatically."
    }
  },
  id: {
    meta: {
      title: "Harits Achmad Fauzan | Pengembang Perangkat Lunak",
      description: "Harits Achmad Fauzan adalah pengembang perangkat lunak yang membangun dan memelihara aplikasi web internal, REST API, dan alur kerja database dengan Go, PHP, dan PostgreSQL. Terbuka untuk proyek IT freelance."
    },
    projectsMeta: {
      title: "Proyek | Harits Achmad Fauzan",
      description: "Proyek kantor, mandiri, dan akademik Harits Achmad Fauzan: aplikasi web internal, alat dokumen, dan eksperimen AI lokal, lengkap dengan stack, peran, dan status terkininya."
    },
    nav: {
      home: "Beranda", projects: "Proyek", services: "Layanan", experience: "Pengalaman", certifications: "Sertifikasi", contact: "Kontak", cv: "Unduh CV",
      main: "Navigasi utama", menuOpen: "Buka menu navigasi", menuClose: "Tutup menu navigasi", language: "Bahasa", themeLight: "Ganti ke tema terang", themeDark: "Ganti ke tema gelap", skip: "Lewati ke konten utama"
    },
    hero: {
      badge: "Terbuka untuk proyek freelance",
      title: "Saya membangun sistem kantor untuk SDM, Rekrutmen, dan Inventaris",
      intro: "Pengembangan backend dan web dengan Go, PHP, Nuxt, Vue, dan PostgreSQL, dari aplikasi internal baru sampai aplikasi lama yang masih perlu dirawat.",
      job: "Software developer",
      card: { place: "Domisili", education: "Pendidikan", degree: "Sarjana Terapan Ilmu Komputer, IPB University", certified: "Sertifikasi", status: "Status", files: "Berkas" },
      projects: "Lihat Karya Saya", services: "Jelajahi Layanan IT", photoAlt: "Foto Harits Achmad Fauzan", cv: "Unduh CV (PDF)", github: "GitHub"
    },
    projects: {
      title: "Yang sudah saya bangun sejauh ini...",
      subtitle: "Proyek kantor yang saya kerjakan sebagai bagian dari pekerjaan, dan proyek mandiri yang saya buat sendiri.",
      featured: "Beberapa pilihan dari proyek kantor dan proyek mandiri.", seeAll: "Lihat semua proyek", back: "Kembali ke beranda",
      details: "Kontribusi dan hasil",
      contribution: "Kontribusi utama", result: "Hasil:", repository: "Lihat repository", site: "Buka situsnya",
      specs: { title: "Stack & kompatibilitas", stack: "Stack", platform: "Berjalan di", hardware: "Perangkat", needs: "Kebutuhan" },
      kind: { professional: "Proyek kantor", personal: "Proyek mandiri", academic: "Proyek akademik" },
      filters: { all: "Semua Proyek", internal: "Alat", ai: "Eksperimen AI", business: "Sistem Bisnis", legacy: "Modernisasi Legacy", gis: "GIS & Web Publik" }
    },
    services: {
      title: "Layanan IT",
      subtitle: "Layanan IT independen yang saya tawarkan dan kerjakan sendiri: membangun aplikasi internal, memelihara aplikasi yang sudah ada, serta menghubungkan dan melaporkan data.",
      includes: "Cakupan",
      evidence: "Pengalaman terkait",
      limits: "Perlu diketahui",
      evidenceHint: "Membuka kartu proyek di halaman ini",
      honesty: "Saya menawarkan layanan ini secara langsung dan mengerjakan setiap proyek secara independen sesuai kesepakatan. Saya tidak memiliki tim atau perusahaan; bila sebuah proyek membutuhkan keahlian lain, kolaborasi dengan pihak lain dibahas dan disepakati bersama Anda terlebih dahulu. Layanan ini berdasar pada pekerjaan di peran profesional dan proyek pribadi saya, bukan dari kontrak freelance sebelumnya. Proyek profesional bersifat rahasia: saya bisa menjelaskan peran saya, tetapi tidak membagikan source code, tangkapan layar, atau datanya.",
      ctaTitle: "Punya rencana proyek?",
      ctaText: "Ceritakan kebutuhan Anda, dan saya akan membalas dengan pertanyaan atau usulan ruang lingkup."
    },
    process: {
      title: "Cara Kerja Sama",
      subtitle: "Proses sederhana agar ruang lingkup dan progres selalu jelas.",
      consultation: "Setiap proyek dimulai dengan diskusi awal untuk memahami kebutuhan, kendala teknis, dan hasil yang diharapkan sebelum ada komitmen pengerjaan.",
      note: "Ruang lingkup, harga, jadwal, dan ketentuan dukungan disepakati per proyek. Tidak ada paket harga tetap, dan dukungan hanya mencakup yang disepakati: tidak ada dukungan 24 jam atau SLA."
    },
    contactOptions: {
      label: "Pilihan kontak untuk proyek",
      whatsapp: "Diskusi via WhatsApp",
      whatsappHint: "Membuka WhatsApp di tab baru dengan pesan yang sudah terisi.",
      whatsappMessage: "Halo Harits, saya menemukan portofolio Anda dan ingin mendiskusikan proyek IT. Kebutuhan saya adalah: ",
      email: "Hubungi via Email",
      emailHint: "Membuka aplikasi email Anda dengan subjek dan pesan yang sudah terisi.",
      emailSubject: "Diskusi Proyek IT - Portofolio",
      emailBody: "Halo Harits,\n\nSaya menemukan portofolio Anda dan ingin mendiskusikan proyek IT.\n\nKebutuhan saya: \nKondisi saat ini (aplikasi yang sudah ada, spreadsheet, dll.): \nTarget waktu: \n\nTerima kasih."
    },
    about: {
      title: "Profil & Pengalaman",
      subtitle: "Ringkasan pengalaman profesional, pendidikan, dan kemampuan teknis dalam pengembangan sistem internal, API, dan aplikasi web.",
      profile: "Pendidikan & Profil",
      bio: "Saya adalah Software Engineer dan Backend Web Developer dengan pengalaman profesional mengembangkan serta memelihara aplikasi bisnis menggunakan Go, PHP, Symfony, PostgreSQL, JavaScript, dan framework web modern. Saya terbiasa mendigitalisasi alur bisnis, mengembangkan sistem informasi SDM, menangani isu produksi, dan membangun solusi backend yang mudah dipelihara.",
      skills: "Keahlian Teknis Utama", experience: "Perjalanan kerja saya sejauh ini...", degree: "Sarjana Terapan Ilmu Komputer", learning: "sedang dipelajari"
    },
    contact: {
      title: "Kontak & Kolaborasi",
      subtitle: "Terbuka untuk peluang dan diskusi mengenai sistem internal, backend API, database, dan digitalisasi proses kerja.",
      heading: "Mari Terhubung",
      description: "Hubungi saya melalui email, telepon, atau akun profesional berikut.",
      phone: "Telepon", location: "Lokasi", place: "Bogor, Jawa Barat", profiles: "Profil",
      formName: "Nama", formEmail: "Email", formMessage: "Pesan",
      namePlaceholder: "Nama Anda", emailPlaceholder: "email@contoh.com", messagePlaceholder: "Tulis pesan Anda di sini...",
      send: "Kirim Pesan", sending: "Mengirim...", success: "Pesan Terkirim!", successDescription: "Terima kasih. Saya akan membalas email Anda secepatnya.",
      errors: {
        required: "Semua field wajib diisi.",
        tooLong: "Pesan melebihi batas panjang yang diizinkan.",
        markup: "HTML, script, dan URL JavaScript tidak diizinkan.",
        cooldown: "Mohon tunggu 30 detik sebelum mengirim pesan berikutnya.",
        failed: "Oops! Terjadi gangguan saat mengirim pesan. Coba lagi atau kirim email langsung."
      }
    },
    footer: { rights: "Hak cipta dilindungi.", built: "Dibuat dengan Vue 3 & Vite", links: "Profil dan kontak" },
    visits: { title: "Kunjungan", total: "kunjungan sejauh ini", now: "sedang melihat sekarang", last: "terakhir", more: "negara lain", note: "Negara baru dicatat sejak akhir Desember 2026, jadi jumlahnya tidak sama dengan total." },
    privacy: {
      title: "Privasi",
      analytics: "Untuk memahami cara situs ini digunakan, situs mencatat kunjungan halaman: path halaman, domain situs yang menautkan ke sini (bukan alamat lengkapnya), bahasa utama browser Anda, apakah Anda memakai ponsel atau komputer, dan negara Anda. Negara diperkirakan oleh penyedia hosting dari alamat IP Anda; alamat IP-nya tidak disimpan dalam catatan ini. Footer hanya menampilkan total kunjungan, total dan tanggal kunjungan terakhir per negara, dan jumlah yang sedang melihat. Sebuah ID acak disimpan di browser Anda hanya selama kunjungan ini, agar satu kunjungan tidak terhitung dua kali. Selama halaman terbuka, catatannya diperbarui sekitar sekali semenit dengan waktu saat itu, untuk menghitung berapa orang yang sedang melihat situs ini. Analytics ini tidak memakai ID pengunjung permanen, cookie, maupun nama atau alamat email.",
      form: "Pesan yang dikirim lewat formulir kontak diteruskan ke email saya oleh Web3Forms.",
      providers: "Situs ini di-hosting di Vercel, yang juga menyediakan Vercel Web Analytics. Catatan kunjungan disimpan di database Neon, dan font dimuat dari Google Fonts. Layanan-layanan ini menerima alamat IP Anda sebagai bagian dari permintaan web biasa.",
      retention: "Catatan kunjungan belum dihapus otomatis."
    }
  }
};

// Keeps <html lang>, <title>, and the meta description (in index.html and
// projects/index.html, which hold the English values for crawlers) in step with the active
// language. Only existing elements are updated; nothing is added.
const applyDocumentMeta = (value) => {
  const meta = messages[value][document.documentElement.dataset.page === "projects" ? "projectsMeta" : "meta"];
  document.documentElement.lang = value;
  document.title = meta.title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
};

// A remembered language is applied before the app mounts.
if (locale.value !== "en") applyDocumentMeta(locale.value);

export const useI18n = () => {
  const t = (path) => path.split(".").reduce((value, key) => value?.[key], messages[locale.value]) ?? path;
  const setLocale = (value) => {
    const nextLocale = value === "id" ? "id" : "en";
    if (nextLocale === locale.value) return;

    const updateLocale = () => {
      locale.value = nextLocale;
      savePreference(LANGUAGE_KEY, nextLocale);
      applyDocumentMeta(nextLocale);
    };

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion && document.startViewTransition) {
      document.startViewTransition(updateLocale);
      return;
    }

    if (!reduceMotion) {
      document.documentElement.classList.add("language-changing");
      window.setTimeout(() => document.documentElement.classList.remove("language-changing"), 380);
    }
    updateLocale();
  };

  return { locale: computed(() => locale.value), setLocale, t };
};
