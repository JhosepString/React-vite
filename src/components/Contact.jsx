import { motion } from "framer-motion"

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-5"
      style={{
        background: "linear-gradient(180deg, #050505, #020202)",
        borderTop: "1px solid #0ff2"
      }}
    >
      <div className="container py-5">
        <div className="row align-items-center g-5">

          {/* IZQUIERDA */}
          <motion.div
            className="col-md-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="fw-bold mb-4">
              <span style={{ color: "#d946ef" }}>04.</span>{" "}
              <span className="text-light">INICIAR CONTACTO</span>
            </h2>

            <p className="text-secondary mb-4" style={{ maxWidth: "420px" }}>
              ¿Listo para colaborar? Envíame un mensaje a través del formulario.
              Estoy disponible para proyectos freelance y posiciones a tiempo completo.
            </p>

            <div className="mb-3">
              <small className="text-uppercase" style={{ color: "#d946ef" }}>
                Dirección Email
              </small>
              <p className="text-info mb-0">2411080083@gmail.com</p>
            </div>

            <div>
              <small className="text-uppercase" style={{ color: "#d946ef" }}>
                Ubicación
              </small>
              <p className="text-info mb-0">San Vicente, Cañete</p>
            </div>
          </motion.div>

          {/* DERECHA */}
          <motion.div
            className="col-md-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="p-4 rounded"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid #0ff2",
                boxShadow: "0 0 30px #0ff1"
              }}
            >
              <form>
                <div className="row mb-3">
                  <div className="col">
                    <label className="form-label text-secondary">Identidad</label>
                    <input
                      type="text"
                      className="form-control bg-dark text-light border-secondary"
                      placeholder="Nombre"
                    />
                  </div>
                  <div className="col">
                    <label className="form-label text-secondary">Correo</label>
                    <input
                      type="email"
                      className="form-control bg-dark text-light border-secondary"
                      placeholder="Ingresa tu correo"
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label text-secondary">Mensaje</label>
                  <textarea
                    rows="4"
                    className="form-control bg-dark text-light border-secondary"
                    placeholder="Escribe tu mensaje..."
                  />
                </div>

                <button
                  type="submit"
                  className="btn w-100 fw-bold"
                  style={{
                    background: "linear-gradient(90deg, #d946ef, #22d3ee)",
                    color: "#000"
                  }}
                >
                  ENVIAR MENSAJE →
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
