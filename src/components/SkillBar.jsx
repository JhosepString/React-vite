import { motion } from "framer-motion"

export default function SkillBar({ label, value }) {
  return (
    <div className="mb-4">
      <div className="d-flex justify-content-between mb-1">
        <span className="text-light">{label}</span>
        <span className="text-secondary">{value}%</span>
      </div>

      <div
        style={{
          height: "6px",
          background: "rgba(255,255,255,0.1)",
          borderRadius: "10px",
          overflow: "hidden"
        }}
      >
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          style={{
            height: "100%",
            background: "#22d3ee"
          }}
        />
      </div>
    </div>
  )
}
