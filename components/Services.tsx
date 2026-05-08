"use client";
import { useEffect, useRef } from "react";
import { Leaf, Cross, Diamond } from "./FloatingShapes";

const services = [
  {
    icon: "✦",
    title: "Visual Design",
    desc: "Brand identities, print collateral, packaging, and illustration that communicate with clarity and beauty.",
    tags: ["Branding", "Print", "Illustration", "Packaging"],
    accent: "#b48ef7",
  },
  {
    icon: "◈",
    title: "UI / UX Design",
    desc: "Human-centred digital products — wireframes to polished high-fidelity interfaces with thorough user research.",
    tags: ["Wireframing", "Prototyping", "User Research", "Design Systems"],
    accent: "#5bc8f7",
  },
  {
    icon: "◉",
    title: "Interaction Design",
    desc: "Motion, micro-interactions and scroll-driven animations that make interfaces feel alive and intuitive.",
    tags: ["Motion", "Micro-UX", "Framer", "After Effects"],
    accent: "#5bf5a2",
  },
  {
    icon: "✿",
    title: "Web & App Design",
    desc: "Beautiful, responsive web and mobile designs — from landing pages to full product suites.",
    tags: ["Web Design", "Mobile", "Responsive", "Figma"],
    accent: "#f7e25b",
  },
  {
    icon: "⬡",
    title: "Creative Direction",
    desc: "End-to-end creative leadership — moodboards, art direction, team guidance, and brand strategy.",
    tags: ["Art Direction", "Strategy", "Moodboards", "Brand"],
    accent: "#ff6b5b",
  },
  {
    icon: "✧",
    title: "Design Consulting",
    desc: "Audits, critiques, and strategy sessions to sharpen your visual language and product experience.",
    tags: ["Audit", "Critique", "Strategy", "Workshop"],
    accent: "#f75bb4",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".reveal");
    if (!els) return;
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} style={{ padding: "140px 40px", position: "relative", overflow: "hidden" }}>

      <div className="glow-blob" style={{ width: 400, height: 400, background: "#b48ef7", opacity: 0.09, top: "20%", left: -80, animationDelay: "1s" }} />
      <div className="shape-float-b" style={{ position: "absolute", top: "8%", right: "6%", opacity: 0.5 }}>
        <Leaf size={56} color="#5bf5a2" />
      </div>
      <div className="shape-float-d" style={{ position: "absolute", bottom: "10%", left: "6%", opacity: 0.45 }}>
        <Cross size={40} color="#ff6b5b" />
      </div>
      <div className="shape-float-a" style={{ position: "absolute", bottom: "30%", right: "4%", opacity: 0.4 }}>
        <Diamond size={44} color="#f75bb4" />
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="reveal" style={{ marginBottom: 16 }}>
          <span className="tag">What I do</span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 72, flexWrap: "wrap", gap: 24 }}>
          <h2 className="font-display reveal delay-1" style={{
            fontSize: "clamp(38px,5vw,68px)", lineHeight: 1.05, letterSpacing: "-0.03em", fontWeight: 800,
            fontStyle: "italic", maxWidth: 600,
          }}>
            Services built for <span className="gradient-text">impact</span>
          </h2>
          <p className="reveal delay-2" style={{ color: "rgba(245,245,247,0.45)", fontSize: 16, lineHeight: 1.7, maxWidth: 340 }}>
            From first sketch to final pixel — every service is designed to move your brand forward.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20 }}>
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`service-card glass reveal delay-${(i % 4) + 1}`}
              style={{ borderRadius: 20, padding: "36px 32px", position: "relative", overflow: "hidden" }}
            >
              {/* Accent gradient top */}
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: 2,
                background: `linear-gradient(90deg, ${s.accent}, transparent)`,
              }} />

              <div style={{
                width: 52, height: 52, borderRadius: 14,
                background: `${s.accent}18`,
                border: `1px solid ${s.accent}30`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 22, color: s.accent, marginBottom: 22,
              }}>
                {s.icon}
              </div>

              <h3 className="font-heading" style={{ fontSize: 21, fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 12 }}>
                {s.title}
              </h3>
              <p style={{ color: "rgba(245,245,247,0.5)", fontSize: 15, lineHeight: 1.7, marginBottom: 22 }}>
                {s.desc}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {s.tags.map(t => (
                  <span key={t} style={{
                    padding: "4px 12px", borderRadius: 100,
                    fontSize: 11, letterSpacing: "0.05em",
                    background: `${s.accent}12`, color: s.accent,
                    border: `1px solid ${s.accent}25`,
                    fontFamily: "'Inter',sans-serif",
                  }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
