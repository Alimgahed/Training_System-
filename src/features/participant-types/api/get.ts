import { apiClient } from '../../../core/api/apiClient';
import type { ParticipantType } from '../types';

export const getParticipantType = async (id: string | number, signal?: AbortSignal): Promise<ParticipantType> => {
  const response = await apiClient.get<ParticipantType>('/participant-type/' + id, { signal });
  return response.data;
};
