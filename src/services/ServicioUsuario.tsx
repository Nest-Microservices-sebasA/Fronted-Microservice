import { Usuario } from "../models/Usuario";
import { URLS } from "../utilities/dominios/urls";

export class ServicioUsuario {

  public static async registrarUsuario(usuario: Usuario): Promise<any> {
    const url = URLS.URL_BASE + URLS.REGISTRO;

    const respuesta = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
      },
      body: JSON.stringify(usuario),
    });

    if (!respuesta.ok) {
      const error = await respuesta.json();
      throw error;
    }

    return await respuesta.json();
  }
}