import { motion } from 'framer-motion'

interface MobiusStripProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  animated?: boolean
}

export function MobiusStrip({
  size = 'md',
  className = '',
  animated = true
}: MobiusStripProps) {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-16 h-16',
    xl: 'w-32 h-32'
  }

  const strokeWidth = {
    sm: 0.5,
    md: 1,
    lg: 2,
    xl: 3
  }

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <motion.svg
        viewBox="0 0 100 100"
        className="w-full h-full"
        animate={animated ? {
          rotate: [0, 360]
        } : {}}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        <defs>
          <linearGradient id="mobiusGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="1" />
            <stop offset="33%" stopColor="#06B6D4" stopOpacity="1" />
            <stop offset="66%" stopColor="#0EA5E9" stopOpacity="1" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="mobiusGradient2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#06B6D4" stopOpacity="1" />
            <stop offset="33%" stopColor="#0EA5E9" stopOpacity="1" />
            <stop offset="66%" stopColor="#8B5CF6" stopOpacity="1" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="techGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#06B6D4" stopOpacity="1" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.8" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <filter id="techGlow">
            <feGaussianBlur stdDeviation="6" result="techBlur"/>
            <feMerge>
              <feMergeNode in="techBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* 外层能量环 */}
        <motion.circle
          cx="50"
          cy="50"
          r="35"
          fill="none"
          stroke="url(#techGlow)"
          strokeWidth="0.5"
          opacity="0.3"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.circle
          cx="50"
          cy="50"
          r="28"
          fill="none"
          stroke="#8B5CF6"
          strokeWidth="0.3"
          opacity="0.2"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />

        {/* 莫比乌斯环的主路径 */}
        <motion.path
          d="M 30 50
               Q 20 20, 50 20
               T 70 50
               Q 80 80, 50 80
               T 30 50"
          fill="none"
          stroke="url(#mobiusGradient1)"
          strokeWidth={strokeWidth[size] + 0.5}
          strokeLinecap="round"
          filter="url(#techGlow)"
          opacity="0.9"
          animate={{
            pathLength: [0, 1]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* 莫比乌斯环的扭转部分 */}
        <motion.path
          d="M 70 50
               Q 80 80, 50 80
               T 30 50"
          fill="none"
          stroke="url(#mobiusGradient2)"
          strokeWidth={strokeWidth[size]}
          strokeLinecap="round"
          filter="url(#techGlow)"
          opacity="0.7"
          style={{
            transform: 'rotate(180deg)',
            transformOrigin: '50px 50px'
          }}
          animate={{
            pathLength: [0, 1]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
        />

        {/* 科技网格线 */}
        {[...Array(8)].map((_, i) => (
          <motion.line
            key={`grid-${i}`}
            x1="50"
            y1="50"
            x2="50"
            y2="15"
            stroke="#06B6D4"
            strokeWidth="0.3"
            opacity="0.3"
            animate={{
              opacity: [0.1, 0.6, 0.1],
              y2: [15, 85, 15]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5
            }}
            style={{
              transform: `rotate(${i * 45}deg)`,
              transformOrigin: '50px 50px'
            }}
          />
        ))}

        {/* 环绕的科技点 */}
        {[...Array(8)].map((_, i) => (
          <g key={`tech-point-${i}`}>
            <motion.circle
              cx="50"
              cy="50"
              r={size === 'sm' ? 0.8 : size === 'md' ? 1 : size === 'lg' ? 1.5 : 2.5}
              fill={i % 3 === 0 ? "#8B5CF6" : i % 3 === 1 ? "#06B6D4" : "#0EA5E9"}
              filter="url(#techGlow)"
              animate={{
                r: [size === 'sm' ? 0.8 : size === 'md' ? 1 : size === 'lg' ? 1.5 : 2.5,
                     size === 'sm' ? 1.5 : size === 'md' ? 2 : size === 'lg' ? 3 : 4,
                     size === 'sm' ? 0.8 : size === 'md' ? 1 : size === 'lg' ? 1.5 : 2.5],
                opacity: [0.4, 1, 0.4]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
                ease: "easeInOut"
              }}
              style={{
                transform: `rotate(${i * 45}deg) translateX(${size === 'sm' ? 18 : size === 'md' ? 22 : size === 'lg' ? 26 : 32}px)`
              }}
            />
            <motion.circle
              cx="50"
              cy="50"
              r={size === 'sm' ? 0.3 : size === 'md' ? 0.5 : size === 'lg' ? 0.8 : 1.2}
              fill="#ffffff"
              opacity="0.8"
              style={{
                transform: `rotate(${i * 45}deg) translateX(${size === 'sm' ? 18 : size === 'md' ? 22 : size === 'lg' ? 26 : 32}px)`
              }}
            />
          </g>
        ))}

        {/* 中心核心 */}
        <motion.circle
          cx="50"
          cy="50"
          r={size === 'sm' ? 3 : size === 'md' ? 4 : size === 'lg' ? 8 : 12}
          fill="none"
          stroke="url(#techGlow)"
          strokeWidth="0.5"
          filter="url(#techGlow)"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.6, 1, 0.6]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <motion.circle
          cx="50"
          cy="50"
          r={size === 'sm' ? 2 : size === 'md' ? 3 : size === 'lg' ? 6 : 10}
          fill="url(#mobiusGradient1)"
          filter="url(#techGlow)"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.8, 1, 0.8]
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* 数据流动效果 */}
        {[...Array(3)].map((_, i) => (
          <motion.circle
            key={`data-flow-${i}`}
            cx="50"
            cy="50"
            r={size === 'sm' ? 0.5 : size === 'md' ? 0.8 : size === 'lg' ? 1.2 : 2}
            fill="#06B6D4"
            opacity="0.6"
            animate={{
              transform: [
                `rotate(${i * 120}deg) translateX(${size === 'sm' ? 12 : size === 'md' ? 15 : size === 'lg' ? 20 : 25}px)`,
                `rotate(${i * 120 + 360}deg) translateX(${size === 'sm' ? 25 : size === 'md' ? 30 : size === 'lg' ? 35 : 40}px)`
              ],
              opacity: [0, 0.8, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 1.3,
              ease: "easeInOut"
            }}
            style={{
              transformOrigin: '50px 50px'
            }}
          />
        ))}
      </motion.svg>
    </div>
  )
}