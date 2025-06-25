export class Bebida {
  codBebida: number;
  nombreBebida: string;
  descripcionBebida: string;
  precioBebida: number;
  imagenes?: string[];

  constructor(
    cod: number = 0,
    nom: string = '',
    desc: string = '',
    precio: number = 0,
    imagenes: string[] = []
  ) {
    this.codBebida = cod;
    this.nombreBebida = nom;
    this.descripcionBebida = desc;
    this.precioBebida = precio;
    this.imagenes = imagenes;
  }
}
