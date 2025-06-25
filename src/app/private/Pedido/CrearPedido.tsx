import { useEffect, useState } from "react";
import { Button, Form, Card, Modal, Image } from "react-bootstrap";
import { ServicioGet } from "../../../services/ServicioGet";
import { ServicioPedido } from "../../../services/ServicioPedido";
import { URLS } from "../../../utilities/dominios/urls";
import { crearMensaje } from "../../../utilities/funciones/mensaje";
import { useNavigate } from "react-router-dom";
import { PedidoRegistro } from "../../../models/PedidoRegistro";

const CrearPedido = () => {
  const [hamburguesas, setHamburguesas] = useState<any[]>([]);
  const [bebidas, setBebidas] = useState<any[]>([]);
  const [acompanamientos, setAcompanamientos] = useState<any[]>([]);
  const [adicionesDisponibles, setAdicionesDisponibles] = useState<any[]>([]);
  const [salsasDisponibles, setSalsasDisponibles] = useState<any[]>([]);
  const [burgerList, setBurgerList] = useState<any[]>([]);
  const [cantidades, setCantidades] = useState<any>({});
  const [mostrarResumen, setMostrarResumen] = useState(false);
  const [totalEstimado, setTotalEstimado] = useState<number>(0);
  const navigate = useNavigate();

  const codUsuario = Number(localStorage.getItem("COD_USUARIO"));

  useEffect(() => {
    const fetchData = async () => {
      const [hamb, beb, acomp, adi, sal] = await Promise.all([
        ServicioGet.peticionGet(URLS.URL_BASE + URLS.LISTAR_HAMBURGUESA),
        ServicioGet.peticionGet(URLS.URL_BASE + URLS.LISTAR_BEBIDAS),
        ServicioGet.peticionGet(URLS.URL_BASE + URLS.LISTAR_ACOMPANAMIENTOS),
        ServicioGet.peticionGet(URLS.URL_BASE + URLS.LISTAR_ADICION),
        ServicioGet.peticionGet(URLS.URL_BASE + URLS.LISTAR_SALSAS),
      ]);
      setHamburguesas(hamb);
      setBebidas(beb);
      setAcompanamientos(acomp);
      setAdicionesDisponibles(adi);
      setSalsasDisponibles(sal);
    };
    fetchData();
  }, []);

  useEffect(() => {
    let total = 0;

    burgerList.forEach(b => {
      const hamb = hamburguesas.find(h => h.codHamburguesa === b.codHamburguesa);
      if (hamb) {
        let subtotal = hamb.precioHamburguesa * b.cantidad;
        b.adiciones.forEach((id: number) => {
          const a = adicionesDisponibles.find(x => x.codAdicion === id);
          if (a) subtotal += a.precioAdicion * b.cantidad;
        });
        b.salsas.forEach((id: number) => {
          const s = salsasDisponibles.find(x => x.codSalsa === id);
          if (s) subtotal += s.precioSalsa * b.cantidad;
        });
        total += subtotal;
      }
    });

    Object.entries(cantidades.bebidas || {}).forEach(([id, cantidad]) => {
      const b = bebidas.find(x => x.codBebida === Number(id));
      if (b) total += b.precioBebida * Number(cantidad);
    });

    Object.entries(cantidades.acompanamientos || {}).forEach(([id, cantidad]) => {
      const a = acompanamientos.find(x => x.codAcompañamiento === Number(id));
      if (a) total += a.precioAcompañamiento * Number(cantidad);
    });

    setTotalEstimado(parseFloat(total.toFixed(2)));
  }, [burgerList, cantidades]);

  const agregarHamburguesa = (id: number) => {
    setBurgerList([...burgerList, {
      codHamburguesa: id,
      cantidad: 1,
      adiciones: [],
      salsas: []
    }]);
  };

  const manejarPersonalizacion = (index: number, tipo: "adiciones" | "salsas", id: number) => {
    const lista = [...burgerList];
    const actual = lista[index][tipo];
    const max = tipo === "adiciones" ? 3 : 2;

    if (actual.includes(id)) {
      lista[index][tipo] = actual.filter((x: number) => x !== id);
    } else {
      if (actual.length >= max) return crearMensaje("warning", `Máximo ${max} ${tipo}`);
      lista[index][tipo] = [...actual, id];
    }
    setBurgerList(lista);
  };

  const enviarPedido = async () => {
    const bebidasSeleccionadas = Object.entries(cantidades.bebidas || {})
      .filter(([, cantidad]) => Number(cantidad) > 0)
      .map(([id, cantidad]) => ({
        codBebida: Number(id),
        cantidad: Number(cantidad)
      }));

    const acompanamientosSeleccionados = Object.entries(cantidades.acompanamientos || {})
      .filter(([, cantidad]) => Number(cantidad) > 0)
      .map(([id, cantidad]) => ({
        idAcompanamiento: Number(id),
        cantidad: Number(cantidad)
      }));

    const pedido: PedidoRegistro = {
      usuarioId: codUsuario,
      estadoPedido: "pendiente",
      hamburguesas: burgerList,
      bebidas: bebidasSeleccionadas,
      acompanamientos: acompanamientosSeleccionados
    };

    const respuesta = await ServicioPedido.registrarPedido(pedido);
    if (respuesta?.pedidoId) {
      crearMensaje("success", "Pedido registrado con éxito");
      navigate("/dash/confirmacion-pedido", {
    state: {
      pedido: {
        pedidoId: respuesta.pedidoId,
        fecha: new Date().toISOString(), // Añade fecha actual si no viene del backend
        estado: "pendiente",
        total: totalEstimado
      }
    }
  });
    } else {
      crearMensaje("error", "Hubo un error al registrar el pedido");
    }
  };

  const resumenPedido = () => (
    <Modal show={mostrarResumen} onHide={() => setMostrarResumen(false)}>
      <Modal.Header closeButton><Modal.Title>Resumen del Pedido</Modal.Title></Modal.Header>
      <Modal.Body>
        {burgerList.map((b, i) => {
          const hamb = hamburguesas.find(h => h.codHamburguesa === b.codHamburguesa);
          return (
            <div key={i}>
              <p>
                
                <b>{hamb?.nombreHamburguesa}</b> x {b.cantidad} (${hamb?.precioHamburguesa})
              </p>
              {b.adiciones.map((id: number) => {
                const a = adicionesDisponibles.find(a => a.codAdicion === id);
                return <p key={`a-${id}`} className="ms-3">+ {a?.nombreAdicion} (${a?.precioAdicion})</p>;
              })}
              {b.salsas.map((id: number) => {
                const s = salsasDisponibles.find(s => s.codSalsa === id);
                return <p key={`s-${id}`} className="ms-3">+ {s?.nombreSalsa} (${s?.precioSalsa})</p>;
              })}
            </div>
          );
        })}
        <hr />
        <h5>Total estimado: ${totalEstimado}</h5>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={() => setMostrarResumen(false)}>Cancelar</Button>
        <Button variant="success" onClick={enviarPedido}>Confirmar Pedido</Button>
      </Modal.Footer>
    </Modal>
  );

  return (
    <div className="container mt-5">
      <h3 className="text-center">Crear Pedido</h3>
      <h5 className="text-center">Total estimado: ${totalEstimado}</h5>
      <hr />

      {hamburguesas.map(h => (
        <Card key={h.codHamburguesa} className="mb-2">
          <Card.Body>
            <div className="d-flex align-items-center">
             
              <div>
                <Card.Title>{h.nombreHamburguesa}</Card.Title>
                <Card.Text>{h.descripcionHamburguesa}</Card.Text>
                <Card.Text><b>Precio:</b> ${h.precioHamburguesa}</Card.Text>
                <Button onClick={() => agregarHamburguesa(h.codHamburguesa)}>Agregar</Button>
              </div>
            </div>
          </Card.Body>
        </Card>
      ))}

      {burgerList.map((b, index) => {
        const hamb = hamburguesas.find(h => h.codHamburguesa === b.codHamburguesa);
        return (
          <Card key={index} className="mb-3">
            <Card.Body>
              <Card.Title>Personalizar {hamb?.nombreHamburguesa} #{index + 1}</Card.Title>
              <Form.Group>
                <Form.Label>Adiciones (máx 3)</Form.Label>
                {adicionesDisponibles.map(ad => (
                  <Form.Check
                    key={ad.codAdicion}
                    label={`${ad.nombreAdicion} ($${ad.precioAdicion})`}
                    checked={b.adiciones.includes(ad.codAdicion)}
                    onChange={() => manejarPersonalizacion(index, "adiciones", ad.codAdicion)}
                  />
                ))}
              </Form.Group>
              <Form.Group>
                <Form.Label>Salsas (máx 2)</Form.Label>
                {salsasDisponibles.map(s => (
                  <Form.Check
                    key={s.codSalsa}
                    label={`${s.nombreSalsa} ($${s.precioSalsa})`}
                    checked={b.salsas.includes(s.codSalsa)}
                    onChange={() => manejarPersonalizacion(index, "salsas", s.codSalsa)}
                  />
                ))}
              </Form.Group>
              <Form.Group>
                <Form.Label>Cantidad</Form.Label>
                <Form.Control
                  type="number"
                  min={1}
                  value={b.cantidad}
                  onChange={(e) => {
                    const copia = [...burgerList];
                    copia[index].cantidad = Number(e.target.value);
                    setBurgerList(copia);
                  }}
                />
              </Form.Group>
            </Card.Body>
          </Card>
        );
      })}

      <h5>Bebidas</h5>
      {bebidas.map(b => (
        <Form.Group key={b.codBebida} className="mb-2">
          <Form.Label>{b.nombreBebida} (${b.precioBebida})</Form.Label>
          <Form.Control
            type="number"
            min={0}
            value={cantidades.bebidas?.[b.codBebida] || 0}
            onChange={(e) =>
              setCantidades((prev: any) => ({
                ...prev,
                bebidas: {
                  ...prev.bebidas,
                  [b.codBebida]: Number(e.target.value)
                }
              }))
            }
          />
        </Form.Group>
      ))}

      <h5>Acompañamientos</h5>
      {acompanamientos.map(a => (
        <Form.Group key={a.codAcompañamiento} className="mb-2">
          <Form.Label>{a.nombreAcompañamiento} (${a.precioAcompañamiento})</Form.Label>
          <Form.Control
            type="number"
            min={0}
            value={cantidades.acompanamientos?.[a.codAcompañamiento] || 0}
            onChange={(e) =>
              setCantidades((prev: any) => ({
                ...prev,
                acompanamientos: {
                  ...prev.acompanamientos,
                  [a.codAcompañamiento]: Number(e.target.value)
                }
              }))
            }
          />
        </Form.Group>
      ))}

      <div className="text-center mt-4">
        <Button variant="primary" onClick={() => setMostrarResumen(true)}>Ver Resumen y Confirmar</Button>
      </div>

      {resumenPedido()}
    </div>
  );
};

export default CrearPedido;
