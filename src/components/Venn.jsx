import { useState } from "react";

export default function Venn() {
  const [hov, setHov] = useState(null);
  return (
    <svg viewBox="0 0 460 220" style={{width: "100%"}}>
      <ellipse className="venn-el" cx="158" cy="114" rx="105" ry="80" fill={hov=== "phi "? "rgba(45,106,79,.32)": "rgba(45,106,79,.16)"} stroke="#2D6A4F" strokeWidth="1.8" onMouseEnter={() => setHov("phi")} onMouseLeave={() => setHov(null)}/>
      <ellipse className="venn-el" cx="302" cy="114" rx="105" ry="80" fill={hov=== "psi "? "rgba(139,26,26,.32)": "rgba(139,26,26,.16)"} stroke="#8B1A1A" strokeWidth="1.8" onMouseEnter={() => setHov("psi")} onMouseLeave={() => setHov(null)}/>
      <text x="130" y="110" fill={hov=== "phi "? "#2D6A4F": "var(--muted)"} style={{fontFamily: "Crimson Pro", fontSize: "1.2rem"}}>𝒜 φ</text>
      <text x="330" y="110" fill={hov=== "psi "? "#8B1A1A": "var(--muted)"} style={{fontFamily: "Crimson Pro", fontSize: "1.2rem"}}>𝒞 ψ</text>
      
      {hov && <text x="230" y="180" textAnchor="middle" style={{fontFamily: "Crimson Pro", fontStyle: "italic", color: "var(--muted)", fontSize: ".88rem", fill: "var(--muted)"}}>{hov=== "phi "? "φ ∈ 𝒜 — позитивное высказывание": "ψ ∈ 𝒞 — негативная оценка"}</text>}
    </svg>
  );
}