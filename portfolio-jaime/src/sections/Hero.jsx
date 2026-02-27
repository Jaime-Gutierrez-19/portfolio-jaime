function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <p className="hero-kicker">Aerospace Engineer & Full‑Stack Developer</p>
        <h1>Jaime Emmanuel Gutiérrez Ávila</h1>
        <p className="hero-text">
          Desarrollo soluciones que combinan software, diseño industrial y sistemas
          aeroespaciales: desde plataformas web hasta ensambles de UAVs.
        </p>
        <div className="hero-actions">
          <a href="/cv.pdf" className="btn btn-primary">Descargar CV</a>
          <a href="#projects" className="btn btn-secondary">Ver proyectos</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
