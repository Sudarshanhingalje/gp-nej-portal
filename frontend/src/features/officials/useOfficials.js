import { useQuery } from '@tanstack/react-query';
import { fetchOfficials } from './officials.api';

export function useOfficials() {
  return useQuery({
    queryKey: ['officials'],
    queryFn: fetchOfficials,
    staleTime: 10 * 60 * 1000,
  });
}
