import { Container, Navbar, Nav, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

import fondoHamburguesa from "../../assets/img/hamburguesa.jpg"; // imagen desde src

const Inicio = () => {
  const navigate = useNavigate();

  return (
    <>
      {/* Barra de navegación */}
      <Navbar bg="dark" variant="dark" expand="lg" fixed="top">
        <Container>
          <Navbar.Brand onClick={() => navigate("/")} style={{ cursor: 'pointer' }}>
            Mi Burguer JDC
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="navbar-nav" />
          <Navbar.Collapse id="navbar-nav">
            <Nav className="ms-auto">
              <Button variant="outline-light" className="me-2" onClick={() => navigate("/login")}>
                Iniciar sesión
              </Button>
              <Button variant="light" onClick={() => navigate("/register")}>
                Registrarse
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Fondo y contenido central */}
      <div
        className="inicio-fondo"
        style={{
          backgroundImage: `url(${fondoHamburguesa})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <div className="inicio-overlay text-center text-white">
          <h1 className="display-4">¡Bienvenido a Mi Restaurante Brguer JDC!</h1>
          <p className="lead">Las mejores hamburguesas, a un clic de distancia.</p>
        </div>
      </div>
    </>
  );
};

export default Inicio;
