import { useEffect, useState } from "react";
import { Button, Card, Form, Spinner, Alert } from "react-bootstrap";

import { ServicioGet } from "../../../services/ServicioGet";
import { ServicioPost } from "../../../services/ServicioPost";
import { ServicioPut } from "../../../services/ServicioPut";
import { URLS } from "../../../utilities/dominios/urls";
import { Publicaciones } from "../../../models/Publicaciones";
import { crearMensaje } from "../../../utilities/funciones/mensaje";
import "../../../assets/css/Bienvenida.css";

export const Bienvenida = () => {
  const [publicaciones, setPublicaciones] = useState<Publicaciones[]>([]);
  const [nuevoPost, setNuevoPost] = useState("");
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [textoEditado, setTextoEditado] = useState("");
  const [cargando, setCargando] = useState(false);
  const [procesando, setProcesando] = useState(false);

 
  const obtenerUsuarioLogueado = (): number | null => {
    try {
      const datosString = localStorage.getItem("DATOS_SESION");
      
      if (!datosString) {
        console.warn("No hay datos de sesión en localStorage");
        return null;
      }

      const usuarioSesion = JSON.parse(datosString);
      console.log("Datos de sesión parseados:", usuarioSesion);

     
      const userId = usuarioSesion?.userId || usuarioSesion?.id || null;

      if (!userId) {
        console.warn("No se encontró userId en los datos de sesión:", usuarioSesion);
      }

      return userId ? Number(userId) : null;
    } catch (error) {
      console.error("Error al parsear datos de sesión:", error);
      return null;
    }
  };

  const [usuarioIdLogueado] = useState<number | null>(obtenerUsuarioLogueado());

  
  useEffect(() => {
    
    console.log("Usuario logueado:", usuarioIdLogueado);
    console.log("LocalStorage DATOS_SESION:", localStorage.getItem("DATOS_SESION"));
    console.log("LocalStorage TOKEN:", localStorage.getItem("TOKEN_AUTORIZACION"));
    
  }, [usuarioIdLogueado]);

  useEffect(() => {
    cargarPublicaciones();
  }, []);

  const cargarPublicaciones = async () => {
    try {
      setCargando(true);
      const url = URLS.URL_BASE + URLS.LISTAR_PUBLICACIONES;
      const respuesta = await ServicioGet.peticionGet(url);

      console.log("Respuesta del servidor:", respuesta);

      if (Array.isArray(respuesta)) {
        
        const publicacionesDisponibles = respuesta.filter(
          (p: any) => p.available === true
        );

        const publicacionesMapeadas = publicacionesDisponibles.map(
          (p: any) =>
            new Publicaciones(
              p.id,
              p.userId,
              p.message,
              new Date(p.createdAt)
            )
        );

        console.log("Publicaciones mapeadas:", publicacionesMapeadas);
        setPublicaciones(publicacionesMapeadas);
      } else {
        setPublicaciones([]);
      }
    } catch (error) {
      console.error("Error al cargar publicaciones:", error);
      crearMensaje("Error", "No se pudieron cargar las publicaciones");
    } finally {
      setCargando(false);
    }
  };

  const registrarPublicacion = async () => {
    if (!nuevoPost.trim()) {
      crearMensaje("Advertencia", "El mensaje no puede estar vacío");
      return;
    }

    try {
      setProcesando(true);
      const url = URLS.URL_BASE + URLS.CREAR_PUBLICACION;
      const resultado = await ServicioPost.peticionPost(url, {
        messagePost: nuevoPost.trim(),
      });

      console.log("Publicación creada:", resultado);
      crearMensaje("Éxito", "Publicación creada correctamente");
      setNuevoPost("");
      await cargarPublicaciones();
    } catch (error) {
      console.error("Error al crear publicación:", error);
      crearMensaje("Error", "No se pudo crear la publicación");
    } finally {
      setProcesando(false);
    }
  };

  const editarPublicacion = async (id: number) => {
    if (!textoEditado.trim()) {
      crearMensaje("Advertencia", "El mensaje no puede estar vacío");
      return;
    }

    try {
      setProcesando(true);
      const url = URLS.URL_BASE + URLS.UPDATE_PUBLICACION_POR_ID.replace(
        ":id",
        String(id)
      );

      console.log("URL de actualización:", url);
      console.log("Datos a enviar:", { messagePost: textoEditado.trim() });

      const resultado = await ServicioPut.peticionPut(url, {
        messagePost: textoEditado.trim(),
      });

      console.log("Resultado de actualización:", resultado);
      crearMensaje("Éxito", "Publicación actualizada correctamente");
      setEditandoId(null);
      setTextoEditado("");
      await cargarPublicaciones();
    } catch (error) {
      console.error("Error al editar publicación:", error);
      crearMensaje("Error", "No se pudo editar la publicación");
    } finally {
      setProcesando(false);
    }
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    setTextoEditado("");
  };

  const manejarKeyPress = (e: React.KeyboardEvent, accion: () => void) => {
    if (e.key === "Enter" && e.ctrlKey) {
      accion();
    }
  };

  return (
    <div className="feed-container">
      <h3 className="feed-titulo">Social Feed</h3>

     

      

      {/* CREAR PUBLICACIÓN */}
      <Card className="crear-post-card mb-3">
        <Card.Body>
          <Form.Control
            as="textarea"
            rows={3}
            placeholder={
              usuarioIdLogueado
                ? "¿Qué estás pensando?"
                : "Inicia sesión para publicar..."
            }
            value={nuevoPost}
            onChange={(e) => setNuevoPost(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.ctrlKey && usuarioIdLogueado) {
                registrarPublicacion();
              }
            }}
            className="input-post"
            disabled={procesando || !usuarioIdLogueado}
            maxLength={550}
          />
          <div className="d-flex justify-content-between align-items-center mt-2">
            <small className="text-muted">{nuevoPost.length}/550 caracteres</small>
            <Button
              className="btn-publicar"
              disabled={!nuevoPost.trim() || procesando || !usuarioIdLogueado}
              onClick={registrarPublicacion}
            >
              {procesando ? (
                <>
                  <Spinner
                    as="span"
                    animation="border"
                    size="sm"
                    role="status"
                    aria-hidden="true"
                    className="me-2"
                  />
                  Publicando...
                </>
              ) : (
                "Publicar"
              )}
            </Button>
          </div>
        </Card.Body>
      </Card>

      {/* LOADING INICIAL */}
      {cargando && (
        <div className="text-center my-4">
          <Spinner animation="border" role="status" variant="primary">
            <span className="visually-hidden">Cargando publicaciones...</span>
          </Spinner>
          <p className="text-muted mt-2">Cargando publicaciones...</p>
        </div>
      )}

      {/* SIN PUBLICACIONES */}
      {!cargando && publicaciones.length === 0 && (
        <Alert variant="info" className="text-center">
          <Alert.Heading>No hay publicaciones aún</Alert.Heading>
          <p className="mb-0">Sé el primero en publicar algo 🎉</p>
        </Alert>
      )}

      {/* LISTADO DE PUBLICACIONES */}
      {!cargando &&
        publicaciones.map((post) => {
          const esDelUsuario =
            usuarioIdLogueado !== null && post.userId === usuarioIdLogueado;

          return (
            <Card key={post.id} className="post-card mb-3">
              <Card.Body>
                <div className="post-header">
                  <div className="avatar">U{post.userId}</div>

                  <div className="post-info">
                    <strong>Usuario {post.userId}</strong>
                    {esDelUsuario && (
                      <span className="badge bg-primary ms-2">Tú</span>
                    )}
                    <br />
                    <span className="text-muted small">
                      {post.createdAt.toLocaleString("es-ES", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>

                  {esDelUsuario && editandoId !== post.id && (
                    <Button
                      size="sm"
                      className="btn-editar ms-auto"
                      onClick={() => {
                        console.log("Editando post:", post.id);
                        setEditandoId(post.id);
                        setTextoEditado(post.message);
                      }}
                      disabled={procesando}
                      variant="outline-primary"
                    >
                       Editar
                    </Button>
                  )}
                </div>

                {editandoId === post.id ? (
                  <div className="mt-3">
                    <Form.Control
                      as="textarea"
                      rows={3}
                      value={textoEditado}
                      onChange={(e) => setTextoEditado(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && e.ctrlKey) {
                          editarPublicacion(post.id);
                        }
                      }}
                      className="input-post"
                      disabled={procesando}
                      maxLength={550}
                      autoFocus
                    />
                    <div className="d-flex justify-content-between align-items-center mt-2">
                      <small className="text-muted">
                        {textoEditado.length}/550 caracteres
                      </small>
                      <div className="d-flex gap-2">
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={cancelarEdicion}
                          disabled={procesando}
                        >
                          Cancelar
                        </Button>
                        <Button
                          size="sm"
                          variant="success"
                          disabled={!textoEditado.trim() || procesando}
                          onClick={() => editarPublicacion(post.id)}
                        >
                          {procesando ? (
                            <>
                              <Spinner
                                as="span"
                                animation="border"
                                size="sm"
                                role="status"
                                aria-hidden="true"
                                className="me-1"
                              />
                              Guardando...
                            </>
                          ) : (
                            " Guardar"
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <Card.Text className="post-text mt-3">{post.message}</Card.Text>
                )}
              </Card.Body>
            </Card>
          );
        })}
    </div>
  );
};