
function Galeria() {
  const imagenes = [
    {
      titulo: "Maquillaje profesional",
      imagen: "/imagenes/maquillaje1.jpg"
    },
    {
      titulo: "Labiales y colores",
      imagen: "/imagenes/maquillaje2.jpg"
    },
    {
      titulo: "Brochas de maquillaje",
      imagen: "/imagenes/maquillaje3..jpg"
    },
    {
      titulo: "Cosméticos de belleza",
      imagen: "/imagenes/maquillaje4..jpg"
    },
    {
      titulo: "Sombras y accesorios",
      imagen: "/imagenes/maquillaje5.jpg"
    },
    {
      titulo: "Belleza y glamour",
      imagen: "/imagenes/maquillaje6.jpg"
    }
  ];

  return (
    <section id="galeria" className="galeria">

      <h2>Nuestra Galería</h2>

      <p>
        Conoce algunos de nuestros productos y descubre
        el maravilloso mundo de Glamour Beauty.
      </p>

      <div className="galeria-contenedor">

        {imagenes.map((item, index) => (
          <div className="galeria-item" key={index}>

            <img
              src={item.imagen}
              alt={item.titulo}
              onError={() => console.log("No se encontró:", item.imagen)}
            />

            <h3>{item.titulo}</h3>

          </div>
        ))}

      </div>

      {/* SECCIÓN DE VIDEOS */}

      <div className="videos-galeria">

        <h2>Videos de Glamour Beauty</h2>

        <div className="videos-contenedor">

          <div className="video-item">
            <h3>Video 1 - Maquillaje</h3>
            <video controls>
              <source src="/videos/video1.mp4" type="video/mp4" />
              Tu navegador no soporta videos.
            </video>
          </div>

          <div className="video-item">
            <h3>Video 2 - Productos</h3>
            <video controls>
              <source src="/videos/video2.mp4" type="video/mp4" />
              Tu navegador no soporta videos.
            </video>
          </div>

          <div className="video-item">
            <h3>Video 3 - Belleza</h3>
            <video controls>
              <source src="/videos/video3.mp4" type="video/mp4" />
              Tu navegador no soporta videos.
            </video>
          </div>

        </div>

      </div>

     {/* SECCIÓN DE AUDIO */}

<div className="audio-galeria">

  <h2>Audio de Glamour Beauty</h2>

  <p>Escucha nuestro contenido de belleza.</p>

  <audio controls preload="auto">
    <source src="/audio/audio1.mp3" type="audio/mpeg" />
    Tu navegador no soporta audio.
  </audio>

</div>
    </section>
  );
}

export default Galeria;
