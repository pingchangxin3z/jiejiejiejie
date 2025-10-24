import { motion } from 'framer-motion'
import { User, Clock, Star, Settings, Award } from 'lucide-react'

export function ProfilePage() {
  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* 个人信息卡片 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="holographic p-8 rounded-3xl border border-nebula-purple/30 mb-8"
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-nebula-purple to-pulse-cyan p-1">
              <div className="w-full h-full rounded-full bg-cosmic-black flex items-center justify-center">
                <User className="w-12 h-12 text-stellar-silver" />
              </div>
            </div>
            <div className="text-center md:text-left flex-1">
              <h1 className="text-3xl font-cosmic font-bold text-stellar-silver mb-2">
                时元探索者
              </h1>
              <p className="text-stellar-silver/70 mb-4">
                ID: CV202410240001
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <div className="flex items-center gap-2 text-nebula-purple">
                  <Clock className="w-5 h-5" />
                  <span className="font-semibold">⏳ 126.5h</span>
                </div>
                <div className="flex items-center gap-2 text-yellow-500">
                  <Star className="w-5 h-5 fill-current" />
                  <span className="font-semibold">4.8</span>
                </div>
                <div className="flex items-center gap-2 text-pulse-cyan">
                  <Award className="w-5 h-5" />
                  <span className="font-semibold">Lv.12</span>
                </div>
              </div>
            </div>
            <button className="p-3 rounded-full border border-stellar-silver/30 text-stellar-silver hover:bg-stellar-silver/10 transition-all duration-300">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* 统计数据 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid md:grid-cols-4 gap-6 mb-8"
        >
          <div className="holographic p-6 rounded-2xl border border-nebula-purple/30 text-center">
            <div className="text-2xl font-bold text-nebula-purple mb-2">12</div>
            <div className="text-sm text-stellar-silver/70">发布技能</div>
          </div>
          <div className="holographic p-6 rounded-2xl border border-pulse-cyan/30 text-center">
            <div className="text-2xl font-bold text-pulse-cyan mb-2">28</div>
            <div className="text-sm text-stellar-silver/70">完成交易</div>
          </div>
          <div className="holographic p-6 rounded-2xl border border-nebula-purple/30 text-center">
            <div className="text-2xl font-bold text-nebula-purple mb-2">156</div>
            <div className="text-sm text-stellar-silver/70">获得积分</div>
          </div>
          <div className="holographic p-6 rounded-2xl border border-pulse-cyan/30 text-center">
            <div className="text-2xl font-bold text-pulse-cyan mb-2">4.9</div>
            <div className="text-sm text-stellar-silver/70">平均评分</div>
          </div>
        </motion.div>

        {/* 我的技能 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="holographic p-6 rounded-2xl border border-nebula-purple/30"
        >
          <h2 className="text-xl font-semibold text-stellar-silver mb-4">我的技能</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {['React 全栈开发', 'UI/UX 设计', '产品管理'].map((skill, index) => (
              <div
                key={skill}
                className="flex items-center justify-between p-4 bg-cosmic-black/30 rounded-xl border border-stellar-silver/20"
              >
                <div>
                  <h3 className="font-medium text-stellar-silver">{skill}</h3>
                  <p className="text-sm text-stellar-silver/60">⏳ {2 + index * 0.5}h/次</p>
                </div>
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm">4.{8 - index}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}