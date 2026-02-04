import { useState } from "react";
import { Button, Form, InputGroup } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { Usuario } from "../../models/Usuario";
import { ServicioUsuario } from "../../services/ServicioUsuario";
import { crearMensaje } from "../../utilities/funciones/mensaje";
import "../../assets/css/Registro.css";

export const Registro = () => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [enProceso, setEnProceso] = useState(false);

  const navigate = useNavigate();

  const enviarFormulario = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setEnProceso(true);

    if (password !== confirmPassword) {
      crearMensaje("error", "Las contraseñas no coinciden");
      setEnProceso(false);
      return;
    }

    try {
      const usuario = new Usuario(name, email, password);
      await ServicioUsuario.registrarUsuario(usuario);

      crearMensaje("success", "Usuario registrado correctamente");
      navigate("/login");

    } catch (error: any) {
      crearMensaje("error", error.message || "Error al registrar usuario");
      setEnProceso(false);
    }
  };

  return (
    <section className="registro-fondo">
      <div className="registro-card">
        <h2 className="registro-titulo">
          Crear cuenta en <span>Red Social</span>
        </h2>

        <p className="registro-subtitulo">
          Únete y comparte momentos increíbles 
        </p>

        <Form onSubmit={enviarFormulario} validated={enProceso}>

          <Form.Group className="mb-3">
            <Form.Label>Nombre</Form.Label>
            <InputGroup>
              <Form.Control
                required
                type="text"
                placeholder="Tu nombre"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </InputGroup>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <InputGroup>
              <Form.Control
                required
                type="email"
                placeholder="correo@ejemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </InputGroup>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Contraseña</Form.Label>
            <InputGroup>
              <Form.Control
                required
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </InputGroup>
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label>Confirmar contraseña</Form.Label>
            <InputGroup>
              <Form.Control
                required
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </InputGroup>
          </Form.Group>

          <Button type="submit" className="btn-registro w-100">
            Registrarse
          </Button>

          <div className="registro-footer">
            <span>¿Ya tienes cuenta?</span>
            <button type="button" onClick={() => navigate("/login")}>
              Inicia sesión
            </button>
          </div>
        </Form>
      </div>
    </section>
  );
};
