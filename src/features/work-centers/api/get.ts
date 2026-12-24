import { apiClient } from '../../../core/api/apiClient';
import type { WorkCenter } from '../types';

export const getWorkCenter = async (id: string | number, signal?: AbortSignal): Promise<WorkCenter> => {
  const response = await apiClient.get<WorkCenter>('/work-center/' + id, { signal });
  return response.data;
};
