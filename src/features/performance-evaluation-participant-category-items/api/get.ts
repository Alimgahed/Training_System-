import { apiClient } from '../../../core/api/apiClient';
import type { PerformanceEvaluationParticipantCategoryItem } from '../types';

export const getPerformanceEvaluationParticipantCategoryItem = async (id: string | number, signal?: AbortSignal): Promise<PerformanceEvaluationParticipantCategoryItem> => {
  const response = await apiClient.get<PerformanceEvaluationParticipantCategoryItem>('/performance-evaluation-participant-category-item/' + id, { signal });
  return response.data;
};
