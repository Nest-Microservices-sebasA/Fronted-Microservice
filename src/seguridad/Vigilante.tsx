import { jwtDecode } from "jwt-decode";
import { Navigate, Outlet } from "react-router-dom";

type rutasVigilante = {
  children?: any;
};

type TokenPayload = {
  exp: number;
  rol: string;
  // agrega otros campos si tu token tiene más (ej. sub, email, etc.)
};

export const Vigilante = ({ children }: rutasVigilante) => {
  const token = localStorage.getItem("TOKEN_AUTORIZACION");

  if (!token) {
    return <Navigate to="/login" />;
  }

  try {
    const decoded = jwtDecode<TokenPayload>(token);

    const now = Date.now() / 1000; // tiempo actual en segundos
    if (decoded.exp < now) {
      console.warn("Token expirado");
      return <Navigate to="/login" />;
    }

    // Opcional: validar rol si lo necesitas
    const rolesPermitidos = ["Usuario", "admin"];
    if (!rolesPermitidos.includes(decoded.rol)) {
      console.warn("Rol no autorizado");
      return <Navigate to="/login" />;
    }

    return children ? children : <Outlet />;
  } catch (error) {
    console.error("Token inválido:", error);
    return <Navigate to="/login" />;
  }
};
