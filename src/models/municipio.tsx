import { Departamento } from "./Departamento";

export class Municipio{
    public codMunicipio: number;
    public nombreMunicipio: string;
    public capitalMunicipio: number;
    public codDepartamento: number;
    public codDepartamentoM ?: Departamento;//no es obligatorio

    constructor(cod: number, nom: string, cap:number , codDepa: number){

        this.codMunicipio = cod;
        this.codDepartamento = codDepa;
        this.nombreMunicipio = nom;
        this.capitalMunicipio = cap;
    }
}