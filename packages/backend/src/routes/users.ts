import { Router, Request, Response } from 'express'

const router = Router()

// 获取用户信息
router.get('/profile', (req: Request, res: Response) => {
  // 模拟用户数据
  const user = {
    id: 1,
    name: '测试用户',
    email: 'test@example.com',
    avatar: 'https://via.placeholder.com/100'
  }

  res.json({
    success: true,
    data: user
  })
})

// 更新用户信息
router.put('/profile', (req: Request, res: Response) => {
  const { name, email } = req.body

  // 这里应该有数据库更新逻辑
  // 目前返回模拟数据
  const updatedUser = {
    id: 1,
    name: name || '测试用户',
    email: email || 'test@example.com',
    avatar: 'https://via.placeholder.com/100',
    updatedAt: new Date().toISOString()
  }

  res.json({
    success: true,
    data: updatedUser,
    message: '用户信息更新成功'
  })
})

export default router