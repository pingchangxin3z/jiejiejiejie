import { Routes, Route } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HomePage } from './pages/HomePage'
import { MarketplacePage } from './pages/MarketplacePage'
import { ProfilePage } from './pages/ProfilePage'
import { DemandCenterPage } from './pages/DemandCenterPage'
import { AILearningPathPage } from './pages/AILearningPathPage'
import { AboutPage } from './pages/AboutPage'
import { Layout } from './components/Layout'
import { CosmicBackground } from './components/CosmicBackground'

function App() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* 宇宙背景 */}
      <CosmicBackground />

      {/* 主应用内容 */}
      <div className="relative z-10">
        <Layout>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="min-h-screen"
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/marketplace" element={<MarketplacePage />} />
              <Route path="/demand-center" element={<DemandCenterPage />} />
              <Route path="/ai-learning" element={<AILearningPathPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Routes>
          </motion.div>
        </Layout>
      </div>
    </div>
  )
}

export default App