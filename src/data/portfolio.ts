import type { Locale } from "@/i18n/routing";

export const PROFILE = {
  fullName: "Muhammad Fariel Zaky Faheza",
  shortName: "Ariel",
  email: "farielzakyy@gmail.com",
  github: "https://github.com/farielzky",
  githubHandle: "github.com/farielzky",
  linkedin: "https://linkedin.com/in/farielzaky",
  linkedinHandle: "linkedin.com/in/farielzaky",
  instagram: "https://instagram.com/farielzky",
  instagramHandle: "@farielzky",
  location: "Sleman, Yogyakarta, Indonesia",
  coordinates: "7.79°S 110.37°E",
  university: 'UPN "Veteran" Yogyakarta',
  degree: "B.Sc. Informatics / Computer Science",
  gpa: "3.69 / 4.00",
  resumePath: "/resume/Fariel-Zaky-Resume.pdf",
  portraitPath: "/images/fariel-portrait.jpg",
} as const;

export const TICKER_SKILLS = [
  "Flutter",
  "Dart",
  "JavaScript",
  "Next.js",
  "Figma",
  "Firebase",
  "Leaflet",
  "C++",
  "Python",
  "Streamlit",
] as const;

export type ProjectCategory = "mobile" | "web" | "ai";

export interface TechnicalDecision {
  title: string;
  explanation: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: Record<Locale, string>;
}

export interface ProjectItem {
  slug: string;
  index: string;
  tier: "flagship" | "supporting";
  category: ProjectCategory;
  year: string;
  title: string;
  repoUrl: string;
  demoUrl?: string;
  figmaUrl?: string;
  stack: string[];
  visualType: "siaga" | "sehatyuk" | "fuzzy" | "segmentation";
  mediaLayout: "browser" | "dual-phone" | "browser-reel" | "notebook";
  mediaBarLabel: string;
  screenshots: ProjectScreenshot[];
  content: Record<
    Locale,
    {
      shortMeta: string;
      tagline: string;
      summary: string;
      role: string;
      team: string;
      categoryLabel: string;
      problem: string;
      myRole: string[];
      process: string[];
      features: { name: string; detail: string }[];
      decisions: TechnicalDecision[];
      outcome: string;
      nextSteps: string[];
    }
  >;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: "siaga",
    index: "01",
    tier: "flagship",
    category: "web",
    year: "2026",
    title: "SIAGA",
    repoUrl: "https://github.com/farielzky/siaga",
    stack: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Leaflet.js",
      "OSRM Routing",
      "Local JSON",
      "Web Audio",
    ],
    visualType: "siaga",
    mediaLayout: "browser",
    mediaBarLabel: "siaga-rantau · diy-jogja",
    screenshots: [
      {
        src: "/images/projects/siaga-main.jpg",
        alt: "SIAGA Rantau web interface showing Yogyakarta Leaflet map, OSRM road route, nearest emergency facility panel, and hold-to-trigger SOS control",
        caption: {
          en: "Live DIY Leaflet map · OSRM road routing · Hold-1.5s SOS & 112 emergency panel",
          id: "Peta Leaflet DIY · Rute jalan OSRM · Tombol Tahan SOS 1,5 detik & pintasan 112",
        },
      },
    ],
    content: {
      en: {
        shortMeta: "Emergency finder · Web · Leaflet.js",
        tagline:
          "GPS emergency facility finder and one-tap SOS built for Yogyakarta (DIY).",
        summary:
          "Emergency assistant for students & residents in Yogyakarta (DIY): locates 24h hospitals, police, and fire stations with OSRM shortest road routes, Google Maps handoff, dark mode, and a hold-1.5s SOS alarm + WhatsApp alert.",
        role: "Main Developer",
        team: "Team of 2 (built majority of app)",
        categoryLabel: "Web · Geospatial",
        problem:
          "In an actual emergency, searching across slow map listings or digging through phone contacts wastes critical seconds. Residents and students in Yogyakarta needed a single, lightweight web tool that immediately surfaces nearby emergency facilities and lets them signal for help in one tap.",
        myRole: [
          "Architected and built the core web application in vanilla HTML, CSS, and JavaScript.",
          "Integrated Leaflet.js with OpenStreetMap tiles and browser geolocation to plot user position and nearby DIY emergency facilities.",
          "Designed and implemented the one-tap SOS workflow: alert confirmation dialog, pre-filled WhatsApp emergency handoff, and loud alarm playback.",
          "Collaborated with a teammate on facility data gathering and testing across mobile browsers.",
        ],
        process: [
          "Curated Yogyakarta (DIY) emergency facility coordinates and contact records into a structured local data.json.",
          "Built an interactive Leaflet.js map layer with custom pins and distance sorting from the user's GPS coordinates.",
          "Designed high-visibility, low-friction SOS controls so a panicked user never hunts for tiny menu items.",
        ],
        features: [
          {
            name: "Nearby DIY Facility Map",
            detail:
              "Interactive Leaflet.js map showing hospitals, emergency clinics, and posts across Yogyakarta.",
          },
          {
            name: "One-Tap SOS Escalation",
            detail:
              "Shows an urgent confirmation popup, triggers a loud audible alarm, and prepares a location-aware WhatsApp SOS message.",
          },
          {
            name: "Offline-Ready Local Data",
            detail:
              "Reads facility coordinates directly from local data.json so lookups stay instant even on unstable cellular networks.",
          },
        ],
        decisions: [
          {
            title: "Why Leaflet.js + OpenStreetMap instead of Google Maps API",
            explanation:
              "Leaflet is lightweight, open source, and avoids paid API billing thresholds or exposed frontend billing keys while delivering smooth pan/zoom on budget mobile browsers.",
          },
          {
            title: "Why local data.json instead of a remote backend",
            explanation:
              "Emergency lookups should not fail when a free-tier database sleeps or signal drops. Bundling DIY facilities as structured JSON makes lookup instantaneous and zero-cost to host statically.",
          },
          {
            title: "Designing the SOS flow for stressed users",
            explanation:
              "Combined visual alert, audible alarm, and one-tap WhatsApp handoff so nearby bystanders hear the alert while trusted contacts receive location context immediately.",
          },
        ],
        outcome:
          "Delivered a fast, zero-dependency geospatial web application (SIAGA Rantau) with live GPS accuracy readout, OSRM road distance & travel time, dark mode, and a hold-to-activate SOS flow.",
        nextSteps: [
          "Add Service Worker caching (PWA) for full offline tile & JSON resilience.",
          "Deploy live with custom domain and expand facility coverage beyond DIY.",
          "Add user-configurable emergency contact numbers stored in localStorage.",
        ],
      },
      id: {
        shortMeta: "Pencari fasilitas darurat · Web · Leaflet.js",
        tagline:
          "Aplikasi web pencarian fasilitas darurat berbasis GPS dan tombol SOS sekali tekan untuk wilayah DIY.",
        summary:
          "Asisten darurat mahasiswa & warga DIY: menemukan RS IGD 24 jam, Polisi, dan Damkar terdekat lengkap dengan rute jalan OSRM, tautan Google Maps, mode gelap, serta tombol tahan SOS 1,5 detik (alarm + WhatsApp).",
        role: "Developer Utama",
        team: "Tim 2 orang (mengerjakan sebagian besar aplikasi)",
        categoryLabel: "Web · Geospasial",
        problem:
          "Saat kondisi darurat terjadi, mencari informasi fasilitas kesehatan lewat pencarian manual membuang waktu berharga. Warga dan mahasiswa di Yogyakarta membutuhkan aplikasi web ringan yang langsung menunjukkan fasilitas terdekat sekaligus memberi cara cepat meminta pertolongan.",
        myRole: [
          "Merancang dan membangun inti aplikasi web menggunakan HTML, CSS, dan JavaScript.",
          "Mengintegrasikan Leaflet.js dengan OpenStreetMap serta geolokasi browser untuk menampilkan lokasi pengguna dan fasilitas darurat di DIY.",
          "Merancang alur tombol SOS sekali tekan: popup peringatan, pesan WhatsApp otomatis, serta bunyi alarm perangkat.",
          "Berkolaborasi dengan rekan tim untuk pengumpulan data fasilitas dan pengujian di browser mobile.",
        ],
        process: [
          "Menyusun koordinat dan informasi fasilitas darurat di DIY ke dalam berkas lokal data.json.",
          "Membangun peta interaktif Leaflet.js lengkap dengan penanda lokasi dan perhitungan jarak terdekat.",
          "Merancang tombol SOS dengan kontras tinggi agar mudah dijangkau pengguna dalam keadaan panik.",
        ],
        features: [
          {
            name: "Peta Fasilitas Darurat DIY",
            detail:
              "Peta Leaflet.js interaktif menampilkan rumah sakit, klinik, dan pos darurat di sekitar Yogyakarta.",
          },
          {
            name: "Alur SOS Sekali Tekan",
            detail:
              "Menampilkan popup peringatan, membunyikan alarm keras, dan menyiapkan pesan WhatsApp darurat berisi lokasi.",
          },
          {
            name: "Data Lokal Cepat & Ringan",
            detail:
              "Memuat data fasilitas dari data.json lokal sehingga pencarian tetap instan walau koneksi tidak stabil.",
          },
        ],
        decisions: [
          {
            title: "Memilih Leaflet.js + OpenStreetMap dibanding Google Maps API",
            explanation:
              "Leaflet ringan, open source, dan tidak membutuhkan kunci API berbayar di sisi frontend, namun tetap responsif di browser ponsel.",
          },
          {
            title: "Menggunakan data.json lokal dibanding backend terpisah",
            explanation:
              "Pencarian darurat tidak boleh gagal karena server tidur atau jaringan lambat. Data JSON lokal menjaga respons instan dan mudah di-deploy statis.",
          },
          {
            title: "Merancang interaksi SOS yang minim hambatan",
            explanation:
              "Menggabungkan sinyal visual, alarm suara, dan tautan WhatsApp agar orang di sekitar mendengar peringatan sementara kontak darurat segera mendapat lokasi.",
          },
        ],
        outcome:
          "Menghasilkan aplikasi web geospasial ringan (SIAGA Rantau) dengan akurasi GPS, estimasi jarak & waktu rute OSRM, mode gelap, dan alur tahan-SOS yang siap pakai.",
        nextSteps: [
          "Menambahkan dukungan PWA (Service Worker) untuk ketahanan offline penuh.",
          "Deploy versi publik dan memperluas cakupan fasilitas di luar DIY.",
          "Menambahkan pengaturan kontak darurat pribadi melalui localStorage.",
        ],
      },
    },
  },
  {
    slug: "sehatyuk",
    index: "02",
    tier: "flagship",
    category: "mobile",
    year: "2026",
    title: "SehatYuk",
    repoUrl: "https://github.com/farielzky/sehatyuk-app",
    stack: [
      "Flutter",
      "Dart",
      "REST API (NewsAPI)",
      "SharedPreferences",
      "flutter_dotenv",
      "Firebase Auth & Firestore",
      "Figma",
    ],
    visualType: "sehatyuk",
    mediaLayout: "dual-phone",
    mediaBarLabel: "sehatyuk · flutter-app",
    screenshots: [
      {
        src: "/images/projects/sehatyuk-splash.jpg",
        alt: "SehatYuk Flutter splash and loading screen with teal heartbeat logo and ECG loading animation",
        caption: {
          en: "Loading / Splash Screen",
          id: "Layar Loading / Splash",
        },
      },
      {
        src: "/images/projects/sehatyuk-home.jpg",
        alt: "SehatYuk Flutter home screen with article search, category chips, continue reading card, and curated health articles",
        caption: {
          en: "Home Screen (my UI)",
          id: "Halaman Beranda (UI saya)",
        },
      },
    ],
    content: {
      en: {
        shortMeta: "Health articles · Flutter · Team lead",
        tagline:
          "Community health article app taken from Figma wireframes to a 3-developer Flutter codebase.",
        summary:
          "A Flutter mobile app offering curated health news with login, category browsing, search, article detail pages, bookmarks, and reading history — initiated and structured by me for parallel Git collaboration.",
        role: "Project Initiator, Base Architecture & UI Lead",
        team: "Team of 3 (community project)",
        categoryLabel: "Mobile · Flutter",
        problem:
          "Health information online is often buried in ad-heavy pages. As a 3-person student community team, we wanted to ship a clean, trustworthy Flutter reading app while practicing a real-world Figma-to-code and Git collaboration workflow.",
        myRole: [
          "Initiated the project and built the entire initial Flutter foundation (project structure, routing shell, shared theming, and base configuration).",
          "Partitioned the codebase into 3 clean modules so all 3 teammates could develop in parallel via Git/GitHub with minimal merge conflicts.",
          "Designed and implemented the Login screen and Home screen UI from Figma frames into responsive Flutter widgets.",
          "Coordinated integration with teammates who owned Firebase Auth/Firestore and secondary flows.",
        ],
        process: [
          "Created Figma UI frames and component styles to keep typography, spacing, and card hierarchy consistent.",
          "Scaffolded the base Flutter repo, configured flutter_dotenv for secret management, and established branch conventions.",
          "Split work across 3 streams: Login & Home UI (mine), Firebase Auth/Firestore integration (teammate), and detail/bookmark/history flows.",
        ],
        features: [
          {
            name: "Clean Login & Onboarding Flow",
            detail:
              "Calm, accessible login screen built in Flutter and wired to the team's Firebase Authentication layer.",
          },
          {
            name: "Categorized Home Feed & Search",
            detail:
              "Category pills, featured health stories, and real-time article search powered by REST JSON parsing (NewsAPI).",
          },
          {
            name: "Bookmarks & Reading History",
            detail:
              "Local persistence via SharedPreferences alongside article detail views so readers can pick up where they left off.",
          },
        ],
        decisions: [
          {
            title: "Building the base first before splitting into 3 tracks",
            explanation:
              "Setting up the folder layout, shared theme tokens, and base navigation upfront prevented conflicting architecture choices and let three developers ship features simultaneously.",
          },
          {
            title: "Keeping API secrets out of Git with flutter_dotenv",
            explanation:
              "Loaded NewsAPI keys from environment files excluded from version control — a small habit that mirrors production security hygiene.",
          },
          {
            title: "Choosing APK + video demo over Flutter Web for NewsAPI",
            explanation:
              "NewsAPI's free tier blocks browser CORS requests outside localhost. Shipping a recorded screen walkthrough and GitHub Release APK gives recruiters reliable proof without broken web requests.",
          },
        ],
        outcome:
          "Successfully shipped a cohesive multi-screen Flutter app across a 3-person team — proving both Figma-to-Flutter craft and practical Git team coordination.",
        nextSteps: [
          "Publish a polished README with screenshots and attach a signed release APK on GitHub Releases.",
          "Add a lightweight serverless proxy so a live Flutter Web preview can safely fetch health articles.",
          "Add offline article caching and pull-to-refresh polish.",
        ],
      },
      id: {
        shortMeta: "Artikel kesehatan · Flutter · Pimpinan tim",
        tagline:
          "Aplikasi artikel kesehatan komunitas dari desain Figma hingga kode Flutter oleh tim beranggotakan 3 orang.",
        summary:
          "Aplikasi mobile Flutter untuk membaca artikel kesehatan lengkap dengan login, kategori, pencarian, halaman detail, bookmark, dan riwayat baca — saya inisiasi dan bangun fondasinya agar tim dapat bekerja paralel.",
        role: "Inisiator Proyek, Arsitektur Dasar & UI Lead",
        team: "Tim 3 orang (proyek komunitas)",
        categoryLabel: "Mobile · Flutter",
        problem:
          "Informasi kesehatan di internet sering kali penuh iklan dan sulit dibaca. Sebagai tim komunitas beranggotakan 3 orang, kami ingin membangun aplikasi baca Flutter yang bersih sekaligus menerapkan alur kerja nyata dari Figma ke Git.",
        myRole: [
          "Menginisiasi proyek serta membangun fondasi awal Flutter (struktur folder, kerangka navigasi, tema bersama, dan konfigurasi dasar).",
          "Membagi proyek menjadi 3 bagian terpisah agar seluruh anggota tim bisa bekerja paralel melalui Git/GitHub dengan konflik minimal.",
          "Merancang dan mengimplementasikan antarmuka layar Login dan Home dari Figma menjadi widget Flutter yang rapi.",
          "Mengintegrasikan modul bersama rekan tim yang mengerjakan Firebase Auth/Firestore dan fitur lanjutan.",
        ],
        process: [
          "Menyusun wireframe dan desain antarmuka di Figma agar tipografi, jarak, dan kartu artikel konsisten.",
          "Menyiapkan repositori Flutter dasar, konfigurasi flutter_dotenv untuk keamanan API key, serta aturan branching.",
          "Membagi pengerjaan ke 3 jalur: UI Login & Home (bagian saya), integrasi Firebase Auth/Firestore (rekan tim), serta detail, bookmark, dan riwayat baca.",
        ],
        features: [
          {
            name: "Halaman Login yang Bersih",
            detail:
              "Antarmuka masuk yang tenang dan mudah digunakan, terhubung dengan lapisan Firebase Authentication tim.",
          },
          {
            name: "Beranda Berkategori & Pencarian",
            detail:
              "Filter kategori, artikel pilihan, dan pencarian cepat berbasis REST API (NewsAPI) dengan parsing JSON.",
          },
          {
            name: "Bookmark & Riwayat Baca",
            detail:
              "Penyimpanan lokal dengan SharedPreferences dan halaman detail artikel agar pembaca mudah melanjutkan bacaan.",
          },
        ],
        decisions: [
          {
            title: "Membangun fondasi lebih dulu sebelum membagi tugas tim",
            explanation:
              "Menetapkan struktur folder, token tema, dan navigasi di awal mencegah perbedaan gaya kode dan memungkinkan tiga developer bekerja bersamaan.",
          },
          {
            title: "Menjaga API key di luar Git menggunakan flutter_dotenv",
            explanation:
              "Kunci NewsAPI dimuat dari berkas environment yang diabaikan Git — praktik standar keamanan di lingkungan produksi.",
          },
          {
            title: "Memilih demo video & APK dibanding Flutter Web untuk NewsAPI",
            explanation:
              "Paket gratis NewsAPI membatasi permintaan browser di luar localhost, sehingga rekaman layar dan rilis APK memberikan demo yang selalu dapat diandalkan.",
          },
        ],
        outcome:
          "Berhasil menyelesaikan aplikasi Flutter multi-halaman bersama tim beranggotakan 3 orang — membuktikan kemampuan UI Figma-ke-Flutter sekaligus koordinasi tim Git.",
        nextSteps: [
          "Melengkapi README repositori dengan tangkapan layar dan melampirkan APK di GitHub Releases.",
          "Menambahkan proxy ringan agar versi Flutter Web dapat menampilkan artikel secara langsung.",
          "Menambahkan cache artikel offline serta animasi pull-to-refresh.",
        ],
      },
    },
  },
  {
    slug: "spk-fuzzy-irigasi",
    index: "03",
    tier: "supporting",
    category: "ai",
    year: "2026",
    title: "SPK Fuzzy Irigasi",
    repoUrl: "https://github.com/farielzky",
    stack: ["Python", "Streamlit", "Fuzzy Mamdani", "Pandas", "Matplotlib"],
    visualType: "fuzzy",
    mediaLayout: "browser-reel",
    mediaBarLabel: "spk-fuzzy-irigasi · streamlit",
    screenshots: [
      {
        src: "/images/projects/fuzzy-inputs.png",
        alt: "SPK Fuzzy Mamdani Streamlit app input sliders for temperature, soil moisture, rainfall, humidity, crop type, soil type, and growth stage",
        caption: {
          en: "01 · Parameter Sliders & Membership Curves",
          id: "01 · Parameter Input & Kurva Keanggotaan",
        },
      },
      {
        src: "/images/projects/fuzzy-output.png",
        alt: "SPK Fuzzy Mamdani Streamlit decision output showing centroid defuzzification value 50.0000, defuzzification table, and water need chart",
        caption: {
          en: "02 · Centroid Defuzzification & Output Chart",
          id: "02 · Tabel Defuzzifikasi & Grafik Output",
        },
      },
    ],
    content: {
      en: {
        shortMeta: "Decision support · Python · Streamlit",
        tagline:
          "Applying Fuzzy Mamdani inference in an interactive irrigation recommendation app.",
        summary:
          "Turns a classic Fuzzy Mamdani algorithm into a usable Streamlit web application complete with calculation history, CSV export, and membership visualization charts.",
        role: "Solo Developer",
        team: "Solo",
        categoryLabel: "AI · Applied Algorithm",
        problem:
          "Academic decision-support algorithms often stay trapped inside terminal scripts. Farmers and students studying fuzzy logic benefit far more when inputs, membership curves, and historical outputs can be inspected interactively.",
        myRole: [
          "Implemented the Mamdani fuzzy inference pipeline (fuzzification, rule evaluation, aggregation, and centroid defuzzification) in Python.",
          "Built a clean multi-page Streamlit interface with interactive sliders, charts, history logging, and one-click CSV export.",
        ],
        process: [
          "Modeled soil moisture, temperature, and crop factors into trapezoidal and triangular membership functions.",
          "Wrapped the Python inference engine in Streamlit with session-backed calculation history and downloadable CSV reports.",
        ],
        features: [
          {
            name: "Interactive Fuzzy Inference",
            detail:
              "Real-time irrigation duration recommendations powered by transparent Mamdani rules.",
          },
          {
            name: "Calculation History & CSV Export",
            detail:
              "Tracks past runs in a dedicated history page and exports structured CSV records for analysis.",
          },
          {
            name: "Visual Membership Charts",
            detail:
              "Plots membership functions and output distribution so non-technical users understand why a recommendation was made.",
          },
        ],
        decisions: [
          {
            title: "Choosing Streamlit for rapid algorithm-to-product delivery",
            explanation:
              "Allowed full focus on inference accuracy, charting, and usable workflows (history + CSV export) without overhead from a separate REST server.",
          },
        ],
        outcome:
          "Demonstrates the ability to bridge theoretical AI algorithms with practical, human-friendly interfaces.",
        nextSteps: [
          "Deploy publicly on Streamlit Community Cloud for instant one-click testing.",
          "Add customizable crop profiles with saved rule presets.",
        ],
      },
      id: {
        shortMeta: "Sistem pendukung keputusan · Python · Streamlit",
        tagline:
          "Menerapkan inferensi Fuzzy Mamdani ke dalam aplikasi rekomendasi irigasi interaktif.",
        summary:
          "Mengubah algoritma Fuzzy Mamdani menjadi aplikasi web Streamlit yang siap pakai, lengkap dengan halaman riwayat perhitungan, ekspor CSV, dan grafik fungsi keanggotaan.",
        role: "Developer Tunggal",
        team: "Mandiri",
        categoryLabel: "AI · Algoritma Terapan",
        problem:
          "Algoritma sistem pendukung keputusan sering hanya berhenti di skrip terminal. Pengguna jauh lebih terbantu jika input, kurva keanggotaan, dan riwayat keputusan bisa dilihat secara interaktif.",
        myRole: [
          "Mengimplementasikan alur inferensi Fuzzy Mamdani (fuzifikasi, evaluasi aturan, agregasi, dan defuzifikasi) menggunakan Python.",
          "Membangun antarmuka Streamlit lengkap dengan grafik visual, riwayat perhitungan, dan ekspor data ke CSV.",
        ],
        process: [
          "Memodelkan variabel lingkungan ke dalam fungsi keanggotaan segitiga dan trapesium.",
          "Membungkus mesin inferensi Python dengan antarmuka Streamlit serta fitur ekspor laporan CSV.",
        ],
        features: [
          {
            name: "Inferensi Fuzzy Interaktif",
            detail:
              "Rekomendasi durasi irigasi secara langsung berdasarkan aturan Mamdani yang transparan.",
          },
          {
            name: "Riwayat & Ekspor CSV",
            detail:
              "Menyimpan riwayat perhitungan pada halaman khusus dan mengekspornya ke format CSV.",
          },
          {
            name: "Grafik Fungsi Keanggotaan",
            detail:
              "Menampilkan visualisasi kurva dan hasil agar pengguna memahami alasan rekomendasi diberikan.",
          },
        ],
        decisions: [
          {
            title: "Memilih Streamlit untuk mengubah algoritma menjadi produk nyata",
            explanation:
              "Memungkinkan fokus penuh pada ketepatan inferensi, grafik visual, dan fitur riwayat/ekspor tanpa kerumitan backend terpisah.",
          },
        ],
        outcome:
          "Membuktikan kemampuan menerjemahkan algoritma AI teoritis menjadi aplikasi yang mudah digunakan.",
        nextSteps: [
          "Deploy ke Streamlit Community Cloud agar bisa dicoba langsung secara publik.",
          "Menambahkan profil tanaman kustom dengan aturan yang dapat disimpan.",
        ],
      },
    },
  },
  {
    slug: "customer-segmentation",
    index: "04",
    tier: "supporting",
    category: "ai",
    year: "2026",
    title: "Customer Segmentation",
    repoUrl: "https://github.com/farielzky",
    stack: [
      "Python",
      "Jupyter",
      "K-Means",
      "RFM Analysis",
      "YAML Config",
      "UCI Online Retail",
    ],
    visualType: "segmentation",
    mediaLayout: "notebook",
    mediaBarLabel: "customer-segmentation · jupyter",
    screenshots: [],
    content: {
      en: {
        shortMeta: "RFM + K-Means · Python",
        tagline:
          "Reproducible e-commerce customer segmentation to guide targeted promotions.",
        summary:
          "Combines Recency-Frequency-Monetary (RFM) engineering with K-Means clustering on the UCI Online Retail dataset, packaged in a clean, config-driven Python repository.",
        role: "Solo Developer",
        team: "Solo",
        categoryLabel: "AI/ML · Data Science",
        problem:
          "Sending identical promotions to every buyer wastes marketing budget. E-commerce teams need clear customer segments — such as Champions, Loyalists, and At-Risk buyers — backed by reproducible analysis.",
        myRole: [
          "Engineered RFM features and cleaned transaction noise from the UCI Online Retail dataset.",
          "Trained and evaluated K-Means clusters with fixed random seeds and externalized hyperparameters in YAML configs.",
          "Structured the repository cleanly (data/, notebooks/, src/, configs/) so experiments reproduce identically.",
        ],
        process: [
          "Audited missing IDs, cancellations, and outlier orders before computing Recency, Frequency, and Monetary metrics.",
          "Selected optimal cluster count via elbow & silhouette diagnostics, then translated each cluster into concrete promo strategies.",
        ],
        features: [
          {
            name: "Business-Framed Segments",
            detail:
              "Maps raw mathematical clusters into actionable buyer personas for retention and upsell campaigns.",
          },
          {
            name: "Config-Driven Reproducibility",
            detail:
              "Separates YAML configuration, modular src/ code, and fixed seeds so results stay consistent across runs.",
          },
        ],
        decisions: [
          {
            title: "Structuring beyond a single messy notebook",
            explanation:
              "Splitting logic into src/, configs/, and notebooks/ with fixed seeds signals engineering discipline rather than one-off classroom scripts.",
          },
        ],
        outcome:
          "Produced clear customer profiles and a clean, reproducible ML repo demonstrating data fluency alongside software engineering habits.",
        nextSteps: [
          "Add visual segment summary charts directly to the GitHub README.",
          "Wrap cluster scoring into a lightweight interactive prediction demo.",
        ],
      },
      id: {
        shortMeta: "RFM + K-Means · Python",
        tagline:
          "Segmentasi pelanggan e-commerce yang dapat direproduksi untuk mendukung strategi promosi.",
        summary:
          "Menggabungkan analisis Recency-Frequency-Monetary (RFM) dan K-Means clustering pada dataset UCI Online Retail dengan struktur repositori Python yang rapi dan berbasis konfigurasi YAML.",
        role: "Developer Tunggal",
        team: "Mandiri",
        categoryLabel: "AI/ML · Sains Data",
        problem:
          "Mengirim promosi yang sama ke semua pembeli tidak efisien. Tim e-commerce membutuhkan pengelompokan pelanggan yang jelas untuk menyusun strategi retensi dan promo yang tepat sasaran.",
        myRole: [
          "Melakukan pembersihan data transaksi serta menyusun fitur RFM dari dataset UCI Online Retail.",
          "Melatih dan mengevaluasi klaster K-Means dengan seed tetap serta parameter terpisah dalam berkas konfigurasi YAML.",
          "Menata struktur repositori (data/, notebooks/, src/, configs/) agar eksperimen dapat direproduksi secara konsisten.",
        ],
        process: [
          "Menyaring transaksi dibatalkan, nilai hilang, dan pencilan sebelum menghitung metrik RFM.",
          "Menentukan jumlah klaster optimal lalu menerjemahkan setiap segmen menjadi rekomendasi promosi bisnis.",
        ],
        features: [
          {
            name: "Segmen Berorientasi Bisnis",
            detail:
              "Menerjemahkan hasil klaster menjadi persona pelanggan untuk kampanye retensi dan promosi.",
          },
          {
            name: "Reproduksibilitas Berbasis Config",
            detail:
              "Memisahkan konfigurasi YAML, kode modular di src/, dan seed tetap agar hasil konsisten.",
          },
        ],
        decisions: [
          {
            title: "Menata proyek melampaui satu file notebook",
            explanation:
              "Memisahkan src/, configs/, dan notebooks/ dengan seed tetap menunjukkan kebiasaan rekayasa perangkat lunak yang rapi.",
          },
        ],
        outcome:
          "Menghasilkan profil segmen pelanggan yang jelas serta repositori ML yang rapi dan mudah ditinjau.",
        nextSteps: [
          "Menambahkan grafik ringkasan segmen langsung pada README GitHub.",
          "Membungkus model menjadi demo klasifikasi pelanggan interaktif.",
        ],
      },
    },
  },
];

export type ExperienceType = "work" | "org" | "education" | "activities";

export interface ExperienceItem {
  id: string;
  type: ExperienceType;
  period: string;
  org: string;
  content: Record<
    Locale,
    {
      role: string;
      highlight?: string;
      bullets: string[];
    }
  >;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "lab-assistant",
    type: "work",
    period: "Aug 2025 — Present",
    org: 'Dept. of Informatics Laboratory, UPN "Veteran" Yogyakarta',
    content: {
      en: {
        role: "Laboratory Assistant",
        highlight: "Algorithms, Data Structures & Networks",
        bullets: [
          "Facilitated lab sessions and mentored undergraduate students from CS theory to working implementations.",
          "Taught Advanced Algorithmic Programming in C++, guiding students through graph algorithms and logic from scratch.",
          "Assisted in Data Structures (memory efficiency, linked lists, trees) and Computer Networks coursework.",
        ],
      },
      id: {
        role: "Asisten Laboratorium",
        highlight: "Algoritma, Struktur Data & Jaringan",
        bullets: [
          "Memfasilitasi praktikum dan membimbing mahasiswa menerjemahkan teori ilmu komputer menjadi kode nyata.",
          "Mengajar Pemrograman Algoritma Lanjut menggunakan C++, termasuk algoritma graf dan logika pemrograman dari dasar.",
          "Mendampingi praktikum Struktur Data (efisiensi memori, linked list, tree) dan Jaringan Komputer.",
        ],
      },
    },
  },
  {
    id: "himatif",
    type: "org",
    period: "Apr 2026 — Present",
    org: "Himpunan Mahasiswa Prodi Teknik Informatika (HIMATIF)",
    content: {
      en: {
        role: "Academic Research Staff",
        highlight: "Head of Committee, AMD Tech Gen x UPNVY",
        bullets: [
          "Served as Head of Committee for campus-wide technology seminar AMD Tech Gen x UPNVY, partnering directly with corporate sponsor AMD Indonesia.",
          "Coordinated university delegations for national-level competitions (GEMASTIK 2026) with faculty advisors and student affairs.",
        ],
      },
      id: {
        role: "Staf Riset Akademik",
        highlight: "Ketua Panitia, AMD Tech Gen x UPNVY",
        bullets: [
          "Menjabat sebagai Ketua Panitia seminar teknologi tingkat kampus AMD Tech Gen x UPNVY bermitra langsung dengan AMD Indonesia.",
          "Mengoordinasikan delegasi universitas untuk kompetisi nasional GEMASTIK 2026 bersama dosen pembimbing dan kemahasiswaan.",
        ],
      },
    },
  },
  {
    id: "itc-upnvy",
    type: "org",
    period: "May 2026 — Present",
    org: "Information Technology Club UPNVY",
    content: {
      en: {
        role: "Mobile Development Division Member",
        highlight: "Flutter & Git Collaboration",
        bullets: [
          "Engaged across the mobile development lifecycle from planning and UI design to Flutter implementation.",
          "Collaborated on team projects using Git/GitHub workflows for clean code integration.",
        ],
      },
      id: {
        role: "Anggota Divisi Mobile Development",
        highlight: "Flutter & Kolaborasi Git",
        bullets: [
          "Terlibat aktif dalam siklus pengembangan aplikasi mobile mulai dari perencanaan, desain UI, hingga implementasi Flutter.",
          "Berkolaborasi dalam proyek tim menggunakan Git/GitHub untuk integrasi kode yang terstruktur.",
        ],
      },
    },
  },
  {
    id: "pkkbn-mentor",
    type: "org",
    period: "Aug 2025 — Jan 2026",
    org: "PKKBN Informatics Orientation 2025",
    content: {
      en: {
        role: "Student Mentor",
        bullets: [
          "Led and supported incoming freshman groups through university onboarding with an empathetic, approachable style.",
        ],
      },
      id: {
        role: "Mentor Mahasiswa",
        bullets: [
          "Membimbing dan mendampingi kelompok mahasiswa baru dalam masa orientasi serta adaptasi kehidupan kampus.",
        ],
      },
    },
  },
  {
    id: "upnvy-bsc",
    type: "education",
    period: "Aug 2024 — Present",
    org: 'UPN "Veteran" Yogyakarta',
    content: {
      en: {
        role: "B.Sc. in Informatics / Computer Science",
        highlight: "GPA 3.69 / 4.00",
        bullets: [
          "Focus areas: Mobile Application Development, Frontend & UI Engineering, Artificial Intelligence, and Machine Learning.",
        ],
      },
      id: {
        role: "S1 Informatika / Ilmu Komputer",
        highlight: "IPK 3.69 / 4.00",
        bullets: [
          "Fokus studi: Pengembangan Aplikasi Mobile, Frontend & UI Engineering, Kecerdasan Buatan, dan Machine Learning.",
        ],
      },
    },
  },
  {
    id: "campus-events",
    type: "activities",
    period: "Aug 2024 — May 2025",
    org: "Informatics Student Committees",
    content: {
      en: {
        role: "Event Operations, PR & Logistics",
        highlight: "Thanks Party · Gathering · Pekanbaru Cup",
        bullets: [
          "Thanks Party Informatics 2024 — Public Relations / Liaison Officer coordinating participant technical inquiries.",
          "Gathering Informatics 2024 — Event Operations Staff designing event concepts and run-of-show schedules.",
          "Pekanbaru Cup 2024 — Logistics & Equipment Staff managing end-to-end event procurement.",
        ],
      },
      id: {
        role: "Operasional Acara, Humas & Logistik",
        highlight: "Thanks Party · Gathering · Pekanbaru Cup",
        bullets: [
          "Thanks Party Informatics 2024 — Staf Humas / Liaison Officer menangani koordinasi teknis peserta.",
          "Gathering Informatics 2024 — Staf Operasional Acara merancang konsep dan susunan acara.",
          "Pekanbaru Cup 2024 — Staf Logistik & Perlengkapan mengelola inventaris dan kebutuhan kompetisi.",
        ],
      },
    },
  },
];

export interface CertificationItem {
  id: string;
  shortLabel: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  verifyUrl: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "ibm-ai-agent",
    shortLabel: "IBM AI Agent",
    title: "Build an AI Agent",
    issuer: "IBM SkillsBuild · Credly",
    date: "Oct 2026",
    credentialId: "YqfihOAh",
    verifyUrl: "https://www.credly.com/go/YqfihOAh",
  },
  {
    id: "dicoding-mobile",
    shortLabel: "Mobile Dev",
    title: "Belajar Dasar Pengembangan Aplikasi Mobile",
    issuer: "Dicoding Indonesia",
    date: "Jul 2026",
    credentialId: "JMZVORWLQXN9",
    verifyUrl: "https://www.dicoding.com/certificates/JMZVORWLQXN9",
  },
  {
    id: "dicoding-dart",
    shortLabel: "Dart",
    title: "Memulai Pemrograman dengan Dart",
    issuer: "Dicoding Indonesia",
    date: "Feb 2026",
    credentialId: "RVZK09OOOZD5",
    verifyUrl: "https://www.dicoding.com/certificates/RVZK09OOOZD5",
  },
];

export interface SkillGroup {
  id: string;
  icon: "smartphone" | "globe" | "cpu" | "sparkles" | "pen-tool";
  label: Record<Locale, string>;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "mobile",
    icon: "smartphone",
    label: { en: "Mobile", id: "Mobile" },
    items: [
      "Flutter",
      "Dart",
      "SharedPreferences",
      "Firebase Auth & Firestore",
      "REST APIs",
    ],
  },
  {
    id: "web",
    icon: "globe",
    label: { en: "Web & Frontend", id: "Web & Frontend" },
    items: [
      "HTML5 & CSS3",
      "JavaScript",
      "Leaflet.js",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
  {
    id: "cs",
    icon: "cpu",
    label: { en: "Languages & CS", id: "Bahasa & Ilmu Komputer" },
    items: [
      "C++",
      "Graph Algorithms",
      "Data Structures",
      "Computer Networks",
      "Python",
    ],
  },
  {
    id: "ai",
    icon: "sparkles",
    label: { en: "AI & Data", id: "AI & Data" },
    items: ["Fuzzy Mamdani", "K-Means / RFM", "Streamlit", "Jupyter"],
  },
  {
    id: "design",
    icon: "pen-tool",
    label: { en: "Design & Leadership", id: "Desain & Kepemimpinan" },
    items: [
      "Figma UI/UX",
      "Git & GitHub",
      "Technical Mentoring",
      "Event Leadership",
      "English (Fluent)",
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
