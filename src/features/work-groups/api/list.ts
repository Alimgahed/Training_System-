import { apiClient } from '../../../core/api/apiClient';
import type { WorkGroup } from '../types';

export const getWorkGroups = async (signal?: AbortSignal): Promise<WorkGroup[]> => {
  const response = await apiClient.get<WorkGroup[]>('/work-groups', { signal });
  return response.data;
};
