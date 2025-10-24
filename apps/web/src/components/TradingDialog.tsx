import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Clock, MessageCircle, Monitor, Timer, Send, Star } from 'lucide-react'

interface SkillNode {
  id: string
  name: string
  category: string
  value: number
  rating: number
  provider: string
  description: string
}

interface TradingDialogProps {
  skill: SkillNode | null
  isOpen: boolean
  onClose: () => void
}

export function TradingDialog({ skill, isOpen, onClose }: TradingDialogProps) {
  const [message, setMessage] = useState('')
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [isSharing, setIsSharing] = useState(false)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isTimerRunning && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(prev => prev - 1)
      }, 1000)
    } else if (timeRemaining === 0) {
      setIsTimerRunning(false)
    }
    return () => clearInterval(interval)
  }, [isTimerRunning, timeRemaining])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const startSession = () => {
    const totalSeconds = Math.floor(skill!.value * 3600) // 转换为秒数
    setTimeRemaining(totalSeconds)
    setIsTimerRunning(true)
  }

  const pauseSession = () => {
    setIsTimerRunning(false)
  }

  const startSharing = () => {
    setIsSharing(true)
    // 这里可以集成屏幕分享 API
    if (navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) {
      navigator.mediaDevices.getDisplayMedia({ video: true })
        .then(stream => {
          // 处理屏幕分享流
          stream.getVideoTracks()[0].addEventListener('ended', () => {
            setIsSharing(false)
          })
        })
        .catch(err => {
          console.error('屏幕分享失败:', err)
          setIsSharing(false)
        })
    }
  }

  const stopSharing = () => {
    setIsSharing(false)
    // 停止屏幕分享的逻辑
  }

  const sendMessage = () => {
    if (message.trim()) {
      // 发送消息的逻辑
      console.log('发送消息:', message)
      setMessage('')
    }
  }

  if (!skill) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-cosmic-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-4xl holographic rounded-3xl border border-nebula-purple/30 overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            {/* 头部 */}
            <div className="flex items-center justify-between p-6 border-b border-nebula-purple/30">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-nebula-purple to-pulse-cyan p-0.5">
                  <div className="w-full h-full rounded-full bg-cosmic-black flex items-center justify-center">
                    <Monitor className="w-6 h-6 text-stellar-silver" />
                  </div>
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-stellar-silver">{skill.name}</h2>
                  <p className="text-sm text-stellar-silver/70">与 {skill.provider} 的交易会话</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full text-stellar-silver/70 hover:text-stellar-silver hover:bg-stellar-silver/10 transition-all duration-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
              {/* 左侧 - 主要内容区 */}
              <div className="lg:col-span-2 space-y-6">
                {/* 屏幕分享区域 */}
                <div className="relative aspect-video bg-cosmic-black/50 rounded-2xl border border-nebula-purple/30 overflow-hidden">
                  {isSharing ? (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <Monitor className="w-16 h-16 text-nebula-purple mx-auto mb-4" />
                        <p className="text-stellar-silver">屏幕分享中...</p>
                        <button
                          onClick={stopSharing}
                          className="mt-4 px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm hover:bg-red-500/30 transition-colors"
                        >
                          停止分享
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <Monitor className="w-16 h-16 text-stellar-silver/30 mx-auto mb-4" />
                        <p className="text-stellar-silver/70">准备开始交易</p>
                        <button
                          onClick={startSharing}
                          className="mt-4 px-6 py-3 bg-nebula-purple/20 text-nebula-purple rounded-full text-sm font-medium hover:bg-nebula-purple/30 transition-colors border border-nebula-purple/50"
                        >
                          开始屏幕分享
                        </button>
                      </div>
                    </div>
                  )}

                  {/* 计时器覆盖层 */}
                  {isTimerRunning && (
                    <div className="absolute top-4 right-4 holographic px-4 py-2 rounded-lg border border-nebula-purple/30">
                      <div className="flex items-center gap-2 text-nebula-purple">
                        <Timer className="w-4 h-4" />
                        <span className="font-mono font-semibold">{formatTime(timeRemaining)}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* 聊天区域 */}
                <div className="bg-cosmic-black/30 rounded-2xl border border-nebula-purple/30 p-4">
                  <div className="flex items-center gap-2 mb-4 text-stellar-silver">
                    <MessageCircle className="w-5 h-5" />
                    <span className="font-medium">实时交流</span>
                  </div>

                  {/* 消息列表 */}
                  <div className="h-48 overflow-y-auto mb-4 space-y-3">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-nebula-purple/20 flex items-center justify-center">
                        <span className="text-xs text-nebula-purple">讲</span>
                      </div>
                      <div className="flex-1">
                        <div className="text-xs text-stellar-silver/70 mb-1">讲师 · 刚刚</div>
                        <div className="holographic px-3 py-2 rounded-lg border border-nebula-purple/20">
                          <p className="text-sm text-stellar-silver">你好！准备好开始学习了吗？</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 消息输入 */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="输入消息..."
                      className="flex-1 px-4 py-2 bg-cosmic-black/50 border border-nebula-purple/30 rounded-full text-stellar-silver placeholder-stellar-silver/50 focus:outline-none focus:border-nebula-purple/60 transition-colors"
                      onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    />
                    <button
                      onClick={sendMessage}
                      className="p-2 bg-nebula-purple/20 text-nebula-purple rounded-full hover:bg-nebula-purple/30 transition-colors border border-nebula-purple/50"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* 右侧 - 控制面板 */}
              <div className="space-y-6">
                {/* 技能信息 */}
                <div className="holographic p-4 rounded-2xl border border-nebula-purple/30">
                  <h3 className="font-semibold text-stellar-silver mb-3">技能信息</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-stellar-silver/70">技能名称</span>
                      <span className="text-stellar-silver">{skill.name}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-stellar-silver/70">服务提供者</span>
                      <span className="text-stellar-silver">{skill.provider}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-stellar-silver/70">时间价值</span>
                      <span className="text-nebula-purple font-semibold">⏳ {skill.value}h</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-stellar-silver/70">评分</span>
                      <div className="flex items-center gap-1 text-yellow-500">
                        <Star className="w-3 h-3 fill-current" />
                        <span className="text-stellar-silver">{skill.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 交易控制 */}
                <div className="holographic p-4 rounded-2xl border border-nebula-purple/30">
                  <h3 className="font-semibold text-stellar-silver mb-3">交易控制</h3>
                  <div className="space-y-3">
                    {!isTimerRunning ? (
                      <button
                        onClick={startSession}
                        className="w-full py-3 bg-gradient-to-r from-nebula-purple to-pulse-cyan text-cosmic-black font-semibold rounded-full hover:shadow-lg hover:shadow-nebula-purple/50 transition-all duration-300"
                      >
                        开始交易
                      </button>
                    ) : (
                      <button
                        onClick={pauseSession}
                        className="w-full py-3 bg-red-500/20 text-red-400 font-semibold rounded-full hover:bg-red-500/30 transition-colors border border-red-500/50"
                      >
                        暂停交易
                      </button>
                    )}

                    <div className="text-center">
                      <div className="text-2xl font-mono font-bold text-nebula-purple">
                        {formatTime(timeRemaining)}
                      </div>
                      <div className="text-xs text-stellar-silver/70">
                        剩余时间
                      </div>
                    </div>
                  </div>
                </div>

                {/* 快捷操作 */}
                <div className="holographic p-4 rounded-2xl border border-nebula-purple/30">
                  <h3 className="font-semibold text-stellar-silver mb-3">快捷操作</h3>
                  <div className="space-y-2">
                    <button className="w-full py-2 px-3 bg-cosmic-black/50 border border-stellar-silver/20 rounded-lg text-stellar-silver text-sm hover:bg-stellar-silver/10 transition-colors text-left">
                      📝 记录笔记
                    </button>
                    <button className="w-full py-2 px-3 bg-cosmic-black/50 border border-stellar-silver/20 rounded-lg text-stellar-silver text-sm hover:bg-stellar-silver/10 transition-colors text-left">
                      🎥 录制会话
                    </button>
                    <button className="w-full py-2 px-3 bg-cosmic-black/50 border border-stellar-silver/20 rounded-lg text-stellar-silver text-sm hover:bg-stellar-silver/10 transition-colors text-left">
                      🚨 举报问题
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}