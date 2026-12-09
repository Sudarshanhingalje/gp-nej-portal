import { useQuery } from '@tanstack/react-query';
import { useUiStore } from '../../stores/uiStore';
import { fetchNotices } from './notices.api';

export function useNotices() {
  const noticeServiceDisabled = useUiStore((s) => s.noticeServiceDisabled);

  return useQuery({
    queryKey: ['notices', { disabled: noticeServiceDisabled }],
    queryFn: () => fetchNotices({ simulateDisabled: noticeServiceDisabled }),
    retry: 1,
    staleTime: 2 * 60 * 1000,
  });
}
