export const URLS ={
    URL_BASE: "https://mi-restaurante-backend.onrender.com",
    INICIO_SESION: "/public/access/signin",
    REGISTRO: "/public/registro/usuario",

    

    // Hamburguesa Personalizada
  UPDATE_HAMBURGUESA_PERSO: "/privado/hamburguesa-personalizada/update/:codHaburguesaPerso",
  DELETE_HAMBURGUESA_PERSO: "/privado/hamburguesa-personalizada/delete/:codHaburguesaPerso",

  // Rol
  LISTAR_ROLES: "/privado/rol/all",
  CREAR_ROL: "/privado/rol/add",
  ONE_ROL: "/privado/rol/one/:codRol",
  UPDATE_ROL: "/privado/rol/update",
  UPDATE_ROL_POR_ID: "/privado/rol/update/:codRol",
  ELIMINAR_ROL: "/privado/rol/delete/:codRol",

  // Salsa
  LISTAR_SALSAS: "/privado/salsa/all",
  CREAR_SALSA: "/privado/salsa/add",
  ONE_SALSA: "/privado/salsa/one/:codSalsa",
  UPDATE_SALSA: "/privado/salsa/update",
  UPDATE_SALSA_POR_ID: "/privado/salsa/update/:codSalsa",
  ELIMINAR_SALSA: "/privado/salsa/delete/:codSalsa",

  // Usuario
  LISTAR_USUARIOS: "/privado/usuario/all",
  CREAR_USUARIO: "/privado/usuario/add",
  ONE_USUARIO: "/privado/usuario/one/:codUsuario",
  UPDATE_USUARIO: "/privado/usuario/update",
  UPDATE_USUARIO_POR_ID: "/privado/usuario/update/:codUsuario",
  ELIMINAR_USUARIO: "/privado/usuario/delete/:codUsuario",

  // Bebida
  LISTAR_BEBIDAS: "/privado/bebida/all",
  CREAR_BEBIDA: "/privado/bebida/add",
  ONE_BEBIDA: "/privado/bebida/one/:codBebida",
  UPDATE_BEBIDA: "/privado/bebida/update",
  UPDATE_BEBIDA_POR_ID: "/privado/bebida/update/:codBebida",
  ELIMINAR_BEBIDA: "/privado/bebida/delete/:codBebida",

  // Hamburguesa
  LISTAR_HAMBURGUESA: "/privado/hamburguesa/all",
  CREAR_HAMBURGUESA: "/privado/hamburguesa/add",
  ONE_HAMBURGUESA: "/privado/hamburguesa/one/:codHamburguesa",
  UPDATE_HAMBURGUESA: "/privado/hamburguesa/update",
  UPDATE_HAMBURGUESA_POR_ID: "/privado/hamburguesa/update/:codHamburguesa",
  ELIMINAR_HAMBURGUESA: "/privado/hamburguesa/delete/:codHamburguesa",

  // Acompañamiento
  LISTAR_ACOMPANAMIENTOS: "/privado/acomapanamiento/all",
  CREAR_ACOMPANAMIENTOS: "/privado/acomapanamiento/add",
  ONE_ACOMPANAMIENTOS: "/privado/acomapanamiento/one/:codAcompañamiento",
  UPDATE_ACOMPANAMIENTOS: "/privado/acomapanamiento/update",
  UPDATE_ACOMPANAMIENTOS_POR_ID: "/privado/acomapanamiento/update/:codAcompañamiento",
  ELIMINAR_ACOMPANAMIENTOS: "/privado/acomapanamiento/delete/:codAcompañamiento",

   // Pedido
  LISTAR_PEDIDOS: "/privado/pedido/all",
  CREAR_PEDIDO: "/privado/pedido/add",
  ONE_PEDIDO: "/privado/pedido/one/:codPedido",
  UPDATE_PEDIDO: "/privado/pedido/update",
  CAMBIAR_ESTADO_PEDIDO: "/privado/pedido/cambiar-estado/:codPedido",
  HISTORIAL_PEDIDO: "/privado/pedido/historial",

  LISTAR_ADICION: "/privado/adicion/all",
  CREAR_ADICION: "/privado/adicion/add",
  ONE_ADICION: "/privado/adicion/one/:codPedido",
  UPDATE_ADICION: "/privado/adicion/update",

  // Detalle Pedido
  LISTAR_DETALLES_PEDIDO: "/privado/detalle-pedido/all",
  CREAR_DETALLE_PEDIDO: "/privado/detalle-pedido/add",
  ONE_DETALLE_PEDIDO: "/privado/detalle-pedido/one/:codDetalle",
  UPDATE_DETALLE_PEDIDO: "/privado/detalle-pedido/update",
  UPDATE_DETALLE_PEDIDO_POR_ID: "/privado/detalle-pedido/update/:codDetalle",
  ELIMINAR_DETALLE_PEDIDO: "/privado/detalle-pedido/delete/:codDetalle",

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
