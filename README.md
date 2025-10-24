# ChronoVerse (时元) - 技能交易元宇宙

> 进入你的时元，定义你的价值

ChronoVerse 是一个基于时间价值的技能交易元宇宙平台，用户可以通过贡献和交换技能来构建个人价值网络。

## 👥 团队

**小组名**: 桀桀桀桀

**团队成员**:
- 张圣言
- 张伟宁
- 李泷
- 张祖洲

## 🌟 核心特性

- **时间价值系统**: 将技能转化为可交易的时间积分
- **AI 智能评分**: 自动评估技能价值和市场潜力
- **沉浸式体验**: 深空科幻风格的用户界面
- **技能星图**: 可视化的技能交易网络
- **实时交易**: 支持即时技能交换和知识分享

## 🚀 技术栈

### 前端 (apps/web)
- **框架**: React 18 + TypeScript
- **构建工具**: Vite
- **路由**: React Router v6
- **状态管理**: Zustand
- **数据获取**: TanStack Query
- **样式**: Tailwind CSS + Framer Motion
- **UI**: 自定义组件库

### 后端 (apps/api)
- **运行时**: Node.js + TypeScript
- **框架**: Express.js
- **数据库**: PostgreSQL + Prisma ORM
- **缓存**: Redis
- **认证**: JWT + bcrypt
- **API**: RESTful API

### 共享包
- **@chronoverse/shared**: 共享类型和工具
- **@chronoverse/ui**: 可复用 UI 组件
- **@chronoverse/utils**: 通用工具函数

## 📁 项目结构

```
ChronoVerse01/
├── apps/                    # 应用程序
│   ├── web/                # 前端 Web 应用
│   └── api/                # 后端 API 服务
├── packages/               # 共享包
│   ├── shared/             # 共享类型和常量
│   ├── ui/                 # UI 组件库
│   └── utils/              # 工具函数
├── docs/                   # 项目文档
├── tools/                  # 开发工具
├── package.json            # 根配置
├── pnpm-workspace.yaml     # pnpm 工作空间
└── tsconfig.json          # TypeScript 配置
```

## 🛠️ 开发指南

### 环境要求

- Node.js >= 18.0.0
- pnpm >= 8.0.0
- PostgreSQL >= 14.0
- Redis >= 6.0

### 快速开始

1. **克隆项目**
   ```bash
   git clone <repository-url>
   cd ChronoVerse01
   ```

2. **安装依赖**
   ```bash
   pnpm install
   ```

3. **环境配置**
   ```bash
   # 复制环境变量文件
   cp apps/api/.env.example apps/api/.env

   # 编辑环境变量
   nano apps/api/.env
   ```

4. **数据库设置**
   ```bash
   # 进入 API 目录
   cd apps/api

   # 生成 Prisma 客户端
   pnpm prisma generate

   # 运行数据库迁移
   pnpm prisma migrate dev
   ```

5. **启动开发服务器**
   ```bash
   # 返回根目录
   cd ..

   # 启动所有服务
   pnpm dev
   ```

6. **访问应用**
   - 前端: http://localhost:5173
   - 后端 API: http://localhost:3001
   - API 文档: http://localhost:3001/api/health

### 开发命令

```bash
# 开发模式
pnpm dev              # 启动所有服务
pnpm dev:web          # 仅启动前端
pnpm dev:api          # 仅启动后端

# 构建
pnpm build            # 构建所有包
pnpm build:web        # 构建前端
pnpm build:api        # 构建后端

# 代码质量
pnpm lint             # 运行 ESLint
pnpm lint:fix         # 自动修复 ESLint 错误
pnpm type-check       # 类型检查
pnpm format           # 格式化代码

# 清理
pnpm clean            # 清理构建产物
```

## 🎨 设计系统

### 主题色彩

- **宇宙黑** (`#0a0a0f`): 主要背景色
- **星云紫** (`#6366f1`): 主要强调色
- **脉冲青** (`#06b6d4`): 次要强调色
- **亮银色** (`#e2e8f0`): 文本和边框

### 字体

- **Inter**: 主要 UI 字体
- **Orbitron**: 标题和装饰字体

### 动效

- **脉冲光晕**: 重要元素的呼吸效果
- **粒子流动**: 数据传输的视觉反馈
- **全息投影**: 卡片和面板的玻璃质感
- **星球悬浮**: 技能卡片的 3D 效果

## 📖 API 文档

### 认证接口

- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录
- `POST /api/auth/logout` - 用户登出
- `GET /api/auth/me` - 获取当前用户信息

### 技能接口

- `GET /api/skills` - 获取技能列表
- `POST /api/skills` - 创建技能
- `GET /api/skills/:id` - 获取技能详情
- `PUT /api/skills/:id` - 更新技能
- `DELETE /api/skills/:id` - 删除技能

### 交易接口

- `GET /api/marketplace` - 获取技能市场
- `POST /api/marketplace/trade` - 发起交易
- `GET /api/marketplace/trades` - 获取交易记录

## 🧪 测试

```bash
# 运行所有测试
pnpm test

# 运行单元测试
pnpm test:unit

# 运行集成测试
pnpm test:integration

# 生成测试覆盖率报告
pnpm test:coverage
```

## 📦 部署

### Docker 部署

```bash
# 构建镜像
docker-compose build

# 启动服务
docker-compose up -d
```

### 生产环境

1. 设置环境变量
2. 构建应用: `pnpm build`
3. 运行数据库迁移
4. 启动服务: `pnpm start`

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支: `git checkout -b feature/amazing-feature`
3. 提交更改: `git commit -m 'Add some amazing feature'`
4. 推送分支: `git push origin feature/amazing-feature`
5. 提交 Pull Request

## 🔮 路线图

- [ ] v0.1.0 - 基础 MVP
  - [x] 项目架构搭建
  - [x] 前后端基础框架
  - [ ] 用户认证系统
  - [ ] 技能发布和浏览
  - [ ] 基础交易功能

- [ ] v0.2.0 - 增强功能
  - [ ] AI 技能评分
  - [ ] 实时聊天系统
  - [ ] 高级搜索和筛选
  - [ ] 用户评价系统

- [ ] v0.3.0 - 沉浸式体验
  - [ ] 3D 技能星图
  - [ ] 动态粒子背景
  - [ ] 全息投影效果
  - [ ] 音效和动画

- [ ] v1.0.0 - 正式版本
  - [ ] 移动端适配
  - [ ] 高级 AI 功能
  - [ ] 社区功能
  - [ ] VIP 会员系统

---

**ChronoVerse** - 让每一分钟都创造价值 ⏳✨