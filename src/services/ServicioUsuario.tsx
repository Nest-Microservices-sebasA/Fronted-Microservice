import { Usuario } from "../models/Usuario";
import { URLS } from "../utilities/dominios/urls";

export class ServicioUsuario {

    public static async registrarUsuario(objUsuario: Usuario): Promise<any> {
        const datosEnviar= {
            method: "POST",
            body: JSON.stringify(objUsuario),
            headers: { "Content-Type": "application/json; chatset=UTF-8" }
        }

        const urlEnviar = URLS.URL_BASE + URLS.REGISTRO;

        const respuesta = fetch(urlEnviar, datosEnviar)
            .then((res) => res.json())
            .then((datos) => { return datos })
            .catch((elError) => { return elError });

        return respuesta;
    }

}
