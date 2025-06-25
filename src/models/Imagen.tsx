export class Imagen {
  codImagen: number;
  tamanoImagen: number;
  formatoImagen: string;
  nombrePublicoImagen: string;
  nombrePrivadoImagen: string;
  favoritoImagen: number;
  tipoProducto: string;
  base64Imagen?: string; // solo si la usas

  constructor(
    cod: number = 0,
    tamano: number = 0,
    formato: string = '',
    nombrePub: string = '',
    nombrePriv: string = '',
    favorito: number = 2,
    tipo: string = '',
    base64?: string
  ) {
    this.codImagen = cod;
    this.tamanoImagen = tamano;
    this.formatoImagen = formato;
    this.nombrePublicoImagen = nombrePub;
    this.nombrePrivadoImagen = nombrePriv;
    this.favoritoImagen = favorito;
    this.tipoProducto = tipo;
    this.base64Imagen = base64;
  }
}
