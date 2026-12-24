import { apiClient } from '../../../core/api/apiClient';
import type { JobTypeGroup } from '../types';

export const getJobTypeGroups = async (signal?: AbortSignal): Promise<JobTypeGroup[]> => {
  const response = await apiClient.get<JobTypeGroup[]>('/job-type-groups', { signal });
  return response.data;
};
