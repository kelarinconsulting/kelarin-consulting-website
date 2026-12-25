import React, { useEffect, useMemo, useState } from "react";
import { Virtuoso } from "react-virtuoso";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { COMPANY } from "@/data/company";
import { FAQ_ITEMS, type FaqItem } from "@/data/faq";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

const FAQ_CATS = [
  "All",
  "General",
  "Pricing",
  "Process",
  "Technical",
  "Student",
] as const;

type FaqCategoryFilter = (typeof FAQ_CATS)[number];

const CATEGORY_LABELS: Record<FaqCategoryFilter, { en: string; id: string }> = {
  All: { en: "All", id: "Semua" },
  General: { en: "General", id: "Umum" },
  Pricing: { en: "Pricing", id: "Harga" },
  Process: { en: "Process", id: "Proses" },
  Technical: { en: "Technical", id: "Teknis" },
  Student: { en: "Student", id: "Mahasiswa" },
};

const isCoralCategory = (category: FaqItem["category"]) =>
  category === "Pricing";

export const FaqPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<FaqCategoryFilter>("All");
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0]?.id ?? "");

  // Sync FAQPage structured data (JSON-LD) for SEO readiness
  useEffect(() => {
    const scriptId = "kelarin-faq-jsonld";
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const script = document.createElement("script");
    script.id = scriptId;
    script.type = "application/ld+json";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: lang === "id" ? item.questionId : item.questionEn,
        acceptedAnswer: {
          "@type": "Answer",
          text: lang === "id" ? item.answerId : item.answerEn,
        },
      })),
    });

    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, [lang]);

  const categoryCounts = useMemo(() => {
    const counts: Record<FaqCategoryFilter, number> = {
      All: FAQ_ITEMS.length,
      General: 0,
      Pricing: 0,
      Process: 0,
      Technical: 0,
      Student: 0,
    };
    for (const item of FAQ_ITEMS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const catOk = category === "All" || item.category === category;
      const qOk =
        !q ||
        item.questionEn.toLowerCase().includes(q) ||
        item.questionId.toLowerCase().includes(q) ||
        item.answerEn.toLowerCase().includes(q) ||
        item.answerId.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [query, category]);

  const isFiltered = query.trim().length > 0 || category !== "All";

  const resetFilters = () => {
    setQuery("");
    setCategory("All");
  };

  const handleCategoryChange = (next: FaqCategoryFilter) => {
    setCategory(next);
    setOpenId("");
  };

  const waMessage =
    lang === "id"
      ? category !== "All"
        ? `Halo Kelarin Consulting, saya ingin bertanya seputar ${CATEGORY_LABELS[category].id}.`
        : "Halo Kelarin Consulting, saya punya pertanyaan sebelum mulai proyek."
      : category !== "All"
        ? `Hi Kelarin Consulting, I have a question regarding ${CATEGORY_LABELS[category].en}.`
        : "Hi Kelarin Consulting, I have a quick question before starting a project.";

  return (
    <div className="min-h-screen bg-[#14181F] pb-24 text-[#F1F3F5]">
      <PageHeader
        eyebrow=""
        title={t(
          "Answers before you reach out.",
          "Jawaban cepat sebelum menghubungi kami.",
        )}
        subtitle={t(
          "Clear answers on pricing tiers, hosting add-ons, revisions, ownership, tech stack, and student workflows, structured for quick browsing and SEO readiness.",
          "Penjelasan transparan seputar harga paket, hosting, revisi, kepemilikan source code, teknologi, hingga layanan mahasiswa.",
        )}
        meta={
          <div className="flex flex-col gap-1 font-mono text-[11px] text-[#8E98A8] tabular-nums lg:items-end">
            <span className="text-[#CFCFCF]">
              {FAQ_ITEMS.length} {t("Entries", "Pertanyaan")}
            </span>
            <a
              href={buildWhatsAppUrl(waMessage)}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1 text-[#4ED5F0] transition hover:underline"
            >
              <span>WhatsApp {COMPANY.whatsappDisplay}</span>
              <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        }
      >
        <div className="max-w-md">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape" && query) setQuery("");
            }}
            placeholder={t("Search questions...", "Cari pertanyaan...")}
            aria-label={t("Search FAQ questions", "Cari pertanyaan FAQ")}
            startIcon={<Search className="h-4 w-4" />}
            endIcon={
              query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={t("Clear search", "Hapus pencarian")}
                  className="rounded-full p-1 text-[#7D8798] transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : undefined
            }
          />
        </div>

        {/* Mobile/Tablet horizontal category pills */}
        <div
          role="tablist"
          aria-label={t("Filter FAQ by topic", "Filter kategori FAQ")}
          className="mt-4 flex flex-wrap items-center gap-2 lg:hidden"
        >
          {FAQ_CATS.map((cat) => {
            const active = category === cat;
            const count = categoryCounts[cat];
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(cat)}
                className={cn(
                  "relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ED5F0]",
                  active
                    ? "text-[#14181F]"
                    : count === 0
                      ? "border border-white/[0.08] text-[#6D7787] hover:border-white/20 hover:text-[#9BA4B5]"
                      : "border border-white/12 text-[#A8B1C0] hover:border-[#4ED5F0]/45 hover:text-[#F1F3F5]",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="faq-cat-mobile"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 34 }
                    }
                    className="absolute inset-0 z-0 rounded-full bg-[#4ED5F0]"
                  />
                )}
                <span className="relative z-10">
                  {t(CATEGORY_LABELS[cat].en, CATEGORY_LABELS[cat].id)}
                </span>
                <span
                  className={cn(
                    "relative z-10 font-mono text-[10px] tabular-nums",
                    active ? "text-[#14181F]/70" : "text-[#7D8798]",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </PageHeader>

      {/* Main Sticky Editorial Split */}
      <section className="pt-14 sm:pt-16">
        <div className="container mx-auto max-w-6xl px-5">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Sticky Left Rail: Topic Index (Desktop) */}
            <aside className="hidden lg:sticky lg:top-28 lg:col-span-3 lg:block">
              <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7D8798]">
                {t("Topics", "Kategori")}
              </p>

              <div
                role="tablist"
                aria-orientation="vertical"
                aria-label={t("Filter FAQ by topic", "Filter kategori FAQ")}
                className="border-l border-white/10"
              >
                {FAQ_CATS.map((cat) => {
                  const active = category === cat;
                  const count = categoryCounts[cat];
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleCategoryChange(cat)}
                      className={cn(
                        "relative -ml-px flex w-full items-center justify-between gap-2 py-2.5 pl-4 pr-2 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ED5F0]",
                        active
                          ? "font-semibold text-[#F1F3F5]"
                          : count === 0
                            ? "text-[#6D7787] hover:text-[#9BA4B5]"
                            : "text-[#9BA4B5] hover:text-[#F1F3F5]",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="faq-cat-desktop"
                          transition={
                            prefersReduced
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 420, damping: 34 }
                          }
                          className="absolute inset-y-1.5 left-0 w-[2px] rounded-full bg-[#4ED5F0]"
                        />
                      )}
                      <span>
                        {t(CATEGORY_LABELS[cat].en, CATEGORY_LABELS[cat].id)}
                      </span>
                      <span
                        className={cn(
                          "font-mono text-[11px] tabular-nums",
                          active ? "text-[#4ED5F0]" : "text-[#7D8798]",
                        )}
                      >
                        {String(count).padStart(2, "0")}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-10 border-t border-white/10 pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7D8798]">
                  {t("Direct Help", "Bantuan Langsung")}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#9BA4B5]">
                  {t(
                    "Need a quick clarification on timeline, add-ons, or stack?",
                    "Perlu kejelasan soal estimasi waktu, add-on, atau teknologi?",
                  )}
                </p>
                <a
                  href={buildWhatsAppUrl(waMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4ED5F0] transition hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>{t("Chat on WhatsApp", "Chat WhatsApp")}</span>
                </a>
              </div>
            </aside>

            {/* Right Main Column: Open Hairline Accordion List */}
            <div className="lg:col-span-9">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-3 pb-4">
                <p className="font-mono text-xs text-[#8E98A8] tabular-nums">
                  {String(filtered.length).padStart(2, "0")}{" "}
                  {filtered.length === 1
                    ? t("question", "pertanyaan")
                    : t("questions", "pertanyaan")}
                  {category !== "All" && (
                    <span className="text-[#6D7787]">
                      {" "}
                      //{" "}
                      {t(
                        CATEGORY_LABELS[category].en,
                        CATEGORY_LABELS[category].id,
                      )}
                    </span>
                  )}
                </p>

                {isFiltered && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EF8263] transition hover:text-[#F3967C]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {t("Reset filters", "Reset filter")}
                  </button>
                )}
              </div>

              {filtered.length === 0 ? (
                <div className="border-y border-white/10 py-14 text-center">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#EF8263]">
                    {t("No Matching Entries", "Belum Ada Jawaban Tercatat")}
                  </p>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#9BA4B5]">
                    {query.trim()
                      ? t(
                          "No FAQ matched your search. Try another keyword or ask us directly.",
                          "Tidak ada FAQ yang cocok dengan kata kunci Anda. Coba istilah lain atau tanyakan langsung.",
                        )
                      : t(
                          "We haven't published entries for this topic yet—message us directly and we'll answer honestly.",
                          "Pertanyaan untuk topik ini belum ditambahkan—silakan tanyakan langsung dan kami bantu jawab.",
                        )}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      shape="pill"
                      onClick={resetFilters}
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      {t("Show all questions", "Lihat semua")}
                    </Button>
                    <Button variant="cyan" size="sm" shape="pill" asChild>
                      <a
                        href={buildWhatsAppUrl(waMessage)}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        {t("Ask via WhatsApp", "Tanya via WhatsApp")}
                      </a>
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="border-t border-white/12">
                  <Virtuoso
                    useWindowScroll
                    data={filtered}
                    computeItemKey={(_index, item) => item.id}
                    itemContent={(index, item) => {
                      const coral = isCoralCategory(item.category);
                      return (
                        <Accordion
                          type="single"
                          collapsible
                          value={openId}
                          onValueChange={setOpenId}
                        >
                          <AccordionItem value={item.id}>
                            <AccordionTrigger
                              index={index + 1}
                              className="py-6 text-base sm:text-lg"
                            >
                              <span className="flex flex-col gap-1.5">
                                <span
                                  className={cn(
                                    "font-mono text-[10px] font-semibold uppercase tracking-[0.16em]",
                                    coral ? "text-[#EF8263]" : "text-[#4ED5F0]",
                                  )}
                                >
                                  {t(
                                    CATEGORY_LABELS[item.category].en,
                                    CATEGORY_LABELS[item.category].id,
                                  )}
                                </span>
                                <span>
                                  {t(item.questionEn, item.questionId)}
                                </span>
                              </span>
                            </AccordionTrigger>
                            <AccordionContent className="pl-7 text-[15px] leading-[1.75] text-[#A8B1C0] sm:pl-9">
                              {t(item.answerEn, item.answerId)}
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      );
                    }}
                  />
                </div>
              )}

              {/* Open Editorial Closing Band (Zero boxed card) */}
              <div className="mt-16 flex flex-col items-start justify-between gap-6 border-y border-white/10 py-10 sm:flex-row sm:items-end">
                <div className="max-w-lg">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4ED5F0]">
                    {t("Still Unsure?", "Masih Bingung?")}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F1F3F5]">
                    {t(
                      "Still have a specific question?",
                      "Masih ada pertanyaan khusus?",
                    )}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#9BA4B5]">
                    {t(
                      "Send us a quick note about your idea, budget, or deadline—we reply with honest scoping.",
                      "Kirim catatan singkat soal kebutuhan, anggaran, atau tenggat—kami bantu jawab secara jujur.",
                    )}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="cyan" size="sm" shape="pill" asChild>
                    <Link to="/contact">
                      {t("Ask Us Directly", "Tanya Langsung")}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm" shape="pill" asChild>
                    <a
                      href={buildWhatsAppUrl(waMessage)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
