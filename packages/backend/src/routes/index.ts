import { Router } from 'express'
import userRoutes from './users.js'

const router = Router()

// 用户相关路由
router.use('/users', userRoutes)

// API 信息
router.get('/', (req, res) => {
  res.json({
    message: 'Mobile App API',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  })
})

export default router