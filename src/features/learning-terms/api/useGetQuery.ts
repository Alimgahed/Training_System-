import { useQuery } from '@tanstack/react-query';
import { getLearningTerm } from './get';

export const useLearningTerm = (id: string | number) => {
  return useQuery({
    queryKey: ['learning-term', id],
    queryFn: ({ signal }) => getLearningTerm(id, signal),
    enabled: !!id,
  });
};
