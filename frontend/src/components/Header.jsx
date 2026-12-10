
function Header({ onSeleccionAdmin }) {
  return (
    <header className="header">

      <div className="logo">
        <img
          src="/logo-fercus.png"
          alt="Logotipo Glamour Beauty"
          className="logo-img"
        />

        <div className="logo-text">
          <h1>Glamour Beauty</h1>
          <span>Tu belleza, tu esencia</span>
        </div>
      </div>

      <nav className="navbar">

        <a href="#inicio">Inicio</a>
        <a href="#sobrenosotros">Nosotros</a>
        <a href="#misionvision">Misión y Visión</a>
        <a href="#productos">Productos</a>
        <a href="#galeria">Galería</a>
        <a href="#clientes">Clientes</a>
        <a href="#testimonios">Testimonios</a>
        <a href="#contacto">Contacto</a>
        <a href="#redes">Redes Sociales</a>
        <a href="#privacidad">Aviso de privacidad</a>

        {/* ADMINISTRACIÓN */}
        <div className="dropdown">

          <button
            type="button"
            className="dropdown-btn"
          >
            Administración ▾
          </button>

          <div className="dropdown-content">

            <button
              type="button"
              onClick={() => onSeleccionAdmin("clientes")}
            >
              Clientes
            </button>

            <button
              type="button"
              onClick={() => onSeleccionAdmin("productos")}
            >
              Productos
            </button>

          </div>
        </div>

      </nav>
    </header>
  );
}

export default Header;
