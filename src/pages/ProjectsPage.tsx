import React, { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ExternalLink,
  GitBranch,
  LayoutGrid,
  List,
  Monitor,
  Play,
  RefreshCw,
  Smartphone,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

import { PixelTransition } from "@/components/effects/PixelTransition";
import { ProjectCaseStudyModal } from "@/components/interactive/ProjectCaseStudyModal";

import { PROJECTS, type ProjectItem } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "All",
  "Live Web",
  "Fullstack App",
  "Data & AI",
  "Academic / Platform",
] as const;

type ProjectCategoryFilter = (typeof CATEGORIES)[number];
type ViewMode = "showcase" | "index";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const resolveAssetPath = (path?: string): string | undefined => {
  if (!path) return undefined;

  if (/^(https?:)?\/\//i.test(path) || path.startsWith("/")) {
    return path;
  }

  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
};

export const ProjectsPage: React.FC = () => {
  const prefersReduced = useReducedMotion();

  const [filter, setFilter] = useState<ProjectCategoryFilter>("All");
  const [viewMode, setViewMode] = useState<ViewMode>("showcase");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Live demo theater
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(
    null,
  );
  const [previewViewport, setPreviewViewport] = useState<"desktop" | "mobile">(
    "desktop",
  );
  const [iframeKey, setIframeKey] = useState(0);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    setIframeLoaded(false);
  }, [previewProject?.id, iframeKey]);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategoryFilter, number> = {
      All: PROJECTS.length,
      "Live Web": 0,
      "Fullstack App": 0,
      "Data & AI": 0,
      "Academic / Platform": 0,
    };

    PROJECTS.forEach((project) => {
      counts[project.category] += 1;
    });

    return counts;
  }, []);

  const { t, heroDark } = useLanguage();

  const liveCount = useMemo(
    () => PROJECTS.filter((project) => Boolean(project.demoUrl)).length,
    [],
  );

  const visible = useMemo(
    () =>
      filter === "All"
        ? PROJECTS
        : PROJECTS.filter((project) => project.category === filter),
    [filter],
  );

  const openLiveDemo = (project: ProjectItem) => {
    setPreviewViewport("desktop");
    setIframeKey((key) => key + 1);
    setPreviewProject(project);
  };

  return (
    <div
      className={cn(
        "min-h-screen bg-[#14181F] pb-20 text-[#F1F3F5] sm:pb-24",
        heroDark ? "mode-dark-hero" : "mode-light-hero",
      )}
    >
      {/* EDITORIAL HERO */}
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
                  "Digital systems, built for real impact.",
                  "Sistem digital, untuk dampak nyata.",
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
                  "Explore digital products and systems we have designed and developed. From business platforms to complex fullstack applications, every project represents a practical solution to a real problem.",
                  "Jelajahi produk digital dan sistem yang telah kami rancang dan kembangkan. Mulai dari platform bisnis hingga aplikasi fullstack kompleks, setiap proyek merupakan solusi praktis untuk permasalahan nyata.",
                )}
              </p>

              <div className="mt-6 sm:mt-8">
                <div
                  className={cn(
                    "mb-4 h-px w-full sm:mb-5",
                    heroDark ? "bg-white/12" : "bg-[#14181F]/15",
                  )}
                />

                <div
                  className={cn(
                    "flex flex-wrap items-center gap-x-4 gap-y-2.5 font-mono text-[10px] sm:gap-x-5",
                    heroDark ? "text-[#9BA4B5]" : "text-[#525961]",
                  )}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <LayoutGrid className="h-3.5 w-3.5 shrink-0" />
                    {PROJECTS.length} {t("Projects", "Proyek")}
                  </span>

                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#18AFCB]" />
                    {liveCount} {t("Live Demos", "Demo Live")}
                  </span>

                  <span>{t("Multiple Categories", "Berbagai Kategori")}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="relative z-0 -mt-6 sm:-mt-16 lg:-mt-24">
          <PixelTransition inverted={heroDark} />
        </div>
      </section>

      {/* PROJECT CONTENT */}
      <section className="relative z-10 bg-[#14181F] pt-10 sm:pt-16">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          {/* Filters and view switcher */}
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-white/15 pb-4 sm:mb-12 sm:flex-row sm:items-center sm:gap-6 sm:pb-5">
            {/* Horizontal scroll rail on mobile, wrap on sm+ */}
            <div
              role="tablist"
              aria-label={t(
                "Filter projects by category",
                "Filter kategori proyek",
              )}
              className="flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible sm:pb-0"
            >
              {CATEGORIES.map((cat) => {
                const active = filter === cat;
                const label = cat === "All" ? t("All", "Semua") : cat;

                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(cat)}
                    className={cn(
                      "relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ED5F0]",
                      active
                        ? "text-[#14181F]"
                        : "border border-white/12 text-[#A8B1C0] hover:border-[#4ED5F0]/45 hover:text-[#F1F3F5]",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="projects-filter-pill"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : {
                                type: "spring",
                                stiffness: 420,
                                damping: 34,
                              }
                        }
                        className="absolute inset-0 z-0 rounded-full bg-[#4ED5F0]"
                      />
                    )}

                    <span className="relative z-10">{label}</span>

                    <span
                      className={cn(
                        "relative z-10 font-mono text-[10px] tabular-nums",
                        active ? "text-[#14181F]/70" : "text-[#7D8798]",
                      )}
                    >
                      {categoryCounts[cat]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* View switcher */}
            <div
              role="group"
              aria-label={t("Display mode", "Mode tampilan")}
              className="inline-flex shrink-0 self-start rounded-full border border-white/12 bg-white/[0.03] p-1 sm:self-auto"
            >
              <button
                type="button"
                onClick={() => setViewMode("showcase")}
                aria-pressed={viewMode === "showcase"}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition",
                  viewMode === "showcase"
                    ? "bg-white/12 text-[#F1F3F5]"
                    : "text-[#8E98A8] hover:text-[#CFCFCF]",
                )}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>{t("Showcase", "Visual")}</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode("index")}
                aria-pressed={viewMode === "index"}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition",
                  viewMode === "index"
                    ? "bg-white/12 text-[#F1F3F5]"
                    : "text-[#8E98A8] hover:text-[#CFCFCF]",
                )}
              >
                <List className="h-3.5 w-3.5" />
                <span>{t("Index", "Daftar")}</span>
              </button>
            </div>
          </div>

          {/* SHOWCASE VIEW */}
          {viewMode === "showcase" ? (
            <div className="grid gap-y-10 sm:gap-y-12 md:grid-cols-2 md:gap-x-10 md:gap-y-16">
              {visible.map((project, idx) => {
                const imgSrc = resolveAssetPath(project.image);
                const hasRealImage = Boolean(
                  imgSrc && !failedImages[project.id],
                );
                const isLive = Boolean(project.demoUrl);
                const leadOutcome = project.outcomes[0];
                const isCoral = project.accent === "coral";

                return (
                  <motion.article
                    key={project.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.42,
                      delay: idx * 0.04,
                      ease: EASE_OUT,
                    }}
                    className="group flex h-full min-w-0 flex-col justify-between border-b border-white/10 pb-7 sm:pb-8"
                  >
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() =>
                          isLive ? openLiveDemo(project) : setSelected(project)
                        }
                        aria-label={
                          isLive
                            ? `${t("Preview live demo:", "Buka demo live:")} ${project.title}`
                            : `${t("Open case study:", "Buka studi kasus:")} ${project.title}`
                        }
                        className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#0D1117] text-left ring-1 ring-white/10 transition-all duration-300 group-hover:ring-[#4ED5F0]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ED5F0]"
                      >
                        {hasRealImage && imgSrc ? (
                          <>
                            <img
                              src={imgSrc}
                              alt={project.title}
                              loading="lazy"
                              onError={() =>
                                setFailedImages((prev) => ({
                                  ...prev,
                                  [project.id]: true,
                                }))
                              }
                              className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                            />

                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1117]/85 via-transparent to-[#0D1117]/25" />

                            <div className="absolute inset-x-3.5 bottom-3 flex items-end justify-between gap-2 sm:inset-x-4 sm:bottom-3.5">
                              <div className="min-w-0">
                                {project.codeTag && (
                                  <span className="font-mono text-xs font-semibold text-[#4ED5F0]">
                                    {project.codeTag}
                                  </span>
                                )}

                                {project.statusBadge && (
                                  <p className="truncate font-mono text-[10px] uppercase tracking-widest text-[#CFCFCF]/80">
                                    {project.statusBadge}
                                  </p>
                                )}
                              </div>

                              <span className="shrink-0 rounded-full border border-white/15 bg-[#14181F]/80 px-2.5 py-0.5 font-mono text-[10px] text-[#F1F3F5] backdrop-blur-sm">
                                {project.status}
                              </span>
                            </div>
                          </>
                        ) : (
                          <div
                            className="flex h-full w-full flex-col justify-between p-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015] sm:p-6"
                            style={{
                              backgroundColor: project.previewTheme.bg,
                            }}
                          >
                            <div className="flex items-center justify-between gap-3">
                              <div className="flex min-w-0 items-center gap-2">
                                <span
                                  className="h-2 w-2 shrink-0 rounded-full"
                                  style={{
                                    backgroundColor: isCoral
                                      ? "#EF8263"
                                      : "#4ED5F0",
                                  }}
                                />

                                <span className="truncate font-mono text-[10px] text-[#CFCFCF]/75">
                                  {project.demoUrl
                                    ? project.demoUrl.replace(
                                        /^https?:\/\//,
                                        "",
                                      )
                                    : (project.previewLabel ?? project.slug)}
                                </span>
                              </div>

                              {isLive ? (
                                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#4ED5F0]/35 bg-[#4ED5F0]/12 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-[#4ED5F0]">
                                  <span className="h-1 w-1 bg-[#4ED5F0]" />
                                  Live
                                </span>
                              ) : (
                                <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[#9BA4B5]">
                                  {project.statusBadge ?? project.status}
                                </span>
                              )}
                            </div>

                            <div>
                              <p
                                className="truncate font-mono text-lg font-bold tracking-tight sm:text-2xl"
                                style={{
                                  color: project.previewTheme.bar,
                                }}
                              >
                                {project.codeTag ?? project.title}
                              </p>

                              <div className="mt-3 grid grid-cols-3 gap-2 sm:mt-4">
                                <div
                                  className="col-span-2 h-12 rounded-lg opacity-90 sm:h-16"
                                  style={{
                                    backgroundColor:
                                      project.previewTheme.blockA,
                                  }}
                                />

                                <div
                                  className="h-12 rounded-lg opacity-75 sm:h-16"
                                  style={{
                                    backgroundColor:
                                      project.previewTheme.blockB,
                                  }}
                                />
                              </div>
                            </div>

                            <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#CFCFCF]/75">
                              <span className="truncate">{project.client}</span>

                              <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#F1F3F5]">
                                {isLive ? (
                                  <>
                                    <Play className="h-3 w-3 text-[#4ED5F0]" />
                                    {t("Launch demo", "Buka demo")}
                                  </>
                                ) : (
                                  <>
                                    {t("Inspect", "Detail")}
                                    <ArrowUpRight className="h-3 w-3 text-[#EF8263]" />
                                  </>
                                )}
                              </span>
                            </div>
                          </div>
                        )}
                      </button>

                      {/* Project metadata */}
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 sm:mt-5">
                        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                          <Badge variant={isCoral ? "coral" : "cyan"}>
                            {project.category}
                          </Badge>

                          <span className="font-mono text-xs text-[#7D8798] tabular-nums">
                            {project.year} • {project.client}
                          </span>
                        </div>

                        {leadOutcome && (
                          <span className="font-mono text-[11px] font-semibold text-[#CFCFCF] tabular-nums">
                            {leadOutcome.value}
                            {leadOutcome.suffix}{" "}
                            <span className="font-normal text-[#7D8798]">
                              {leadOutcome.label}
                            </span>
                          </span>
                        )}
                      </div>

                      {/* Project title */}
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="mt-2.5 block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ED5F0] sm:mt-3"
                      >
                        <h2 className="text-xl font-bold leading-snug tracking-tight text-[#F1F3F5] transition-colors group-hover:text-[#4ED5F0] sm:text-2xl">
                          {project.title}
                        </h2>
                      </button>

                      {/* Summary */}
                      <p className="mt-2 text-sm leading-relaxed text-[#9BA4B5] sm:mt-2.5">
                        {t(project.summaryEn, project.summaryId)}
                      </p>

                      {/* Technologies */}
                      <p className="mt-3 font-mono text-[11px] text-[#7D8798] sm:mt-3.5">
                        {project.tech.join("  •  ")}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-2 sm:mt-6">
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className={cn(
                          "inline-flex items-center gap-1.5 text-xs font-semibold transition hover:underline",
                          isCoral ? "text-[#EF8263]" : "text-[#4ED5F0]",
                        )}
                      >
                        {t("View Case Study", "Buka Studi Kasus")}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      <div className="flex items-center gap-4 text-xs font-medium text-[#8E98A8]">
                        {project.demoUrl && (
                          <button
                            type="button"
                            onClick={() => openLiveDemo(project)}
                            className="inline-flex items-center gap-1 transition hover:text-[#4ED5F0]"
                          >
                            <Play className="h-3 w-3" />
                            <span>{t("Live Demo", "Demo Live")}</span>
                          </button>
                        )}

                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 transition hover:text-[#F1F3F5]"
                          >
                            <GitBranch className="h-3.5 w-3.5" />
                            <span>Repo</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          ) : (
            /* INDEX VIEW */
            <div className="border-y border-white/10">
              <div className="hidden grid-cols-12 gap-4 border-b border-white/10 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#7D8798] md:grid">
                <span className="col-span-1">#</span>
                <span className="col-span-5">{t("Project", "Proyek")}</span>
                <span className="col-span-2">{t("Category", "Kategori")}</span>
                <span className="col-span-2">
                  {t("Outcome", "Hasil Utama")}
                </span>
                <span className="col-span-2 text-right">
                  {t("Links", "Tautan")}
                </span>
              </div>

              <div className="divide-y divide-white/10">
                {visible.map((project, idx) => {
                  const leadOutcome = project.outcomes[0];
                  const isCoral = project.accent === "coral";

                  return (
                    <div
                      key={project.id}
                      className="group grid gap-2.5 py-4 transition-colors sm:py-5 md:grid-cols-12 md:items-center md:gap-4"
                    >
                      <span className="hidden font-mono text-xs text-[#7D8798] tabular-nums md:col-span-1 md:block">
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      <div className="min-w-0 md:col-span-5">
                        <button
                          type="button"
                          onClick={() => setSelected(project)}
                          className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ED5F0]"
                        >
                          <h2 className="text-base font-bold text-[#F1F3F5] transition-colors group-hover:text-[#4ED5F0]">
                            {project.title}
                          </h2>
                        </button>

                        <p className="mt-0.5 font-mono text-[11px] text-[#7D8798]">
                          {project.client} • {project.year}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 md:col-span-2">
                        <Badge variant={isCoral ? "coral" : "cyan"} size="sm">
                          {project.category}
                        </Badge>
                      </div>

                      <div className="md:col-span-2">
                        {leadOutcome && (
                          <p className="font-mono text-xs text-[#CFCFCF] tabular-nums">
                            <span
                              className={
                                isCoral ? "text-[#EF8263]" : "text-[#4ED5F0]"
                              }
                            >
                              {leadOutcome.value}
                              {leadOutcome.suffix}
                            </span>{" "}
                            <span className="text-[#8E98A8]">
                              {leadOutcome.label}
                            </span>
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-3 text-xs font-semibold md:col-span-2 md:justify-end">
                        {project.demoUrl && (
                          <button
                            type="button"
                            onClick={() => openLiveDemo(project)}
                            className="inline-flex items-center gap-1 text-[#4ED5F0] hover:underline"
                          >
                            <Play className="h-3 w-3" />
                            <span>Live</span>
                          </button>
                        )}

                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[#8E98A8] transition hover:text-[#F1F3F5]"
                          >
                            Repo
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => setSelected(project)}
                          aria-label={`${t("Open case study:", "Buka studi kasus:")} ${project.title}`}
                          className="text-[#CFCFCF] transition hover:text-[#4ED5F0]"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* LIVE DEMO THEATER */}
      <Dialog
        open={Boolean(previewProject)}
        onOpenChange={(open) => !open && setPreviewProject(null)}
      >
        <DialogContent size="lg" className="w-[calc(100%-1.5rem)] p-4 sm:p-6">
          {previewProject?.demoUrl && (
            <>
              <div className="flex flex-col justify-between gap-3 pr-8 sm:flex-row sm:items-end sm:gap-4 sm:pr-10">
                <div className="min-w-0">
                  <DialogTitle className="text-base sm:text-lg">
                    {previewProject.title}
                  </DialogTitle>

                  <DialogDescription className="mt-1 truncate text-xs sm:text-sm">
                    {previewProject.demoUrl.replace(/^https?:\/\//, "")}
                  </DialogDescription>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <div className="inline-flex rounded-lg border border-white/10 bg-white/[0.04] p-0.5">
                    <button
                      type="button"
                      aria-label={t("Desktop preview", "Tampilan desktop")}
                      onClick={() => setPreviewViewport("desktop")}
                      className={cn(
                        "rounded-md p-1.5 transition",
                        previewViewport === "desktop"
                          ? "bg-[#4ED5F0] text-[#14181F]"
                          : "text-[#8E98A8] hover:text-white",
                      )}
                    >
                      <Monitor className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      aria-label={t("Mobile preview", "Tampilan mobile")}
                      onClick={() => setPreviewViewport("mobile")}
                      className={cn(
                        "rounded-md p-1.5 transition",
                        previewViewport === "mobile"
                          ? "bg-[#4ED5F0] text-[#14181F]"
                          : "text-[#8E98A8] hover:text-white",
                      )}
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    aria-label={t("Reload demo", "Muat ulang demo")}
                    onClick={() => setIframeKey((key) => key + 1)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-[#9BA4B5] transition hover:bg-white/10 hover:text-white"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-4 flex h-[54vh] w-full items-center justify-center overflow-hidden rounded-xl bg-[#0C1016] ring-1 ring-white/10 sm:h-[64vh]">
                <div
                  className={cn(
                    "relative h-full overflow-hidden bg-white transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    previewViewport === "mobile"
                      ? "w-full max-w-[390px] border-x border-white/15 shadow-2xl"
                      : "w-full",
                  )}
                >
                  {!iframeLoaded && (
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#14181F] text-xs text-[#9BA4B5]">
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#4ED5F0]/30 border-t-[#4ED5F0]" />

                      <span className="font-mono text-[11px]">
                        {t("Loading live demo...", "Memuat demo live...")}
                      </span>
                    </div>
                  )}

                  <iframe
                    key={`${previewProject.id}-${iframeKey}`}
                    src={previewProject.demoUrl}
                    title={`${previewProject.title} live preview`}
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                    referrerPolicy="no-referrer-when-downgrade"
                    onLoad={() => setIframeLoaded(true)}
                    className={cn(
                      "h-full w-full border-0 transition-opacity duration-300",
                      iframeLoaded ? "opacity-100" : "opacity-0",
                    )}
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5">
                <Button variant="outline" size="sm" shape="pill" asChild>
                  <a
                    href={previewProject.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    {t("Open in New Tab", "Buka di Tab Baru")}
                  </a>
                </Button>

                <Button
                  variant="cyan"
                  size="sm"
                  shape="pill"
                  onClick={() => {
                    const target = previewProject;
                    setPreviewProject(null);
                    setSelected(target);
                  }}
                >
                  {t("Open Case Study", "Lihat Studi Kasus")}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* CASE STUDY MODAL */}
      <ProjectCaseStudyModal
        project={selected}
        open={Boolean(selected)}
        onOpenChange={(open) => !open && setSelected(null)}
      />
    </div>
  );
};
