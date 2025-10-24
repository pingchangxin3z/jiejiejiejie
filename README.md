# 移动端 Web 应用

基于 pnpm workspace 的 monorepo 项目，包含前端和后端服务。

## 技术栈

### 前端
- **React 18** - 用户界面库
- **TypeScript** - 类型安全的 JavaScript
- **Antd Mobile** - 移动端 UI 组件库
- **MobX** - 状态管理
- **React Router** - 路由管理
- **Vite** - 构建工具和开发服务器

### 后端
- **Node.js** - JavaScript 运行时
- **Express** - Web 应用框架
- **TypeScript** - 类型安全的 JavaScript
- **ESLint** - 代码质量检查
- **tsx** - TypeScript 执行器

### 开发工具
- **pnpm** - 包管理器
- **ESLint** - 代码检查
- **TypeScript** - 类型检查

## 项目结构

```
mobile-web-app/
├── packages/
│   ├── frontend/           # React 前端应用
│   │   ├── src/
│   │   │   ├── components/  # 可复用组件
│   │   │   ├── pages/      # 页面组件
│   │   │   ├── stores/     # MobX 状态管理
│   │   │   ├── services/   # API 服务
│   │   │   ├── utils/      # 工具函数
│   │   │   ├── types/      # TypeScript 类型定义
│   │   │   └── styles/     # 样式文件
│   │   ├── package.json
│   │   ├── vite.config.ts
│   │   └── tsconfig.json
│   └── backend/            # Express 后端应用
│       ├── src/
│       │   ├── routes/     # API 路由
│       │   ├── controllers/ # 控制器
│       │   ├── middleware/ # 中间件
│       │   ├── utils/      # 工具函数
│       │   └── types/      # TypeScript 类型定义
│       ├── package.json
│       └── tsconfig.json
├── package.json            # 根 package.json
├── pnpm-workspace.yaml     # pnpm workspace 配置
└── README.md               # 项目说明
```

## 快速开始

### 环境要求

- Node.js >= 18.0.0
- pnpm >= 8.0.0

### 安装依赖

```bash
# 安装所有依赖
pnpm install:all
```

### 开发环境

```bash
# 同时启动前端和后端开发服务器
pnpm dev
```

前端开发服务器：http://localhost:3000
后端 API 服务器：http://localhost:8000

### 构建

```bash
# 构建所有包
pnpm build
```

### 启动生产服务

```bash
# 启动生产环境服务
pnpm start
```

### 代码检查

```bash
# 运行 ESLint 检查
pnpm lint

# 运行 TypeScript 类型检查
pnpm type-check
```

### 清理

```bash
# 清理所有构建文件和 node_modules
pnpm clean
```

## 开发指南

### 前端开发

前端使用 Vite 作为开发服务器，支持热重载。主要的开发入口是 `packages/frontend/src/main.tsx`。

### 后端开发

后端使用 tsx 进行开发，支持热重载。API 路由定义在 `packages/backend/src/routes/` 目录下。

### 添加新的依赖

```bash
# 为前端添加依赖
pnpm --filter frontend add <package-name>

# 为后端添加依赖
pnpm --filter backend add <package-name>

# 添加全局依赖（开发工具等）
pnpm add -D -w <package-name>
```

## 部署

### 前端部署

前端构建产物在 `packages/frontend/dist/` 目录，可以部署到任何静态文件服务器。

### 后端部署

后端构建产物在 `packages/backend/dist/` 目录，可以使用 PM2、Docker 等工具部署。

## 贡献指南

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request