export interface FaqItem {
  id: string;
  category: "General" | "Pricing" | "Process" | "Technical" | "Student";
  questionEn: string;
  questionId: string;
  answerEn: string;
  answerId: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    category: "General",
    questionEn: "What types of clients does Kelarin Consulting work with?",
    questionId: "Siapa saja klien yang dilayani Kelarin Consulting?",
    answerEn:
      "We partner with SMEs, wedding organizers, cafes, service agencies, startups, community organizations, and university students/researchers across Indonesia.",
    answerId:
      "Kami bekerja sama dengan UMKM, wedding organizer, kafe, agensi jasa, startup, organisasi komunitas, serta mahasiswa dan peneliti di seluruh Indonesia.",
  },
  {
    id: "faq-2",
    category: "Pricing",
    questionEn: "How much does a company profile website cost?",
    questionId: "Berapa biaya pembuatan website company profile?",
    answerEn:
      "Basic landing pages start at Rp850.000–Rp1.400.000, Standard multi-page company profiles at Rp1.300.000–Rp2.000.000, and Pro custom profiles with CMS at Rp2.200.000–Rp3.500.000.",
    answerId:
      "Paket Basic mulai Rp850.000–Rp1.400.000, Standard multi-halaman Rp1.300.000–Rp2.000.000, dan Pro dengan CMS Rp2.200.000–Rp3.500.000.",
  },
  {
    id: "faq-3",
    category: "Pricing",
    questionEn:
      "Are custom domains, payment gateways, or docs available as add-ons?",
    questionId:
      "Apakah domain kustom, payment gateway, atau dokumentasi tersedia sebagai add-on?",
    answerEn:
      "Yes. Optional add-ons include custom .com/.id setup (Rp200.000), Midtrans/Xendit (Rp750.000), RajaOngkir (Rp450.000), WhatsApp Gateway (Rp500.000), AI/document Q&A (Rp1.500.000), and technical PDF docs (Rp250.000 / Rp50.000 for students).",
    answerId:
      "Ya. Add-on opsional meliputi setup domain .com/.id (Rp200.000), Midtrans/Xendit (Rp750.000), RajaOngkir (Rp450.000), WhatsApp Gateway (Rp500.000), AI/document Q&A (Rp1.500.000), serta PDF dokumentasi teknis (Rp250.000 / Rp50.000 mahasiswa).",
  },
  {
    id: "faq-4",
    category: "Pricing",
    questionEn: "How do payments and milestones work?",
    questionId: "Bagaimana sistem pembayaran dan termin proyek?",
    answerEn:
      "Standard projects use a 50% down payment to lock the sprint and begin wireframing, with the remaining 50% paid after staging approval before final production launch and source handoff.",
    answerId:
      "Proyek standar menggunakan DP 50% untuk memulai sprint dan wireframe, lalu pelunasan 50% setelah tahap staging disetujui sebelum rilis penuh dan serah terima kode.",
  },
  {
    id: "faq-5",
    category: "Process",
    questionEn: "How long does it take to launch?",
    questionId: "Berapa lama waktu pengerjaan hingga website rilis?",
    answerEn:
      "Basic landing pages take ~7 days, Standard company profiles ~14 days, Pro catalogs & Starter apps ~21 days, Business apps ~35 days, and Enterprise systems up to ~60 days.",
    answerId:
      "Basic sekitar 7 hari, Standard sekitar 14 hari, Pro & Starter app sekitar 21 hari, Business app sekitar 35 hari, dan Enterprise hingga ~60 hari.",
  },
  {
    id: "faq-6",
    category: "General",
    questionEn: "Can we start with a quick consultation before committing?",
    questionId:
      "Apakah bisa konsultasi singkat terlebih dahulu sebelum memesan?",
    answerEn:
      "Absolutely. Send your idea, reference links, or target deadline via WhatsApp (+62 812-7899-0146) and we will reply with honest scope options.",
    answerId:
      "Tentu saja. Kirim ide, referensi desain, atau target tenggat melalui WhatsApp (+62 812-7899-0146) dan kami akan membalas dengan saran ruang lingkup yang jujur.",
  },
];
