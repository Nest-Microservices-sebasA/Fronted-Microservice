import React, { useState } from "react";
import { Button, Form, InputGroup } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

import { useFormulario } from "../../utilities/misHocks/useFormulario";
import { ServicioAcceso } from "../../services/ServicioAcceso";
import { Acceso } from "../../models/Acceso";
import { DatoSesion } from "../../models/DatoSesion";
import { crearMensaje } from "../../utilities/funciones/mensaje";
import "../../assets/css/Sesion2.css";

type TokenPayload = {
  id: number;
  email: string;
  nombre?: string;
  exp: number;
};

export const Sesion = () => {
  const navigate = useNavigate();
  const [validado, setValidado] = useState(false);
  const [cargando, setCargando] = useState(false);

  const { email, password, dobleEnlace, objeto } = useFormulario<Acceso>(
    new Acceso()
  );

  const enviarFormulario = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setValidado(true);

    if (!e.currentTarget.checkValidity()) return;

    try {
      setCargando(true);

      objeto.email = email;
      objeto.password = password;

      const respuesta = await ServicioAcceso.iniciarSesion(objeto);

      // ========== DIAGNÓSTICO ==========
      console.log("=== RESPUESTA COMPLETA DEL LOGIN ===");
      console.log("Respuesta:", respuesta);
      console.log("respuesta.user:", respuesta.user);
      console.log("respuesta.user?.id:", respuesta.user?.id);
      console.log("respuesta.id:", respuesta.id);
      console.log("respuesta.userId:", respuesta.userId);
      console.log("===================================");
      // =================================

      const token = respuesta?.token;

      if (!token) {
        crearMensaje("Error", "Credenciales inválidas");
        return;
      }

      // Decodificar el token
      const decodedToken = jwtDecode<TokenPayload>(token);
      console.log("Token decodificado:", decodedToken);

      // EXTRAER userId de donde esté disponible
      const userId = respuesta.user?.id || respuesta.id || decodedToken.id;
      const userEmail = respuesta.user?.email || respuesta.email || decodedToken.email;

      console.log("userId extraído:", userId);
      console.log("userEmail extraído:", userEmail);

      if (!userId) {
        console.error("❌ No se pudo obtener el userId de ninguna fuente");
        crearMensaje("Error", "Error al obtener datos de usuario");
        return;
      }

      // Crear objeto de sesión
      const sesion = new DatoSesion(userId, userEmail);

      console.log("Objeto sesión creado:", sesion);
      console.log("Sesión serializada:", JSON.stringify(sesion));

      // Guardar en localStorage
      localStorage.setItem("TOKEN_AUTORIZACION", token);
      localStorage.setItem("DATOS_SESION", JSON.stringify(sesion));

      // Verificar que se guardó correctamente
      const verificacion = localStorage.getItem("DATOS_SESION");
      console.log("✅ Verificación de guardado:", verificacion);

      const verificacionParseada = JSON.parse(verificacion || "{}");
      console.log("✅ Datos parseados después de guardar:", verificacionParseada);

      crearMensaje("Success", `Bienvenido ${userEmail}`);
      navigate("/dash");
    } catch (error: any) {
      console.error("❌ Error en login:", error);
      const status = error?.status || error?.response?.status;

      switch (status) {
        case 400:
          crearMensaje("Error", "El usuario no existe");
          break;
        case 401:
        case 406:
          crearMensaje("Error", "Contraseña incorrecta");
          break;
        default:
          crearMensaje("Error", "Error al iniciar sesión");
      }
    } finally {
      setCargando(false);
    }
  };

  return (
    <section className="sesion-fondo">
      <div className="sesion-card">
        <h2 className="sesion-titulo">
          Iniciar sesión en <span>Red Social</span>
        </h2>

        <p className="sesion-subtitulo">
          Accede y comparte tus momentos favoritos
        </p>

        <Form noValidate validated={validado} onSubmit={enviarFormulario}>
          <Form.Group className="mb-3">
            <Form.Label>Correo</Form.Label>
            <InputGroup>
              <InputGroup.Text className="icono-input">
                <i className="fa fa-envelope"></i>
              </InputGroup.Text>
              <Form.Control
                type="email"
                name="email"
                placeholder="correo@ejemplo.com"
                value={email}
                onChange={dobleEnlace}
                required
                autoFocus
              />
            </InputGroup>
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label>Contraseña</Form.Label>
            <InputGroup>
              <InputGroup.Text className="icono-input">
                <i className="fa fa-key"></i>
              </InputGroup.Text>
              <Form.Control
                type="password"
                name="password"
                placeholder="••••••••"
                value={password}
                onChange={dobleEnlace}
                required
              />
            </InputGroup>
          </Form.Group>

          <Button
            type="submit"
            className="btn-sesion w-100"
            disabled={cargando}
          >
            {cargando ? "Ingresando..." : "Iniciar sesión"}
          </Button>
        </Form>

        <div className="sesion-footer">
          ¿No tienes una cuenta?
          <Link to="/register"> Regístrate aquí</Link>
        </div>
      </div>
    </section>
  );
};