// Auth Types
export interface Coach {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  photo?: string;
  country?: string;
  city?: string;
  languages?: string[];
  title?: string;
  bio?: string;
  yearsOfExperience?: number;
  specialties?: string[];
  status: 'PENDING' | 'ACTIVE' | 'SUSPENDED' | 'INACTIVE';
  onboardingStep: number;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  coach: Coach;
  accessToken: string;
  refreshToken: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData extends LoginCredentials {
  firstName: string;
  lastName: string;
  phone?: string;
}

// Coachee Types
export interface Coachee {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  photo?: string;
  age?: number;
  profession?: string;
  country?: string;
  city?: string;
  goals?: string[];
  status: 'ACTIVE' | 'INACTIVE' | 'PAUSED' | 'NEW';
  coachId: string;
  createdAt: string;
  updatedAt: string;
}

// Session Types
export interface Session {
  id: string;
  scheduledAt: string;
  duration: number;
  type: 'DISCOVERY' | 'INDIVIDUAL' | 'FOLLOWUP' | 'EVALUATION' | 'GROUP';
  modality: 'VIDEO' | 'PHONE' | 'IN_PERSON';
  status: 'SCHEDULED' | 'CONFIRMED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW';
  meetingLink?: string;
  location?: string;
  objectives?: string[];
  preparationNotes?: string;
  sessionNotes?: string;
  summary?: string;
  actions?: any;
  recording?: string;
  rating?: number;
  coachId: string;
  coacheeId: string;
  coachee?: Coachee;
  createdAt: string;
  updatedAt: string;
}

// Content Types
export interface Content {
  id: string;
  type: 'DOCUMENT' | 'VIDEO' | 'AUDIO' | 'ARTICLE' | 'EXERCISE';
  title: string;
  description: string;
  detailedDescription?: string;
  coverImage?: string;
  content?: string;
  duration?: number;
  pages?: number;
  categories: string[];
  tags: string[];
  level: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'ALL';
  language: string;
  accessType: 'FREE' | 'PAID' | 'PREMIUM' | 'PRIVATE';
  price?: number;
  status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';
  views: number;
  downloads: number;
  averageRating?: number;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

// Stats Types
export interface DashboardStats {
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
  todaySessions: Session[];
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}
