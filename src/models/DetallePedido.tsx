// src/models/DetallePedido.ts

export class DetallePedido {
  public codDetalle: number;
  public tipoItem: 'bebida' | 'acompanamiento';
  public itemId: number;
  public cantidadDetalle: number;
  public precioDetalle: number;
  public codPedido: number;

  constructor(
    codDetalle: number = 0,
    tipoItem: 'bebida' | 'acompanamiento' = 'bebida',
    itemId: number = 0,
    cantidadDetalle: number = 1,
    precioDetalle: number = 0,
    codPedido: number = 0
  ) {
    this.codDetalle = codDetalle;
    this.tipoItem = tipoItem;
    this.itemId = itemId;
    this.cantidadDetalle = cantidadDetalle;
    this.precioDetalle = precioDetalle;
    this.codPedido = codPedido;
  }
}
