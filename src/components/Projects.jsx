import { motion } from "framer-motion"

const projects = [
  {
    title: "Dashboard Analytics",
    desc: "Visualización de datos",
    image: "/images/dashboard.png"
  }
]

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-5"
      style={{
        background: "linear-gradient(180deg, #050505, #020202)",
        borderTop: "1px solid #0ff2"
      }}

      
    >
      <div className="container py-5">

        <h2 className="fw-bold mb-5">
          <span style={{ color: "#d946ef" }}>02.</span>{" "}
          <span className="text-light">PROYECTOS</span>
        </h2>

        {projects.map((p, i) => (
          <motion.div
            key={i}
            className="row align-items-center g-4 mb-5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >

            {/* TEXTO */}
            <div className="col-md-5">
              <h3 className="text-info fw-light">
                0{i + 1}. {p.title}
              </h3>
              <p className="text-secondary fs-6">Dashboard web diseñado para la gestión y visualización de información, integrando autenticación segura y generación de documentos. El proyecto está desplegado en Infinity Free y enfocado en ofrecer una experiencia simple, funcional y accesible.</p>
              <p className="text-secondary">- Autenticación de usuarios mediante Google Auth</p>   
              <p className="text-secondary">- Generación automática de reportes en PDF</p>   
              <p className="text-secondary">- Interfaz clara e intuitiva</p>   
              <p className="text-secondary">- Despliegue en hosting Infinity Free</p>     
            
            </div>

            {/* IMAGEN */}
            <div className="col-md-7">
              <div
                style={{
                  border: "1px solid #0ff2",
                  padding: "8px",
                  boxShadow: "0 0 25px rgba(34,211,238,.15)"
                }}
              >
                <a href="https://sitejhosep.42web.io/login.php" target="_blank" rel="noopener noreferrer">
                <img src={p.image} className="img-fluid" />
                </a>
              </div>
            </div>

          </motion.div>
        ))}

      </div>
    </section>
  )
}
