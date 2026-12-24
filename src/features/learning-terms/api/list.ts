import { apiClient } from '../../../core/api/apiClient';
import type { LearningTerm } from '../types';

export const getLearningTerms = async (signal?: AbortSignal): Promise<LearningTerm[]> => {
  const response = await apiClient.get<LearningTerm[]>('/learning-terms', { signal });
  return response.data;
};
