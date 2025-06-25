export class Usuario{
    public codRol: number;
    public nombreUsuario: string;
    public fechaNacimiento: Date;
    public telefonoUsuario: string;
    public generoUsuario: number;
    public nombreAcceso: string;
    public claveAcceso: string;

    constructor(cod: number, nom: string, fecha: Date, tel: string, gen: number, nomAcceso: string, claveAcceso: string) {
        this.codRol = cod;
        this.nombreUsuario = nom;
        this.fechaNacimiento = fecha;
        this.telefonoUsuario = tel;
        this.generoUsuario = gen;
        this.nombreAcceso = nomAcceso;
        this.claveAcceso = claveAcceso;
    }
}