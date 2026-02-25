import Venn from './Venn';
import { VAL_CHART_DATA } from '../data/proofData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ReferenceLine } from "recharts";

export default function SetTheory() {
  return (
    <div data-sec="3" className="section">
      <div className="container">
        <p className="sec-label">§ 3</p>
        <h2 className="sec-title">Теоретико-множественный анализ</h2>
        <p className="sec-sub">ZFC согласен с автором. Доказываем Φ ∩ Ψ = ∅</p>

        <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap:14, marginBottom:28}}>
          <div className="card hl--gr">
            <span className="badge badge--green" style={{marginBottom:10, display: "inline-block"}}>Φ</span>
            <p style={{fontFamily: "Crimson Pro", fontSize: ".92rem", marginBottom:10}}>Множество позитивных высказываний</p>
            <div className="formula" style={{background: "rgba(45,106,79,.07)", borderColor: "rgba(45,106,79,.18)", fontSize: ".78rem"}}>{ "{ s ∈ 𝒰 | v(s) > 0.5 }" }</div>
            <p style={{fontFamily: "JetBrains Mono", fontSize: ".78rem", color: "var(--green)", marginTop:8}}>✓ φ ∈ Φ</p>
          </div>
          <div className="card hl">
            <span className="badge" style={{marginBottom:10, display: "inline-block"}}>Ψ</span>
            <p style={{fontFamily: "Crimson Pro", fontSize: ".92rem", marginBottom:10}}>Высказывания об избытке массы</p>
            <div className="formula" style={{background: "rgba(139,26,26,.05)", borderColor: "rgba(139,26,26,.15)", fontSize: ".78rem"}}>{ "{ s ∈ 𝒰 | s содержит\nутверждение «толстая» }" }</div>
            <p style={{fontFamily: "JetBrains Mono", fontSize: ".78rem", color: "var(--red)", marginTop:8}}>✓ ψ ∈ Ψ</p>
          </div>
        </div>

        <div className="card card--red-edge" style={{marginBottom:28}}>
          <div style={{display: "flex", gap:10, alignItems: "center", marginBottom:10}}>
            <span className="badge">Лемма 3.1</span>
            <span style={{fontFamily: "JetBrains Mono", fontSize: ".95rem"}}>Φ ∩ Ψ = ∅</span>
          </div>
          <div className="proof">
            <b>Доказательство (от противного):</b> <br/>
            Пусть ∃ s₀ : v(s₀) &gt; 0.5 ∧ s₀ ∈ Ψ <br/>
            По корпусу: ∀ s ∈ Ψ → v(s) &lt; −0.2 <br/>
            Тогда v(s₀) &gt; 0.5 ∧ v(s₀) &lt; −0.2 одновременно <br/>
            <em>→ Противоречие. В математике так нельзя. ■</em>
          </div>
          <div className="hl--gr" style={{marginTop:14}}>
            <p className="body-text" style={{fontSize: ".95rem"}}>
              <strong>Следствие:</strong> φ ∈ Φ, ψ ∈ Ψ, Φ ∩ Ψ = ∅ → <strong>φ ⇏ ψ</strong> <span className="qed">QED</span>
            </p>
          </div>
        </div>

        <p style={{fontFamily: "Crimson Pro", fontStyle: "italic", color: "var(--muted)", fontSize: ".9rem", marginBottom:16}}>Диаграмма Эйлера–Венна — наведите на область</p>
        <div className="card" style={{padding:22, marginBottom:32}}> <Venn/> </div>

        <div className="divider"> <span style={{fontFamily: "JetBrains Mono", fontSize: ".65rem", color: "var(--muted)"}}>контекст</span> </div>
        <h3 style={{fontFamily: "Comfortaa", fontWeight:600, fontSize: "1.1rem", marginBottom:18}}>Валентность φ на фоне других высказываний</h3>
        <div className="card" style={{padding:22}}>
          <ResponsiveContainer width="100%" height={190}>
            <BarChart data={VAL_CHART_DATA} margin={{top:16,bottom:0}}>
              <CartesianGrid strokeDasharray="2 4" stroke="rgba(44,44,58,.07)" vertical={false}/>
              <XAxis dataKey="n" fontSize={10} fontFamily="JetBrains Mono" tick={{fill: "var(--muted)"}} axisLine={false} tickLine={false}/>
              <YAxis domain={[-1,1]} fontSize={9} fontFamily="JetBrains Mono" tick={{fill: "var(--muted)"}} axisLine={false} tickLine={false}/>
              <ReferenceLine y={0} stroke="rgba(44,44,58,.18)"/>
              <Tooltip contentStyle={{fontFamily: "JetBrains Mono", fontSize: ".72rem", borderRadius:8, border: "1px solid var(--border)", background: "white"}}/>
              <Bar dataKey="v" radius={[5,5,5,5]} maxBarSize={48}>
                {VAL_CHART_DATA.map((d,i) => <Cell key={i} fill={d.f}/>)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <p style={{fontFamily: "Crimson Pro", fontStyle: "italic", color: "var(--muted)", fontSize: ".82rem", marginTop:10, textAlign: "center"}}>φ и ψ — на противоположных полюсах.</p>
        </div>
      </div>
    </div>
  );
}