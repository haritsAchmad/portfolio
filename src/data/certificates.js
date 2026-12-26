// Certificates shown on the page. "kind" separates a competence assessment
// from a training that was attended.
export const certificates = [
  {
    key: 'bnsp',
    pdf: '/Sertifikat Kompetensi BNSP Software Engineer Harits Achmad Fauzan.pdf',
    image: { src: '/bnsp-software-engineer-preview.webp', width: 760, height: 1073 },
    en: {
      badge: 'BNSP · Certificate of Competence',
      name: 'Software Engineer',
      issuer: 'Issued by LSP Vokasi IPB on behalf of BNSP.',
      facts: [['Issued', '29 September 2025'], ['Validity', '3 years from issue date']],
      scope: 'Competency areas',
      items: ['Software requirements identification & analysis', 'Requirements documentation & specifications', 'Software structure & user interface design'],
      detail: 'Covers 6 competency units, listed in the original certificate.',
      alt: 'BNSP Software Engineer certificate issued to Harits Achmad Fauzan'
    },
    id: {
      badge: 'BNSP · Sertifikat Kompetensi',
      name: 'Software Engineer',
      subtitle: 'Pengembang Perangkat Lunak',
      issuer: 'Diterbitkan oleh LSP Vokasi IPB atas nama BNSP.',
      facts: [['Diterbitkan', '29 September 2025'], ['Masa berlaku', '3 tahun sejak diterbitkan']],
      scope: 'Bidang kompetensi',
      items: ['Identifikasi & analisis kebutuhan perangkat lunak', 'Dokumentasi & spesifikasi kebutuhan', 'Perancangan struktur perangkat lunak & UI'],
      detail: 'Mencakup 6 unit kompetensi yang tercantum pada sertifikat asli.',
      alt: 'Sertifikat BNSP Software Engineer atas nama Harits Achmad Fauzan'
    }
  },
  {
    key: 'bssn',
    pdf: '/sertifikat-pelatihan-aplikasi-aman-bssn-harits-achmad-fauzan.pdf',
    image: { src: '/bssn-secure-development-preview.webp', width: 1180, height: 834 },
    en: {
      badge: 'BSSN · Training Certificate',
      name: 'Secure System and Application Development',
      subtitle: 'Technical training for IT staff at Universitas Indonesia',
      issuer: 'Held by Universitas Indonesia with the National Cyber and Crypto Agency (BSSN), which issued the certificate.',
      facts: [['Training', '29-30 June 2026'], ['Issued', '6 August 2026'], ['Length', '20 training hours']],
      scope: 'Topics covered',
      items: ['Secure application development', 'Running a DevSecOps cycle with GitLab CI/CD', 'Web application security testing methodology', 'Case study: web security testing scenarios in a university setting'],
      alt: 'BSSN secure application development training certificate issued to Harits Achmad Fauzan'
    },
    id: {
      badge: 'BSSN · Sertifikat Pelatihan',
      name: 'Pengembangan Sistem/Aplikasi yang Aman',
      subtitle: 'Pelatihan teknis bagi pengelola teknologi informasi di Universitas Indonesia',
      issuer: 'Diselenggarakan Universitas Indonesia bersama Badan Siber dan Sandi Negara (BSSN), yang menerbitkan sertifikatnya.',
      facts: [['Pelatihan', '29-30 Juni 2026'], ['Diterbitkan', '6 Agustus 2026'], ['Durasi', '20 jam pelajaran']],
      scope: 'Materi',
      items: ['Pengembangan aplikasi yang aman', 'Menjalankan siklus DevSecOps dengan GitLab CI/CD', 'Metodologi pengujian keamanan aplikasi berbasis web', 'Studi kasus skenario pengujian keamanan aplikasi web di perguruan tinggi'],
      alt: 'Sertifikat pelatihan pengembangan aplikasi yang aman dari BSSN atas nama Harits Achmad Fauzan'
    }
  }
]
