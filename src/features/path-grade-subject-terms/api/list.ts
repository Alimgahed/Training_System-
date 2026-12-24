import { apiClient } from '../../../core/api/apiClient';
import type { PathGradeSubjectTerm } from '../types';

export const getPathGradeSubjectTerms = async (signal?: AbortSignal): Promise<PathGradeSubjectTerm[]> => {
  const response = await apiClient.get<PathGradeSubjectTerm[]>('/path-grade-subject-terms', { signal });
  return response.data;
};
