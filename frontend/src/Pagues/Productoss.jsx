
import { useEffect, useState } from "react";

function Productos() {
  const [productos, setProductos] = useState([]);

  const [formulario, setFormulario] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    imagen: "",
    stock: ""
  });

  const [idEditar, setIdEditar] = useState(null);

  const obtenerProductos = async () => {
    const respuesta = await fetch("https://glamour-beauty-api.onrender.com/api/productos");
    const datos = await respuesta.json();
    setProductos(datos);
  };

  useEffect(() => {
    obtenerProductos();
  }, []);

  const manejarCambio = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value
    });
  };

  const guardarProducto = async (e) => {
    e.preventDefault();

    const url = idEditar
      ? `https://glamour-beauty-api.onrender.com/api/productos/${idEditar}`
      : "https://glamour-beauty-api.onrender.com/api/productos";

    const datos = {
      ...formulario,
      precio: Number(formulario.precio),
      stock: Number(formulario.stock)
    };

    await fetch(url, {
      method: idEditar ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos)
    });

    alert(idEditar ? "Producto actualizado" : "Producto registrado");

    setFormulario({
      nombre: "",
      descripcion: "",
      precio: "",
      imagen: "",
      stock: ""
    });

    setIdEditar(null);
    obtenerProductos();
  };

  const editarProducto = (producto) => {
    setFormulario({
      nombre: producto.nombre,
      descripcion: producto.descripcion || "",
      precio: producto.precio,
      imagen: producto.imagen || "",
      stock: producto.stock
    });

    setIdEditar(producto.id_producto);
  };

  const eliminarProducto = async (id) => {
    if (!window.confirm("¿Deseas eliminar este producto?")) return;

    await fetch(`https://glamour-beauty-api.onrender.com/api/productos/${id}`, {
      method: "DELETE"
    });

    obtenerProductos();
  };

  return (
    <section className="admin-contenedor">
      <h2>Administración de productos</h2>
      <p>Registra y administra los productos de maquillaje.</p>

      <form className="admin-formulario" onSubmit={guardarProducto}>
        <label>Nombre del producto</label>
        <input
          name="nombre"
          value={formulario.nombre}
          onChange={manejarCambio}
          placeholder="Ej. Labial"
          required
        />

        <label>Descripción</label>
        <textarea
          name="descripcion"
          value={formulario.descripcion}
          onChange={manejarCambio}
          placeholder="Descripción del producto"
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

        <label>Imagen del producto</label>
        <input
          name="imagen"
          value={formulario.imagen}
          onChange={manejarCambio}
          placeholder="Ej. /imagenes/labial.jpg"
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

        <button type="submit">
          {idEditar ? "Actualizar producto" : "Guardar producto"}
        </button>
      </form>

      <h3>Lista de productos</h3>

      <div className="tabla-admin">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Producto</th>
              <th>Precio</th>
              <th>Existencias</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {productos.map(producto => (
              <tr key={producto.id_producto}>
                <td>{producto.id_producto}</td>
                <td>{producto.nombre}</td>
                <td>${producto.precio}</td>
                <td>{producto.stock}</td>
                <td>
                  <button type="button" onClick={() => editarProducto(producto)}>
                    Editar
                  </button>
                  <button type="button" onClick={() => eliminarProducto(producto.id_producto)}>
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

export default Productos;
