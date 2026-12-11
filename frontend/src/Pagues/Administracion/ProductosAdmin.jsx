
import { useEffect, useState } from "react";

function fechaActual() {
  const fecha = new Date();
  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const dia = String(fecha.getDate()).padStart(2, "0");

  return `${anio}-${mes}-${dia}`;
}

function ProductosAdmin() {
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [idEditar, setIdEditar] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [guardando, setGuardando] = useState(false);

  const [formulario, setFormulario] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    imagen: "",
    stock: "",
    fecha_registro: fechaActual()
  });

  const API = "https://glamour-beauty-api.onrender.com/api/productos";

  // CONSULTAR PRODUCTOS
  const obtenerProductos = async () => {
    try {
      setCargando(true);

      const respuesta = await fetch(API);

      if (!respuesta.ok) {
        throw new Error("No se pudieron consultar los productos");
      }

      const datos = await respuesta.json();
      setProductos(datos);

    } catch (error) {
      console.error(error);
      alert("Error al cargar productos: " + error.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    obtenerProductos();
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
      descripcion: "",
      precio: "",
      imagen: "",
      stock: "",
      fecha_registro: fechaActual()
    });

    setIdEditar(null);
  };

  // GUARDAR O ACTUALIZAR
  const guardarProducto = async (e) => {
    e.preventDefault();

    if (guardando) return;

    try {
      setGuardando(true);

      const datos = {
        ...formulario,
        precio: Number(formulario.precio),
        stock: Number(formulario.stock)
      };

      const respuesta = await fetch(
        idEditar ? `${API}/${idEditar}` : API,
        {
          method: idEditar ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(datos)
        }
      );

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(resultado.error || "No se pudo guardar el producto");
      }

      alert(resultado.mensaje || "Producto guardado correctamente");

      limpiarFormulario();
      setBusqueda("");

      await obtenerProductos();

    } catch (error) {
      console.error(error);
      alert("Error: " + error.message);
    } finally {
      setGuardando(false);
    }
  };

  // MODIFICAR PRODUCTO
  const editarProducto = (producto) => {
    setFormulario({
      nombre: producto.nombre || "",
      descripcion: producto.descripcion || "",
      precio: producto.precio ?? "",
      imagen: producto.imagen || "",
      stock: producto.stock ?? "",
      fecha_registro: producto.fecha_registro
        ? String(producto.fecha_registro).slice(0, 10)
        : fechaActual()
    });

    setIdEditar(producto.id_producto);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // ELIMINAR PRODUCTO
  const eliminarProducto = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este producto?")) {
      return;
    }

    try {
      const respuesta = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(resultado.error || "No se pudo eliminar");
      }

      alert(resultado.mensaje || "Producto eliminado correctamente");

      if (idEditar === id) {
        limpiarFormulario();
      }

      if (busqueda.trim() === String(id)) {
        setBusqueda("");
      }

      await obtenerProductos();

    } catch (error) {
      console.error(error);
      alert("Error: " + error.message);
    }
  };

  // BUSCAR SOLAMENTE POR ID
  const buscarProducto = () => {
    if (!busqueda.trim()) {
      alert("Ingresa el ID del producto");
      return;
    }

    const encontrado = productos.find(
      (producto) =>
        String(producto.id_producto) === busqueda.trim()
    );

    if (encontrado) {
      editarProducto(encontrado);
    } else {
      alert("No se encontró ningún producto con ese ID");
    }
  };

  // FILTRAR TABLA POR ID
  const productosFiltrados = productos.filter((producto) =>
    String(producto.id_producto).includes(busqueda.trim())
  );

  return (
    <section className="admin-contenedor">

      <h2>Administración de productos</h2>

      <p>
        Registro, búsqueda y control de productos de Glamour Beauty.
      </p>

      <form className="admin-formulario" onSubmit={guardarProducto}>

        <label>Nombre del producto</label>
        <input
          type="text"
          name="nombre"
          value={formulario.nombre}
          onChange={manejarCambio}
          placeholder="Ejemplo: Labial"
          required
        />

        <label>Descripción</label>
        <textarea
          name="descripcion"
          value={formulario.descripcion}
          onChange={manejarCambio}
          placeholder="Descripción del producto"
          required
        />

        <label>Precio</label>
        <input
          type="number"
          name="precio"
          value={formulario.precio}
          onChange={manejarCambio}
          placeholder="Precio"
          min="0"
          step="0.01"
          required
        />

        <label>Imagen</label>
        <input
          type="text"
          name="imagen"
          value={formulario.imagen}
          onChange={manejarCambio}
          placeholder="Ejemplo: labial.jpg"
        />

        <label>Existencias</label>
        <input
          type="number"
          name="stock"
          value={formulario.stock}
          onChange={manejarCambio}
          placeholder="Cantidad disponible"
          min="0"
          required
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
                ? "Actualizar producto"
                : "Guardar producto"}
          </button>

          <button type="button" onClick={limpiarFormulario}>
            Limpiar
          </button>

        </div>

      </form>

      <h3>Lista de productos registrados</h3>

      <div className="admin-busqueda-contenedor">

        <input
          type="number"
          className="admin-busqueda"
          placeholder="Buscar por ID del producto..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          min="1"
        />

        <button type="button" onClick={buscarProducto}>
          Buscar
        </button>

      </div>

      <div className="tabla-admin">

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Producto</th>
              <th>Descripción</th>
              <th>Precio</th>
              <th>Imagen</th>
              <th>Stock</th>
              <th>Fecha de registro</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {cargando ? (
              <tr>
                <td colSpan="8">Cargando productos...</td>
              </tr>
            ) : productosFiltrados.length === 0 ? (
              <tr>
                <td colSpan="8">No se encontraron productos.</td>
              </tr>
            ) : (
              productosFiltrados.map((producto) => (
                <tr key={producto.id_producto}>
                  <td>{producto.id_producto}</td>
                  <td>{producto.nombre}</td>
                  <td>{producto.descripcion}</td>
                  <td>${Number(producto.precio).toFixed(2)}</td>
                  <td>{producto.imagen}</td>
                  <td>{producto.stock}</td>
                  <td>
                    {producto.fecha_registro
                      ? String(producto.fecha_registro).slice(0, 10)
                      : "Sin fecha"}
                  </td>

                  <td>
                    <button
                      type="button"
                      onClick={() => editarProducto(producto)}
                    >
                      Modificar
                    </button>

                    <button
                      type="button"
                      onClick={() => eliminarProducto(producto.id_producto)}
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

export default ProductosAdmin;
