
function Serviciosproductos() {
  const productos = [
    {
      nombre: "Labiales",
      precio: "$120",
      imagen: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500",
      descripcion: "Labiales de diferentes tonos y acabados."
    },
    {
      nombre: "Paletas de sombras",
      precio: "$250",
      imagen: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500",
      descripcion: "Colores para crear diferentes estilos."
    },
    {
      nombre: "Bases de maquillaje",
      precio: "$180",
      imagen: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500",
      descripcion: "Bases para complementar tu maquillaje."
    },
    {
      nombre: "Rubores",
      precio: "$130",
      imagen: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500",
      descripcion: "Dale color y luminosidad a tu rostro."
    },
    {
      nombre: "Brochas",
      precio: "$160",
      imagen: "https://images.unsplash.com/photo-1526045478516-99145907023c?w=500",
      descripcion: "Accesorios para aplicar tu maquillaje."
    },
    {
      nombre: "Máscara de pestañas",
      precio: "$145",
      imagen: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=500",
      descripcion: "Complementa tu mirada."
    }
  ];

  return (
    <section id="productos" className="productos">

      <h2>Nuestros Productos</h2>

      <p className="productos-intro">
        Descubre nuestra colección de maquillaje
        y encuentra tus productos favoritos.
      </p>

      <div className="productos-contenedor">

        {productos.map((producto, index) => (
          <div className="producto-card" key={index}>

            <img
              src={producto.imagen}
              alt={producto.nombre}
            />

            <h3>{producto.nombre}</h3>

            <p>{producto.descripcion}</p>

            <h4>{producto.precio}</h4>

            <button
              onClick={() =>
                alert("¡Gracias por tu interés en " + producto.nombre + "!")
              }
            >
              Ver producto
            </button>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Serviciosproductos;
