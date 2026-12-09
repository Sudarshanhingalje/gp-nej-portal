import { env } from '../../lib/env';
import { apiFetch, mockDelay } from '../../lib/apiClient';
import { OFFICIALS_DATA, STAFF_DATA, WARDS_DATA } from '../../data/officials';

export async function fetchOfficials() {
  if (env.useMock) {
    return mockDelay({ officials: OFFICIALS_DATA, staff: STAFF_DATA, wards: WARDS_DATA }, 130);
  }
  return apiFetch('/directory/officials');
}
