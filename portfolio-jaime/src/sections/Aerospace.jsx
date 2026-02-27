import SectionTitle from "../components/SectionTitle.jsx";

function Aerospace() {
  return (
    <section className="section" id="aerospace">
      <SectionTitle
        label="Proyectos Aeroespaciales"
        subtitle="Simulación, aerodinámica y análisis estructural."
      />
      <p>
        Incluye proyectos como diseño de ala volante, prototipo de motor cohete,
        modelos para SAE AeroDesign y análisis FEA de estructuras.
      </p>
    </section>
  );
}

export default Aerospace;
