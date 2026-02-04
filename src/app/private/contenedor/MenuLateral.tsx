import { useState } from "react";
import { Nav, Navbar, NavItem } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";
import { CSSTransition } from "react-transition-group";
import SimpleBar from "simplebar-react";

import logo from "../../../assets/img/hamburguesa.jpg";
import fotoSesion from "../../../assets/img/fotoSesion.jpg";
import { OPCIONES_MENU } from "../../../utilities/dominios/opcionesMenu";

import "../../../assets/css/MenuLateral.css";

export const MenuLateral = () => {
  const [show, setShow] = useState(false);
  const ubicacion = useLocation();
  const [arrOpciones] = useState<any[]>(OPCIONES_MENU);

  const onCollapse = () => setShow(!show);

  return (
    <>
      {/* NAVBAR MOBILE */}
      <Navbar
        expand={false}
        collapseOnSelect
        variant="dark"
        className="sidebar-mobile d-md-none"
      >
        <Navbar.Toggle onClick={onCollapse} />
      </Navbar>

      {/* SIDEBAR */}
      <CSSTransition timeout={300} in={show} classNames="sidebar-transition" unmountOnExit>
        <SimpleBar className="sidebar-container d-md-block">
          <div className="sidebar-inner">
            
            {/* PERFIL MOBILE */}
            <div className="user-card d-md-none">
              <img src={fotoSesion} alt="perfil" />
              <h6>Hola </h6>
              <button className="btn btn-sm btn-danger">Cerrar sesión</button>
            </div>

            {/* LOGO */}
            <Link to="/dash" className="sidebar-logo">
              <img src={logo} alt="logo" />
              <span>BURGUER JDCS</span>
            </Link>

            {/* MENU */}
            <ul className="nav flex-column mt-4">
              {arrOpciones.map((opcion, indice) =>
                opcion.hijos?.length ? (
                  <NavItem key={indice}>
                    <Link
                      to={opcion.ruta}
                      className="nav-link sidebar-link"
                      data-bs-toggle="collapse"
                      data-bs-target={`#menu${indice}`}
                    >
                      <i className={opcion.icono}></i>
                      <span>{opcion.titulo}</span>
                    </Link>

                    <ul id={`menu${indice}`} className="collapse sidebar-submenu">
                      {opcion.hijos.map((hijo: any, sub: number) => (
                        <li key={sub}>
                          <Link
                            to={hijo.ruta}
                            className={
                              ubicacion.pathname === hijo.ruta
                                ? "sidebar-sublink active"
                                : "sidebar-sublink"
                            }
                          >
                            {hijo.titulo}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </NavItem>
                ) : (
                  <NavItem key={indice}>
                    <Link
                      to={opcion.ruta}
                      className={
                        ubicacion.pathname === opcion.ruta
                          ? "nav-link sidebar-link active"
                          : "nav-link sidebar-link"
                      }
                    >
                      <i className={opcion.icono}></i>
                      <span>{opcion.titulo}</span>
                    </Link>
                  </NavItem>
                )
              )}
            </ul>
          </div>
        </SimpleBar>
      </CSSTransition>
    </>
  );
};
