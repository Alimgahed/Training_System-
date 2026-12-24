import { useQuery } from '@tanstack/react-query';
import { getParticipantType } from './get';

export const useParticipantType = (id: string | number) => {
  return useQuery({
    queryKey: ['participant-type', id],
    queryFn: ({ signal }) => getParticipantType(id, signal),
    enabled: !!id,
  });
};
