"use client";
import { useEffect, useRef } from "react";
import { Star, Circle, Ring } from "./FloatingShapes";

const stats = [
  { number: "80+", label: "Projects Delivered" },
  { number: "5+",  label: "Years Experience"   },
  { number: "40+", label: "Happy Clients"       },
  { number: "12",  label: "Design Awards"       },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".reveal");
    if (!els) return;
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.15 }
    );
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} style={{ padding: "140px 40px", position: "relative", overflow: "hidden" }}>

      {/* Glow */}
      <div className="glow-blob" style={{ width: 500, height: 500, background: "#5bc8f7", opacity: 0.1, top: "50%", right: -100, animationDelay: "2s" }} />

      {/* Floating shapes */}
      <div className="shape-float-a" style={{ position: "absolute", top: "10%", right: "8%", opacity: 0.6 }}>
        <Star size={42} color="#f7e25b" />
      </div>
      <div className="shape-float-c" style={{ position: "absolute", bottom: "15%", left: "4%", opacity: 0.5 }}>
        <Ring size={58} color="#b48ef7" />
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Label */}
        <div className="reveal" style={{ marginBottom: 24 }}>
          <span className="tag">About me</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px 100px", alignItems: "center" }}
          className="grid-cols-1 md:grid-cols-2">

          {/* Left — headline */}
          <div>
            <h2
              className="font-display reveal"
              style={{ fontSize: "clamp(40px,5.5vw,72px)", lineHeight: 1.05, letterSpacing: "-0.03em", fontWeight: 800, marginBottom: 28 }}
            >
              <span style={{ fontStyle: "italic" }}>Design is </span>
              <span className="gradient-text" style={{ fontStyle: "italic" }}>thinking</span>
              <br />
              made visual.
            </h2>

            <p className="reveal delay-2" style={{ color: "rgba(245,245,247,0.55)", fontSize: 17, lineHeight: 1.75, marginBottom: 20 }}>
              I'm <strong style={{ color: "#f5f5f7" }}>Shega Shabani</strong> — a graphic designer and UI/UX
              specialist with a passion for building digital experiences
              that feel alive. My work lives at the intersection of
              bold visual identity and human-centred interaction.
            </p>
            <p className="reveal delay-3" style={{ color: "rgba(245,245,247,0.55)", fontSize: 17, lineHeight: 1.75, marginBottom: 40 }}>
              I combine traditional design craft with the latest AI tools
              to deliver work that's both creatively daring and technically
              precise — on time, every time.
            </p>

            <div className="reveal delay-4" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a href="#work"    className="btn-primary">See my work</a>
              <a href="#contact" className="btn-outline">Work with me</a>
            </div>
          </div>

          {/* Right — stats + avatar card */}
          <div>
            {/* Avatar card */}
            <div className="reveal glass" style={{
              borderRadius: 24, padding: "40px 40px 32px", marginBottom: 28,
              position: "relative", overflow: "hidden",
            }}>
              {/* Accent blob inside card */}
              <div style={{
                position: "absolute", top: -60, right: -60,
                width: 200, height: 200, borderRadius: "50%",
                background: "linear-gradient(135deg,#b48ef7,#5bc8f7)", opacity: 0.15, filter: "blur(40px)",
                pointerEvents: "none",
              }} />

              <div style={{ display: "flex", alignItems: "flex-start", gap: 20, marginBottom: 24 }}>
                {/* Avatar placeholder */}
                <div style={{
                  width: 72, height: 72, borderRadius: "50%", flexShrink: 0,
                  background: "linear-gradient(135deg,#b48ef7 0%,#ff6b5b 100%)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 28, fontWeight: 900, color: "#080810",
                  fontFamily: "'Fraunces',serif",
                }}>
                  S
                </div>
                <div>
                  <div className="font-heading" style={{ fontSize: 19, fontWeight: 700, letterSpacing: "-0.02em", marginBottom: 4 }}>Shega Shabani</div>
                  <div style={{ color: "rgba(245,245,247,0.5)", fontSize: 13 }}>Graphic & UI/UX Designer</div>
                  <div style={{ color: "rgba(245,245,247,0.4)", fontSize: 13 }}>Tirana, Albania 🇦🇱</div>
                </div>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
                {["Figma", "Adobe CC", "After Effects", "Framer", "Midjourney", "Stable Diffusion"].map(s => (
                  <span key={s} className="tag">{s}</span>
                ))}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#5bf5a2", display: "inline-block", boxShadow: "0 0 8px #5bf5a2" }} />
                <span style={{ color: "rgba(245,245,247,0.5)", fontSize: 13 }}>Open for new projects</span>
              </div>
            </div>

            {/* Stats grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {stats.map((s, i) => (
                <div key={s.label} className={`reveal glass delay-${i + 2}`} style={{
                  borderRadius: 16, padding: "22px 24px",
                }}>
                  <div className="font-display" style={{ fontSize: 40, fontWeight: 800, letterSpacing: "-0.04em", color: "#f5f5f7", lineHeight: 1, marginBottom: 6, fontStyle: "italic" }}>
                    {s.number}
                  </div>
                  <div style={{ color: "rgba(245,245,247,0.45)", fontSize: 13, fontWeight: 500 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
