import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/institucion')
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error('Error al consultar la API');
        }
        return respuesta.json();
      })
      .then((informacion) => setDatos(informacion))
      .catch(() => setError('No se pudo conectar con Laravel.'));
  }, []);

  if (error) {
    return <h2>{error}</h2>;
  }

  if (!datos) {
    return <h2>Cargando información institucional...</h2>;
  }

  return (
    <>
      {/* Menú de navegación */}
      <header className="encabezado">
        <nav className="navbar">
          <a className="logo" href="#inicio">
            Nova<span>Tech</span>
          </a>

          <ul className="menu">
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#institucional">Nosotros</a></li>
            <li><a href="#carreras">Carreras</a></li>
            <li><a href="#galeria">Galería</a></li>
            <li><a href="#contacto">Contacto</a></li>
          </ul>
        </nav>
      </header>

      <main>

        {/* Página de inicio */}
        <section id="inicio" className="inicio">
          <div className="inicio-contenido">
            <span className="etiqueta">
              EDUCACIÓN SUPERIOR TECNOLÓGICA
            </span>

            <h1>{datos.inicio.nombre}</h1>

            <h2>{datos.inicio.eslogan}</h2>

            <p>{datos.inicio.descripcion}</p>

            <a href="#carreras" className="boton">
              Conoce nuestras carreras
            </a>
          </div>

          <div className="inicio-imagen">
            <img
              src={datos.inicio.imagen}
              alt="Instituto NovaTech"
            />
          </div>
        </section>

        {/* Sección institucional */}
        <section id="institucional" className="seccion">
          <h2 className="titulo">Conoce nuestra institución</h2>

          <p className="subtitulo">
            Formación tecnológica para construir un mejor futuro.
          </p>

          <div className="contenedor-institucional">
            <article className="tarjeta">
              <h3>Misión</h3>
              <p>{datos.institucional.mision}</p>
            </article>

            <article className="tarjeta">
              <h3>Visión</h3>
              <p>{datos.institucional.vision}</p>
            </article>

            <article className="tarjeta">
              <h3>Historia</h3>
              <p>{datos.institucional.historia}</p>
            </article>
          </div>
        </section>

        {/* Oferta académica */}
        <section id="carreras" className="seccion carreras">
          <h2 className="titulo">Oferta académica</h2>

          <p className="subtitulo">
            Encuentra la carrera que impulse tu futuro profesional.
          </p>

          <div className="contenedor-carreras">
            {datos.carreras.map((carrera) => (
              <article className="tarjeta-carrera" key={carrera.id}>
                <img
                  src={carrera.imagen}
                  alt={carrera.nombre}
                />

                <div className="contenido-carrera">
                  <h3>{carrera.nombre}</h3>
                  <p>{carrera.descripcion}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Galería de imágenes */}
        <section id="galeria" className="seccion">
          <h2 className="titulo">Galería institucional</h2>

          <p className="subtitulo">
            Conoce nuestros espacios educativos.
          </p>

          <div className="contenedor-galeria">
            {datos.galeria.map((foto, indice) => (
              <figure className="foto" key={indice}>
                <img
                  src={foto.imagen}
                  alt={foto.titulo}
                />

                <figcaption>{foto.titulo}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Información de contacto */}
        <section id="contacto" className="contacto">
          <h2>Contáctanos</h2>

          <p>Estamos para orientarte en tu futuro académico.</p>

          <div className="contenedor-contacto">
            <div>
              <h3>Dirección</h3>
              <p>{datos.contacto.direccion}</p>
            </div>

            <div>
              <h3>Correo electrónico</h3>
              <p>{datos.contacto.correo}</p>
            </div>

            <div>
              <h3>Teléfono</h3>
              <p>{datos.contacto.telefono}</p>
            </div>

            <div>
              <h3>Horario de atención</h3>
              <p>{datos.contacto.horario}</p>
            </div>
          </div>
        </section>

      </main>

      {/* Pie de página */}
      <footer className="footer">
        <p>© 2026 Instituto Superior Tecnológico NovaTech.</p>
        <p>Institución ficticia - Proyecto académico.</p>
      </footer>
    </>
  );
}

export default App;