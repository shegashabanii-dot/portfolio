"use client";
import { useEffect, useRef } from "react";
import { Star, Leaf, Circle, Ring, Cross } from "./FloatingShapes";

export default function CTA() {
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
    <section id="contact" ref={sectionRef} style={{
      padding: "100px 40px 140px",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Glows */}
      <div className="glow-blob" style={{ width: 700, height: 700, background: "#b48ef7", opacity: 0.14, top: "50%", left: "50%", transform: "translate(-50%,-50%)", animationDelay: "0s" }} />
      <div className="glow-blob" style={{ width: 300, height: 300, background: "#ff6b5b", opacity: 0.1, top: "20%", right: "10%", animationDelay: "4s" }} />
      <div className="glow-blob" style={{ width: 300, height: 300, background: "#5bc8f7", opacity: 0.1, bottom: "10%", left: "10%", animationDelay: "6s" }} />

      {/* Shapes */}
      <div className="shape-float-a" style={{ position: "absolute", top: "12%", left: "8%",  opacity: 0.65 }}><Star   size={46} color="#f7e25b" /></div>
      <div className="shape-float-b" style={{ position: "absolute", top: "10%", right: "8%", opacity: 0.6  }}><Leaf   size={58} color="#5bf5a2" /></div>
      <div className="shape-float-c" style={{ position: "absolute", bottom: "15%", left: "6%",  opacity: 0.55 }}><Circle size={50} color="#b48ef7" /></div>
      <div className="shape-float-d" style={{ position: "absolute", bottom: "20%", right: "7%", opacity: 0.55 }}><Ring   size={60} color="#5bc8f7" /></div>
      <div className="shape-float-a" style={{ position: "absolute", top: "50%", left: "3%",  opacity: 0.4, animationDelay: "3s"  }}><Cross  size={36} color="#ff6b5b" /></div>

      <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 2 }}>
        <div className="reveal" style={{ marginBottom: 20 }}>
          <span className="tag">Ready to start?</span>
        </div>

        <h2 className="font-display reveal delay-1" style={{
          fontSize: "clamp(44px,7vw,100px)", lineHeight: 0.96, letterSpacing: "-0.04em",
          fontWeight: 900, fontStyle: "italic", marginBottom: 28,
        }}>
          Let's make<br />something{" "}
          <span className="gradient-text">great</span>
          <span style={{ color: "#b48ef7" }}>.</span>
        </h2>

        <p className="reveal delay-2" style={{
          color: "rgba(245,245,247,0.48)", fontSize: 18, lineHeight: 1.7, maxWidth: 560, margin: "0 auto 52px",
        }}>
          I'm currently taking on new projects. Whether you have a clear brief
          or just an idea — let's talk and figure out what we can build together.
        </p>

        {/* Contact card */}
        <div className="glass reveal delay-3" style={{ borderRadius: 24, padding: "48px 48px", maxWidth: 640, margin: "0 auto" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {/* Email input mock */}
            <div>
              <label style={{ display: "block", fontSize: 12, letterSpacing: "0.08em", color: "rgba(245,245,247,0.4)", marginBottom: 8, fontFamily: "'Inter',sans-serif", textTransform: "uppercase" }}>
                Your name
              </label>
              <input
                type="text"
                placeholder="Alex Johnson"
                style={{
                  width: "100%", padding: "14px 18px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 12, color: "#f5f5f7",
                  fontSize: 15, fontFamily: "'Inter',sans-serif",
                  outline: "none",
                  transition: "border-color 0.3s ease",
                }}
                onFocus={e => (e.target.style.borderColor = "rgba(180,142,247,0.5)")}
                onBlur={e  => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, letterSpacing: "0.08em", color: "rgba(245,245,247,0.4)", marginBottom: 8, fontFamily: "'Inter',sans-serif", textTransform: "uppercase" }}>
                Email
              </label>
              <input
                type="email"
                placeholder="alex@company.com"
                style={{
                  width: "100%", padding: "14px 18px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 12, color: "#f5f5f7",
                  fontSize: 15, fontFamily: "'Inter',sans-serif",
                  outline: "none",
                  transition: "border-color 0.3s ease",
                }}
                onFocus={e => (e.target.style.borderColor = "rgba(180,142,247,0.5)")}
                onBlur={e  => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, letterSpacing: "0.08em", color: "rgba(245,245,247,0.4)", marginBottom: 8, fontFamily: "'Inter',sans-serif", textTransform: "uppercase" }}>
                Tell me about your project
              </label>
              <textarea
                rows={4}
                placeholder="I need a brand identity for my new startup..."
                style={{
                  width: "100%", padding: "14px 18px",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 12, color: "#f5f5f7",
                  fontSize: 15, fontFamily: "'Inter',sans-serif",
                  outline: "none", resize: "vertical",
                  transition: "border-color 0.3s ease",
                }}
                onFocus={e => (e.target.style.borderColor = "rgba(180,142,247,0.5)")}
                onBlur={e  => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
              />
            </div>
            <a href="mailto:shegashabanii@gmail.com" className="btn-primary" style={{ justifyContent: "center", marginTop: 4 }}>
              Send message ✦
            </a>
          </div>

          <div style={{ marginTop: 32, paddingTop: 28, borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "center", gap: 32, flexWrap: "wrap" }}>
            <a href="mailto:shegashabanii@gmail.com" style={{ color: "rgba(245,245,247,0.4)", fontSize: 13, textDecoration: "none", fontFamily: "'Inter',sans-serif", transition: "color 0.3s ease" }}
              onMouseOver={e => (e.currentTarget.style.color = "#b48ef7")}
              onMouseOut={e  => (e.currentTarget.style.color = "rgba(245,245,247,0.4)")}>
              shegashabanii@gmail.com
            </a>
            <a href="#" style={{ color: "rgba(245,245,247,0.4)", fontSize: 13, textDecoration: "none", fontFamily: "'Inter',sans-serif", transition: "color 0.3s ease" }}
              onMouseOver={e => (e.currentTarget.style.color = "#5bc8f7")}
              onMouseOut={e  => (e.currentTarget.style.color = "rgba(245,245,247,0.4)")}>
              Behance
            </a>
            <a href="#" style={{ color: "rgba(245,245,247,0.4)", fontSize: 13, textDecoration: "none", fontFamily: "'Inter',sans-serif", transition: "color 0.3s ease" }}
              onMouseOver={e => (e.currentTarget.style.color = "#f75bb4")}
              onMouseOut={e  => (e.currentTarget.style.color = "rgba(245,245,247,0.4)")}>
              Instagram
            </a>
            <a href="#" style={{ color: "rgba(245,245,247,0.4)", fontSize: 13, textDecoration: "none", fontFamily: "'Inter',sans-serif", transition: "color 0.3s ease" }}
              onMouseOver={e => (e.currentTarget.style.color = "#5bf5a2")}
              onMouseOut={e  => (e.currentTarget.style.color = "rgba(245,245,247,0.4)")}>
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
