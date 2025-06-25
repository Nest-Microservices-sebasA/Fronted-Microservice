import { useEffect, useState } from "react";
import { Button, Card, Col, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { Hamburguesa } from "../../../models/Hamburguesa";
import { Bebida } from "../../../models/Bebida";
import { Acompanamiento } from "../../../models/Acompanamiento";
import { Salsa } from "../../../models/Salsa";
import { Adicion } from "../../../models/Adicion";
import { ServicioGet } from "../../../services/ServicioGet";
import { URLS } from "../../../utilities/dominios/urls";

// Tipos extendidos con campo de imagen
type HamburguesaConImagen = Hamburguesa & { imagen: string };
type BebidaConImagen = Bebida & { imagen: string };
type AcompanamientoConImagen = Acompanamiento & { imagen: string };
type SalsaConImagen = Salsa & { imagen: string };
type AdicionConImagen = Adicion & { imagen: string };

// Utilidad para armar ruta de imagen pública
const construirURLImagen = (tipo: string, nombreImagen: string) => {
  return `${URLS.URL_BASE}/img/${tipo}/${nombreImagen}`;
};

export const Bienvenida = () => {
  const [hamburguesas, setHamburguesas] = useState<HamburguesaConImagen[]>([]);
  const [bebidas, setBebidas] = useState<BebidaConImagen[]>([]);
  const [acompanamientos, setAcompanamientos] = useState<AcompanamientoConImagen[]>([]);
  const [salsas, setSalsas] = useState<SalsaConImagen[]>([]);
  const [adiciones, setAdiciones] = useState<AdicionConImagen[]>([]);
  const navegacion = useNavigate();

  useEffect(() => {
    obtenerHamburguesas();
    obtenerBebidas();
    obtenerAcompanamientos();
    obtenerSalsas();
    obtenerAdiciones();
  }, []);

  const obtenerHamburguesas = async () => {
    const url = URLS.URL_BASE + URLS.LISTAR_HAMBURGUESA;
    const respuesta = await ServicioGet.peticionGet(url);

    const hamburguesasConImagen = respuesta.map((h: Hamburguesa) => {
      let imagen = "burguer.png";
      switch (h.codHamburguesa) {
        case 1: imagen = "burguer1.png"; break;
        case 2: imagen = "burguer2.png"; break;
        case 3: imagen = "burguer3.png"; break;
        case 4: imagen = "burguer4.png"; break;
        case 5: imagen = "burguer5.png"; break;
      }

      return {
        ...h,
        imagen: construirURLImagen("sites", imagen),
      };
    });

    setHamburguesas(hamburguesasConImagen);
  };

  const obtenerBebidas = async () => {
    const url = URLS.URL_BASE + URLS.LISTAR_BEBIDAS;
    const respuesta = await ServicioGet.peticionGet(url);

    const bebidasConImagen = respuesta.map((b: Bebida) => {
      let imagen = "coca_cola.png";
      switch (b.codBebida) {
        case 1: imagen = "limonada.png"; break;
        case 2: imagen = "gaseosa.png"; break;
        case 3: imagen = "te.png"; break;
        case 4: imagen = "agua.png"; break;
        case 5: imagen = "cerveza.png"; break;
      }

      return {
        ...b,
        imagen: construirURLImagen("bebidas", imagen),
      };
    });

    setBebidas(bebidasConImagen);
  };

  const obtenerAcompanamientos = async () => {
    const url = URLS.URL_BASE + URLS.LISTAR_ACOMPANAMIENTOS;
    const respuesta = await ServicioGet.peticionGet(url);

    const acompaConImagen = respuesta.map((a: Acompanamiento) => {
      let imagen = "papas.png";
      switch (a.codAcompañamiento) {
        case 1: imagen = "papas.png"; break;
        case 2: imagen = "cascos.png"; break;
        case 3: imagen = "batata.png"; break;
      }

      return {
        ...a,
        imagen: construirURLImagen("acompanamiento", imagen),
      };
    });

    setAcompanamientos(acompaConImagen);
  };

  const obtenerSalsas = async () => {
    const url = URLS.URL_BASE + URLS.LISTAR_SALSAS;
    const respuesta = await ServicioGet.peticionGet(url);

    const salsaConImagen = respuesta.map((s: Salsa) => {
      let imagen = "salsa.png";

      switch (s.codSalsa) {
        case 1:
          imagen = "ketchup.png";
          break;
        case 2:
          imagen = "mayonesa.png";
          break;
        case 3:
          imagen = "mostaza.png";
          break;
        case 4:
          imagen = "bbq.png";
          break;
        case 5:
          imagen = "picante.png";
          break;
      }

      return {
        ...s,
        imagen: construirURLImagen("salsa", imagen),
      };
    });

    setSalsas(salsaConImagen);
  };

  const obtenerAdiciones = async () => {
    const url = URLS.URL_BASE + URLS.LISTAR_ADICION;
    const respuesta = await ServicioGet.peticionGet(url);

    const adicionesConImagen = respuesta.map((a: Adicion) => {
      let imagen = "defecto.png";
      switch (a.codAdicion) {
        case 1: imagen = "huevo.png"; break;
        case 2: imagen = "jalapeños.png"; break;
        case 3: imagen = "guacamole.png"; break;
        case 4: imagen = "piña.png"; break;
        case 5: imagen = "queso.png"; break;
      }

      return {
        ...a,
        imagen: construirURLImagen("adicion", imagen),
      };
    });

    setAdiciones(adicionesConImagen);
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Menú</h2>
      <Button onClick={() => navegacion("/dash/crearPedido")} className="mb-4" variant="success">
        Hacer Pedido
      </Button>

      <h4>Hamburguesas</h4>
      <Row>
        {hamburguesas.map((h) => (
          <Col md={4} key={h.codHamburguesa} className="mb-3">
            <Card>
              <Card.Img variant="top" src={h.imagen} onError={(e) => (e.currentTarget.src = construirURLImagen("system", "defecto.png"))} height={200} style={{ objectFit: "cover" }} />
              <Card.Body>
                <Card.Title>{h.nombreHamburguesa}</Card.Title>
                <Card.Text>{h.descripcionHamburguesa}</Card.Text>
                <Card.Text><b>Precio:</b> ${h.precioHamburguesa}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <h4>Bebidas</h4>
      <Row>
        {bebidas.map((b) => (
          <Col md={4} key={b.codBebida} className="mb-3">
            <Card>
              <Card.Img variant="top" src={b.imagen} onError={(e) => (e.currentTarget.src = construirURLImagen("system", "defecto.png"))} height={200} style={{ objectFit: "cover" }} />
              <Card.Body>
                <Card.Title>{b.nombreBebida}</Card.Title>
                <Card.Text>{b.descripcionBebida}</Card.Text>
                <Card.Text><b>Precio:</b> ${b.precioBebida}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <h4>Acompañamientos</h4>
      <Row>
        {acompanamientos.map((a) => (
          <Col md={4} key={a.codAcompañamiento} className="mb-3">
            <Card>
              <Card.Img variant="top" src={a.imagen} onError={(e) => (e.currentTarget.src = construirURLImagen("system", "defecto.png"))} height={200} style={{ objectFit: "cover" }} />
              <Card.Body>
                <Card.Title>{a.nombreAcompañamiento}</Card.Title>
                <Card.Text>{a.descripcionAcompañamiento}</Card.Text>
                <Card.Text><b>Precio:</b> ${a.precioAcompañamiento}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <h4>Salsas</h4>
      <Row>
        {salsas.map((s) => (
          <Col md={4} key={s.codSalsa} className="mb-3">
            <Card>
              <Card.Img variant="top" src={s.imagen} onError={(e) => (e.currentTarget.src = construirURLImagen("system", "defecto.png"))} height={200} style={{ objectFit: "cover" }} />
              <Card.Body>
                <Card.Title>{s.nombreSalsa}</Card.Title>
                <Card.Text>{s.descripcionSalsa}</Card.Text>
                <Card.Text><b>Precio:</b> ${s.precioSalsa}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <h4>Adiciones</h4>
      <Row>
        {adiciones.map((a) => (
          <Col md={4} key={a.codAdicion} className="mb-3">
            <Card>
              <Card.Img variant="top" src={a.imagen} onError={(e) => (e.currentTarget.src = construirURLImagen("system", "defecto.png"))} height={200} style={{ objectFit: "cover" }} />
              <Card.Body>
                <Card.Title>{a.nombreAdicion}</Card.Title>
                <Card.Text>{a.descripcionAdicion}</Card.Text>
                <Card.Text><b>Precio:</b> ${a.precioAdicion}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};
