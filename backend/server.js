
const express = require("express");
const cors = require("cors");
const conexion = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

// COMPROBAR SERVIDOR
app.get("/", (req, res) => {
    res.send("Servidor de Glamour Beauty funcionando correctamente");
});

// =============================
// RUTAS DE CLIENTES
// =============================

// CONSULTAR CLIENTES
app.get("/api/clientes", (req, res) => {
    conexion.query(
        "SELECT * FROM cliente",
        (error, resultados) => {
            if (error) {
                return res.status(500).json({ error: error.message });
            }
            res.json(resultados);
        }
    );
});

// REGISTRAR CLIENTE
app.post("/api/clientes", (req, res) => {
    const {
        nombre,
        correo,
        telefono,
        direccion,
        fecha_registro
    } = req.body;

    const sql = `
        INSERT INTO cliente
        (nombre, correo, telefono, direccion, fecha_registro)
        VALUES (?, ?, ?, ?, ?)
    `;

    conexion.query(
        sql,
        [nombre, correo, telefono, direccion, fecha_registro || null],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({ error: error.message });
            }

            res.status(201).json({
                mensaje: "Cliente registrado correctamente",
                id: resultado.insertId
            });
        }
    );
});

// ACTUALIZAR CLIENTE
app.put("/api/clientes/:id", (req, res) => {
    const {
        nombre,
        correo,
        telefono,
        direccion,
        fecha_registro
    } = req.body;

    const sql = `
        UPDATE cliente
        SET nombre=?,
            correo=?,
            telefono=?,
            direccion=?,
            fecha_registro=?
        WHERE id_cliente=?
    `;

    conexion.query(
        sql,
        [nombre, correo, telefono, direccion, fecha_registro || null, req.params.id],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({ error: error.message });
            }

            res.json({
                mensaje: "Cliente actualizado correctamente"
            });
        }
    );
});

// ELIMINAR CLIENTE
app.delete("/api/clientes/:id", (req, res) => {
    conexion.query(
        "DELETE FROM cliente WHERE id_cliente=?",
        [req.params.id],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({ error: error.message });
            }

            res.json({
                mensaje: "Cliente eliminado correctamente"
            });
        }
    );
});

// =============================
// RUTAS DE PRODUCTOS
// =============================

// CONSULTAR PRODUCTOS
app.get("/api/productos", (req, res) => {
    conexion.query(
        "SELECT * FROM producto",
        (error, resultados) => {
            if (error) {
                return res.status(500).json({ error: error.message });
            }
            res.json(resultados);
        }
    );
});

// REGISTRAR PRODUCTO
app.post("/api/productos", (req, res) => {
    const {
        nombre,
        descripcion,
        precio,
        imagen,
        stock,
        fecha_registro
    } = req.body;

    const sql = `
        INSERT INTO producto
        (nombre, descripcion, precio, imagen, stock, fecha_registro)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    conexion.query(
        sql,
        [nombre, descripcion, precio, imagen, stock, fecha_registro || null],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({ error: error.message });
            }

            res.status(201).json({
                mensaje: "Producto registrado correctamente",
                id: resultado.insertId
            });
        }
    );
});

// ACTUALIZAR PRODUCTO
app.put("/api/productos/:id", (req, res) => {
    const {
        nombre,
        descripcion,
        precio,
        imagen,
        stock,
        fecha_registro
    } = req.body;

    const sql = `
        UPDATE producto
        SET nombre=?,
            descripcion=?,
            precio=?,
            imagen=?,
            stock=?,
            fecha_registro=?
        WHERE id_producto=?
    `;

    conexion.query(
        sql,
        [nombre, descripcion, precio, imagen, stock, fecha_registro || null, req.params.id],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({ error: error.message });
            }

            res.json({
                mensaje: "Producto actualizado correctamente"
            });
        }
    );
});

// ELIMINAR PRODUCTO
app.delete("/api/productos/:id", (req, res) => {
    conexion.query(
        "DELETE FROM producto WHERE id_producto=?",
        [req.params.id],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({ error: error.message });
            }

            res.json({
                mensaje: "Producto eliminado correctamente"
            });
        }
    );
});

// INICIAR SERVIDOR
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor de Glamour Beauty activo en puerto ${PORT}`);
});
