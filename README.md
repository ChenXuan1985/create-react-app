# 全栈用户管理系统

NestJS + React 全栈用户管理系统

## 项目结构

```
project/
├── backend/          # NestJS 后端
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   └── users/
│   │       ├── users.module.ts
│   │       ├── users.controller.ts
│   │       ├── users.service.ts
│   │       ├── user.interface.ts
│   │       └── dto/
│   │           ├── create-user.dto.ts
│   │           └── update-user.dto.ts
│   └── package.json
└── frontend/         # React 前端
    ├── src/
    │   ├── main.tsx
    │   ├── App.tsx
    │   ├── components/
    │   │   ├── UserList.tsx
    │   │   ├── UserForm.tsx
    │   │   └── UserDetail.tsx
    │   ├── services/
    │   │   └── api.ts
    │   └── types/
    │       └── index.ts
    └── package.json
```

## 技术栈

### 后端
- **框架**: NestJS 11.x
- **语言**: TypeScript
- **验证**: class-validator + class-transformer
- **CORS**: 内置跨域支持
- **数据存储**: 内存数组（预加载3条测试数据）

### 前端
- **框架**: React 18.x
- **语言**: TypeScript
- **构建工具**: Vite 8.x
- **路由**: React Router v6
- **HTTP 客户端**: Axios
- **样式**: Tailwind CSS 4.0
- **响应式设计**: 支持移动端

## 安装和启动

### 后端启动

```bash
cd backend

# 安装依赖
npm install

# 构建
npm run build

# 启动开发服务器
npm run start:dev

# 或生产模式启动
npm run start
```

后端服务启动在: http://localhost:3001

### 前端启动

```bash
cd frontend

# 安装依赖
npm install

# 构建
npm run build

# 启动开发服务器
npm run dev
```

前端服务启动在: http://localhost:5173

## API 文档

### 用户管理 API

| 方法 | 路径 | 功能 | 请求体 | 响应 |
|------|------|------|--------|------|
| GET | `/users` | 获取所有用户列表 | - | User[] |
| GET | `/users/:id` | 获取单个用户详情 | - | User |
| POST | `/users` | 创建新用户 | CreateUserDto | User |
| PUT | `/users/:id` | 更新用户信息 | UpdateUserDto | User |
| DELETE | `/users/:id` | 删除用户 | - | - |

### 数据模型

**User 对象**:
```typescript
{
  id: number;           // 用户ID
  name: string;         // 姓名
  email: string;        // 邮箱
  age?: number;         // 年龄（可选）
  createdAt: Date;      // 创建时间
  updatedAt: Date;      // 更新时间
}
```

**CreateUserDto**:
```typescript
{
  name: string;         // 必填，至少2个字符
  email: string;        // 必填，邮箱格式
  age?: number;         // 可选，1-150之间
}
```

**UpdateUserDto**:
```typescript
{
  name?: string;        // 可选
  email?: string;       // 可选
  age?: number;         // 可选
}
```

## 前端功能

1. **用户列表页** (`/`)
   - 显示所有用户卡片
   - 支持新增、编辑、删除操作
   - 响应式网格布局
   - 加载状态显示

2. **用户详情页** (`/users/:id`)
   - 显示用户完整信息
   - 支持编辑和删除操作
   - 格式化时间显示

3. **创建/编辑用户**
   - 弹窗表单
   - 前端表单验证
   - 姓名必填（至少2字符）
   - 邮箱必填（格式验证）
   - 年龄可选（1-150岁）
   - 提交按钮加载状态

4. **删除确认**
   - 删除操作前显示确认对话框
   - 防止误操作

5. **404页面**
   - 无效路由显示友好提示

## 测试数据

应用启动时自动加载3条测试数据：

1. 张三 - zhangsan@example.com (28岁)
2. 李四 - lisi@example.com (32岁)
3. 王五 - wangwu@example.com (25岁)

## 项目特点

### 后端架构
- ✅ 模块化架构（Module、Controller、Service）
- ✅ DTO 验证（class-validator）
- ✅ 全局异常处理
- ✅ CORS 跨域配置
- ✅ TypeScript 类型安全
- ✅ RESTful API 设计

### 前端架构
- ✅ 函数组件 + React Hooks
- ✅ TypeScript 强类型
- ✅ React Router v6 路由管理
- ✅ Axios API 封装
- ✅ 响应式设计（Tailwind CSS）
- ✅ 表单验证和反馈
- ✅ 组件化设计（可复用）
- ✅ 友好的用户交互体验

## 开发说明

- 后端使用内存存储，重启服务数据重置
- 前端开发服务器支持热更新
- 所有 API 调用都有错误处理
- 表单验证前后端双重保障
- UI 设计遵循现代化风格
