
import './App.css'

function App() {
  return (
    <main>
      <header className="navbar">
        <a className="brand" href="#inicio" aria-label="KUNTUR, inicio">
          <img
            className="brand-logo"
            src="/kuntur-logo.png"
            alt="KUNTUR — Productora Multimedia"
          />
        </a>

        <nav className="nav-links" aria-label="Navegación principal">
          <a href="#servicios">Servicios</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#nosotros">Nosotros</a>
        </nav>

        <div className="nav-actions">
  <a
    className="nav-instagram"
    href="https://www.instagram.com/kuntur.p.m/"
    target="_blank"
    rel="noreferrer"
    aria-label="Instagram de KUNTUR"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" />
    </svg>
  </a>

  <a className="nav-cta" href="#contacto">
    Hablemos <span>↗</span>
  </a>
</div>
      </header>

      <section className="hero-section" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow">PRODUCTORA MULTIMEDIA · COLOMBIA</p>

          <h1>
  DIFERENTES
  <br />
  PERSPECTIVAS
  <br />
  <span className="hero-title-last">
    UNA SOLA VISIÓN.
  </span>
</h1> 

          <p className="hero-description">
            Transformamos ideas en experiencias visuales que conectan,
            comunican y dejan huella.
          </p>

          <div className="hero-actions">
            <a className="button-primary" href="#contacto">
              Iniciar un proyecto <span>↗</span>
            </a>

            <a className="button-secondary" href="#proyectos">
              Explorar trabajo <span>↓</span>
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Logo animado de KUNTUR">
  

  <div className="hero-logo-stage">

            <span className="particle particle-one" />
            <span className="particle particle-two" />
            <span className="particle particle-three" />
            <span className="particle particle-four" />
            <span className="particle particle-five" />
            <span className="particle particle-six" />
            <span className="particle particle-seven" />
            <span className="particle particle-eight" />
            <span className="particle particle-nine" />
            <span className="particle particle-ten" />
            <span className="particle particle-eleven" />
            <span className="particle particle-twelve" />
            <span className="particle particle-thirteen" />
            <span className="particle particle-fourteen" />
            <span className="particle particle-fifteen" />
            <span className="particle particle-sixteen" />

  <img
    className="hero-animated-logo"
    src="/kuntur-logo.png"
    alt="KUNTUR — Productora Multimedia"
  />
</div>

  <p className="visual-caption">MÁS ALLÁ DE LO VISIBLE.</p>
</div>

        <div className="hero-bottom">
          <span>CREATIVIDAD CON PROPÓSITO.</span>
          <span>DISEÑADO PARA TRASCENDER ↘</span>
        </div>
      </section>

      <section className="services-section" id="servicios">
        <div className="section-heading">
          <p className="eyebrow">01 / LO QUE HACEMOS</p>
          <h2>
            IDEAS QUE
            <br />
            <span>COBRAN VIDA.</span>
          </h2>
        </div>

        <p className="services-intro">
          Estrategia, diseño y narrativa visual para construir
          experiencias con identidad propia.
        </p>

        <div className="service-grid">
          <article className="service-card">
            <span className="service-number">01</span>
            <h3>Diseño gráfico</h3>
            <p>
              Identidades visuales y piezas gráficas que expresan
              lo que hace única a cada marca.
            </p>
            <span className="service-arrow">↗</span>
          </article>

          <article className="service-card">
            <span className="service-number">02</span>
            <h3>Diseño web</h3>
            <p>
              Experiencias digitales que combinan estética,
              claridad y funcionalidad.
            </p>
            <span className="service-arrow">↗</span>
          </article>

          <article className="service-card">
            <span className="service-number">03</span>
            <h3>Producción multimedia</h3>
            <p>
              Narrativas visuales que conectan conceptos,
              contenido y emociones.
            </p>
            <span className="service-arrow">↗</span>
          </article>
        </div>
      </section>

      <section className="projects-section" id="proyectos">
        <div className="section-heading">
          <span className="eyebrow">02 — PORTAFOLIO</span>
          <h2>IDEAS QUE TOMAN FORMA<span>.</span></h2>
          <p>
            Exploramos diferentes perspectivas para transformar
            ideas en experiencias visuales.
          </p>
        </div>

        <div className="project-grid">
          <article
            className="project-card project-graphic"
            onClick={() => document.getElementById("detalle-grafico").scrollIntoView({ behavior: "smooth" })}
            role="button"
            tabIndex={0}
          >
            <div className="project-art image-graphic">
              <span className="project-number">01 / DISEÑO</span>

              <img
                className="project-card-image"
                src="/portafolio/diseno-grafico.jpg"
                alt="Proyecto de diseño gráfico de KUNTUR"
              />

              <span className="project-art-caption">IDENTIDAD VISUAL</span>
            </div>

            <div className="project-info">
              <div>
                <h3>Diseño gráfico</h3>
                <p>Concepto · Composición · Identidad</p>
              </div>
              <span className="project-arrow">↗</span>
            </div>
          </article>

          <article
            className="project-card project-web"
            onClick={() => document.getElementById("detalle-web").scrollIntoView({ behavior: "smooth" })}
            role="button"
            tabIndex={0}
          >
            <div className="project-art image-web">
              <span className="project-number">02 / DIGITAL</span>

              <img
                className="project-card-image"
                src="/portafolio/diseno-web.jpg"
                alt="Proyecto de diseño web de KUNTUR"
              />

              <span className="project-art-caption">EXPERIENCIAS DIGITALES</span>
            </div>

            <div className="project-info">
              <div>
                <h3>Diseño web</h3>
                <p>Diseño visual · Experiencia digital</p>
              </div>
              <span className="project-arrow">↗</span>
            </div>
          </article>

          <article
            className="project-card project-motion"
            onClick={() => document.getElementById("detalle-multimedia").scrollIntoView({ behavior: "smooth" })}
            role="button"
            tabIndex={0}
          >
            <div className="project-art image-motion">
              <span className="project-number">03 / MULTIMEDIA</span>

              <img
                className="project-card-image"
                src="/portafolio/multimedia.jpg"
                alt="Proyecto de producción multimedia de KUNTUR"
              />

              <span className="project-art-caption">IMAGEN · RITMO · NARRATIVA</span>
            </div>

            <div className="project-info">
              <div>
                <h3>Producción multimedia</h3>
                <p>Narrativa · Contenido · Concepto</p>
              </div>
              <span className="project-arrow">↗</span>
            </div>
          </article>
        </div>
      </section>

      <section className="about-section" id="nosotros">
        <div className="about-label">
          <span className="eyebrow">03 — NOSOTROS</span>
          <span className="about-line"></span>
        </div>

        <div className="about-content">
          <h2>
            NO SE TRATA SOLO DE VER.
            <span> SE TRATA DE MIRAR DIFERENTE.</span>
          </h2>

          <div className="about-description">
            <p>
              En KUNTUR exploramos el encuentro entre creatividad,
              diseño y tecnología para transformar ideas en experiencias
              visuales con identidad propia.
            </p>

            <p>
              Nos inspira la mirada del cóndor: una perspectiva amplia,
              libre y capaz de descubrir posibilidades donde otros
              solo ven lo cotidiano.
            </p>
          </div>
        </div>

        <div className="about-bottom">
          <span>CREATIVIDAD CON PROPÓSITO.</span>
          <span>UNA VISIÓN QUE VA MÁS ALLÁ. ↗</span>
        </div>
      </section>

      {/* DETALLE DEL PROYECTO: DISEÑO GRÁFICO */}
      <section className="project-detail" id="detalle-grafico">
        <span className="project-number">01 / DISEÑO</span>

        <h2>DISEÑO GRÁFICO</h2>

        <p>
          Construimos identidades visuales y piezas gráficas
          que comunican ideas, conceptos y personalidad.
        </p>

        <div className="project-gallery">
          <article className="project-gallery-item gallery-graphic-one">
            <span>01 / BRANDING</span>
            <div>
              <h3>IDENTIDAD VISUAL</h3>
              <p>
                Construcción de marcas, logotipos y sistemas
                visuales con personalidad propia.
              </p>
            </div>
            <small>PROYECTO KUNTUR — 01</small>
          </article>

          <article className="project-gallery-item gallery-graphic-two">
            <span>02 / COMPOSICIÓN</span>
            <div>
              <h3>COMPOSICIÓN GRÁFICA</h3>
              <p>
                Piezas visuales que comunican ideas
                mediante formas, color y tipografía.
              </p>
            </div>
            <small>PROYECTO KUNTUR — 02</small>
          </article>

          <article className="project-gallery-item gallery-graphic-three">
            <span>03 / EDITORIAL</span>
            <div>
              <h3>DISEÑO EDITORIAL</h3>
              <p>
                Creación y composición de publicaciones
                y contenidos gráficos.
              </p>
            </div>
            <small>PROYECTO KUNTUR — 03</small>
          </article>
        </div>

        <div className="project-detail-actions">
          <a href="#proyectos" className="project-back">
            ← VOLVER AL PORTAFOLIO
          </a>

          <a href="#contacto" className="project-contact">
            SOLICITAR COTIZACIÓN ↗
          </a>
        </div>
      </section>

      {/* DETALLE DEL PROYECTO: DISEÑO WEB */}
      <section className="project-detail" id="detalle-web">
        <span className="project-number">02 / DIGITAL</span>

        <h2>DISEÑO WEB</h2>

        <p>
          Diseñamos experiencias digitales que combinan
          estética, funcionalidad y una navegación intuitiva.
        </p>

        <div className="project-gallery">
          <article className="project-gallery-item gallery-web-one">
            <span>01 / INTERFAZ</span>
            <div>
              <h3>DISEÑO DE INTERFACES</h3>
              <p>Interfaces visuales claras y atractivas.</p>
            </div>
            <small>PROYECTO KUNTUR — 01</small>
          </article>

          <article className="project-gallery-item gallery-web-two">
            <span>02 / EXPERIENCIA</span>
            <div>
              <h3>EXPERIENCIA DE USUARIO</h3>
              <p>Navegación intuitiva centrada en las personas.</p>
            </div>
            <small>PROYECTO KUNTUR — 02</small>
          </article>

          <article className="project-gallery-item gallery-web-three">
            <span>03 / RESPONSIVE</span>
            <div>
              <h3>DISEÑO RESPONSIVE</h3>
              <p>Experiencias adaptadas a diferentes pantallas.</p>
            </div>
            <small>PROYECTO KUNTUR — 03</small>
          </article>
        </div>

        <div className="project-detail-actions">
          <a href="#proyectos" className="project-back">
            ← VOLVER AL PORTAFOLIO
          </a>

          <a href="#contacto" className="project-contact">
            SOLICITAR COTIZACIÓN ↗
          </a>
        </div>
      </section>

      {/* DETALLE DEL PROYECTO: PRODUCCIÓN MULTIMEDIA */}
      <section className="project-detail" id="detalle-multimedia">
        <span className="project-number">03 / MULTIMEDIA</span>

        <h2>PRODUCCIÓN MULTIMEDIA</h2>

        <p>
          Desarrollamos contenidos visuales que conectan
          narrativa, creatividad y recursos digitales.
        </p>

        <div className="project-gallery">
          <article className="project-gallery-item gallery-motion-one">
            <span>01 / CONTENIDO</span>
            <div>
              <h3>CREACIÓN DE CONTENIDO</h3>
              <p>Conceptualización y desarrollo de contenido digital.</p>
            </div>
            <small>PROYECTO KUNTUR — 01</small>
          </article>

          <article className="project-gallery-item gallery-motion-two">
            <span>02 / NARRATIVA</span>
            <div>
              <h3>NARRATIVA VISUAL</h3>
              <p>Historias que conectan ideas y emociones.</p>
            </div>
            <small>PROYECTO KUNTUR — 02</small>
          </article>

          <article className="project-gallery-item gallery-motion-three">
            <span>03 / PRODUCCIÓN</span>
            <div>
              <h3>PRODUCCIÓN MULTIMEDIA</h3>
              <p>Integración de recursos visuales y digitales.</p>
            </div>
            <small>PROYECTO KUNTUR — 03</small>
          </article>
        </div>

        <div className="project-detail-actions">
          <a href="#proyectos" className="project-back">
            ← VOLVER AL PORTAFOLIO
          </a>

          <a href="#contacto" className="project-contact">
            SOLICITAR COTIZACIÓN ↗
          </a>
        </div>
      </section>

      <section className="instagram-section" id="instagram">
        <div className="instagram-heading">
          <span className="eyebrow">04 — CONECTA CON KUNTUR</span>

          <h2>
            NUESTRA VISIÓN.
            <span> MÁS ALLÁ DE LA WEB.</span>
          </h2>

          <p>
            Ideas, procesos y nuevas perspectivas.
            Explora el universo creativo de KUNTUR.
          </p>
        </div>

        <div className="instagram-grid">
          <div className="instagram-tile instagram-tile-one">
            <span>01 / VISIÓN</span>
            <strong>K.</strong>
            <p>CREATIVIDAD SIN LÍMITES.</p>
          </div>

          <div className="instagram-tile instagram-tile-two">
            <span>02 / PROCESO</span>
            <div className="instagram-orb"></div>
            <p>IDEAS EN MOVIMIENTO.</p>
          </div>

          <div className="instagram-tile instagram-tile-three">
            <span>03 / DISEÑO</span>
            <strong>THINK<br />DIFFERENT.</strong>
            <p>OTRA FORMA DE MIRAR.</p>
          </div>
        </div>

        <a
          className="instagram-link"
          href="https://www.instagram.com/kuntur.p.m/"
          target="_blank"
          rel="noreferrer"
        >
          EXPLORAR INSTAGRAM <span>↗</span>
        </a>
      </section>

      <section className="contact-section" id="contacto">
        <div className="contact-layout">
          <div className="contact-intro">
            <span className="eyebrow">05 — HABLEMOS</span>

            <h2>
              ¿TIENES UNA IDEA?
              <span> HAGÁMOSLA REALIDAD.</span>
            </h2>

            <p>
              Cada gran proyecto comienza con una idea.
              Cuéntanos qué imaginas y exploremos juntos
              cómo hacerlo realidad.
            </p>

            <div className="contact-signature">
              <span className="contact-dot"></span>
              CREATIVIDAD, DISEÑO Y TECNOLOGÍA.
            </div>
          </div>

          <form
            className="contact-form"
            onSubmit={(event) => {
              event.preventDefault();

              const data = new FormData(event.currentTarget);

              const mensaje = `Hola, KUNTUR. Me gustaría solicitar una cotización.

Nombre: ${data.get("nombre")}
Correo: ${data.get("correo")}
Tipo de proyecto: ${data.get("proyecto")}
Descripción: ${data.get("descripcion")}`;

              const url = `https://wa.me/573194164186?text=${encodeURIComponent(mensaje)}`;

              window.open(url, "_blank");
            }}
          >
            <div className="form-heading">
              <span>CUÉNTANOS TU PROYECTO</span>
              <span>01 / 04</span>
            </div>

            <div className="form-field">
              <label htmlFor="nombre">NOMBRE</label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                placeholder="Tu nombre"
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="correo">CORREO ELECTRÓNICO</label>
              <input
                id="correo"
                name="correo"
                type="email"
                placeholder="tucorreo@ejemplo.com"
                required
              />
            </div>

            <div className="form-field form-field-full">
              <label htmlFor="proyecto">TIPO DE PROYECTO</label>
              <select
                id="proyecto"
                name="proyecto"
                defaultValue=""
                required
              >
                <option value="" disabled>Selecciona una categoría</option>
                <option value="Diseño gráfico">Diseño gráfico</option>
                <option value="Diseño web">Diseño web</option>
                <option value="Producción audiovisual">Producción audiovisual</option>
                <option value="Proyecto multimedia">Proyecto multimedia</option>
                <option value="Otro">Otro</option>
              </select>
            </div>

            <div className="form-field form-field-full">
              <label htmlFor="descripcion">DESCRIPCIÓN</label>
              <textarea
                id="descripcion"
                name="descripcion"
                placeholder="¿Qué tienes en mente?"
                rows="3"
                required
              />
            </div>

            <button className="button button-primary form-submit" type="submit">
              ENVIAR SOLICITUD <span>↗</span>
            </button>

            <p className="form-footnote">
              TU IDEA NOS INTERESA. HABLEMOS.
            </p>
          </form>
        </div>
      </section>

      <footer className="footer">
        <a
          className="brand footer-brand"
          href="#inicio"
          aria-label="KUNTUR, inicio"
        >
          <img
            className="brand-logo"
            src="/kuntur-logo.png"
            alt="KUNTUR — Productora Multimedia"
          />
        </a>

        <p>UNA VISIÓN QUE VA MÁS ALLÁ.</p>

        <a href="#inicio">VOLVER ARRIBA ↑</a>
      </footer>
    </main>
  )
}

export default App