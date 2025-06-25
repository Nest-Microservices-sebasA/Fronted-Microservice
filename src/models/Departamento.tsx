export class Departamento {

    public codDepartamento: number;
    public nombreDepartamento: string;
    public estadoDepartamento: number;

    constructor(cod: number, nom: string, est: number) {
        this.codDepartamento = cod;
        this.nombreDepartamento = nom;
        this.estadoDepartamento = est;
    }
}