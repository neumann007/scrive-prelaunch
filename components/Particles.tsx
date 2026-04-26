'use client'

const particles = Array.from({ length: 40 }).map((_, i) => ({
  width: (i % 4) + 2,
  height: (i % 4) + 2,
  left: (i * 17 + 3) % 97,
  top: (i * 13 + 7) % 93,
  duration: (i % 10) + 8,
  delay: -((i * 3) % 10)
}))

export default function Particles () {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden'
      }}
    >
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            borderRadius: '50%',
            backgroundColor: '#2dd4bf',
            opacity: 0.35,
            width: `${p.width}px`,
            height: `${p.height}px`,
            left: `${p.left}%`,
            top: `${p.top}%`,
            animation: `float ${p.duration}s linear infinite`,
            animationDelay: `${p.delay}s`
          }}
        />
      ))}
    </div>
  )
}
