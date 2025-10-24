import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Send, X, Sparkles, Target, Clock, Users, TrendingUp, Star } from 'lucide-react'
import { MeteoriteEffect } from '../components/MeteoriteEffect'
import { MobiusStrip } from '../components/MobiusStrip'

interface Demand {
  id: string
  title: string
  description: string
  category: string
  timestamp: Date
  votes: number
  author: string
}

export function DemandCenterPage() {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '技术学习'
  })
  const [demands, setDemands] = useState<Demand[]>([
    {
      id: '1',
      title: '想学习 React 开发',
      description: '希望有经验的朋友可以指导我学习 React 框架，从基础到项目实战',
      category: '技术学习',
      timestamp: new Date('2024-01-15'),
      votes: 12,
      author: '小王'
    },
    {
      id: '2',
      title: '寻找 UI 设计搭档',
      description: '正在开发一个教育类应用，需要一位 UI 设计师合作，可以用技能互换',
      category: '设计合作',
      timestamp: new Date('2024-01-14'),
      votes: 8,
      author: '设计师小李'
    }
  ])

  const categories = ['技术学习', '设计合作', '产品交流', '创业合伙', '技能互换', '其他']

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newDemand: Demand = {
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      category: formData.category,
      timestamp: new Date(),
      votes: 0,
      author: '我'
    }
    setDemands([newDemand, ...demands])
    setFormData({ title: '', description: '', category: '技术学习' })
    setShowForm(false)
  }

  return (
    <div className="min-h-screen px-4 py-8 relative">
      {/* 陨石效果背景 */}
      <MeteoriteEffect />

      {/* 背景装饰 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-40 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-nebula-purple/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-40 left-20 w-64 h-64 bg-pulse-cyan/10 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-nebula-purple to-pulse-cyan p-1 mb-6">
            <div className="w-full h-full rounded-full bg-cosmic-black flex items-center justify-center">
              <MobiusStrip size="md" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-cosmic font-bold text-transparent bg-clip-text bg-gradient-to-r from-nebula-purple to-pulse-cyan mb-4">
            需求中心
          </h1>
          <p className="text-xl text-stellar-silver/80 font-space">
            发布你的学习需求，连接志同道合的伙伴
          </p>
        </motion.div>

        {/* 统计卡片 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-4 gap-4 mb-8"
        >
          <div className="holographic p-4 rounded-xl border border-nebula-purple/30">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-nebula-purple/20">
                <Users className="w-5 h-5 text-nebula-purple" />
              </div>
              <div>
                <p className="text-sm text-stellar-silver/70">活跃用户</p>
                <p className="text-xl font-bold text-stellar-silver">1,234</p>
              </div>
            </div>
          </div>

          <div className="holographic p-4 rounded-xl border border-pulse-cyan/30">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-pulse-cyan/20">
                <Sparkles className="w-5 h-5 text-pulse-cyan" />
              </div>
              <div>
                <p className="text-sm text-stellar-silver/70">总需求</p>
                <p className="text-xl font-bold text-stellar-silver">856</p>
              </div>
            </div>
          </div>

          <div className="holographic p-4 rounded-xl border border-green-500/30">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-500/20">
                <TrendingUp className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-stellar-silver/70">已匹配</p>
                <p className="text-xl font-bold text-stellar-silver">642</p>
              </div>
            </div>
          </div>

          <div className="holographic p-4 rounded-xl border border-yellow-500/30">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-yellow-500/20">
                <Star className="w-5 h-5 text-yellow-500" />
              </div>
              <div>
                <p className="text-sm text-stellar-silver/70">成功率</p>
                <p className="text-xl font-bold text-stellar-silver">75%</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 发布需求按钮 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex justify-center mb-8"
        >
          <button
            onClick={() => setShowForm(true)}
            className="group relative px-8 py-4 bg-gradient-to-r from-nebula-purple to-pulse-cyan text-cosmic-black font-semibold rounded-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-nebula-purple/50"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-pulse-cyan to-nebula-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative flex items-center gap-2">
              <Plus className="w-5 h-5" />
              <span>发布需求</span>
              <Sparkles className="w-4 h-4 animate-pulse" />
            </div>
          </button>
        </motion.div>

        {/* 需求列表 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="space-y-6"
        >
          {demands.map((demand) => (
            <motion.div
              key={demand.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="holographic p-6 rounded-2xl border border-nebula-purple/30 hover:border-nebula-purple/50 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-nebula-purple/20 text-nebula-purple text-sm rounded-full">
                      {demand.category}
                    </span>
                    <span className="text-stellar-silver/60 text-sm">
                      {demand.author} · {demand.timestamp.toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-stellar-silver mb-2">
                    {demand.title}
                  </h3>
                  <p className="text-stellar-silver/70 leading-relaxed">
                    {demand.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between mt-4 pt-4 border-t border-nebula-purple/20">
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-stellar-silver/10 text-stellar-silver hover:bg-stellar-silver/20 transition-colors duration-200">
                  <Star className="w-4 h-4" />
                  <span>{demand.votes}</span>
                </button>
                <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-nebula-purple/20 to-pulse-cyan/20 text-stellar-silver hover:from-nebula-purple/30 hover:to-pulse-cyan/30 transition-all duration-200">
                  联系作者
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* 发布需求表单弹窗 */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-cosmic-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowForm(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="holographic p-8 rounded-3xl border border-nebula-purple/50 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-nebula-purple/20 to-pulse-cyan/20">
                    <Target className="w-6 h-6 text-stellar-silver" />
                  </div>
                  <h2 className="text-2xl font-bold text-stellar-silver">发布新需求</h2>
                </div>
                <button
                  onClick={() => setShowForm(false)}
                  className="p-2 rounded-lg text-stellar-silver/70 hover:text-stellar-silver hover:bg-stellar-silver/10 transition-all duration-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* 需求标题 */}
                <div>
                  <label className="block text-sm font-medium text-stellar-silver mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-nebula-purple" />
                    需求标题
                    <span className="text-stellar-silver/50 text-xs">（必填）</span>
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={50}
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-3 bg-cosmic-black/50 border border-nebula-purple/30 rounded-xl text-stellar-silver placeholder-stellar-silver/50 focus:outline-none focus:border-nebula-purple/50 transition-colors duration-200"
                    placeholder="例如：想学习 React 前端开发"
                  />
                  <div className="text-right text-xs text-stellar-silver/50 mt-1">
                    {formData.title.length}/50
                  </div>
                </div>

                {/* 需求类别 */}
                <div>
                  <label className="block text-sm font-medium text-stellar-silver mb-3 flex items-center gap-2">
                    <Star className="w-4 h-4 text-pulse-cyan" />
                    需求类别
                    <span className="text-stellar-silver/50 text-xs">（选择最适合的类别）</span>
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {categories.map((category) => (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setFormData({ ...formData, category })}
                        className={`px-4 py-3 rounded-xl border transition-all duration-200 font-medium text-sm ${
                          formData.category === category
                            ? 'border-nebula-purple bg-nebula-purple/20 text-nebula-purple'
                            : 'border-stellar-silver/30 text-stellar-silver/70 hover:border-stellar-silver/50 hover:bg-stellar-silver/10'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 预期时间 */}
                <div>
                  <label className="block text-sm font-medium text-stellar-silver mb-3 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-yellow-500" />
                    预期学习时间
                  </label>
                  <select
                    className="w-full px-4 py-3 bg-cosmic-black/50 border border-nebula-purple/30 rounded-xl text-stellar-silver focus:outline-none focus:border-nebula-purple/50 transition-colors duration-200"
                  >
                    <option value="" className="bg-cosmic-black">请选择预期时间</option>
                    <option value="1week" className="bg-cosmic-black">1周内</option>
                    <option value="2weeks" className="bg-cosmic-black">2周内</option>
                    <option value="1month" className="bg-cosmic-black">1个月内</option>
                    <option value="3months" className="bg-cosmic-black">3个月内</option>
                    <option value="flexible" className="bg-cosmic-black">时间灵活</option>
                  </select>
                </div>

                {/* 详细描述 */}
                <div>
                  <label className="block text-sm font-medium text-stellar-silver mb-3 flex items-center gap-2">
                    <Users className="w-4 h-4 text-green-500" />
                    详细描述
                    <span className="text-stellar-silver/50 text-xs">（必填，让其他人更好地了解如何帮助你）</span>
                  </label>
                  <textarea
                    required
                    maxLength={500}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={6}
                    className="w-full px-4 py-3 bg-cosmic-black/50 border border-nebula-purple/30 rounded-xl text-stellar-silver placeholder-stellar-silver/50 focus:outline-none focus:border-nebula-purple/50 transition-colors duration-200 resize-none"
                    placeholder="请详细描述：&#10;1. 你想学习什么技能&#10;2. 你的基础情况&#10;3. 希望获得什么样的帮助&#10;4. 可以提供的回报（如果有的话）"
                  />
                  <div className="text-right text-xs text-stellar-silver/50 mt-1">
                    {formData.description.length}/500
                  </div>
                </div>

                {/* 联系方式偏好 */}
                <div>
                  <label className="block text-sm font-medium text-stellar-silver mb-3 flex items-center gap-2">
                    <Send className="w-4 h-4 text-blue-500" />
                    联系方式偏好
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {['在线聊天', '视频通话', '邮件沟通', '线下见面'].map((method) => (
                      <label key={method} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          className="rounded border-nebula-purple/30 bg-cosmic-black/50 text-nebula-purple focus:ring-nebula-purple/50"
                        />
                        <span className="text-sm text-stellar-silver/70">{method}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* 提交按钮 */}
                <div className="flex gap-4 pt-6 border-t border-nebula-purple/20">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 px-6 py-4 border border-stellar-silver/30 text-stellar-silver font-medium rounded-xl hover:bg-stellar-silver/10 transition-all duration-200"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-4 bg-gradient-to-r from-nebula-purple to-pulse-cyan text-cosmic-black font-semibold rounded-xl hover:shadow-lg hover:shadow-nebula-purple/50 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    发布需求
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}