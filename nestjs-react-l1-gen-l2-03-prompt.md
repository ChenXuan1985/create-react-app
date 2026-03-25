# 评测任务：NestJS + React 全栈用户管理系统

## 项目信息

- **任务编号**: L1-GEN + L2-03
- **技术栈**: NestJS (后端) + React (前端)
- **语言**: TypeScript
- **数据库**: SQLite (内存数据库，无需配置)

## 任务描述

请创建一个完整的全栈用户管理系统，包含 NestJS 后端 API 和 React 前端界面。

### 项目结构要求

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
│   │       └── dto/
│   │           ├── create-user.dto.ts
│   │           └── update-user.dto.ts
│   └── package.json
└── frontend/         # React 前端
    ├── src/
    │   ├── main.tsx
    │   ├── App.tsx
    │   └── components/
    │       ├── UserList.tsx
    │       ├── UserForm.tsx
    │       └── UserDetail.tsx
    └── package.json
```

## 后端要求 (NestJS)

### 1. 必须实现的 API 端点

| 方法 | 路径 | 功能 |
|------|------|------|
| GET | `/users` | 获取所有用户列表 |
| GET | `/users/:id` | 获取单个用户详情 |
| POST | `/users` | 创建新用户 |
| PUT | `/users/:id` | 更新用户信息 |
| DELETE | `/users/:id` | 删除用户 |

### 2. 数据模型 (User)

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

### 3. DTO 验证

- CreateUserDto: name (必填), email (必填, 邮箱格式), age (可选, 数字)
- UpdateUserDto: name, email, age (全部可选)

### 4. 数据存储

使用内存数组存储用户数据（无需真实数据库），应用启动时预加载 3 条测试数据。

## 前端要求 (React)

### 1. 必须实现的功能

1. **用户列表页** - 显示所有用户卡片
2. **用户详情页** - 显示单个用户完整信息
3. **创建用户表单** - 表单验证 + 提交
4. **编辑用户功能** - 内联编辑或弹窗编辑
5. **删除用户** - 带确认对话框的删除操作

### 2. 技术约束

- 使用 React + TypeScript
- 使用 React Router v6 进行路由管理
- 使用 Axios 或 Fetch API 调用后端
- 响应式设计，支持移动端
- 表单验证（前端）
- 加载状态和错误提示

### 3. UI/UX 要求

- 清晰的视觉层次
- 友好的用户反馈
- 流畅的交互体验
- 合理的错误处理

## 技术约束（必须全部满足）

### 后端约束

1. **NestJS 最佳实践** - 使用模块、控制器、服务分层架构
2. **DTO 验证** - 使用 class-validator 进行输入验证
3. **异常处理** - 使用 NestJS 异常过滤器
4. **CORS 配置** - 允许前端跨域访问
5. **类型安全** - 完整的 TypeScript 类型定义

### 前端约束

1. **函数组件 + Hooks** - 不使用类组件
2. **状态管理** - 使用 React Context 或 Zustand（不要 Redux）
3. **代码规范** - ESLint + Prettier 风格
4. **组件复用** - 合理的组件拆分
5. **API 调用封装** - 统一的 API 服务层

## 评估标准

### 功能完整性 (40%)
- [ ] 所有 API 端点正常工作
- [ ] 前端所有功能页面完整
- [ ] CRUD 操作流畅
- [ ] 数据同步正确

### 代码质量 (30%)
- [ ] TypeScript 类型完整
- [ ] 代码结构清晰
- [ ] 命名规范统一
- [ ] 注释适当

### 工程规范 (20%)
- [ ] 项目结构合理
- [ ] package.json 配置正确
- [ ] 可以正常启动
- [ ] 依赖管理清晰

### 用户体验 (10%)
- [ ] 界面美观
- [ ] 交互流畅
- [ ] 错误提示友好
- [ ] 响应式布局

## 交付物

1. **完整的项目代码** - backend/ 和 frontend/ 目录
2. **启动说明** - README.md 包含安装和启动步骤
3. **API 文档** - 简要的 API 使用说明

## 验收标准

- [ ] 后端可以正常启动：`cd backend && npm install && npm run start:dev`
- [ ] 前端可以正常启动：`cd frontend && npm install && npm run dev`
- [ ] 访问 http://localhost:3000 可以看到用户列表
- [ ] 所有 CRUD 操作正常工作
- [ ] 表单验证生效
- [ ] 没有明显的 bug

## 注意事项

- 可以使用 NestJS CLI 生成基础项目结构
- 可以使用 Vite 或 Create React App 创建前端项目
- 重点关注代码质量和架构设计，而非 UI 美化
- 保持代码简洁，避免过度工程化
