import SectionTitle from "../components/SectionTitle.jsx";

function About() {
  return (
    <section className="section" id="about">
      <SectionTitle
        label="Sobre mí"
        subtitle="Ingeniero aeroespacial en formación, desarrollador Full‑Stack y diseñador CAD."
      />
      <p>
        Actualmente estudio Ingeniería Aeroespacial y trabajo en proyectos de
        desarrollo web, automatización y diseño de piezas y ensambles tipo UAV.
        Este portafolio resume mi experiencia técnica y proyectos destacados.
      </p>
    </section>
  );
}

export default About;
