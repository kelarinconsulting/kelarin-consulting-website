import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import NumberFlow from "@number-flow/react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Play,
  Quote,
  Star,
} from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { COMPANY } from "@/data/company";
import {
  WRITTEN_TESTIMONIALS,
  VIDEO_TESTIMONIALS,
  CLIENT_LOGOS,
  type VideoTestimonial,
} from "@/data/testimonials";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const getInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .map((part) => part[0] ?? "")
    .slice(0, 2)
    .join("")
    .toUpperCase();

export const TestimonialsPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  const [activeVideo, setActiveVideo] = useState<VideoTestimonial | null>(null);
  const [selectedTag, setSelectedTag] = useState<string>("All");

  const projectTags = useMemo(() => {
    const unique = Array.from(
      new Set(WRITTEN_TESTIMONIALS.map((item) => item.projectTag)),
    );
    return ["All", ...unique];
  }, []);

  const filteredReviews = useMemo(
    () =>
      selectedTag === "All"
        ? WRITTEN_TESTIMONIALS
        : WRITTEN_TESTIMONIALS.filter(
            (item) => item.projectTag === selectedTag,
          ),
    [selectedTag],
  );

  const showSpotlight = selectedTag === "All" && filteredReviews.length >= 2;
  const spotlightReview = showSpotlight ? filteredReviews[0] : null;
  const ledgerReviews = showSpotlight
    ? filteredReviews.slice(1)
    : filteredReviews;

  const reveal = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 },
          transition: { duration: 0.45, delay, ease: EASE_OUT },
        };

  const summaryStats = [
    {
      val: 4.9,
      dec: 1,
      suf: "/5",
      label: t("Avg. Rating", "Rating Rata-rata"),
      accent: "cyan",
    },
    {
      val: 18,
      dec: 0,
      suf: "+",
      label: t("Projects Shipped", "Proyek Selesai"),
      accent: "neutral",
    },
    {
      val: 98,
      dec: 0,
      suf: "%",
      label: t("On-Time Sprint", "Tepat Waktu"),
      accent: "neutral",
    },
    {
      val: 82,
      dec: 0,
      suf: "%",
      label: t("Repeat / Referral", "Repeat / Referral"),
      accent: "coral",
    },
  ] as const;

  const buildVideoRequestUrl = (video: VideoTestimonial) =>
    buildWhatsAppUrl(
      lang === "id"
        ? `Halo Kelarin Consulting, saya tertarik melihat demo/walkthrough proyek "${video.title}" (${video.company}).`
        : `Hi Kelarin Consulting, I'd love to see the walkthrough for "${video.title}" (${video.company}).`,
    );

  const generalWaMessage =
    lang === "id"
      ? "Halo Kelarin Consulting, saya membaca ulasan klien Anda dan ingin diskusi proyek."
      : "Hi Kelarin Consulting, I read your client reviews and would like to discuss a project.";

  return (
    <div className="min-h-screen bg-[#14181F] pb-24 text-[#F1F3F5]">
      <PageHeader
        eyebrow={t("", "")}
        title={t(
          "Real feedback builds buyer confidence.",
          "Ulasan nyata membangun kepercayaan.",
        )}
        subtitle={t(
          "According to Nielsen consumer trust insights, recommendations and real experiences from peers remain among the strongest decision drivers.",
          "Menurut riset kepercayaan konsumen Nielsen, rekomendasi dan pengalaman nyata pelanggan lain termasuk faktor terkuat dalam pengambilan keputusan.",
        )}
        meta={
          <div className="flex flex-col gap-1 font-mono text-[11px] text-[#8E98A8] tabular-nums lg:items-end">
            <span className="inline-flex items-center gap-1.5 text-[#F1F3F5]">
              <Star className="h-3.5 w-3.5 fill-[#EF8263] text-[#EF8263]" />
              4.9 / 5.0 {t("Client Rating", "Rating Klien")}
            </span>
            <span>
              {WRITTEN_TESTIMONIALS.length} {t("Reviews", "Ulasan")} /{" "}
              {VIDEO_TESTIMONIALS.length} {t("Stories", "Cerita Video")}
            </span>
          </div>
        }
      />

      {/* Written Testimonials — Editorial Spotlight + Open Hairline Matrix */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto max-w-6xl px-5">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <Badge variant="cyan" dot className="mb-3 uppercase">
                {t("Written Reviews", "Testimoni Tertulis")}
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {t(
                  "Notes from teams we shipped with.",
                  "Catatan dari klien kami.",
                )}
              </h2>
            </div>

            {projectTags.length > 2 && (
              <div
                role="tablist"
                aria-label={t(
                  "Filter reviews by project type",
                  "Filter ulasan",
                )}
                className="flex flex-wrap items-center gap-2"
              >
                {projectTags.map((tag) => {
                  const active = selectedTag === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedTag(tag)}
                      className={cn(
                        "relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ED5F0]",
                        active
                          ? "text-[#14181F]"
                          : "border border-white/12 text-[#A8B1C0] hover:border-[#4ED5F0]/45 hover:text-[#F1F3F5]",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="testimonial-tag-pill"
                          transition={
                            prefersReduced
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 420, damping: 34 }
                          }
                          className="absolute inset-0 z-0 rounded-full bg-[#4ED5F0]"
                        />
                      )}
                      <span className="relative z-10">
                        {tag === "All" ? t("All", "Semua") : tag}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Lead Pull-Quote Spotlight (Zero card box) */}
          {spotlightReview && (
            <motion.figure
              {...reveal(0.04)}
              className="mt-12 border-l-2 border-[#4ED5F0] pl-6 sm:pl-10"
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex gap-1 text-[#EF8263]"
                  aria-label={t("5 out of 5 stars", "5 dari 5 bintang")}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#7D8798]">
                  {spotlightReview.projectTag}
                </span>
              </div>

              <blockquote className="mt-5 max-w-4xl text-xl font-medium leading-snug tracking-tight text-[#F1F3F5] sm:text-3xl sm:leading-[1.3]">
                “{t(spotlightReview.quoteEn, spotlightReview.quoteId)}”
              </blockquote>

              <figcaption className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1C222D] font-mono text-xs font-bold text-[#4ED5F0] ring-1 ring-white/10">
                    {getInitials(spotlightReview.name)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#F1F3F5]">
                      {spotlightReview.name}
                    </p>
                    <p className="text-xs text-[#8E98A8]">
                      {spotlightReview.role} • {spotlightReview.company}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#4ED5F0]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {spotlightReview.outcome}
                </span>
              </figcaption>
            </motion.figure>
          )}

          {/* Open 2-Column Hairline Review Matrix */}
          <div
            className={cn(
              "grid gap-x-12 gap-y-12 md:grid-cols-2",
              spotlightReview ? "mt-16" : "mt-12",
            )}
          >
            {ledgerReviews.map((item, idx) => (
              <motion.figure
                key={item.id}
                {...reveal(idx * 0.05)}
                className="flex flex-col justify-between border-t border-white/12 pt-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className="flex gap-1 text-[#EF8263]"
                      aria-label={t("5 out of 5 stars", "5 dari 5 bintang")}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <Quote
                      aria-hidden="true"
                      className="h-4 w-4 text-white/15"
                    />
                  </div>

                  <blockquote className="mt-4 text-[15px] leading-[1.75] text-[#D7DCE3]">
                    “{t(item.quoteEn, item.quoteId)}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 flex flex-wrap items-end justify-between gap-3 border-t border-white/[0.06] pt-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/[0.05] font-mono text-[11px] font-bold text-[#CFCFCF]">
                      {getInitials(item.name)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#F1F3F5]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#8E98A8]">
                        {item.role} • {item.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#7D8798]">
                      {item.projectTag}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#4ED5F0]">
                      <CheckCircle2 className="h-3 w-3" />
                      {item.outcome}
                    </span>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      {/* Video Stories — Frameless Editorial Media Tiles */}
      <section className="border-t border-white/10 py-16 sm:py-24">
        <div className="container mx-auto max-w-6xl px-5">
          <motion.div {...reveal()} className="mb-10">
            <Badge variant="coral" dot className="mb-3 uppercase">
              {t("Video Stories", "Testimoni Video")}
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {t(
                "Client Walkthroughs & Project Stories",
                "Cerita Singkat & Hasil Kolaborasi",
              )}
            </h2>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-3">
            {VIDEO_TESTIMONIALS.map((vid, idx) => {
              const isCyan = vid.accent === "cyan";
              return (
                <motion.article
                  key={vid.id}
                  {...reveal(idx * 0.05)}
                  className="group flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setActiveVideo(vid)}
                    aria-label={`${t("Open story preview:", "Buka cerita proyek:")} ${vid.title}`}
                    className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#0F131A] ring-1 ring-white/10 transition-all duration-300 group-hover:ring-[#4ED5F0]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ED5F0]"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_78%)]"
                    />
                    <div
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute -bottom-8 -right-8 h-32 w-32 rounded-full blur-2xl transition-opacity duration-300 group-hover:opacity-90",
                        isCyan
                          ? "bg-[#4ED5F0]/15 opacity-60"
                          : "bg-[#EF8263]/15 opacity-60",
                      )}
                    />

                    {/* Crisp corner index */}
                    <span className="absolute left-4 top-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8E98A8]">
                      /{String(idx + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={cn(
                        "relative z-10 flex h-12 w-12 items-center justify-center rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110",
                        isCyan
                          ? "bg-[#4ED5F0] text-[#14181F]"
                          : "bg-[#EF8263] text-[#14181F]",
                      )}
                    >
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </span>

                    <span className="absolute bottom-3 right-3.5 rounded-full border border-white/15 bg-[#14181F]/80 px-2.5 py-0.5 font-mono text-[10px] text-[#F1F3F5] tabular-nums backdrop-blur-sm">
                      {vid.duration}
                    </span>
                  </button>

                  <h3 className="mt-4 text-lg font-bold leading-snug tracking-tight text-[#F1F3F5] transition-colors group-hover:text-[#4ED5F0]">
                    <button
                      type="button"
                      onClick={() => setActiveVideo(vid)}
                      className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ED5F0]"
                    >
                      {vid.title}
                    </button>
                  </h3>

                  <p className="mt-1 font-mono text-[11px] text-[#8E98A8]">
                    {vid.speaker} — {vid.company}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9BA4B5]">
                    {vid.highlight}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Logo Ecosystem — Open Hairline Typographic Wall */}
      <section className="border-t border-white/10 py-16 sm:py-20">
        <div className="container mx-auto max-w-6xl px-5">
          <p className="mb-10 text-center font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7D8798]">
            {t(
              "Projects, Partners & Collaborations",
              "Klien, Proyek & Kolaborasi",
            )}
          </p>

          <div className="grid grid-cols-2 border-t border-white/10 sm:grid-cols-4">
            {CLIENT_LOGOS.map((name, idx) => (
              <div
                key={name}
                className={cn(
                  "flex h-20 items-center justify-center border-b border-white/10 px-4 font-mono text-xs font-semibold tracking-[0.18em] text-[#8E98A8] transition-colors hover:text-[#F1F3F5]",
                  idx % 2 === 0 && "border-r border-white/10 sm:border-r-0",
                  idx % 4 !== 3 && "sm:border-r sm:border-white/10",
                )}
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Refined Story Walkthrough Modal (Zero dev boilerplate) */}
      <Dialog
        open={Boolean(activeVideo)}
        onOpenChange={(open) => !open && setActiveVideo(null)}
      >
        <DialogContent size="lg" className="max-w-2xl p-6 sm:p-8">
          {activeVideo && (
            <>
              <div className="pr-8">
                <Badge
                  variant={activeVideo.accent === "cyan" ? "cyan" : "coral"}
                  dot
                  className="mb-3 uppercase"
                >
                  {t("Project Walkthrough", "Cerita Proyek")} •{" "}
                  {activeVideo.duration}
                </Badge>
                <DialogTitle>{activeVideo.title}</DialogTitle>
                <DialogDescription className="mt-1">
                  {activeVideo.speaker} • {activeVideo.company}
                </DialogDescription>
              </div>

              <div className="mt-6 border-l-2 border-[#4ED5F0] bg-[#0F131A]/70 py-5 pl-5 pr-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/[0.06] font-mono text-xs font-bold text-[#4ED5F0]">
                    {getInitials(activeVideo.speaker)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#F1F3F5]">
                      {activeVideo.speaker}
                    </p>
                    <p className="text-xs text-[#8E98A8]">
                      {activeVideo.company}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#CFCFCF] sm:text-base">
                  “{activeVideo.highlight}”
                </p>

                <p className="mt-4 text-xs leading-relaxed text-[#8E98A8]">
                  {t(
                    "Full recorded walkthroughs are shared privately during discovery calls to respect client confidentiality.",
                    "Rekaman walkthrough lengkap dibagikan secara privat saat sesi konsultasi demi menjaga privasi klien.",
                  )}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
                <Button variant="outline" size="sm" shape="pill" asChild>
                  <Link to="/projects" onClick={() => setActiveVideo(null)}>
                    {t("Browse Projects", "Lihat Portofolio")}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
                <Button variant="cyan" size="sm" shape="pill" asChild>
                  <a
                    href={buildVideoRequestUrl(activeVideo)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    {t("Request Walkthrough", "Minta Rekaman Demo")}
                  </a>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
