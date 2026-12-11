
import { useEffect, useState } from "react";

function ClientesAdmin() {
  const fechaActual = () => {
    const hoy = new Date();
    const anio = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, "0");
    const dia = String(hoy.getDate()).padStart(2, "0");
    return `${anio}-${mes}-${dia}`;
  };

  const [clientes, setClientes] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [idEditar, setIdEditar] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [guardando, setGuardando] = useState(false);

  const [formulario, setFormulario] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    direccion: "",
    fecha_registro: fechaActual()
  });

  const API = "https://glamour-beauty-api.onrender.com/api/clientes";

  // CONSULTAR CLIENTES
  const obtenerClientes = async () => {
    try {
      setCargando(true);
      const respuesta = await fetch(API);

      if (!respuesta.ok) {
        throw new Error("No se pudieron consultar los clientes");
      }

      const datos = await respuesta.json();
      setClientes(datos);
    } catch (error) {
      console.error(error);
      alert("Error al cargar clientes: " + error.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    obtenerClientes();
  }, []);

  // CAMBIAR FORMULARIO
  const manejarCambio = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value
    });
  };

  // LIMPIAR FORMULARIO
  const limpiarFormulario = () => {
    setFormulario({
      nombre: "",
      correo: "",
      telefono: "",
      direccion: "",
      fecha_registro: fechaActual()
    });

    setIdEditar(null);
  };

  // GUARDAR O ACTUALIZAR
  const guardarCliente = async (e) => {
    e.preventDefault();

    if (guardando) return;

    try {
      setGuardando(true);

      const respuesta = await fetch(
        idEditar ? `${API}/${idEditar}` : API,
        {
          method: idEditar ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formulario)
        }
      );

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(resultado.error || "No se pudo guardar el cliente");
      }

      alert(resultado.mensaje || "Operación realizada correctamente");

      limpiarFormulario();
      setBusqueda("");
      await obtenerClientes();

    } catch (error) {
      console.error(error);
      alert("Error: " + error.message);
    } finally {
      setGuardando(false);
    }
  };

  // MODIFICAR CLIENTE
  const editarCliente = (cliente) => {
    setFormulario({
      nombre: cliente.nombre || "",
      correo: cliente.correo || "",
      telefono: cliente.telefono || "",
      direccion: cliente.direccion || "",
      fecha_registro: cliente.fecha_registro
        ? String(cliente.fecha_registro).slice(0, 10)
        : fechaActual()
    });

    setIdEditar(cliente.id_cliente);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // ELIMINAR CLIENTE
  const eliminarCliente = async (id) => {
    if (!window.confirm("¿Deseas eliminar este cliente?")) return;

    try {
      const respuesta = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(resultado.error || "No se pudo eliminar");
      }

      alert(resultado.mensaje || "Cliente eliminado correctamente");

      if (idEditar === id) {
        limpiarFormulario();
      }

      if (busqueda.trim() === String(id)) {
        setBusqueda("");
      }

      await obtenerClientes();

    } catch (error) {
      console.error(error);
      alert("Error: " + error.message);
    }
  };

  // BUSCAR SOLAMENTE POR ID
  const buscarCliente = () => {
    if (!busqueda.trim()) {
      alert("Ingresa el ID del cliente");
      return;
    }

    const encontrado = clientes.find(
      (cliente) =>
        String(cliente.id_cliente) === busqueda.trim()
    );

    if (encontrado) {
      editarCliente(encontrado);
    } else {
      alert("No se encontró ningún cliente con ese ID");
    }
  };

  // FILTRAR TABLA POR ID
  const clientesFiltrados = clientes.filter((cliente) =>
    String(cliente.id_cliente).includes(busqueda.trim())
  );

  return (
    <section className="admin-contenedor">

      <h2>Administración de clientes</h2>

      <p>
        Registro, búsqueda y control de clientes de Glamour Beauty.
      </p>

      <form className="admin-formulario" onSubmit={guardarCliente}>

        <label>Nombre completo</label>
        <input
          type="text"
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
          type="text"
          name="telefono"
          value={formulario.telefono}
          onChange={manejarCambio}
          placeholder="Número telefónico"
        />

        <label>Dirección</label>
        <input
          type="text"
          name="direccion"
          value={formulario.direccion}
          onChange={manejarCambio}
          placeholder="Dirección del cliente"
        />

        <label>Fecha de registro</label>
        <input
          type="date"
          name="fecha_registro"
          value={formulario.fecha_registro}
          onChange={manejarCambio}
          required
        />

        <div className="admin-botones">

          <button type="submit" disabled={guardando}>
            {guardando
              ? "Guardando..."
              : idEditar
                ? "Actualizar cliente"
                : "Guardar cliente"}
          </button>

          <button type="button" onClick={limpiarFormulario}>
            Limpiar
          </button>

        </div>
      </form>

      <h3>Lista de clientes registrados</h3>

      <div className="admin-busqueda-contenedor">

        <input
          type="number"
          className="admin-busqueda"
          placeholder="Buscar por ID del cliente..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          min="1"
        />

        <button type="button" onClick={buscarCliente}>
          Buscar
        </button>

      </div>

      <div className="tabla-admin">

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Correo</th>
              <th>Teléfono</th>
              <th>Dirección</th>
              <th>Fecha de registro</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {cargando ? (
              <tr>
                <td colSpan="7">Cargando clientes...</td>
              </tr>
            ) : clientesFiltrados.length === 0 ? (
              <tr>
                <td colSpan="7">No se encontraron clientes.</td>
              </tr>
            ) : (
              clientesFiltrados.map((cliente) => (
                <tr key={cliente.id_cliente}>
                  <td>{cliente.id_cliente}</td>
                  <td>{cliente.nombre}</td>
                  <td>{cliente.correo}</td>
                  <td>{cliente.telefono}</td>
                  <td>{cliente.direccion}</td>
                  <td>
                    {cliente.fecha_registro
                      ? String(cliente.fecha_registro).slice(0, 10)
                      : "Sin fecha"}
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => editarCliente(cliente)}
                    >
                      Modificar
                    </button>

                    <button
                      type="button"
                      onClick={() => eliminarCliente(cliente.id_cliente)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

      </div>

    </section>
  );
}

export default ClientesAdmin;
