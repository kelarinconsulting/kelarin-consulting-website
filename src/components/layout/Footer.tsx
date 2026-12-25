import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  MapPin,
  Copy,
  Check,
} from "lucide-react";
import { toast } from "sonner";
import { KelarinLogoMark } from "@/components/layout/FloatingNavbar";
import { COMPANY } from "@/data/company";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/context/LanguageContext";

const getJakartaTime = () => {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "";
  }
};

export const Footer: React.FC = () => {
  const { lang, t } = useLanguage();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [, setWibTime] = useState<string>(() => getJakartaTime());

  useEffect(() => {
    const id = window.setInterval(() => {
      setWibTime(getJakartaTime());
    }, 15000);
    return () => window.clearInterval(id);
  }, []);

  const companyLinks = [
    { to: "/", label: t("Home", "Beranda") },
    { to: "/about", label: t("About Us", "Tentang Kami") },
    { to: "/services", label: t("Services & Pricing", "Layanan & Harga") },
    { to: "/projects", label: t("Portfolio", "Portofolio") },
    { to: "/testimonials", label: t("Testimonials", "Testimoni") },
  ];

  const resourceLinks = [
    { to: "/blog", label: t("Blog & Articles", "Blog & Artikel") },
    { to: "/faq", label: "FAQ" },
    { to: "/careers", label: t("Careers", "Karier") },
    { to: "/contact", label: t("Contact & Brief", "Kontak & Brief") },
  ];

  const waMessage =
    lang === "id"
      ? "Halo Kelarin Consulting, saya ingin konsultasi proyek website."
      : "Hi Kelarin Consulting, I'd like to discuss a website or digital system project.";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY.email);
      setCopiedEmail(true);
      toast.success(t("Email copied to clipboard", "Email berhasil disalin"));
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      toast.error(
        t("Could not copy email automatically", "Gagal menyalin email"),
      );
    }
  };

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#0F1218] text-[#CFCFCF]">
      {/* Crisp stepped pixel accent seam along top edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none flex w-full items-center justify-end gap-1.5 overflow-hidden px-4 pt-0 sm:px-5"
      >
        <div className="flex -translate-y-px items-start gap-1.5">
          <span className="h-1.5 w-1.5 bg-[#4ED5F0]/45" />
          <span className="h-1.5 w-1.5 bg-transparent" />
          <span className="h-1.5 w-1.5 bg-[#4ED5F0]" />
          <span className="h-1.5 w-1.5 bg-[#14181F]" />
          <span className="h-1.5 w-1.5 bg-[#EF8263]" />
          <span className="h-1.5 w-6 bg-[#14181F]" />
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 pb-8 pt-10 sm:px-6 sm:pb-10 sm:pt-14">
        {/* Clean Editorial Closing CTA Row */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-10 sm:flex-row sm:items-end sm:pb-12">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#4ED5F0]">
              {t("Start a Conversation", "Mulai Diskusi")}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F1F3F5] sm:text-3xl">
              {t(
                "Ready to turn your next idea into a reliable system?",
                "Siap wujudkan proyek berikutnya jadi sistem yang rapi?",
              )}
            </h2>
          </div>

          <div className="flex w-full flex-wrap items-center gap-2.5 sm:w-auto sm:shrink-0">
            <a
              href={buildWhatsAppUrl(waMessage)}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#F1F3F5] px-5 py-2.5 text-xs font-bold text-[#14181F] transition-colors duration-300 hover:bg-[#4ED5F0] sm:flex-none"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{t("Chat on WhatsApp", "Chat WhatsApp")}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <Link
              to="/contact"
              className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-white/[0.05] px-5 py-2.5 text-xs font-semibold text-[#CFCFCF] transition hover:bg-white/10 hover:text-white sm:flex-none"
            >
              {t("Send a brief", "Kirim brief")}
            </Link>
          </div>
        </div>

        {/* Main Columns */}
        <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 sm:gap-10 sm:py-14 lg:grid-cols-4 lg:gap-12">
          {/* Brand column */}
          <div className="min-w-0 lg:col-span-1">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-[#F1F3F5] transition-opacity hover:opacity-90"
            >
              <KelarinLogoMark className="h-8 w-8 shrink-0 rounded-lg" />
              <span className="text-base tracking-tight">
                <span className="font-bold text-white">Kelarin</span>{" "}
                <span className="font-normal text-[#CFCFCF]/75">
                  Consulting
                </span>
              </span>
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-[#8E98A8]">
              {t(
                "Technology partner for businesses, organizations, and academic institutions building reliable digital systems.",
                "Mitra teknologi untuk bisnis, organisasi, dan institusi akademik dalam membangun sistem digital yang andal.",
              )}
            </p>
          </div>

          {/* Company Links */}
          <div className="min-w-0">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F1F3F5]">
              <span className="font-mono text-[10px] font-normal text-[#7D8798]">
                01
              </span>
              {t("Company", "Perusahaan")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#8E98A8]">
              {companyLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-1 transition-all duration-200 hover:translate-x-0.5 hover:text-[#4ED5F0]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div className="min-w-0">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F1F3F5]">
              <span className="font-mono text-[10px] font-normal text-[#7D8798]">
                02
              </span>
              {t("Resources", "Sumber Daya")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#8E98A8]">
              {resourceLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-1 transition-all duration-200 hover:translate-x-0.5 hover:text-[#4ED5F0]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={COMPANY.portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1 transition-all duration-200 hover:translate-x-0.5 hover:text-[#4ED5F0]"
                >
                  <span>{t("Founder Portfolio", "Portofolio Founder")}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="min-w-0">
            <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F1F3F5]">
              <span className="font-mono text-[10px] font-normal text-[#7D8798]">
                03
              </span>
              {t("Direct Contact", "Kontak Langsung")}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#8E98A8]">
              <li>
                <a
                  href={buildWhatsAppUrl(waMessage)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex max-w-full items-center gap-2.5 transition hover:text-[#4ED5F0]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#4ED5F0]" />
                  <span className="truncate">{COMPANY.whatsappDisplay}</span>
                </a>
              </li>
              <li className="flex min-w-0 items-center gap-2">
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="inline-flex min-w-0 items-center gap-2.5 transition hover:text-[#4ED5F0]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#EF8263]" />
                  <span className="truncate">{COMPANY.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={t("Copy email address", "Salin alamat email")}
                  title={t("Copy email", "Salin email")}
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/[0.04] text-[#7D8798] transition hover:bg-white/10 hover:text-[#4ED5F0]"
                >
                  {copiedEmail ? (
                    <Check className="h-3 w-3 text-[#4ED5F0]" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                </button>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9BA4B5]" />
                <span className="break-words">{COMPANY.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Metadata Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#7D8798] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {COMPANY.name}.{" "}
            {t("All rights reserved.", "Hak cipta dilindungi.")}
          </p>
        </div>
      </div>
    </footer>
  );
};
