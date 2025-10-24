import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { TradingStarMapMobile } from './TradingStarMapMobile'
import {
  Code,
  Palette,
  TrendingUp,
  Languages,
  Music,
  Camera,
  BookOpen,
  Dumbbell,
  Heart,
  Briefcase,
  Users,
  Clock,
  Star
} from 'lucide-react'

interface SkillNode {
  id: string
  name: string
  category: string
  x: number
  y: number
  level: number
  value: number
  rating: number
  provider: string
  icon: React.ReactNode
  description: string
}

interface Category {
  name: string
  icon: React.ReactNode
  color: string
  bgColor: string
}

const categories: Category[] = [
  { name: '编程开发', icon: <Code className="w-5 h-5" />, color: 'text-blue-400', bgColor: 'bg-blue-400/20' },
  { name: '设计创意', icon: <Palette className="w-5 h-5" />, color: 'text-purple-400', bgColor: 'bg-purple-400/20' },
  { name: '商业营销', icon: <TrendingUp className="w-5 h-5" />, color: 'text-green-400', bgColor: 'bg-green-400/20' },
  { name: '语言学习', icon: <Languages className="w-5 h-5" />, color: 'text-yellow-400', bgColor: 'bg-yellow-400/20' },
  { name: '音乐艺术', icon: <Music className="w-5 h-5" />, color: 'text-pink-400', bgColor: 'bg-pink-400/20' },
  { name: '摄影影像', icon: <Camera className="w-5 h-5" />, color: 'text-indigo-400', bgColor: 'bg-indigo-400/20' },
  { name: '知识教育', icon: <BookOpen className="w-5 h-5" />, color: 'text-cyan-400', bgColor: 'bg-cyan-400/20' },
  { name: '运动健身', icon: <Dumbbell className="w-5 h-5" />, color: 'text-red-400', bgColor: 'bg-red-400/20' },
  { name: '健康生活', icon: <Heart className="w-5 h-5" />, color: 'text-emerald-400', bgColor: 'bg-emerald-400/20' },
  { name: '职场技能', icon: <Briefcase className="w-5 h-5" />, color: 'text-orange-400', bgColor: 'bg-orange-400/20' },
]

const generateSkillNodes = (category?: string): SkillNode[] => {
  const skills: SkillNode[] = [
    {
      id: '1',
      name: 'React 高级开发',
      category: '编程开发',
      x: 200,
      y: 150,
      level: 5,
      value: 3.5,
      rating: 4.9,
      provider: '前端架构师',
      icon: <Code className="w-6 h-6" />,
      description: '深入学习 React Hooks、性能优化和架构设计'
    },
    {
      id: '2',
      name: 'UI/UX 设计实战',
      category: '设计创意',
      x: 400,
      y: 200,
      level: 4,
      value: 2.8,
      rating: 4.7,
      provider: '设计总监',
      icon: <Palette className="w-6 h-6" />,
      description: '从零到一掌握用户界面和体验设计'
    },
    {
      id: '3',
      name: '商业数据分析',
      category: '商业营销',
      x: 600,
      y: 100,
      level: 6,
      value: 4.2,
      rating: 4.8,
      provider: '数据科学家',
      icon: <TrendingUp className="w-6 h-6" />,
      description: '用数据驱动商业决策和增长'
    },
    {
      id: '4',
      name: '英语口语突破',
      category: '语言学习',
      x: 300,
      y: 300,
      level: 3,
      value: 2.0,
      rating: 4.6,
      provider: '外教老师',
      icon: <Languages className="w-6 h-6" />,
      description: '快速提升英语口语表达能力'
    },
    {
      id: '5',
      name: '钢琴演奏技巧',
      category: '音乐艺术',
      x: 500,
      y: 350,
      level: 7,
      value: 5.0,
      rating: 5.0,
      provider: '钢琴家',
      icon: <Music className="w-6 h-6" />,
      description: '专业钢琴演奏技巧与音乐理论'
    },
    {
      id: '6',
      name: '摄影后期处理',
      category: '摄影影像',
      x: 150,
      y: 250,
      level: 4,
      value: 2.5,
      rating: 4.5,
      provider: '摄影师',
      icon: <Camera className="w-6 h-6" />,
      description: '专业摄影后期技术与艺术表现'
    },
  ]

  return category ? skills.filter(skill => skill.category === category) : skills
}

export function TradingStarMap({ selectedCategory, onSkillSelect }: {
  selectedCategory?: string
  onSkillSelect: (skill: SkillNode) => void
}) {
  const [nodes, setNodes] = useState<SkillNode[]>(generateSkillNodes(selectedCategory))
  const [scale, setScale] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [hoveredNode, setHoveredNode] = useState<string | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setNodes(generateSkillNodes(selectedCategory))
  }, [selectedCategory])

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    const delta = e.deltaY > 0 ? 0.9 : 1.1
    setScale(prevScale => Math.max(0.5, Math.min(3, prevScale * delta)))
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target === containerRef.current) {
      setIsDragging(true)
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y })
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      })
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  // 检测移动端
  const isMobile = window.innerWidth < 768

  // 移动端使用简化版本
  if (isMobile) {
    return (
      <div className="w-full h-full min-h-[600px] rounded-2xl border border-nebula-purple/30 bg-cosmic-black/50 p-4">
        <TradingStarMapMobile
          selectedCategory={selectedCategory}
          onSkillSelect={onSkillSelect}
        />
      </div>
    )
  }

  return (
    <div className="relative w-full h-full min-h-[600px] overflow-hidden rounded-2xl border border-nebula-purple/30 bg-cosmic-black/50 hidden md:block">
      {/* 星空背景 */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: Math.random() * 0.8 + 0.2
            }}
          />
        ))}
      </div>

      {/* 星图容器 */}
      <div
        ref={containerRef}
        className="relative w-full h-full cursor-move"
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
            transition: isDragging ? 'none' : 'transform 0.3s ease-out'
          }}
        >
          {/* 连接线 */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ width: '800px', height: '500px' }}>
            {nodes.map((node, i) => (
              nodes.slice(i + 1).map(otherNode => {
                const distance = Math.sqrt(
                  Math.pow(node.x - otherNode.x, 2) +
                  Math.pow(node.y - otherNode.y, 2)
                )
                if (distance < 200) {
                  return (
                    <line
                      key={`${node.id}-${otherNode.id}`}
                      x1={node.x}
                      y1={node.y}
                      x2={otherNode.x}
                      y2={otherNode.y}
                      stroke="url(#gradient)"
                      strokeWidth="1"
                      strokeOpacity={0.3}
                      strokeDasharray="5,5"
                    />
                  )
                }
                return null
              })
            ))}
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
          </svg>

          {/* 技能节点 */}
          {nodes.map((node) => (
            <motion.div
              key={node.id}
              className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 ${hoveredNode === node.id ? 'z-20' : 'z-10'}`}
              style={{
                left: node.x,
                top: node.y,
              }}
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
              onClick={() => onSkillSelect(node)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* 节点光晕 */}
              <div className="absolute inset-0 w-16 h-16 rounded-full bg-gradient-to-r from-nebula-purple/30 to-pulse-cyan/30 blur-md animate-pulse-slow" />

              {/* 节点主体 */}
              <div className={`relative w-16 h-16 rounded-full ${categories.find(c => c.name === node.category)?.bgColor || 'bg-nebula-purple/20'} border-2 ${categories.find(c => c.name === node.category)?.color.replace('text-', 'border-') || 'border-nebula-purple'} flex items-center justify-center backdrop-blur-sm`}>
                <div className={categories.find(c => c.name === node.category)?.color || 'text-nebula-purple'}>
                  {node.icon}
                </div>
              </div>

              {/* 节点信息悬浮框 */}
              {hoveredNode === node.id && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-4 w-64 holographic p-4 rounded-xl border border-nebula-purple/30 z-30"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`p-2 rounded-lg ${categories.find(c => c.name === node.category)?.bgColor || 'bg-nebula-purple/20'}`}>
                      <div className={categories.find(c => c.name === node.category)?.color || 'text-nebula-purple'}>
                        {node.icon}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-stellar-silver text-sm">{node.name}</h3>
                      <p className="text-xs text-stellar-silver/70">{node.provider}</p>
                    </div>
                  </div>

                  <p className="text-xs text-stellar-silver/70 mb-3 leading-relaxed">
                    {node.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 text-nebula-purple">
                        <Clock className="w-3 h-3" />
                        <span className="text-xs font-semibold">⏳ {node.value}h</span>
                      </div>
                      <div className="flex items-center gap-1 text-yellow-500">
                        <Star className="w-3 h-3 fill-current" />
                        <span className="text-xs">{node.rating}</span>
                      </div>
                    </div>
                    <button className="px-3 py-1 bg-nebula-purple/20 text-nebula-purple rounded-full text-xs font-medium hover:bg-nebula-purple/30 transition-colors">
                      查看详情
                    </button>
                  </div>

                  {/* 箭头 */}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-2">
                    <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-nebula-purple/30"></div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* 控制提示 */}
      <div className="absolute bottom-4 left-4 holographic px-3 py-2 rounded-lg border border-nebula-purple/30">
        <div className="text-xs text-stellar-silver/70 space-y-1">
          <div>🖱️ 拖拽移动 | 滚轮缩放</div>
          <div>点击节点查看详情</div>
        </div>
      </div>

      {/* 缩放控制 */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-2">
        <button
          onClick={() => setScale(prevScale => Math.min(3, prevScale * 1.2))}
          className="w-10 h-10 rounded-full holographic border border-nebula-purple/30 flex items-center justify-center text-stellar-silver hover:bg-nebula-purple/20 transition-colors"
        >
          +
        </button>
        <button
          onClick={() => setScale(prevScale => Math.max(0.5, prevScale * 0.8))}
          className="w-10 h-10 rounded-full holographic border border-nebula-purple/30 flex items-center justify-center text-stellar-silver hover:bg-nebula-purple/20 transition-colors"
        >
          −
        </button>
        <button
          onClick={() => { setScale(1); setPosition({ x: 0, y: 0 }) }}
          className="w-10 h-10 rounded-full holographic border border-nebula-purple/30 flex items-center justify-center text-stellar-silver hover:bg-nebula-purple/20 transition-colors text-xs"
        >
          ⟲
        </button>
      </div>
    </div>
  )
}