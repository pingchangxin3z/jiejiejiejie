import { useEffect, useState } from 'react'

interface Particle {
  id: number
  x: number
  y: number
  size: number
  duration: number
  delay: number
}

export function CosmicBackground() {
  const [particles, setParticles] = useState<Particle[]>([])
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    // 生成随机粒子
    const generateParticles = () => {
      const newParticles: Particle[] = []
      for (let i = 0; i < 50; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 3 + 1,
          duration: Math.random() * 20 + 10,
          delay: Math.random() * 5,
        })
      }
      return newParticles
    }

    setParticles(generateParticles())

    // 监听鼠标移动
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* 背景渐变 */}
      <div className="absolute inset-0 bg-gradient-to-br from-cosmic-black via-purple-950/20 to-cosmic-black" />

      {/* 星星粒子 */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-stellar-silver animate-pulse-slow"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `twinkle ${particle.duration}s infinite ${particle.delay}s`,
            opacity: Math.random() * 0.8 + 0.2,
          }}
        />
      ))}

      {/* 动态星云 */}
      <div
        className="absolute w-96 h-96 rounded-full bg-gradient-radial from-nebula-purple/20 to-transparent blur-3xl animate-pulse-slow"
        style={{
          left: `${mousePosition.x * 0.05}px`,
          top: `${mousePosition.y * 0.05}px`,
          transform: 'translate(-50%, -50%)',
        }}
      />

      <div
        className="absolute w-80 h-80 rounded-full bg-gradient-radial from-pulse-cyan/20 to-transparent blur-3xl animate-pulse-slow"
        style={{
          right: `${-mousePosition.x * 0.03}px`,
          bottom: `${-mousePosition.y * 0.03}px`,
          transform: 'translate(50%, 50%)',
          animationDelay: '1s',
        }}
      />

      {/* 网格线 */}
      <svg className="absolute inset-0 w-full h-full opacity-10">
        <defs>
          <pattern
            id="grid"
            width="50"
            height="50"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 50 0 L 0 0 0 50"
              fill="none"
              stroke="url(#gradient)"
              strokeWidth="1"
            />
          </pattern>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <style jsx>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }

        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-from) 0%, var(--tw-gradient-to) 70%);
        }
      `}</style>
    </div>
  )
}