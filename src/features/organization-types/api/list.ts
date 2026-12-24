import { apiClient } from '../../../core/api/apiClient';
import type { OrganizationType } from '../types';

export const getOrganizationTypes = async (signal?: AbortSignal): Promise<OrganizationType[]> => {
  const response = await apiClient.get<OrganizationType[]>('/organization-types', { signal });
  return response.data;
};
