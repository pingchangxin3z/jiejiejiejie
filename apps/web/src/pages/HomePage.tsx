import { motion } from 'framer-motion'
import { Star, Clock, Users, Zap } from 'lucide-react'
import { MobiusStrip } from '../components/MobiusStrip'
import { useNavigate } from 'react-router-dom'

export function HomePage() {
  const navigate = useNavigate()

  const handleStartExplore = () => {
    navigate('/ai-learning')
  }

  const handleLearnMore = () => {
    navigate('/about')
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 relative">
      {/* 背景装饰 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-nebula-purple/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-pulse-cyan/20 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      {/* 主要内容 */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Logo 和标题 */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-nebula-purple to-pulse-cyan p-1 mb-6">
            <div className="w-full h-full rounded-full bg-cosmic-black flex items-center justify-center">
              <MobiusStrip size="lg" />
            </div>
          </div>
          <h1 className="text-6xl md:text-8xl font-cosmic font-bold text-transparent bg-clip-text bg-gradient-to-r from-nebula-purple to-pulse-cyan mb-4">
            ChronoVerse
          </h1>
          <p className="text-2xl md:text-3xl text-stellar-silver/80 font-space mb-2">
            时 元
          </p>
          <p className="text-xl text-stellar-silver/60 font-space">
            进入你的时元，定义你的价值
          </p>
        </motion.div>

        {/* 特性卡片 */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-6 mb-12"
        >
          <div className="holographic p-6 rounded-2xl border border-nebula-purple/30">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-nebula-purple/20 mb-4">
              <Clock className="w-6 h-6 text-nebula-purple" />
            </div>
            <h3 className="text-xl font-semibold text-stellar-silver mb-2">
              时间价值
            </h3>
            <p className="text-stellar-silver/70">
              将技能转化为时间积分，让每一分钟都创造价值
            </p>
          </div>

          <div className="holographic p-6 rounded-2xl border border-pulse-cyan/30">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-pulse-cyan/20 mb-4">
              <Zap className="w-6 h-6 text-pulse-cyan" />
            </div>
            <h3 className="text-xl font-semibold text-stellar-silver mb-2">
              AI 智能评分
            </h3>
            <p className="text-stellar-silver/70">
              智能评估技能价值，精准匹配交易机会
            </p>
          </div>

          <div className="holographic p-6 rounded-2xl border border-nebula-purple/30">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-nebula-purple/20 mb-4">
              <Users className="w-6 h-6 text-nebula-purple" />
            </div>
            <h3 className="text-xl font-semibold text-stellar-silver mb-2">
              技能星图
            </h3>
            <p className="text-stellar-silver/70">
              探索技能交易宇宙，发现无限可能
            </p>
          </div>
        </motion.div>

        {/* 行动按钮 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={handleStartExplore}
            className="px-8 py-4 bg-gradient-to-r from-nebula-purple to-pulse-cyan text-cosmic-black font-semibold rounded-full hover:shadow-lg hover:shadow-nebula-purple/50 transition-all duration-300 planet-hover"
          >
            开始探索
          </button>
          <button
            onClick={handleLearnMore}
            className="px-8 py-4 border border-stellar-silver/30 text-stellar-silver font-semibold rounded-full hover:bg-stellar-silver/10 transition-all duration-300"
          >
            了解更多
          </button>
        </motion.div>
      </div>

      {/* 底部装饰 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="flex items-center gap-2 text-stellar-silver/60">
          <Star className="w-4 h-4" />
          <span className="text-sm">2024 ChronoVerse</span>
          <Star className="w-4 h-4" />
        </div>
      </motion.div>
    </div>
  )
}