# 极简生活 - 移动端自律App

一款简洁治愈风的移动端生活自律H5应用，使用 React + Tailwind CSS 开发。

## 功能特点

- 📱 移动端H5，适配手机端
- 🎨 简洁治愈风，浅色系柔和UI
- 💾 所有数据本地浏览器存储，无需登录
- ✨ 简洁过渡动画，流畅体验

## 核心功能

### 1. 首页仪表盘
- 显示今日待办
- 今日打卡完成率
- 心情日记入口
- 简洁数据卡片

### 2. 待办清单
- 添加任务
- 勾选完成
- 删除任务
- 设置任务优先级
- 支持分类

### 3. 习惯打卡
- 预设习惯：早起、喝水、运动、看书、早睡
- 每日一键打卡
- 显示连续坚持天数
- 月度打卡日历视图

### 4. 心情日记
- 选择心情表情
- 写简短日记
- 查看历史日记记录

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 技术栈

- React 18
- Vite
- Tailwind CSS
- React Router DOM
- localStorage (本地存储)

## 项目结构

```
src/
├── components/       # 组件
│   ├── BottomNav.jsx
│   └── Card.jsx
├── contexts/        # 上下文
│   └── StorageContext.jsx
├── pages/           # 页面
│   ├── Dashboard.jsx
│   ├── TodoList.jsx
│   ├── Habits.jsx
│   └── Diary.jsx
├── App.jsx
├── main.jsx
└── index.css
```

## 部署

构建后可以部署到任何静态网站托管服务，如：
- Vercel
- Netlify
- GitHub Pages
- 等

## License

MIT