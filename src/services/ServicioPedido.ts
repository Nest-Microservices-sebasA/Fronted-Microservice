import { PedidoRegistro } from "../models/PedidoRegistro";
import { URLS } from "../utilities/dominios/urls";

export class ServicioPedido {
  public static async registrarPedido(pedido: PedidoRegistro): Promise<any> {
    const token = localStorage.getItem("TOKEN_AUTORIZACION");
    const res = await fetch(URLS.URL_BASE + URLS.CREAR_PEDIDO, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        authorization: token || "",
      },
      body: JSON.stringify(pedido),
    });
    return await res.json();
  }

  public static async cambiarEstadoPedido(
    codPedido: number,
    estado: string
  ): Promise<any> {
    const token = localStorage.getItem("TOKEN_AUTORIZACION");

    //  Asegúrate de reemplazar el :codPedido por su valor
    const url =
      URLS.URL_BASE +
      URLS.CAMBIAR_ESTADO_PEDIDO.replace(":codPedido", codPedido.toString());

    const res = await fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        authorization: token || "",
      },
      body: JSON.stringify({ estado }),
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error("Error al cambiar el estado:", res.status, errorText);
      throw new Error("Error al cambiar el estado del pedido");
    }

    return await res.json();
  }
}
