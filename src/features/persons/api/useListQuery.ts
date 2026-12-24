import { useQuery } from '@tanstack/react-query';
import { getPersons } from './list';

export const usePersons = () => {
  return useQuery({
    queryKey: ['persons'],
    // The API returns the entire directory. Avoid repeating a slow read on focus or timeout.
    staleTime: 2 * 60_000,
    refetchOnWindowFocus: false,
    retry: false,
    queryFn: ({ signal }) => getPersons(signal),
  });
};
