import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Card, Button, Alert } from "react-bootstrap";
import { URLS } from "../../../utilities/dominios/urls";
import { ServicioPedido } from "../../../services/ServicioPedido";
import { crearMensaje } from "../../../utilities/funciones/mensaje";

const ConfirmacionPedido = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [estadoActual, setEstadoActual] = useState<string>(state?.pedido?.estado || "pendiente");

  const marcarEntregado = async () => {
    try {
      const respuesta = await ServicioPedido.cambiarEstadoPedido(
        state.pedido.pedidoId,
        "entregado"
      );

      if (respuesta) {
        crearMensaje("success", "Pedido marcado como entregado");
        setEstadoActual("entregado");
      }
    } catch (error) {
      crearMensaje("error", "Error al cambiar el estado del pedido");
    }
  };

  const formatearFecha = (fecha: string) => {
    const f = new Date(fecha);
    return isNaN(f.getTime()) ? "Fecha inválida" : f.toLocaleString();
  };

  return (
    <div className="container mt-5">
      <Card className="p-4 shadow-sm">
        <h3 className="text-success mb-3"> Confirmación de Pedido</h3>
        <p><strong>ID Pedido:</strong> {state?.pedido?.pedidoId}</p>
        <p><strong>Fecha:</strong> {formatearFecha(state?.pedido?.fecha)}</p>
        <p><strong>Estado:</strong> {estadoActual}</p>
        <p><strong>Total:</strong> ${state?.pedido?.total}</p>

        {estadoActual !== "entregado" && (
          <Button variant="success" onClick={marcarEntregado}>
            Marcar como Entregado
          </Button>
        )}

        <Button variant="secondary" className="ms-2" onClick={() => navigate("/dash")}>
          Volver al menú
        </Button>
      </Card>
    </div>
  );
};

export default ConfirmacionPedido;
