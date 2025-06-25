import { URLS } from '../utilities/dominios/urls';
import { Acceso } from '../models/Acceso';
export class ServicioAcceso {

    public static async iniciarSesion(objAcceso: Acceso): Promise<any> {
        const datosEnviar= {
            method: "POST",
            body: JSON.stringify(objAcceso),
            headers: { "Content-Type": "application/json; chatset=UTF-8" }
        }

        const urlEnviar = URLS.URL_BASE + URLS.INICIO_SESION;

        const respuesta = fetch(urlEnviar, datosEnviar)
            .then((res) => res.json())
            .then((datos) => { return datos })
            .catch((elError) => { return elError });

        return respuesta;
    }

}