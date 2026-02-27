function Navbar() {
  return (
    <header className="navbar">
      <nav className="navbar-inner">
        <a href="#hero" className="logo">
          Jaime Gutiérrez
        </a>
        <ul className="nav-links">
          <li><a href="#about">Sobre mí</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Proyectos</a></li>
          <li><a href="#industrial">Diseño Industrial</a></li>
          <li><a href="#aerospace">Aeroespacial</a></li>
          <li><a href="#contact">Contacto</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
