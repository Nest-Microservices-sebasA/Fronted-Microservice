import { RuteoInterno } from "../../../routes/RuteoInterno";
import { Cabecera } from "./Cabecera";
import { MenuLateral } from "./MenuLateral";

import "../../../assets/css/TableroPrincipal.css";

export const TableroPrincipal = () => {

  /* ===============================
     Lógica de negocio
     =============================== */

  return (
    <div className="tablero-container">

      
      <MenuLateral />

     
      <main className="tablero-content">

       
        <div className="tablero-header">
          <Cabecera />
        </div>

       
        <div className="tablero-body">
          <RuteoInterno />
        </div>

      </main>

    </div>
  );
};
