import { apiClient } from '../../../core/api/apiClient';
import type { LearningPath } from '../types';

export const getLearningPaths = async (signal?: AbortSignal): Promise<LearningPath[]> => {
  const response = await apiClient.get<LearningPath[]>('/learning-paths', { signal });
  return response.data;
};
