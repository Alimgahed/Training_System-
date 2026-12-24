import { apiClient } from '../../../core/api/apiClient';
import type { Client } from '../types';

export const getClient = async (id: string | number, signal?: AbortSignal): Promise<Client> => {
  const response = await apiClient.get<Client>('/client/' + id, { signal });
  return response.data;
};
