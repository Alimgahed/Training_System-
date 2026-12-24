import { apiClient } from '../../../core/api/apiClient';
import type { WorkCenter } from '../types';

export const getWorkCenters = async (signal?: AbortSignal): Promise<WorkCenter[]> => {
  const response = await apiClient.get<WorkCenter[]>('/work-centers', { signal });
  return response.data;
};
