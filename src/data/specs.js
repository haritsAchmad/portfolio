// Stack and compatibility per project, keyed by project id. Taken from each
// project's own README; what has not been tested is said so. Office projects
// have no entry because their technical details are not published.
export const specs = {
  9: {
    stack: {
      en: "Go backend, CLI, and web interface; SQLite for sessions; Ollama runs the model",
      id: "Backend, CLI, dan antarmuka web dengan Go; SQLite untuk sesi; model dijalankan Ollama"
    },
    platform: {
      en: "Windows 10/11 64-bit. Linux and macOS are untested. The web interface opens in a browser, including on a phone",
      id: "Windows 10/11 64-bit. Linux dan macOS belum diuji. Antarmuka webnya dibuka di browser, termasuk dari ponsel"
    },
    hardware: {
      en: "At least 8 GB RAM with a small model, 16 GB recommended. A GPU is optional",
      id: "RAM minimal 8 GB dengan model kecil, disarankan 16 GB. GPU tidak wajib"
    },
    needs: {
      en: "Ollama. Chat works offline once the model is downloaded",
      id: "Ollama. Chat berjalan offline setelah modelnya diunduh"
    }
  },
  12: {
    stack: {
      en: "Python and Django with a separate worker; SQLite; pdfminer.six for PDF and defusedxml for DOCX",
      id: "Python dan Django dengan worker terpisah; SQLite; pdfminer.six untuk PDF dan defusedxml untuk DOCX"
    },
    platform: {
      en: "Windows 10/11 64-bit and a modern browser. Linux and macOS are untested",
      id: "Windows 10/11 64-bit dan browser modern. Linux dan macOS belum diuji"
    },
    hardware: { en: "2 cores and 1 GB of free RAM. No GPU needed", id: "2 core dan RAM kosong 1 GB. Tidak perlu GPU" },
    needs: { en: "Python 3.12 or 3.13. Checks run offline", id: "Python 3.12 atau 3.13. Pemeriksaan berjalan offline" }
  },
  13: {
    stack: {
      en: "Plain JavaScript with Vite; pdf-lib writes the PDF and PDF.js displays it. No server processing",
      id: "JavaScript tanpa framework dengan Vite; pdf-lib menulis PDF dan PDF.js menampilkannya. Tanpa pemrosesan di server"
    },
    platform: {
      en: "Laptop or phone browser. Safari and Firefox have not been tested yet",
      id: "Browser di laptop atau ponsel. Safari dan Firefox belum diuji"
    },
    needs: { en: "Nothing to install", id: "Tidak perlu memasang apa pun" }
  },
  14: {
    stack: {
      en: "Go and Wails for the app; JavaScript and CodeMirror 6 for the editor; Tectonic as the LaTeX engine",
      id: "Go dan Wails untuk aplikasinya; JavaScript dan CodeMirror 6 untuk editor; Tectonic sebagai mesin LaTeX"
    },
    platform: { en: "Windows 10/11 64-bit with WebView2", id: "Windows 10/11 64-bit dengan WebView2" },
    hardware: { en: "2 cores, 1 GB of free RAM, and about 200 MB of disk", id: "2 core, RAM kosong 1 GB, dan disk sekitar 200 MB" },
    needs: {
      en: "Internet on first use and for each new TeX package; offline after that",
      id: "Internet saat pertama dipakai dan untuk tiap paket TeX baru; sesudahnya bisa offline"
    }
  },
  15: {
    stack: {
      en: "Go API and workers with a Redis queue; LibreOffice, ffmpeg, ImageMagick, and Tesseract do the conversions",
      id: "API dan worker Go dengan antrean Redis; konversinya memakai LibreOffice, ffmpeg, ImageMagick, dan Tesseract"
    },
    platform: {
      en: "Any 64-bit system that runs Docker. Measured on Windows 11",
      id: "Sistem 64-bit apa pun yang menjalankan Docker. Diukur di Windows 11"
    },
    hardware: { en: "2 cores, 2 GB of free RAM, and about 1.8 GB of disk", id: "2 core, RAM kosong 2 GB, dan disk sekitar 1,8 GB" },
    needs: { en: "Docker with Compose. Conversions run offline", id: "Docker dengan Compose. Konversi berjalan offline" }
  },
  16: {
    stack: {
      en: "Go standard library for the API; PostgreSQL through pgx; Nuxt 3 and Vue 3 frontend; JWT and bcrypt for sign-in",
      id: "Standard library Go untuk API; PostgreSQL lewat pgx; frontend Nuxt 3 dan Vue 3; JWT dan bcrypt untuk login"
    },
    platform: { en: "Opens in a browser", id: "Dibuka di browser" },
    needs: { en: "Go, Node.js, and PostgreSQL", id: "Go, Node.js, dan PostgreSQL" }
  },
  17: {
    stack: {
      en: "Go with the Windows screen-capture API; MJPEG stream; the viewer is a plain browser page",
      id: "Go dengan API tangkapan layar Windows; stream MJPEG; penontonnya cukup halaman browser"
    },
    platform: {
      en: "The shared laptop needs Windows 10/11 64-bit. Viewers can use Chrome, Edge, Firefox, or Safari",
      id: "Laptop yang dibagikan harus Windows 10/11 64-bit. Penonton bisa memakai Chrome, Edge, Firefox, atau Safari"
    },
    hardware: { en: "Dual-core processor and about 100 MB of free RAM", id: "Prosesor dual-core dan RAM kosong sekitar 100 MB" },
    needs: { en: "The same local network, or Tailscale", id: "Jaringan lokal yang sama, atau Tailscale" }
  },
  18: {
    stack: {
      en: "Python and Django; Ollama runs the translation model (qwen3:8b)",
      id: "Python dan Django; model terjemahan (qwen3:8b) dijalankan Ollama"
    },
    platform: {
      en: "Windows 10/11 64-bit with Chrome, Edge, or Firefox. Linux and macOS are untested",
      id: "Windows 10/11 64-bit dengan Chrome, Edge, atau Firefox. Linux dan macOS belum diuji"
    },
    hardware: {
      en: "4 cores, 16 GB RAM, and about 10 GB of disk. A GPU is optional but much faster",
      id: "4 core, RAM 16 GB, dan disk sekitar 10 GB. GPU tidak wajib, tetapi jauh lebih cepat"
    },
    needs: { en: "Python 3.12 and Ollama", id: "Python 3.12 dan Ollama" }
  },
  19: {
    stack: {
      en: "Go program of about 2 MB that switches Equalizer APO settings",
      id: "Program Go sekitar 2 MB yang mengganti pengaturan Equalizer APO"
    },
    platform: { en: "Windows laptops with a combined 3.5 mm headset jack", id: "Laptop Windows dengan colokan headset 3,5 mm gabungan" },
    needs: { en: "Equalizer APO, installed once with administrator rights", id: "Equalizer APO, dipasang sekali dengan izin administrator" }
  }
};
