import { apiClient } from '../../../core/api/apiClient';
import type { Job } from '../types';

export const getJobs = async (signal?: AbortSignal): Promise<Job[]> => {
  const response = await apiClient.get<Job[]>('/jobs', { signal });
  return response.data;
};
