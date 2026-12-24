import { apiClient } from '../../../core/api/apiClient';
import type { TrainerSubject } from '../types';

export const getTrainerSubjects = async (signal?: AbortSignal): Promise<TrainerSubject[]> => {
  const response = await apiClient.get<TrainerSubject[]>('/trainer-subjects', { signal });
  return response.data;
};
