const SYMS = ["∀ ", "∃ ", "∈ ", "∩ ", "∪ ", "φ ", "ψ ", "∞ ", "∑ ", "□ ", "∧ ", "⟹ ", "∅ ", "QED ", "∂ ", "≠ "];

export default function Particles() {
  return (
    <>
      {SYMS.map((s, i) => (
        <div 
          key={i} 
          className="particle" 
          style={{
            left: `${Math.random() * 100}vw`,
            top: `${Math.random() * 100}vh`,
            animationDuration: `${15 + Math.random() * 20}s`,
            animationDelay: `${Math.random() * 5}s`
          }}
        >
          {s}
        </div>
      ))}
    </>
  );
}