import { useQuery } from '@tanstack/react-query';
import { fetchVillageProfile } from './about.api';

export function useVillageInfo() {
  return useQuery({
    queryKey: ['village-profile'],
    queryFn: fetchVillageProfile,
    staleTime: 10 * 60 * 1000,
  });
}
