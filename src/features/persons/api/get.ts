import { apiClient } from '../../../core/api/apiClient';
import type { Person } from '../types';

export const getPerson = async (id: string | number, signal?: AbortSignal): Promise<Person> => {
  const response = await apiClient.get<Person>('/person/' + id, { signal });
  return response.data;
};
