"use client";
import { useEffect, useRef } from "react";
import { Star, Circle } from "./FloatingShapes";

const projects = [
  {
    title: "Aura Banking App",
    category: "UI/UX Design",
    desc: "Complete product design for a next-gen fintech app — from user research through polished iOS/Android interfaces.",
    tags: ["UI/UX", "Fintech", "Mobile"],
    bg: "linear-gradient(135deg, #1a0a2e 0%, #2d1052 100%)",
    accent: "#b48ef7",
    size: "large",
    emoji: "💳",
  },
  {
    title: "Bloom Brand Identity",
    category: "Brand Design",
    desc: "Full visual identity for a sustainable beauty brand — logo, colour system, typography, packaging.",
    tags: ["Branding", "Packaging"],
    bg: "linear-gradient(135deg, #0a1f10 0%, #0d3318 100%)",
    accent: "#5bf5a2",
    size: "small",
    emoji: "🌿",
  },
  {
    title: "Orbit SaaS Dashboard",
    category: "Web Design",
    desc: "Data-heavy B2B dashboard design with complex component library and dark/light mode system.",
    tags: ["Dashboard", "SaaS", "Design System"],
    bg: "linear-gradient(135deg, #0a141f 0%, #0d2033 100%)",
    accent: "#5bc8f7",
    size: "small",
    emoji: "🛰️",
  },
  {
    title: "Volta E-Commerce",
    category: "UX / Web Design",
    desc: "End-to-end redesign of an EV accessories shop — conversion-focused UX with editorial visual language.",
    tags: ["E-commerce", "UX", "Web"],
    bg: "linear-gradient(135deg, #1f0a0a 0%, #331010 100%)",
    accent: "#ff6b5b",
    size: "medium",
    emoji: "⚡",
  },
  {
    title: "Nora Wellness App",
    category: "UI/UX Design",
    desc: "Calm, accessible mental health companion app — mood tracking, journalling, guided meditation.",
    tags: ["UI/UX", "Health", "Mobile"],
    bg: "linear-gradient(135deg, #1a0f1f 0%, #2a1535 100%)",
    accent: "#f75bb4",
    size: "medium",
    emoji: "🧘",
  },
  {
    title: "Helio Motion Reel",
    category: "Motion Design",
    desc: "30-second brand motion reel with kinetic typography, 3D elements, and custom soundtrack sync.",
    tags: ["Motion", "After Effects"],
    bg: "linear-gradient(135deg, #1a1500 0%, #2d2400 100%)",
    accent: "#f7e25b",
    size: "small",
    emoji: "🎬",
  },
];

export default function Work() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".reveal");
    if (!els) return;
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.08 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="work" ref={sectionRef} style={{ padding: "140px 40px", position: "relative", overflow: "hidden" }}>

      <div className="glow-blob" style={{ width: 500, height: 500, background: "#5bf5a2", opacity: 0.07, bottom: "10%", right: -100, animationDelay: "4s" }} />
      <div className="shape-float-a" style={{ position: "absolute", top: "5%", right: "5%", opacity: 0.5 }}>
        <Star size={44} color="#f7e25b" />
      </div>
      <div className="shape-float-c" style={{ position: "absolute", bottom: "8%", left: "3%", opacity: 0.45 }}>
        <Circle size={52} color="#b48ef7" />
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="reveal" style={{ marginBottom: 16 }}>
          <span className="tag">Selected work</span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 72, flexWrap: "wrap", gap: 24 }}>
          <h2 className="font-display reveal delay-1" style={{
            fontSize: "clamp(38px,5vw,68px)", lineHeight: 1.05, letterSpacing: "-0.03em",
            fontWeight: 800, fontStyle: "italic", maxWidth: 550,
          }}>
            Work that <span className="gradient-text">speaks</span> for itself
          </h2>
          <a href="#contact" className="btn-outline reveal delay-2">
            View all projects →
          </a>
        </div>

        {/* Masonry-style grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gridAutoRows: "auto", gap: 20 }}>
          {projects.map((p, i) => {
            const colSpan = p.size === "large" ? "span 7" : p.size === "medium" ? "span 6" : "span 5";
            const heights = { large: "460px", medium: "380px", small: "300px" };
            return (
              <div
                key={p.title}
                className={`work-card reveal delay-${(i % 3) + 1}`}
                style={{
                  gridColumn: colSpan,
                  height: heights[p.size as keyof typeof heights],
                  borderRadius: 22,
                  background: p.bg,
                  border: "1px solid rgba(255,255,255,0.07)",
                  overflow: "hidden",
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  padding: "32px 32px",
                }}
              >
                {/* Emoji icon */}
                <div style={{
                  position: "absolute", top: 32, left: 32,
                  width: 64, height: 64, borderRadius: 16,
                  background: `${p.accent}22`, border: `1px solid ${p.accent}33`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 28,
                }}>
                  {p.emoji}
                </div>

                {/* Accent accent circle */}
                <div style={{
                  position: "absolute", top: -80, right: -80,
                  width: 240, height: 240, borderRadius: "50%",
                  background: p.accent, opacity: 0.12, filter: "blur(60px)",
                  pointerEvents: "none",
                }} />

                {/* Hover overlay */}
                <div className="card-overlay" style={{
                  position: "absolute", inset: 0,
                  background: `linear-gradient(to top, ${p.accent}22, transparent)`,
                  borderRadius: 22,
                }} />

                {/* Content */}
                <div style={{ position: "relative", zIndex: 2 }}>
                  <div style={{ color: p.accent, fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8, fontFamily: "'Inter',sans-serif", fontWeight: 600 }}>
                    {p.category}
                  </div>
                  <h3 className="font-heading" style={{ fontSize: "clamp(18px,2.2vw,26px)", fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 10, lineHeight: 1.2 }}>
                    {p.title}
                  </h3>
                  <p style={{ color: "rgba(245,245,247,0.5)", fontSize: 14, lineHeight: 1.6, marginBottom: 18, maxWidth: 380 }}>
                    {p.desc}
                  </p>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {p.tags.map(t => (
                      <span key={t} style={{
                        padding: "4px 12px", borderRadius: 100,
                        fontSize: 11, letterSpacing: "0.05em",
                        background: `${p.accent}18`, color: p.accent,
                        border: `1px solid ${p.accent}28`,
                        fontFamily: "'Inter',sans-serif",
                      }}>{t}</span>
                    ))}
                    <span style={{
                      marginLeft: "auto",
                      padding: "4px 12px", borderRadius: 100,
                      fontSize: 11,
                      background: "rgba(255,255,255,0.07)",
                      color: "rgba(245,245,247,0.5)",
                      fontFamily: "'Inter',sans-serif",
                    }}>View →</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
