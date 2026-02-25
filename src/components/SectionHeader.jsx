export default function SectionHeader({ label, title, subtitle, dark = false }) {
  return (
    <>
      <p className="sec-label">{label}</p>
      <h2 className="sec-title" style={dark ? {color: "#EAE3D9"} : {}}>{title}</h2>
      <p className="sec-sub">{subtitle}</p>
    </>
  );
}