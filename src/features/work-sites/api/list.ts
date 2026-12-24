import { apiClient } from '../../../core/api/apiClient';
import type { WorkSite } from '../types';

export const getWorkSites = async (signal?: AbortSignal): Promise<WorkSite[]> => {
  const response = await apiClient.get<WorkSite[]>('/work-sites', { signal });
  return response.data;
};
