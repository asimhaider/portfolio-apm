"use client";
import { useState, useEffect, useRef } from "react";
// ── Data ──────────────────────────────────────────────────────────────────────

const PROJECTS = [
  {
    id: 1, type: "APM", badge: "badge-amber",
    title: "FunnelFix", sub: "Onboarding Funnel Optimization",
    year: "2025",
    desc: "Analyzed user onboarding journey to identify drop-offs and improve activation rates. Used funnel analysis and behavioral insights to recommend high-impact improvements.",
    metrics: ["↓ 40% onboarding drop-off (simulated)", "Built end-to-end funnel analysis", "↑ 18% user activation (projected)"],
    tags: ["Analytics", "Funnel Optimization", "KPI Tracking", "Product Thinking"],
    accent: "#F59E0B",
  },
  {
    id: 2, type: "APM", badge: "badge-amber",
    title: "ChatFlow", sub: "Messaging Experience Redesign",
    year: "2025",
    desc: "Redesigned group messaging experience for a social chat app to reduce clutter and improve conversation clarity. Conducted user research, mapped pain points, and proposed scalable UX solutions.",
    metrics: ["↓ 35% message confusion in group chats", "15+ user interviews conducted", "↑ 20% feature adoption (projected)"],
    tags: ["User Research", "UX Design", "Feature Strategy", "Messaging Systems"],
    accent: "#F59E0B",
  },
  {
    id: 3, type: "APM", badge: "badge-amber",
    title: "StudySync", sub: "Student Productivity MVP",
    year: "2025",
    desc: "Built a lightweight productivity web app for students to manage tasks and study habits. Focused on MVP development, prioritization, and clean user experience.",
    metrics: ["Designed and shipped core MVP features", "Defined user personas and use cases", "Prioritized features using impact vs effort"],
    tags: ["MVP Development", "Prioritization", "User Flows", "React"],
    accent: "#F59E0B",
  },
  // {
  //   id: 4, type: "APM", badge: "badge-amber",
  //   title: "DevSync", sub: "PM–Engineering Collaboration Tool",
  //   year: "2023",
  //   desc: "Identified and solved the communication breakdown between PMs and engineers. Built a lightweight spec-to-ticket bridge tool — from 0 to 1, concept through launch.",
  //   metrics: ["0→1 product build", "↓ 40% ticket clarification requests", "Adopted by 3 internal teams"],
  //   tags: ["0→1 Build", "Internal Tool", "Discovery", "Spec Writing"],
  //   accent: "#F59E0B",
  // },
  {
    id: 4, type: "Web", badge: "badge-purple",
    title: "Archetype UI", sub: "Design System & Component Library",
    year: "2023",
    desc: "Built a comprehensive React design system with 50+ accessible components, documented with Storybook and TypeScript generics. Adopted across 3 internal teams.",
    metrics: ["50+ components", "3 teams adopted", "100% TypeScript"],
    tags: ["React", "TypeScript", "Storybook", "Accessibility"],
    accent: "#A78BFA",
  },
  {
    id: 5, type: "Web", badge: "badge-purple",
    title: "ClearSpend", sub: "Personal Finance Web App",
    year: "2022",
    desc: "Full-stack personal finance tracker with real-time budget visualization, ML-based expense categorization, and exportable monthly reports.",
    metrics: ["Full-stack Next.js + Node", "Real-time charts (Chart.js)", "PWA + mobile-responsive"],
    tags: ["Next.js", "Node.js", "PostgreSQL", "TailwindCSS"],
    accent: "#A78BFA",
  },
];

const PM_SKILLS = [
  { name: "Product Strategy", pct: 90 },
  { name: "User Research & Interviews", pct: 88 },
  { name: "PRD Writing & Spec", pct: 92 },
  { name: "Agile / Scrum", pct: 85 },
  { name: "Sprint Planning, Backlog Grooming", pct: 80 },
  { name: "Stakeholder Management", pct: 83 },
  { name: "A/B Testing", pct: 77 },
  { name: "Wireframing / Figma", pct: 81 },
];

const WEB_SKILLS = [
  { name: "React / Next.js", pct: 88 },
  { name: "TypeScript", pct: 83 },
  { name: "Tailwind CSS", pct: 91 },
  { name: "Node.js / Express", pct: 76 },
  { name: "SQL / PostgreSQL", pct: 72 },
  { name: "Git / GitHub", pct: 87 },
  { name: "Figma", pct: 84 },
  { name: "REST APIs", pct: 80 },
];

const EXPERIENCES = [
  {
    role: "Associate Product Manager - Intern",
    company: "Skill Starter IND",
    period: "June 2025 - Decemner 2025",
    current: false,
    desc: "Driving product strategy for two B2B SaaS products. Manage quarterly roadmaps, lead discovery sprints, and represent the voice of the user in every engineering decision.",
    highlights: ["4 major features shipped", "18% churn reduction", "Cross-functional team of 9"],
  },
  {
    role: "Frontend Developer",
    company: "Webtrix Digital Solutions",
    period: "January 2022 – October 2023",
    current: false,
    desc: "Built production-grade UIs in React and Next.js for 12+ client projects. Worked alongside PMs daily — which sparked my transition into product management.",
    highlights: ["7+ client projects", "Introduced TypeScript", "Mentored 2 junior devs"],
  },
  {
    role: "Web Developer Intern",
    company: "Growth Guide",
    period: "August 2021 - December 2021",
    current: false,
    desc: "Developed and shipped the company website and an internal operations dashboard. First exposure to product thinking through close collaboration with the founding team.",
    highlights: ["Launched company website", "Built internal dashboard", "Agile from day 1"],
  },
];

const MARQUEE_ITEMS = [
  "Product Strategy", "User Research", "PRD Writing", "React", "Next.js",
  "TypeScript", "Agile / Scrum", "A/B Testing", "Mixpanel", "Design Thinking",
  "Roadmapping", "TailwindCSS", "Figma", "Data Analytics", "Stakeholder Mgmt",
];

// ── Component ─────────────────────────────────────────────────────────────────

export default function Portfolio() {
  const [mouse, setMouse] = useState({ x: -100, y: -100 });
  const [ring, setRing]   = useState({ x: -100, y: -100 });
  const [scrolled, setScrolled] = useState(false);
  const [filter, setFilter]     = useState("All");
  const [skillsVisible, setSkillsVisible] = useState(false);
  const skillsRef = useRef(null);

  // Mouse tracking
  // useEffect(() => {
  //   const mv = (e) => {
  //     setMouse({ x: e.clientX, y: e.clientY });
  //     setTimeout(() => setRing({ x: e.clientX, y: e.clientY }), 90);
  //   };
  //   window.addEventListener("mousemove", mv);
  //   return () => window.removeEventListener("mousemove", mv);
  // }, []);

  // Scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reveal observer
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal, .reveal-left").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [filter]); // re-run when filter changes (new cards appear)

  // Skills observer
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setSkillsVisible(true); },
      { threshold: 0.25 }
    );
    if (skillsRef.current) obs.observe(skillsRef.current);
    return () => obs.disconnect();
  }, []);

  const filtered = filter === "All" ? PROJECTS : PROJECTS.filter(p => p.type === filter);

  const NAV = ["About", "Projects", "Skills", "Experience", "Contact"];

  return (
    <div className="grain-overlay" style={{ minHeight: "100vh" }}>
      {/* <GlobalStyles /> */}

      {/* Cursors */}
      <div className="cursor-dot"  style={{ left: mouse.x, top: mouse.y }} />
      <div className="cursor-ring" style={{ left: ring.x, top: ring.y }} />

      {/* ── NAV ── */}
      <nav className="nav-glass" style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        transition: "border-color 0.4s, padding 0.4s",
        padding: scrolled ? "1rem 2rem" : "1.4rem 2rem",
      }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <a href="#home" style={{ fontFamily: "Fraunces, serif", fontSize: "1.4rem", fontWeight: 900, color: "var(--text)", textDecoration: "none", letterSpacing: "-0.02em" }}>
            Asim<span style={{ color: "var(--accent)" }}>.</span>
          </a>
          <div style={{ display: "flex", alignItems: "center", gap: "2.5rem" }}>
            {NAV.map(n => (
              <a key={n} href={`#${n.toLowerCase()}`} className="underlink"
                 style={{ color: "var(--muted)", fontSize: "13px", fontWeight: 500, letterSpacing: "0.02em", transition: "color 0.2s" }}
                 onMouseEnter={e => e.target.style.color = "var(--text)"}
                 onMouseLeave={e => e.target.style.color = "var(--muted)"}>
                {n}
              </a>
            ))}
            <a href="#contact" className="btn-primary" style={{ padding: "8px 20px", fontSize: "13px" }}>
              Hire Me
            </a>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "0 2rem", maxWidth: 1180, margin: "0 auto", position: "relative" }}>
        {/* Glow orbs */}
        <div className="glow-orb" style={{ width: 500, height: 500, background: "rgba(110,231,183,0.06)", top: "10%", right: "-100px", animationDelay: "0s" }} />
        <div className="glow-orb" style={{ width: 300, height: 300, background: "rgba(167,139,250,0.05)", bottom: "20%", right: "20%", animationDelay: "3s" }} />

        <div style={{ position: "relative", zIndex: 1, paddingTop: 120 }}>
          <div className="fade-in" style={{ animationDelay: "0.1s", marginBottom: "1.5rem" }}>
            <span className="badge-green">
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)", display: "inline-block", marginRight: 6, animation: "blink 1.5s ease infinite" }} />
              Available for APM roles
            </span>
          </div>

          <h1 style={{ fontFamily: "Fraunces, serif", lineHeight: "0.9", letterSpacing: "-0.035em", marginBottom: "2rem" }}>
            {[
              { text: "Asim Haider", delay: "0.1s", color: "var(--text)", size: "clamp(3.5rem,8.5vw,7.5rem)" },
              { text: "Product", delay: "0.25s", color: "var(--accent)", size: "clamp(3.5rem,8.5vw,7.5rem)" },
              { text: "Maker.", delay: "0.4s", color: "var(--text)", size: "clamp(3.5rem,8.5vw,7.5rem)" },
            ].map(({ text, delay, color, size }) => (
              <div key={text} style={{ overflow: "hidden" }}>
                <div className="hero-word" style={{ animationDelay: delay }}>
                  <span style={{ color, fontSize: size, display: "block", animationDelay: delay }}>{text}</span>
                </div>
              </div>
            ))}
          </h1>

          <p className="fade-in" style={{
            animationDelay: "0.7s", maxWidth: 520, color: "var(--muted)",
            fontSize: "1.05rem", lineHeight: "1.75", fontWeight: 300, marginBottom: "2.5rem",
          }}>
            Associate Product Manager with a frontend engineering background.
            I bridge the gap between users, data, and engineering to ship products that matter.
          </p>

          <div className="fade-in" style={{ animationDelay: "0.9s", display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "3.5rem" }}>
            <a href="#projects" className="btn-primary">View Projects →</a>
            <a href="#contact"  className="btn-ghost">Get in Touch</a>
          </div>

          {/* Social */}
          <div className="fade-in" style={{ animationDelay: "1.1s", display: "flex", gap: "2rem" }}>
            {[
              // { label: "GitHub",   href: "https://github.com" },
              { label: "LinkedIn", href: "https://linkedin.com/in/asimhaider" },
              { label: "Resume",   href: "#" },
            ].map(({ label, href }) => (
              <a key={label} href={href} className="underlink"
                 style={{ color: "var(--muted)", fontSize: "13px", fontWeight: 500, transition: "color 0.2s" }}
                 onMouseEnter={e => e.target.style.color = "var(--accent)"}
                 onMouseLeave={e => e.target.style.color = "var(--muted)"}>
                {label} ↗
              </a>
            ))}
          </div>
        </div>

        {/* Scroll cue */}
        <div style={{ position: "absolute", bottom: "3rem", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 10, letterSpacing: "0.12em", color: "var(--muted)", textTransform: "uppercase" }}>scroll</span>
          <div style={{ width: 1, height: 44, background: "var(--border)", position: "relative", overflow: "hidden" }}>
            <div className="scroll-line" style={{ position: "absolute", inset: 0, background: "var(--accent)" }} />
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div style={{ padding: "1.5rem 0", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", overflow: "hidden", background: "var(--bg2)" }}>
        <div className="marquee-inner">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} style={{
              fontSize: 12, fontWeight: 500, letterSpacing: "0.08em",
              textTransform: "uppercase", paddingRight: "3rem",
              color: i % 4 === 0 ? "var(--accent)" : i % 4 === 2 ? "var(--accent3)" : "var(--muted)",
            }}>
              {item}
              <span style={{ color: "var(--border)", marginLeft: "3rem", fontSize: 8 }}>◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── ABOUT ── */}
      <section id="about" style={{ padding: "8rem 2rem", maxWidth: 1180, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: "6rem", alignItems: "center" }}>
          {/* Left – Visual */}
          <div className="reveal-left" style={{ position: "relative" }}>
            <div style={{ aspectRatio: "3/4", background: "var(--bg2)", border: "1px solid var(--border)", position: "relative", overflow: "hidden" }}>
              {/* Abstract portrait */}
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(110,231,183,0.04) 0%, rgba(167,139,250,0.04) 100%)" }} />
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Fraunces, serif", fontSize: "7rem", fontWeight: 900, color: "rgba(110,231,183,0.12)", letterSpacing: "-0.05em" }}>AK</div>
              {/* Corner accent */}
              <div style={{ position: "absolute", top: 0, left: 0, width: 60, height: 3, background: "var(--accent)" }} />
              <div style={{ position: "absolute", top: 0, left: 0, width: 3, height: 60, background: "var(--accent)" }} />
              <div style={{ position: "absolute", bottom: 0, right: 0, width: 60, height: 3, background: "var(--accent3)" }} />
              <div style={{ position: "absolute", bottom: 0, right: 0, width: 3, height: 60, background: "var(--accent3)" }} />
            </div>
            {/* Floating stat */}
            <div style={{ position: "absolute", bottom: "2rem", right: "-2rem", background: "var(--bg)", border: "1px solid var(--border)", padding: "1rem 1.25rem" }}>
              <div style={{ fontFamily: "Fraunces, serif", fontSize: "2rem", fontWeight: 900, color: "var(--accent)", lineHeight: 1 }}>2+</div>
              <div style={{ fontSize: 11, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginTop: 4 }}>Years Exp.</div>
            </div>
          </div>

          {/* Right – Text */}
          <div className="reveal">
            <div style={{ color: "var(--accent)", fontSize: 11, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "0.75rem" }}>About Me</div>
            <h2 style={{ fontFamily: "Fraunces, serif", fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.025em", marginBottom: "1.25rem" }}>
              Builder at the intersection of code and product
            </h2>
            <p style={{ color: "var(--muted)", lineHeight: 1.8, fontWeight: 300, marginBottom: "1rem" }}>
              I started as a frontend developer — shipping interfaces, debugging APIs, talking to designers. But I was always more curious about <em style={{ color: "var(--text)", fontStyle: "italic" }}>why</em> we were building something than how.
            </p>
            <p style={{ color: "var(--muted)", lineHeight: 1.8, fontWeight: 300, marginBottom: "2.5rem" }}>
              That curiosity led me to product management. Now I write PRDs that engineers actually want to read, run user research that surfaces real insights, and ship features that move the metrics that matter.
            </p>

            {/* Stats grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              {[
                { val: "60+", label: "User Interviews" },
                { val: "12",  label: "Features Shipped" },
                { val: "23%", label: "Avg Retention Lift" },
                { val: "3",   label: "Teams Led" },
              ].map(({ val, label }) => (
                <div key={label} className="stat-card" style={{ padding: "1rem 1.25rem" }}>
                  <div style={{ fontFamily: "Fraunces, serif", fontSize: "1.8rem", fontWeight: 900, color: "var(--accent)", lineHeight: 1, marginBottom: 4 }}>{val}</div>
                  <div style={{ fontSize: 11, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" style={{ padding: "6rem 2rem", background: "var(--bg2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div className="reveal" style={{ marginBottom: "3rem", display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <div style={{ color: "var(--accent)", fontSize: 11, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Portfolio</div>
              <h2 style={{ fontFamily: "Fraunces, serif", fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 700, letterSpacing: "-0.025em" }}>Selected Work</h2>
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              {["All", "APM", "Web"].map(f => (
                <button key={f} onClick={() => setFilter(f)} style={{
                  padding: "6px 16px", borderRadius: "100px", fontSize: 12, fontWeight: 500, cursor: "pointer",
                  border: "1px solid", fontFamily: "DM Sans, sans-serif",
                  borderColor: filter === f ? "var(--accent)" : "var(--border)",
                  background: filter === f ? "rgba(110,231,183,0.1)" : "transparent",
                  color: filter === f ? "var(--accent)" : "var(--muted)",
                  transition: "all 0.2s",
                }}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "1.25rem" }}>
            {filtered.map((p, i) => (
              <div key={p.id} className="proj-card reveal" style={{
                transitionDelay: `${i * 0.07}s`,
                padding: "1.75rem",
                "--before-bg": `linear-gradient(135deg, ${p.accent}08 0%, transparent 60%)`,
              }}>
                <style>{`.proj-card:hover::before { background: linear-gradient(135deg, ${p.accent}06 0%, transparent 60%) !important; }`}</style>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.25rem" }}>
                  <span className={p.badge} style={{ fontSize: 10 }}>
                    {p.type === "APM" ? "Product" : "Development"}
                  </span>
                  <span style={{ fontSize: 12, color: "var(--muted)", fontFamily: "monospace" }}>{p.year}</span>
                </div>

                <div style={{ fontFamily: "Fraunces, serif", fontSize: "1.35rem", fontWeight: 700, marginBottom: "0.2rem", letterSpacing: "-0.01em" }}>{p.title}</div>
                <div style={{ fontSize: 12, color: p.accent, fontWeight: 500, marginBottom: "0.9rem", letterSpacing: "0.03em" }}>{p.sub}</div>
                <p style={{ color: "var(--muted)", fontSize: "0.87rem", lineHeight: "1.7", marginBottom: "1.25rem", fontWeight: 300 }}>{p.desc}</p>

                {/* Metrics */}
                <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: "1.25rem" }}>
                  {p.metrics.map(m => (
                    <div key={m} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--muted)" }}>
                      <span style={{ width: 4, height: 4, borderRadius: "50%", background: p.accent, flexShrink: 0 }} />
                      {m}
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>

                <div style={{ position: "absolute", top: "1.4rem", right: "1.4rem", color: "var(--muted)", fontSize: 14 }}>↗</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" ref={skillsRef} style={{ padding: "8rem 2rem", maxWidth: 1180, margin: "0 auto" }}>
        <div className="reveal" style={{ marginBottom: "4rem" }}>
          <div style={{ color: "var(--accent)", fontSize: 11, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Expertise</div>
          <h2 style={{ fontFamily: "Fraunces, serif", fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 700, letterSpacing: "-0.025em" }}>Skills & Tooling</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem" }}>
          {/* PM */}
          <div className="reveal">
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)", marginBottom: "2rem", paddingBottom: "1rem", borderBottom: "1px solid var(--border)" }}>
              Product Management
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.4rem" }}>
              {PM_SKILLS.map((s, i) => (
                <div key={s.name}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
                    <span style={{ fontSize: "0.9rem" }}>{s.name}</span>
                    <span style={{ fontSize: 12, color: "var(--accent)", fontWeight: 500, fontFamily: "monospace" }}>{s.pct}%</span>
                  </div>
                  <div style={{ height: 2, background: "var(--border)", overflow: "hidden" }}>
                    <div className={`skill-fill ${skillsVisible ? "play" : ""}`}
                         style={{ width: `${s.pct}%`, background: "var(--accent)", transitionDelay: `${i * 0.09}s` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Web */}
          <div className="reveal">
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--muted)", marginBottom: "2rem", paddingBottom: "1rem", borderBottom: "1px solid var(--border)" }}>
              Web Development
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.4rem" }}>
              {WEB_SKILLS.map((s, i) => (
                <div key={s.name}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 7 }}>
                    <span style={{ fontSize: "0.9rem" }}>{s.name}</span>
                    <span style={{ fontSize: 12, color: "var(--accent2)", fontWeight: 500, fontFamily: "monospace" }}>{s.pct}%</span>
                  </div>
                  <div style={{ height: 2, background: "var(--border)", overflow: "hidden" }}>
                    <div className={`skill-fill ${skillsVisible ? "play" : ""}`}
                         style={{ width: `${s.pct}%`, background: "var(--accent2)", transitionDelay: `${i * 0.09}s` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" style={{ padding: "6rem 2rem", background: "var(--bg2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <div className="reveal" style={{ marginBottom: "4rem" }}>
            <div style={{ color: "var(--accent)", fontSize: 11, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "0.5rem" }}>Career</div>
            <h2 style={{ fontFamily: "Fraunces, serif", fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 700, letterSpacing: "-0.025em" }}>Experience</h2>
          </div>

          <div style={{ paddingLeft: "1.5rem", borderLeft: "1px solid var(--border)", display: "flex", flexDirection: "column" }}>
            {EXPERIENCES.map((exp, i) => (
              <div key={i} className="reveal" style={{ position: "relative", paddingLeft: "2rem", paddingBottom: i < EXPERIENCES.length - 1 ? "3rem" : 0 }}>
                {/* Dot */}
                <div className="tl-dot" style={{
                  background: exp.current ? "var(--accent)" : "var(--bg2)",
                  borderColor: exp.current ? "var(--accent)" : "var(--muted)",
                  boxShadow: exp.current ? "0 0 16px rgba(110,231,183,0.5)" : "none",
                }} />

                <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", marginBottom: "0.4rem", flexWrap: "wrap" }}>
                  <span style={{ fontSize: 12, color: "var(--muted)", fontFamily: "monospace" }}>{exp.period}</span>
                  {exp.current && <span className="badge-green" style={{ fontSize: 10, padding: "2px 8px" }}>Current</span>}
                </div>
                <div style={{ fontFamily: "Fraunces, serif", fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.2rem" }}>{exp.role}</div>
                <div style={{ color: "var(--accent)", fontSize: 13, fontWeight: 500, marginBottom: "0.9rem" }}>{exp.company}</div>
                <p style={{ color: "var(--muted)", lineHeight: 1.75, fontWeight: 300, fontSize: "0.9rem", maxWidth: 580, marginBottom: "1rem" }}>{exp.desc}</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {exp.highlights.map(h => <span key={h} className="tag">{h}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding: "10rem 2rem", maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
        <div className="reveal">
          <div style={{ color: "var(--accent)", fontSize: 11, fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: "1rem" }}>Contact</div>
          <h2 style={{ fontFamily: "Fraunces, serif", fontSize: "clamp(2.5rem,7vw,5.5rem)", fontWeight: 900, lineHeight: 0.95, letterSpacing: "-0.04em", marginBottom: "1.5rem" }}>
            Let's build something<br /><span style={{ color: "var(--accent)" }}>together.</span>
          </h2>
          <p style={{ color: "var(--muted)", fontSize: "1.05rem", lineHeight: 1.75, fontWeight: 300, marginBottom: "3rem", maxWidth: 480, margin: "0 auto 3rem" }}>
            Open to APM roles, product consulting, or interesting web projects. If you're building something meaningful — let's talk.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="mailto:asimhaider8199@gmail.com" className="btn-primary" style={{ padding: "16px 32px", fontSize: "0.95rem" }}>
              Send Email →
            </a>
            <a href="https://linkedin.com" className="btn-ghost" style={{ padding: "16px 32px", fontSize: "0.95rem" }}>
              LinkedIn ↗
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: "1px solid var(--border)", padding: "1.75rem 2rem", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
        <span style={{ fontFamily: "Fraunces, serif", fontSize: "1.1rem", fontWeight: 700, color: "var(--muted)", letterSpacing: "-0.01em" }}>
          Asim<span style={{ color: "var(--accent)" }}>.</span>
        </span>
        <span style={{ fontSize: 12, color: "var(--muted)" }}>
          © 2024 Asim Haider — Designed &amp; built with care.
        </span>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          {["GitHub", "LinkedIn", "Email"].map(s => (
            <a key={s} href="#" style={{ fontSize: 12, color: "var(--muted)", textDecoration: "none", transition: "color 0.2s" }}
               onMouseEnter={e => e.target.style.color = "var(--accent)"}
               onMouseLeave={e => e.target.style.color = "var(--muted)"}>
              {s}
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}
