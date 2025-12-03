import { apiService } from './api';
import { ApiResponse, Coach, DashboardStats } from '../types';

export const coachService = {
  async updateOnboarding(step: number, data: any): Promise<Coach> {
    const response = await apiService.post<ApiResponse<Coach>>('/coach/onboarding', {
      step,
      data,
    });
    return response.data!;
  },

  async completeOnboarding(): Promise<Coach> {
    const response = await apiService.post<ApiResponse<Coach>>('/coach/onboarding/complete');
    return response.data!;
  },

  async updateProfile(data: Partial<Coach>): Promise<Coach> {
    const response = await apiService.put<ApiResponse<Coach>>('/coach/profile', data);
    return response.data!;
  },

  async getDashboardStats(): Promise<DashboardStats> {
    const response = await apiService.get<ApiResponse<DashboardStats>>('/coach/dashboard/stats');
    return response.data!;
  },

  async getCertifications(): Promise<any[]> {
    const response = await apiService.get<ApiResponse<any[]>>('/coach/certifications');
    return response.data!;
  },

  async addCertification(data: any): Promise<any> {
    const response = await apiService.post<ApiResponse<any>>('/coach/certifications', data);
    return response.data!;
  },

  async deleteCertification(id: string): Promise<void> {
    await apiService.delete(`/coach/certifications/${id}`);
  },

  async getExperiences(): Promise<any[]> {
    const response = await apiService.get<ApiResponse<any[]>>('/coach/experiences');
    return response.data!;
  },

  async addExperience(data: any): Promise<any> {
    const response = await apiService.post<ApiResponse<any>>('/coach/experiences', data);
    return response.data!;
  },

  async deleteExperience(id: string): Promise<void> {
    await apiService.delete(`/coach/experiences/${id}`);
  },

  async getPricing(): Promise<any> {
    const response = await apiService.get<ApiResponse<any>>('/coach/pricing');
    return response.data!;
  },

  async updatePricing(data: any): Promise<any> {
    const response = await apiService.put<ApiResponse<any>>('/coach/pricing', data);
    return response.data!;
  },

  async getAvailability(): Promise<any[]> {
    const response = await apiService.get<ApiResponse<any[]>>('/coach/availability');
    return response.data!;
  },

  async addAvailability(data: any): Promise<any> {
    const response = await apiService.post<ApiResponse<any>>('/coach/availability', data);
    return response.data!;
  },

  async deleteAvailability(id: string): Promise<void> {
    await apiService.delete(`/coach/availability/${id}`);
  },
};
