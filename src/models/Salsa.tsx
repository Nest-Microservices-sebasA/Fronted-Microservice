export class Salsa {
  codSalsa: number;
  nombreSalsa: string;
  descripcionSalsa: string;
  precioSalsa: number;
  imagenes?: string[];

  constructor(
    cod: number = 0,
    nom: string = '',
    desc: string = '',
    precio: number = 0,
    imagenes: string[] = []
  ) {
    this.codSalsa = cod;
    this.nombreSalsa = nom;
    this.descripcionSalsa = desc;
    this.precioSalsa = precio;
    this.imagenes = imagenes;
  }
}
