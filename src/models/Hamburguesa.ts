export class Hamburguesa {
  codHamburguesa: number;
  nombreHamburguesa: string;
  descripcionHamburguesa: string;
  precioHamburguesa: number;
  imagenes?: string[];

  constructor(
    cod: number = 0,
    nom: string = '',
    desc: string = '',
    precio: number = 0,
    imagenes: string[] = []
  ) {
    this.codHamburguesa = cod;
    this.nombreHamburguesa = nom;
    this.descripcionHamburguesa = desc;
    this.precioHamburguesa = precio;
    this.imagenes = imagenes;
  }
}
