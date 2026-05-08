"use client";
import { useEffect, useRef } from "react";

const testimonials = [
  {
    quote: "Shega delivered a brand identity that completely transformed how our customers perceive us. The attention to detail and creative vision was unlike anything we'd experienced before.",
    name: "Rina Berisha",
    role: "CEO, BloomCo",
    avatar: "R",
    accent: "#b48ef7",
  },
  {
    quote: "The UI/UX redesign of our app increased user retention by 42%. Shega's process was transparent, collaborative, and the results spoke for themselves.",
    name: "Arben Hoxha",
    role: "Product Lead, Orbit SaaS",
    avatar: "A",
    accent: "#5bc8f7",
  },
  {
    quote: "Working with Shega on our AI-assisted brand sprint was a revelation. In 48 hours we had something we would have spent weeks on. Absolutely mind-blowing.",
    name: "Mirela Koci",
    role: "Founder, Nora Wellness",
    avatar: "M",
    accent: "#5bf5a2",
  },
];

export default function Testimonials() {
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
    <section ref={sectionRef} style={{ padding: "100px 40px", position: "relative", overflow: "hidden" }}>
      <div className="glow-blob" style={{ width: 400, height: 400, background: "#b48ef7", opacity: 0.07, top: "40%", left: "30%", animationDelay: "2s" }} />

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div className="reveal" style={{ marginBottom: 16 }}>
            <span className="tag">Kind words</span>
          </div>
          <h2 className="font-display reveal delay-1" style={{
            fontSize: "clamp(32px,4.5vw,58px)", lineHeight: 1.08, letterSpacing: "-0.03em",
            fontWeight: 800, fontStyle: "italic",
          }}>
            What clients <span className="gradient-text">say</span>
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`glass reveal delay-${i + 1}`}
              style={{ borderRadius: 20, padding: "36px 32px", position: "relative", overflow: "hidden" }}
            >
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: 2,
                background: `linear-gradient(90deg, ${t.accent}, transparent)`,
              }} />

              <div style={{ fontSize: 32, color: t.accent, lineHeight: 1, marginBottom: 20 }}>"</div>

              <p style={{ color: "rgba(245,245,247,0.65)", fontSize: 15, lineHeight: 1.75, marginBottom: 28, fontStyle: "italic" }}>
                {t.quote}
              </p>

              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: "50%",
                  background: `linear-gradient(135deg, ${t.accent}, ${t.accent}80)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "'Fraunces',serif", fontWeight: 700, fontSize: 18, color: "#080810",
                }}>
                  {t.avatar}
                </div>
                <div>
                  <div className="font-heading" style={{ fontSize: 14, fontWeight: 700 }}>{t.name}</div>
                  <div style={{ color: "rgba(245,245,247,0.4)", fontSize: 12 }}>{t.role}</div>
                </div>
                <div style={{ marginLeft: "auto", display: "flex", gap: 2 }}>
                  {Array.from({ length: 5 }).map((_, j) => (
                    <span key={j} style={{ color: t.accent, fontSize: 12 }}>★</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
