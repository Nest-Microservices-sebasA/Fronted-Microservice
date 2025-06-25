import { RuteoInterno } from "../../../routes/RuteoInterno"
import { Cabecera } from "./Cabecera"
import { MenuLateral } from "./MenuLateral"

export const TableroPrincipal = () => {

    /* Inicio: logica de negocio */
    /* Fin: logica de negocio */
    return (
        <div> 
            <MenuLateral/>
            <main className="content">
                <Cabecera />
                <div className="m-2">
                    <RuteoInterno />
                </div>
                    
            

            </main>

         </div>   
            
            
    );
}