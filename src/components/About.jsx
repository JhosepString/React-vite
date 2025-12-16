import { motion } from "framer-motion"

export default function About() {
  return (
    <section
  id="about"
  className="py-5"
  style={{
    background: "linear-gradient(180deg, #050505, #07090c)",
    borderTop: "1px solid rgba(255,255,255,0.05)"
  }}
>

      <div className="container py-5">
        <div className="row align-items-center g-5">

          {/* IMAGEN */}
          <motion.div
            className="col-md-5"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div
              style={{
                border: "1px solid #0ff2",
                padding: "10px",
                boxShadow: "0 0 30px rgba(34,211,238,.15)",
                height: "422px",
                width: "373px",
                overflow: "hidden"

              }}
            >
              <img  
                src="/images/mifoto.jpg"
                alt="Foto de perfil"
                style={{
                width: "350px",
                height: "400px",
                objectFit: "cover"
            }}
              />
            </div>
          </motion.div>

          {/* TEXTO */}
          <motion.div
            className="col-md-7"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="fw-bold mb-4">
              <span style={{ color: "#d946ef" }}>01.</span>{" "}
              <span className="text-light">SOBRE MÍ</span>
            </h2>

            <p className="text-secondary fs-5">
              Soy desarrollador web enfocado en crear experiencias digitales modernas,
funcionales y visualmente atractivas. Me especializo en construir
interfaces claras, rápidas y bien estructuradas.
            </p>

            <p className="text-secondary fs">
              
Disfruto trabajar tanto en frontend como en backend, cuidando cada detalle
del diseño, la lógica y la experiencia del usuario para lograr productos
sólidos y escalables.
            </p>


            
          </motion.div>

        </div>
      </div>
    </section>
  )
}
