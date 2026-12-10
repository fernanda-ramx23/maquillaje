
function Testimonioscasos() {
  const testimonios = [
    {
      nombre: "María López",
      opinion: "Me encantan los productos de Glamour Beauty. Tienen mucha variedad y excelente atención.",
      estrellas: "★★★★★"
    },
    {
      nombre: "Andrea Martínez",
      opinion: "Encontré mis labiales favoritos. Los productos son muy bonitos y de buena calidad.",
      estrellas: "★★★★★"
    },
    {
      nombre: "Sofía Hernández",
      opinion: "La tienda tiene productos para todos los gustos. Me encantó mi experiencia de compra.",
      estrellas: "★★★★★"
    }
  ];

  return (
    <section id="testimonios" className="testimonios">

      <h2>Lo que dicen nuestros clientes</h2>

      <p>Tu opinión es muy importante para nosotros.</p>

      <div className="testimonios-contenedor">

        {testimonios.map((cliente, index) => (
          <div className="testimonio-card" key={index}>

            <div className="estrellas">
              {cliente.estrellas}
            </div>

            <p>"{cliente.opinion}"</p>

            <h3>{cliente.nombre}</h3>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Testimonioscasos;
