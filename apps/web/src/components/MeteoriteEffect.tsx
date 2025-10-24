import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Sparkles, Star, Globe } from 'lucide-react'

interface Meteorite {
  id: string
  x: number
  y: number
  size: number
  duration: number
  delay: number
}

export function MeteoriteEffect() {
  const [meteorites, setMeteorites] = useState<Meteorite[]>([])
  const [centralPulse, setCentralPulse] = useState(false)

  useEffect(() => {
    // 生成随机陨石
    const generateMeteorite = (): Meteorite => ({
      id: Math.random().toString(36).substr(2, 9),
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 20 + 10,
      duration: Math.random() * 2 + 3,
      delay: Math.random() * 5
    })

    // 初始化陨石
    const initialMeteorites = Array.from({ length: 5 }, generateMeteorite)
    setMeteorites(initialMeteorites)

    // 定期添加新陨石
    const interval = setInterval(() => {
      setMeteorites(prev => {
        const newMeteorite = generateMeteorite()
        return [...prev.slice(-4), newMeteorite] // 保持最多6个陨石
      })
    }, 3000)

    // 中心脉冲效果
    const pulseInterval = setInterval(() => {
      setCentralPulse(prev => !prev)
    }, 4000)

    return () => {
      clearInterval(interval)
      clearInterval(pulseInterval)
    }
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* 星河背景光晕 */}
      <motion.div
        className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-cyan-600/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-1/3 left-1/3 w-80 h-80 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />

      {/* 陨石效果 */}
      <AnimatePresence>
        {meteorites.map((meteorite) => (
          <motion.div
            key={meteorite.id}
            className="absolute"
            initial={{
              x: `${meteorite.x}%`,
              y: `${meteorite.y}%`,
              scale: 0,
              opacity: 0
            }}
            animate={{
              x: '50%',
              y: '50%',
              scale: [0, 1, 0.3],
              opacity: [0, 1, 0]
            }}
            exit={{
              scale: 0,
              opacity: 0
            }}
            transition={{
              duration: meteorite.duration,
              delay: meteorite.delay,
              ease: "easeIn"
            }}
          >
            {/* 陨石本体 */}
            <div className="relative">
              {/* 流星尾迹 */}
              <motion.div
                className="absolute top-1/2 left-1/2 transform -translate-x-full -translate-y-1/2 w-24 h-1 bg-gradient-to-l from-transparent via-yellow-400/60 to-white/80 blur-sm"
                animate={{
                  width: [15, 80, 120],
                  opacity: [0.8, 0.6, 0]
                }}
                transition={{
                  duration: meteorite.duration * 0.7,
                  ease: "easeOut"
                }}
              />

              {/* 流星核心 */}
              <motion.div
                className="relative rounded-full bg-gradient-to-br from-white via-yellow-200 to-orange-300 p-0.5 shadow-lg"
                style={{
                  width: `${meteorite.size}px`,
                  height: `${meteorite.size}px`
                }}
                animate={{
                  rotate: 360
                }}
                transition={{
                  duration: meteorite.duration,
                  ease: "linear"
                }}
              >
                <div className="w-full h-full rounded-full bg-gradient-to-br from-yellow-100 to-orange-200 flex items-center justify-center">
                  <Sparkles
                    className="text-orange-500"
                    style={{
                      width: `${meteorite.size * 0.5}px`,
                      height: `${meteorite.size * 0.5}px`
                    }}
                  />
                </div>
              </motion.div>

              {/* 流星光晕 */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-300/40 to-orange-400/30 blur-md"
                style={{
                  width: `${meteorite.size * 2}px`,
                  height: `${meteorite.size * 2}px`,
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)'
                }}
                animate={{
                  scale: [1, 2, 0.3],
                  opacity: [0.6, 0.9, 0]
                }}
                transition={{
                  duration: meteorite.duration,
                  ease: "easeOut"
                }}
              />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* 环绕星星效果 */}
      <div className="absolute inset-0">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={`star-${i}`}
            className="absolute top-1/2 left-1/2"
            style={{
              transformOrigin: '0 0'
            }}
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 60 + i * 5,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            <motion.div
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                x: 120 + i * 15,
                y: 0
              }}
              animate={{
                scale: [0.5, 1.5, 0.5],
                opacity: [0.3, 1, 0.3]
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.3
              }}
            >
              {/* 星星光芒 */}
              <div className="absolute inset-0 w-2 h-2 bg-white/30 rounded-full blur-sm" />
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* 远处背景星星 */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={`bg-star-${i}`}
            className="absolute w-0.5 h-0.5 bg-white/60 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
              scale: [0.8, 1.2, 0.8]
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>
    </div>
  )
}