// src/models/Acompanamiento.ts

export class Acompanamiento {
  public codAcompañamiento: number;
  public nombreAcompañamiento: string;
  public descripcionAcompañamiento: string;
  public precioAcompañamiento: number;
  public imagenes?: string[]; // Puedes usar rutas o URLs

  constructor(
    cod: number = 0,
    nom: string = "",
    desc: string = "",
    precio: number = 0,
    imagenes: string[] = []
  ) {
    this.codAcompañamiento = cod;
    this.nombreAcompañamiento = nom;
    this.descripcionAcompañamiento = desc;
    this.precioAcompañamiento = precio;
    this.imagenes = imagenes;
  }
}
