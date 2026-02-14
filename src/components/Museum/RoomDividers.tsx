function HeartDivider({ x, delay }: { x: string; delay: number }) {
  return (
    <div
      className="absolute bottom-[12%]"
      style={{
        left: x,
        transform: 'translateX(-50%)',
        animation: `sway 4s ease-in-out ${delay}s infinite`,
      }}
    >
      <svg width="18" height="85" viewBox="0 0 18 85" fill="none" className="opacity-35">
        {/* Heart at top */}
        <path
          d="M9 14 C9 14 3 8 3 5.5 C3 3 5.5 1 9 5 C12.5 1 15 3 15 5.5 C15 8 9 14 9 14Z"
          fill="var(--color-accent)"
        />
        {/* Thin stem */}
        <line x1="9" y1="14" x2="9" y2="70" stroke="var(--color-accent-light)" strokeWidth="1" />
        {/* Leaf/petal ellipses along stem */}
        <ellipse cx="6" cy="28" rx="3" ry="1.5" fill="var(--color-accent-light)" transform="rotate(-25 6 28)" />
        <ellipse cx="12" cy="38" rx="3" ry="1.5" fill="var(--color-accent-light)" transform="rotate(25 12 38)" />
        <ellipse cx="6" cy="50" rx="2.5" ry="1.2" fill="var(--color-accent-light)" transform="rotate(-20 6 50)" />
        <ellipse cx="12" cy="60" rx="2.5" ry="1.2" fill="var(--color-accent-light)" transform="rotate(20 12 60)" />
        {/* Small heart at bottom */}
        <path
          d="M9 78 C9 78 5 74 5 72.5 C5 71 7 70 9 72 C11 70 13 71 13 72.5 C13 74 9 78 9 78Z"
          fill="var(--color-accent)"
          opacity="0.6"
        />
      </svg>
    </div>
  )
}

export function RoomDividers() {
  const positions = ['14.3%', '28.6%', '42.8%', '57.1%', '71.4%', '85.7%']

  return (
    <>
      {positions.map((x, i) => (
        <HeartDivider key={i} x={x} delay={i * 0.6} />
      ))}
    </>
  )
}
