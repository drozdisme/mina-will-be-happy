export default function Abstract() {
  return (
    <div style={{background: "var(--light2)", padding: "36px 24px", borderBottom: "1px solid var(--border)"}}>
      <div className="container">
        <div className="card card--red-edge" style={{background: "#fffdf9"}}>
          <span className="badge badge--outline" style={{marginBottom:10, display: "inline-block"}}>Аннотация</span>
          <p className="body-text">
            Данная работа возникла с единственной целью: чтобы моя любимая девушка лишний раз не переживала. Методами <em>булевой алгебры, топологии, теории категорий, байесовского вывода и нечёткой логики</em> строго доказывается, что импликация <strong>φ ⟹ ψ</strong> ложна при любой разумной интерпретации.
          </p>
        </div>
      </div>
    </div>
  );
}