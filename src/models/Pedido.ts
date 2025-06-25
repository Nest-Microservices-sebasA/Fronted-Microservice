// src/models/Pedido.ts

import { HamburguesaPersonalizada } from "./HamburguesaPersonalizada";
import { DetallePedido } from "./DetallePedido";

export class Pedido {
  public codPedido: number;
  public fechaPedido: Date;
  public estadoPedido: string;
  public precioTotal: number;
  public codusuario: number;

  // Relaciones (opcional)
  public pedidoBurger?: HamburguesaPersonalizada[];
  public detalles?: DetallePedido[];

  constructor(
    codPedido: number = 0,
    fechaPedido: Date = new Date(),
    estadoPedido: string = "pendiente",
    precioTotal: number = 0,
    codusuario: number = 0
  ) {
    this.codPedido = codPedido;
    this.fechaPedido = fechaPedido;
    this.estadoPedido = estadoPedido;
    this.precioTotal = precioTotal;
    this.codusuario = codusuario;
  }
}
