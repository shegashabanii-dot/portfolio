"use client";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{
      padding: "48px 40px",
      borderTop: "1px solid rgba(255,255,255,0.07)",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      flexWrap: "wrap", gap: 24,
    }}>
      {/* Logo */}
      <a href="#" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 30, height: 30, borderRadius: "50%",
          background: "linear-gradient(135deg, #b48ef7, #5bc8f7)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: "#080810", fontFamily: "'Fraunces',serif" }}>S</span>
        </div>
        <span className="font-heading" style={{ fontSize: 15, fontWeight: 700, color: "rgba(245,245,247,0.7)", letterSpacing: "-0.02em" }}>
          shega<span style={{ color: "#b48ef7" }}>.</span>
        </span>
      </a>

      {/* Center */}
      <p style={{ color: "rgba(245,245,247,0.28)", fontSize: 13, fontFamily: "'Inter',sans-serif" }}>
        © {year} Shega Shabani — Graphic & UI/UX Designer
      </p>

      {/* Social links */}
      <div style={{ display: "flex", gap: 24 }}>
        {[
          { label: "Email",     href: "mailto:shegashabanii@gmail.com" },
          { label: "Behance",   href: "#" },
          { label: "Instagram", href: "#" },
          { label: "LinkedIn",  href: "#" },
        ].map(s => (
          <a
            key={s.label}
            href={s.href}
            style={{ color: "rgba(245,245,247,0.35)", fontSize: 13, textDecoration: "none", fontFamily: "'Inter',sans-serif", transition: "color 0.3s ease" }}
            onMouseOver={e => (e.currentTarget.style.color = "#f5f5f7")}
            onMouseOut={e  => (e.currentTarget.style.color = "rgba(245,245,247,0.35)")}
          >
            {s.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
