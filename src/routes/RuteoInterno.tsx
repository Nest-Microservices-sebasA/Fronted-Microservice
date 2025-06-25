
import { Route, Routes } from "react-router-dom";
import { Error } from "../app/shared/Error";
import { Bienvenida } from "../app/private/contenedor/Bienvenida";
import { lazy } from "react";

import CrearPedido from "../app/private/Pedido/CrearPedido";


const LazyBienvenida = lazy(()=> import('../app/private/contenedor/Bienvenida').then(()=> ({default: Bienvenida})));
const LazyError = lazy(()=> import('../app/shared/Error').then(()=>({ default:Error })));



const LazyCrearPedido = lazy(() => import('../app/private/Pedido/CrearPedido'));
const LazyConfirmarPedido = lazy(() => import('../app/private/Pedido/ConfirmacionPedido'));
const LazyHistorialPedido = lazy(() => import('../app/private/Pedido/HistorialPedido'));


export const RuteoInterno = () =>{

    return(
        <Routes>
            {/*Rutas contenido */}
            <Route path="welcome" element={<LazyBienvenida />} />
            

            
            <Route path="/crearPedido" element={<LazyCrearPedido/>}/>
            <Route path="/confirmacion-pedido" element={<LazyConfirmarPedido/>}/>
            <Route path="/Historial" element={<LazyHistorialPedido/>}/>
            




             {/*Rutas obligatoria */}
            <Route path="/" element={<LazyBienvenida />} />
            <Route path="*" element={<LazyError />} />

        </Routes>
    )
}