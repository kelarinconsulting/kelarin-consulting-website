import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import NumberFlow from "@number-flow/react";
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  Sparkles,
  AlertCircle,
  ExternalLink,
  Monitor,
  ImageOff,
  CheckCircle2,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import type { ProjectItem } from "@/data/projects";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type ComparisonView = "before" | "after";

const EASE = [0.22, 1, 0.36, 1] as const;

const clampPct = (value: number) => Math.min(100, Math.max(0, value));

const resolveAssetPath = (path?: string) => {
  if (!path) return undefined;

  if (/^(https?:)?\/\//i.test(path) || path.startsWith("/")) {
    return path;
  }

  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
};

export const ProjectCaseStudyModal: React.FC<ProjectCaseStudyModalProps> = ({
  project,
  open,
  onOpenChange,
}) => {
  const { lang, t } = useLanguage();

  const [view, setView] = useState<ComparisonView>("after");
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    if (open) {
      setView("after");
      setImageFailed(false);
    }
  }, [open, project?.id]);

  const imageSrc = resolveAssetPath(project?.image);

  const metricPairs = useMemo(() => {
    if (!project) return [];

    const active =
      view === "after" ? project.afterMetrics : project.beforeMetrics;

    const reference =
      view === "after" ? project.beforeMetrics : project.afterMetrics;

    return active.map((metric, index) => {
      const ref =
        reference.find((item) => item.label === metric.label) ??
        reference[index];

      return {
        label: metric.label,
        value: metric.value,
        pct: clampPct(metric.pct),
        refValue: ref?.value,
        refPct: ref ? clampPct(ref.pct) : undefined,
      };
    });
  }, [project, view]);

  if (!project) return null;

  const isAfter = view === "after";
  const isCyan = project.accent === "cyan";

  const accent = isCyan ? "#4ED5F0" : "#EF8263";

  const waMessage =
    lang === "id"
      ? `Halo Kelarin Consulting, saya tertarik membuat sistem serupa "${project.title}".`
      : `Hi Kelarin Consulting, I'm interested in building something similar to "${project.title}".`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="
          flex max-h-[92vh] max-w-5xl flex-col
          gap-0 overflow-hidden border-white/10
          bg-[#14181F] p-0 text-[#F1F3F5]
        "
      >
        <div className="overflow-y-auto">
          {/* =====================================
              HERO / PROJECT SHOWCASE
          ===================================== */}

          <section className="relative p-5 pb-0 sm:p-8 sm:pb-0">
            <div className="flex flex-wrap items-center gap-2 pr-10">
              <Badge variant={isCyan ? "cyan" : "coral"}>
                {project.category}
              </Badge>

              <Badge variant="default">{project.status}</Badge>

              <span className="font-mono text-[11px] text-[#7D8798]">
                {project.year}
              </span>
            </div>

            <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <DialogTitle className="max-w-2xl text-2xl font-bold tracking-tight sm:text-4xl">
                  {project.title}
                </DialogTitle>

                <DialogDescription className="mt-2 text-sm text-[#9BA4B5]">
                  {project.client}
                  <span className="mx-2 text-[#4B5563]">/</span>
                  {project.role}
                </DialogDescription>
              </div>

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="
                    inline-flex shrink-0 items-center gap-2
                    text-xs font-semibold text-[#4ED5F0]
                    transition hover:text-white
                  "
                >
                  {t("Visit Live Website", "Kunjungi Website")}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            {/* Main Project Image */}

            <div className="group relative mt-7 overflow-hidden rounded-2xl border border-white/10 bg-[#0C1016]">
              {/* Browser toolbar */}

              <div className="relative z-10 flex h-10 items-center justify-between border-b border-white/10 bg-[#171D27] px-4">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#EF8263]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E8BD66]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#4ED5F0]" />
                </div>

                <div className="flex max-w-[55%] items-center gap-2 rounded-md bg-black/20 px-3 py-1">
                  <Monitor className="h-3 w-3 shrink-0 text-[#7D8798]" />

                  <span className="truncate font-mono text-[10px] text-[#8E98A8]">
                    {project.demoUrl
                      ? project.demoUrl.replace(/^https?:\/\//, "")
                      : `kelarin.preview/${project.slug}`}
                  </span>
                </div>

                <span className="font-mono text-[9px] text-[#7D8798]">
                  {project.codeTag ?? "PROJECT"}
                </span>
              </div>

              {/* Screenshot */}

              <div className="relative aspect-[16/9] overflow-hidden">
                {imageSrc && !imageFailed ? (
                  <img
                    src={imageSrc}
                    alt={`${project.title} project preview`}
                    loading="lazy"
                    onError={() => setImageFailed(true)}
                    className="
                      absolute inset-0 h-full w-full
                      object-cover object-top
                      transition-transform duration-700
                      group-hover:scale-[1.025]
                    "
                  />
                ) : (
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8"
                    style={{
                      backgroundColor: project.previewTheme.bg,
                    }}
                  >
                    <div
                      className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10"
                      style={{
                        backgroundColor: project.previewTheme.blockA,
                      }}
                    >
                      <Layers
                        className="h-8 w-8"
                        style={{ color: project.previewTheme.bar }}
                      />
                    </div>

                    <div className="text-center">
                      <p
                        className="text-xl font-bold"
                        style={{ color: project.previewTheme.bar }}
                      >
                        {project.codeTag ?? project.title}
                      </p>

                      <p className="mt-2 text-xs text-white/50">
                        {project.previewLabel ?? project.slug}
                      </p>
                    </div>

                    <div className="grid w-full max-w-sm grid-cols-3 gap-2">
                      <div
                        className="h-12 rounded-lg"
                        style={{ backgroundColor: project.previewTheme.blockA }}
                      />
                      <div
                        className="h-12 rounded-lg"
                        style={{ backgroundColor: project.previewTheme.blockB }}
                      />
                      <div
                        className="h-12 rounded-lg"
                        style={{ backgroundColor: project.previewTheme.blockA }}
                      />
                    </div>

                    <div className="flex items-center gap-2 text-[10px] text-white/40">
                      <ImageOff className="h-3.5 w-3.5" />
                      {t(
                        "Project preview unavailable",
                        "Preview proyek tidak tersedia",
                      )}
                    </div>
                  </div>
                )}

                {/* Image gradient */}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C1016]/90 via-transparent to-transparent" />

                {/* Image metadata */}

                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-4 sm:p-6">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#4ED5F0]">
                      {project.codeTag ?? "PROJECT SHOWCASE"}
                    </span>

                    <p className="mt-1 text-lg font-bold text-white sm:text-2xl">
                      {project.title}
                    </p>

                    <p className="mt-1 text-xs text-white/60">
                      {project.client} · {project.year}
                    </p>
                  </div>

                  <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1.5 font-mono text-[10px] text-white backdrop-blur-md">
                    {project.status}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================
              PROJECT OUTCOMES
          ===================================== */}

          <section className="px-5 pt-7 sm:px-8">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7D8798]">
                  01 / Project Impact
                </p>

                <h3 className="mt-1 text-base font-bold">
                  {t("Key Results", "Hasil Utama")}
                </h3>
              </div>

              <Sparkles className="h-4 w-4 text-[#4ED5F0]" />
            </div>

            <div className="grid grid-cols-3 divide-x divide-white/10 border-y border-white/10 py-5">
              {project.outcomes.map((outcome, index) => (
                <motion.div
                  key={outcome.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                    ease: EASE,
                  }}
                  className="px-2 sm:px-5"
                >
                  <p
                    className="text-xl font-bold tracking-tight tabular-nums sm:text-3xl"
                    style={{ color: accent }}
                  >
                    <NumberFlow value={outcome.value} suffix={outcome.suffix} />
                  </p>

                  <p className="mt-1.5 text-[10px] leading-relaxed text-[#8E98A8] sm:text-xs">
                    {outcome.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* =====================================
              CHALLENGE / SOLUTION
          ===================================== */}

          <section className="px-5 pt-8 sm:px-8">
            <div className="mb-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7D8798]">
                02 / The Process
              </p>

              <h3 className="mt-1 text-lg font-bold">
                {t("From Problem to Solution", "Dari Masalah ke Solusi")}
              </h3>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {/* Challenge */}

              <motion.div
                whileHover={{ y: -3 }}
                className="
                  relative overflow-hidden rounded-xl
                  border border-[#EF8263]/20
                  bg-[#EF8263]/[0.035] p-5
                "
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#EF8263]">
                    <AlertCircle className="h-4 w-4" />

                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest">
                      {t("The Challenge", "Tantangan")}
                    </span>
                  </div>

                  <span className="font-mono text-[10px] text-[#EF8263]/50">
                    01
                  </span>
                </div>

                <h4 className="mt-5 text-base font-bold">
                  {t("What needed to change?", "Apa yang perlu diperbaiki?")}
                </h4>

                <p className="mt-2 text-sm leading-relaxed text-[#9BA4B5]">
                  {project.challengeEn}
                </p>

                <div className="absolute -bottom-8 -right-5 opacity-[0.04]">
                  <AlertCircle className="h-32 w-32" />
                </div>
              </motion.div>

              {/* Solution */}

              <motion.div
                whileHover={{ y: -3 }}
                className="
                  relative overflow-hidden rounded-xl
                  border border-[#4ED5F0]/20
                  bg-[#4ED5F0]/[0.035] p-5
                "
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#4ED5F0]">
                    <CheckCircle2 className="h-4 w-4" />

                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest">
                      {t("The Solution", "Solusi")}
                    </span>
                  </div>

                  <span className="font-mono text-[10px] text-[#4ED5F0]/50">
                    02
                  </span>
                </div>

                <h4 className="mt-5 text-base font-bold">
                  {t("How we solved it", "Bagaimana kami menyelesaikannya")}
                </h4>

                <p className="mt-2 text-sm leading-relaxed text-[#9BA4B5]">
                  {project.solutionEn}
                </p>

                <div className="absolute -bottom-8 -right-5 opacity-[0.04]">
                  <CheckCircle2 className="h-32 w-32" />
                </div>
              </motion.div>
            </div>
          </section>

          {/* =====================================
              BEFORE / AFTER COMPARISON
          ===================================== */}

          <section className="px-5 pt-8 sm:px-8">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7D8798]">
                  03 / Performance
                </p>

                <h3 className="mt-1 text-lg font-bold">
                  {t("Before & After", "Sebelum & Sesudah")}
                </h3>

                <p className="mt-1 text-xs text-[#7D8798]">
                  {t(
                    "Compare the measurable improvements.",
                    "Bandingkan peningkatan yang terukur.",
                  )}
                </p>
              </div>

              {/* Toggle */}

              <div className="relative flex rounded-full border border-white/10 bg-white/[0.03] p-1">
                {(["before", "after"] as const).map((tab) => {
                  const active = view === tab;

                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setView(tab)}
                      className={cn(
                        "relative z-10 rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                        active
                          ? "text-[#14181F]"
                          : "text-[#9BA4B5] hover:text-white",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="case-study-toggle"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 32,
                          }}
                          className={cn(
                            "absolute inset-0 -z-10 rounded-full",
                            tab === "after" ? "bg-[#4ED5F0]" : "bg-[#EF8263]",
                          )}
                        />
                      )}

                      {tab === "before"
                        ? t("Before", "Sebelum")
                        : t("After", "Sesudah")}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Comparison visual */}

            <div className="rounded-2xl border border-white/10 bg-[#10141B] p-4 sm:p-6">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full",
                      isAfter ? "bg-[#4ED5F0]" : "bg-[#EF8263]",
                    )}
                  />

                  <span
                    className="font-mono text-[10px] font-bold uppercase tracking-widest"
                    style={{ color: isAfter ? "#4ED5F0" : "#EF8263" }}
                  >
                    {isAfter ? "OPTIMIZED STATE" : "PREVIOUS STATE"}
                  </span>
                </div>

                <span className="font-mono text-[10px] text-[#7D8798]">
                  {metricPairs.length} METRICS
                </span>
              </div>

              <div className="space-y-6">
                {metricPairs.map((metric, index) => (
                  <motion.div
                    key={metric.label}
                    layout
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: index * 0.05,
                    }}
                  >
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-[#A8B1C0]">
                        {metric.label}
                      </span>

                      <div className="flex items-center gap-2 tabular-nums">
                        {metric.refValue &&
                          metric.refValue !== metric.value && (
                            <span className="text-[11px] text-[#667080] line-through">
                              {metric.refValue}
                            </span>
                          )}

                        <AnimatePresence mode="wait">
                          <motion.span
                            key={`${view}-${metric.value}`}
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            className="text-sm font-bold"
                            style={{
                              color: isAfter ? "#4ED5F0" : "#EF8263",
                            }}
                          >
                            {metric.value}
                          </motion.span>
                        </AnimatePresence>
                      </div>
                    </div>

                    <div className="relative h-2 overflow-hidden rounded-full bg-white/[0.07]">
                      <motion.div
                        initial={false}
                        animate={{
                          width: `${metric.pct}%`,
                          backgroundColor: isAfter ? "#4ED5F0" : "#EF8263",
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 170,
                          damping: 24,
                        }}
                        className="h-full rounded-full"
                      />

                      {metric.refPct !== undefined && (
                        <div
                          className="absolute inset-y-0 w-[2px] bg-white/70"
                          style={{ left: `${metric.refPct}%` }}
                        />
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 border-t border-white/[0.07] pt-4">
                <p className="text-[10px] leading-relaxed text-[#667080]">
                  {t(
                    "Metrics represent the documented project measurements.",
                    "Metrik menunjukkan hasil pengukuran proyek yang terdokumentasi.",
                  )}
                </p>
              </div>
            </div>
          </section>

          {/* =====================================
              TECH STACK
          ===================================== */}

          <section className="px-5 pb-8 pt-8 sm:px-8">
            <div className="mb-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7D8798]">
                04 / Technology
              </p>

              <h3 className="mt-1 text-lg font-bold">
                {t("Built With", "Teknologi yang Digunakan")}
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((technology, index) => (
                <motion.span
                  key={technology}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.04,
                  }}
                  className="
                    inline-flex items-center gap-2
                    rounded-lg border border-white/10
                    bg-white/[0.035] px-3 py-2
                    font-mono text-xs text-[#CFCFCF]
                    transition hover:border-[#4ED5F0]/40
                    hover:bg-[#4ED5F0]/[0.05]
                  "
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: accent }}
                  />

                  {technology}
                </motion.span>
              ))}
            </div>
          </section>
        </div>

        {/* =====================================
            STICKY FOOTER
        ===================================== */}

        <footer
          className="
          flex flex-col justify-between gap-4
          border-t border-white/10
          bg-[#12161D]/95 px-5 py-4
          backdrop-blur-xl
          sm:flex-row sm:items-center sm:px-8
        "
        >
          <div>
            <p className="text-sm font-semibold text-[#F1F3F5]">
              {t("Have a similar project in mind?", "Punya proyek serupa?")}
            </p>

            <p className="mt-1 text-[11px] text-[#7D8798]">
              {t(
                "Let's discuss your next system.",
                "Mari diskusikan sistem berikutnya.",
              )}
            </p>
          </div>

          <Button variant="cyan" size="sm" shape="pill" asChild>
            <a
              href={buildWhatsAppUrl(waMessage)}
              target="_blank"
              rel="noreferrer"
            >
              {t("Build Something Similar", "Bangun Sistem Serupa")}

              <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </a>
          </Button>
        </footer>
      </DialogContent>
    </Dialog>
  );
};
