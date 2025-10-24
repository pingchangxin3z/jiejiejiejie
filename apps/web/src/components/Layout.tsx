import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { Home, Store, User, Clock, Moon, Sun, Target, Brain } from 'lucide-react'
import { useState } from 'react'
import { MobiusStrip } from './MobiusStrip'

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation()
  const [isDark, setIsDark] = useState(true)

  const navigation = [
    { name: '首页', href: '/', icon: Home },
    { name: '交易星图', href: '/marketplace', icon: Store },
    { name: '需求中心', href: '/demand-center', icon: Target },
    { name: 'AI学习', href: '/ai-learning', icon: Brain },
    { name: '关于平台', href: '/about', icon: Clock },
    { name: '个人档案', href: '/profile', icon: User },
  ]

  const toggleTheme = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle('dark', !isDark)
    localStorage.setItem('chronoverse-theme', !isDark ? 'dark' : 'light')
  }

  return (
    <div className="min-h-screen relative">
      {/* 导航栏 */}
      <nav className="sticky top-0 z-50 holographic border-b border-nebula-purple/30 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="rounded-full bg-gradient-to-br from-nebula-purple to-pulse-cyan p-0.5">
                <div className="rounded-full bg-cosmic-black flex items-center justify-center">
                  <MobiusStrip size="sm" animated={false} />
                </div>
              </div>
              <span className="text-lg font-cosmic font-bold text-transparent bg-clip-text bg-gradient-to-r from-nebula-purple to-pulse-cyan">
                ChronoVerse
              </span>
            </Link>

            {/* 导航菜单 */}
            <div className="hidden md:flex items-center gap-8">
              {navigation.map((item) => {
                const Icon = item.icon
                const isActive = location.pathname === item.href
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                      isActive
                        ? 'text-nebula-purple bg-nebula-purple/10'
                        : 'text-stellar-silver/70 hover:text-stellar-silver hover:bg-stellar-silver/10'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </div>

            {/* 右侧操作区 */}
            <div className="flex items-center gap-4">
              {/* 主题切换 */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg text-stellar-silver/70 hover:text-stellar-silver hover:bg-stellar-silver/10 transition-all duration-300"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* 用户头像 */}
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-nebula-purple to-pulse-cyan p-0.5">
                <div className="w-full h-full rounded-full bg-cosmic-black flex items-center justify-center">
                  <User className="w-4 h-4 text-stellar-silver" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* 主内容区 */}
      <main className="relative">
        {children}
      </main>

      {/* 移动端底部导航 */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 holographic border-t border-nebula-purple/30 backdrop-blur-lg z-50">
        <div className="flex items-center justify-around h-16">
          {navigation.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.href
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all duration-300 ${
                  isActive
                    ? 'text-nebula-purple'
                    : 'text-stellar-silver/70'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs">{item.name}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}