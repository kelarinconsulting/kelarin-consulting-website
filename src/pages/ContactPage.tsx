import React, { useState } from "react";
import { Copy, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { VantaBackdrop } from "@/components/effects/VantaBackdrop";
import { LottieBadge } from "@/components/effects/LottieBadge";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { COMPANY } from "@/data/company";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "@/context/LanguageContext";

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    whatsapp: "",
    clientType: "Business / UMKM",
    service: "Standard Company Profile",
    budget: "Rp1.300.000 – Rp2.000.000",
    message: "",
  });

  const copyText = async (val: string, label: string) => {
    try {
      await navigator.clipboard.writeText(val);
      toast.success(`${label} ${t("copied!", "disalin!")}`);
    } catch {
      toast.info(val);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      toast.error(
        t(
          "Please enter your name and project brief.",
          "Mohon isi nama dan ringkasan kebutuhan proyek.",
        ),
      );
      return;
    }
    setSubmitted(true);
    toast.success(
      t(
        "Brief prepared! You can also launch WhatsApp directly.",
        "Brief siap! Anda juga bisa langsung kirim lewat WhatsApp.",
      ),
    );
  };

  const waHref = buildWhatsAppUrl(
    `Halo Kelarin Consulting!\n\nNama: ${form.name || "-"}\nTipe: ${form.clientType}\nLayanan: ${form.service}\nBudget: ${form.budget}\nEmail: ${form.email || "-"}\n\nDetail Proyek:\n${form.message || "-"}`,
  );

  return (
    <div className="min-h-screen bg-[#14181F] text-[#F1F3F5]">
      <VantaBackdrop className="border-b border-[#CFCFCF]/10 pt-32 pb-16 sm:pt-36">
        <div className="container mx-auto max-w-6xl px-5">
          <Badge variant="cyan" className="mb-4 uppercase">
            {t("Contact Us", "Kontak")}
          </Badge>
          <h1 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
            {t(
              "Start a conversation with zero fluff.",
              "Mulai diskusi proyek tanpa bertele-tele.",
            )}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#CFCFCF]">
            {t(
              "Reach us via WhatsApp for the fastest response, send an email, or submit the structured project brief below.",
              "Hubungi kami lewat WhatsApp untuk balasan tercepat, kirim email, atau isi formulir brief proyek di bawah ini.",
            )}
          </p>
        </div>
      </VantaBackdrop>

      <section className="py-16 sm:py-20">
        <div className="container mx-auto max-w-6xl px-5">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left: Contact Channels & Map */}
            <div className="space-y-5 lg:col-span-5">
              <Card className="p-6">
                <div className="space-y-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <MessageCircle className="mt-0.5 h-5 w-5 text-[#4ED5F0]" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#8E98A8]">
                          WhatsApp / Phone
                        </p>
                        <a
                          href={buildWhatsAppUrl(
                            "Halo Kelarin Consulting, saya ingin diskusi proyek.",
                          )}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-0.5 block text-base font-bold text-[#F1F3F5] hover:text-[#4ED5F0]"
                        >
                          {COMPANY.whatsappDisplay}
                        </a>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        copyText(COMPANY.whatsappDisplay, "WhatsApp")
                      }
                      aria-label="Copy WhatsApp number"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="flex items-start justify-between gap-3 border-t border-white/10 pt-5">
                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-5 w-5 text-[#EF8263]" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#8E98A8]">
                          Direct Call Hours
                        </p>
                        <p className="mt-0.5 text-sm text-[#CFCFCF]">
                          Mon–Sat, 09:00 – 20:00 WIB
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-3 border-t border-white/10 pt-5">
                    <div className="flex items-start gap-3">
                      <Mail className="mt-0.5 h-5 w-5 text-[#4ED5F0]" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#8E98A8]">
                          Company Email
                        </p>
                        <a
                          href={`mailto:${COMPANY.email}`}
                          className="mt-0.5 block text-sm font-semibold text-[#F1F3F5] hover:text-[#4ED5F0]"
                        >
                          {COMPANY.email}
                        </a>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => copyText(COMPANY.email, "Email")}
                      aria-label="Copy email"
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="flex items-start gap-3 border-t border-white/10 pt-5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#EF8263]" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#8E98A8]">
                        Base & Coverage
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#F1F3F5]">
                        {COMPANY.location}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#8E98A8]">
                        {COMPANY.locationNote}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Embedded Google Maps */}
              <div className="overflow-hidden rounded-2xl border border-[#CFCFCF]/14 bg-[#1A2029]">
                <iframe
                  title="Kelarin Consulting Location Map"
                  src={COMPANY.mapsEmbedUrl}
                  className="h-64 w-full border-0 grayscale contrast-125 invert-[0.88] hue-rotate-180"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Right: Project Brief Form */}
            <Card className="p-6 sm:p-8 lg:col-span-7">
              {submitted ? (
                <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
                  <LottieBadge variant="success" size={96} loop={false} />
                  <h2 className="mt-4 text-2xl font-bold text-[#F1F3F5]">
                    {t("Project Brief Ready!", "Brief Proyek Siap Dikirim!")}
                  </h2>
                  <p className="mt-2 max-w-md text-sm text-[#9BA4B5]">
                    {t(
                      "This static frontend does not store emails yet. Tap below to send your pre-formatted brief straight to our WhatsApp for immediate response.",
                      "Form frontend ini belum terhubung ke server email. Klik tombol di bawah untuk mengirim brief terformat langsung ke WhatsApp kami.",
                    )}
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <Button variant="cyan" size="lg" asChild>
                      <a href={waHref} target="_blank" rel="noreferrer">
                        <MessageCircle className="h-4 w-4" />
                        {t(
                          "Send via WhatsApp Now",
                          "Kirim ke WhatsApp Sekarang",
                        )}
                      </a>
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => setSubmitted(false)}
                    >
                      {t("Edit Brief", "Ubah Brief")}
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h2 className="text-2xl font-bold text-[#F1F3F5]">
                      {t(
                        "Project Brief Form",
                        "Formulir Kontak & Brief Proyek",
                      )}
                    </h2>
                    <p className="mt-1 text-xs text-[#8E98A8]">
                      {t(
                        "Fill in the essentials and we will scope the clearest path.",
                        "Isi informasi singkat agar kami dapat menyarankan solusi terbaik.",
                      )}
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block space-y-1.5 text-xs font-semibold text-[#CFCFCF]">
                      <span>{t("Full Name *", "Nama Lengkap *")}</span>
                      <Input
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        placeholder="e.g. Budi Santoso"
                        required
                      />
                    </label>
                    <label className="block space-y-1.5 text-xs font-semibold text-[#CFCFCF]">
                      <span>Email</span>
                      <Input
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="name@company.com"
                      />
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block space-y-1.5 text-xs font-semibold text-[#CFCFCF]">
                      <span>WhatsApp Number</span>
                      <Input
                        value={form.whatsapp}
                        onChange={(e) =>
                          setForm({ ...form, whatsapp: e.target.value })
                        }
                        placeholder="08xx-xxxx-xxxx"
                      />
                    </label>
                    <label className="block space-y-1.5 text-xs font-semibold text-[#CFCFCF]">
                      <span>{t("Client Type", "Kategori Klien")}</span>
                      <select
                        value={form.clientType}
                        onChange={(e) =>
                          setForm({ ...form, clientType: e.target.value })
                        }
                        className="flex h-11 w-full rounded-xl border border-[#CFCFCF]/18 bg-[#12161D] px-3.5 text-sm text-[#F1F3F5] focus:border-[#4ED5F0] focus:outline-none"
                      >
                        <option>Business / UMKM</option>
                        <option>Organization / Agency</option>
                        <option>Student / Academic</option>
                      </select>
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block space-y-1.5 text-xs font-semibold text-[#CFCFCF]">
                      <span>{t("Service Interest", "Layanan Diminati")}</span>
                      <select
                        value={form.service}
                        onChange={(e) =>
                          setForm({ ...form, service: e.target.value })
                        }
                        className="flex h-11 w-full rounded-xl border border-[#CFCFCF]/18 bg-[#12161D] px-3.5 text-sm text-[#F1F3F5] focus:border-[#4ED5F0] focus:outline-none"
                      >
                        <option>Basic Profile (Rp850k–1.4M)</option>
                        <option>Standard Company Profile (Rp1.3M–2M)</option>
                        <option>Pro Custom / CMS</option>
                        <option>
                          Fullstack Web App (Starter/Business/Enterprise)
                        </option>
                        <option>Student / Academic Tech</option>
                      </select>
                    </label>
                    <label className="block space-y-1.5 text-xs font-semibold text-[#CFCFCF]">
                      <span>{t("Estimated Budget", "Estimasi Budget")}</span>
                      <Input
                        value={form.budget}
                        onChange={(e) =>
                          setForm({ ...form, budget: e.target.value })
                        }
                      />
                    </label>
                  </div>

                  <label className="block space-y-1.5 text-xs font-semibold text-[#CFCFCF]">
                    <span>
                      {t(
                        "Project Details & Timeline *",
                        "Ceritakan Kebutuhan & Target Rilis *",
                      )}
                    </span>
                    <Textarea
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder={t(
                        "Tell us about your website goals, key features, or reference links...",
                        "Jelaskan tujuan website, fitur yang dibutuhkan, atau tautan referensi...",
                      )}
                      required
                    />
                  </label>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <Button type="submit" variant="cyan" size="lg">
                      <Send className="h-4 w-4" />
                      {t("Prepare Brief", "Kirim Brief")}
                    </Button>
                    <Button variant="outline" size="lg" asChild>
                      <a href={waHref} target="_blank" rel="noreferrer">
                        <MessageCircle className="h-4 w-4" />
                        {t("Direct WhatsApp", "Langsung WhatsApp")}
                      </a>
                    </Button>
                  </div>
                </form>
              )}
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};
