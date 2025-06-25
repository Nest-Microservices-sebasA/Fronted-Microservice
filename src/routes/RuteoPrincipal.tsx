import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import { Sesion } from "../app/public/Sesion";
import { Registro } from "../app/public/Registro";
import { Error } from "../app/shared/Error";
import { TableroPrincipal } from "../app/private/contenedor/TableroPrincipal";
import { Vigilante } from "../seguridad/Vigilante";


const LazyInicio = lazy(()=> import('../app/public/Inicio'));
const LazySesion = lazy(()=> import('../app/public/Sesion').then(()=>({default:Sesion})));
const LazyRegistro = lazy(()=> import('../app/public/Registro').then(()=>({default:Registro})));
const LazyError = lazy(()=> import('../app/shared/Error').then(()=>({default:Error})));
const LazyTablero = lazy(()=> import('../app/private/contenedor/TableroPrincipal').then(()=> ({default: TableroPrincipal})));


export const RuteoPrincipal = () =>{
    

    return (
        <Routes>
            <Route path ="/login" element={<LazySesion/>} />
            <Route path ="/register" element={<LazyRegistro/>} />
            <Route path ="/inicio" element={<LazyInicio/>} />
            <Route element={<Vigilante />}>
               <Route path="/dash/*" element = {<LazyTablero />} />
            </Route>

            {/* Las rutas obligatorias */}
            <Route path ="/" element={<LazyInicio/>} />{/* cambiarlo por un Inicio */}
            <Route path ="*" element={<LazyError/>} />


            
        </Routes>
    );
}