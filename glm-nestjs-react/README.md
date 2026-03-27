# NestJS + React 全栈用户管理系统

一个完整的全栈用户管理系统，包含 NestJS 后端 API 和 React 前端界面。

## 项目结构

```
project/
├── backend/          # NestJS 后端 (端口: 3001)
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   └── users/
│   │       ├── users.module.ts
│   │       ├── users.controller.ts
│   │       ├── users.service.ts
│   │       ├── entities/
│   │       │   └── user.entity.ts
│   │       └── dto/
│   │           ├── create-user.dto.ts
│   │           └── update-user.dto.ts
│   └── package.json
└── frontend/         # React 前端 (端口: 5173)
    ├── src/
    │   ├── main.tsx
    │   ├── App.tsx
    │   ├── api/
    │   │   └── userApi.ts
    │   ├── context/
    │   │   └── UserContext.tsx
    │   ├── components/
    │   │   ├── UserList.tsx
    │   │   ├── UserCard.tsx
    │   │   ├── UserForm.tsx
    │   │   ├── UserDetail.tsx
    │   │   ├── ConfirmDialog.tsx
    │   │   └── LoadingSpinner.tsx
    │   ├── types/
    │   │   └── user.ts
    │   └── styles/
    │       └── index.css
    └── package.json
```

## 快速开始

### 环境要求

- Node.js >= 14.0.0
- npm 或 yarn

### 安装依赖

```bash
# 安装后端依赖
cd project/backend
npm install

# 安装前端依赖
cd ../frontend
npm install
```

### 启动项目

**方式一：分别启动（推荐开发时使用）**

```bash
# 终端 1 - 启动后端
cd project/backend
npm run start:dev

# 终端 2 - 启动前端
cd project/frontend
npm run dev
```

**方式二：生产模式**

```bash
# 后端
cd project/backend
npm run build
npm run start:prod

# 前端
cd project/frontend
npm run build
npm run preview
```

### 访问地址

- 前端界面: http://localhost:5173
- 后端 API: http://localhost:3001

## API 文档

### 用户管理 API

| 方法 | 路径 | 功能 | 请求体 |
|------|------|------|--------|
| GET | `/users` | 获取所有用户列表 | - |
| GET | `/users/:id` | 获取单个用户详情 | - |
| POST | `/users` | 创建新用户 | `{ name, email, age? }` |
| PUT | `/users/:id` | 更新用户信息 | `{ name?, email?, age? }` |
| DELETE | `/users/:id` | 删除用户 | - |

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
```

### 请求示例

**创建用户**
```bash
curl -X POST http://localhost:3001/users \
  -H "Content-Type: application/json" \
  -d '{"name": "测试用户", "email": "test@example.com", "age": 25}'
```

**更新用户**
```bash
curl -X PUT http://localhost:3001/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "更新后的名字"}'
```

**删除用户**
```bash
curl -X DELETE http://localhost:3001/users/1
```

## 功能特性

### 后端特性
- ✅ RESTful API 设计
- ✅ DTO 验证 (class-validator)
- ✅ 异常处理 (NestJS 内置异常)
- ✅ CORS 跨域支持
- ✅ TypeScript 类型安全
- ✅ 内存数据存储（预置 3 条测试数据）

### 前端特性
- ✅ React 18 + TypeScript
- ✅ React Router v6 路由管理
- ✅ Context API 状态管理
- ✅ 响应式设计（支持移动端）
- ✅ 表单验证
- ✅ 加载状态和错误提示
- ✅ 删除确认对话框
- ✅ 用户搜索功能

## 技术栈

### 后端
- NestJS 10
- class-validator
- class-transformer
- TypeScript 5

### 前端
- React 18
- React Router v6
- Vite 5
- TypeScript 5
- 纯 CSS（无 UI 框架）

## 预置测试数据

系统启动时会自动加载以下测试用户：

| ID | 姓名 | 邮箱 | 年龄 |
|----|------|------|------|
| 1 | 张三 | zhangsan@example.com | 25 |
| 2 | 李四 | lisi@example.com | 30 |
| 3 | 王五 | wangwu@example.com | 28 |

## 注意事项

1. 后端使用内存存储数据，重启后数据会重置
2. 前端开发服务器已配置代理，可直接访问后端 API
3. 生产环境建议使用真实数据库替代内存存储
