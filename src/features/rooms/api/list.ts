import { apiClient } from '../../../core/api/apiClient';
import type { Room } from '../types';

export const getRooms = async (signal?: AbortSignal): Promise<Room[]> => {
  const response = await apiClient.get<Room[]>('/rooms', { signal });
  return response.data;
};
