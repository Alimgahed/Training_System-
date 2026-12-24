import { useQuery } from '@tanstack/react-query';
import { getTrainerSubject } from './get';

export const useTrainerSubject = (id: string | number) => {
  return useQuery({
    queryKey: ['trainer-subject', id],
    queryFn: ({ signal }) => getTrainerSubject(id, signal),
    enabled: !!id,
  });
};
