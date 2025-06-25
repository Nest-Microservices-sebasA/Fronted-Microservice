export class Adicion {
  codAdicion: number;
  nombreAdicion: string;
  descripcionAdicion: string;
  precioAdicion: number;
  imagenes?: string[];

  constructor(
    cod: number = 0,
    nom: string = '',
    desc: string = '',
    precio: number = 0,
    imagenes: string[] = []
  ) {
    this.codAdicion = cod;
    this.nombreAdicion = nom;
    this.descripcionAdicion = desc;
    this.precioAdicion = precio;
    this.imagenes = imagenes;
  }
}
