
import { useState } from "react";

function Formulario() {
  const [mensaje, setMensaje] = useState("");
  const [estado, setEstado] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function enviarFormulario(evento) {
    evento.preventDefault();

    const formulario = evento.currentTarget;
    setEnviando(true);
    setMensaje("");
    setEstado("");

    try {
      const respuesta = await fetch("https://formspree.io/f/mnpnbgkb", {
        method: "POST",
        body: new FormData(formulario),
        headers: {
          Accept: "application/json",
        },
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.errors?.map(error => error.message).join(", ") ||
          "No se pudo enviar el mensaje."
        );
      }

      formulario.reset();
      setEstado("exito");
      setMensaje("¡Tu mensaje fue enviado correctamente! Gracias por contactarnos. 💗");

    } catch (error) {
      setEstado("error");
      setMensaje(error.message || "No se pudo enviar. Inténtalo nuevamente.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <section className="contacto-section" id="contacto">

      <div className="contacto-encabezado">
        <span>♡ GLAMOUR BEAUTY ♡</span>
        <h2>¡Nos encanta saber de ti!</h2>
        <p>
          Estamos aquí para ayudarte a encontrar los productos
          perfectos para resaltar tu belleza.
        </p>
      </div>

      <div className="contacto-contenido">

        <div className="contacto-formulario">

          <div className="contacto-titulo">
            <span className="contacto-icono">✉</span>
            <div>
              <h3>Escríbenos</h3>
              <p>Cuéntanos cómo podemos ayudarte.</p>
            </div>
          </div>

          <form onSubmit={enviarFormulario}>

            <label htmlFor="nombre">Nombre completo</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              placeholder="Tu nombre"
              required
            />

            <label htmlFor="correo">Correo electrónico</label>
            <input
              type="email"
              id="correo"
              name="correo"
              placeholder="tucorreo@ejemplo.com"
              required
            />

            <label htmlFor="asunto">Asunto</label>
            <input
              type="text"
              id="asunto"
              name="asunto"
              placeholder="¿En qué podemos ayudarte?"
              required
            />

            <label htmlFor="comentario">Tu mensaje</label>
            <textarea
              id="comentario"
              name="comentario"
              rows="5"
              placeholder="Escribe aquí tu mensaje..."
              required
            />

            <button type="submit" disabled={enviando}>
              {enviando ? "Enviando..." : "Enviar mensaje ♡"}
            </button>

            {mensaje && (
              <p className={`contacto-mensaje ${estado}`} role="status">
                {mensaje}
              </p>
            )}

          </form>
        </div>

        <div className="contacto-ubicacion">

          <div className="contacto-titulo">
            <span className="contacto-icono">⌖</span>
            <div>
              <h3>Visítanos</h3>
              <p>Nos encantará recibirte.</p>
            </div>
          </div>

          <div className="ubicacion-detalle">
            <span>📍</span>
            <div>
              <strong>Nuestra ubicación</strong>
              <p>Centro de Toluca, Estado de México.</p>
            </div>
          </div>

          <iframe
            className="contacto-mapa"
            title="Ubicación en el centro de Toluca"
            loading="lazy"
            src="https://maps.google.com/maps?q=Centro%20de%20Toluca%2C%20Estado%20de%20M%C3%A9xico&z=14&output=embed"
            allowFullScreen
          />

          <div className="contacto-frase">
            <span>♡</span>
            <p>Tu belleza, tu esencia.</p>
            <span>♡</span>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Formulario;
