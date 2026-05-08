"use client";

export function Circle({ size = 80, color = "#b48ef7", style = {} }: {
  size?: number; color?: string; style?: React.CSSProperties;
}) {
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: color, ...style }} />
  );
}

export function Star({ size = 60, color = "#f7e25b", style = {} }: {
  size?: number; color?: string; style?: React.CSSProperties;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" style={style}>
      <path
        d="M30 2L34.9 22.5L55 22.5L39.4 35.3L44.3 55.8L30 44.4L15.7 55.8L20.6 35.3L5 22.5L25.1 22.5L30 2Z"
        fill={color}
      />
    </svg>
  );
}

export function Leaf({ size = 70, color = "#5bf5a2", style = {} }: {
  size?: number; color?: string; style?: React.CSSProperties;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 70 70" fill="none" style={style}>
      <path
        d="M35 5C35 5 65 20 65 45C65 57 50 65 35 65C20 65 5 57 5 45C5 20 35 5 35 5Z"
        fill={color}
      />
    </svg>
  );
}

export function Ring({ size = 80, color = "#5bc8f7", style = {} }: {
  size?: number; color?: string; style?: React.CSSProperties;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" style={style}>
      <circle cx="40" cy="40" r="34" stroke={color} strokeWidth="8" fill="none" />
    </svg>
  );
}

export function Cross({ size = 50, color = "#ff6b5b", style = {} }: {
  size?: number; color?: string; style?: React.CSSProperties;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 50 50" fill="none" style={style}>
      <rect x="21" y="2" width="8" height="46" rx="4" fill={color} />
      <rect x="2" y="21" width="46" height="8" rx="4" fill={color} />
    </svg>
  );
}

export function Diamond({ size = 60, color = "#f75bb4", style = {} }: {
  size?: number; color?: string; style?: React.CSSProperties;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" style={style}>
      <path d="M30 2L58 30L30 58L2 30L30 2Z" fill={color} />
    </svg>
  );
}

export function Squiggle({ width = 120, color = "#b48ef7", style = {} }: {
  width?: number; color?: string; style?: React.CSSProperties;
}) {
  return (
    <svg width={width} height={30} viewBox="0 0 120 30" fill="none" style={style}>
      <path
        d="M2 15 C22 2, 38 28, 58 15 S94 2, 118 15"
        stroke={color} strokeWidth="3" strokeLinecap="round" fill="none"
      />
    </svg>
  );
}
