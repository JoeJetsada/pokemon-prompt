export function PokeballIcon({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 40 40"
      fill="none"
    >
      <circle cx="20" cy="20" r="18" fill="white" stroke="#17191d" strokeWidth="2.5" />
      <path d="M2 20a18 18 0 0 1 36 0z" fill="#ed292c" />
      <path d="M2 20h36" stroke="#17191d" strokeWidth="2.4" />
      <circle cx="20" cy="20" r="5.6" fill="white" stroke="#17191d" strokeWidth="2.4" />
      <circle cx="20" cy="20" r="2" fill="#17191d" />
    </svg>
  )
}

export function SparkleIcon() {
  return <span aria-hidden="true" className="sparkle-icon">✦</span>
}
