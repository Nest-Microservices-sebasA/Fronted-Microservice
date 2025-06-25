import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Card, Button, Alert, Spinner } from "react-bootstrap";
import { URLS } from "../../../utilities/dominios/urls";
import { ServicioPedido } from "../../../services/ServicioPedido";
import { crearMensaje } from "../../../utilities/funciones/mensaje";

const HistorialPedido = () => {
    const [pedidos, setPedidos] = useState<any[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("TOKEN_AUTORIZACION");

    fetch(`${URLS.URL_BASE}/privado/pedido/historial`, {
      headers: {
        Authorization: token || "",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setPedidos(data);
        setCargando(false);
      })
      .catch((err) => {
        crearMensaje("error", "No se pudo obtener el historial");
        setCargando(false);
      });
  }, []);

  const formatearFecha = (fecha: string) => {
    const f = new Date(fecha);
    return f.toLocaleString();
  };

  return (
    <div className="container mt-4">
      <h3> Historial de Pedidos</h3>
      <hr />

      {cargando ? (
        <div className="text-center my-5">
          <Spinner animation="border" />
        </div>
      ) : pedidos.length === 0 ? (
        <Alert variant="info">No tienes pedidos registrados.</Alert>
      ) : (
        pedidos.map((p) => (
          <Card key={p.codPedido} className="mb-3 shadow-sm">
            <Card.Body>
              <Card.Title>Pedido #{p.codPedido}</Card.Title>
              <Card.Text>
                <strong>Fecha:</strong> {formatearFecha(p.fechaPedido)} <br />
                <strong>Estado:</strong> {p.estadoPedido} <br />
                <strong>Total:</strong> ${p.precioTotal.toFixed(2)}
              </Card.Text>
            </Card.Body>
          </Card>
        ))
      )}
    </div>
  );
  
};

export default HistorialPedido;
