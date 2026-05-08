"use client";
import { useEffect, useRef } from "react";
import { Ring, Star } from "./FloatingShapes";

const steps = [
  {
    number: "01",
    title: "Listen & Define",
    desc: "Deep discovery sessions to understand your business goals, target audience, market positioning, and project constraints. No assumptions — only clarity.",
    accent: "#b48ef7",
  },
  {
    number: "02",
    title: "Strategy & Plan",
    desc: "Translating insights into a clear design strategy: information architecture, user flows, mood boards, and a creative direction that aligns with your vision.",
    accent: "#5bc8f7",
  },
  {
    number: "03",
    title: "Design & Refine",
    desc: "Crafting the visual language — wireframes, high-fidelity screens, and iterative refinement through collaborative feedback loops. Pixel-perfect results.",
    accent: "#5bf5a2",
  },
  {
    number: "04",
    title: "Deliver & Support",
    desc: "Handoff with developer-ready specs, asset exports, and design system documentation. Plus post-launch support and iteration as your product grows.",
    accent: "#f7e25b",
  },
];

export default function Process() {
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
    <section id="process" ref={sectionRef} style={{
      padding: "140px 40px",
      position: "relative",
      overflow: "hidden",
      background: "linear-gradient(180deg, var(--bg) 0%, var(--bg-2) 50%, var(--bg) 100%)",
    }}>
      <div className="glow-blob" style={{ width: 450, height: 450, background: "#b48ef7", opacity: 0.08, top: "30%", left: "50%", transform: "translateX(-50%)", animationDelay: "3s" }} />

      <div className="shape-float-b" style={{ position: "absolute", top: "8%", left: "6%", opacity: 0.45 }}>
        <Ring size={54} color="#5bc8f7" />
      </div>
      <div className="shape-float-d" style={{ position: "absolute", bottom: "10%", right: "6%", opacity: 0.45 }}>
        <Star size={40} color="#f7e25b" />
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 90 }}>
          <div className="reveal" style={{ marginBottom: 18 }}>
            <span className="tag">How I work</span>
          </div>
          <h2 className="font-display reveal delay-1" style={{
            fontSize: "clamp(36px,5vw,66px)", lineHeight: 1.05, letterSpacing: "-0.03em",
            fontWeight: 800, fontStyle: "italic",
          }}>
            A process built for <span className="gradient-text">clarity</span>
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {steps.map((step, i) => (
            <div
              key={step.number}
              className={`process-step reveal delay-${i + 1}`}
              style={{
                display: "grid",
                gridTemplateColumns: "100px 1fr",
                gap: "0 48px",
                padding: "40px 32px",
                borderRadius: 20,
                borderBottom: i < steps.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                alignItems: "flex-start",
              }}
            >
              {/* Number */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, paddingTop: 6 }}>
                <div style={{
                  width: 56, height: 56, borderRadius: 16,
                  background: `${step.accent}18`, border: `1px solid ${step.accent}30`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "'Fraunces',serif", fontStyle: "italic",
                  fontSize: 20, fontWeight: 800, color: step.accent,
                }}>
                  {step.number}
                </div>
                {i < steps.length - 1 && (
                  <div style={{ width: 1, flex: 1, minHeight: 40, background: `linear-gradient(to bottom, ${step.accent}40, transparent)` }} />
                )}
              </div>

              {/* Content */}
              <div style={{ paddingBottom: i < steps.length - 1 ? 16 : 0 }}>
                <h3 className="font-heading" style={{
                  fontSize: "clamp(22px,2.8vw,32px)", fontWeight: 700, letterSpacing: "-0.02em",
                  marginBottom: 14, color: step.accent,
                }}>
                  {step.title}
                </h3>
                <p style={{ color: "rgba(245,245,247,0.5)", fontSize: 16, lineHeight: 1.75, maxWidth: 640 }}>
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
