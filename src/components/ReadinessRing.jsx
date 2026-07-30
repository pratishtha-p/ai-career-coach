import { motion } from "framer-motion"

// Signature element: an animated circular progress ring with a two-tone
// gradient stroke (moss → bloom), showing overall placement readiness.
// Pure SVG + framer-motion, no chart library dependency.
export default function ReadinessRing({ value = 0, size = 140, dark = false }) {
  const stroke = 10
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (value / 100) * circumference
  const gradientId = "readiness-gradient"

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2F5D50" />
            <stop offset="100%" stopColor="#C9A227" />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={dark ? "rgba(255,255,255,0.14)" : "#E9E1D6"}
          strokeWidth={stroke}
          fill="none"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={`url(#${gradientId})`}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`font-display text-2xl font-bold ${dark ? "text-white" : "text-ink"}`}>
          {value}%
        </span>
        <span className={`text-xs ${dark ? "text-slate-soft" : "text-slate"}`}>ready</span>
      </div>
    </div>
  )
}
