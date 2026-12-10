
function Clientesaliados() {
  const marcas = [
    {
      nombre: "Maybelline",
      descripcion: "Maquillaje para todos los estilos."
    },
    {
      nombre: "L'Oréal Paris",
      descripcion: "Belleza y cuidado personal."
    },
    {
      nombre: "NYX Professional",
      descripcion: "Color y creatividad."
    },
    {
      nombre: "e.l.f. Cosmetics",
      descripcion: "Productos de belleza accesibles."
    }
  ];

  return (
    <section id="clientes" className="clientes">

      <h2>Nuestros Clientes y Aliados</h2>

      <p>
        Trabajamos con marcas reconocidas del mundo
        de la belleza para ofrecerte diferentes opciones.
      </p>

      <div className="clientes-contenedor">

        {marcas.map((marca, index) => (
          <div className="cliente-card" key={index}>
            <h3>{marca.nombre}</h3>
            <p>{marca.descripcion}</p>
          </div>
        ))}

      </div>

    </section>
  );
}

export default Clientesaliados;
