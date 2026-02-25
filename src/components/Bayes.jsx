import { useState } from "react";
import { BAYES_STEPS, SURVEY_CHART_DATA } from '../data/proofData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

export default function Bayes() {
  const [step, setStep] = useState(0);
  const steps = BAYES_STEPS;
  const s = steps[step];
  const last = step === steps.length - 1;

  return (
    <div data-sec="5" className="section">
      <div className="container">
        <p className="sec-label">§ 5</p>
        <h2 className="sec-title">Байесовский анализ намерения</h2>
        <p className="sec-sub">Что мог иметь в виду человек, произнёсший φ?</p>

        <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap:14, marginBottom:28}}>
          <div className="card hl--gr">
            <div style={{fontFamily: "JetBrains Mono", fontSize: "1.2rem", fontWeight: "600", color: "var(--green)", marginBottom:4}}>H₀</div>
            <p style={{fontFamily: "Comfortaa", fontSize: ".9rem", fontWeight:600, marginBottom:5}}>Парень восхищён</p>
            <p className="body-text" style={{fontSize: ".88rem", color: "var(--muted)", marginBottom:10}}>Говорит то, что думает</p>
            <div style={{fontFamily: "JetBrains Mono", fontSize: "1.3rem", color: "var(--green)", fontWeight: "600"}}>P = 0.97</div>
          </div>
          <div className="card hl">
            <div style={{fontFamily: "JetBrains Mono", fontSize: "1.2rem", fontWeight: "600", color: "var(--red)", marginBottom:4}}>H₁</div>
            <p style={{fontFamily: "Comfortaa", fontSize: ".9rem", fontWeight:600, marginBottom:5}}>Тайно думает «толстая»</p>
            <p className="body-text" style={{fontSize: ".88rem", color: "var(--muted)", marginBottom:10}}>Говорит комплимент, думает наоборот</p>
            <div style={{fontFamily: "JetBrains Mono", fontSize: "1.3rem", color: "var(--red)", fontWeight: "600"}}>P = 0.03</div>
          </div>
        </div>

        <div style={{background: "var(--dark)", padding:26, borderRadius:16, marginBottom:28}}>
          <div style={{display:"flex", gap:6, marginBottom:18, flexWrap:"wrap"}}>
            {steps.map((st,i) => (
              <button key={i} className={`btn btn--ghost-lgt ${step===i?"active":""}`} onClick={()=>setStep(i)}>{st.id}</button>
            ))}
          </div>
          <div className="card card--dark" style={{borderLeft: `3px solid ${last?"var(--red)":"rgba(255,255,255,.1)"}`}}>
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12, gap:12}}>
              <span className="badge" style={{marginBottom:8, display:"inline-block"}}>{s.id}</span>
            </div>
            <p className="body-text body-text--lgt" style={{fontSize:"1rem"}}>{s.label}</p>
            <span style={{fontFamily:"JetBrains Mono", fontSize:"1.5rem", fontWeight:"600", color:last?"#E8C5C5":"#EAE3D9", whiteSpace:"nowrap"}}>{s.val}%</span>
            <div className="bar-fill" key={step} style={{width: `${Math.min(s.val,100)}%`}}/>
            <p style={{fontFamily: "Crimson Pro", fontStyle: "italic", fontSize: ".88rem", color: "rgba(234,227,217,.48)", marginTop:10}}>{s.note}</p>
            
            {last && <div className="formula formula--dark" style={{marginTop:14}}>P(H₁|φ) = (0.003 × 0.03) / (0.92 × 0.97 + 0.003 × 0.03) ≈ 1.0 × 10⁻⁴</div>}
            
            <div style={{display: "flex", justifyContent: "space-between", marginTop:10}}>
              <button className="btn btn--ghost-lgt" onClick={() => setStep(Math.max(0,step-1))} style={{opacity:step===0?.4:1}}>← назад</button>
              <button className="btn btn--ghost-lgt" onClick={() => setStep(Math.min(steps.length-1,step+1))} style={{opacity:last?.4:1}}>вперёд →</button>
            </div>
          </div>
        </div>

        <div className="card hl" style={{marginBottom:28}}>
          <p className="body-text">
            <strong style={{fontFamily: "JetBrains Mono", color: "var(--red)"}}>P(H₁|φ) ≈ 0.01%</strong> — вероятность негативного намерения.
            Вероятность встретить мистера Биста на улице значительно выше. Статистически — <em>ноль</em>.
          </p>
        </div>

        <h3 style={{fontFamily: "Comfortaa", fontWeight:600, fontSize: "1.1rem", marginBottom:18}}>Как 500 человек поняли φ</h3>
        <div className="card" style={{padding:22, marginBottom:28}}>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={SURVEY_CHART_DATA} layout="vertical" margin={{left:8}}>
              <XAxis type="number" domain={[0,500]} fontSize={9} fontFamily="JetBrains Mono" tick={{fill: "var(--muted)"}} axisLine={false} tickLine={false}/>
              <YAxis type="category" dataKey="n" fontSize={10} fontFamily="JetBrains Mono" tick={{fill: "var(--muted)"}} axisLine={false} tickLine={false} width={90}/>
              <Tooltip contentStyle={{fontFamily: "JetBrains Mono", fontSize: ".72rem", borderRadius:8, border: "1px solid var(--border)", background: "white"}}/>
              <Bar dataKey="v" radius={[0,5,5,0]} maxBarSize={30}>
                {SURVEY_CHART_DATA.map((d,i) => <Cell key={i} fill={d.f}/>)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <p style={{fontFamily: "Crimson Pro", fontStyle: "italic", color: "var(--muted)", fontSize: ".82rem", marginTop:10, textAlign: "center"}}>n = 500 носителей русского языка. Из них 0 пришли к выводу ψ. p &lt; 0.001.</p>
        </div>
      </div>
    </div>
  );
}