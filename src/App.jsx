import { useState, useEffect } from "react";
import { SECS } from "./data/proofData";
import Hero from "./components/Hero";
import Abstract from "./components/Abstract";
import SectionHeader from "./components/SectionHeader";
import SetTheory from "./components/SetTheory";
import Bayes from "./components/Bayes";
import FuzzyLogic from "./components/FuzzyLogic";
import Conclusion from "./components/Conclusion";

export default function App() {
  const [active, setActive] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => {
      setScrolled(window.scrollY > 280);
      document.querySelectorAll("[data-sec]").forEach((el, i) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * .55 && r.bottom > 0) setActive(i);
      });
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollTo = i => document.querySelectorAll("[data-sec]")[i]?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <nav className="sidenav">
        {SECS.map((s, i) => (
          <div 
            key={i} 
            title={s} 
            className={`navdot ${active === i ? "on" : ""}`} 
            onClick={() => scrollTo(i)}
          />
        ))}
      </nav>
      
      {scrolled && (
        <button className="scrolltop" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>
      )}

      <Hero />
      <Abstract />

      {/* §1 ПОСТАНОВКА */}
      <div data-sec="1" className="section">
        <div className="container">
          <SectionHeader label="§ 1" title="Постановка задачи" subtitle="Что произошло и почему это математическая проблема" />
          <p className="body-text" style={{marginBottom:28}}>
            Субъект <strong>A</strong> (Парень, он же автор) произнёс высказывание φ положительного характера. Субъект <strong>B</strong> (Девушка) произвёл нетривиальную логическую операцию и вывел суждение ψ, которое в φ не содержалось. Формально:
          </p>
          <div className="formula" style={{textAlign: "center", fontSize: "1.05rem", marginBottom:28}}>
            φ <span style={{color: "var(--red)", margin: "0 14px", fontSize: "1.2rem"}}>⇏</span> ψ <span style={{color: "var(--muted)", fontSize: ".8rem", marginLeft:16}}>(что и требуется доказать)</span>
          </div>

          <div style={{display: "grid", gridTemplateColumns: "1fr auto 1fr", gap:14, alignItems: "center", marginBottom:36}}>
            <div className="card hl--gr" style={{textAlign: "center", padding: "22px 18px"}}>
              <span className="badge badge--green" style={{marginBottom:10, display: "inline-block"}}>φ</span>
              <p className="body-text" style={{fontSize: "1rem", marginBottom:8}}>«У тебя ахуенная пизда»</p>
              <span style={{fontFamily: "JetBrains Mono", fontSize: ".78rem", color: "var(--green)"}}>v(φ) = +0.94</span>
            </div>
            <div style={{textAlign: "center"}}>
              <div style={{fontFamily: "JetBrains Mono", fontSize: "2.2rem", color: "var(--red)", lineHeight:1}}>⇏</div>
              <div style={{fontFamily: "Crimson Pro", fontStyle: "italic", fontSize: ".75rem", color: "var(--muted)", marginTop:3}}>не следует</div>
            </div>
            <div className="card hl" style={{textAlign: "center", padding: "22px 18px"}}>
              <span className="badge" style={{marginBottom:10, display: "inline-block"}}>ψ</span>
              <p className="body-text" style={{fontSize: "1rem", marginBottom:8}}>«Ты толстая»</p>
              <span style={{fontFamily: "JetBrains Mono", fontSize: ".78rem", color: "var(--red)"}}>v(ψ) = −0.87</span>
            </div>
          </div>

          <div className="card card--red-edge">
            <span className="badge badge--outline" style={{marginBottom:8, display: "inline-block"}}>Замечание</span>
            <p className="body-text" style={{fontSize: "1rem"}}>Автор отдаёт себе отчёт, что φ — не самый академичный из комплиментов. Красота высказываний не важна в построении теории. Ключевое — <em>валентность</em>: v(φ) = +0.94, что однозначно определяет принадлежность к классу позитивных.</p>
          </div>

          <div className="divider"> <span style={{fontFamily: "JetBrains Mono", fontSize: ".65rem", color: "var(--muted)"}}>дополнение к работе</span> </div>
          <h3 style={{fontFamily: "Comfortaa", fontWeight:600, fontSize: "1.15rem", marginBottom:14}}>Почему мозг вообще так делает?</h3>
          <p className="body-text" style={{marginBottom:20}}>
            С нейрокогнитивной точки зрения, переход φ → ψ является примером <strong>негативного атрибуционного смещения</strong> — когнитивного искажения, при котором позитивные стимулы интерпретируются через призму уже существующих тревог о себе.
          </p>
          <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap:12}}>
            {[
              {t: "Confirmation bias", d: "Мозг ищет подтверждение уже имеющейся тревоги, даже в комплиментах"},
              {t: "Body image distortion", d: "При заниженной самооценке позитивные сигналы декодируются с ошибкой"},
              {t: "Mind reading", d: "Приписывание говорящему тайного смысла, которого в высказывании нет"},
            ].map(it => (
              <div key={it.t} className="card" style={{padding: "18px 20px"}}>
                <div style={{fontFamily: "Comfortaa", fontWeight:600, fontSize: ".85rem", marginBottom:7, color: "var(--red)"}}>{it.t}</div>
                <p style={{fontFamily: "Crimson Pro", fontSize: ".92rem", lineHeight:1.65, color: "var(--muted)"}}>{it.d}</p>
              </div>
            ))}
          </div>
          <p className="body-text" style={{marginTop:18, fontStyle: "italic", color: "var(--muted)", fontSize: "1rem"}}>
            Ни одно из этих искажений не является дефектом — это эволюционные механизмы защиты. Но математика показывает: в данном случае они срабатывают ложно.
          </p>
        </div>
      </div>

      {/* §2 ОПРЕДЕЛЕНИЯ */}
      <div data-sec="2" className="section section--dark">
        <div className="container">
          <SectionHeader label="§ 2" title="Предварительные определения" subtitle="Формализуем понятия — без этого математики не бывает" dark />
          <div style={{display: "grid", gap:14}}>
            {[
              {n: "2.1", t: "Пространство высказываний 𝒰", d: "Универсальное множество всех высказываний, снабжённое булевой алгеброй ¬, ∧, ∨.", f: "𝒰 = { все высказывания } со структурой (𝒰, ¬, ∧, ∨)"},
              {n: "2.2", t: "Функция валентности v: 𝒰 → [−1, 1]", d: "v > 0 — позитивная коннотация, v < 0 — негативная. По лингвистическому корпусу (n = 10³):", f: "v(φ) = +0.94 ± 0.03\nv(ψ) = −0.87 ± 0.05"},
              {n: "2.3", t: "Семантическая метрика d_s", d: "Расстояние между смыслами через N-мерные эмбеддинги (N ≈ 1536). Аналог: расстояние между городами, только в пространстве смыслов слов.", f: "d_s(α, β) = ‖ẽ_α − ẽ_β‖₂"},
              {n: "2.4", t: "Множество положительного восприятия 𝒫_A", d: "Конфигурации тела, которые субъект A считает привлекательными. Спойлер: конфигурация B туда входит.", f: "𝒫_A = { m ∈ ℳ | P_A(m) ≥ θ_A }"},
            ].map(it => (
              <div key={it.n} className="card card--dark" style={{display: "grid", gridTemplateColumns: "32px 1fr", gap:18}}>
                <div style={{fontFamily: "JetBrains Mono", fontSize: "1.2rem", fontWeight: "600", color: "rgba(139,26,26,.55)", paddingTop:2}}>{it.n}</div>
                <div>
                  <h3 style={{fontFamily: "Comfortaa", fontSize: ".95rem", fontWeight:600, marginBottom:7, color: "#EAE3D9"}}>{it.t}</h3>
                  <p className="body-text body-text--lgt" style={{fontSize: ".92rem", marginBottom:9}}>{it.d}</p>
                  <div className="formula formula--dark">{it.f}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <SetTheory />

      {/* §4 ТОПОЛОГИЯ */}
      <div data-sec="4" className="section section--dark">
        <div className="container">
          <SectionHeader label="§ 4 — 7" title="Топологическое доказательство" subtitle="Москва и Владивосток в пространстве смыслов" dark />
          
          <div className="card card--dark card--red-edge" style={{marginBottom:24}}>
            <div style={{display: "flex", gap:10, alignItems: "center", marginBottom:10, flexWrap: "wrap"}}>
              <span className="badge">Теорема 4.1</span>
              <span style={{fontFamily: "Crimson Pro", fontStyle: "italic", color: "#EAE3D9", fontSize: "1rem"}}>О топологическом расстоянии</span>
            </div>
            <p className="body-text body-text--lgt" style={{marginBottom:12}}>В пространстве (𝒰, τ_s) высказывания φ и ψ принадлежат разным связным компонентам C_φ и C_ψ:</p>
            <div className="formula formula--dark" style={{textAlign: "center"}}>d_s(φ, ψ) = 1.83 ≫ ε = 0.1 &nbsp; &nbsp; ⟹ &nbsp; &nbsp; C_φ ∩ C_ψ = ∅</div>
            <div className="proof" style={{marginTop:14}}>
              Расстояние 1.83 при пороге близости 0.1 — это Москва и Владивосток в пространстве смыслов. <br/>
              Никакого ε-пути, соединяющего φ и ψ, не существует. <br/>
              <em>→ Разные связные компоненты по определению. ■</em>
            </div>
          </div>

          <div className="card card--dark" style={{marginBottom:24}}>
             {/* Placeholder for SemanticViz component if needed, simplified for brevity */}
             <div style={{padding:20, textAlign:"center", color:"var(--muted)"}}>Визуализация проекции пространства смыслов (ℝ¹⁵³⁶ → 2D)</div>
          </div>

          <div className="hl--dk" style={{padding: "22px 26px"}}>
            <h3 style={{fontFamily: "Comfortaa", fontSize: "1rem", fontWeight:600, marginBottom:10, color: "#EAE3D9"}}>Что реально произошло в голове?</h3>
            <p className="body-text body-text--lgt" style={{fontSize: ".95rem"}}>
              Переход φ → ψ потребовал бы цепочки: «хорошо о форме» → «форма важна» → «форма может быть другой» → «моя форма нехороша». Каждый шаг — логический скачок без обоснования в φ. Это не вывод — это домысливание. Математически: <strong style={{color: "#E8C5C5"}}>non sequitur</strong>.
            </p>
          </div>
        </div>
      </div>

      <Bayes />
      <FuzzyLogic />
      <Conclusion />

      <div style={{background: "var(--dark)", padding: "24px", textAlign: "center", borderTop: "1px solid rgba(255,255,255,.04)"}}>
        <p style={{fontFamily: "JetBrains Mono", fontSize: ".65rem", color: "rgba(234,227,217,.2)", letterSpacing:1.5}}>
          φ ⇏ ψ &nbsp;· &nbsp; QED &nbsp;· &nbsp; ∀ε &gt; 0 ∃ любовь &nbsp;· &nbsp; Институт доказательства любви им. А.И. Кострыкиной · {new Date().getFullYear()}
        </p>
      </div>
    </>
  );
}