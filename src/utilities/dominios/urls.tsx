export const URLS ={
    URL_BASE: "http://localhost:3000",
    INICIO_SESION: "/api/auth/login",
    REGISTRO: "/api/auth/register",


    // publicacion
  LISTAR_PUBLICACIONES: "/api/messages/list",
  CREAR_PUBLICACION: "/api/messages/create",
  ONE_PUBLICACION: "/api/messages/one/:codPublicacion",
  UPDATE_PUBLICACION: "/api/messages/update",
  UPDATE_PUBLICACION_POR_ID: "/api/messages/update/:id",
  ELIMINAR_PUBLICACION: "/api/messages/delete/:codPublicacion",

    

    

  // Imagen
  LISTAR_IMAGENES: "/privado/imagen/all/:codBurguer",
  CREAR_IMAGEN: "/privado/imagen/add",
  ONE_IMAGEN: "/privado/imagen/one/:codImagen",
  UPDATE_IMAGEN: "/privado/imagen/update",
  UPDATE_IMAGEN_POR_ID: "/privado/imagen/update/:codImagen",
  ELIMINAR_IMAGEN: "/privado/imagen/delete/:codImagen",
  MARCAR_IMAGEN_FAVORITA: "/privado/imagen/favorite/:codBurguer/:codImagen",
  LISTA_IMAGEN_TIPO: "/privado/imagen/all/:tipo/:codigo"

    
}
