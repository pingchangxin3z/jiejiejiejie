import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Star, Clock, Users, Code, Palette, TrendingUp, Languages, Music, Camera, BookOpen, Dumbbell, Heart, Briefcase, Filter, X } from 'lucide-react'
import { TradingStarMap } from '../components/TradingStarMap'
import { TradingDialog } from '../components/TradingDialog'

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

const categories = [
  { name: '全部', icon: <Star className="w-5 h-5" />, color: 'text-nebula-purple' },
  { name: '编程开发', icon: <Code className="w-5 h-5" />, color: 'text-blue-400' },
  { name: '设计创意', icon: <Palette className="w-5 h-5" />, color: 'text-purple-400' },
  { name: '商业营销', icon: <TrendingUp className="w-5 h-5" />, color: 'text-green-400' },
  { name: '语言学习', icon: <Languages className="w-5 h-5" />, color: 'text-yellow-400' },
  { name: '音乐艺术', icon: <Music className="w-5 h-5" />, color: 'text-pink-400' },
  { name: '摄影影像', icon: <Camera className="w-5 h-5" />, color: 'text-indigo-400' },
  { name: '知识教育', icon: <BookOpen className="w-5 h-5" />, color: 'text-cyan-400' },
  { name: '运动健身', icon: <Dumbbell className="w-5 h-5" />, color: 'text-red-400' },
  { name: '健康生活', icon: <Heart className="w-5 h-5" />, color: 'text-emerald-400' },
  { name: '职场技能', icon: <Briefcase className="w-5 h-5" />, color: 'text-orange-400' },
]

export function MarketplacePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('全部')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSkill, setSelectedSkill] = useState<SkillNode | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  const handleSkillSelect = (skill: SkillNode) => {
    setSelectedSkill(skill)
    setIsDialogOpen(true)
  }

  const filteredCategories = selectedCategory === '全部'
    ? categories.slice(1)
    : categories.filter(cat => cat.name === selectedCategory)

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* 移动端分类栏 */}
      <div className="md:hidden">
        <div className="bg-cosmic-black/50 border-b border-nebula-purple/30 backdrop-blur-lg p-4">
          <div className="flex gap-2 overflow-x-auto">
            {categories.slice(0, 6).map((category) => (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg whitespace-nowrap transition-all duration-300 flex-shrink-0 ${
                  selectedCategory === category.name
                    ? 'bg-nebula-purple/20 text-nebula-purple border border-nebula-purple/50'
                    : 'bg-cosmic-black/50 text-stellar-silver/70 border border-stellar-silver/20'
                }`}
              >
                <div className={category.color}>
                  {category.icon}
                </div>
                <span className="text-xs font-medium">{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 桌面端左侧分类栏 */}
      <aside className="hidden md:block w-64 bg-cosmic-black/50 border-r border-nebula-purple/30 backdrop-blur-lg">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-stellar-silver mb-6 flex items-center gap-2">
            <Filter className="w-5 h-5" />
            服务分类
          </h2>

          <div className="space-y-1">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  selectedCategory === category.name
                    ? 'bg-nebula-purple/20 text-nebula-purple border border-nebula-purple/50'
                    : 'text-stellar-silver/70 hover:text-stellar-silver hover:bg-stellar-silver/10'
                }`}
              >
                <div className={category.color}>
                  {category.icon}
                </div>
                <span className="text-sm font-medium">{category.name}</span>
              </button>
            ))}
          </div>

          {/* 筛选选项 */}
          <div className="mt-8">
            <h3 className="text-sm font-semibold text-stellar-silver mb-4">筛选条件</h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-stellar-silver/70 block mb-2">时间价值</label>
                <select className="w-full px-3 py-2 bg-cosmic-black/50 border border-nebula-purple/30 rounded-lg text-stellar-silver text-sm focus:outline-none focus:border-nebula-purple/60">
                  <option>全部</option>
                  <option>⏳ 1-2小时</option>
                  <option>⏳ 2-5小时</option>
                  <option>⏳ 5+小时</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-stellar-silver/70 block mb-2">评分</label>
                <select className="w-full px-3 py-2 bg-cosmic-black/50 border border-nebula-purple/30 rounded-lg text-stellar-silver text-sm focus:outline-none focus:border-nebula-purple/60">
                  <option>全部</option>
                  <option>4.5+ ⭐</option>
                  <option>4.8+ ⭐</option>
                  <option>5.0 ⭐</option>
                </select>
              </div>

              <button className="w-full py-2 bg-nebula-purple/20 text-nebula-purple rounded-lg text-sm font-medium hover:bg-nebula-purple/30 transition-colors border border-nebula-purple/50">
                应用筛选
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* 主内容区 */}
      <main className="flex-1 flex flex-col">
        {/* 顶部搜索栏 */}
        <header className="bg-cosmic-black/50 border-b border-nebula-purple/30 backdrop-blur-lg">
          <div className="px-6 py-4">
            <div className="flex items-center gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-stellar-silver/50" />
                <input
                  type="text"
                  placeholder="搜索技能、服务提供者或关键词..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-cosmic-black/50 border border-nebula-purple/30 rounded-full text-stellar-silver placeholder-stellar-silver/50 focus:outline-none focus:border-nebula-purple/60 focus:bg-cosmic-black/70 transition-all duration-300"
                />
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="p-3 rounded-full border border-stellar-silver/30 text-stellar-silver/70 hover:text-stellar-silver hover:bg-stellar-silver/10 transition-all duration-300"
                >
                  <Filter className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* 快速统计 */}
            <div className="flex items-center gap-6 mt-4 text-sm">
              <div className="flex items-center gap-2 text-stellar-silver/70">
                <Users className="w-4 h-4" />
                <span>1,234 个技能</span>
              </div>
              <div className="flex items-center gap-2 text-stellar-silver/70">
                <Clock className="w-4 h-4" />
                <span>5,678 次交易</span>
              </div>
              <div className="flex items-center gap-2 text-stellar-silver/70">
                <Star className="w-4 h-4" />
                <span>4.8 平均评分</span>
              </div>
            </div>
          </div>
        </header>

        {/* 交易星图区域 */}
        <div className="flex-1 p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="h-full"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-cosmic font-bold text-transparent bg-clip-text bg-gradient-to-r from-nebula-purple to-pulse-cyan">
                  交易星图
                </h1>
                <p className="text-stellar-silver/70 mt-1">
                  {selectedCategory === '全部'
                    ? '探索所有技能交易节点，发现知识的无限可能'
                    : `浏览 ${selectedCategory} 领域的专业技能`
                  }
                </p>
              </div>

              {selectedCategory !== '全部' && (
                <button
                  onClick={() => setSelectedCategory('全部')}
                  className="flex items-center gap-2 px-4 py-2 bg-stellar-silver/10 text-stellar-silver rounded-lg hover:bg-stellar-silver/20 transition-colors"
                >
                  <X className="w-4 h-4" />
                  清除筛选
                </button>
              )}
            </div>

            {/* 交易星图组件 */}
            <TradingStarMap
              selectedCategory={selectedCategory === '全部' ? undefined : selectedCategory}
              onSkillSelect={handleSkillSelect}
            />
          </motion.div>
        </div>
      </main>

      {/* 交易对话框 */}
      <TradingDialog
        skill={selectedSkill}
        isOpen={isDialogOpen}
        onClose={() => {
          setIsDialogOpen(false)
          setSelectedSkill(null)
        }}
      />
    </div>
  )
}