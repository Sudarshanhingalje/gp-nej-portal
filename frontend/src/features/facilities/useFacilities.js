import { useQuery } from '@tanstack/react-query';
import { fetchFacilities } from './facilities.api';

export function useFacilities() {
  return useQuery({
    queryKey: ['facilities'],
    queryFn: fetchFacilities,
    staleTime: 10 * 60 * 1000,
  });
}
