import { apiClient } from '../../../core/api/apiClient';
import type { TrainerSubject } from '../types';

export const getTrainerSubject = async (id: string | number, signal?: AbortSignal): Promise<TrainerSubject> => {
  const response = await apiClient.get<TrainerSubject>('/trainer-subject/' + id, { signal });
  return response.data;
};
