import { User, CreateUserDto, UpdateUserDto, ApiError } from '../types/user';

const API_BASE = 'http://localhost:3001';

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error: ApiError = await response.json();
    throw new Error(Array.isArray(error.message) ? error.message.join(', ') : error.message);
  }
  if (response.status === 204) {
    return undefined as T;
  }
  return response.json();
}

export const userApi = {
  async getAll(): Promise<User[]> {
    const response = await fetch(`${API_BASE}/users`);
    return handleResponse<User[]>(response);
  },

  async getById(id: number): Promise<User> {
    const response = await fetch(`${API_BASE}/users/${id}`);
    return handleResponse<User>(response);
  },

  async create(data: CreateUserDto): Promise<User> {
    const response = await fetch(`${API_BASE}/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return handleResponse<User>(response);
  },

  async update(id: number, data: UpdateUserDto): Promise<User> {
    const response = await fetch(`${API_BASE}/users/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    return handleResponse<User>(response);
  },

  async delete(id: number): Promise<void> {
    const response = await fetch(`${API_BASE}/users/${id}`, {
      method: 'DELETE',
    });
    return handleResponse<void>(response);
  },
};
