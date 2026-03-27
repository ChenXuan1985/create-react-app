import axios from 'axios';
import type { User, CreateUserDto, UpdateUserDto } from '../types';

const API_BASE_URL = 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 用户 API
export const userApi = {
  // 获取所有用户
  async getUsers(): Promise<User[]> {
    const response = await api.get<User[]>('/users');
    return response.data;
  },

  // 获取单个用户
  async getUser(id: number): Promise<User> {
    const response = await api.get<User>(`/users/${id}`);
    return response.data;
  },

  // 创建用户
  async createUser(user: CreateUserDto): Promise<User> {
    const response = await api.post<User>('/users', user);
    return response.data;
  },

  // 更新用户
  async updateUser(id: number, user: UpdateUserDto): Promise<User> {
    const response = await api.put<User>(`/users/${id}`, user);
    return response.data;
  },

  // 删除用户
  async deleteUser(id: number): Promise<void> {
    await api.delete(`/users/${id}`);
  },
};

export default api;
