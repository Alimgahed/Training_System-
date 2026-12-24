import { apiClient } from '../../../core/api/apiClient';
import type { Person } from '../types';

export const getPersons = async (signal?: AbortSignal): Promise<Person[]> => {
  const response = await apiClient.get<Person[]>('/persons', { signal, timeout: 45_000 });
  return response.data;
};
