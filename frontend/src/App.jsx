
import { useState } from "react";

import Header from "./components/Header";

import Inicio from "./Pagues/Inicio";
import Sobrenosotros from "./Pagues/Sobrenosotros";
import MisionVision from "./Pagues/MisionVision";
import Serviciosproductos from "./Pagues/Serviciosproductos";
import Galeria from "./Pagues/Galeria";
import Clientesaliados from "./Pagues/Clientesaliados";
import Testimonioscasos from "./Pagues/Testimonioscasos";
import Formulario from "./Pagues/Formulario";
import Productoss from "./Pagues/Productoss";
import Clientess from "./Pagues/Clientess";
import Redessociales from "./Pagues/Redessociales";
import Avisodeprivacidad from "./Pagues/Avisodeprivacidad";

import ClientesAdmin from "./Pagues/Administracion/ClientesAdmin";
import ProductosAdmin from "./Pagues/Administracion/ProductosAdmin";

import "./App.css";

function App() {
  const [seccionAdmin, setSeccionAdmin] = useState("");

  return (
    <div>

      <Header onSeleccionAdmin={setSeccionAdmin} />

      {seccionAdmin === "" ? (

        <main>
          <Inicio />
          <Sobrenosotros />
          <MisionVision />
          <Serviciosproductos />
          <Galeria />
          <Clientesaliados />
          <Testimonioscasos />
          <Formulario />
          <Productoss />
          <Clientess />
          <Redessociales />
          <Avisodeprivacidad />
        </main>

      ) : (

        <main className="administracion-pagina">

          <button
            className="admin-regresar"
            onClick={() => setSeccionAdmin("")}
          >
            ← Regresar a la página principal
          </button>

          {seccionAdmin === "clientes" && (
            <ClientesAdmin />
          )}

          {seccionAdmin === "productos" && (
            <ProductosAdmin />
          )}

        </main>

      )}

    </div>
  );
}

export default App;
