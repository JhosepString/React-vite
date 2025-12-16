export default function Navbar() {
  return (
    <nav
      className="navbar navbar-expand-md fixed-top"
      style={{
        background: "rgba(5,5,5,0.85)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(34,211,238,0.15)",
        height: "80px"
      }}
    >
      <div className="container">
        <a className="navbar-brand fw-bold text-light" href="#hero">
          Mi Portafolio
        </a>

        <button
          className="navbar-toggler bg-dark"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#nav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav ms-auto gap-3">
            <li><a className="nav-link text-light" href="#hero">Inicio</a></li>
            <li><a className="nav-link text-light" href="#about">Sobre mí</a></li>
            <li><a className="nav-link text-light" href="#projects">Proyectos</a></li>
            <li><a className="nav-link text-light" href="#skills">Habilidades</a></li>
            <li><a className="nav-link text-light" href="#contact">Contacto</a></li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
