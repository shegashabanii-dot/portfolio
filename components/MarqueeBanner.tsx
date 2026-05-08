"use client";

const items = [
  "Visual Design", "UI/UX", "Brand Identity", "Motion Design",
  "Web Design", "AI-Powered", "Typography", "Interaction Design",
  "Design Systems", "Creative Direction", "Figma", "Product Design",
];

export default function MarqueeBanner() {
  const doubled = [...items, ...items];
  return (
    <div style={{
      padding: "22px 0",
      borderTop: "1px solid rgba(255,255,255,0.07)",
      borderBottom: "1px solid rgba(255,255,255,0.07)",
      overflow: "hidden",
    }}>
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span key={i} style={{
            display: "inline-flex", alignItems: "center", gap: 20,
            paddingRight: 20,
            fontFamily: "'Bricolage Grotesque',sans-serif",
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: i % 3 === 0 ? "#b48ef7" : i % 3 === 1 ? "rgba(245,245,247,0.45)" : "#5bf5a2",
          }}>
            {item}
            <span style={{ color: "rgba(245,245,247,0.2)", fontSize: 18 }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
