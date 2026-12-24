import { apiClient } from '../../../core/api/apiClient';
import type { PerformanceEvaluationItem } from '../types';

export const getPerformanceEvaluationItem = async (id: string | number, signal?: AbortSignal): Promise<PerformanceEvaluationItem> => {
  const response = await apiClient.get<PerformanceEvaluationItem>('/performance-evaluation-item/' + id, { signal });
  return response.data;
};
