import { apiClient } from '../../../core/api/apiClient';
import type { PathGradeCandidate } from '../types';

export const getPathGradeCandidate = async (id: string | number, signal?: AbortSignal): Promise<PathGradeCandidate> => {
  const response = await apiClient.get<PathGradeCandidate>(`/path-grade-candidate/${id}`, { signal });
  return response.data;
};
