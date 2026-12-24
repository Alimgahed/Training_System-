import { apiClient } from '../../../core/api/apiClient';
import type { Organization } from '../types';

export const getOrganization = async (id: string | number, signal?: AbortSignal): Promise<Organization> => {
  const response = await apiClient.get<Organization>('/organization/' + id, { signal });
  return response.data;
};
