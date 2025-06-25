export class HamburguesaSalsa {
  codHamburguesaSalsa: number;
  codHaburguesaPerso: number;
  codSalsa: number;

  constructor(
    cod: number = 0,
    codPerso: number = 0,
    codSalsa: number = 0
  ) {
    this.codHamburguesaSalsa = cod;
    this.codHaburguesaPerso = codPerso;
    this.codSalsa = codSalsa;
  }
}
