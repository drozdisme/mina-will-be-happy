import { useState } from "react";

export default function FuzzyLogic() {
  const [x, setX] = useState(0.88);
  const sig = v => 1 / (1 + Math.exp(-5 * v));
  const val = x * 2 - 1;
  const muAttr = sig(val);
  const muFat = Math.max(0, sig(-val - .1));
  const luk = Math.max(0, muAttr + muFat - 1);

  return (
    <div data-sec="6" className="section section--mid">
      <div className="container">
        <p className="sec-label">§ 8</p>
        <h2 className="sec-title">Нечёткая логика Заде</h2>
        <p className="sec-sub">Даже в логике, созданной для полутонов, пересечение = 0</p>

        <p className="body-text" style={{marginBottom:24}}>
          Применим t-норму Łukasiewicz к вычислению принадлежности φ классу «толстая». Если где-то и можно было найти зазор — то именно здесь.
        </p>
        <div className="formula" style={{marginBottom:24}}>
          μ_attr(x) = 1 / (1 + e^(−5x)) <br/>
          μ_attr∩fat(φ) = max(0, μ_attr(φ) + μ_fat(φ) − 1)
        </div>
        
        <div className="card" style={{padding:26, marginBottom:22}}>
          <div style={{marginBottom:18}}>
            <div style={{display: "flex", justifyContent: "space-between", marginBottom:8}}>
              <span className="body-text" style={{fontSize: ".95rem"}}>Значение v(φ)</span>
              <span style={{fontFamily: "JetBrains Mono", color: "var(--red)", fontWeight: "600"}}>{val >=0? "+ ": ""}{val.toFixed(2)}</span>
            </div>
            <input type="range" min="0" max="1" step="0.01" value={x} onChange={e => setX(+e.target.value)}/>
            <div style={{display: "flex", justifyContent: "space-between", fontSize: ".68rem", color: "var(--muted)", marginTop:4}}>
              <span>−1 (оскорбление)</span><span>0</span><span>+1 (комплимент)</span>
            </div>
          </div>

          <div style={{display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap:10}}>
            {[{k: "μ_attr", label: "Привлекательность", v:muAttr, c: "#2D6A4F"}, {k: "μ_fat", label: "«Толстая»", v:muFat, c: "var(--red)"}, {k: "μ_∩", label: "Пересечение", v:luk, c: "#C9A84C"}].map(it => (
              <div key={it.k} className="card" style={{padding: "16px 14px", textAlign: "center"}}>
                <div style={{fontFamily: "JetBrains Mono", fontSize: ".7rem", color: "var(--muted)", marginBottom:7}}>{it.k}</div>
                <div style={{fontFamily: "JetBrains Mono", fontSize: "1.35rem", fontWeight: "700", color:it.c}}>{it.v.toFixed(3)}</div>
                <div style={{fontSize: ".7rem", color: "var(--muted)", marginTop:5}}>{it.label}</div>
              </div>
            ))}
          </div>
          
          {x > .65 && <div className="hl" style={{marginTop:14}}>
            <p className="body-text" style={{fontSize: ".95rem"}}>При v(φ) = <span style={{fontFamily: "JetBrains Mono", color: "var(--red)"}}>+{val.toFixed(2)}</span> → μ_∩ = 0.000. Нечёткая логика не нашла тут никаких полутонов.</p>
          </div>}
        </div>

        <div className="card card--red-edge" style={{marginBottom:28}}>
          <span className="badge badge--outline" style={{marginBottom:8, display: "inline-block"}}>Результат</span>
          <p className="body-text" style={{fontSize: "1rem"}}>При φ: μ_attr = 0.94, μ_fat ≈ 0. Пересечение по Łukasiewicz: <strong style={{fontFamily: "JetBrains Mono", color: "var(--red)"}}>0.000</strong>. Нечёткая логика не нашла тут никаких полутонов.</p>
        </div>
      </div>
    </div>
  );
}