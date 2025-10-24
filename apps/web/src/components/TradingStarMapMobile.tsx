import { useState } from 'react'
import { motion } from 'framer-motion'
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
  Clock,
  Star
} from 'lucide-react'

interface SkillNode {
  id: string
  name: string
  category: string
  value: number
  rating: number
  provider: string
  icon: React.ReactNode
  description: string
}

const categories = [
  { name: '编程开发', icon: <Code className="w-5 h-5" />, color: 'text-blue-400', bgColor: 'bg-blue-400/20' },
  { name: '设计创意', icon: <Palette className="w-5 h-5" />, color: 'text-purple-400', bgColor: 'bg-purple-400/20' },
  { name: '商业营销', icon: <TrendingUp className="w-5 h-5" />, color: 'text-green-400', bgColor: 'bg-green-400/20' },
  { name: '语言学习', icon: <Languages className="w-5 h-5" />, color: 'text-yellow-400', bgColor: 'bg-yellow-400/20' },
]

const skills: SkillNode[] = [
  {
    id: '1',
    name: 'React 高级开发',
    category: '编程开发',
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
    value: 2.0,
    rating: 4.6,
    provider: '外教老师',
    icon: <Languages className="w-6 h-6" />,
    description: '快速提升英语口语表达能力'
  },
]

export function TradingStarMapMobile({ selectedCategory, onSkillSelect }: {
  selectedCategory?: string
  onSkillSelect: (skill: SkillNode) => void
}) {
  const [activeTab, setActiveTab] = useState(0)

  const filteredSkills = selectedCategory
    ? skills.filter(skill => skill.category === selectedCategory)
    : skills

  return (
    <div className="space-y-6">
      {/* 分类标签 */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((category, index) => (
          <button
            key={category.name}
            onClick={() => setActiveTab(index)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all duration-300 ${
              activeTab === index
                ? 'bg-nebula-purple/20 text-nebula-purple border border-nebula-purple/50'
                : 'bg-cosmic-black/50 text-stellar-silver/70 border border-stellar-silver/20'
            }`}
          >
            <div className={category.color}>
              {category.icon}
            </div>
            <span className="text-sm font-medium">{category.name}</span>
          </button>
        ))}
      </div>

      {/* 技能卡片网格 */}
      <div className="grid grid-cols-1 gap-4">
        {filteredSkills.map((skill) => (
          <motion.div
            key={skill.id}
            className="holographic p-4 rounded-xl border border-nebula-purple/30 cursor-pointer"
            onClick={() => onSkillSelect(skill)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-nebula-purple to-pulse-cyan p-0.5 flex-shrink-0">
                <div className="w-full h-full rounded-full bg-cosmic-black flex items-center justify-center">
                  <div className={categories.find(c => c.name === skill.category)?.color || 'text-nebula-purple'}>
                    {skill.icon}
                  </div>
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-stellar-silver text-sm mb-1">
                      {skill.name}
                    </h3>
                    <p className="text-xs text-stellar-silver/70">
                      {skill.provider}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-500 flex-shrink-0">
                    <Star className="w-3 h-3 fill-current" />
                    <span className="text-xs">{skill.rating}</span>
                  </div>
                </div>

                <p className="text-xs text-stellar-silver/60 mb-3 leading-relaxed line-clamp-2">
                  {skill.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-nebula-purple">
                    <Clock className="w-3 h-3" />
                    <span className="text-xs font-semibold">⏳ {skill.value}h</span>
                  </div>
                  <button className="px-3 py-1 bg-nebula-purple/20 text-nebula-purple rounded-full text-xs font-medium hover:bg-nebula-purple/30 transition-colors">
                    立即交换
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 底部提示 */}
      <div className="text-center py-4">
        <p className="text-xs text-stellar-silver/50">
          💡 点击技能卡片开始交易
        </p>
      </div>
    </div>
  )
}