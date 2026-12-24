import { useQuery } from '@tanstack/react-query';
import { getJobTypeGroup } from './get';

export const useJobTypeGroup = (id: string | number) => {
  return useQuery({
    queryKey: ['job-type-group', id],
    queryFn: ({ signal }) => getJobTypeGroup(id, signal),
    enabled: !!id,
  });
};
