# 🚀 ChronoVerse 快速启动指南

## ⚡ 5分钟快速启动

### 1. 环境准备
```bash
# 确保 Node.js 和 pnpm 已安装
node --version  # >= 18.0.0
pnpm --version # >= 8.0.0
```

### 2. 安装依赖
```bash
# 在项目根目录执行
pnpm install
```

### 3. 启动开发服务器
```bash
# 启动前端和后端服务
pnpm dev
```

### 4. 访问应用
- 🌐 前端应用: http://localhost:5173
- 🔧 后端API: http://localhost:3001
- ❤️ 健康检查: http://localhost:3001/api/health

## 📦 项目架构概览

```
ChronoVerse01/
├── 🎨 apps/web/          # React 前端应用 (Vite + TypeScript)
├── ⚙️ apps/api/           # Express 后端服务 (Node.js + TypeScript)
├── 📦 packages/shared/    # 共享类型和工具
├── 🎯 packages/ui/        # 可复用 UI 组件
├── 🔧 packages/utils/     # 通用工具函数
├── 📚 docs/              # 项目文档
└── 🛠️ tools/             # 开发工具和脚本
```

## 🎯 开发工作流

### 常用命令
```bash
pnpm dev              # 启动所有服务
pnpm build            # 构建所有包
pnpm lint             # 代码检查
pnpm format           # 代码格式化
pnpm type-check       # TypeScript 类型检查
```

### 技能交易核心功能
- ✅ 用户注册/登录
- 🎯 技能发布和管理
- 💫 AI 智能评分系统
- 🌌 技能星图可视化
- ⏱️ 时间积分交易
- 💬 实时技能交换

## 🎨 设计主题

- **视觉风格**: 深空科幻，元宇宙美学
- **主色调**: 宇宙黑 + 星云紫 + 脉冲青
- **特效**: 全息投影、粒子流动、星球悬浮
- **字体**: Inter (UI) + Orbitron (装饰)

## 🔧 技术栈亮点

- **Monorepo**: pnpm workspace 管理多包
- **TypeScript**: 全栈类型安全
- **React 18**: 现代前端框架
- **Express**: 高性能后端服务
- **Tailwind CSS**: 原子化样式系统
- **Framer Motion**: 流畅动画效果

## 📝 下一步开发

1. 完善用户认证系统
2. 实现技能发布功能
3. 开发 AI 评分算法
4. 构建技能星图可视化
5. 添加实时交易系统

---

**开始你的时元之旅！** 🌟✨