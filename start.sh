#!/bin/bash

# ChronoVerse 启动脚本
echo "🚀 启动 ChronoVerse 开发环境..."

# 检查 Node.js 版本
if ! command -v node &> /dev/null; then
    echo "❌ Node.js 未安装，请先安装 Node.js 18+ 版本"
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js 版本过低，需要 18+ 版本，当前版本: $(node -v)"
    exit 1
fi

# 检查是否在正确的目录
if [ ! -f "package.json" ]; then
    echo "❌ 请在 ChronoVerse 项目根目录运行此脚本"
    exit 1
fi

# 尝试使用 pnpm，如果不可用则使用 npm
if command -v pnpm &> /dev/null; then
    echo "📦 使用 pnpm 安装依赖..."
    pnpm install
    echo "🎯 启动开发服务器..."
    pnpm dev
else
    echo "📦 使用 npm 安装依赖..."
    npm install

    echo "📦 安装前端依赖..."
    cd apps/web && npm install && cd ../..

    echo "🎯 启动前端开发服务器..."
    cd apps/web && npm run dev
fi

echo "✅ ChronoVerse 开发环境已启动！"
echo "🌐 前端地址: http://localhost:5173"
echo "🔧 后端地址: http://localhost:3001"