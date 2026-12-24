import { apiClient } from '../../../core/api/apiClient';
import type { Qualification } from '../types';

export const getQualification = async (id: string | number, signal?: AbortSignal): Promise<Qualification> => {
  const response = await apiClient.get<Qualification>('/qualification/' + id, { signal });
  return response.data;
};
