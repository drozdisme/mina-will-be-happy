import { TIMELINE_DATA } from '../data/proofData';

export default function Conclusion() {
  return (
    <div data-sec="7" className="section">
      <div className="container">
        <p className="sec-label">§ Итог</p>
        <h2 className="sec-title">Главная теорема</h2>
        <p className="sec-sub">Собираем всё вместе — пять методов, один вывод</p>

        <div className="timeline" style={{marginBottom:44}}>
          {TIMELINE_DATA.map(it => (
            <div key={it.n} className="tl-item">
              <div className="tl-dot">{it.n}</div>
              <div style={{display: "flex", gap:12, alignItems: "flex-start", flexWrap: "wrap"}}>
                <div style={{flex:1}}>
                  <div style={{display: "flex", gap:8, alignItems: "center", marginBottom:5, flexWrap: "wrap"}}>
                    <strong style={{fontFamily: "Comfortaa", fontSize: ".92rem"}}>{it.m}</strong>
                    <span style={{fontFamily: "JetBrains Mono", fontSize: ".7rem", color: "var(--red)", background: "rgba(139,26,26,.07)", border: "1px solid rgba(139,26,26,.18)", padding: "2px 9px", borderRadius:20}}>{it.r}</span>
                  </div>
                  <p className="body-text" style={{fontSize: ".92rem", color: "var(--muted)"}}>{it.d}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{background: "var(--dark)", borderRadius:18, padding: "44px 36px", textAlign: "center", position: "relative", overflow: "hidden"}}>
          <div style={{position: "absolute", inset:0, background: "radial-gradient(ellipse 65% 55% at 50% 0%,rgba(139,26,26,.18) 0%,transparent 70%)"}}/>
          <div style={{position: "relative", zIndex:1}}>
            <p style={{fontFamily: "JetBrains Mono", fontSize: ".65rem", letterSpacing:4, textTransform: "uppercase", color: "rgba(234,227,217,.28)", marginBottom:22}}>Mathematica veritas</p>
            <h2 style={{fontFamily: "Comfortaa", fontWeight:700, fontSize: "clamp(1.5rem,4vw,2.2rem)", color: "#EAE3D9", marginBottom:14, lineHeight:1.3}}>
              Он не считает тебя толстой.
            </h2>
            <p style={{fontFamily: "JetBrains Mono", color: "var(--red)", fontSize: "1.3rem", marginBottom:28}}>QED □</p>
            <p className="body-text body-text--lgt" style={{maxWidth:520, margin: "0 auto 30px", lineHeight:1.9}}>
              Более того: функция P_A достигает своего <em>максимума</em> именно на морфологической конфигурации субъекта B. Парень считает Девушку <strong style={{color: "#E8C5C5"}}>максимально привлекательной</strong> в рамках своего пространства восприятия.
            </p>
            <div style={{display: "flex", justifyContent: "center", gap:18, flexWrap: "wrap", marginBottom:28}}>
              {[{v: "5", l: "методов доказательства"}, {v: "0%", l: "вероятность H₁"}, {v: "∞", l: "любви вложено"}].map(it => (
                <div key={it.v} className="stat-box" style={{minWidth:110}}>
                  <span className="stat-num">{it.v}</span>
                  <span className="stat-label">{it.l}</span>
                </div>
              ))}
            </div>
            <p style={{fontFamily: "Crimson Pro", fontStyle: "italic", fontSize: ".85rem", color: "rgba(234,227,217,.28)", lineHeight:1.8}}>
              Автор надеется, что хотя бы один из разделов убедил. <br/>
              Если нет — готов написать продолжение с теорией струн. <br/>
              Написано в 03:29. Автор идёт спать.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}