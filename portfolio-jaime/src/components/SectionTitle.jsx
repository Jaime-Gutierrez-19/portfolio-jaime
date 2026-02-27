function SectionTitle({ id, label, subtitle }) {
  return (
    <header className="section-header" id={id}>
      <h2>{label}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </header>
  );
}

export default SectionTitle;
