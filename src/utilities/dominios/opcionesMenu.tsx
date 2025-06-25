export const OPCIONES_MENU = [
    {
        titulo:"Inicio",
        ruta: "/dash",
        icono: "fa fa-home text-warning"
    },
    {
        titulo:"Pedidos",
        ruta: "/dash/usuarios",
        icono: "fa fa-home text-warning",
        hijos: [
            {
                titulo: "Mis Pedidos",
                ruta: "/dash/Historial"
            },
            

        ]
    }
    

];