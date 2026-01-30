import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5232', // ← your ASP.NET Core URL (use https in production)
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to every request (if exists)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface RegisterData {
  email: string;
  password: string;
  fullName: string;
  dateOfBirth: string; // ISO string e.g. "1995-05-20T00:00:00"
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  email: string;
  fullName: string;
}

export const registerUser = async (data: RegisterData): Promise<{ message: string }> => {
  const res = await api.post('/api/auth/register', data);
  return res.data;
};

export const loginUser = async (data: LoginData): Promise<AuthResponse> => {
  const res = await api.post('/api/auth/login', data);
  return res.data;
};

export default api;