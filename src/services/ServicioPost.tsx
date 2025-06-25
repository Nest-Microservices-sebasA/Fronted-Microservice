export class ServicioPost {
  public static async peticionPost(urlServicio: string, objRegistro: any): Promise<any> {
    const token = localStorage.getItem("TOKEN_AUTORIZACION") as string;

    const datosEnviar = {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
        "authorization": token  // ← corregido aquí
      },
      body: JSON.stringify(objRegistro)
    };

    const respuesta = await fetch(urlServicio, datosEnviar)
      .then((res) => res.json())
      .then((losDatos) => losDatos)
      .catch((elError) => elError);

    return respuesta;
  }
}
