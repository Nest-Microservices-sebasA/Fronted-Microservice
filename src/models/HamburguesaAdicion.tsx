export class HamburguesaAdicion {
  codHamburguesaAdicion: number;
  codHamburguesaPersonalizada: number;
  codAdicion: number;

  constructor(
    cod: number = 0,
    codPerso: number = 0,
    codAdicion: number = 0
  ) {
    this.codHamburguesaAdicion = cod;
    this.codHamburguesaPersonalizada = codPerso;
    this.codAdicion = codAdicion;
  }
}
