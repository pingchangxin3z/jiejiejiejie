import { motion } from 'framer-motion'
import { Sparkles, Target, Users, Globe, Brain, Rocket, Shield, Zap, Star, TrendingUp, BookOpen, Code, Palette, Database } from 'lucide-react'
import { MobiusStrip } from '../components/MobiusStrip'
import { MeteoriteEffect } from '../components/MeteoriteEffect'

export function AboutPage() {
  return (
    <div className="min-h-screen px-4 py-8 relative">
      {/* 星空背景效果 */}
      <MeteoriteEffect />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-nebula-purple to-pulse-cyan p-1 mb-6">
            <div className="w-full h-full rounded-full bg-cosmic-black flex items-center justify-center">
              <MobiusStrip size="md" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-cosmic font-bold text-transparent bg-clip-text bg-gradient-to-r from-nebula-purple to-pulse-cyan mb-4">
            ChronoVerse 时元
          </h1>
          <p className="text-xl text-stellar-silver/80 font-space">
            探索时间价值，定义知识边界
          </p>
        </motion.div>

        {/* 平台简介 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <div className="holographic p-8 rounded-3xl border border-nebula-purple/30">
            <h2 className="text-2xl font-bold text-stellar-silver mb-6 flex items-center gap-3">
              <Globe className="w-6 h-6 text-nebula-purple" />
              平台简介
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-stellar-silver mb-3 flex items-center gap-2">
                    <Target className="w-5 h-5 text-pulse-cyan" />
                    核心理念
                  </h3>
                  <p className="text-stellar-silver/70 leading-relaxed">
                    ChronoVerse是一个基于时间价值的技能交换和学习平台。我们相信每个人的时间和技能都是宝贵的资源，通过智能匹配和AI规划，帮助用户在技能学习的星图中找到属于自己的轨道。
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-stellar-silver mb-3 flex items-center gap-2">
                    <Users className="w-5 h-5 text-nebula-purple" />
                    社区价值
                  </h3>
                  <p className="text-stellar-silver/70 leading-relaxed">
                    构建开放、互助的学习社区。通过技能交易、知识分享和协作学习，让每个人都能成为老师和学生的双重角色，共同进步。
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-stellar-silver mb-3 flex items-center gap-2">
                    <Brain className="w-5 h-5 text-pulse-cyan" />
                    技术创新
                  </h3>
                  <ul className="text-stellar-silver/70 space-y-2">
                    <li className="flex items-start gap-2">
                      <Star className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                      <span>AI智能学习路径规划</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Star className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                      <span>技能价值评估系统</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Star className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                      <span>实时智能匹配算法</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Star className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                      <span>学习进度可视化</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-stellar-silver mb-3 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-nebula-purple" />
                    特色功能
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-2 p-3 bg-cosmic-black/30 rounded-lg">
                      <Code className="w-4 h-4 text-pulse-cyan" />
                      <span className="text-sm text-stellar-silver/80">技能交易</span>
                    </div>
                    <div className="flex items-center gap-2 p-3 bg-cosmic-black/30 rounded-lg">
                      <BookOpen className="w-4 h-4 text-nebula-purple" />
                      <span className="text-sm text-stellar-silver/80">AI规划</span>
                    </div>
                    <div className="flex items-center gap-2 p-3 bg-cosmic-black/30 rounded-lg">
                      <Palette className="w-4 h-4 text-pulse-cyan" />
                      <span className="text-sm text-stellar-silver/80">需求中心</span>
                    </div>
                    <div className="flex items-center gap-2 p-3 bg-cosmic-black/30 rounded-lg">
                      <Database className="w-4 h-4 text-nebula-purple" />
                      <span className="text-sm text-stellar-silver/80">数据追踪</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 未来规划 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-16"
        >
          <div className="holographic p-8 rounded-3xl border border-pulse-cyan/30">
            <h2 className="text-2xl font-bold text-stellar-silver mb-8 flex items-center gap-3">
              <Rocket className="w-6 h-6 text-pulse-cyan" />
              未来规划
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="p-6 bg-cosmic-black/30 rounded-2xl border border-nebula-purple/20"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-nebula-purple/20">
                    <Shield className="w-5 h-5 text-nebula-purple" />
                  </div>
                  <h3 className="text-lg font-semibold text-stellar-silver">安全增强</h3>
                </div>
                <ul className="text-stellar-silver/70 space-y-2">
                  <li>• 去中心化身份验证</li>
                  <li>• 技能认证系统</li>
                  <li>• 交易安全保障</li>
                  <li>• 隐私保护技术</li>
                </ul>
                <div className="mt-4 pt-4 border-t border-nebula-purple/20">
                  <div className="flex items-center gap-2 text-sm text-nebula-purple">
                    <TrendingUp className="w-4 h-4" />
                    <span>Q2 2024 完成</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="p-6 bg-cosmic-black/30 rounded-2xl border border-pulse-cyan/20"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-pulse-cyan/20">
                    <Brain className="w-5 h-5 text-pulse-cyan" />
                  </div>
                  <h3 className="text-lg font-semibold text-stellar-silver">AI升级</h3>
                </div>
                <ul className="text-stellar-silver/70 space-y-2">
                  <li>• 个性化学习助手</li>
                  <li>• 智能技能评估</li>
                  <li>• 自适应学习路径</li>
                  <li>• 实时学习分析</li>
                </ul>
                <div className="mt-4 pt-4 border-t border-pulse-cyan/20">
                  <div className="flex items-center gap-2 text-sm text-pulse-cyan">
                    <TrendingUp className="w-4 h-4" />
                    <span>Q3 2024 完成</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.0 }}
                className="p-6 bg-cosmic-black/30 rounded-2xl border border-green-500/20"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-green-500/20">
                    <Globe className="w-5 h-5 text-green-500" />
                  </div>
                  <h3 className="text-lg font-semibold text-stellar-silver">全球扩展</h3>
                </div>
                <ul className="text-stellar-silver/70 space-y-2">
                  <li>• 多语言支持</li>
                  <li>• 本地化服务</li>
                  <li>• 国际社区建设</li>
                  <li>• 跨境技能交易</li>
                </ul>
                <div className="mt-4 pt-4 border-t border-green-500/20">
                  <div className="flex items-center gap-2 text-sm text-green-500">
                    <TrendingUp className="w-4 h-4" />
                    <span>Q4 2024 完成</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* 发展路线图 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-16"
        >
          <div className="holographic p-8 rounded-3xl border border-nebula-purple/30">
            <h2 className="text-2xl font-bold text-stellar-silver mb-8 flex items-center gap-3">
              <Star className="w-6 h-6 text-yellow-500" />
              发展路线图
            </h2>

            <div className="space-y-6">
              {[
                { phase: '启动阶段', time: '2024 Q1', status: 'completed', items: ['平台上线', '基础功能', '初始用户'] },
                { phase: '成长阶段', time: '2024 Q2', status: 'completed', items: ['AI规划', '需求中心', '社区扩展'] },
                { phase: '优化阶段', time: '2024 Q3', status: 'in-progress', items: ['性能优化', '移动端', '安全升级'] },
                { phase: '扩展阶段', time: '2024 Q4', status: 'upcoming', items: ['国际化', '企业版', '生态建设'] }
              ].map((phase, index) => (
                <motion.div
                  key={phase.phase}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-cosmic-black/20 rounded-xl"
                >
                  <div className="flex-shrink-0">
                    <div className={`w-4 h-4 rounded-full ${
                      phase.status === 'completed' ? 'bg-green-500' :
                      phase.status === 'in-progress' ? 'bg-yellow-500 animate-pulse' :
                      'bg-stellar-silver/50'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-stellar-silver">{phase.phase}</h3>
                      <span className="text-sm text-stellar-silver/60">{phase.time}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {phase.items.map((item, itemIndex) => (
                        <div
                          key={itemIndex}
                          className={`text-sm px-2 py-1 rounded ${
                            phase.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                            phase.status === 'in-progress' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-stellar-silver/20 text-stellar-silver/60'
                          }`}
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 联系我们 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center"
        >
          <div className="holographic p-8 rounded-3xl border border-pulse-cyan/30 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-stellar-silver mb-6">加入ChronoVerse</h2>
            <p className="text-stellar-silver/70 mb-8">
              欢迎加入我们的学习社区，一起探索知识的无限可能
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-6 py-3 bg-gradient-to-r from-nebula-purple to-pulse-cyan text-cosmic-black font-semibold rounded-xl hover:shadow-lg hover:shadow-nebula-purple/50 transition-all duration-300 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                立即开始
              </button>
              <button className="px-6 py-3 border border-stellar-silver/30 text-stellar-silver font-medium rounded-xl hover:bg-stellar-silver/10 transition-all duration-300">
                了解更多
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}