import Particles from './Particles';

export default function Hero() {
  return (
    <div data-sec="0" style={{background: "var(--dark)", color: "#EAE3D9", minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "80px 24px", position: "relative", overflow: "hidden"}}>
      <Particles />
      <div style={{position: "absolute", top:0, left:0, right:0, height:2, background: "linear-gradient(to right,transparent,var(--red),transparent)"}} />
      <div style={{position: "absolute", inset:0, background: "radial-gradient(ellipse 55% 55% at 18% 50%,rgba(139,26,26,.1) 0%,transparent 100%)"}} />
      
      <div className="container" style={{position: "relative", zIndex:1, animation: "fadeUp .8s ease both"}}>
        <div style={{display: "flex", gap:7, marginBottom:28, flexWrap: "wrap"}}>
          {["ZFC", "Топология", "Байес", "Нечёткая логика"].map(t => <span key={t} className="badge">{t}</span>)}
        </div>
        <h1 style={{fontFamily: "Comfortaa", fontSize: "clamp(1.7rem,5vw,3rem)", fontWeight:700, lineHeight:1.2, marginBottom:18, maxWidth:660}}>
          О топологической инвариантности <br/> <span style={{color: "#E8C5C5", fontWeight:300}}>субъективного восприятия</span>
        </h1>
        <p style={{fontFamily: "Crimson Pro", fontSize: "1.15rem", fontStyle: "italic", opacity:.55, marginBottom:10}}>Или, если коротко:</p>
        <p style={{fontFamily: "Comfortaa", fontSize: "clamp(1rem,2.8vw,1.5rem)", fontWeight:600, color: "#E8C5C5", marginBottom:44}}>
          «Почему я не считаю тебя толстой» — доказано математически
        </p>
        <div style={{display: "inline-block", background: "rgba(255,255,255,.04)", border: "1px solid rgba(255,255,255,.09)", borderRadius:12, padding: "16px 26px", marginBottom:44}}>
          <span style={{fontFamily: "JetBrains Mono", fontSize: "1.3rem", letterSpacing:4}}>
            φ  <span style={{color: "var(--red)", margin: "0 10px"}}>⇏</span> ψ
          </span>
          <span style={{fontFamily: "Crimson Pro", fontStyle: "italic", fontSize: ".85rem", opacity:.45, marginLeft:20}}>5 независимых методов</span>
        </div>
        <p style={{fontFamily: "JetBrains Mono", fontSize: ".7rem", opacity:.28, letterSpacing:1}}>Написано в 03:06 ночи. С полной математической ответственностью.</p>
      </div>
      
      <div style={{position: "absolute", bottom:32, left: "50%", transform: "translateX(-50%)", animation: "floatY 2.5s ease-in-out infinite"}}>
        <div style={{width:24, height:38, border: "1.5px solid rgba(255,255,255,.18)", borderRadius:12, display: "flex", justifyContent: "center", paddingTop:7}}>
          <div style={{width:2, height:7, background: "rgba(255,255,255,.35)", borderRadius:2, animation: "floatY 1.4s ease-in-out infinite"}}/>
        </div>
      </div>
    </div>
  );
}