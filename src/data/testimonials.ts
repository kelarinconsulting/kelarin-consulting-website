/**
- NOTE FOR DEPLOYMENT:
- Replace sample client quotes, attribution names, and video preview URLs
- with verified client submissions before public launch.
 */
export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  projectTag: string;
  quoteEn: string;
  quoteId: string;
  outcome: string;
}

export interface VideoTestimonial {
  id: string;
  title: string;
  speaker: string;
  company: string;
  duration: string;
  highlight: string;
  accent: "cyan" | "coral";
}

export const WRITTEN_TESTIMONIALS: TestimonialItem[] = [
  // {
  //   id: "t1",
  //   name: "Drs. Hendra Kusuma, M.Pd.",
  //   role: "Kepala Sekolah",
  //   company: "SMK Mitra Nusantara Bekasi",
  //   rating: 5,
  //   projectTag: "SIPRESI — School ERP",
  //   quoteEn:
  //     "With SIPRESI, attendance, academic recaps, and administrative reporting no longer pile up in scattered spreadsheets. Leadership decisions are much faster.",
  //   quoteId:
  //     "Dengan SIPRESI, presensi, rekap akademik, dan pelaporan administrasi tidak lagi menumpuk di spreadsheet terpisah. Pengambilan keputusan pimpinan jadi jauh lebih cepat.",
  //   outcome: "60% faster monthly reporting",
  // },
  // {
  //   id: "t2",
  //   name: "Ir. Wahyu Setiawan, S.Kom.",
  //   role: "Kepala Jurusan Rekayasa Perangkat Lunak",
  //   company: "SMK Karya Mandiri",
  //   rating: 5,
  //   projectTag: "SIPALA — Equipment Borrowing",
  //   quoteEn:
  //     "SIPALA brought real accountability to our lab inventory. Every borrowed device, return schedule, and damage log is now tracked with clear audit trails.",
  //   quoteId:
  //     "SIPALA menghadirkan akuntabilitas nyata untuk inventaris laboratorium kami. Setiap unit yang dipinjam, jadwal kembali, dan catatan kondisi kini terlacak rapi.",
  //   outcome: "Zero missing lab assets",
  // },
  // {
  //   id: "t3",
  //   name: "Hj. Ratna Dewi, S.Pd., M.M.",
  //   role: "Kepala Sekolah",
  //   company: "SMA Harapan Jaya Mandiri",
  //   rating: 5,
  //   projectTag: "ERP & Parent Portal",
  //   quoteEn:
  //     "The team translated our school's daily workflows into a clean interface that teachers and staff adopted without lengthy retraining.",
  //   quoteId:
  //     "Tim Kelarin menerjemahkan alur kerja harian sekolah ke antarmuka yang rapi sehingga guru dan staf bisa beradaptasi tanpa pelatihan bertele-tele.",
  //   outcome: "100% staff onboarding in 1 week",
  // },
  // {
  //   id: "t4",
  //   name: "Agus Priyono, S.T.",
  //   role: "Kepala Jurusan Teknik Komputer & Jaringan",
  //   company: "SMK Bhakti Pratama",
  //   rating: 5,
  //   projectTag: "Asset & API Integration",
  //   quoteEn:
  //     "Their backend architecture handles peak semester checkouts smoothly, and the API documentation made handoff to our internal IT unit straightforward.",
  //   quoteId:
  //     "Arsitektur backend mereka tetap stabil saat puncak peminjaman semester, dan dokumentasi API-nya memudahkan serah terima ke tim TI internal kami.",
  //   outcome: "99.9% uptime during exams",
  // },
  // {
  //   id: "t5",
  //   name: "Nadia Pratama",
  //   role: "Operations Lead",
  //   company: "Mahligai Wedding Organizer",
  //   rating: 5,
  //   projectTag: "Digital Catalog",
  //   quoteEn:
  //     "Instead of resending heavy PDF brochures all day, couples now review packages cleanly on mobile and arrive in WhatsApp knowing what they want.",
  //   quoteId:
  //     "Daripada mengirim ulang brosur PDF berat setiap hari, calon pengantin kini melihat paket dengan rapi di HP dan menghubungi WhatsApp dengan pilihan yang jelas.",
  //   outcome: "3x clearer inbound inquiries",
  // },
  // {
  //   id: "t6",
  //   name: "Raka Santoso",
  //   role: "Co-Owner",
  //   company: "Kopi Teras Rukun",
  //   rating: 4.9,
  //   projectTag: "Company & Menu Web",
  //   quoteEn:
  //     "Communication was straightforward and fast. Our menu, hours, and directions finally live in one crisp site that fits our coffee shop atmosphere.",
  //   quoteId:
  //     "Komunikasinya jelas dan cepat. Menu, jam buka, dan alamat kami akhirnya berkumpul di satu situs yang pas dengan suasana kedai kopi.",
  //   outcome: "1.2s load on mobile",
  // },
];

export const VIDEO_TESTIMONIALS: VideoTestimonial[] = [
  // {
  //   id: "v1",
  //   title: "Rolling Out SIPRESI Across School Departments",
  //   speaker: "Drs. Hendra Kusuma, M.Pd.",
  //   company: "SMK Mitra Nusantara Bekasi",
  //   duration: "1:42",
  //   highlight:
  //     "How centralized reporting cut end-of-semester admin bottlenecks.",
  //   accent: "coral",
  // },
  // {
  //   id: "v2",
  //   title: "Lab Inventory Control with SIPALA",
  //   speaker: "Ir. Wahyu Setiawan, S.Kom.",
  //   company: "Kepala Jurusan RPL",
  //   duration: "2:18",
  //   highlight: "40+ REST endpoints powering real-time borrowing logs.",
  //   accent: "cyan",
  // },
  // {
  //   id: "v3",
  //   title: "From Scattered PDFs to a Fast Mobile Catalog",
  //   speaker: "Nadia Pratama",
  //   company: "Mahligai WO",
  //   duration: "1:55",
  //   highlight: "Cleaner tier comparisons and faster WhatsApp conversions.",
  //   accent: "cyan",
  // },
];

export const CLIENT_LOGOS = [
  "SIPRESI",
  "SIPALA",
  "MAHLIGAI WO",
  "KOPI TERAS RUKUN",
  "LAPORRUTA",
  "ONLINE JUDGE LITE",
  "SUNGCLIP",
];
