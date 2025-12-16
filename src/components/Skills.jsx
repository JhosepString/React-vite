import { motion } from "framer-motion"
import SkillBar from "./SkillBar"

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-5"
      style={{
        background: "linear-gradient(180deg, #050505, #07090c)",
    borderTop: "1px solid rgba(255,255,255,0.05)"
      }}
    >
      <div className="container py-5">
        <div className="row align-items-center g-5">

          {/* TEXTO + BARRAS */}
          <motion.div
            className="col-md-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="fw-bold mb-5">
              <span style={{ color: "#d946ef" }}>03.</span>{" "}
              <span className="text-light">SKILLS</span>
            </h2>

            <SkillBar label="React" value={80} />
            <SkillBar label="JavaScript" value={85} />
            <SkillBar label="Node.js" value={70} />
            <SkillBar label="SQL / PostgreSQL" value={75} />
          </motion.div>

          {/* IMAGEN */}
          <motion.div
            className="col-md-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="p-3 rounded"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid #0ff2",
                boxShadow: "0 0 30px #0ff1"
              }}
            >
              <img
                src="/images/percent.jpg"
                alt="skills visual"
                className="img-fluid rounded"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
