import { apiClient } from '../../../core/api/apiClient';
import type { PathGrade } from '../types';

export const getPathGrades = async (signal?: AbortSignal): Promise<PathGrade[]> => {
  const response = await apiClient.get<PathGrade[]>('/path-grades', { signal });
  return response.data;
};
