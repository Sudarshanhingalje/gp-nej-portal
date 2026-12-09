import { useQuery } from '@tanstack/react-query';
import { fetchWorks } from './works.api';

export function useWorks() {
  return useQuery({
    queryKey: ['works'],
    queryFn: fetchWorks,
    staleTime: 5 * 60 * 1000,
  });
}
