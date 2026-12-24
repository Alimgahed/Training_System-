import { apiClient } from '../../../core/api/apiClient';
import type { ParticipantType } from '../types';

export const getParticipantTypes = async (signal?: AbortSignal): Promise<ParticipantType[]> => {
  const response = await apiClient.get<ParticipantType[]>('/participant-types', { signal });
  return response.data;
};
