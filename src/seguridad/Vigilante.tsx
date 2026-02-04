import { jwtDecode } from "jwt-decode";
import { Navigate, Outlet } from "react-router-dom";

type RutasVigilante = {
  children?: React.ReactNode;
};

type TokenPayload = {
  exp: number;
  
};

export const Vigilante = ({ children }: RutasVigilante) => {
  const token = localStorage.getItem("TOKEN_AUTORIZACION");


  if (!token) {
    return <Navigate to="/login" replace />;
  }

  try {
    const decoded = jwtDecode<TokenPayload>(token);
    const now = Date.now() / 1000;

   
    if (decoded.exp < now) {
      localStorage.removeItem("TOKEN_AUTORIZACION");
      localStorage.removeItem("DATOS_SESION");
      return <Navigate to="/login" replace />;
    }

    
    return children ? <>{children}</> : <Outlet />;

  } catch (error) {
   
    localStorage.removeItem("TOKEN_AUTORIZACION");
    localStorage.removeItem("DATOS_SESION");
    return <Navigate to="/login" replace />;
  }
};
