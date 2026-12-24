import { apiClient } from '../../../core/api/apiClient';
import type { WorkSite } from '../types';

export const getWorkSite = async (id: string | number, signal?: AbortSignal): Promise<WorkSite> => {
  const response = await apiClient.get<WorkSite>('/work-site/' + id, { signal });
  return response.data;
};
