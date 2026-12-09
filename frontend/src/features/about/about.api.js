import { env } from '../../lib/env';
import { apiFetch, mockDelay } from '../../lib/apiClient';
import { VILLAGE_INFO, HISTORY_TEXT } from '../../data/village';

export async function fetchVillageProfile() {
  if (env.useMock) {
    return mockDelay({ village: VILLAGE_INFO, history: HISTORY_TEXT }, 110);
  }
  return apiFetch('/directory/village');
}
