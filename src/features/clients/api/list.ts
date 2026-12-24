import { apiClient } from '../../../core/api/apiClient';
import type { Client } from '../types';

export const getClients = async (signal?: AbortSignal): Promise<Client[]> => {
  const response = await apiClient.get<Client[]>('/clients', { signal });
  return response.data;
};
