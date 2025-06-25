export interface PedidoRegistro {
  usuarioId: number;
  estadoPedido: string;
  hamburguesas: {
    codHamburguesa: number;
    cantidad: number;
    adiciones: number[];
    salsas: number[];
  }[];
  bebidas: {
    codBebida: number;
    cantidad: number;
  }[];
  acompanamientos: {
    idAcompanamiento: number;
    cantidad: number;
  }[];
}
