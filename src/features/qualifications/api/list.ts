import { apiClient } from '../../../core/api/apiClient';
import type { Qualification } from '../types';

export const getQualifications = async (signal?: AbortSignal): Promise<Qualification[]> => {
  const response = await apiClient.get<Qualification[]>('/qualifications', { signal });
  return response.data;
};
