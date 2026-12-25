import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Hash,
  MessageCircle,
  Share2,
} from "lucide-react";
import { toast } from "sonner";
import { BLOG_POSTS, type BlogPost } from "@/data/blog";
import { COMPANY } from "@/data/company";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

type LenisWindow = {
  __lenis?: {
    scrollTo: (
      target: HTMLElement | number,
      options?: { offset?: number; immediate?: boolean },
    ) => void;
  };
};

const NAVBAR_OFFSET = -96;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const CATEGORY_VARIANT: Record<BlogPost["category"], "cyan" | "coral"> = {
  SEO: "cyan",
  Engineering: "cyan",
  "Web Trust": "coral",
  "UX & Design": "coral",
};

const slugifyHeading = (text: string, idx: number, used: Set<string>) => {
  const base =
    text
      .toLowerCase()
      .replace(/^\d+\.\s*/, "")
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-") || `section-${idx + 1}`;

  let candidate = base;
  let counter = 2;
  while (used.has(candidate)) {
    candidate = `${base}-${counter}`;
    counter += 1;
  }
  used.add(candidate);
  return candidate;
};

const parseSectionHeading = (heading: string, idx: number) => {
  const match = heading.match(/^(\d+)\.\s*(.+)$/);
  if (match) {
    return {
      index: match[1].padStart(2, "0"),
      label: match[2],
    };
  }
  return {
    index: String(idx + 1).padStart(2, "0"),
    label: heading,
  };
};

interface NormalizedSection {
  id: string;
  index: string;
  label: string;
  body: string;
  bullets?: string[];
}

const ArticleView: React.FC<{ post: BlogPost }> = ({ post }) => {
  const { lang, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  const articleBodyRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const anchorTimerRef = useRef<number | null>(null);

  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedAnchorId, setCopiedAnchorId] = useState<string | null>(null);

  const accentVariant = CATEGORY_VARIANT[post.category] ?? "cyan";
  const isCoral = accentVariant === "coral";

  const sections: NormalizedSection[] = useMemo(() => {
    const used = new Set<string>();
    return post.sections.map((sec, idx) => {
      const { index, label } = parseSectionHeading(sec.heading, idx);
      return {
        id: slugifyHeading(sec.heading, idx, used),
        index,
        label,
        body: sec.body,
        bullets: sec.bullets,
      };
    });
  }, [post.sections]);

  const [activeSectionId, setActiveSectionId] = useState<string>(
    () => sections[0]?.id ?? "",
  );

  // Reading progress hairline synced to article content container
  const { scrollYProgress } = useScroll({
    target: articleBodyRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  // Sync <title> and meta description cleanly per article
  useEffect(() => {
    const prevTitle = document.title;
    const metaDesc = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    const prevDesc = metaDesc?.getAttribute("content") ?? null;

    document.title = `${post.title} | ${COMPANY.name}`;
    if (metaDesc) metaDesc.setAttribute("content", post.excerpt);

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc !== null) {
        metaDesc.setAttribute("content", prevDesc);
      }
    };
  }, [post.title, post.excerpt]);

  // Reset UI states when switching article slug
  useEffect(() => {
    setActiveSectionId(sections[0]?.id ?? "");
    setCopiedUrl(false);
    setCopiedAnchorId(null);
  }, [post.slug, sections]);

  // Cleanup copy feedback timers
  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      if (anchorTimerRef.current) window.clearTimeout(anchorTimerRef.current);
    };
  }, []);

  // Scroll-spy for sticky Table of Contents
  useEffect(() => {
    if (sections.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]?.target.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-112px 0px -62% 0px",
        threshold: 0,
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  // Related articles: prioritize same category, then remaining posts
  const related = useMemo(() => {
    const others = BLOG_POSTS.filter((p) => p.slug !== post.slug);
    const sameCategory = others.filter((p) => p.category === post.category);
    const otherCategory = others.filter((p) => p.category !== post.category);
    return [...sameCategory, ...otherCategory].slice(0, 3);
  }, [post.slug, post.category]);

  const currentIdx = BLOG_POSTS.findIndex((p) => p.slug === post.slug);
  const prevPost = currentIdx > 0 ? BLOG_POSTS[currentIdx - 1] : null;
  const nextPost =
    currentIdx >= 0 && currentIdx < BLOG_POSTS.length - 1
      ? BLOG_POSTS[currentIdx + 1]
      : null;

  const waMessage =
    lang === "id"
      ? `Halo Kelarin Consulting, saya habis membaca artikel "${post.title}" dan ingin diskusi penerapan untuk website/sistem saya.`
      : `Hi Kelarin Consulting, I just read "${post.title}" and would like to discuss applying this to my website/system.`;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    setActiveSectionId(id);
    window.history.replaceState(null, "", `#${id}`);

    const lenis = (window as unknown as LenisWindow).__lenis;
    if (lenis) {
      lenis.scrollTo(el, {
        offset: NAVBAR_OFFSET,
        immediate: Boolean(prefersReduced),
      });
    } else {
      const top =
        el.getBoundingClientRect().top + window.scrollY + NAVBAR_OFFSET;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: prefersReduced ? "auto" : "smooth",
      });
    }
  };

  const handleCopyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(true);
      toast.success(
        t("Article link copied to clipboard", "Tautan artikel disalin"),
      );
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      toast.info(url);
    }
  };

  const handleCopyAnchor = async (id: string) => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    scrollToSection(id);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedAnchorId(id);
      toast.success(t("Section link copied", "Tautan bagian berhasil disalin"));
      if (anchorTimerRef.current) window.clearTimeout(anchorTimerRef.current);
      anchorTimerRef.current = window.setTimeout(
        () => setCopiedAnchorId(null),
        1600,
      );
    } catch {
      // Scrolling already succeeded
    }
  };

  return (
    <article className="relative min-h-screen bg-[#14181F] pb-24 text-[#F1F3F5]">
      {/* Reading progress hairline pinned at viewport top */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: prefersReduced ? scrollYProgress : smoothProgress }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-[2px] origin-left",
          isCoral ? "bg-[#EF8263]" : "bg-[#4ED5F0]",
        )}
      />

      {/* Editorial Header Band */}
      <header className="relative overflow-hidden border-b border-white/10 pb-12 pt-32 sm:pb-16 sm:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-65 [mask-image:radial-gradient(ellipse_at_24%_20%,black_15%,transparent_72%)]"
        />

        {/* Crisp corner pixel motif */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-8 top-28 hidden lg:block"
        >
          <div className="grid grid-cols-3 gap-2 opacity-60">
            <span className="h-2 w-2" />
            <span className="h-2 w-2 bg-white/[0.06]" />
            <span
              className={cn(
                "h-2 w-2",
                isCoral ? "bg-[#EF8263]/55" : "bg-[#4ED5F0]/55",
              )}
            />
            <span className="h-2 w-2 bg-white/[0.04]" />
            <span className="h-2 w-2" />
            <span className="h-2 w-2 bg-white/[0.08]" />
          </div>
        </div>

        <div className="container relative z-10 mx-auto max-w-6xl px-5">
          <Link
            to="/blog"
            className="group mb-8 inline-flex items-center gap-2 text-xs font-semibold text-[#9BA4B5] transition-colors hover:text-[#4ED5F0]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
            {t("Back to all articles", "Kembali ke semua artikel")}
          </Link>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: EASE_OUT }}
            className="max-w-4xl"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#8E98A8]">
              <Badge variant={accentVariant} dot>
                {post.category}
              </Badge>
              <span className="font-mono tabular-nums">{post.date}</span>
              <span className="text-white/20" aria-hidden="true">
                /
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                <Clock className="h-3.5 w-3.5 text-[#7D8798]" />
                {post.readTime}
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-bold leading-[1.12] tracking-tight text-[#F1F3F5] sm:text-5xl">
              {post.title}
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#A8B1C0] sm:text-lg">
              {post.excerpt}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-2 w-2 shrink-0",
                    isCoral ? "bg-[#EF8263]" : "bg-[#4ED5F0]",
                  )}
                />
                <div className="text-xs">
                  <span className="font-semibold text-[#F1F3F5]">
                    {COMPANY.name} Editorial
                  </span>
                  <span className="ml-2 text-[#7D8798]">
                    {t("Technical & UX Notes", "Catatan Teknis & UX")}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  variant="outline"
                  size="sm"
                  shape="pill"
                  onClick={handleCopyLink}
                >
                  {copiedUrl ? (
                    <Check className="h-3.5 w-3.5 text-[#4ED5F0]" />
                  ) : (
                    <Share2 className="h-3.5 w-3.5" />
                  )}
                  {copiedUrl
                    ? t("Copied", "Disalin")
                    : t("Copy Link", "Salin Tautan")}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Main Article Grid + Sticky Editorial Rail */}
      <div className="container mx-auto max-w-6xl px-5 pt-12 sm:pt-16">
        {/* Compact inline Jump-to index for mobile/tablet */}
        {sections.length > 1 && (
          <nav
            aria-label={t("On this page", "Di halaman ini")}
            className="mb-10 border-b border-white/10 pb-6 lg:hidden"
          >
            <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-[#7D8798]">
              {t("Contents", "Daftar Isi")}
            </p>
            <ul className="space-y-2">
              {sections.map((sec) => (
                <li key={sec.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    className="flex items-baseline gap-2.5 text-left text-sm text-[#A8B1C0] transition hover:text-[#4ED5F0]"
                  >
                    <span className="font-mono text-[11px] text-[#7D8798] tabular-nums">
                      {sec.index}
                    </span>
                    <span>{sec.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Article Body Column */}
          <div ref={articleBodyRef} className="lg:col-span-8">
            <div className="max-w-[68ch] space-y-12">
              {sections.map((sec, idx) => (
                <motion.section
                  key={sec.id}
                  id={sec.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.42,
                    delay: idx === 0 ? 0 : 0.04,
                    ease: EASE_OUT,
                  }}
                  className="scroll-mt-28"
                >
                  <div className="group flex items-start justify-between gap-3">
                    <div className="flex items-baseline gap-3.5">
                      <span
                        className={cn(
                          "shrink-0 font-mono text-xs font-semibold tabular-nums",
                          isCoral ? "text-[#EF8263]" : "text-[#4ED5F0]",
                        )}
                      >
                        {sec.index}
                      </span>
                      <h2 className="text-xl font-bold leading-snug tracking-tight text-[#F1F3F5] sm:text-2xl">
                        {sec.label}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyAnchor(sec.id)}
                      aria-label={t(
                        "Copy link to this section",
                        "Salin tautan ke bagian ini",
                      )}
                      title={t("Copy section link", "Salin tautan bagian")}
                      className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#7D8798] opacity-0 transition hover:bg-white/[0.06] hover:text-[#4ED5F0] focus-visible:opacity-100 group-hover:opacity-100"
                    >
                      {copiedAnchorId === sec.id ? (
                        <Check className="h-3.5 w-3.5 text-[#4ED5F0]" />
                      ) : (
                        <Hash className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  <p className="mt-4 text-[15.5px] leading-[1.78] text-[#CFCFCF] sm:text-base sm:leading-[1.82]">
                    {sec.body}
                  </p>

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul
                      className={cn(
                        "mt-6 space-y-3 border-l-2 pl-5 sm:pl-6",
                        isCoral ? "border-[#EF8263]/55" : "border-[#4ED5F0]/55",
                      )}
                    >
                      {sec.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#CFCFCF] sm:text-[15px]"
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              "mt-2 h-1.5 w-1.5 shrink-0",
                              isCoral ? "bg-[#EF8263]" : "bg-[#4ED5F0]",
                            )}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.section>
              ))}
            </div>

            {/* Editorial Closing Consultation Band (No boxed card) */}
            <div className="mt-16 max-w-[68ch] border-y border-white/10 py-8">
              <p
                className={cn(
                  "font-mono text-[11px] font-semibold uppercase tracking-[0.16em]",
                  isCoral ? "text-[#EF8263]" : "text-[#4ED5F0]",
                )}
              >
                {t(
                  "Need This Audited or Built?",
                  "Butuh Audit atau Implementasi?",
                )}
              </p>
              <p className="mt-2.5 text-lg font-semibold leading-snug text-[#F1F3F5] sm:text-xl">
                {t(
                  "Share your current site or brief—we’ll reply with practical technical notes.",
                  "Kirim tautan website atau brief Anda—kami balas dengan catatan teknis yang praktis.",
                )}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Button
                  variant={isCoral ? "coral" : "cyan"}
                  size="sm"
                  shape="pill"
                  asChild
                >
                  <a
                    href={buildWhatsAppUrl(waMessage)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    {t("Discuss via WhatsApp", "Diskusi via WhatsApp")}
                  </a>
                </Button>
                <Button variant="outline" size="sm" shape="pill" asChild>
                  <Link to="/contact">
                    {t("Send a Project Brief", "Kirim Brief Proyek")}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Previous / Next Linear Navigation */}
            {(prevPost || nextPost) && (
              <nav
                aria-label={t("Article navigation", "Navigasi artikel")}
                className="mt-12 grid max-w-[68ch] gap-6 sm:grid-cols-2"
              >
                {prevPost ? (
                  <Link
                    to={`/blog/${prevPost.slug}`}
                    className="group flex flex-col items-start gap-1.5 py-2 text-left transition-colors"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#7D8798] transition-colors group-hover:text-[#4ED5F0]">
                      <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" />
                      {t("Previous", "Sebelumnya")}
                    </span>
                    <span className="line-clamp-2 text-sm font-semibold text-[#CFCFCF] transition-colors group-hover:text-[#F1F3F5]">
                      {prevPost.title}
                    </span>
                  </Link>
                ) : (
                  <div className="hidden sm:block" />
                )}

                {nextPost && (
                  <Link
                    to={`/blog/${nextPost.slug}`}
                    className="group flex flex-col items-start gap-1.5 py-2 text-left transition-colors sm:items-end sm:text-right"
                  >
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#7D8798] transition-colors group-hover:text-[#4ED5F0]">
                      {t("Next", "Berikutnya")}
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                    <span className="line-clamp-2 text-sm font-semibold text-[#CFCFCF] transition-colors group-hover:text-[#F1F3F5]">
                      {nextPost.title}
                    </span>
                  </Link>
                )}
              </nav>
            )}
          </div>

          {/* Sticky Editorial Sidebar (Desktop) */}
          <aside className="hidden lg:sticky lg:top-28 lg:col-span-4 lg:block">
            {sections.length > 0 && (
              <nav aria-label={t("On this page", "Di halaman ini")}>
                <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7D8798]">
                  {t("On This Page", "Daftar Isi")}
                </p>

                <ul className="space-y-1 border-l border-white/10">
                  {sections.map((sec) => {
                    const active = sec.id === activeSectionId;
                    return (
                      <li key={sec.id}>
                        <button
                          type="button"
                          onClick={() => scrollToSection(sec.id)}
                          aria-current={active ? "location" : undefined}
                          className={cn(
                            "group relative -ml-px flex w-full items-baseline gap-2.5 border-l-2 py-2 pl-4 text-left text-xs leading-snug transition-colors",
                            active
                              ? isCoral
                                ? "border-[#EF8263] font-semibold text-[#F1F3F5]"
                                : "border-[#4ED5F0] font-semibold text-[#F1F3F5]"
                              : "border-transparent text-[#8E98A8] hover:border-white/25 hover:text-[#CFCFCF]",
                          )}
                        >
                          <span
                            className={cn(
                              "shrink-0 font-mono text-[10px] tabular-nums",
                              active
                                ? isCoral
                                  ? "text-[#EF8263]"
                                  : "text-[#4ED5F0]"
                                : "text-[#6D7787]",
                            )}
                          >
                            {sec.index}
                          </span>
                          <span>{sec.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            )}

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7D8798]">
                {t("Share Article", "Bagikan Artikel")}
              </p>
              <button
                type="button"
                onClick={handleCopyLink}
                className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#CFCFCF] transition hover:text-[#4ED5F0]"
              >
                {copiedUrl ? (
                  <Check className="h-3.5 w-3.5 text-[#4ED5F0]" />
                ) : (
                  <Share2 className="h-3.5 w-3.5" />
                )}
                {copiedUrl
                  ? t("Link copied!", "Tautan disalin!")
                  : t("Copy canonical link", "Salin tautan artikel")}
              </button>

              <p className="mt-6 text-xs leading-relaxed text-[#8E98A8]">
                {t(
                  "Prefer a quick review of your website instead?",
                  "Ingin website Anda ditinjau langsung?",
                )}
              </p>
              <a
                href={buildWhatsAppUrl(waMessage)}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  "group mt-2 inline-flex items-center gap-1.5 text-xs font-semibold transition hover:underline",
                  isCoral ? "text-[#EF8263]" : "text-[#4ED5F0]",
                )}
              >
                <span>WhatsApp {COMPANY.whatsappDisplay}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </aside>
        </div>

        {/* Continue Reading — Open Editorial Rows (Zero cards) */}
        {related.length > 0 && (
          <section className="mt-20 border-t border-white/10 pt-14">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7D8798]">
                  {t("Continue Reading", "Baca Juga")}
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F1F3F5]">
                  {t("More from the journal", "Artikel terkait lainnya")}
                </h2>
              </div>
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4ED5F0] transition hover:underline"
              >
                {t("All Articles", "Semua Artikel")}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {related.map((item) => {
                const itemVariant = CATEGORY_VARIANT[item.category] ?? "cyan";
                return (
                  <Link
                    key={item.slug}
                    to={`/blog/${item.slug}`}
                    className="group flex flex-col justify-between gap-3 py-5 transition-colors sm:flex-row sm:items-center sm:gap-6"
                  >
                    <div className="flex min-w-0 flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-5">
                      <span
                        className={cn(
                          "w-28 shrink-0 font-mono text-[11px] font-semibold uppercase tracking-wider",
                          itemVariant === "coral"
                            ? "text-[#EF8263]"
                            : "text-[#4ED5F0]",
                        )}
                      >
                        {item.category}
                      </span>
                      <h3 className="text-base font-semibold text-[#F1F3F5] transition-colors group-hover:text-[#4ED5F0] sm:text-lg">
                        {item.title}
                      </h3>
                    </div>

                    <div className="flex shrink-0 items-center gap-4 text-xs text-[#7D8798]">
                      <span className="font-mono tabular-nums">
                        {item.readTime}
                      </span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#4ED5F0]" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </article>
  );
};

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams();
  const { t } = useLanguage();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    const suggested = BLOG_POSTS.filter((p) => p.featured).slice(0, 3);

    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center bg-[#14181F] px-5 pb-20 pt-32 text-center text-[#F1F3F5]">
        <div className="max-w-xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#EF8263]">
            404 // {t("Not Found", "Tidak Ditemukan")}
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {t("Article Not Found", "Artikel Tidak Ditemukan")}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#9BA4B5] sm:text-base">
            {t(
              "The article you are looking for may have been moved or does not exist.",
              "Artikel yang Anda cari mungkin telah dipindahkan atau tidak tersedia.",
            )}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button variant="cyan" size="sm" shape="pill" asChild>
              <Link to="/blog">
                <ArrowLeft className="h-3.5 w-3.5" />
                {t("Back to Blog", "Kembali ke Blog")}
              </Link>
            </Button>
          </div>

          {suggested.length > 0 && (
            <div className="mt-12 border-t border-white/10 pt-8 text-left">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-[#7D8798]">
                {t("Recommended Reading", "Artikel Pilihan")}
              </p>
              <div className="divide-y divide-white/10">
                {suggested.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/blog/${item.slug}`}
                    className="group flex items-center justify-between gap-4 py-3.5 text-sm text-[#CFCFCF] transition hover:text-[#4ED5F0]"
                  >
                    <span className="font-medium">{item.title}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#7D8798] transition group-hover:text-[#4ED5F0]" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return <ArticleView post={post} />;
};
