import { useState } from "react";
import { Button, Form, InputGroup } from "react-bootstrap";
import { Usuario } from "../../models/Usuario";
import { useFormulario } from "../../utilities/misHocks/useFormulario";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { crearMensaje } from "../../utilities/funciones/mensaje";
import { ServicioUsuario } from "../../services/ServicioUsuario";
import DatePicker from "react-datepicker";
import jsSHA from "jssha";


export const Registro = () => {
    /* Inicio: Logica de negocio */
    type formulario = React.FormEvent<HTMLFormElement>;
    const [fecha, setFecha] = useState<Date>(new Date());
    const [enProceso, setEnproceso] = useState<boolean>(false); //encargada de la validacion del formulario
    const [confirmarClaveAcceso, setConfirmarClaveAcceso] = useState(''); //validar si las contraseñas coinciden
    const [error, setError] = useState('');//manejar errores
    let { codRol, nombreUsuario, fechaNacimiento, telefonoUsuario, generoUsuario, nombreAcceso, claveAcceso, dobleEnlace, objeto } = useFormulario<Usuario>(new Usuario(1, "", new Date(), "", 1, "", ""));

    let navegacion = useNavigate();

    const enviarFormulario = async (frm: formulario) => {
        frm.preventDefault();
        setEnproceso(true);
        const objFrm = frm.currentTarget;
        objFrm.classList.add("was-validated");

        if (claveAcceso !== confirmarClaveAcceso) {
            setError("Las contraseñas no coinciden");
            setEnproceso(false);
            return;
        } else {
            setError("");
        }

        if (!objFrm.checkValidity()) {
            setEnproceso(false);
            return;
        }

        try {
            objeto.fechaNacimiento = fecha;
            const sha = new jsSHA("SHA-512", "TEXT", { encoding: "UTF8" });
            const claveCifrada = sha.update(claveAcceso).getHash("HEX");
            objeto.claveAcceso = claveCifrada;

            const respuesta = await ServicioUsuario.registrarUsuario(objeto);

            if (respuesta && respuesta.mensaje === "Usuario registrado correctamente") {
                crearMensaje("success", "Usuario registrado con éxito. Inicia sesión.");
                limpiarCajas(objFrm);
                navegacion("/login"); // Redirige al login
            } else {
                crearMensaje("error", "Registro exitoso pero no se pudo redirigir.");
            }

        } catch (error: any) {
            setEnproceso(false);

            if (error?.status === 400) {
                crearMensaje("error", "Usuario no registrado");
            } else if (error?.status === 406) {
                crearMensaje("error", "Contraseña no válida");
            } else {
                crearMensaje("error", "Error inesperado en el registro");
            }

            console.error("Error en el registro:", error);
        }
    };



    const limpiarCajas = (formulario: HTMLFormElement) => {
        formulario.reset();
        objeto.nombreUsuario = "";
        objeto.fechaNacimiento = new Date();
        objeto.telefonoUsuario = "";
        objeto.generoUsuario = 0;
        objeto.codRol = 0;
        objeto.nombreAcceso = "";
        objeto.claveAcceso = "";


        formulario.nombreAcceso.value = "";
        formulario.claveAcceso.value = "";
        setConfirmarClaveAcceso('');
        formulario.classList.remove("was-validated");
    }
    /* Fin: Logica de negocio */

    return (
        <section className="vh-lg-100 mt-5 mt-lg-0 bg-soft d-flex align-items-center">
            <div className="container">
                <div className="row justify-content-center form-bg-image" data-background-lg="../../assets/img/illustrations/signin.svg">
                    <div className="col-12 d-flex align-items-center justify-content-center">
                        <div className="bg-white shadow border-0 rounded border-light p-4 p-lg-5 w-100 fmxw-500">
                            <div className="text-center text-md-center mb-4 mt-md-0">
                                <h1 className="mb-0 h3 mt-5">Create Account </h1>
                            </div>
                            <Form className="mt-4" validated={enProceso} onSubmit={enviarFormulario}>
                                <div className="mb-4">
                                    <div className="row">

                                        <Form.Group controlId="nombreUsuario" className="mb-4">
                                            <Form.Label>
                                                <span className="rojitofs-4" ></span>&nbsp; Nombre completo
                                            </Form.Label>
                                            <InputGroup>
                                                <InputGroup.Text>
                                                    <i className=''></i>
                                                </InputGroup.Text>
                                                <Form.Control
                                                    type="text"
                                                    name="nombreUsuario"
                                                    value={nombreUsuario}
                                                    onChange={dobleEnlace}
                                                    required
                                                    autoFocus />
                                            </InputGroup>
                                        </Form.Group>
                                        <Form.Group controlId="telefonoUsuario" className="mb-4">
                                            <Form.Label>
                                                <span className="rojitofs-4" ></span>&nbsp; Telefono
                                            </Form.Label>
                                            <InputGroup>

                                                <Form.Control
                                                    type="text"
                                                    name="telefonoUsuario"
                                                    value={telefonoUsuario}
                                                    onChange={dobleEnlace}
                                                    required
                                                    autoFocus />



                                            </InputGroup>
                                        </Form.Group>

                                        <Form.Group controlId="generoUsuario" className=" mb-4 ">
                                            <Form.Label>Genero</Form.Label>
                                            <InputGroup>
                                                <InputGroup.Text>
                                                    <i className="fa fa-female"></i>
                                                </InputGroup.Text>


                                                <Form.Select name="generoUsuario" value={generoUsuario} onChange={dobleEnlace} required>
                                                    <option value="1">Select</option>
                                                    <option value="2">Masculino</option>
                                                    <option value="3">Femenino</option>
                                                    <option value="4">y 39 tipos de gay</option>
                                                </Form.Select>
                                            </InputGroup >

                                        </Form.Group>
                                        <Form.Group controlId="fechaNacimiento" className=" mb-4 ">
                                            <Form.Label>Fecha de Nacimiento</Form.Label>

                                            <DatePicker className="form-control" selected={fecha} onChange={(valor: any) => { setFecha(valor) }} required />

                                        </Form.Group>
                                    </div>
                                </div>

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
                                            autoFocus />
                                    </InputGroup>
                                </Form.Group>
                                <Form.Group controlId="claveAcceso" className="mb-4">
                                    <Form.Label>
                                        <span className="rojitofs-4" >*</span>&nbsp; contraseña
                                    </Form.Label>
                                    <InputGroup>
                                        <InputGroup.Text>
                                            <i className='fa fa-key'></i>
                                        </InputGroup.Text>
                                        <Form.Control
                                            required
                                            type="password"
                                            name="claveAcceso"
                                            value={claveAcceso}
                                            onChange={dobleEnlace} />

                                    </InputGroup>
                                </Form.Group>
                                <Form.Group controlId="confirmarClaveAcceso" className="mb-4">
                                    <Form.Label>Confirmar contraseña</Form.Label>
                                    <InputGroup>
                                        <InputGroup.Text>
                                            <i className='fa fa-key'></i>
                                        </InputGroup.Text>
                                        <Form.Control
                                            required
                                            type="password"
                                            placeholder="Confirmar contraseña"
                                            value={confirmarClaveAcceso}
                                            onChange={(e) => setConfirmarClaveAcceso(e.target.value)} />

                                    </InputGroup>
                                </Form.Group>
                                {error && <div className="text-danger mb-3">{error}</div>}

                                <Button variant="primary" type="submit" className="w-100">
                                    Sign up
                                </Button>
                            </Form>

                            <div className="d-flex justify-content-center align-items-center mt-4">
                                <span className="fw-normal">
                                    Ya tiene una cuenta? &nbsp;
                                    <a href="./sign-in.html" className="fw-bold">Click Aquí</a>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section >
    );
}