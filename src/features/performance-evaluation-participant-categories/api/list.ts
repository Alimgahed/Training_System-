import { apiClient } from '../../../core/api/apiClient';
import type { PerformanceEvaluationParticipantCategory } from '../types';

export const getPerformanceEvaluationParticipantCategorys = async (signal?: AbortSignal): Promise<PerformanceEvaluationParticipantCategory[]> => {
  const response = await apiClient.get<PerformanceEvaluationParticipantCategory[]>('/performance-evaluation-participant-categories', { signal });
  return response.data;
};
