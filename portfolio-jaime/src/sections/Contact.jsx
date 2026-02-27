import SectionTitle from "../components/SectionTitle.jsx";

function Contact() {
  return (
    <section className="section" id="contact">
      <SectionTitle
        label="Contacto"
        subtitle="Abierto a roles de Python, Full‑Stack, diseño CAD y aeroespacial."
      />
      <p>
        Puedes contactarme en{" "}
        <a href="mailto:jega190112@gmail.com">jega190112@gmail.com</a> o vía{" "}
        <a href="https://www.linkedin.com/in/jaime-gutiérrez" target="_blank" rel="noreferrer">
          LinkedIn
        </a>.
      </p>
    </section>
  );
}

export default Contact;
