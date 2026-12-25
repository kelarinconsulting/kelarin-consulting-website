import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import NumberFlow from "@number-flow/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  MessageCircle,
  Server,
} from "lucide-react";
import { PixelTransition } from "@/components/effects/PixelTransition";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { LottieBadge } from "@/components/effects/LottieBadge";
import { COMPANY } from "@/data/company";
import { SERVICE_CATEGORIES, WORKFLOW_STEPS } from "@/data/services";
import { FAQ_ITEMS } from "@/data/faq";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const splitTierName = (rawName: string) => {
  const [title, subtitle] = rawName.split(" — ");
  return {
    title: title?.trim() ?? rawName,
    subtitle: subtitle?.trim() ?? null,
  };
};

const SectionEyebrow: React.FC<{
  index: string;
  label: string;
  accent?: "cyan" | "coral";
}> = ({ label }) => (
  <p className="mb-2.5 flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] sm:mb-3">
    <span className="text-[#7D8798]">{label}</span>
  </p>
);

export const ServicesPage: React.FC = () => {
  const { lang, t, heroDark } = useLanguage();
  const prefersReduced = useReducedMotion();

  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    () => SERVICE_CATEGORIES[0]?.id ?? "static",
  );

  const activeCategory = useMemo(
    () =>
      SERVICE_CATEGORIES.find((cat) => cat.id === activeCategoryId) ??
      SERVICE_CATEGORIES[0],
    [activeCategoryId],
  );

  const serviceFaqs = useMemo(
    () =>
      FAQ_ITEMS.filter((f) =>
        ["Pricing", "Process", "Technical"].includes(f.category),
      ).slice(0, 6),
    [],
  );

  const totalTiers = useMemo(
    () => SERVICE_CATEGORIES.reduce((sum, cat) => sum + cat.tiers.length, 0),
    [],
  );

  const reveal = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 },
          transition: { duration: 0.45, delay, ease: EASE_OUT },
        };

  const customWaMessage =
    lang === "id"
      ? "Halo Kelarin Consulting, saya ingin konsultasi ruang lingkup dan estimasi biaya kustom."
      : "Hi Kelarin Consulting, I'd like to discuss a custom project scope and quote.";

  return (
    <div
      className={cn(
        "min-h-screen bg-[#14181F] pb-20 text-[#F1F3F5] sm:pb-24",
        heroDark ? "mode-dark-hero" : "mode-light-hero",
      )}
    >
      {/* HERO */}
      <section
        className={cn(
          "hero-canvas relative flex min-h-[64vh] flex-col justify-between overflow-hidden pt-28 transition-colors duration-300 sm:min-h-[68vh] sm:pt-36 lg:pt-40",
          heroDark
            ? "bg-[#14181F] bg-grid-subtle text-[#F1F3F5]"
            : "bg-[#CFCFCF] bg-grid-light text-[#14181F]",
        )}
      >
        <div className="container relative z-10 mx-auto max-w-6xl flex-1 px-4 pb-10 sm:px-6 sm:pb-16">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              className="lg:col-span-7"
            >
              <h1 className="text-[34px] font-bold leading-[1.05] tracking-tight min-[400px]:text-4xl sm:text-6xl lg:text-[60px]">
                {t(
                  "Clear solutions, honest tiered pricing.",
                  "Solusi jelas, harga transparan.",
                )}
              </h1>
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT }}
              className={cn(
                "border-t pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0",
                heroDark ? "border-white/12" : "border-[#14181F]/15",
              )}
            >
              <p
                className={cn(
                  "hero-sub text-sm leading-relaxed sm:text-base",
                  heroDark ? "text-[#A8B1C0]" : "text-[#2D323A]",
                )}
              >
                {t(
                  "Every package outlines tangible benefits, deliverables, timeline estimates, and workflow steps, plus an optional managed hosting & domain add-on at Rp50.000/month.",
                  "Setiap paket merinci manfaat nyata, cakupan fitur, estimasi waktu, dan alur pengerjaan, ditambah opsi hosting & domain Rp50.000/bulan.",
                )}
              </p>

              <div
                className={cn(
                  "mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 border-t pt-4 font-mono text-[11px] tabular-nums sm:mt-6",
                  heroDark ? "border-white/10" : "border-[#14181F]/12",
                )}
              >
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5",
                    heroDark ? "text-[#4ED5F0]" : "text-[#14181F]",
                  )}
                >
                  <Server className="h-3.5 w-3.5 shrink-0" />
                  {t("Add-on: Rp50k / mo", "Add-on: Rp50rb / bln")}
                </span>

                <span
                  className={cn(
                    heroDark ? "text-[#8E98A8]" : "text-[#14181F]/70",
                  )}
                >
                  {SERVICE_CATEGORIES.length} {t("Tracks", "Kategori")} /{" "}
                  {totalTiers} {t("Packages", "Paket")}
                </span>

                <a
                  href={buildWhatsAppUrl(customWaMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    "group inline-flex items-center gap-1 font-semibold transition hover:underline",
                    heroDark ? "text-[#F1F3F5]" : "text-[#14181F]",
                  )}
                >
                  <span>{t("Custom quote", "Estimasi kustom")}</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="relative z-0 -mt-6 sm:-mt-16 lg:-mt-24">
          <PixelTransition inverted={heroDark} />
        </div>
      </section>

      {/* Editorial Service Tracks & Pricing Matrix */}
      {activeCategory && (
        <section className="py-12 sm:py-16 lg:py-20">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6">
            {/* Horizontal Scrollable Tab Rail on Mobile */}
            <div
              role="tablist"
              aria-label={t("Service categories", "Kategori layanan")}
              className="flex flex-nowrap gap-x-6 overflow-x-auto border-b border-white/12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:gap-x-8 sm:overflow-visible"
            >
              {SERVICE_CATEGORIES.map((cat) => {
                const active = cat.id === activeCategory.id;
                return (
                  <button
                    key={cat.id}
                    id={`service-tab-${cat.id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={`service-panel-${cat.id}`}
                    onClick={() => setActiveCategoryId(cat.id)}
                    className={cn(
                      "relative shrink-0 whitespace-nowrap pb-3.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ED5F0] sm:pb-4 sm:text-[15px]",
                      active
                        ? "text-[#F1F3F5]"
                        : "text-[#8E98A8] hover:text-[#CFCFCF]",
                    )}
                  >
                    <span className="inline-flex items-baseline gap-2">
                      <span>{t(cat.labelEn, cat.labelId)}</span>
                      <span
                        className={cn(
                          "font-mono text-[10px] tabular-nums",
                          active ? "text-[#4ED5F0]" : "text-[#6D7787]",
                        )}
                      >
                        {String(cat.tiers.length).padStart(2, "0")}
                      </span>
                    </span>

                    {active && (
                      <motion.span
                        layoutId="service-category-underline"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 34 }
                        }
                        className="absolute inset-x-0 -bottom-px h-[2px] bg-[#4ED5F0]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                id={`service-panel-${activeCategory.id}`}
                role="tabpanel"
                aria-labelledby={`service-tab-${activeCategory.id}`}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{
                  duration: prefersReduced ? 0 : 0.28,
                  ease: EASE_OUT,
                }}
              >
                <div className="mt-8 flex flex-col justify-between gap-4 sm:mt-10 sm:gap-6 lg:flex-row lg:items-end">
                  <div className="max-w-2xl">
                    <h2 className="text-2xl font-bold tracking-tight text-[#F1F3F5] sm:text-4xl">
                      {t(activeCategory.headlineEn, activeCategory.headlineId)}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#9BA4B5] sm:mt-3 sm:text-base">
                      {t(activeCategory.descEn, activeCategory.descId)}
                    </p>
                  </div>
                  <p className="shrink-0 font-mono text-[11px] uppercase tracking-widest text-[#7D8798]">
                    {activeCategory.tiers.length}{" "}
                    {t("Transparent Tiers", "Pilihan Paket")}
                  </p>
                </div>

                {/* Pricing Grid — horizontal dividers on mobile, vertical on desktop */}
                <div className="mt-8 grid items-stretch divide-y divide-white/10 border-y border-white/12 sm:mt-12 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
                  {activeCategory.tiers.map((tier, idx) => {
                    const { title, subtitle } = splitTierName(tier.name);
                    const benefits =
                      lang === "id" ? tier.benefitsId : tier.benefitsEn;
                    const categoryLabel =
                      lang === "id"
                        ? activeCategory.labelId
                        : activeCategory.labelEn;

                    const waMsg =
                      lang === "id"
                        ? `Halo Kelarin Consulting, saya tertarik paket ${tier.name} (${categoryLabel} — ${tier.priceLabel}).`
                        : `Hi Kelarin Consulting, I'm interested in the ${tier.name} package (${categoryLabel} — ${tier.priceLabel}).`;

                    return (
                      <article
                        key={tier.id}
                        className={cn(
                          "flex h-full flex-col justify-between py-7 transition-colors sm:py-8 lg:px-8 lg:py-9",
                          idx === 0 && "lg:pl-0",
                          idx === activeCategory.tiers.length - 1 && "lg:pr-0",
                        )}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="font-mono text-[11px] font-semibold text-[#7D8798] tabular-nums">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                          </div>

                          <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight text-[#F1F3F5] sm:mt-4 sm:text-2xl">
                            {title}
                          </h3>
                          {subtitle && (
                            <p className="mt-1 text-xs font-medium text-[#8E98A8]">
                              {subtitle}
                            </p>
                          )}

                          <p className="mt-4 font-mono text-lg font-bold tracking-tight text-[#4ED5F0] tabular-nums sm:mt-5 sm:text-xl">
                            {tier.priceLabel}
                          </p>

                          <div className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#EF8263]">
                            <Clock className="h-3.5 w-3.5 shrink-0" />
                            <span>
                              {t("Est. Delivery:", "Estimasi:")}{" "}
                              <NumberFlow
                                value={tier.estimatedDays}
                                suffix={t(" days", " hari")}
                              />
                            </span>
                          </div>

                          <p className="mt-4 text-sm leading-relaxed text-[#9BA4B5] sm:mt-5">
                            {t(tier.summaryEn, tier.summaryId)}
                          </p>

                          <div className="mt-6 border-t border-white/10 pt-5 sm:mt-7">
                            <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7D8798]">
                              {t("Client Benefits", "Manfaat Utama")}
                            </h4>
                            <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-[#CFCFCF]">
                              {benefits.map((b) => (
                                <li
                                  key={b}
                                  className="flex items-start gap-2.5"
                                >
                                  <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#4ED5F0]" />
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {tier.deliverables.length > 0 && (
                            <div className="mt-5 border-t border-white/[0.08] pt-4 sm:mt-6">
                              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7D8798]">
                                {t("Deliverables", "Output")}
                              </p>
                              <p className="mt-2 font-mono text-[11px] leading-relaxed text-[#9BA4B5]">
                                {tier.deliverables.join("  •  ")}
                              </p>
                            </div>
                          )}
                        </div>

                        <div className="mt-7 pt-2 sm:mt-8">
                          <Button
                            variant="outline"
                            size="sm"
                            shape="pill"
                            className="w-full"
                            asChild
                          >
                            <a
                              href={buildWhatsAppUrl(waMsg)}
                              target="_blank"
                              rel="noreferrer"
                            >
                              {t("Choose Package", "Pilih Paket")}
                              <ArrowRight className="h-3.5 w-3.5" />
                            </a>
                          </Button>
                        </div>
                      </article>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-col gap-3 text-xs text-[#8E98A8] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
                  <p>
                    {t(
                      "Hosting & domain add-on (Rp50.000/month) is optional and billed separately if managed by us.",
                      "Add-on hosting & domain (Rp50.000/bulan) bersifat opsional bila ingin dikelola langsung oleh tim kami.",
                    )}
                  </p>
                  <Link
                    to="/contact"
                    className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#4ED5F0] transition hover:underline"
                  >
                    {t("Request Custom Scope", "Ajukan Brief Kustom")}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      )}

      {/* Workflow */}
      <section className="border-t border-white/10 py-14 sm:py-20 lg:py-24">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            {...reveal()}
            className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6"
          >
            <div className="flex items-center gap-3 sm:gap-3.5">
              <LottieBadge variant="pulse" size={38} />
              <div>
                <SectionEyebrow
                  index="01"
                  label={t("Workflow", "Alur Pengerjaan")}
                  accent="cyan"
                />
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  {t("Structured 4-Step Delivery", "Alur Pengerjaan 4 Tahap")}
                </h2>
              </div>
            </div>
            <p className="max-w-sm text-sm text-[#8E98A8]">
              {t(
                "Direct milestones from discovery brief to production launch with zero guesswork.",
                "Tahapan terukur dari diskusi awal hingga website rilis dan siap digunakan.",
              )}
            </p>
          </motion.div>

          <div className="relative mt-10 sm:mt-14">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-[5px] hidden h-px bg-white/12 lg:block"
            />

            <div className="grid gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-8">
              {WORKFLOW_STEPS.map((s, idx) => {
                const isCyan = idx % 2 === 0;
                return (
                  <motion.div
                    key={s.step}
                    {...reveal(idx * 0.05)}
                    className="group relative border-l border-white/12 pl-5 sm:pl-6 lg:border-l-0 lg:pl-0"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className={cn(
                          "font-mono text-xs font-semibold tabular-nums",
                          isCyan ? "text-[#4ED5F0]" : "text-[#EF8263]",
                        )}
                      >
                        {s.step}
                      </span>
                      <span className="font-mono text-[11px] text-[#7D8798]">
                        {s.duration}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-lg font-bold tracking-tight text-[#F1F3F5] sm:mt-3">
                      {t(s.titleEn, s.titleId)}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#9BA4B5] sm:mt-2">
                      {t(s.descEn, s.descId)}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Service FAQ */}
      <section className="border-t border-white/10 pt-14 sm:pt-20 lg:pt-24">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
            <motion.div
              {...reveal()}
              className="lg:sticky lg:top-28 lg:col-span-4"
            >
              <SectionEyebrow index="02" label="Service FAQ" accent="coral" />
              <h2 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                {t(
                  "Common Questions Before Starting",
                  "Pertanyaan Umum Sebelum Memulai",
                )}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9BA4B5]">
                {t(
                  "Quick clarity on pricing, revisions, hosting, and handover before locking a slot.",
                  "Ringkasan jelas seputar harga, revisi, hosting, dan serah terima sebelum memulai proyek.",
                )}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link
                  to="/faq"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4ED5F0] transition hover:underline"
                >
                  {t("View full FAQ", "Lihat semua FAQ")}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={buildWhatsAppUrl(customWaMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E98A8] transition hover:text-[#F1F3F5]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>{COMPANY.whatsappDisplay}</span>
                </a>
              </div>
            </motion.div>

            <div className="border-t border-white/12 lg:col-span-8">
              <Accordion type="single" collapsible>
                {serviceFaqs.map((faq, idx) => (
                  <AccordionItem key={faq.id} value={faq.id}>
                    <AccordionTrigger
                      index={idx + 1}
                      className="py-4 text-[15px] sm:py-5 sm:text-lg"
                    >
                      {t(faq.questionEn, faq.questionId)}
                    </AccordionTrigger>
                    <AccordionContent className="pl-4 text-sm leading-[1.75] text-[#A8B1C0] sm:pl-9 sm:text-[15px]">
                      {t(faq.answerEn, faq.answerId)}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
