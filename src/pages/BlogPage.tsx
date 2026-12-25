import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Virtuoso } from "react-virtuoso";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  RotateCcw,
  Search,
  X,
  BookOpen,
  Sparkles,
  ArrowDown,
  Newspaper,
} from "lucide-react";

import { PixelTransition } from "@/components/effects/PixelTransition";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { BLOG_POSTS, type BlogPost } from "@/data/blog";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

const BLOG_CATEGORIES = [
  "All",
  "Web Trust",
  "SEO",
  "UX & Design",
  "Engineering",
] as const;

type BlogCategoryFilter = (typeof BLOG_CATEGORIES)[number];

const CATEGORY_VARIANT: Record<BlogPost["category"], "cyan" | "coral"> = {
  SEO: "cyan",
  Engineering: "cyan",
  "Web Trust": "coral",
  "UX & Design": "coral",
};

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const CATEGORY_COLORS: Record<BlogPost["category"], string> = {
  SEO: "#4ED5F0",
  Engineering: "#4ED5F0",
  "Web Trust": "#EF8263",
  "UX & Design": "#EF8263",
};

export const BlogPage: React.FC = () => {
  const { t, heroDark } = useLanguage();
  const prefersReduced = useReducedMotion();

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<BlogCategoryFilter>("All");

  const categoryCounts = useMemo(() => {
    const counts: Record<BlogCategoryFilter, number> = {
      All: BLOG_POSTS.length,
      "Web Trust": 0,
      SEO: 0,
      "UX & Design": 0,
      Engineering: 0,
    };

    for (const post of BLOG_POSTS) {
      counts[post.category] += 1;
    }

    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return BLOG_POSTS.filter((post) => {
      const catOk = category === "All" || post.category === category;

      const qOk =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);

      return catOk && qOk;
    });
  }, [query, category]);

  const featuredPosts = useMemo(
    () => BLOG_POSTS.filter((post) => post.featured),
    [],
  );

  const leadPost = featuredPosts[0];
  const secondaryFeatured = featuredPosts.slice(1);

  const isFiltered = query.trim().length > 0 || category !== "All";

  const resetFilters = () => {
    setQuery("");
    setCategory("All");
  };

  return (
    <main
      className={cn(
        "min-h-screen bg-[#14181F] pb-24 text-[#F1F3F5]",
        heroDark ? "mode-dark-hero" : "mode-light-hero",
      )}
    >
      {/* =========================================================
          HERO SECTION — LIGHT EDITORIAL GRID
      ========================================================= */}

      <section
        className={cn(
          "hero-canvas relative flex min-h-[68vh] flex-col justify-between overflow-hidden pt-32 transition-colors duration-300 sm:pt-40",
          heroDark
            ? "bg-[#14181F] bg-grid-subtle text-[#F1F3F5]"
            : "bg-[#CFCFCF] bg-grid-light text-[#14181F]",
        )}
      >
        <div className="container relative z-10 mx-auto max-w-6xl flex-1 px-5 pb-12 sm:pb-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              className="lg:col-span-7"
            >
              <h1 className="text-4xl font-bold leading-[1.03] tracking-tight sm:text-6xl lg:text-[60px]">
                {t(
                  "Ideas that move businesses.",
                  "Ide yang menggerakkan ke depan.",
                )}
              </h1>
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT }}
              className={cn(
                "border-t pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0",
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
                  "Explore practical insights about web development, digital trust, SEO, user experience, and engineering. Knowledge to help you build better digital products.",
                  "Temukan wawasan praktis seputar web development, kepercayaan digital, SEO, user experience, dan engineering. Pengetahuan untuk membangun produk digital yang lebih baik.",
                )}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-black/15 pt-5">
                <div>
                  <p className="font-mono text-2xl font-bold tabular-nums text-[#14181F]">
                    {String(BLOG_POSTS.length).padStart(2, "0")}
                  </p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-[#717780]">
                    {t("Articles", "Artikel")}
                  </p>
                </div>

                <div className="h-9 w-px bg-black/15" />

                <div>
                  <p className="font-mono text-2xl font-bold tabular-nums text-[#14181F]">
                    {String(BLOG_CATEGORIES.length - 1).padStart(2, "0")}
                  </p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-[#717780]">
                    {t("Topics", "Topik")}
                  </p>
                </div>

                <div className="h-9 w-px bg-black/15" />

                <div className="flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-[#EF8263]" />
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#555B64]">
                    {t("Knowledge Hub", "Pusat Pengetahuan")}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="relative z-0 -mt-6 sm:-mt-16 lg:-mt-24">
          <PixelTransition inverted={heroDark} />
        </div>
      </section>

      {/* =========================================================
          DARK CONTENT
      ========================================================= */}

      <div className="relative z-10 bg-[#14181F]">
        {/* =======================================================
            FEATURED ARTICLES
        ======================================================= */}

        {!isFiltered && leadPost && (
          <section className="border-b border-white/10 pb-16 pt-8 sm:pb-24 sm:pt-12">
            <div className="container mx-auto max-w-6xl px-5">
              {/* Section Header */}
              <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#EF8263]">
                      Curated Knowledge
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold tracking-tight text-[#F1F3F5] sm:text-3xl">
                    {t("Essential Reading", "Artikel Pilihan")}
                  </h2>
                </div>

                <span className="font-mono text-[10px] uppercase tracking-wider text-[#7D8798]">
                  {t("Selected articles", "Artikel pilihan")}
                </span>
              </div>

              <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                {/* PRIMARY FEATURE */}
                <motion.article
                  initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, ease: EASE_OUT }}
                  className="lg:col-span-7"
                >
                  <Link
                    to={`/blog/${leadPost.slug}`}
                    className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ED5F0]"
                  >
                    {/* Editorial Cover Artwork */}
                    <div className="relative mb-6 aspect-[16/9] overflow-hidden rounded-xl bg-[#202936] ring-1 ring-white/10">
                      {/* Background gradients */}
                      <div
                        className="absolute inset-0 opacity-90 transition-transform duration-700 group-hover:scale-105"
                        style={{
                          background: `radial-gradient(ellipse at 75% 25%, ${CATEGORY_COLORS[leadPost.category]}35, transparent 48%), linear-gradient(135deg, #263342, #111820 75%)`,
                        }}
                      />

                      {/* Grid overlay */}
                      <div
                        className="absolute inset-0 opacity-25"
                        style={{
                          backgroundImage: `
                            linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)
                          `,
                          backgroundSize: "32px 32px",
                        }}
                      />

                      {/* Decorative typography */}
                      <div className="absolute -bottom-10 -left-3 select-none font-black text-[130px] leading-none tracking-tighter text-white/[0.045] sm:text-[180px]">
                        01
                      </div>

                      {/* Main visual */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-white/15 sm:h-48 sm:w-48">
                          <div
                            className="absolute inset-4 rounded-full border"
                            style={{
                              borderColor: `${CATEGORY_COLORS[leadPost.category]}55`,
                            }}
                          />

                          <div
                            className="absolute inset-8 rounded-full opacity-20 blur-2xl"
                            style={{
                              backgroundColor:
                                CATEGORY_COLORS[leadPost.category],
                            }}
                          />

                          <BookOpen
                            className="relative z-10 h-12 w-12 text-white sm:h-16 sm:w-16"
                            strokeWidth={1}
                          />

                          <span
                            className="absolute -right-4 top-6 h-3 w-3"
                            style={{
                              backgroundColor:
                                CATEGORY_COLORS[leadPost.category],
                            }}
                          />

                          <span className="absolute -bottom-2 left-7 h-2 w-2 rounded-full bg-[#4ED5F0]" />
                        </div>
                      </div>

                      {/* Top label */}
                      <div className="absolute left-5 top-5 flex items-center gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/70">
                          Kelarin Journal
                        </span>
                      </div>

                      {/* Bottom metadata */}
                      <div className="absolute inset-x-5 bottom-5 flex items-end justify-end gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white transition-all duration-300 group-hover:border-[#4ED5F0] group-hover:bg-[#4ED5F0] group-hover:text-[#14181F]">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>

                    {/* Article Metadata */}
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#8E98A8]">
                      <Badge variant={CATEGORY_VARIANT[leadPost.category]}>
                        {leadPost.category}
                      </Badge>

                      <span className="font-mono text-[11px] tabular-nums">
                        {leadPost.date}
                      </span>

                      <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                        <Clock className="h-3.5 w-3.5" />
                        {leadPost.readTime}
                      </span>
                    </div>

                    <h3 className="mt-4 max-w-2xl text-2xl font-bold leading-tight tracking-tight text-[#F1F3F5] transition-colors group-hover:text-[#4ED5F0] sm:text-3xl">
                      {leadPost.title}
                    </h3>

                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9BA4B5] sm:text-base">
                      {leadPost.excerpt}
                    </p>

                    <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#4ED5F0]">
                      {t("Read featured article", "Baca artikel pilihan")}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </motion.article>

                {/* SECONDARY FEATURED ARTICLES */}
                <div className="flex flex-col divide-y divide-white/10 border-y border-white/10 lg:col-span-5">
                  <div className="flex items-center justify-between py-4">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7D8798]">
                      {t("More to explore", "Artikel lainnya")}
                    </span>

                    <Newspaper className="h-4 w-4 text-[#7D8798]" />
                  </div>

                  {secondaryFeatured.map((post, idx) => (
                    <motion.article
                      key={post.slug}
                      initial={prefersReduced ? false : { opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.08,
                        ease: EASE_OUT,
                      }}
                    >
                      <Link
                        to={`/blog/${post.slug}`}
                        className="group block py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ED5F0]"
                      >
                        <div className="mb-3 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-[11px] text-[#596473]">
                              0{idx + 2}
                            </span>

                            <span
                              className="h-1.5 w-1.5"
                              style={{
                                backgroundColor: CATEGORY_COLORS[post.category],
                              }}
                            />

                            <span
                              className="font-mono text-[10px] font-semibold uppercase tracking-wider"
                              style={{
                                color: CATEGORY_COLORS[post.category],
                              }}
                            >
                              {post.category}
                            </span>
                          </div>

                          <span className="font-mono text-[10px] text-[#7D8798]">
                            {post.readTime}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold leading-snug text-[#F1F3F5] transition-colors group-hover:text-[#4ED5F0]">
                          {post.title}
                        </h3>

                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#9BA4B5] sm:text-sm">
                          {post.excerpt}
                        </p>

                        <div className="mt-4 flex items-center justify-between">
                          <span className="font-mono text-[10px] text-[#596473]">
                            {post.date}
                          </span>

                          <ArrowUpRight className="h-4 w-4 text-[#7D8798] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#4ED5F0]" />
                        </div>
                      </Link>
                    </motion.article>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* =======================================================
            SEARCH & FILTER
        ======================================================= */}

        <section className="pt-16 sm:pt-20">
          <div className="container mx-auto max-w-6xl px-5">
            <div className="mb-8 grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-5">
                <div className="mb-3 flex items-center gap-2">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4ED5F0]">
                    Knowledge Archive
                  </span>
                </div>

                <h2 className="text-3xl font-bold tracking-tight text-[#F1F3F5]">
                  {t("Explore articles.", "Jelajahi artikel.")}
                </h2>

                <p className="mt-2 text-sm text-[#8E98A8]">
                  {t(
                    "Ideas, tutorials, and technical insights.",
                    "Ide, tutorial, dan wawasan teknis.",
                  )}
                </p>
              </div>

              {/* Search */}
              <div className="lg:col-span-7">
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape" && query) setQuery("");
                  }}
                  placeholder={t(
                    "Search articles, topics, or keywords...",
                    "Cari artikel, topik, atau kata kunci...",
                  )}
                  aria-label={t("Search articles", "Cari artikel")}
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
            </div>

            {/* Category filters */}
            <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
              <div
                role="tablist"
                aria-label={t("Filter by topic", "Filter topik artikel")}
                className="flex flex-wrap items-center gap-2"
              >
                {BLOG_CATEGORIES.map((cat) => {
                  const active = category === cat;

                  const label = cat === "All" ? t("All", "Semua") : cat;

                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCategory(cat)}
                      className={cn(
                        "relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ED5F0]",
                        active
                          ? "text-[#14181F]"
                          : "border border-white/12 text-[#A8B1C0] hover:border-[#4ED5F0]/45 hover:text-[#F1F3F5]",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="blog-category-active"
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

              <span className="font-mono text-[10px] text-[#7D8798]">
                {filtered.length} {t("RESULTS", "HASIL")}
              </span>
            </div>
          </div>
        </section>

        {/* =======================================================
            ARTICLE ARCHIVE
        ======================================================= */}

        <section className="pt-8">
          <div className="container mx-auto max-w-6xl px-5">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-baseline gap-2 text-sm font-bold text-[#F1F3F5]">
                {t("Latest Articles", "Artikel Terbaru")}
              </h2>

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
              <div className="border-y border-white/10 py-20 text-center">
                <Search className="mx-auto h-8 w-8 text-[#596473]" />

                <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-widest text-[#EF8263]">
                  {t("No Results", "Tidak Ditemukan")}
                </p>

                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#9BA4B5]">
                  {t(
                    "No matching articles found. Try clearing your search or choosing another topic.",
                    "Tidak ada artikel yang cocok. Coba hapus kata kunci atau pilih topik lain.",
                  )}
                </p>

                <Button
                  variant="outline"
                  size="sm"
                  shape="pill"
                  className="mt-6"
                  onClick={resetFilters}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {t("Show all articles", "Tampilkan semua artikel")}
                </Button>
              </div>
            ) : (
              <div className="border-t border-white/10">
                <Virtuoso
                  useWindowScroll
                  data={filtered}
                  computeItemKey={(_index, post) => post.slug}
                  itemContent={(index, post) => {
                    const variant = CATEGORY_VARIANT[post.category];

                    return (
                      <motion.div
                        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{
                          duration: 0.4,
                          ease: EASE_OUT,
                        }}
                        className="border-b border-white/10"
                      >
                        <Link
                          to={`/blog/${post.slug}`}
                          className="group grid gap-4 py-7 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ED5F0] md:grid-cols-12 md:items-center md:gap-8"
                        >
                          {/* Index & category */}
                          <div className="flex items-center gap-4 md:col-span-2 md:flex-col md:items-start md:gap-2">
                            <span className="font-mono text-[11px] text-[#596473]">
                              {String(index + 1).padStart(2, "0")}
                            </span>

                            <span
                              className={cn(
                                "font-mono text-[10px] font-semibold uppercase tracking-wider",
                                variant === "coral"
                                  ? "text-[#EF8263]"
                                  : "text-[#4ED5F0]",
                              )}
                            >
                              {post.category}
                            </span>
                          </div>

                          {/* Title & excerpt */}
                          <div className="min-w-0 md:col-span-8">
                            <h3 className="text-lg font-bold leading-snug tracking-tight text-[#F1F3F5] transition-colors group-hover:text-[#4ED5F0] sm:text-xl">
                              {post.title}
                            </h3>

                            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#9BA4B5]">
                              {post.excerpt}
                            </p>

                            <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-[10px] text-[#596473]">
                              <span>{post.date}</span>

                              <span className="h-1 w-1 rounded-full bg-[#596473]" />

                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {post.readTime}
                              </span>
                            </div>
                          </div>

                          {/* Read action */}
                          <div className="flex items-center justify-between gap-4 md:col-span-2 md:justify-end">
                            <span className="text-xs font-semibold text-[#8E98A8] transition-colors group-hover:text-[#4ED5F0]">
                              {t("Read Article", "Baca Artikel")}
                            </span>

                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#8E98A8] transition-all duration-300 group-hover:border-[#4ED5F0]/50 group-hover:bg-[#4ED5F0] group-hover:text-[#14181F]">
                              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </span>
                          </div>
                        </Link>
                      </motion.div>
                    );
                  }}
                />
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};
