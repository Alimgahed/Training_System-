import { apiClient } from '../../../core/api/apiClient';
import type { QualificationType } from '../types';

export const getQualificationTypes = async (signal?: AbortSignal): Promise<QualificationType[]> => {
  const response = await apiClient.get<QualificationType[]>('/qualification-types', { signal });
  return response.data;
};
