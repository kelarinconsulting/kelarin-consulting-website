import { useEffect, useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Command,
  ExternalLink,
  Layers3,
  Menu,
  Plus,
  Send,
  X,
} from "lucide-react";
import {
  ADDONS,
  BRAND,
  formatIDR,
  LIVE_PROJECTS,
  REPO_ONLY_PROJECTS,
  SERVICES,
  WHATSAPP_NUMBER,
  type Project,
  type Service,
} from "./data";

const wa = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const faqs = [
  [
    "What is included in the project price?",
    "Each package lists its core scope and deliverables. Final pricing may change when the brief requires additional pages, integrations, or workflows. We confirm the scope before work begins.",
  ],
  [
    "Will I own the source code?",
    "Yes. The agreed handover includes the project source code and setup notes. Third-party services, paid themes, and external licenses remain subject to their own terms.",
  ],
  [
    "Can you work with an existing website or system?",
    "Yes. We can review an existing codebase, improve its interface, fix issues, or extend its functionality after a short technical assessment.",
  ],
  [
    "Do you help with student projects?",
    "Yes. Academic support covers implementation and technical artifacts. The scope is agreed transparently and should follow your institution’s academic integrity rules.",
  ],
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <span className="eyebrow-dot" />
      {children}
    </div>
  );
}

function SectionHead({
  num,
  kicker,
  title,
  body,
}: {
  num: string;
  kicker: string;
  title: React.ReactNode;
  body?: string;
}) {
  return (
    <div className="section-head">
      <div className="section-index">
        <span>{num}</span>
        <span>{kicker}</span>
      </div>
      <div>
        <h2>{title}</h2>
        {body && <p className="section-intro">{body}</p>}
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  onBrief,
  onDetails,
}: {
  project: Project;
  index: number;
  onBrief: (s: string) => void;
  onDetails: (p: Project) => void;
}) {
  const [imgError, setImgError] = useState(false);

  // Gunakan gambar dari data.ts, atau fallback otomatis ke screenshot live demo jika demoUrl ada
  const previewImage =
    project.image ||
    (project.demoUrl
      ? `https://s0.wp.com/mshots/v1/${encodeURIComponent(project.demoUrl)}?w=1200`
      : undefined);

  const hasValidImage = Boolean(previewImage) && !imgError;

  return (
    <article className="project-card">
      <div className="project-topline">
        <span className="mono">
          {project.codeTag || `LIVE / 0${index + 1}`}
        </span>
        <span className="status">
          <i /> {project.statusBadge || "LIVE PROJECT"}
        </span>
      </div>

      <div className="project-preview">
        <div className="preview-bar">
          <span />
          <span />
          <span />
          <b>{project.id}.kelarin.studio</b>
          <ArrowUpRight size={13} />
        </div>

        {hasValidImage ? (
          <div className="preview-media">
            <img
              src={previewImage}
              alt={`${project.title} preview`}
              loading="lazy"
              onError={() => setImgError(true)}
            />
            <span className="preview-badge-overlay">
              {project.previewLabel || "DIGITAL EXPERIENCE / CASE STUDY"}
            </span>
          </div>
        ) : (
          <div className="preview-content">
            <div className="preview-mark">
              {project.id === "mahligai"
                ? "M."
                : project.id === "kopi"
                  ? "K."
                  : project.id === "laporruta"
                    ? "LR"
                    : project.id === "ojlite"
                      ? "OJ"
                      : project.id === "sungclip"
                        ? "SC"
                        : project.id === "sipresi"
                          ? "SP"
                          : "SL"}
            </div>
            <div className="preview-lines">
              <span />
              <span />
              <span />
            </div>
            <div className="preview-label">
              {project.previewLabel || "DIGITAL EXPERIENCE / CASE STUDY"}
            </div>
            <div className="preview-grid">
              <i />
              <i />
              <i />
            </div>
          </div>
        )}
      </div>

      <div className="project-info">
        <div className="project-meta">
          <span className="mono">{project.subtitle}</span>
          <span className="mono">0{index + 1}</span>
        </div>
        <h3>{project.title}</h3>
        {project.role && <p className="project-role">{project.role}</p>}
        <p className="project-desc">{project.subtitle}</p>
        <div className="tags">
          {project.stack.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        {project.highlights.length > 0 && (
          <button className="text-link" onClick={() => onDetails(project)}>
            Engineering highlights <ArrowUpRight size={14} />
          </button>
        )}
        <div className="project-actions">
          {project.demoUrl && (
            <a
              className="button button-light"
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
            >
              Live demo <ExternalLink size={14} />
            </a>
          )}
          <a
            className="button button-ghost"
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
          >
            Source code <ArrowUpRight size={14} />
          </a>
          <button
            className="icon-button"
            aria-label="Request similar build"
            onClick={() => onBrief(`A project similar to ${project.title}`)}
          >
            <ArrowUpRight size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function App() {
  const [track, setTrack] = useState<"Business" | "Student">("Business");
  const [category, setCategory] = useState("All");
  const [brief, setBrief] = useState<string[]>([]);
  const [drawer, setDrawer] = useState(false);
  const [detail, setDetail] = useState<Service | null>(null);
  const [projectDetail, setProjectDetail] = useState<Project | null>(null);
  const [faq, setFaq] = useState<number | null>(0);
  const [projectTab, setProjectTab] = useState<
    "Client work" | "Engineering archive"
  >("Client work");
  const [selectedService, setSelectedService] = useState("landing");
  const [addons, setAddons] = useState<string[]>([]);
  const [rush, setRush] = useState(1);
  const [mobileNav, setMobileNav] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  // Deteksi scroll agar navbar bergeser naik ke posisi fixed atas saat announcement bar terlewati
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Kunci scroll halaman & dukung tombol ESC saat modal/drawer terbuka
  useEffect(() => {
    const isOverlayOpen = Boolean(drawer || detail || projectDetail);
    document.body.style.overflow = isOverlayOpen ? "hidden" : "";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawer(false);
        setDetail(null);
        setProjectDetail(null);
        setMobileNav(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawer, detail, projectDetail]);

  const visibleServices = useMemo(
    () =>
      SERVICES.filter(
        (s) =>
          s.track === track && (category === "All" || s.category === category),
      ),
    [track, category],
  );

  const activeService =
    SERVICES.find((s) => s.id === selectedService) || SERVICES[0];

  const total = Math.round(
    (activeService.base +
      ADDONS.filter((a) => addons.includes(a.id)).reduce(
        (n, a) =>
          n +
          (track === "Student" && "studentPrice" in a
            ? a.studentPrice || a.price
            : a.price),
        0,
      )) *
      rush,
  );

  const toggleBrief = (name: string) => {
    setBrief((prev) =>
      prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name],
    );
    setDrawer(true);
  };

  const submitBrief = () => {
    const msg = `Hello Kelarin Consulting, I'd like to discuss a project.\n\nName: ${form.name}\nEmail: ${form.email}\nBrief: ${form.message}\n\nSelected items: ${brief.join(", ") || "To be discussed"}`;
    window.open(wa(msg), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <div className="site-shell">
      <div className="announcement">
        <span className="live-pulse" />
        {BRAND.availability}
        <span className="announcement-right">
          INDEPENDENT DIGITAL STUDIO <b>·</b> JAKARTA, ID
        </span>
      </div>

      <header className={`nav-wrap ${scrolled ? "scrolled" : ""}`}>
        <a
          className="brand"
          href="#top"
          aria-label="Kelarin Consulting home"
          onClick={() => setMobileNav(false)}
        >
          <span className="brand-mark">
            <img
              src="/logo.jpg"
              alt="Kelarin Consulting Logo"
              className="brand-logo"
            />
          </span>
          <span>
            KELARIN<span className="brand-light">CONSULTING</span>
          </span>
        </a>

        <button
          className="mobile-toggle"
          onClick={() => setMobileNav(!mobileNav)}
          aria-label="Toggle navigation"
          aria-expanded={mobileNav}
        >
          {mobileNav ? <X /> : <Menu />}
        </button>

        <nav className={mobileNav ? "nav-links open" : "nav-links"}>
          {[
            ["Services", "#services"],
            ["Work", "#work"],
            ["Approach", "#approach"],
            ["Contact", "#contact"],
          ].map(([l, h]) => (
            <a key={l} href={h} onClick={() => setMobileNav(false)}>
              {l}
            </a>
          ))}
        </nav>

        <button className="nav-cta" onClick={() => setDrawer(true)}>
          Start a project <ArrowUpRight size={15} />
          <span className="brief-count">{brief.length}</span>
        </button>
      </header>

      <main id="top">
        <section className="hero container">
          <div className="hero-top">
            <Eyebrow>Independent digital studio / Est. 2024</Eyebrow>
            <span className="mono hero-coord">06°12' S&nbsp; 106°49' E</span>
          </div>
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker">ENGINEERING DIGITAL EXPERIENCES</p>
              <h1>
                Make digital
                <br />
                work <em>work.</em>
              </h1>
              <p className="hero-lede">
                We design and engineer purposeful digital products — from
                high-performing websites to business-critical systems.
              </p>
              <div className="hero-actions">
                <a className="button button-accent" href="#services">
                  Explore capabilities <ArrowUpRight size={16} />
                </a>
                <a className="button button-outline" href="#work">
                  Selected work <ArrowDownRight size={16} />
                </a>
              </div>
            </div>
            <div className="hero-art">
              <div className="art-top mono">FIG. 001 — SYSTEM STUDY</div>
              <div className="art-orbit orbit-a" />
              <div className="art-orbit orbit-b" />
              <div className="art-core">
                <span>K.</span>
              </div>
              <div className="art-cross cross-a" />
              <div className="art-cross cross-b" />
              <span className="art-label art-label-a">STRUCTURE</span>
              <span className="art-label art-label-b">CLARITY</span>
              <span className="art-label art-label-c">MOTION</span>
              <div className="art-bottom mono">
                <span>DESIGN × ENGINEERING</span>
                <span>001—026</span>
              </div>
            </div>
          </div>
          <div className="hero-bottom">
            <span className="mono">
              SCROLL TO EXPLORE <ArrowDownRight size={13} />
            </span>
            <span className="hero-note">
              Strategy-led. Detail-oriented. Built to last.
            </span>
            <span className="mono">01 / 05</span>
          </div>
        </section>

        <section className="ticker" aria-label="Studio capabilities">
          <div className="ticker-track">
            {[
              "WEB ENGINEERING",
              "PRODUCT DESIGN",
              "SYSTEM ARCHITECTURE",
              "DIGITAL STRATEGY",
              "ACADEMIC TECHNOLOGY",
              "WEB ENGINEERING",
              "PRODUCT DESIGN",
              "SYSTEM ARCHITECTURE",
            ].map((x, i) => (
              <span key={i}>
                {x}
                <b>✳</b>
              </span>
            ))}
          </div>
        </section>

        <section className="section container" id="services">
          <SectionHead
            num="01"
            kicker="WHAT WE DO"
            title={
              <>
                Clarity in strategy.
                <br />
                <span className="muted">Precision in execution.</span>
              </>
            }
            body="A focused set of digital capabilities for teams, businesses, and ambitious builders."
          />
          <div className="catalog-toolbar">
            <div className="track-switch">
              <button
                className={track === "Business" ? "active" : ""}
                onClick={() => {
                  setTrack("Business");
                  setCategory("All");
                }}
              >
                Business & organizations
              </button>
              <button
                className={track === "Student" ? "active" : ""}
                onClick={() => {
                  setTrack("Student");
                  setCategory("All");
                }}
              >
                Students & academic
              </button>
            </div>
            <div className="filters">
              {(track === "Business"
                ? ["All", "Websites", "Applications"]
                : ["All", "Academic"]
              ).map((c) => (
                <button
                  key={c}
                  className={category === c ? "filter active" : "filter"}
                  onClick={() => setCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="service-grid">
            {visibleServices.map((s) => (
              <article className="service-card" key={s.id}>
                <div className="service-card-top">
                  <span className="mono">{s.tag}</span>
                  <button
                    className="round-arrow"
                    aria-label={`Inspect ${s.title}`}
                    onClick={() => setDetail(s)}
                  >
                    <ArrowUpRight size={17} />
                  </button>
                </div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <div className="service-price">
                  <strong>{s.range}</strong>
                  <span>EST. {s.timeline} DAYS</span>
                </div>
                <div className="service-foot">
                  <button className="text-link" onClick={() => setDetail(s)}>
                    Inspect specifications <ArrowUpRight size={14} />
                  </button>
                  <button
                    className="select-link"
                    onClick={() => toggleBrief(s.title)}
                  >
                    Add to brief <Plus size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="calculator-section" id="estimate">
          <div className="container section">
            <SectionHead
              num="02"
              kicker="PROJECT PLANNER"
              title={
                <>
                  Scope it out.
                  <br />
                  <span className="muted">See the estimate.</span>
                </>
              }
              body="A practical starting point for your conversation. Every project is scoped and confirmed before kickoff."
            />
            <div className="calculator">
              <div className="calc-controls">
                <div className="calc-label mono">
                  01 / SELECT A BASE PACKAGE
                </div>
                <label className="field-label" htmlFor="package">
                  Project package
                </label>
                <select
                  id="package"
                  value={selectedService}
                  onChange={(e) => {
                    setSelectedService(e.target.value);
                    setTrack(
                      e.target.value.startsWith("student")
                        ? "Student"
                        : "Business",
                    );
                  }}
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>
                <div className="calc-label mono">02 / ADD OPTIONAL SCOPE</div>
                <div className="addon-list">
                  {ADDONS.map((a) => (
                    <label className="addon" key={a.id}>
                      <input
                        type="checkbox"
                        checked={addons.includes(a.id)}
                        onChange={() =>
                          setAddons((v) =>
                            v.includes(a.id)
                              ? v.filter((x) => x !== a.id)
                              : [...v, a.id],
                          )
                        }
                      />
                      <span className="custom-check">
                        <Check size={12} />
                      </span>
                      <span>{a.label}</span>
                      <b>
                        +
                        {formatIDR(
                          activeService.track === "Student" &&
                            "studentPrice" in a
                            ? a.studentPrice || a.price
                            : a.price,
                        )}
                      </b>
                    </label>
                  ))}
                </div>
                <div className="calc-label mono">03 / DELIVERY PREFERENCE</div>
                <div className="rush-options">
                  {[
                    { v: 1, l: "Standard" },
                    { v: 1.25, l: "Priority" },
                    { v: 1.5, l: "Express" },
                  ].map((x) => (
                    <button
                      key={x.v}
                      className={rush === x.v ? "rush active" : "rush"}
                      onClick={() => setRush(x.v)}
                    >
                      {x.l}
                      {x.v > 1 && <small>×{x.v.toFixed(2)}</small>}
                    </button>
                  ))}
                </div>
              </div>
              <div className="calc-result">
                <span className="mono">ESTIMATED PROJECT VALUE</span>
                <div className="calc-amount">{formatIDR(total)}</div>
                <p>
                  Indicative estimate based on the selected package and add-ons.
                  Final scope, timeline, and quote are confirmed after
                  discovery.
                </p>
                <div className="estimate-lines">
                  <div>
                    <span>Base package</span>
                    <b>{formatIDR(activeService.base)}</b>
                  </div>
                  <div>
                    <span>Selected add-ons</span>
                    <b>
                      {formatIDR(
                        ADDONS.filter((a) => addons.includes(a.id)).reduce(
                          (n, a) =>
                            n +
                            (activeService.track === "Student" &&
                            "studentPrice" in a
                              ? a.studentPrice || a.price
                              : a.price),
                          0,
                        ),
                      )}
                    </b>
                  </div>
                  <div>
                    <span>Delivery multiplier</span>
                    <b>×{rush.toFixed(2)}</b>
                  </div>
                </div>
                <button
                  className="button button-accent full"
                  onClick={() => {
                    setBrief((v) =>
                      v.includes(activeService.title)
                        ? v
                        : [
                            ...v,
                            activeService.title,
                            ...ADDONS.filter((a) => addons.includes(a.id)).map(
                              (a) => a.label,
                            ),
                          ],
                    );
                    setDrawer(true);
                  }}
                >
                  Add estimate to project brief <ArrowUpRight size={16} />
                </button>
                <span className="mono estimate-foot">
                  NO OBLIGATION · SUBJECT TO DISCOVERY
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="section container" id="work">
          <SectionHead
            num="03"
            kicker="SELECTED WORK"
            title={
              <>
                Proof in the work.
                <br />
                <span className="muted">Not just the words.</span>
              </>
            }
            body="A selection of shipped digital experiences and engineering systems."
          />
          <div className="project-tabs">
            <div className="tab-switch">
              <button
                className={projectTab === "Client work" ? "active" : ""}
                onClick={() => setProjectTab("Client work")}
              >
                Client & live work <span>02</span>
              </button>
              <button
                className={projectTab === "Engineering archive" ? "active" : ""}
                onClick={() => setProjectTab("Engineering archive")}
              >
                Engineering archive <span>05</span>
              </button>
            </div>
            <span className="mono">2024 — 2026 / PORTFOLIO</span>
          </div>
          <div className="project-grid">
            {(projectTab === "Client work"
              ? LIVE_PROJECTS
              : REPO_ONLY_PROJECTS
            ).map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                index={i}
                onBrief={toggleBrief}
                onDetails={setProjectDetail}
              />
            ))}
          </div>
        </section>

        <section className="approach-section" id="approach">
          <div className="container section">
            <SectionHead
              num="04"
              kicker="HOW WE WORK"
              title={
                <>
                  A considered process.
                  <br />
                  <span className="muted">A dependable outcome.</span>
                </>
              }
              body="Good work comes from asking better questions, making deliberate decisions, and keeping the process transparent."
            />
            <div className="process-grid">
              {[
                [
                  "01",
                  "Discovery & specification",
                  "We align on the problem, audience, priorities, and a realistic definition of done.",
                ],
                [
                  "02",
                  "UI/UX & system architecture",
                  "We map the experience, data, and technical structure before implementation.",
                ],
                [
                  "03",
                  "Agile build & integration",
                  "We build in focused iterations, share progress, and validate the details that matter.",
                ],
                [
                  "04",
                  "Deployment & handover",
                  "We launch, document, and hand over the agreed source code and operating notes.",
                ],
              ].map(([n, t, d]) => (
                <article className="process-card" key={n}>
                  <span className="mono">{n} / PROCESS</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                  <ArrowUpRight size={17} />
                </article>
              ))}
            </div>
            <div className="stack-row">
              <span className="mono">TOOLS & TECHNOLOGIES</span>
              <div>
                {[
                  "React",
                  "TypeScript",
                  "Tailwind CSS",
                  "Node.js",
                  "Go",
                  "PostgreSQL",
                  "Redis",
                  "REST APIs",
                  "Figma",
                  "Git",
                ].map((x) => (
                  <span key={x}>{x}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section container faq-section">
          <SectionHead
            num="05"
            kicker="GOOD TO KNOW"
            title={
              <>
                A few useful
                <br />
                <span className="muted">answers upfront.</span>
              </>
            }
          />
          <div className="faq-list">
            {faqs.map(([q, a], i) => (
              <div className="faq-item" key={q}>
                <button onClick={() => setFaq(faq === i ? null : i)}>
                  <span className="mono">0{i + 1}</span>
                  <b>{q}</b>
                  <Plus className={faq === i ? "rotated" : ""} size={18} />
                </button>
                {faq === i && <p>{a}</p>}
              </div>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-inner">
            <div className="contact-copy">
              <Eyebrow>HAVE A GOOD PROBLEM?</Eyebrow>
              <h2>
                Let's make
                <br />
                it <em>work.</em>
              </h2>
              <p>
                Tell us what you're building, fixing, or figuring out. We'll
                take it from there.
              </p>
              <a className="contact-email" href={`mailto:${BRAND.email}`}>
                {BRAND.email}
                <ArrowUpRight size={15} />
              </a>
            </div>
            <form
              className="contact-form"
              onSubmit={(e) => {
                e.preventDefault();
                submitBrief();
              }}
            >
              <label>
                Your name
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Name"
                />
              </label>
              <label>
                Email address
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="kelarinconsulting@gmail.com"
                />
              </label>
              <label>
                Tell us about the project
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="A little context goes a long way..."
                />
              </label>
              <button className="button button-accent full" type="submit">
                Send project enquiry <Send size={15} />
              </button>
              {sent && (
                <p className="form-note">
                  Your WhatsApp enquiry was opened in a new tab. Thank you.
                </p>
              )}
              <span className="mono form-privacy">
                YOUR DETAILS ARE ONLY USED TO RESPOND TO THIS ENQUIRY.
              </span>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <a className="brand" href="#top">
              <span className="brand-mark">
                <img
                  src="/logo.jpg"
                  alt="Kelarin Consulting Logo"
                  className="brand-logo"
                />
              </span>
              <span>
                KELARIN<span className="brand-light">CONSULTING</span>
              </span>
            </a>
            <p>
              Independent digital studio
              <br />
              Jakarta, Indonesia
            </p>
            <a className="footer-up" href="#top">
              BACK TO TOP <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="footer-bottom">
            <span className="mono">
              © 2026 KELARIN CONSULTING. ALL RIGHTS RESERVED.
            </span>
            <span className="mono">
              DIGITAL SYSTEMS / WEB ENGINEERING / ACADEMIC TECH
            </span>
            <div>
              <a href={`mailto:${BRAND.email}`}>EMAIL</a>
              <a
                href={wa("Hello Kelarin Consulting.")}
                target="_blank"
                rel="noreferrer"
              >
                WHATSAPP ↗
              </a>
            </div>
          </div>
        </div>
      </footer>

      {detail && (
        <div
          className="overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setDetail(null);
          }}
        >
          <div className="modal">
            <button
              className="modal-close"
              onClick={() => setDetail(null)}
              aria-label="Close"
            >
              <X />
            </button>
            <Eyebrow>{detail.tag}</Eyebrow>
            <h2>{detail.title}</h2>
            <p>{detail.description}</p>
            <div className="modal-price">{detail.range}</div>
            <ul>
              {detail.features.map((f) => (
                <li key={f}>
                  <Check size={15} />
                  {f}
                </li>
              ))}
            </ul>
            <div className="modal-meta">
              <span>{detail.stack}</span>
              <span>Approx. {detail.timeline} days</span>
            </div>
            <button
              className="button button-accent full"
              onClick={() => {
                toggleBrief(detail.title);
                setDetail(null);
              }}
            >
              Add package to brief <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      )}

      {projectDetail && (
        <div
          className="overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setProjectDetail(null);
          }}
        >
          <div className="modal">
            <button
              className="modal-close"
              onClick={() => setProjectDetail(null)}
              aria-label="Close"
            >
              <X />
            </button>
            <Eyebrow>{projectDetail.statusBadge || "PROJECT DETAILS"}</Eyebrow>
            <h2>{projectDetail.title}</h2>
            <p>{projectDetail.role}</p>
            <ul>
              {projectDetail.highlights.map((h) => (
                <li key={h}>
                  <Check size={15} />
                  {h}
                </li>
              ))}
            </ul>
            <div className="tags">
              {projectDetail.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <a
              className="button button-accent full"
              href={projectDetail.repoUrl}
              target="_blank"
              rel="noreferrer"
            >
              View source repository <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      )}

      {drawer && (
        <div
          className="overlay drawer-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setDrawer(false);
          }}
        >
          <aside className="brief-drawer">
            <div className="drawer-head">
              <div>
                <Eyebrow>PROJECT WORKSPACE</Eyebrow>
                <h2>
                  Your project brief <span>({brief.length})</span>
                </h2>
              </div>
              <button
                className="modal-close"
                onClick={() => setDrawer(false)}
                aria-label="Close"
              >
                <X />
              </button>
            </div>
            <p className="drawer-intro">
              Collect the services and ideas you'd like to discuss. Nothing is
              booked until we confirm the scope together.
            </p>
            <div className="brief-items">
              {brief.length === 0 ? (
                <div className="empty-brief">
                  <Layers3 size={26} />
                  <b>Your brief is clear for now.</b>
                  <span>Add a package or project to start.</span>
                </div>
              ) : (
                brief.map((b, i) => (
                  <div className="brief-item" key={`${b}-${i}`}>
                    <span className="mono">0{i + 1}</span>
                    <b>{b}</b>
                    <button
                      aria-label={`Remove ${b}`}
                      onClick={() =>
                        setBrief((v) => v.filter((_, j) => j !== i))
                      }
                    >
                      <X size={15} />
                    </button>
                  </div>
                ))
              )}
            </div>
            <div className="drawer-bottom">
              <button
                className="button button-accent full"
                onClick={() => {
                  setDrawer(false);
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Continue to enquiry <ArrowUpRight size={15} />
              </button>
              <button className="clear-brief" onClick={() => setBrief([])}>
                Clear brief
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
