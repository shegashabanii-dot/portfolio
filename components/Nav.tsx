"use client";
import { useEffect, useState } from "react";

const links = [
  { label: "Work",    href: "#work"     },
  { label: "About",   href: "#about"    },
  { label: "Process", href: "#process"  },
  { label: "AI",      href: "#ai"       },
  { label: "Contact", href: "#contact"  },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        padding: "0 40px",
        height: 72,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        transition: "background 0.4s ease, backdrop-filter 0.4s ease, border-color 0.4s ease",
        background: scrolled ? "rgba(8,8,16,0.82)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
      }}
    >
      {/* Logo */}
      <a href="#" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 34, height: 34, borderRadius: "50%",
          background: "linear-gradient(135deg, #b48ef7, #5bc8f7)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <span style={{ fontSize: 16, fontWeight: 700, color: "#080810", fontFamily: "'Fraunces',serif" }}>S</span>
        </div>
        <span className="font-heading" style={{ fontSize: 17, fontWeight: 700, color: "#f5f5f7", letterSpacing: "-0.02em" }}>
          shega<span style={{ color: "#b48ef7" }}>.</span>
        </span>
      </a>

      {/* Desktop nav */}
      <nav style={{ display: "flex", gap: 36 }} className="hidden md:flex">
        {links.map(l => (
          <a key={l.label} href={l.href} className="nav-link">{l.label}</a>
        ))}
      </nav>

      {/* CTA + hamburger */}
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <a href="#contact" className="btn-primary hidden md:inline-flex" style={{ padding: "10px 22px", fontSize: 13 }}>
          Let's talk
        </a>
        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", gap: 5, padding: 6 }}
          className="md:hidden"
          aria-label="Menu"
        >
          <span style={{ width: 22, height: 1.5, background: "#f5f5f7", display: "block", transition: "all 0.3s", transform: open ? "translateY(6.5px) rotate(45deg)" : "none" }} />
          <span style={{ width: 22, height: 1.5, background: "#f5f5f7", display: "block", transition: "all 0.3s", opacity: open ? 0 : 1 }} />
          <span style={{ width: 22, height: 1.5, background: "#f5f5f7", display: "block", transition: "all 0.3s", transform: open ? "translateY(-6.5px) rotate(-45deg)" : "none" }} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{
          position: "absolute", top: "100%", left: 0, right: 0,
          background: "rgba(8,8,16,0.96)", backdropFilter: "blur(24px)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          padding: "24px 40px 32px",
          display: "flex", flexDirection: "column", gap: 24,
        }} className="md:hidden">
          {links.map(l => (
            <a key={l.label} href={l.href} className="nav-link" style={{ fontSize: 22, fontFamily: "'Bricolage Grotesque',sans-serif", fontWeight: 600 }} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#contact" className="btn-primary" style={{ alignSelf: "flex-start", marginTop: 8 }}>Let's talk</a>
        </div>
      )}
    </header>
  );
}
