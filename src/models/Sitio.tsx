export class Sitio {
    
    public codSitio: number;
    
    public nombreSitio: string;
    
    public ubicacionSitio: JSON;
    
    public areaSitio: string;
    
    public codUsuario: number;
    
    public codMunicipio: number;

    constructor(cod: number, nom: string, ubi: JSON, area: string, codUs: number, codMun: number) {
        this.codSitio = cod,
            this.nombreSitio = nom,
            this.ubicacionSitio = ubi,
            this.areaSitio = area,
            this.codUsuario = codUs,
            this.codMunicipio = codMun

    }

}    