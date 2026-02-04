import { URLS } from '../utilities/dominios/urls';
import { Acceso } from '../models/Acceso';

export class ServicioAcceso {

  public static async iniciarSesion(objAcceso: Acceso): Promise<any> {
    const urlEnviar = URLS.URL_BASE + URLS.INICIO_SESION;

    const respuesta = await fetch(urlEnviar, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=UTF-8", 
      },
      body: JSON.stringify(objAcceso),
    });

    const data = await respuesta.json();

    if (!respuesta.ok) {
      throw data; 
    }

    return data;
  }
}
