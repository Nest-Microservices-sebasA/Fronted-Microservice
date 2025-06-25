// src/models/HamburguesaPersonalizada.ts

export class HamburguesaPersonalizada {
  public codHaburguesaPerso: number;
  public precioBase: number;
  public precioHamburguesa: number;
  public codPedido: number;
  public codHamburguesa: number;
  public salsas: number[];       // IDs de salsas seleccionadas
  public adiciones: number[];    // IDs de adiciones seleccionadas
  public cantidad: number;       // Opcional, útil para el pedido

  constructor(
    codHaburguesaPerso: number = 0,
    precioBase: number = 0,
    precioHamburguesa: number = 0,
    codPedido: number = 0,
    codHamburguesa: number = 0,
    salsas: number[] = [],
    adiciones: number[] = [],
    cantidad: number = 1
  ) {
    this.codHaburguesaPerso = codHaburguesaPerso;
    this.precioBase = precioBase;
    this.precioHamburguesa = precioHamburguesa;
    this.codPedido = codPedido;
    this.codHamburguesa = codHamburguesa;
    this.salsas = salsas;
    this.adiciones = adiciones;
    this.cantidad = cantidad;
  }
}
