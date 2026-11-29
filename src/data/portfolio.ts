export type PageId =
  | "beranda"
  | "daftar-isi"
  | "tentang"
  | "keahlian"
  | "peta-karya"
  | "karya-art-gallery"
  | "karya-ai-agent-hermes"
  | "karya-website-portfolio"
  | "karya-coffee-shop"
  | "kontak";

export type TabId = "beranda" | "tentang" | "karya" | "kontak";

export interface PageMeta {
  id: PageId;
  code: string | null;
  label: string;
  tab: TabId;
}

export interface SkillItem {
  name: string;
  percentage: number;
}

export interface ProjectItem {
  id: PageId;
  slug: string;
  title: string;
  displayTitleLines: [string, string?];
  summary: string;
  role: string;
  tags: string[];
  image: string;
  imageWidth: number;
  imageHeight: number;
  caption: string;
  /** Matches PDF editorial rhythm: page 6 is info-left, pages 7-9 are attachment-left */
  layout: "info-left" | "attachment-left";
}

export const PAGE_ORDER: PageMeta[] = [
  { id: "beranda", code: "/*01", label: "Beranda", tab: "beranda" },
  { id: "daftar-isi", code: "/*02", label: "Daftar Isi", tab: "beranda" },
  { id: "tentang", code: "/*03", label: "Tentang Saya", tab: "tentang" },
  { id: "keahlian", code: "/*04", label: "Keahlian", tab: "tentang" },
  { id: "peta-karya", code: "/*05", label: "Peta Karya", tab: "karya" },
  {
    id: "karya-art-gallery",
    code: null,
    label: "Website Art Gallery",
    tab: "karya",
  },
  {
    id: "karya-ai-agent-hermes",
    code: null,
    label: "AI Agent Hermes",
    tab: "karya",
  },
  {
    id: "karya-website-portfolio",
    code: null,
    label: "Website Portfolio",
    tab: "karya",
  },
  {
    id: "karya-coffee-shop",
    code: null,
    label: "Aplikasi Mobile Coffee Shop",
    tab: "karya",
  },
  { id: "kontak", code: "/*06", label: "Kontak", tab: "kontak" },
];

export const BINDER_TABS: { id: TabId; label: string; targetPage: PageId }[] = [
  { id: "beranda", label: "Beranda", targetPage: "beranda" },
  { id: "tentang", label: "Tentang", targetPage: "tentang" },
  { id: "karya", label: "Karya", targetPage: "peta-karya" },
  { id: "kontak", label: "Kontak", targetPage: "kontak" },
];

export const TOC_ITEMS: { code: string; title: string; targetPage: PageId }[] =
  [
    { code: "/*03", title: "Tentang Saya", targetPage: "tentang" },
    { code: "/*04", title: "Keahlian", targetPage: "keahlian" },
    { code: "/*05", title: "Peta Karya", targetPage: "peta-karya" },
    { code: "/*06", title: "Kontak", targetPage: "kontak" },
  ];

export const PROFILE = {
  fullName: "Yayang Sahidan",
  shortName: "Sahid",
  location: "Denpasar, Bali",
  roleLine1: "Frontend Developer",
  roleLine2: "& UI Designer",
  portfolioYear: "Portofolio 2026",
  copyright: "Yayang Sahidan · copyright 2026",
  batikNoteHighlight: "Batik",
  batikNoteRest: "Patrakomala, motif bunga batik bandung",
  profileImage: "/images/profile-split.jpg",
  bioPoints: [
    "Mahasiswa Sistem Informasi, ITB STIKOM Bali.",
    "Fokus pada frontend development dan UI design.",
    "Membangun website dan prototipe UI.",
    "Berbasis di Denpasar, Bali.",
  ],
  languagesAndFrameworks: [
    "HTML & CSS",
    "React / Next.js",
    "JavaScript",
    "Three.js",
  ],
  contactStatus: "Terbuka untuk proyek frontend dan UI design.",
  contacts: {
    email: {
      label: "email:",
      display: "yayangsahidan08@gmail.com",
      href: "mailto:yayangsahidan08@gmail.com",
    },
    github: {
      label: "github:",
      display: "github.com/YayangSahidan",
      href: "https://github.com/YayangSahidan",
    },
    linkedin: {
      label: "linkedin:",
      display: "linkedin.com/in/Yayangsahidan",
      href: "https://www.linkedin.com/in/Yayangsahidan",
    },
  },
};

export const SKILLS = {
  frontend: [
    { name: "HTML & CSS", percentage: 90 },
    { name: "JavaScript", percentage: 80 },
    { name: "React/Next.js", percentage: 75 },
    { name: "Three.js", percentage: 65 },
  ] as SkillItem[],
  uiDesign: [
    { name: "Figma", percentage: 80 },
    { name: "Prototyping", percentage: 80 },
    { name: "Canva", percentage: 85 },
  ] as SkillItem[],
  tools: ["Figma", "Canva", "VS Code", "Git & GitHub"],
};

/**
 * Single source of truth for both /*05 Peta Karya and the 4 Project Detail spreads.
 * Order matches the tree in /*05 Peta Karya, while page flipping follows PDF pages 6-9.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "karya-website-portfolio",
    slug: "website-portfolio",
    title: "Website Portfolio",
    displayTitleLines: ["Website Portfolio"],
    summary:
      "Website untuk memperkenalkan diri ke publik. Kemampuan dan capaian tampil rapi dalam satu halaman, sehingga nilai diri bertambah dan lebih mudah dikenal banyak orang.",
    role: "Full Stack",
    tags: ["Next.js"],
    image: "/images/project-portfolio.png",
    imageWidth: 1172,
    imageHeight: 582,
    caption: "Jasa membuat portfolio",
    layout: "attachment-left",
  },
  {
    id: "karya-art-gallery",
    slug: "website-art-gallery",
    title: "Website Art Gallery",
    displayTitleLines: ["Website", "Art Gallery"],
    summary:
      "Website galeri untuk Uswa JMD Art. Pengunjung menyaring karya berdasarkan kategori (Mixed Media, Acrylic) dan langsung menghubungi galeri lewat WhatsApp untuk membeli.",
    role: "Desain & coding",
    tags: ["Multi-page", "Responsive"],
    image: "/images/project-art-gallery.png",
    imageWidth: 1163,
    imageHeight: 585,
    caption: "Halaman galeri Uswa JMD Art dengan filter kategori",
    layout: "info-left",
  },
  {
    id: "karya-ai-agent-hermes",
    slug: "ai-agent-hermes",
    title: "AI Agent Hermes",
    displayTitleLines: ["AI Agent", "Hermes"],
    summary:
      "Proyek AI Agent Hermes untuk membantu otomatisasi tugas, pemrosesan perintah, dan interaksi cerdas secara cepat dalam satu alur kerja yang efisien.",
    role: "AI Integration & Dev",
    tags: ["AI Agent", "Automation"],
    image: "/images/project-ai-agent-hermes.jpg",
    imageWidth: 876,
    imageHeight: 506,
    caption: "Visual proyek AI Agent Hermes",
    layout: "attachment-left",
  },
  {
    id: "karya-coffee-shop",
    slug: "aplikasi-mobile-coffee-shop",
    title: "Aplikasi Mobile Coffee Shop",
    displayTitleLines: ["Aplikasi Mobile", "Coffee Shop"],
    summary:
      "Mempermudah Customer melakukan pemesanan kopi melalui aplikasi mobile yang mana aplikasi ini tersedia pesan antar dan self pick-up tanpa harus antri dan menunggu lama di counter coffee.",
    role: "UI Design",
    tags: ["Figma"],
    image: "/images/project-coffee-shop.png",
    imageWidth: 1920,
    imageHeight: 814,
    caption: "Pemesanan Coffee melalui aplikasi mobile",
    layout: "attachment-left",
  },
];

export const PROJECTS_BY_ID: Record<string, ProjectItem> = Object.fromEntries(
  PROJECTS.map((project) => [project.id, project])
);

/** Sequence of detail spreads matching PDF pages 6, 7, 8, 9 */
export const PROJECT_DETAIL_SEQUENCE: PageId[] = [
  "karya-art-gallery",
  "karya-ai-agent-hermes",
  "karya-website-portfolio",
  "karya-coffee-shop",
];
