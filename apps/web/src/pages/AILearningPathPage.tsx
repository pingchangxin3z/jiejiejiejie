import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Brain, Target, Clock, Book, Code, Palette, Database, Globe, Send, RotateCcw, Star, ChevronRight, Zap } from 'lucide-react'
import { MeteoriteEffect } from '../components/MeteoriteEffect'
import { MobiusStrip } from '../components/MobiusStrip'

interface LearningStep {
  id: string
  title: string
  description: string
  duration: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  prerequisites: string[]
  resources: Array<{
    type: 'article' | 'video' | 'course' | 'practice'
    title: string
    url: string
  }>
  icon: React.ElementType
}

interface LearningPath {
  id: string
  topic: string
  steps: LearningStep[]
  estimatedDuration: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
}

const skillIcons = {
  'Web开发': Code,
  '数据科学': Database,
  '设计': Palette,
  '人工智能': Brain,
  '移动开发': Globe,
  '其他': Book
}

export function AILearningPathPage() {
  const [selectedTopic, setSelectedTopic] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [learningPath, setLearningPath] = useState<LearningPath | null>(null)
  const [currentStep, setCurrentStep] = useState(0)

  const generateLearningPath = async (topic: string) => {
    setIsGenerating(true)

    // 模拟AI生成学习路径的过程
    await new Promise(resolve => setTimeout(resolve, 2000))

    // 模拟生成的学习路径
    const mockPaths: Record<string, LearningPath> = {
      'React开发': {
        id: 'react-path',
        topic: 'React开发',
        estimatedDuration: '8-12周',
        difficulty: 'intermediate',
        steps: [
          {
            id: 'step1',
            title: 'HTML/CSS/JavaScript 基础',
            description: '掌握前端开发的基础知识，包括HTML语义化标签、CSS布局和JavaScript编程基础。',
            duration: '2-3周',
            difficulty: 'beginner',
            prerequisites: [],
            icon: Code,
            resources: [
              { type: 'course', title: 'MDN Web Docs', url: '#' },
              { type: 'practice', title: 'JavaScript 30天练习', url: '#' }
            ]
          },
          {
            id: 'step2',
            title: 'ES6+ 现代JavaScript',
            description: '学习箭头函数、解构赋值、Promise、async/await等现代JavaScript特性。',
            duration: '1-2周',
            difficulty: 'intermediate',
            prerequisites: ['HTML/CSS/JavaScript 基础'],
            icon: Zap,
            resources: [
              { type: 'course', title: 'ES6完全指南', url: '#' },
              { type: 'practice', title: 'ES6实战项目', url: '#' }
            ]
          },
          {
            id: 'step3',
            title: 'React 基础概念',
            description: '理解组件、Props、State、生命周期等React核心概念。',
            duration: '2-3周',
            difficulty: 'intermediate',
            prerequisites: ['ES6+ 现代JavaScript'],
            icon: Brain,
            resources: [
              { type: 'course', title: 'React官方教程', url: '#' },
              { type: 'video', title: 'React入门视频', url: '#' }
            ]
          },
          {
            id: 'step4',
            title: 'React Hooks 深入',
            description: '掌握useState、useEffect、useContext等常用Hooks。',
            duration: '1-2周',
            difficulty: 'intermediate',
            prerequisites: ['React 基础概念'],
            icon: Sparkles,
            resources: [
              { type: 'article', title: 'Hooks完全指南', url: '#' },
              { type: 'practice', title: 'Hooks实战练习', url: '#' }
            ]
          },
          {
            id: 'step5',
            title: '状态管理 (Redux/Zustand)',
            description: '学习如何管理大型应用的状态，包括Redux和轻量级状态管理方案。',
            duration: '2-3周',
            difficulty: 'advanced',
            prerequisites: ['React Hooks 深入'],
            icon: Database,
            resources: [
              { type: 'course', title: 'Redux官方教程', url: '#' },
              { type: 'practice', title: '电商项目实战', url: '#' }
            ]
          },
          {
            id: 'step6',
            title: '项目实战与部署',
            description: '完成一个完整的React项目并学习部署到生产环境。',
            duration: '2-3周',
            difficulty: 'advanced',
            prerequisites: ['状态管理 (Redux/Zustand)'],
            icon: Target,
            resources: [
              { type: 'practice', title: '完整项目开发', url: '#' },
              { type: 'course', title: '部署最佳实践', url: '#' }
            ]
          }
        ]
      }
    }

    // 模拟AI选择最合适的路径
    const pathKey = Object.keys(mockPaths).find(key =>
      topic.toLowerCase().includes(key.toLowerCase()) ||
      key.toLowerCase().includes(topic.toLowerCase())
    )

    if (pathKey) {
      setLearningPath(mockPaths[pathKey])
    } else {
      // 如果没有匹配的，生成一个通用路径
      const genericPath: LearningPath = {
        id: 'generic-path',
        topic: topic,
        estimatedDuration: '4-8周',
        difficulty: 'beginner',
        steps: [
          {
            id: 'step1',
            title: `${topic} 基础概念`,
            description: `了解${topic}的基本概念、历史和应用场景。`,
            duration: '1-2周',
            difficulty: 'beginner',
            prerequisites: [],
            icon: Book,
            resources: [
              { type: 'article', title: '入门指南', url: '#' },
              { type: 'video', title: '基础视频教程', url: '#' }
            ]
          },
          {
            id: 'step2',
            title: `${topic} 核心技能`,
            description: `掌握${topic}的核心技能和工具使用。`,
            duration: '2-3周',
            difficulty: 'intermediate',
            prerequisites: [`${topic} 基础概念`],
            icon: Brain,
            resources: [
              { type: 'course', title: '进阶课程', url: '#' },
              { type: 'practice', title: '实践项目', url: '#' }
            ]
          },
          {
            id: 'step3',
            title: `${topic} 高级应用`,
            description: `学习${topic}的高级特性和最佳实践。`,
            duration: '1-3周',
            difficulty: 'advanced',
            prerequisites: [`${topic} 核心技能`],
            icon: Target,
            resources: [
              { type: 'course', title: '高级教程', url: '#' },
              { type: 'practice', title: '综合项目', url: '#' }
            ]
          }
        ]
      }
      setLearningPath(genericPath)
    }

    setIsGenerating(false)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedTopic.trim()) {
      generateLearningPath(selectedTopic.trim())
      setCurrentStep(0)
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'text-green-500'
      case 'intermediate': return 'text-yellow-500'
      case 'advanced': return 'text-red-500'
      default: return 'text-stellar-silver'
    }
  }

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'article': return Book
      case 'video': return Globe
      case 'course': return Brain
      case 'practice': return Code
      default: return Book
    }
  }

  return (
    <div className="min-h-screen px-4 py-8 relative">
      {/* 星空背景效果 */}
      <MeteoriteEffect />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* 页面标题 */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-nebula-purple to-pulse-cyan p-1 mb-6">
            <div className="w-full h-full rounded-full bg-cosmic-black flex items-center justify-center">
              <MobiusStrip size="md" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-cosmic font-bold text-transparent bg-clip-text bg-gradient-to-r from-nebula-purple to-pulse-cyan mb-4">
            AI知识学习规划
          </h1>
          <p className="text-xl text-stellar-silver/80 font-space">
            输入你想学习的技能，AI为你定制专属学习路径
          </p>
        </motion.div>

        {/* 输入区域 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <form onSubmit={handleSubmit} className="holographic p-8 rounded-3xl border border-nebula-purple/50">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  value={selectedTopic}
                  onChange={(e) => setSelectedTopic(e.target.value)}
                  placeholder="输入你想学习的技能（如：React开发、Python、UI设计等）"
                  className="w-full px-4 py-3 bg-cosmic-black/50 border border-nebula-purple/30 rounded-xl text-stellar-silver placeholder-stellar-silver/50 focus:outline-none focus:border-nebula-purple/50 transition-colors duration-200"
                />
              </div>
              <button
                type="submit"
                disabled={!selectedTopic.trim() || isGenerating}
                className="px-8 py-3 bg-gradient-to-r from-nebula-purple to-pulse-cyan text-cosmic-black font-semibold rounded-xl hover:shadow-lg hover:shadow-nebula-purple/50 transition-all duration-300 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating ? (
                  <>
                    <motion.div
                      className="w-5 h-5 border-2 border-cosmic-black border-t-transparent rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    AI规划中...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    AI智能规划
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>

        {/* 学习路径展示 */}
        <AnimatePresence>
          {learningPath && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              {/* 学习路径概览 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="holographic p-6 rounded-2xl border border-nebula-purple/30"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-stellar-silver mb-2">
                      {learningPath.topic} 学习路径
                    </h2>
                    <div className="flex items-center gap-6 text-sm">
                      <span className="flex items-center gap-2 text-stellar-silver/70">
                        <Clock className="w-4 h-4" />
                        预计 {learningPath.estimatedDuration}
                      </span>
                      <span className={`flex items-center gap-2 ${getDifficultyColor(learningPath.difficulty)}`}>
                        <Target className="w-4 h-4" />
                        {learningPath.difficulty === 'beginner' ? '初级' :
                         learningPath.difficulty === 'intermediate' ? '中级' : '高级'}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setLearningPath(null)}
                    className="p-2 rounded-lg text-stellar-silver/70 hover:text-stellar-silver hover:bg-stellar-silver/10 transition-all duration-200"
                  >
                    <RotateCcw className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>

              {/* 星河轨道学习步骤 */}
              <div className="relative">
                {/* 中心连线 */}
                <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-nebula-purple/50 via-pulse-cyan/50 to-nebula-purple/50 transform -translate-x-1/2" />

                {learningPath.steps.map((step, index) => {
                  const Icon = step.icon
                  const isCompleted = index < currentStep
                  const isCurrent = index === currentStep
                  const isLeft = index % 2 === 0

                  return (
                    <motion.div
                      key={step.id}
                      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.1 * index }}
                      className={`relative flex items-center mb-12 ${isLeft ? 'justify-start' : 'justify-end'}`}
                    >
                      <div className={`w-5/12 ${isLeft ? 'text-right pr-8' : 'text-left pl-8'}`}>
                        <motion.div
                          className={`holographic p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                            isCompleted ? 'border-green-500/50 bg-green-500/10' :
                            isCurrent ? 'border-pulse-cyan/50 bg-pulse-cyan/10' :
                            'border-nebula-purple/30 hover:border-nebula-purple/50'
                          }`}
                          whileHover={{ scale: 1.02 }}
                          onClick={() => setCurrentStep(index)}
                        >
                          <div className="flex items-center gap-3 mb-3">
                            <div className={`p-2 rounded-lg ${
                              isCompleted ? 'bg-green-500/20 text-green-500' :
                              isCurrent ? 'bg-pulse-cyan/20 text-pulse-cyan' :
                              'bg-nebula-purple/20 text-nebula-purple'
                            }`}>
                              <Icon className="w-5 h-5" />
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-semibold text-stellar-silver">
                                步骤 {index + 1}: {step.title}
                              </h3>
                              <div className="flex items-center gap-3 text-sm">
                                <span className={`flex items-center gap-1 ${getDifficultyColor(step.difficulty)}`}>
                                  <Target className="w-3 h-3" />
                                  {step.difficulty === 'beginner' ? '初级' :
                                   step.difficulty === 'intermediate' ? '中级' : '高级'}
                                </span>
                                <span className="flex items-center gap-1 text-stellar-silver/60">
                                  <Clock className="w-3 h-3" />
                                  {step.duration}
                                </span>
                              </div>
                            </div>
                          </div>

                          <p className="text-stellar-silver/70 mb-4 leading-relaxed">
                            {step.description}
                          </p>

                          {step.prerequisites.length > 0 && (
                            <div className="mb-4">
                              <p className="text-sm font-medium text-stellar-silver/80 mb-2">前置知识：</p>
                              <div className="flex flex-wrap gap-2">
                                {step.prerequisites.map((prereq, prereqIndex) => (
                                  <span key={prereqIndex} className="px-2 py-1 bg-stellar-silver/20 text-stellar-silver/80 text-xs rounded-full">
                                    {prereq}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          <div>
                            <p className="text-sm font-medium text-stellar-silver/80 mb-3">学习资源：</p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {step.resources.map((resource, resourceIndex) => {
                                const ResourceIcon = getResourceIcon(resource.type)
                                return (
                                  <a
                                    key={resourceIndex}
                                    href={resource.url}
                                    className="flex items-center gap-2 p-2 bg-cosmic-black/30 rounded-lg text-stellar-silver/70 hover:text-stellar-silver hover:bg-cosmic-black/50 transition-all duration-200"
                                  >
                                    <ResourceIcon className="w-4 h-4" />
                                    <span className="text-sm">{resource.title}</span>
                                    <ChevronRight className="w-3 h-3 ml-auto" />
                                  </a>
                                )
                              })}
                            </div>
                          </div>

                          {isCurrent && (
                            <div className="mt-4 pt-4 border-t border-nebula-purple/20">
                              <button className="w-full px-4 py-2 bg-gradient-to-r from-pulse-cyan to-nebula-purple text-cosmic-black font-medium rounded-lg hover:shadow-lg hover:shadow-pulse-cyan/50 transition-all duration-300">
                                开始学习
                              </button>
                            </div>
                          )}
                        </motion.div>
                      </div>

                      {/* 中心节点 */}
                      <motion.div
                        className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full z-10"
                        style={{ top: '50%', transform: 'translate(-50%, -50%)' }}
                        animate={{
                          scale: isCurrent ? [1, 1.2, 1] : 1,
                          opacity: isCurrent ? [1, 0.7, 1] : 1
                        }}
                        transition={{
                          duration: 2,
                          repeat: isCurrent ? Infinity : 0,
                          ease: "easeInOut"
                        }}
                      >
                        <div className={`w-full h-full rounded-full border-2 ${
                          isCompleted ? 'bg-green-500 border-green-500' :
                          isCurrent ? 'bg-pulse-cyan border-pulse-cyan' :
                          'bg-nebula-purple border-nebula-purple'
                        }`} />
                        {isCurrent && (
                          <div className="absolute inset-0 w-full h-full rounded-full bg-pulse-cyan opacity-30 animate-ping" />
                        )}
                      </motion.div>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}