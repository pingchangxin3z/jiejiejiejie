import { motion } from 'framer-motion'
import { Search, Star, Clock, Users } from 'lucide-react'

export function MarketplacePage() {
  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-7xl mx-auto">
        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-cosmic font-bold text-transparent bg-clip-text bg-gradient-to-r from-nebula-purple to-pulse-cyan mb-4">
            技能星图
          </h1>
          <p className="text-xl text-stellar-silver/70">
            探索技能交易宇宙，发现知识的无限可能
          </p>
        </motion.div>

        {/* 搜索栏 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-stellar-silver/50" />
            <input
              type="text"
              placeholder="搜索技能、领域或专家..."
              className="w-full pl-12 pr-4 py-4 bg-cosmic-black/50 border border-nebula-purple/30 rounded-full text-stellar-silver placeholder-stellar-silver/50 focus:outline-none focus:border-nebula-purple/60 focus:bg-cosmic-black/70 transition-all duration-300"
            />
          </div>
        </motion.div>

        {/* 技能分类 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {['编程开发', '设计创意', '商业营销', '语言学习'].map((category, index) => (
            <button
              key={category}
              className="holographic p-4 rounded-xl border border-nebula-purple/30 hover:border-nebula-purple/60 transition-all duration-300"
            >
              <div className="text-stellar-silver font-medium">{category}</div>
            </button>
          ))}
        </motion.div>

        {/* 技能卡片网格 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="holographic p-6 rounded-2xl border border-nebula-purple/30 hover:border-nebula-purple/60 transition-all duration-300 planet-hover cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-nebula-purple to-pulse-cyan p-0.5">
                    <div className="w-full h-full rounded-full bg-cosmic-black flex items-center justify-center">
                      <Users className="w-6 h-6 text-stellar-silver" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-stellar-silver">
                      React 高级开发
                    </h3>
                    <p className="text-sm text-stellar-silver/60">
                      前端框架专家
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm">4.9</span>
                </div>
              </div>

              <p className="text-stellar-silver/70 mb-4 text-sm leading-relaxed">
                深入学习 React Hooks、性能优化和架构设计，掌握现代前端开发最佳实践。
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-nebula-purple">
                  <Clock className="w-4 h-4" />
                  <span className="font-semibold">⏳ 2.5h</span>
                </div>
                <button className="px-4 py-2 bg-nebula-purple/20 text-nebula-purple rounded-full text-sm font-medium hover:bg-nebula-purple/30 transition-colors duration-300">
                  立即交换
                </button>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}