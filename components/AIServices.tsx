"use client";
import { useEffect, useRef } from "react";
import { Circle, Star } from "./FloatingShapes";

const aiServices = [
  {
    icon: "🤖",
    title: "AI Brand Generation",
    desc: "Instant brand concepts powered by Midjourney, DALL·E, and Stable Diffusion — refined by a human designer's eye.",
    features: ["Logo Variations", "Color Palettes", "Style Exploration", "Rapid Prototyping"],
    price: "from €299",
    accent: "#5bf5a2",
  },
  {
    icon: "🎨",
    title: "AI-Assisted UI Design",
    desc: "Leverage AI to generate wireframe explorations and UI patterns, then refine them into polished, production-ready interfaces.",
    features: ["Component Generation", "Layout Exploration", "Dark/Light Themes", "Design System"],
    price: "from €599",
    accent: "#5bc8f7",
  },
  {
    icon: "✍️",
    title: "AI Content & Visuals",
    desc: "Stunning hero images, editorial illustrations, and marketing visuals generated with AI and touched up by hand.",
    features: ["Hero Imagery", "Illustrations", "Social Graphics", "Ad Creatives"],
    price: "from €199",
    accent: "#b48ef7",
  },
  {
    icon: "⚡",
    title: "Speed Design Sprint",
    desc: "Get a fully designed landing page or app screen set in 48 hours using AI-accelerated design workflows.",
    features: ["48hr Delivery", "3 Revisions", "Figma Source", "Dev-ready Specs"],
    price: "from €499",
    accent: "#f7e25b",
    featured: true,
  },
];

export default function AIServices() {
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
    <section id="ai" ref={sectionRef} style={{ padding: "140px 40px", position: "relative", overflow: "hidden" }}>

      {/* AI-themed glows */}
      <div className="glow-blob" style={{ width: 600, height: 600, background: "#5bf5a2", opacity: 0.08, top: "10%", left: "40%", animationDelay: "1s" }} />
      <div className="glow-blob" style={{ width: 400, height: 400, background: "#5bc8f7", opacity: 0.08, bottom: "5%", right: "5%", animationDelay: "5s" }} />

      <div className="shape-float-a" style={{ position: "absolute", top: "6%", right: "8%", opacity: 0.45 }}>
        <Circle size={60} color="#5bf5a2" />
      </div>
      <div className="shape-float-c" style={{ position: "absolute", bottom: "12%", left: "5%", opacity: 0.4 }}>
        <Star size={44} color="#5bc8f7" />
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 90 }}>
          <div className="reveal" style={{ marginBottom: 18 }}>
            <span className="tag" style={{ borderColor: "rgba(91,245,162,0.25)", color: "#5bf5a2" }}>
              <span>✦</span> AI-powered services
            </span>
          </div>
          <h2 className="font-display reveal delay-1" style={{
            fontSize: "clamp(36px,5vw,70px)", lineHeight: 1.05, letterSpacing: "-0.03em",
            fontWeight: 800, fontStyle: "italic", marginBottom: 20,
          }}>
            Design at the <span className="gradient-green">speed of AI</span>
          </h2>
          <p className="reveal delay-2" style={{ color: "rgba(245,245,247,0.45)", fontSize: 17, lineHeight: 1.7, maxWidth: 560, margin: "0 auto" }}>
            Human creativity meets artificial intelligence. Get faster results, more explorations,
            and bolder ideas — without sacrificing craft.
          </p>
        </div>

        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, marginBottom: 64 }}>
          {aiServices.map((s, i) => (
            <div
              key={s.title}
              className={`ai-card reveal delay-${i + 1}`}
              style={{
                borderRadius: 22, padding: "36px 30px",
                position: "relative", overflow: "hidden",
                ...(s.featured ? {
                  background: "linear-gradient(135deg, rgba(91,245,162,0.1) 0%, rgba(91,200,247,0.1) 100%)",
                  borderColor: "rgba(91,245,162,0.3)",
                } : {}),
              }}
            >
              {s.featured && (
                <div style={{
                  position: "absolute", top: 20, right: 20,
                  padding: "4px 12px", borderRadius: 100,
                  background: "#5bf5a2", color: "#080810",
                  fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase",
                  fontFamily: "'Inter',sans-serif",
                }}>
                  Popular
                </div>
              )}

              <div style={{ fontSize: 32, marginBottom: 20 }}>{s.icon}</div>

              <h3 className="font-heading" style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 12 }}>
                {s.title}
              </h3>
              <p style={{ color: "rgba(245,245,247,0.5)", fontSize: 14, lineHeight: 1.7, marginBottom: 22 }}>
                {s.desc}
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 28 }}>
                {s.features.map(f => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: "rgba(245,245,247,0.6)" }}>
                    <span style={{ color: s.accent, fontSize: 16 }}>✓</span>
                    {f}
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 20, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <span className="font-heading" style={{ fontSize: 18, fontWeight: 700, color: s.accent }}>
                  {s.price}
                </span>
                <a href="#contact" style={{
                  padding: "8px 20px", borderRadius: 100,
                  background: `${s.accent}20`, color: s.accent,
                  border: `1px solid ${s.accent}35`,
                  fontSize: 13, fontWeight: 600, textDecoration: "none",
                  fontFamily: "'Inter',sans-serif",
                  transition: "all 0.3s ease",
                }}>
                  Get started →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* AI tools strip */}
        <div className="glass reveal" style={{ borderRadius: 20, padding: "30px 36px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
          <div>
            <div className="font-heading" style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Tools I work with</div>
            <div style={{ color: "rgba(245,245,247,0.45)", fontSize: 13 }}>State-of-the-art AI paired with professional design software</div>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {["Midjourney", "DALL·E 3", "Stable Diffusion", "Adobe Firefly", "Runway ML", "Claude", "Figma AI"].map(tool => (
              <span key={tool} style={{
                padding: "7px 16px", borderRadius: 100,
                background: "rgba(91,245,162,0.08)", color: "#5bf5a2",
                border: "1px solid rgba(91,245,162,0.2)",
                fontSize: 12, fontWeight: 500, fontFamily: "'Inter',sans-serif",
              }}>
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
