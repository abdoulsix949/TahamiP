import { Request } from 'express';

export interface AuthRequest extends Request {
  coach?: {
    id: string;
    email: string;
    status: string;
  };
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export interface StatsData {
  revenue: {
    current: number;
    previous: number;
    change: number;
  };
  sessions: {
    total: number;
    confirmed: number;
    pending: number;
    completed: number;
    change: number;
  };
  coachees: {
    active: number;
    new: number;
    retention: number;
  };
  satisfaction: {
    average: number;
    count: number;
    change: number;
  };
}
