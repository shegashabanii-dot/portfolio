"use client";
import { useEffect, useRef } from "react";
import { Circle, Star, Leaf, Ring, Cross, Diamond } from "./FloatingShapes";

export default function Hero() {
  const headRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = headRef.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    setTimeout(() => {
      el.style.transition = "opacity 1.1s cubic-bezier(0.16,1,0.3,1), transform 1.1s cubic-bezier(0.16,1,0.3,1)";
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }, 200);
  }, []);

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        padding: "120px 40px 80px",
        textAlign: "center",
      }}
    >
      {/* Glow blobs */}
      <div className="glow-blob" style={{ width: 600, height: 600, background: "#b48ef7", opacity: 0.18, top: -100, left: "20%", animationDelay: "0s" }} />
      <div className="glow-blob" style={{ width: 400, height: 400, background: "#5bc8f7", opacity: 0.12, top: "40%", right: "5%", animationDelay: "3s" }} />
      <div className="glow-blob" style={{ width: 350, height: 350, background: "#ff6b5b", opacity: 0.1, bottom: 0, left: "10%", animationDelay: "5s" }} />

      {/* Floating shapes */}
      <div className="shape-float-a" style={{ position: "absolute", top: "18%", left: "8%",  opacity: 0.85 }}>
        <Circle size={64} color="#b48ef7" />
      </div>
      <div className="shape-float-b" style={{ position: "absolute", top: "12%", right: "10%", opacity: 0.8 }}>
        <Star size={52} color="#f7e25b" />
      </div>
      <div className="shape-float-c" style={{ position: "absolute", top: "55%", left: "5%",  opacity: 0.75 }}>
        <Leaf size={68} color="#5bf5a2" />
      </div>
      <div className="shape-float-d" style={{ position: "absolute", top: "25%", right: "5%",  opacity: 0.7 }}>
        <Ring size={72} color="#5bc8f7" />
      </div>
      <div className="shape-float-a" style={{ position: "absolute", bottom: "20%", right: "12%", opacity: 0.75, animationDelay: "2s" }}>
        <Cross size={44} color="#ff6b5b" />
      </div>
      <div className="shape-float-b" style={{ position: "absolute", bottom: "30%", left: "12%", opacity: 0.7, animationDelay: "4s" }}>
        <Diamond size={52} color="#f75bb4" />
      </div>
      <div className="shape-float-c" style={{ position: "absolute", top: "70%", right: "7%",  opacity: 0.65, animationDelay: "1s" }}>
        <Circle size={38} color="#f7e25b" />
      </div>
      <div className="spin-slow" style={{ position: "absolute", top: "8%", left: "42%", opacity: 0.4 }}>
        <Star size={28} color="#b48ef7" />
      </div>

      {/* Badge row */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 36, flexWrap: "wrap", justifyContent: "center" }}
        className="reveal visible">
        <span className="tag">
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#5bf5a2", display: "inline-block" }} />
          Available for projects
        </span>
        <span className="tag">Graphic Design</span>
        <span className="tag">UI / UX</span>
        <span className="tag">AI-Powered Design</span>
      </div>

      {/* Main headline */}
      <h1
        ref={headRef}
        className="font-display"
        style={{
          fontSize: "clamp(52px, 9vw, 130px)",
          lineHeight: 0.95,
          letterSpacing: "-0.04em",
          fontWeight: 900,
          maxWidth: 1100,
          marginBottom: 36,
          fontStyle: "italic",
        }}
      >
        <span style={{ color: "#f5f5f7" }}>Crafting </span>
        <span className="gradient-text">living,</span>
        <br />
        <span style={{ color: "#f5f5f7" }}>breathing </span>
        <span className="gradient-text">designs</span>
        <br />
        <span style={{ color: "rgba(245,245,247,0.45)", fontStyle: "normal", fontSize: "clamp(20px,3vw,36px)", letterSpacing: "-0.02em", fontWeight: 400 }}>
          for brands that want to be <em style={{ color: "#b48ef7", fontStyle: "italic" }}>felt</em>, not just seen
        </span>
      </h1>

      {/* Sub */}
      <p className="reveal visible delay-2" style={{ color: "rgba(245,245,247,0.5)", fontSize: "clamp(15px,1.8vw,19px)", maxWidth: 600, lineHeight: 1.65, marginBottom: 48 }}>
        Graphic Designer & UI/UX Specialist based in Tirana, Albania —
        blending human creativity with artificial intelligence to build
        digital experiences that move people.
      </p>

      {/* CTA row */}
      <div className="reveal visible delay-3" style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
        <a href="#work"    className="btn-primary">View my work</a>
        <a href="#contact" className="btn-outline">Get in touch</a>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute", bottom: 36, left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
        color: "rgba(245,245,247,0.3)", fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase",
        fontFamily: "'Inter',sans-serif",
      }}>
        <span>Scroll</span>
        <div style={{
          width: 1, height: 48,
          background: "linear-gradient(to bottom, rgba(245,245,247,0.3), transparent)",
          animation: "float-c 2.5s ease-in-out infinite",
        }} />
      </div>
    </section>
  );
}
