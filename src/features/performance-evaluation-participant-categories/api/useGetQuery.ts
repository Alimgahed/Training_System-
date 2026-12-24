import { useQuery } from '@tanstack/react-query';
import { getPerformanceEvaluationParticipantCategory } from './get';

export const usePerformanceEvaluationParticipantCategory = (id: string | number) => {
  return useQuery({
    queryKey: ['performance-evaluation-participant-category', id],
    queryFn: ({ signal }) => getPerformanceEvaluationParticipantCategory(id, signal),
    enabled: !!id,
  });
};
