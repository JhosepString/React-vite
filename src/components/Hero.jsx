import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #070707, #020202)",
        borderBottom: "1px solid #0ff2"
      }}
    >
      <div
        className="container"
        style={{
          paddingTop: "clamp(120px, 20vh, 180px)",
          paddingBottom: "80px"
        }}
      >
        <div className="row align-items-center">

          {/* TEXTO */}
          <motion.div
            className="col-md-7"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <small className="text-info text-uppercase">
              Hola, soy
            </small>

            <h1 className="display-4 fw-bold text-light mt-2">
              Antonio García
            </h1>

            <h2
              className="fw-bold mb-4"
              style={{
                background: "linear-gradient(90deg, #d946ef, #22d3ee)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}
            >
              Desarrollador Web Full Stack
            </h2>

            <p
              className="text-secondary fs-5 mb-4"
              style={{ maxWidth: "520px" }}
            >
              Construyo experiencias digitales modernas, optimizadas y con
              enfoque en diseño y rendimiento.
            </p>

            <div className="d-flex gap-3">
              <a
                href="#projects"
                className="btn fw-bold"
                style={{
                  background: "linear-gradient(90deg, #d946ef, #22d3ee)",
                  color: "#000"
                }}
              >
                Ver Proyectos
              </a>

              <a
                href="#contact"
                className="btn btn-outline-info fw-bold"
              >
                Contacto
              </a>
            </div>
          </motion.div>

          {/* VISUAL */}
          <motion.div
            className="col-md-5 d-none d-md-block"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <div
              style={{
                height: "425px",
                background: "radial-gradient(circle at center, #22d3ee33, transparent 70%)",
                filter: "blur(40px)"
              }}
            />
          </motion.div>

        </div>
      </div>
    </section>
  )
}
