import { apiClient } from '../../../core/api/apiClient';
import type { PathGradeSubject } from '../types';

export const getPathGradeSubjects = async (signal?: AbortSignal): Promise<PathGradeSubject[]> => {
  const response = await apiClient.get<PathGradeSubject[]>('/path-grade-subjects', { signal });
  return response.data;
};
