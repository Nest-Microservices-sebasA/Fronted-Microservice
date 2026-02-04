import { Container, Navbar, Nav, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import fondoSesion from "../../assets/img/fondoSesion.png";
import "../../assets/css/Inicio.css";

const Inicio = () => {
  const navigate = useNavigate();

  return (
    <>
      {/* Barra de navegación */}
      <Navbar expand="lg" fixed="top" className="navbar-custom">
        <Container>
          <Navbar.Brand
            onClick={() => navigate("/")}
            className="navbar-brand-custom"
          >
            Red Social
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="navbar-nav" />
          <Navbar.Collapse id="navbar-nav">
            <Nav className="ms-auto align-items-center gap-2">
              <Button
                className="btn-outline-custom"
                onClick={() => navigate("/login")}
              >
                Iniciar sesión
              </Button>

              <Button
                className="btn-primary-custom"
                onClick={() => navigate("/register")}
              >
                Registrarse
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

    
      <div
        className="inicio-fondo"
        style={{ backgroundImage: `url(${fondoSesion})` }}
      >
        <div className="inicio-overlay">
          <h1 className="titulo-principal">
            ¡Bienvenido a <span>Mi Red Social</span>!
          </h1>
          <p className="subtitulo">
            Comparte momentos inolvidables con personas excepcionales
          </p>
        </div>
      </div>
    </>
  );
};

export default Inicio;
