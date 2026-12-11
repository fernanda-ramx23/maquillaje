
import { useEffect, useState } from "react";

function Clientes() {
  const [clientes, setClientes] = useState([]);
  const [formulario, setFormulario] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    direccion: ""
  });

  const [idEditar, setIdEditar] = useState(null);

  const obtenerClientes = async () => {
    const respuesta = await fetch("https://glamour-beauty-api.onrender.com/api/clientes");
    const datos = await respuesta.json();
    setClientes(datos);
  };

  useEffect(() => {
    obtenerClientes();
  }, []);

  const manejarCambio = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value
    });
  };

  const guardarCliente = async (e) => {
    e.preventDefault();

    const url = idEditar
      ? `https://glamour-beauty-api.onrender.com/api/clientes/${idEditar}`
      : "https://glamour-beauty-api.onrender.com/api/clientes";

    await fetch(url, {
      method: idEditar ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formulario)
    });

    alert(idEditar ? "Cliente actualizado" : "Cliente registrado");

    setFormulario({
      nombre: "",
      correo: "",
      telefono: "",
      direccion: ""
    });

    setIdEditar(null);
    obtenerClientes();
  };

  const editarCliente = (cliente) => {
    setFormulario({
      nombre: cliente.nombre,
      correo: cliente.correo,
      telefono: cliente.telefono || "",
      direccion: cliente.direccion || ""
    });

    setIdEditar(cliente.id_cliente);
  };

  const eliminarCliente = async (id) => {
    if (!window.confirm("¿Deseas eliminar este cliente?")) return;

    await fetch(`https://glamour-beauty-api.onrender.com/api/clientes/${id}`, {
      method: "DELETE"
    });

    obtenerClientes();
  };

  return (
    <section className="admin-contenedor">
      <h2>Administración de clientes</h2>
      <p>Registra y administra los clientes de la tienda.</p>

      <form className="admin-formulario" onSubmit={guardarCliente}>
        <label>Nombre completo</label>
        <input
          name="nombre"
          value={formulario.nombre}
          onChange={manejarCambio}
          placeholder="Nombre del cliente"
          required
        />

        <label>Correo electrónico</label>
        <input
          type="email"
          name="correo"
          value={formulario.correo}
          onChange={manejarCambio}
          placeholder="correo@gmail.com"
          required
        />

        <label>Teléfono</label>
        <input
          name="telefono"
          value={formulario.telefono}
          onChange={manejarCambio}
          placeholder="Número telefónico"
        />

        <label>Dirección</label>
        <input
          name="direccion"
          value={formulario.direccion}
          onChange={manejarCambio}
          placeholder="Dirección del cliente"
        />

        <button type="submit">
          {idEditar ? "Actualizar cliente" : "Guardar cliente"}
        </button>
      </form>

      <h3>Lista de clientes</h3>

      <div className="tabla-admin">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Correo</th>
              <th>Teléfono</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {clientes.map(cliente => (
              <tr key={cliente.id_cliente}>
                <td>{cliente.id_cliente}</td>
                <td>{cliente.nombre}</td>
                <td>{cliente.correo}</td>
                <td>{cliente.telefono}</td>
                <td>
                  <button type="button" onClick={() => editarCliente(cliente)}>
                    Editar
                  </button>
                  <button type="button" onClick={() => eliminarCliente(cliente.id_cliente)}>
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Clientes;
