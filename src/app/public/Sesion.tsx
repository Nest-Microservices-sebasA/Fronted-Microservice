import React, { useState } from "react";
import { Button, Form, InputGroup } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useFormulario } from "../../utilities/misHocks/useFormulario";

import jsSHA from "jssha";

import { DatoSesion } from "../../models/DatoSesion";
import { jwtDecode } from "jwt-decode";


import { ServicioAcceso } from "../../services/ServicioAcceso";
import { Acceso } from "../../models/Acceso";
import { crearMensaje } from "../../utilities/funciones/mensaje";
import fondo from "../../assets/img/fondoHamburguesa.jpg"; // Importa la imagen de fondo desde src/assets/img
//



export const Sesion = () => {
    /* Inicio: Logica de negocio */
    type formulario = React.FormEvent<HTMLFormElement>;
    const [enProceso, setEnproceso] = useState<boolean>(false); //encargada de la validacion del formulario
    let { nombreAcceso, claveAcceso, dobleEnlace, objeto } = useFormulario<Acceso>(new Acceso(0, "", ""));
    let navegacion = useNavigate();

    const enviarFormulario = async (frm: formulario) => {
        frm.preventDefault();
        setEnproceso(true);//cambia el estado del valiadador 
        const objFrm = frm.currentTarget;//Carga la interaccion del formulario 

        objFrm.classList.add("was-valited");
        if (objFrm.checkValidity() == false) {
            frm.preventDefault();
            frm.stopPropagation();
        } else {
            const cifrarLaclave = new jsSHA("SHA-512", "TEXT", { encoding: "UTF8" });
            const claveCifrado = cifrarLaclave.update(claveAcceso).getHash("HEX");
            objeto.claveAcceso = claveCifrado;

            const respuesta = await ServicioAcceso.iniciarSesion(objeto);
            console.log(respuesta);
            const token = respuesta?.response?.tokenApp;

            if (token) {
                const objRecibido: any = jwtDecode(token);
                const datoUsuario = new DatoSesion(
                    objRecibido.id,
                    objRecibido.nombre,
                    objRecibido.rol,
                    objRecibido.telefono,
                    objRecibido.acceso);

                crearMensaje("Succes", "Bienvenido " + datoUsuario.nombre);
                localStorage.setItem("TOKEN_AUTORIZACION", token);
                localStorage.setItem("COD_USUARIO", objRecibido.id);
                navegacion("/dash")

            } else {
                switch (respuesta.status) {
                    case 400:
                        crearMensaje("Error", "Error el usuario no existe  ");
                        /*Mensaje no registrado */
                        break;
                    case 406:
                        crearMensaje("Error", "Error en la contraseña  ");
                        /*Mensaje clave invalido */
                        break;
                    default:
                        crearMensaje("Error", "Error  ");
                        /* Fallo a regsitrar el usuario*/
                        break;
                }
            }
            setEnproceso(false);
            limpiarCajas(objFrm);

        }
    }

    const limpiarCajas = (formulario: HTMLFormElement) => {
        formulario.reset();
        objeto.nombreAcceso = "";
        objeto.claveAcceso = "";

        formulario.nombreAcceso.value = "";
        formulario.claveAcceso.value = "";
        formulario.classList.value = "";
    }
    /* Fin: Logica de negocio */


    return (
        <section className="vh-lg-100 mt-5 mt-lg-0 bg-soft d-flex align-items-center fondo-sesion">

            <div className="container-fluid">
                <div className="row justify-content-center form-bg-image" data-background-lg="../../assets/img/fondoHamburguesa.jpg">

                    <div className="col-12 d-flex align-items-center justify-content-center">
                        <div className="bg-white shadow border-0 rounded border-light p-4 p-lg-5 w-100 fmxw-500">
                            <div className="text-center text-md-center mb-4 mt-md-0">
                                <h1 className="mb-0 h3 fs-4 fst-italic">Sistema de Pedidos Burguer JDC</h1>
                            </div>
                            <Form className="mt-4" validated={enProceso} onSubmit={enviarFormulario}>
                                <Form.Group controlId="nombreAcceso" className="mb-4">
                                    <Form.Label>
                                        <span className="rojitofs-4" >*</span>&nbsp; correo
                                    </Form.Label>
                                    <InputGroup>
                                        <InputGroup.Text>
                                            <i className='fa fa-envelope'></i>
                                        </InputGroup.Text>
                                        <Form.Control
                                            type="email"
                                            name="nombreAcceso"
                                            value={nombreAcceso}
                                            onChange={dobleEnlace}
                                            required
                                            autoFocus
                                        />
                                    </InputGroup>
                                </Form.Group>
                                <Form.Group>
                                    <Form.Group controlId="claveAcceso" className="mb-4">
                                        <Form.Label>
                                            <span className="rojitofs-4" >*</span>&nbsp; contraseña
                                        </Form.Label>
                                        <InputGroup>
                                            <InputGroup.Text>
                                                <i className='fa fa-key'></i>
                                            </InputGroup.Text>
                                            <Form.Control
                                                
                                                type="password"
                                                name="claveAcceso"
                                                value={claveAcceso}
                                                onChange={dobleEnlace} />
                                        </InputGroup>
                                    </Form.Group>

                                </Form.Group>
                                <Button variant="primary" type="submit" className="w-100">
                                    Sign in
                                </Button>
                            </Form>


                            <div className="d-flex justify-content-center align-items-center mt-4">
                                <span className="fw-normal">
                                    No tienes una cuenta? &nbsp;
                                    <Link to="/register" className="fw-bold text-primary">Click aqui</Link>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}