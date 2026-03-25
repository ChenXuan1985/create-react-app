# 用户管理系统

一个基于 NestJS + React 的全栈用户管理系统，采用现代化的 UI 设计和完整的功能实现。

## ✨ 功能特性

### 核心功能
- ✅ **用户列表** - 卡片式布局，支持搜索过滤
- ✅ **用户详情** - 展示完整用户信息
- ✅ **创建用户** - 表单验证，友好的错误提示
- ✅ **编辑用户** - 内联编辑，数据预填充
- ✅ **删除用户** - 确认对话框，防止误操作
- ✅ **实时搜索** - 按姓名、邮箱、ID 搜索

### UI/UX 特性
- 🎨 **现代化设计** - 使用 Tailwind CSS，响应式布局
- 🔄 **加载状态** - 优雅的加载动画
- ⚠️ **错误处理** - 友好的错误提示
- 📱 **移动端适配** - 完美支持各种屏幕尺寸
- 🎯 **表单验证** - 实时验证，即时反馈

## 🛠 技术栈

### 后端
- **框架**: NestJS 10
- **语言**: TypeScript
- **验证**: class-validator
- **文档**: Swagger/OpenAPI
- **数据存储**: 内存数组（预加载3条测试数据）

### 前端
- **框架**: React 18
- **语言**: TypeScript
- **构建工具**: Vite
- **样式**: Tailwind CSS
- **路由**: React Router v6
- **状态管理**: Zustand
- **HTTP 客户端**: Axios

## 📁 项目结构

```
project/
├── backend/          # NestJS 后端
│   ├── src/
│   │   ├── main.ts              # 应用入口
│   │   ├── app.module.ts        # 根模块
│   │   └── users/               # 用户模块
│   │       ├── users.module.ts
│   │       ├── users.controller.ts
│   │       ├── users.service.ts
│   │       └── dto/
│   │           ├── create-user.dto.ts
│   │           └── update-user.dto.ts
│   └── package.json
└── frontend/         # React 前端
    ├── src/
    │   ├── main.tsx
    │   ├── App.tsx
    │   ├── index.css            # Tailwind 入口
    │   ├── components/
    │   │   ├── UserList.tsx     # 用户列表（含搜索）
    │   │   ├── UserForm.tsx     # 创建/编辑表单
    │   │   ├── UserDetail.tsx   # 用户详情
    │   │   └── ui/              # 独立 UI 组件
    │   │       ├── Button.tsx
    │   │       ├── Input.tsx
    │   │       ├── Card.tsx
    │   │       ├── Modal.tsx
    │   │       ├── Badge.tsx
    │   │       ├── Alert.tsx
    │   │       ├── Loading.tsx
    │   │       └── index.ts
    │   ├── services/
    │   │   └── api.ts
    │   ├── store/
    │   │   └── userStore.ts     # Zustand 状态管理
    │   ├── types/
    │   │   └── user.ts
    │   └── utils/
    │       └── validation.ts    # 表单验证工具
    └── package.json
```

## 🚀 快速开始

### 1. 安装依赖

```bash
# 后端
cd backend
npm install

# 前端
cd ../frontend
npm install
```

### 2. 启动服务

```bash
# 终端 1: 启动后端（端口 3000）
cd backend
npm run start:dev

# 终端 2: 启动前端（端口 5173）
cd frontend
npm run dev
```

### 3. 访问应用

- 🌐 前端界面: http://localhost:5173
- 🔧 后端 API: http://localhost:3000
- 📚 API 文档: http://localhost:3000/api

## 📋 API 文档

### 用户管理接口

| 方法 | 路径 | 功能 | 请求体 | 响应 |
|------|------|------|--------|------|
| GET | `/users` | 获取所有用户 | - | User[] |
| GET | `/users/:id` | 获取单个用户 | - | User |
| POST | `/users` | 创建新用户 | CreateUserDto | User |
| PUT | `/users/:id` | 更新用户 | UpdateUserDto | User |
| DELETE | `/users/:id` | 删除用户 | - | - |

### 数据模型

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  age?: number;
  createdAt: Date;
  updatedAt: Date;
}

interface CreateUserDto {
  name: string;      // 必填，2-50字符，中文/英文
  email: string;     // 必填，有效邮箱格式
  age?: number;      // 可选，0-150整数
}

interface UpdateUserDto {
  name?: string;
  email?: string;
  age?: number;
}
```

## 🎨 UI 组件库

项目包含一套完整的独立 UI 组件：

### Button 按钮
```tsx
<Button variant="primary" size="md" isLoading={false}>
  点击我
</Button>
```
- **variant**: `primary` | `secondary` | `danger` | `success` | `ghost`
- **size**: `sm` | `md` | `lg`

### Input 输入框
```tsx
<Input
  label="用户名"
  error="错误信息"
  helperText="提示文字"
  required
/>
```

### Card 卡片
```tsx
<Card hover>
  <CardHeader>标题</CardHeader>
  <CardBody>内容</CardBody>
  <CardFooter>底部</CardFooter>
</Card>
```

### Modal 弹窗
```tsx
<Modal isOpen={true} onClose={() => {}} title="标题">
  内容
</Modal>
```

### ConfirmModal 确认弹窗
```tsx
<ConfirmModal
  isOpen={true}
  onClose={() => {}}
  onConfirm={() => {}}
  title="确认删除"
  message="确定要删除吗？"
  variant="danger"
/>
```

## 🔍 搜索功能

用户列表支持实时搜索，可按以下条件过滤：
- 用户姓名（模糊匹配）
- 邮箱地址（模糊匹配）
- 用户 ID（精确匹配）

搜索功能使用 Zustand 状态管理，自动同步过滤结果。

## ✅ 表单验证

表单验证包含以下规则：

### 用户名
- 必填
- 最少 2 个字符
- 最多 50 个字符
- 必须包含中文或英文字符

### 邮箱
- 必填
- 必须符合邮箱格式
- 域名必须有效

### 年龄
- 可选
- 必须是整数
- 范围：0-150

验证支持实时反馈和失焦验证。

## 🧪 测试数据

应用启动时自动创建3个测试用户：

1. **张三** - zhangsan@example.com - 28岁
2. **李四** - lisi@example.com - 32岁
3. **王五** - wangwu@example.com - 25岁

## 📝 开发脚本

### 后端
```bash
npm run start:dev    # 开发模式（热重载）
npm run build        # 构建生产版本
npm run start:prod   # 生产模式
```

### 前端
```bash
npm run dev          # 开发服务器
npm run build        # 构建生产版本
npm run preview      # 预览生产构建
```

## 🔧 环境要求

- **Node.js**: >= 14.0.0
- **npm**: >= 6.0.0

## 📄 许可证

MIT
